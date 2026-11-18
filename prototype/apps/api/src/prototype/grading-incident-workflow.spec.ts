import { PrototypeService } from './prototype.service';

describe('Essay assignment and office incident regression', () => {
  const actor = { id: 'kt-1', full_name: 'Khảo thí', roles: ['KT'] };
  function serviceWithDb(db: any) {
    const service = new PrototypeService(db);
    jest.spyOn(service as any, 'user').mockResolvedValue(actor);
    return service;
  }

  it('initializes missing essay answers without replacing existing saved text', async () => {
    const campaignId = 'campaign-a';
    const tx: any = {
      examAttempts: { findUnique: jest.fn().mockResolvedValue({
        status: 'SUBMITTED', registration_id_relation: {
          student_id_relation: { class_id: 'class-a' },
          session_room_id_relation: { session_subject_id_relation: {
            session_id_relation: { campaign_id: campaignId },
          } },
        },
        grading_assignments_attempt_id_rel: [],
        attempt_questions_attempt_id_rel: [ { id: 'aq-1', paper_question_id_relation: { section: 'ESSAY' } } ],
      }) },
      lecturers: { findMany: jest.fn().mockResolvedValue([{id:'gv-1'},{id:'gv-2'}]) },
      lecturerClasses: { count: jest.fn().mockResolvedValue(0) },
      attemptAnswers: { createMany: jest.fn().mockResolvedValue({count:0}), upsert: jest.fn() },
      gradingAssignments: { createMany: jest.fn().mockResolvedValue({count:2}) },
    };
    const db:any = { $transaction: async(fn:(tx:any)=>Promise<any>)=>fn(tx) };
    const result = await serviceWithDb(db).assignGrading('Bearer test', 'attempt-1', {
      campaignId, graderIds: ['gv-1', 'gv-2'],
    });
    expect(result.assigned).toBe(true);
    expect(tx.examAttempts.findUnique).toHaveBeenCalledWith(expect.objectContaining({
      where: { id: 'attempt-1' },
    }));
    expect(tx.attemptAnswers.createMany).toHaveBeenCalledWith({
      data: [{attempt_question_id:'aq-1'}], skipDuplicates:true,
    });
    expect(tx.attemptAnswers.upsert).not.toHaveBeenCalled();
    expect(tx.gradingAssignments.createMany.mock.calls[0][0].data).toHaveLength(2);
  });

  it('rejects manual essay assignment without a selected campaign before writing', async () => {
    const tx: any = {
      examAttempts: { findUnique: jest.fn() },
      attemptAnswers: { createMany: jest.fn() },
      gradingAssignments: { createMany: jest.fn() },
    };
    const db: any = { $transaction: jest.fn(async (fn: any) => fn(tx)) };
    await expect(serviceWithDb(db).assignGrading('Bearer test', 'attempt-1', {
      graderIds: ['gv-1', 'gv-2'],
    })).rejects.toThrow(/Phải chọn đợt thi/);
    expect(db.$transaction).not.toHaveBeenCalled();
    expect(tx.attemptAnswers.createMany).not.toHaveBeenCalled();
    expect(tx.gradingAssignments.createMany).not.toHaveBeenCalled();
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
    expect(result.detail).toMatchObject({
      note: oldDetail.note,
      officeNotes: [expect.objectContaining({note: 'Đã liên hệ giám thị'})],
    });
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
  it('preserves current status on note-only review and appends a timeline entry', async () => {
    const original = { note: 'Biên bản GT', officeStatus: 'RESOLVED', officeHistory: [
      { fromStatus: 'NEW', toStatus: 'RESOLVED', at: '2026-11-01T08:00:00Z', actorId: 'kt-1' },
    ] };
    const tx: any = {
      roomEvents: {
        findUnique: jest.fn().mockResolvedValue({ id: 'event-1', detail: original }),
        update: jest.fn().mockImplementation(({data}:any) => ({detail:data.detail})),
      },
      auditLogs: {create: jest.fn().mockResolvedValue({})},
    };
    const db: any = { $transaction: jest.fn(async (fn: any) => fn(tx)) };
    const result = await serviceWithDb(db).reviewRoomEvent('Bearer test', 'event-1', { note: 'Theo dõi bổ sung' });
    expect(result.detail).toMatchObject({
      note: 'Biên bản GT', officeStatus: 'RESOLVED',
      officeHistory: [
        expect.objectContaining({fromStatus: 'NEW', toStatus: 'RESOLVED'}),
        expect.objectContaining({fromStatus: 'RESOLVED', toStatus: 'RESOLVED', note: 'Theo dõi bổ sung'}),
      ],
    });
    expect(db.$transaction).toHaveBeenCalledWith(expect.any(Function), { isolationLevel:'Serializable' });
  });

  it('records status-only transitions without manufacturing a note', async () => {
    const tx: any = {
      roomEvents: {
        findUnique: jest.fn().mockResolvedValue({ id:'event-2', detail:{note:'Báo cáo ban đầu'} }),
        update: jest.fn().mockImplementation(({data}:any) => ({detail:data.detail})),
      },
      auditLogs: {create: jest.fn().mockResolvedValue({})},
    };
    const db: any = { $transaction: async (fn: any) => fn(tx) };
    const result = await serviceWithDb(db).reviewRoomEvent('Bearer test','event-2',{status:'REVIEWING'});
    expect(result.detail).toMatchObject({
      officeHistory: [expect.objectContaining({fromStatus: 'NEW', toStatus: 'REVIEWING', note: null})],
      officeNotes: [],
    });
    expect(tx.auditLogs.create.mock.calls[0][0].data.after_data).toMatchObject({statusChanged:true,noteAdded:false});
  });

  it('rejects no-op status change and leaves event unmodified', async () => {
    const tx: any = {
      roomEvents: {
        findUnique: jest.fn().mockResolvedValue({id:'event-3',detail:{officeStatus:'NEW'}}),
        update: jest.fn(),
      },
      auditLogs: {create:jest.fn()},
    };
    const db: any = { $transaction: async (fn: any) => fn(tx) };
    await expect(serviceWithDb(db).reviewRoomEvent('Bearer test','event-3',{status:'NEW'}))
      .rejects.toThrow(/Không có nội dung/);
    expect(tx.roomEvents.update).not.toHaveBeenCalled();
  });

});
