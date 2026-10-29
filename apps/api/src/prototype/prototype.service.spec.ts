import { BadRequestException } from '@nestjs/common';
import { PrototypeService } from './prototype.service';
import { PrismaService } from './prisma.service';
jest.mock('./prisma.service', () => ({ PrismaService: class PrismaService {} }));

const QID = '11111111-1111-4111-8111-111111111111';
const auth = 'Bearer test-token';
function setup(db: Record<string, any>) {
  const service = new PrototypeService(db as unknown as PrismaService);
  jest.spyOn(service as any, 'user').mockResolvedValue({ id: 'staff', roles: ['KT'] });
  return service;
}

describe('Nghiệp vụ an toàn khi chỉnh sửa prototype', () => {
  it('Không xóa hồ sơ bài thi khi câu hỏi đã được đưa vào đề', async () => {
    const tx = {
      questions: { count: jest.fn().mockResolvedValue(1), deleteMany: jest.fn() },
      paperQuestions: { count: jest.fn().mockResolvedValue(1) },
      questionVersions: { deleteMany: jest.fn() },
      questionImportSources: { deleteMany: jest.fn() },
    };
    const service = setup({ $transaction: async (callback: any) => callback(tx) });
    await expect(service.permanentlyDeleteArchivedQuestions(auth, { ids: [QID] })).rejects.toBeInstanceOf(BadRequestException);
    expect(tx.questions.deleteMany).not.toHaveBeenCalled();
    expect(tx.questionVersions.deleteMany).not.toHaveBeenCalled();
  });

  it('Cho phép xóa câu lưu trữ chưa từng tham gia đề thi', async () => {
    const tx = {
      questions: { count: jest.fn().mockResolvedValue(1), deleteMany: jest.fn() },
      paperQuestions: { count: jest.fn().mockResolvedValue(0) },
      questionVersions: { deleteMany: jest.fn() },
      questionImportSources: { deleteMany: jest.fn() },
    };
    const service = setup({ $transaction: async (callback: any) => callback(tx) });
    await expect(service.permanentlyDeleteArchivedQuestions(auth, { ids: [QID] })).resolves.toEqual({ deleted: 1 });
    expect(tx.questionImportSources.deleteMany).toHaveBeenCalled();
    expect(tx.questionVersions.deleteMany).toHaveBeenCalled();
    expect(tx.questions.deleteMany).toHaveBeenCalled();
  });

  it('Phát hiện câu trùng dù thuộc học phần khác', async () => {
    const db = {
      questionPools: { findFirst: jest.fn().mockResolvedValue({ id: 'pool1' }) },
      questions: { findMany: jest.fn().mockResolvedValue([{ question_versions_question_id_rel: [{ content: '2 + 2 = ?', options_snapshot: [{ key: 'A', text: '4', correct: true }, { key: 'B', text: '5', correct: false }] }] }]) },
    };
    const service = setup(db);
    const result = await service.importPreview(auth, { subjectId: 'subject1', items: [{ type: 'MCQ_SINGLE', content: '2 + 2 = ?', options: [{ key: 'A', text: '4', correct: true }, { key: 'B', text: '5', correct: false }], difficulty: 1, score: 1 }] });
    expect(result.errorCount).toBe(1);
    expect(result.rows[0].issues.join(' ')).toMatch(/toàn ngân hàng/);
    expect(db.questions.findMany).toHaveBeenCalledWith(expect.objectContaining({ where: {} }));
  });

  it('Cho phép câu tự luận trong preview, không yêu cầu phương án A/B', async () => {
    const service = setup({ questionPools: { findFirst: async () => ({ id: 'pool1' }) }, questions: { findMany: async () => [] } });
    const preview = await service.importPreview(auth, { subjectId: 'subject1', items: [{ type: 'ESSAY', content: 'Trình bày ý nghĩa...', options: [], difficulty: 4, score: 2 }] });
    expect(preview.validCount).toBe(1);
  });

  it('Tạo đợt thi gồm nhiều môn, không nhân bản đề gốc qua nhiều môn', async () => {
    const create = jest.fn().mockResolvedValue({ id: 'campaign1' });
    const service = setup({ subjects: { count: async () => 2 }, examCampaigns: { create } });
    await service.createCampaign(auth, { name: 'Kiểm tra giữa kỳ', subjectIds: ['subject1', 'subject2'] });
    expect(create).toHaveBeenCalledWith(expect.objectContaining({ data: expect.objectContaining({ campaign_subjects_campaign_id_rel: { create: expect.arrayContaining([{ subject_id: 'subject1', has_essay: false, pass_score: '5', status: 'DRAFT' }, { subject_id: 'subject2', has_essay: false, pass_score: '5', status: 'DRAFT' }]) } }) }));
  });
});
