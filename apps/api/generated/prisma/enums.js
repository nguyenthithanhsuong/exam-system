"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ResultVersionReason = exports.GradingReviewStatus = exports.GradingAssignmentStatus = exports.TimeAdjustmentStatus = exports.AttemptStatus = exports.PaperSection = exports.PaperStatus = exports.PaperCreateMode = exports.CampaignStatus = exports.SelectionRuleStatus = exports.QuestionType = exports.UserStatus = void 0;
exports.UserStatus = {
    ACTIVE: 'ACTIVE',
    LOCKED: 'LOCKED'
};
exports.QuestionType = {
    MCQ_SINGLE: 'MCQ_SINGLE',
    MCQ_MULTI: 'MCQ_MULTI',
    ESSAY: 'ESSAY'
};
exports.SelectionRuleStatus = {
    DRAFT: 'DRAFT',
    PUBLISHED: 'PUBLISHED'
};
exports.CampaignStatus = {
    DRAFT: 'DRAFT',
    READY: 'READY',
    RUNNING: 'RUNNING',
    ENDED: 'ENDED',
    CLOSED: 'CLOSED'
};
exports.PaperCreateMode = {
    MANUAL: 'MANUAL',
    RULE_ASSISTED: 'RULE_ASSISTED'
};
exports.PaperStatus = {
    DRAFT: 'DRAFT',
    LOCKED: 'LOCKED',
    RETIRED: 'RETIRED'
};
exports.PaperSection = {
    MCQ: 'MCQ',
    ESSAY: 'ESSAY'
};
exports.AttemptStatus = {
    WAITING: 'WAITING',
    IN_PROGRESS: 'IN_PROGRESS',
    PAUSED: 'PAUSED',
    SUBMITTED: 'SUBMITTED',
    AUTO_SUBMITTED: 'AUTO_SUBMITTED',
    EXPELLED: 'EXPELLED'
};
exports.TimeAdjustmentStatus = {
    PENDING: 'PENDING',
    APPROVED: 'APPROVED',
    REJECTED: 'REJECTED',
    APPLIED: 'APPLIED'
};
exports.GradingAssignmentStatus = {
    ASSIGNED: 'ASSIGNED',
    IN_PROGRESS: 'IN_PROGRESS',
    DONE: 'DONE',
    LOCKED: 'LOCKED'
};
exports.GradingReviewStatus = {
    WAITING: 'WAITING',
    ACCEPTED: 'ACCEPTED',
    NEED_REGRADE: 'NEED_REGRADE'
};
exports.ResultVersionReason = {
    INITIAL: 'INITIAL',
    REGRADE: 'REGRADE',
    APPEAL: 'APPEAL',
    CORRECTION: 'CORRECTION'
};
//# sourceMappingURL=enums.js.map