import { BadRequestException } from '@nestjs/common';
import { PrototypeService } from './prototype.service';
import { PrismaService } from './prisma.service';
jest.mock('./prisma.service', () => ({ PrismaService: class PrismaService {} }));

describe('PrototypeService.permanentlyDeleteArchivedQuestions', () => {
  const auth = 'Bearer unit-test-token';
  let service: PrototypeService;
  let tx: Record<string, any>;
  let db: Record<string, any>;

  beforeEach(() => {
    const delegate = () => ({
      findMany: jest.fn().mockResolvedValue([]),
      deleteMany: jest.fn().mockResolvedValue({ count: 0 }),
      updateMany: jest.fn().mockResolvedValue({ count: 0 }),
    });
    tx = {
      questions: delegate(),
      questionVersions: delegate(),
      paperQuestions: delegate(),
      attemptQuestions: delegate(),
      attemptAnswers: delegate(),
      attemptAnswerOptions: delegate(),
      essayGrades: delegate(),
      examResults: delegate(),
      resultVersions: delegate(),
      questionImportSources: delegate(),
    };
    db = { $transaction: jest.fn(async (callback: (client: typeof tx) => unknown) => callback(tx)) };
    service = new PrototypeService(db as unknown as PrismaService);
    jest.spyOn(service as any, 'user').mockResolvedValue({ id: 'staff', roles: ['KT'] });
  });

  it('rejects an empty selection before opening a transaction', async () => {
    await expect(service.permanentlyDeleteArchivedQuestions(auth, { ids: [] })).rejects.toBeInstanceOf(BadRequestException);
    expect(db.$transaction).not.toHaveBeenCalled();
  });

  it('rejects active or missing questions without deleting related rows', async () => {
    tx.questions.findMany.mockResolvedValue([]);

    await expect(service.permanentlyDeleteArchivedQuestions(auth, { ids: ['11111111-1111-4111-8111-111111111111'] })).rejects.toBeInstanceOf(BadRequestException);
    expect(tx.questionVersions.deleteMany).not.toHaveBeenCalled();
    expect(tx.questions.deleteMany).not.toHaveBeenCalled();
  });

  it('deletes archived questions and dependent exam, answer, and result rows in a transaction', async () => {
    tx.questions.findMany.mockResolvedValue([{ id: 'q1' }]);
    tx.questionVersions.findMany.mockResolvedValue([{ id: 'v1' }]);
    tx.paperQuestions.findMany.mockResolvedValue([{ id: 'pq1' }]);
    tx.attemptQuestions.findMany.mockResolvedValue([{ id: 'aq1', attempt_id: 'attempt1' }]);
    tx.attemptAnswers.findMany.mockResolvedValue([{ id: 'answer1' }]);
    tx.examResults.findMany.mockResolvedValue([{ id: 'result1' }]);

    await expect(service.permanentlyDeleteArchivedQuestions(auth, { ids: ['11111111-1111-4111-8111-111111111111'] })).resolves.toEqual({
      deleted: 1,
      removedPaperQuestions: 1,
      removedAttemptQuestions: 1,
      removedAnswers: 1,
      invalidatedResults: 1,
    });

    expect(db.$transaction).toHaveBeenCalledTimes(1);
    expect(tx.essayGrades.deleteMany).toHaveBeenCalledWith({ where: { answer_id: { in: ['answer1'] } } });
    expect(tx.attemptAnswerOptions.deleteMany).toHaveBeenCalledWith({ where: { answer_id: { in: ['answer1'] } } });
    expect(tx.resultVersions.updateMany).toHaveBeenCalledWith({ where: { result_id: { in: ['result1'] } }, data: { previous_version_id: null } });
    expect(tx.resultVersions.deleteMany).toHaveBeenCalledWith({ where: { result_id: { in: ['result1'] } } });
    expect(tx.examResults.deleteMany).toHaveBeenCalledWith({ where: { id: { in: ['result1'] } } });
    expect(tx.paperQuestions.deleteMany).toHaveBeenCalledWith({ where: { id: { in: ['pq1'] } } });
    expect(tx.questionVersions.deleteMany).toHaveBeenCalledWith({ where: { id: { in: ['v1'] } } });
    expect(tx.questions.deleteMany).toHaveBeenCalledWith({ where: { id: { in: ['q1'] } } });
  });
});