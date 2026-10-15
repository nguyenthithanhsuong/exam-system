"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.ExamRegistrationsScalarFieldEnum = exports.RoomProctorsScalarFieldEnum = exports.SessionRoomsScalarFieldEnum = exports.ExamRoomsScalarFieldEnum = exports.PaperQuestionsScalarFieldEnum = exports.ExamPapersScalarFieldEnum = exports.SessionSubjectsScalarFieldEnum = exports.ExamSessionsScalarFieldEnum = exports.CampaignSubjectsScalarFieldEnum = exports.ExamCampaignsScalarFieldEnum = exports.SelectionRuleItemsScalarFieldEnum = exports.SelectionRulesScalarFieldEnum = exports.QuestionImportSourcesScalarFieldEnum = exports.QuestionVersionsScalarFieldEnum = exports.QuestionsScalarFieldEnum = exports.QuestionPoolsScalarFieldEnum = exports.KnowledgeUnitsScalarFieldEnum = exports.SubjectsScalarFieldEnum = exports.LecturerClassesScalarFieldEnum = exports.LecturersScalarFieldEnum = exports.StudentsScalarFieldEnum = exports.ClassesScalarFieldEnum = exports.FacultiesScalarFieldEnum = exports.ImportJobItemsScalarFieldEnum = exports.ImportJobsScalarFieldEnum = exports.FilesScalarFieldEnum = exports.AuditLogsScalarFieldEnum = exports.AuthSessionsScalarFieldEnum = exports.UserRolesScalarFieldEnum = exports.RolesScalarFieldEnum = exports.UsersScalarFieldEnum = exports.TransactionIsolationLevel = exports.ModelName = exports.AnyNull = exports.JsonNull = exports.DbNull = exports.NullTypes = exports.prismaVersion = exports.getExtensionContext = exports.Decimal = exports.Sql = exports.raw = exports.join = exports.empty = exports.sql = exports.PrismaClientValidationError = exports.PrismaClientInitializationError = exports.PrismaClientRustPanicError = exports.PrismaClientUnknownRequestError = exports.PrismaClientKnownRequestError = void 0;
exports.defineExtension = exports.JsonNullValueFilter = exports.NullsOrder = exports.QueryMode = exports.JsonNullValueInput = exports.NullableJsonNullValueInput = exports.SortOrder = exports.ResultVersionsScalarFieldEnum = exports.ExamResultsScalarFieldEnum = exports.GradingReviewsScalarFieldEnum = exports.EssayGradesScalarFieldEnum = exports.GradingAssignmentsScalarFieldEnum = exports.TimeAdjustmentRequestsScalarFieldEnum = exports.RoomEventsScalarFieldEnum = exports.AttemptEventsScalarFieldEnum = exports.AttemptAnswerOptionsScalarFieldEnum = exports.AttemptAnswersScalarFieldEnum = exports.AttemptQuestionsScalarFieldEnum = exports.ExamAttemptsScalarFieldEnum = void 0;
const runtime = __importStar(require("@prisma/client/runtime/client"));
exports.PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError;
exports.PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError;
exports.PrismaClientRustPanicError = runtime.PrismaClientRustPanicError;
exports.PrismaClientInitializationError = runtime.PrismaClientInitializationError;
exports.PrismaClientValidationError = runtime.PrismaClientValidationError;
exports.sql = runtime.sqltag;
exports.empty = runtime.empty;
exports.join = runtime.join;
exports.raw = runtime.raw;
exports.Sql = runtime.Sql;
exports.Decimal = runtime.Decimal;
exports.getExtensionContext = runtime.Extensions.getExtensionContext;
exports.prismaVersion = {
    client: "7.10.0",
    engine: "0edf323efd1d98336f3f0a68684b56f689b900d3"
};
exports.NullTypes = {
    DbNull: runtime.NullTypes.DbNull,
    JsonNull: runtime.NullTypes.JsonNull,
    AnyNull: runtime.NullTypes.AnyNull,
};
exports.DbNull = runtime.DbNull;
exports.JsonNull = runtime.JsonNull;
exports.AnyNull = runtime.AnyNull;
exports.ModelName = {
    Users: 'Users',
    Roles: 'Roles',
    UserRoles: 'UserRoles',
    AuthSessions: 'AuthSessions',
    AuditLogs: 'AuditLogs',
    Files: 'Files',
    ImportJobs: 'ImportJobs',
    ImportJobItems: 'ImportJobItems',
    Faculties: 'Faculties',
    Classes: 'Classes',
    Students: 'Students',
    Lecturers: 'Lecturers',
    LecturerClasses: 'LecturerClasses',
    Subjects: 'Subjects',
    KnowledgeUnits: 'KnowledgeUnits',
    QuestionPools: 'QuestionPools',
    Questions: 'Questions',
    QuestionVersions: 'QuestionVersions',
    QuestionImportSources: 'QuestionImportSources',
    SelectionRules: 'SelectionRules',
    SelectionRuleItems: 'SelectionRuleItems',
    ExamCampaigns: 'ExamCampaigns',
    CampaignSubjects: 'CampaignSubjects',
    ExamSessions: 'ExamSessions',
    SessionSubjects: 'SessionSubjects',
    ExamPapers: 'ExamPapers',
    PaperQuestions: 'PaperQuestions',
    ExamRooms: 'ExamRooms',
    SessionRooms: 'SessionRooms',
    RoomProctors: 'RoomProctors',
    ExamRegistrations: 'ExamRegistrations',
    ExamAttempts: 'ExamAttempts',
    AttemptQuestions: 'AttemptQuestions',
    AttemptAnswers: 'AttemptAnswers',
    AttemptAnswerOptions: 'AttemptAnswerOptions',
    AttemptEvents: 'AttemptEvents',
    RoomEvents: 'RoomEvents',
    TimeAdjustmentRequests: 'TimeAdjustmentRequests',
    GradingAssignments: 'GradingAssignments',
    EssayGrades: 'EssayGrades',
    GradingReviews: 'GradingReviews',
    ExamResults: 'ExamResults',
    ResultVersions: 'ResultVersions'
};
exports.TransactionIsolationLevel = runtime.makeStrictEnum({
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
});
exports.UsersScalarFieldEnum = {
    id: 'id',
    username: 'username',
    password_hash: 'password_hash',
    full_name: 'full_name',
    email: 'email',
    status: 'status',
    created_at: 'created_at',
    updated_at: 'updated_at'
};
exports.RolesScalarFieldEnum = {
    id: 'id',
    code: 'code',
    name: 'name'
};
exports.UserRolesScalarFieldEnum = {
    user_id: 'user_id',
    role_id: 'role_id'
};
exports.AuthSessionsScalarFieldEnum = {
    id: 'id',
    user_id: 'user_id',
    token_hash: 'token_hash',
    device_identifier: 'device_identifier',
    ip_address: 'ip_address',
    device_info: 'device_info',
    is_active: 'is_active',
    expires_at: 'expires_at',
    revoked_at: 'revoked_at',
    last_seen_at: 'last_seen_at'
};
exports.AuditLogsScalarFieldEnum = {
    id: 'id',
    actor_user_id: 'actor_user_id',
    action: 'action',
    entity_type: 'entity_type',
    entity_id: 'entity_id',
    before_data: 'before_data',
    after_data: 'after_data',
    reason: 'reason',
    created_at: 'created_at'
};
exports.FilesScalarFieldEnum = {
    id: 'id',
    file_type: 'file_type',
    storage_key: 'storage_key',
    filename: 'filename',
    mime_type: 'mime_type',
    size_bytes: 'size_bytes',
    checksum: 'checksum',
    uploaded_by: 'uploaded_by',
    created_at: 'created_at',
    retention_status: 'retention_status'
};
exports.ImportJobsScalarFieldEnum = {
    id: 'id',
    type: 'type',
    file_id: 'file_id',
    parser_version: 'parser_version',
    status: 'status',
    total_count: 'total_count',
    success_count: 'success_count',
    error_count: 'error_count',
    created_by: 'created_by',
    accepted_at: 'accepted_at'
};
exports.ImportJobItemsScalarFieldEnum = {
    id: 'id',
    import_job_id: 'import_job_id',
    source_position: 'source_position',
    raw_data: 'raw_data',
    status: 'status',
    target_id: 'target_id',
    error_detail: 'error_detail'
};
exports.FacultiesScalarFieldEnum = {
    id: 'id',
    code: 'code',
    name: 'name',
    dean_user_id: 'dean_user_id'
};
exports.ClassesScalarFieldEnum = {
    id: 'id',
    faculty_id: 'faculty_id',
    code: 'code',
    name: 'name'
};
exports.StudentsScalarFieldEnum = {
    id: 'id',
    user_id: 'user_id',
    student_code: 'student_code',
    class_id: 'class_id'
};
exports.LecturersScalarFieldEnum = {
    id: 'id',
    user_id: 'user_id',
    lecturer_code: 'lecturer_code',
    faculty_id: 'faculty_id'
};
exports.LecturerClassesScalarFieldEnum = {
    lecturer_id: 'lecturer_id',
    class_id: 'class_id'
};
exports.SubjectsScalarFieldEnum = {
    id: 'id',
    code: 'code',
    name: 'name',
    faculty_id: 'faculty_id',
    status: 'status'
};
exports.KnowledgeUnitsScalarFieldEnum = {
    id: 'id',
    subject_id: 'subject_id',
    parent_id: 'parent_id',
    code: 'code',
    name: 'name'
};
exports.QuestionPoolsScalarFieldEnum = {
    id: 'id',
    subject_id: 'subject_id',
    name: 'name',
    status: 'status'
};
exports.QuestionsScalarFieldEnum = {
    id: 'id',
    pool_id: 'pool_id',
    knowledge_unit_id: 'knowledge_unit_id',
    type: 'type',
    difficulty_level: 'difficulty_level',
    default_score: 'default_score',
    current_version: 'current_version',
    status: 'status',
    created_by: 'created_by',
    created_at: 'created_at'
};
exports.QuestionVersionsScalarFieldEnum = {
    id: 'id',
    question_id: 'question_id',
    version: 'version',
    content: 'content',
    options_snapshot: 'options_snapshot',
    rubric_snapshot: 'rubric_snapshot',
    created_at: 'created_at'
};
exports.QuestionImportSourcesScalarFieldEnum = {
    id: 'id',
    question_id: 'question_id',
    import_job_id: 'import_job_id',
    fingerprint: 'fingerprint',
    source_identifier: 'source_identifier'
};
exports.SelectionRulesScalarFieldEnum = {
    id: 'id',
    subject_id: 'subject_id',
    name: 'name',
    status: 'status',
    proposed_by: 'proposed_by',
    published_by: 'published_by'
};
exports.SelectionRuleItemsScalarFieldEnum = {
    id: 'id',
    rule_id: 'rule_id',
    pool_id: 'pool_id',
    knowledge_unit_id: 'knowledge_unit_id',
    difficulty_level: 'difficulty_level',
    question_type: 'question_type',
    quantity: 'quantity',
    score_each: 'score_each'
};
exports.ExamCampaignsScalarFieldEnum = {
    id: 'id',
    code: 'code',
    name: 'name',
    status: 'status',
    created_by: 'created_by',
    created_at: 'created_at',
    closed_at: 'closed_at'
};
exports.CampaignSubjectsScalarFieldEnum = {
    id: 'id',
    campaign_id: 'campaign_id',
    subject_id: 'subject_id',
    pass_score: 'pass_score',
    has_essay: 'has_essay',
    status: 'status'
};
exports.ExamSessionsScalarFieldEnum = {
    id: 'id',
    campaign_id: 'campaign_id',
    code: 'code',
    name: 'name',
    start_time: 'start_time',
    status: 'status'
};
exports.SessionSubjectsScalarFieldEnum = {
    id: 'id',
    session_id: 'session_id',
    campaign_subject_id: 'campaign_subject_id',
    end_time: 'end_time',
    status: 'status'
};
exports.ExamPapersScalarFieldEnum = {
    id: 'id',
    campaign_subject_id: 'campaign_subject_id',
    title: 'title',
    create_mode: 'create_mode',
    rule_id: 'rule_id',
    shuffle_questions: 'shuffle_questions',
    shuffle_options: 'shuffle_options',
    total_score: 'total_score',
    status: 'status',
    created_by: 'created_by',
    locked_by: 'locked_by',
    locked_at: 'locked_at'
};
exports.PaperQuestionsScalarFieldEnum = {
    id: 'id',
    paper_id: 'paper_id',
    question_version_id: 'question_version_id',
    section: 'section',
    original_sort_no: 'original_sort_no',
    score: 'score'
};
exports.ExamRoomsScalarFieldEnum = {
    id: 'id',
    code: 'code',
    name: 'name',
    location: 'location',
    capacity: 'capacity',
    status: 'status'
};
exports.SessionRoomsScalarFieldEnum = {
    id: 'id',
    session_subject_id: 'session_subject_id',
    room_id: 'room_id',
    status: 'status',
    opened_at: 'opened_at',
    released_at: 'released_at',
    closed_at: 'closed_at'
};
exports.RoomProctorsScalarFieldEnum = {
    id: 'id',
    session_room_id: 'session_room_id',
    lecturer_id: 'lecturer_id',
    assigned_by: 'assigned_by',
    status: 'status'
};
exports.ExamRegistrationsScalarFieldEnum = {
    id: 'id',
    session_room_id: 'session_room_id',
    student_id: 'student_id',
    attendance: 'attendance',
    status: 'status',
    import_job_id: 'import_job_id'
};
exports.ExamAttemptsScalarFieldEnum = {
    id: 'id',
    registration_id: 'registration_id',
    paper_id: 'paper_id',
    shuffle_seed: 'shuffle_seed',
    generated_at: 'generated_at',
    started_at: 'started_at',
    deadline_at: 'deadline_at',
    submitted_at: 'submitted_at',
    submit_type: 'submit_type',
    status: 'status',
    active_session_id: 'active_session_id'
};
exports.AttemptQuestionsScalarFieldEnum = {
    id: 'id',
    attempt_id: 'attempt_id',
    paper_question_id: 'paper_question_id',
    display_sort_no: 'display_sort_no',
    option_order: 'option_order'
};
exports.AttemptAnswersScalarFieldEnum = {
    id: 'id',
    attempt_question_id: 'attempt_question_id',
    essay_text: 'essay_text',
    answer_file_id: 'answer_file_id',
    is_flagged: 'is_flagged',
    client_seq: 'client_seq',
    answer_version: 'answer_version',
    updated_at: 'updated_at'
};
exports.AttemptAnswerOptionsScalarFieldEnum = {
    answer_id: 'answer_id',
    option_key: 'option_key'
};
exports.AttemptEventsScalarFieldEnum = {
    id: 'id',
    attempt_id: 'attempt_id',
    event_type: 'event_type',
    data: 'data',
    created_at: 'created_at'
};
exports.RoomEventsScalarFieldEnum = {
    id: 'id',
    session_room_id: 'session_room_id',
    registration_id: 'registration_id',
    proctor_id: 'proctor_id',
    type: 'type',
    detail: 'detail',
    created_at: 'created_at'
};
exports.TimeAdjustmentRequestsScalarFieldEnum = {
    id: 'id',
    session_room_id: 'session_room_id',
    attempt_id: 'attempt_id',
    requested_by: 'requested_by',
    requested_minutes: 'requested_minutes',
    reason: 'reason',
    status: 'status',
    reviewed_by: 'reviewed_by',
    reviewed_at: 'reviewed_at',
    applied_at: 'applied_at'
};
exports.GradingAssignmentsScalarFieldEnum = {
    id: 'id',
    attempt_id: 'attempt_id',
    grader_id: 'grader_id',
    slot: 'slot',
    round: 'round',
    status: 'status',
    assigned_by: 'assigned_by',
    assigned_at: 'assigned_at',
    done_at: 'done_at'
};
exports.EssayGradesScalarFieldEnum = {
    id: 'id',
    assignment_id: 'assignment_id',
    answer_id: 'answer_id',
    score: 'score',
    comment: 'comment',
    graded_at: 'graded_at'
};
exports.GradingReviewsScalarFieldEnum = {
    id: 'id',
    attempt_id: 'attempt_id',
    round: 'round',
    grader1_total: 'grader1_total',
    grader2_total: 'grader2_total',
    score_gap: 'score_gap',
    average_score: 'average_score',
    status: 'status',
    evaluated_at: 'evaluated_at'
};
exports.ExamResultsScalarFieldEnum = {
    id: 'id',
    attempt_id: 'attempt_id',
    mcq_score: 'mcq_score',
    essay_score: 'essay_score',
    final_score: 'final_score',
    passed: 'passed',
    status: 'status',
    finalized_by: 'finalized_by',
    finalized_at: 'finalized_at',
    published_at: 'published_at'
};
exports.ResultVersionsScalarFieldEnum = {
    id: 'id',
    result_id: 'result_id',
    version: 'version',
    reason: 'reason',
    mcq_score: 'mcq_score',
    essay_score: 'essay_score',
    final_score: 'final_score',
    previous_version_id: 'previous_version_id',
    created_by: 'created_by',
    reason_note: 'reason_note',
    created_at: 'created_at'
};
exports.SortOrder = {
    asc: 'asc',
    desc: 'desc'
};
exports.NullableJsonNullValueInput = {
    DbNull: exports.DbNull,
    JsonNull: exports.JsonNull
};
exports.JsonNullValueInput = {
    JsonNull: exports.JsonNull
};
exports.QueryMode = {
    default: 'default',
    insensitive: 'insensitive'
};
exports.NullsOrder = {
    first: 'first',
    last: 'last'
};
exports.JsonNullValueFilter = {
    DbNull: exports.DbNull,
    JsonNull: exports.JsonNull,
    AnyNull: exports.AnyNull
};
exports.defineExtension = runtime.Extensions.defineExtension;
//# sourceMappingURL=prismaNamespace.js.map