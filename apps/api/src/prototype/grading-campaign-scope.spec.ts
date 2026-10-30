import { PrototypeService } from './prototype.service';

describe('Phân chấm tự luận theo một đợt thi', () => {
  const office = { id: 'kt-1', roles: ['KT'] };
  const campaignA = 'campaign-a';
  const mockService = (db: any) => {
    const service = new PrototypeService(db);
    jest.spyOn(service as any, 'user').mockResolvedValue(office);
    return service;
  };
  const registration = (attendance = 'PRESENT', status = 'REGISTERED') => ({
    attendance, status,
    student_id_relation: { class_id: 'class-a', student_code: 'SV001', user_id_relation: { full_name: 'Sinh viên A' } },
  });
  const attempt = (id: string, reg = registration(), resultStatus = 'PENDING_ESSAY', submitType = 'MANUAL') => ({
    id, status: 'SUBMITTED', submit_type: submitType, registration_id_relation: reg,
    exam_results_attempt_id_rel: { status: resultStatus }, grading_assignments_attempt_id_rel: [],
  });

  it('không chọn đợt thì không truy xuất tất cả bài để phân', async () => {
    const db: any = {
      examCampaigns: { findMany: jest.fn().mockResolvedValue([{ id: campaignA, name: 'Đợt A', code: 'A' }]) },
      examAttempts: { findMany: jest.fn() },
    };
    const data = await mockService(db).gradingCandidates('Bearer demo');
    expect(data.attempts).toHaveLength(0);
    expect(db.examAttempts.findMany).not.toHaveBeenCalled();
  });

  it('lọc vắng thi và chỉ thống kê lượt chấm của đợt đã chọn', async () => {
    const db: any = {
      examCampaigns: { findMany: jest.fn().mockResolvedValue([{ id: campaignA, name: 'Đợt A', code: 'A' }]) },
      examAttempts: { findMany: jest.fn().mockResolvedValue([
        attempt('a-1'), attempt('a-2', registration('ABSENT')), attempt('a-3', registration(), 'ABSENT'),
        attempt('a-4', registration(), 'PENDING_ESSAY', 'NO_SHOW'),
      ]) },
      lecturers: { findMany: jest.fn().mockResolvedValue([
        { id: 'gv-1', user_id_relation: { full_name: 'GV 1' }, lecturer_classes_lecturer_id_rel: [] },
      ]) },
      gradingAssignments: { findMany: jest.fn().mockResolvedValue([{ grader_id: 'gv-1', status: 'ASSIGNED', attempt_id_relation: { submit_type: 'MANUAL', registration_id_relation: { attendance: 'PRESENT', status: 'REGISTERED' }, exam_results_attempt_id_rel: { status: 'PENDING_ESSAY' } } }]) },
      gradingReviews: { findMany: jest.fn().mockResolvedValue([]) },
    };
    const data = await mockService(db).gradingCandidates('Bearer demo', campaignA);
    expect(data.attempts.map(a => a.id)).toEqual(['a-1']);
    expect(data.graders[0].assignedCount).toBe(1);
    expect(db.examAttempts.findMany.mock.calls[0][0].where.registration_id_relation
      .session_room_id_relation.session_subject_id_relation.session_id_relation.campaign_id).toBe(campaignA);
    expect(db.gradingAssignments.findMany.mock.calls[0][0].where.attempt_id_relation
      .registration_id_relation.session_room_id_relation.session_subject_id_relation.session_id_relation.campaign_id).toBe(campaignA);
  });

  it('tự phân bỏ qua bài vắng thi và không phân bài ngoài đợt', async () => {
    const tx: any = {
      examAttempts: { findMany: jest.fn().mockResolvedValue([
        attempt('a-1'), attempt('a-2', registration('ABSENT')), attempt('a-3', registration(), 'ABSENT'),
      ]) },
      lecturers: { findMany: jest.fn().mockResolvedValue([
        { id: 'gv-1', lecturer_classes_lecturer_id_rel: [], lecturer_code: 'GV1' },
        { id: 'gv-2', lecturer_classes_lecturer_id_rel: [], lecturer_code: 'GV2' },
      ]) },
      gradingAssignments: { findMany: jest.fn().mockResolvedValue([]) },
    };
    const db: any = {
      examCampaigns: { findUnique: jest.fn().mockResolvedValue({ id: campaignA }) },
      $transaction: async (fn: (tx: any) => Promise<any>) => fn(tx),
    };
    const service = mockService(db);
    const assign = jest.spyOn(service as any, 'allocateGradingPairs').mockResolvedValue(undefined);
    const result = await service.autoAssignGrading('Bearer demo', { campaignId: campaignA });
    expect(result.assignedAttempts).toBe(1);
    expect(assign).toHaveBeenCalledTimes(1);
    expect(assign.mock.calls[0][1]).toBe('a-1');
    expect(assign.mock.calls[0][4]).toBe(campaignA);
  });

  it('chặn phân thủ công bài khác đợt, kể cả cố gọi API trực tiếp', async () => {
    const tx: any = {
      examAttempts: { findUnique: jest.fn().mockResolvedValue({
        status: 'SUBMITTED', registration_id_relation: {
          status: 'REGISTERED', attendance: 'PRESENT', student_id_relation: { class_id: 'class-a' },
          session_room_id_relation: { session_subject_id_relation: { session_id_relation: { campaign_id: 'campaign-b' } } },
        },
        exam_results_attempt_id_rel: { status: 'PENDING_ESSAY' },
        grading_assignments_attempt_id_rel: [], attempt_questions_attempt_id_rel: [],
      }) },
      gradingAssignments: { createMany: jest.fn() },
    };
    const db: any = { $transaction: async (fn: (tx: any) => Promise<any>) => fn(tx) };
    await expect(mockService(db).assignGrading('Bearer demo','wrong-attempt',{
      campaignId: campaignA, graderIds: ['gv-1','gv-2'],
    })).rejects.toThrow(/không thuộc đợt thi/);
    expect(tx.gradingAssignments.createMany).not.toHaveBeenCalled();
  });
});
