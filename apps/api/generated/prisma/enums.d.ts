export declare const UserStatus: {
    readonly ACTIVE: "ACTIVE";
    readonly LOCKED: "LOCKED";
};
export type UserStatus = (typeof UserStatus)[keyof typeof UserStatus];
export declare const QuestionType: {
    readonly MCQ_SINGLE: "MCQ_SINGLE";
    readonly MCQ_MULTI: "MCQ_MULTI";
    readonly ESSAY: "ESSAY";
};
export type QuestionType = (typeof QuestionType)[keyof typeof QuestionType];
export declare const SelectionRuleStatus: {
    readonly DRAFT: "DRAFT";
    readonly PUBLISHED: "PUBLISHED";
};
export type SelectionRuleStatus = (typeof SelectionRuleStatus)[keyof typeof SelectionRuleStatus];
export declare const CampaignStatus: {
    readonly DRAFT: "DRAFT";
    readonly READY: "READY";
    readonly RUNNING: "RUNNING";
    readonly ENDED: "ENDED";
    readonly CLOSED: "CLOSED";
};
export type CampaignStatus = (typeof CampaignStatus)[keyof typeof CampaignStatus];
export declare const PaperCreateMode: {
    readonly MANUAL: "MANUAL";
    readonly RULE_ASSISTED: "RULE_ASSISTED";
};
export type PaperCreateMode = (typeof PaperCreateMode)[keyof typeof PaperCreateMode];
export declare const PaperStatus: {
    readonly DRAFT: "DRAFT";
    readonly LOCKED: "LOCKED";
    readonly RETIRED: "RETIRED";
};
export type PaperStatus = (typeof PaperStatus)[keyof typeof PaperStatus];
export declare const PaperSection: {
    readonly MCQ: "MCQ";
    readonly ESSAY: "ESSAY";
};
export type PaperSection = (typeof PaperSection)[keyof typeof PaperSection];
export declare const AttemptStatus: {
    readonly WAITING: "WAITING";
    readonly IN_PROGRESS: "IN_PROGRESS";
    readonly PAUSED: "PAUSED";
    readonly SUBMITTED: "SUBMITTED";
    readonly AUTO_SUBMITTED: "AUTO_SUBMITTED";
    readonly EXPELLED: "EXPELLED";
};
export type AttemptStatus = (typeof AttemptStatus)[keyof typeof AttemptStatus];
export declare const TimeAdjustmentStatus: {
    readonly PENDING: "PENDING";
    readonly APPROVED: "APPROVED";
    readonly REJECTED: "REJECTED";
    readonly APPLIED: "APPLIED";
};
export type TimeAdjustmentStatus = (typeof TimeAdjustmentStatus)[keyof typeof TimeAdjustmentStatus];
export declare const GradingAssignmentStatus: {
    readonly ASSIGNED: "ASSIGNED";
    readonly IN_PROGRESS: "IN_PROGRESS";
    readonly DONE: "DONE";
    readonly LOCKED: "LOCKED";
};
export type GradingAssignmentStatus = (typeof GradingAssignmentStatus)[keyof typeof GradingAssignmentStatus];
export declare const GradingReviewStatus: {
    readonly WAITING: "WAITING";
    readonly ACCEPTED: "ACCEPTED";
    readonly NEED_REGRADE: "NEED_REGRADE";
};
export type GradingReviewStatus = (typeof GradingReviewStatus)[keyof typeof GradingReviewStatus];
export declare const ResultVersionReason: {
    readonly INITIAL: "INITIAL";
    readonly REGRADE: "REGRADE";
    readonly APPEAL: "APPEAL";
    readonly CORRECTION: "CORRECTION";
};
export type ResultVersionReason = (typeof ResultVersionReason)[keyof typeof ResultVersionReason];
