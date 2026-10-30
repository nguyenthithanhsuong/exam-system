import { PrototypeService } from './prototype.service';

describe('Essay assignment and office incident regression', () => {
  const actor = { id: 'kt-1', full_name: 'Khảo thí', roles: ['KT'] };
  function serviceWithDb(db: any) {
    const service = new PrototypeService(db);
    jest.spyOn(service as any, 'user').mockResolvedValue(actor);
    return service;
  }

  it('initializes missing essay answers without replacing existing saved text', async () => {
    const tx: any = {
      examAttempts: { findUnique: jest.fn().mockResolvedValue({
        status: 'SUBMITTED', registration_id_relation: { student_id_relation: { class_id: 'class-a' } },
        grading_assignments_attempt_id_rel: [],
        attempt_questions_attempt_id_rel: [ { id: 'aq-1', paper_question_id_relation: { section: 'ESSAY' } } ],
      }) },
      lecturers: { findMany: jest.fn().mockResolvedValue([{id:'gv-1'},{id:'gv-2'}]) },
      lecturerClasses: { count: jest.fn().mockResolvedValue(0) },
      attemptAnswers: { createMany: jest.fn().mockResolvedValue({count:0}), upsert: jest.fn() },
      gradingAssignments: { createMany: jest.fn().mockResolvedValue({count:2}) },
    };
    const db:any = { $transaction: async(fn:(tx:any)=>Promise<any>)=>fn(tx) };
    const result = await serviceWithDb(db).assignGrading('Bearer test', 'attempt-1', {graderIds:['gv-1','gv-2']});
    expect(result.assigned).toBe(true);
    expect(tx.attemptAnswers.createMany).toHaveBeenCalledWith({
      data: [{attempt_question_id:'aq-1'}], skipDuplicates:true,
    });
    expect(tx.attemptAnswers.upsert).not.toHaveBeenCalled();
    expect(tx.gradingAssignments.createMany.mock.calls[0][0].data).toHaveLength(2);
  });

  it('appends office review without rewriting the proctor report', async () => {
    const oldDetail = {note:'Sinh viên gặp sự cố lúc 13:22',actor:'gt-1'};
    const tx: any = {
      roomEvents: {
        findUnique: jest.fn().mockResolvedValue({id:'event-1',detail:oldDetail}),
        update: jest.fn().mockImplementation(({data}:any)=>({detail:data.detail})),
      },
      auditLogs: {create: jest.fn().mockResolvedValue({})},
    };
    const db:any = { $transaction: async(fn:(tx:any)=>Promise<any>)=>fn(tx) };
    const result = await serviceWithDb(db).reviewRoomEvent('Bearer test','event-1',{note:'Đã liên hệ giám thị',status:'REVIEWING'});
    expect(result.detail.note).toBe(oldDetail.note);
    expect(result.detail.officeNotes[0].note).toBe('Đã liên hệ giám thị');
    expect(tx.auditLogs.create).toHaveBeenCalled();
  });

  it('refuses incomplete bulk grading without writing any score', async () => {
    const tx: any = {
      gradingAssignments: { findFirst: jest.fn().mockResolvedValue({id:'slot-1',attempt_id:'attempt-1',status:'ASSIGNED'}) },
      attemptQuestions: { findMany: jest.fn().mockResolvedValue([
        {attempt_answers_attempt_question_id_rel:{id:'answer-1'},paper_question_id_relation:{score:'2'}},
        {attempt_answers_attempt_question_id_rel:{id:'answer-2'},paper_question_id_relation:{score:'3'}},
      ])},
      essayGrades: {upsert: jest.fn()},
    };
    const db:any = {
      lecturers:{findUnique:jest.fn().mockResolvedValue({id:'gv-1'})},
      $transaction: async(fn:(tx:any)=>Promise<any>)=>fn(tx),
    };
    const service = serviceWithDb(db);
    (service as any).user.mockResolvedValue({id:'user-gv',roles:['GV']});
    await expect(service.finishGrading('Bearer test','slot-1',{grades:[{answerId:'answer-1',score:1}]}))
      .rejects.toThrow(/đúng một điểm/);
    expect(tx.essayGrades.upsert).not.toHaveBeenCalled();
  });
});
