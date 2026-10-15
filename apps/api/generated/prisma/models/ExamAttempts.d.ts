import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums.js";
import type * as Prisma from "../internal/prismaNamespace.js";
export type ExamAttemptsModel = runtime.Types.Result.DefaultSelection<Prisma.$ExamAttemptsPayload>;
export type AggregateExamAttempts = {
    _count: ExamAttemptsCountAggregateOutputType | null;
    _min: ExamAttemptsMinAggregateOutputType | null;
    _max: ExamAttemptsMaxAggregateOutputType | null;
};
export type ExamAttemptsMinAggregateOutputType = {
    id: string | null;
    registration_id: string | null;
    paper_id: string | null;
    shuffle_seed: string | null;
    generated_at: Date | null;
    started_at: Date | null;
    deadline_at: Date | null;
    submitted_at: Date | null;
    submit_type: string | null;
    status: $Enums.AttemptStatus | null;
    active_session_id: string | null;
};
export type ExamAttemptsMaxAggregateOutputType = {
    id: string | null;
    registration_id: string | null;
    paper_id: string | null;
    shuffle_seed: string | null;
    generated_at: Date | null;
    started_at: Date | null;
    deadline_at: Date | null;
    submitted_at: Date | null;
    submit_type: string | null;
    status: $Enums.AttemptStatus | null;
    active_session_id: string | null;
};
export type ExamAttemptsCountAggregateOutputType = {
    id: number;
    registration_id: number;
    paper_id: number;
    shuffle_seed: number;
    generated_at: number;
    started_at: number;
    deadline_at: number;
    submitted_at: number;
    submit_type: number;
    status: number;
    active_session_id: number;
    _all: number;
};
export type ExamAttemptsMinAggregateInputType = {
    id?: true;
    registration_id?: true;
    paper_id?: true;
    shuffle_seed?: true;
    generated_at?: true;
    started_at?: true;
    deadline_at?: true;
    submitted_at?: true;
    submit_type?: true;
    status?: true;
    active_session_id?: true;
};
export type ExamAttemptsMaxAggregateInputType = {
    id?: true;
    registration_id?: true;
    paper_id?: true;
    shuffle_seed?: true;
    generated_at?: true;
    started_at?: true;
    deadline_at?: true;
    submitted_at?: true;
    submit_type?: true;
    status?: true;
    active_session_id?: true;
};
export type ExamAttemptsCountAggregateInputType = {
    id?: true;
    registration_id?: true;
    paper_id?: true;
    shuffle_seed?: true;
    generated_at?: true;
    started_at?: true;
    deadline_at?: true;
    submitted_at?: true;
    submit_type?: true;
    status?: true;
    active_session_id?: true;
    _all?: true;
};
export type ExamAttemptsAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ExamAttemptsWhereInput;
    orderBy?: Prisma.ExamAttemptsOrderByWithRelationInput | Prisma.ExamAttemptsOrderByWithRelationInput[];
    cursor?: Prisma.ExamAttemptsWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | ExamAttemptsCountAggregateInputType;
    _min?: ExamAttemptsMinAggregateInputType;
    _max?: ExamAttemptsMaxAggregateInputType;
};
export type GetExamAttemptsAggregateType<T extends ExamAttemptsAggregateArgs> = {
    [P in keyof T & keyof AggregateExamAttempts]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateExamAttempts[P]> : Prisma.GetScalarType<T[P], AggregateExamAttempts[P]>;
};
export type ExamAttemptsGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ExamAttemptsWhereInput;
    orderBy?: Prisma.ExamAttemptsOrderByWithAggregationInput | Prisma.ExamAttemptsOrderByWithAggregationInput[];
    by: Prisma.ExamAttemptsScalarFieldEnum[] | Prisma.ExamAttemptsScalarFieldEnum;
    having?: Prisma.ExamAttemptsScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: ExamAttemptsCountAggregateInputType | true;
    _min?: ExamAttemptsMinAggregateInputType;
    _max?: ExamAttemptsMaxAggregateInputType;
};
export type ExamAttemptsGroupByOutputType = {
    id: string;
    registration_id: string;
    paper_id: string;
    shuffle_seed: string;
    generated_at: Date;
    started_at: Date | null;
    deadline_at: Date;
    submitted_at: Date | null;
    submit_type: string | null;
    status: $Enums.AttemptStatus;
    active_session_id: string | null;
    _count: ExamAttemptsCountAggregateOutputType | null;
    _min: ExamAttemptsMinAggregateOutputType | null;
    _max: ExamAttemptsMaxAggregateOutputType | null;
};
export type GetExamAttemptsGroupByPayload<T extends ExamAttemptsGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<ExamAttemptsGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof ExamAttemptsGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], ExamAttemptsGroupByOutputType[P]> : Prisma.GetScalarType<T[P], ExamAttemptsGroupByOutputType[P]>;
}>>;
export type ExamAttemptsWhereInput = {
    AND?: Prisma.ExamAttemptsWhereInput | Prisma.ExamAttemptsWhereInput[];
    OR?: Prisma.ExamAttemptsWhereInput[];
    NOT?: Prisma.ExamAttemptsWhereInput | Prisma.ExamAttemptsWhereInput[];
    id?: Prisma.UuidFilter<"ExamAttempts"> | string;
    registration_id?: Prisma.UuidFilter<"ExamAttempts"> | string;
    paper_id?: Prisma.UuidFilter<"ExamAttempts"> | string;
    shuffle_seed?: Prisma.StringFilter<"ExamAttempts"> | string;
    generated_at?: Prisma.DateTimeFilter<"ExamAttempts"> | Date | string;
    started_at?: Prisma.DateTimeNullableFilter<"ExamAttempts"> | Date | string | null;
    deadline_at?: Prisma.DateTimeFilter<"ExamAttempts"> | Date | string;
    submitted_at?: Prisma.DateTimeNullableFilter<"ExamAttempts"> | Date | string | null;
    submit_type?: Prisma.StringNullableFilter<"ExamAttempts"> | string | null;
    status?: Prisma.EnumAttemptStatusFilter<"ExamAttempts"> | $Enums.AttemptStatus;
    active_session_id?: Prisma.UuidNullableFilter<"ExamAttempts"> | string | null;
    registration_id_relation?: Prisma.XOR<Prisma.ExamRegistrationsScalarRelationFilter, Prisma.ExamRegistrationsWhereInput>;
    paper_id_relation?: Prisma.XOR<Prisma.ExamPapersScalarRelationFilter, Prisma.ExamPapersWhereInput>;
    active_session_id_relation?: Prisma.XOR<Prisma.AuthSessionsNullableScalarRelationFilter, Prisma.AuthSessionsWhereInput> | null;
    attempt_questions_attempt_id_rel?: Prisma.AttemptQuestionsListRelationFilter;
    attempt_events_attempt_id_rel?: Prisma.AttemptEventsListRelationFilter;
    time_adjustment_requests_attempt_id_rel?: Prisma.TimeAdjustmentRequestsListRelationFilter;
    grading_assignments_attempt_id_rel?: Prisma.GradingAssignmentsListRelationFilter;
    grading_reviews_attempt_id_rel?: Prisma.GradingReviewsListRelationFilter;
    exam_results_attempt_id_rel?: Prisma.XOR<Prisma.ExamResultsNullableScalarRelationFilter, Prisma.ExamResultsWhereInput> | null;
};
export type ExamAttemptsOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    registration_id?: Prisma.SortOrder;
    paper_id?: Prisma.SortOrder;
    shuffle_seed?: Prisma.SortOrder;
    generated_at?: Prisma.SortOrder;
    started_at?: Prisma.SortOrderInput | Prisma.SortOrder;
    deadline_at?: Prisma.SortOrder;
    submitted_at?: Prisma.SortOrderInput | Prisma.SortOrder;
    submit_type?: Prisma.SortOrderInput | Prisma.SortOrder;
    status?: Prisma.SortOrder;
    active_session_id?: Prisma.SortOrderInput | Prisma.SortOrder;
    registration_id_relation?: Prisma.ExamRegistrationsOrderByWithRelationInput;
    paper_id_relation?: Prisma.ExamPapersOrderByWithRelationInput;
    active_session_id_relation?: Prisma.AuthSessionsOrderByWithRelationInput;
    attempt_questions_attempt_id_rel?: Prisma.AttemptQuestionsOrderByRelationAggregateInput;
    attempt_events_attempt_id_rel?: Prisma.AttemptEventsOrderByRelationAggregateInput;
    time_adjustment_requests_attempt_id_rel?: Prisma.TimeAdjustmentRequestsOrderByRelationAggregateInput;
    grading_assignments_attempt_id_rel?: Prisma.GradingAssignmentsOrderByRelationAggregateInput;
    grading_reviews_attempt_id_rel?: Prisma.GradingReviewsOrderByRelationAggregateInput;
    exam_results_attempt_id_rel?: Prisma.ExamResultsOrderByWithRelationInput;
};
export type ExamAttemptsWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    registration_id?: string;
    AND?: Prisma.ExamAttemptsWhereInput | Prisma.ExamAttemptsWhereInput[];
    OR?: Prisma.ExamAttemptsWhereInput[];
    NOT?: Prisma.ExamAttemptsWhereInput | Prisma.ExamAttemptsWhereInput[];
    paper_id?: Prisma.UuidFilter<"ExamAttempts"> | string;
    shuffle_seed?: Prisma.StringFilter<"ExamAttempts"> | string;
    generated_at?: Prisma.DateTimeFilter<"ExamAttempts"> | Date | string;
    started_at?: Prisma.DateTimeNullableFilter<"ExamAttempts"> | Date | string | null;
    deadline_at?: Prisma.DateTimeFilter<"ExamAttempts"> | Date | string;
    submitted_at?: Prisma.DateTimeNullableFilter<"ExamAttempts"> | Date | string | null;
    submit_type?: Prisma.StringNullableFilter<"ExamAttempts"> | string | null;
    status?: Prisma.EnumAttemptStatusFilter<"ExamAttempts"> | $Enums.AttemptStatus;
    active_session_id?: Prisma.UuidNullableFilter<"ExamAttempts"> | string | null;
    registration_id_relation?: Prisma.XOR<Prisma.ExamRegistrationsScalarRelationFilter, Prisma.ExamRegistrationsWhereInput>;
    paper_id_relation?: Prisma.XOR<Prisma.ExamPapersScalarRelationFilter, Prisma.ExamPapersWhereInput>;
    active_session_id_relation?: Prisma.XOR<Prisma.AuthSessionsNullableScalarRelationFilter, Prisma.AuthSessionsWhereInput> | null;
    attempt_questions_attempt_id_rel?: Prisma.AttemptQuestionsListRelationFilter;
    attempt_events_attempt_id_rel?: Prisma.AttemptEventsListRelationFilter;
    time_adjustment_requests_attempt_id_rel?: Prisma.TimeAdjustmentRequestsListRelationFilter;
    grading_assignments_attempt_id_rel?: Prisma.GradingAssignmentsListRelationFilter;
    grading_reviews_attempt_id_rel?: Prisma.GradingReviewsListRelationFilter;
    exam_results_attempt_id_rel?: Prisma.XOR<Prisma.ExamResultsNullableScalarRelationFilter, Prisma.ExamResultsWhereInput> | null;
}, "id" | "registration_id">;
export type ExamAttemptsOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    registration_id?: Prisma.SortOrder;
    paper_id?: Prisma.SortOrder;
    shuffle_seed?: Prisma.SortOrder;
    generated_at?: Prisma.SortOrder;
    started_at?: Prisma.SortOrderInput | Prisma.SortOrder;
    deadline_at?: Prisma.SortOrder;
    submitted_at?: Prisma.SortOrderInput | Prisma.SortOrder;
    submit_type?: Prisma.SortOrderInput | Prisma.SortOrder;
    status?: Prisma.SortOrder;
    active_session_id?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.ExamAttemptsCountOrderByAggregateInput;
    _max?: Prisma.ExamAttemptsMaxOrderByAggregateInput;
    _min?: Prisma.ExamAttemptsMinOrderByAggregateInput;
};
export type ExamAttemptsScalarWhereWithAggregatesInput = {
    AND?: Prisma.ExamAttemptsScalarWhereWithAggregatesInput | Prisma.ExamAttemptsScalarWhereWithAggregatesInput[];
    OR?: Prisma.ExamAttemptsScalarWhereWithAggregatesInput[];
    NOT?: Prisma.ExamAttemptsScalarWhereWithAggregatesInput | Prisma.ExamAttemptsScalarWhereWithAggregatesInput[];
    id?: Prisma.UuidWithAggregatesFilter<"ExamAttempts"> | string;
    registration_id?: Prisma.UuidWithAggregatesFilter<"ExamAttempts"> | string;
    paper_id?: Prisma.UuidWithAggregatesFilter<"ExamAttempts"> | string;
    shuffle_seed?: Prisma.StringWithAggregatesFilter<"ExamAttempts"> | string;
    generated_at?: Prisma.DateTimeWithAggregatesFilter<"ExamAttempts"> | Date | string;
    started_at?: Prisma.DateTimeNullableWithAggregatesFilter<"ExamAttempts"> | Date | string | null;
    deadline_at?: Prisma.DateTimeWithAggregatesFilter<"ExamAttempts"> | Date | string;
    submitted_at?: Prisma.DateTimeNullableWithAggregatesFilter<"ExamAttempts"> | Date | string | null;
    submit_type?: Prisma.StringNullableWithAggregatesFilter<"ExamAttempts"> | string | null;
    status?: Prisma.EnumAttemptStatusWithAggregatesFilter<"ExamAttempts"> | $Enums.AttemptStatus;
    active_session_id?: Prisma.UuidNullableWithAggregatesFilter<"ExamAttempts"> | string | null;
};
export type ExamAttemptsCreateInput = {
    id?: string;
    shuffle_seed: string;
    generated_at?: Date | string;
    started_at?: Date | string | null;
    deadline_at: Date | string;
    submitted_at?: Date | string | null;
    submit_type?: string | null;
    status: $Enums.AttemptStatus;
    registration_id_relation: Prisma.ExamRegistrationsCreateNestedOneWithoutExam_attempts_registration_id_relInput;
    paper_id_relation: Prisma.ExamPapersCreateNestedOneWithoutExam_attempts_paper_id_relInput;
    active_session_id_relation?: Prisma.AuthSessionsCreateNestedOneWithoutExam_attempts_active_session_id_relInput;
    attempt_questions_attempt_id_rel?: Prisma.AttemptQuestionsCreateNestedManyWithoutAttempt_id_relationInput;
    attempt_events_attempt_id_rel?: Prisma.AttemptEventsCreateNestedManyWithoutAttempt_id_relationInput;
    time_adjustment_requests_attempt_id_rel?: Prisma.TimeAdjustmentRequestsCreateNestedManyWithoutAttempt_id_relationInput;
    grading_assignments_attempt_id_rel?: Prisma.GradingAssignmentsCreateNestedManyWithoutAttempt_id_relationInput;
    grading_reviews_attempt_id_rel?: Prisma.GradingReviewsCreateNestedManyWithoutAttempt_id_relationInput;
    exam_results_attempt_id_rel?: Prisma.ExamResultsCreateNestedOneWithoutAttempt_id_relationInput;
};
export type ExamAttemptsUncheckedCreateInput = {
    id?: string;
    registration_id: string;
    paper_id: string;
    shuffle_seed: string;
    generated_at?: Date | string;
    started_at?: Date | string | null;
    deadline_at: Date | string;
    submitted_at?: Date | string | null;
    submit_type?: string | null;
    status: $Enums.AttemptStatus;
    active_session_id?: string | null;
    attempt_questions_attempt_id_rel?: Prisma.AttemptQuestionsUncheckedCreateNestedManyWithoutAttempt_id_relationInput;
    attempt_events_attempt_id_rel?: Prisma.AttemptEventsUncheckedCreateNestedManyWithoutAttempt_id_relationInput;
    time_adjustment_requests_attempt_id_rel?: Prisma.TimeAdjustmentRequestsUncheckedCreateNestedManyWithoutAttempt_id_relationInput;
    grading_assignments_attempt_id_rel?: Prisma.GradingAssignmentsUncheckedCreateNestedManyWithoutAttempt_id_relationInput;
    grading_reviews_attempt_id_rel?: Prisma.GradingReviewsUncheckedCreateNestedManyWithoutAttempt_id_relationInput;
    exam_results_attempt_id_rel?: Prisma.ExamResultsUncheckedCreateNestedOneWithoutAttempt_id_relationInput;
};
export type ExamAttemptsUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    shuffle_seed?: Prisma.StringFieldUpdateOperationsInput | string;
    generated_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    started_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deadline_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    submitted_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    submit_type?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumAttemptStatusFieldUpdateOperationsInput | $Enums.AttemptStatus;
    registration_id_relation?: Prisma.ExamRegistrationsUpdateOneRequiredWithoutExam_attempts_registration_id_relNestedInput;
    paper_id_relation?: Prisma.ExamPapersUpdateOneRequiredWithoutExam_attempts_paper_id_relNestedInput;
    active_session_id_relation?: Prisma.AuthSessionsUpdateOneWithoutExam_attempts_active_session_id_relNestedInput;
    attempt_questions_attempt_id_rel?: Prisma.AttemptQuestionsUpdateManyWithoutAttempt_id_relationNestedInput;
    attempt_events_attempt_id_rel?: Prisma.AttemptEventsUpdateManyWithoutAttempt_id_relationNestedInput;
    time_adjustment_requests_attempt_id_rel?: Prisma.TimeAdjustmentRequestsUpdateManyWithoutAttempt_id_relationNestedInput;
    grading_assignments_attempt_id_rel?: Prisma.GradingAssignmentsUpdateManyWithoutAttempt_id_relationNestedInput;
    grading_reviews_attempt_id_rel?: Prisma.GradingReviewsUpdateManyWithoutAttempt_id_relationNestedInput;
    exam_results_attempt_id_rel?: Prisma.ExamResultsUpdateOneWithoutAttempt_id_relationNestedInput;
};
export type ExamAttemptsUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    registration_id?: Prisma.StringFieldUpdateOperationsInput | string;
    paper_id?: Prisma.StringFieldUpdateOperationsInput | string;
    shuffle_seed?: Prisma.StringFieldUpdateOperationsInput | string;
    generated_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    started_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deadline_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    submitted_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    submit_type?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumAttemptStatusFieldUpdateOperationsInput | $Enums.AttemptStatus;
    active_session_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    attempt_questions_attempt_id_rel?: Prisma.AttemptQuestionsUncheckedUpdateManyWithoutAttempt_id_relationNestedInput;
    attempt_events_attempt_id_rel?: Prisma.AttemptEventsUncheckedUpdateManyWithoutAttempt_id_relationNestedInput;
    time_adjustment_requests_attempt_id_rel?: Prisma.TimeAdjustmentRequestsUncheckedUpdateManyWithoutAttempt_id_relationNestedInput;
    grading_assignments_attempt_id_rel?: Prisma.GradingAssignmentsUncheckedUpdateManyWithoutAttempt_id_relationNestedInput;
    grading_reviews_attempt_id_rel?: Prisma.GradingReviewsUncheckedUpdateManyWithoutAttempt_id_relationNestedInput;
    exam_results_attempt_id_rel?: Prisma.ExamResultsUncheckedUpdateOneWithoutAttempt_id_relationNestedInput;
};
export type ExamAttemptsCreateManyInput = {
    id?: string;
    registration_id: string;
    paper_id: string;
    shuffle_seed: string;
    generated_at?: Date | string;
    started_at?: Date | string | null;
    deadline_at: Date | string;
    submitted_at?: Date | string | null;
    submit_type?: string | null;
    status: $Enums.AttemptStatus;
    active_session_id?: string | null;
};
export type ExamAttemptsUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    shuffle_seed?: Prisma.StringFieldUpdateOperationsInput | string;
    generated_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    started_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deadline_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    submitted_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    submit_type?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumAttemptStatusFieldUpdateOperationsInput | $Enums.AttemptStatus;
};
export type ExamAttemptsUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    registration_id?: Prisma.StringFieldUpdateOperationsInput | string;
    paper_id?: Prisma.StringFieldUpdateOperationsInput | string;
    shuffle_seed?: Prisma.StringFieldUpdateOperationsInput | string;
    generated_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    started_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deadline_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    submitted_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    submit_type?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumAttemptStatusFieldUpdateOperationsInput | $Enums.AttemptStatus;
    active_session_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type ExamAttemptsListRelationFilter = {
    every?: Prisma.ExamAttemptsWhereInput;
    some?: Prisma.ExamAttemptsWhereInput;
    none?: Prisma.ExamAttemptsWhereInput;
};
export type ExamAttemptsOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type ExamAttemptsNullableScalarRelationFilter = {
    is?: Prisma.ExamAttemptsWhereInput | null;
    isNot?: Prisma.ExamAttemptsWhereInput | null;
};
export type ExamAttemptsCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    registration_id?: Prisma.SortOrder;
    paper_id?: Prisma.SortOrder;
    shuffle_seed?: Prisma.SortOrder;
    generated_at?: Prisma.SortOrder;
    started_at?: Prisma.SortOrder;
    deadline_at?: Prisma.SortOrder;
    submitted_at?: Prisma.SortOrder;
    submit_type?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    active_session_id?: Prisma.SortOrder;
};
export type ExamAttemptsMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    registration_id?: Prisma.SortOrder;
    paper_id?: Prisma.SortOrder;
    shuffle_seed?: Prisma.SortOrder;
    generated_at?: Prisma.SortOrder;
    started_at?: Prisma.SortOrder;
    deadline_at?: Prisma.SortOrder;
    submitted_at?: Prisma.SortOrder;
    submit_type?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    active_session_id?: Prisma.SortOrder;
};
export type ExamAttemptsMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    registration_id?: Prisma.SortOrder;
    paper_id?: Prisma.SortOrder;
    shuffle_seed?: Prisma.SortOrder;
    generated_at?: Prisma.SortOrder;
    started_at?: Prisma.SortOrder;
    deadline_at?: Prisma.SortOrder;
    submitted_at?: Prisma.SortOrder;
    submit_type?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    active_session_id?: Prisma.SortOrder;
};
export type ExamAttemptsScalarRelationFilter = {
    is?: Prisma.ExamAttemptsWhereInput;
    isNot?: Prisma.ExamAttemptsWhereInput;
};
export type ExamAttemptsCreateNestedManyWithoutActive_session_id_relationInput = {
    create?: Prisma.XOR<Prisma.ExamAttemptsCreateWithoutActive_session_id_relationInput, Prisma.ExamAttemptsUncheckedCreateWithoutActive_session_id_relationInput> | Prisma.ExamAttemptsCreateWithoutActive_session_id_relationInput[] | Prisma.ExamAttemptsUncheckedCreateWithoutActive_session_id_relationInput[];
    connectOrCreate?: Prisma.ExamAttemptsCreateOrConnectWithoutActive_session_id_relationInput | Prisma.ExamAttemptsCreateOrConnectWithoutActive_session_id_relationInput[];
    createMany?: Prisma.ExamAttemptsCreateManyActive_session_id_relationInputEnvelope;
    connect?: Prisma.ExamAttemptsWhereUniqueInput | Prisma.ExamAttemptsWhereUniqueInput[];
};
export type ExamAttemptsUncheckedCreateNestedManyWithoutActive_session_id_relationInput = {
    create?: Prisma.XOR<Prisma.ExamAttemptsCreateWithoutActive_session_id_relationInput, Prisma.ExamAttemptsUncheckedCreateWithoutActive_session_id_relationInput> | Prisma.ExamAttemptsCreateWithoutActive_session_id_relationInput[] | Prisma.ExamAttemptsUncheckedCreateWithoutActive_session_id_relationInput[];
    connectOrCreate?: Prisma.ExamAttemptsCreateOrConnectWithoutActive_session_id_relationInput | Prisma.ExamAttemptsCreateOrConnectWithoutActive_session_id_relationInput[];
    createMany?: Prisma.ExamAttemptsCreateManyActive_session_id_relationInputEnvelope;
    connect?: Prisma.ExamAttemptsWhereUniqueInput | Prisma.ExamAttemptsWhereUniqueInput[];
};
export type ExamAttemptsUpdateManyWithoutActive_session_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.ExamAttemptsCreateWithoutActive_session_id_relationInput, Prisma.ExamAttemptsUncheckedCreateWithoutActive_session_id_relationInput> | Prisma.ExamAttemptsCreateWithoutActive_session_id_relationInput[] | Prisma.ExamAttemptsUncheckedCreateWithoutActive_session_id_relationInput[];
    connectOrCreate?: Prisma.ExamAttemptsCreateOrConnectWithoutActive_session_id_relationInput | Prisma.ExamAttemptsCreateOrConnectWithoutActive_session_id_relationInput[];
    upsert?: Prisma.ExamAttemptsUpsertWithWhereUniqueWithoutActive_session_id_relationInput | Prisma.ExamAttemptsUpsertWithWhereUniqueWithoutActive_session_id_relationInput[];
    createMany?: Prisma.ExamAttemptsCreateManyActive_session_id_relationInputEnvelope;
    set?: Prisma.ExamAttemptsWhereUniqueInput | Prisma.ExamAttemptsWhereUniqueInput[];
    disconnect?: Prisma.ExamAttemptsWhereUniqueInput | Prisma.ExamAttemptsWhereUniqueInput[];
    delete?: Prisma.ExamAttemptsWhereUniqueInput | Prisma.ExamAttemptsWhereUniqueInput[];
    connect?: Prisma.ExamAttemptsWhereUniqueInput | Prisma.ExamAttemptsWhereUniqueInput[];
    update?: Prisma.ExamAttemptsUpdateWithWhereUniqueWithoutActive_session_id_relationInput | Prisma.ExamAttemptsUpdateWithWhereUniqueWithoutActive_session_id_relationInput[];
    updateMany?: Prisma.ExamAttemptsUpdateManyWithWhereWithoutActive_session_id_relationInput | Prisma.ExamAttemptsUpdateManyWithWhereWithoutActive_session_id_relationInput[];
    deleteMany?: Prisma.ExamAttemptsScalarWhereInput | Prisma.ExamAttemptsScalarWhereInput[];
};
export type ExamAttemptsUncheckedUpdateManyWithoutActive_session_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.ExamAttemptsCreateWithoutActive_session_id_relationInput, Prisma.ExamAttemptsUncheckedCreateWithoutActive_session_id_relationInput> | Prisma.ExamAttemptsCreateWithoutActive_session_id_relationInput[] | Prisma.ExamAttemptsUncheckedCreateWithoutActive_session_id_relationInput[];
    connectOrCreate?: Prisma.ExamAttemptsCreateOrConnectWithoutActive_session_id_relationInput | Prisma.ExamAttemptsCreateOrConnectWithoutActive_session_id_relationInput[];
    upsert?: Prisma.ExamAttemptsUpsertWithWhereUniqueWithoutActive_session_id_relationInput | Prisma.ExamAttemptsUpsertWithWhereUniqueWithoutActive_session_id_relationInput[];
    createMany?: Prisma.ExamAttemptsCreateManyActive_session_id_relationInputEnvelope;
    set?: Prisma.ExamAttemptsWhereUniqueInput | Prisma.ExamAttemptsWhereUniqueInput[];
    disconnect?: Prisma.ExamAttemptsWhereUniqueInput | Prisma.ExamAttemptsWhereUniqueInput[];
    delete?: Prisma.ExamAttemptsWhereUniqueInput | Prisma.ExamAttemptsWhereUniqueInput[];
    connect?: Prisma.ExamAttemptsWhereUniqueInput | Prisma.ExamAttemptsWhereUniqueInput[];
    update?: Prisma.ExamAttemptsUpdateWithWhereUniqueWithoutActive_session_id_relationInput | Prisma.ExamAttemptsUpdateWithWhereUniqueWithoutActive_session_id_relationInput[];
    updateMany?: Prisma.ExamAttemptsUpdateManyWithWhereWithoutActive_session_id_relationInput | Prisma.ExamAttemptsUpdateManyWithWhereWithoutActive_session_id_relationInput[];
    deleteMany?: Prisma.ExamAttemptsScalarWhereInput | Prisma.ExamAttemptsScalarWhereInput[];
};
export type ExamAttemptsCreateNestedManyWithoutPaper_id_relationInput = {
    create?: Prisma.XOR<Prisma.ExamAttemptsCreateWithoutPaper_id_relationInput, Prisma.ExamAttemptsUncheckedCreateWithoutPaper_id_relationInput> | Prisma.ExamAttemptsCreateWithoutPaper_id_relationInput[] | Prisma.ExamAttemptsUncheckedCreateWithoutPaper_id_relationInput[];
    connectOrCreate?: Prisma.ExamAttemptsCreateOrConnectWithoutPaper_id_relationInput | Prisma.ExamAttemptsCreateOrConnectWithoutPaper_id_relationInput[];
    createMany?: Prisma.ExamAttemptsCreateManyPaper_id_relationInputEnvelope;
    connect?: Prisma.ExamAttemptsWhereUniqueInput | Prisma.ExamAttemptsWhereUniqueInput[];
};
export type ExamAttemptsUncheckedCreateNestedManyWithoutPaper_id_relationInput = {
    create?: Prisma.XOR<Prisma.ExamAttemptsCreateWithoutPaper_id_relationInput, Prisma.ExamAttemptsUncheckedCreateWithoutPaper_id_relationInput> | Prisma.ExamAttemptsCreateWithoutPaper_id_relationInput[] | Prisma.ExamAttemptsUncheckedCreateWithoutPaper_id_relationInput[];
    connectOrCreate?: Prisma.ExamAttemptsCreateOrConnectWithoutPaper_id_relationInput | Prisma.ExamAttemptsCreateOrConnectWithoutPaper_id_relationInput[];
    createMany?: Prisma.ExamAttemptsCreateManyPaper_id_relationInputEnvelope;
    connect?: Prisma.ExamAttemptsWhereUniqueInput | Prisma.ExamAttemptsWhereUniqueInput[];
};
export type ExamAttemptsUpdateManyWithoutPaper_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.ExamAttemptsCreateWithoutPaper_id_relationInput, Prisma.ExamAttemptsUncheckedCreateWithoutPaper_id_relationInput> | Prisma.ExamAttemptsCreateWithoutPaper_id_relationInput[] | Prisma.ExamAttemptsUncheckedCreateWithoutPaper_id_relationInput[];
    connectOrCreate?: Prisma.ExamAttemptsCreateOrConnectWithoutPaper_id_relationInput | Prisma.ExamAttemptsCreateOrConnectWithoutPaper_id_relationInput[];
    upsert?: Prisma.ExamAttemptsUpsertWithWhereUniqueWithoutPaper_id_relationInput | Prisma.ExamAttemptsUpsertWithWhereUniqueWithoutPaper_id_relationInput[];
    createMany?: Prisma.ExamAttemptsCreateManyPaper_id_relationInputEnvelope;
    set?: Prisma.ExamAttemptsWhereUniqueInput | Prisma.ExamAttemptsWhereUniqueInput[];
    disconnect?: Prisma.ExamAttemptsWhereUniqueInput | Prisma.ExamAttemptsWhereUniqueInput[];
    delete?: Prisma.ExamAttemptsWhereUniqueInput | Prisma.ExamAttemptsWhereUniqueInput[];
    connect?: Prisma.ExamAttemptsWhereUniqueInput | Prisma.ExamAttemptsWhereUniqueInput[];
    update?: Prisma.ExamAttemptsUpdateWithWhereUniqueWithoutPaper_id_relationInput | Prisma.ExamAttemptsUpdateWithWhereUniqueWithoutPaper_id_relationInput[];
    updateMany?: Prisma.ExamAttemptsUpdateManyWithWhereWithoutPaper_id_relationInput | Prisma.ExamAttemptsUpdateManyWithWhereWithoutPaper_id_relationInput[];
    deleteMany?: Prisma.ExamAttemptsScalarWhereInput | Prisma.ExamAttemptsScalarWhereInput[];
};
export type ExamAttemptsUncheckedUpdateManyWithoutPaper_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.ExamAttemptsCreateWithoutPaper_id_relationInput, Prisma.ExamAttemptsUncheckedCreateWithoutPaper_id_relationInput> | Prisma.ExamAttemptsCreateWithoutPaper_id_relationInput[] | Prisma.ExamAttemptsUncheckedCreateWithoutPaper_id_relationInput[];
    connectOrCreate?: Prisma.ExamAttemptsCreateOrConnectWithoutPaper_id_relationInput | Prisma.ExamAttemptsCreateOrConnectWithoutPaper_id_relationInput[];
    upsert?: Prisma.ExamAttemptsUpsertWithWhereUniqueWithoutPaper_id_relationInput | Prisma.ExamAttemptsUpsertWithWhereUniqueWithoutPaper_id_relationInput[];
    createMany?: Prisma.ExamAttemptsCreateManyPaper_id_relationInputEnvelope;
    set?: Prisma.ExamAttemptsWhereUniqueInput | Prisma.ExamAttemptsWhereUniqueInput[];
    disconnect?: Prisma.ExamAttemptsWhereUniqueInput | Prisma.ExamAttemptsWhereUniqueInput[];
    delete?: Prisma.ExamAttemptsWhereUniqueInput | Prisma.ExamAttemptsWhereUniqueInput[];
    connect?: Prisma.ExamAttemptsWhereUniqueInput | Prisma.ExamAttemptsWhereUniqueInput[];
    update?: Prisma.ExamAttemptsUpdateWithWhereUniqueWithoutPaper_id_relationInput | Prisma.ExamAttemptsUpdateWithWhereUniqueWithoutPaper_id_relationInput[];
    updateMany?: Prisma.ExamAttemptsUpdateManyWithWhereWithoutPaper_id_relationInput | Prisma.ExamAttemptsUpdateManyWithWhereWithoutPaper_id_relationInput[];
    deleteMany?: Prisma.ExamAttemptsScalarWhereInput | Prisma.ExamAttemptsScalarWhereInput[];
};
export type ExamAttemptsCreateNestedOneWithoutRegistration_id_relationInput = {
    create?: Prisma.XOR<Prisma.ExamAttemptsCreateWithoutRegistration_id_relationInput, Prisma.ExamAttemptsUncheckedCreateWithoutRegistration_id_relationInput>;
    connectOrCreate?: Prisma.ExamAttemptsCreateOrConnectWithoutRegistration_id_relationInput;
    connect?: Prisma.ExamAttemptsWhereUniqueInput;
};
export type ExamAttemptsUncheckedCreateNestedOneWithoutRegistration_id_relationInput = {
    create?: Prisma.XOR<Prisma.ExamAttemptsCreateWithoutRegistration_id_relationInput, Prisma.ExamAttemptsUncheckedCreateWithoutRegistration_id_relationInput>;
    connectOrCreate?: Prisma.ExamAttemptsCreateOrConnectWithoutRegistration_id_relationInput;
    connect?: Prisma.ExamAttemptsWhereUniqueInput;
};
export type ExamAttemptsUpdateOneWithoutRegistration_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.ExamAttemptsCreateWithoutRegistration_id_relationInput, Prisma.ExamAttemptsUncheckedCreateWithoutRegistration_id_relationInput>;
    connectOrCreate?: Prisma.ExamAttemptsCreateOrConnectWithoutRegistration_id_relationInput;
    upsert?: Prisma.ExamAttemptsUpsertWithoutRegistration_id_relationInput;
    disconnect?: Prisma.ExamAttemptsWhereInput | boolean;
    delete?: Prisma.ExamAttemptsWhereInput | boolean;
    connect?: Prisma.ExamAttemptsWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.ExamAttemptsUpdateToOneWithWhereWithoutRegistration_id_relationInput, Prisma.ExamAttemptsUpdateWithoutRegistration_id_relationInput>, Prisma.ExamAttemptsUncheckedUpdateWithoutRegistration_id_relationInput>;
};
export type ExamAttemptsUncheckedUpdateOneWithoutRegistration_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.ExamAttemptsCreateWithoutRegistration_id_relationInput, Prisma.ExamAttemptsUncheckedCreateWithoutRegistration_id_relationInput>;
    connectOrCreate?: Prisma.ExamAttemptsCreateOrConnectWithoutRegistration_id_relationInput;
    upsert?: Prisma.ExamAttemptsUpsertWithoutRegistration_id_relationInput;
    disconnect?: Prisma.ExamAttemptsWhereInput | boolean;
    delete?: Prisma.ExamAttemptsWhereInput | boolean;
    connect?: Prisma.ExamAttemptsWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.ExamAttemptsUpdateToOneWithWhereWithoutRegistration_id_relationInput, Prisma.ExamAttemptsUpdateWithoutRegistration_id_relationInput>, Prisma.ExamAttemptsUncheckedUpdateWithoutRegistration_id_relationInput>;
};
export type EnumAttemptStatusFieldUpdateOperationsInput = {
    set?: $Enums.AttemptStatus;
};
export type ExamAttemptsCreateNestedOneWithoutAttempt_questions_attempt_id_relInput = {
    create?: Prisma.XOR<Prisma.ExamAttemptsCreateWithoutAttempt_questions_attempt_id_relInput, Prisma.ExamAttemptsUncheckedCreateWithoutAttempt_questions_attempt_id_relInput>;
    connectOrCreate?: Prisma.ExamAttemptsCreateOrConnectWithoutAttempt_questions_attempt_id_relInput;
    connect?: Prisma.ExamAttemptsWhereUniqueInput;
};
export type ExamAttemptsUpdateOneRequiredWithoutAttempt_questions_attempt_id_relNestedInput = {
    create?: Prisma.XOR<Prisma.ExamAttemptsCreateWithoutAttempt_questions_attempt_id_relInput, Prisma.ExamAttemptsUncheckedCreateWithoutAttempt_questions_attempt_id_relInput>;
    connectOrCreate?: Prisma.ExamAttemptsCreateOrConnectWithoutAttempt_questions_attempt_id_relInput;
    upsert?: Prisma.ExamAttemptsUpsertWithoutAttempt_questions_attempt_id_relInput;
    connect?: Prisma.ExamAttemptsWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.ExamAttemptsUpdateToOneWithWhereWithoutAttempt_questions_attempt_id_relInput, Prisma.ExamAttemptsUpdateWithoutAttempt_questions_attempt_id_relInput>, Prisma.ExamAttemptsUncheckedUpdateWithoutAttempt_questions_attempt_id_relInput>;
};
export type ExamAttemptsCreateNestedOneWithoutAttempt_events_attempt_id_relInput = {
    create?: Prisma.XOR<Prisma.ExamAttemptsCreateWithoutAttempt_events_attempt_id_relInput, Prisma.ExamAttemptsUncheckedCreateWithoutAttempt_events_attempt_id_relInput>;
    connectOrCreate?: Prisma.ExamAttemptsCreateOrConnectWithoutAttempt_events_attempt_id_relInput;
    connect?: Prisma.ExamAttemptsWhereUniqueInput;
};
export type ExamAttemptsUpdateOneRequiredWithoutAttempt_events_attempt_id_relNestedInput = {
    create?: Prisma.XOR<Prisma.ExamAttemptsCreateWithoutAttempt_events_attempt_id_relInput, Prisma.ExamAttemptsUncheckedCreateWithoutAttempt_events_attempt_id_relInput>;
    connectOrCreate?: Prisma.ExamAttemptsCreateOrConnectWithoutAttempt_events_attempt_id_relInput;
    upsert?: Prisma.ExamAttemptsUpsertWithoutAttempt_events_attempt_id_relInput;
    connect?: Prisma.ExamAttemptsWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.ExamAttemptsUpdateToOneWithWhereWithoutAttempt_events_attempt_id_relInput, Prisma.ExamAttemptsUpdateWithoutAttempt_events_attempt_id_relInput>, Prisma.ExamAttemptsUncheckedUpdateWithoutAttempt_events_attempt_id_relInput>;
};
export type ExamAttemptsCreateNestedOneWithoutTime_adjustment_requests_attempt_id_relInput = {
    create?: Prisma.XOR<Prisma.ExamAttemptsCreateWithoutTime_adjustment_requests_attempt_id_relInput, Prisma.ExamAttemptsUncheckedCreateWithoutTime_adjustment_requests_attempt_id_relInput>;
    connectOrCreate?: Prisma.ExamAttemptsCreateOrConnectWithoutTime_adjustment_requests_attempt_id_relInput;
    connect?: Prisma.ExamAttemptsWhereUniqueInput;
};
export type ExamAttemptsUpdateOneWithoutTime_adjustment_requests_attempt_id_relNestedInput = {
    create?: Prisma.XOR<Prisma.ExamAttemptsCreateWithoutTime_adjustment_requests_attempt_id_relInput, Prisma.ExamAttemptsUncheckedCreateWithoutTime_adjustment_requests_attempt_id_relInput>;
    connectOrCreate?: Prisma.ExamAttemptsCreateOrConnectWithoutTime_adjustment_requests_attempt_id_relInput;
    upsert?: Prisma.ExamAttemptsUpsertWithoutTime_adjustment_requests_attempt_id_relInput;
    disconnect?: Prisma.ExamAttemptsWhereInput | boolean;
    delete?: Prisma.ExamAttemptsWhereInput | boolean;
    connect?: Prisma.ExamAttemptsWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.ExamAttemptsUpdateToOneWithWhereWithoutTime_adjustment_requests_attempt_id_relInput, Prisma.ExamAttemptsUpdateWithoutTime_adjustment_requests_attempt_id_relInput>, Prisma.ExamAttemptsUncheckedUpdateWithoutTime_adjustment_requests_attempt_id_relInput>;
};
export type ExamAttemptsCreateNestedOneWithoutGrading_assignments_attempt_id_relInput = {
    create?: Prisma.XOR<Prisma.ExamAttemptsCreateWithoutGrading_assignments_attempt_id_relInput, Prisma.ExamAttemptsUncheckedCreateWithoutGrading_assignments_attempt_id_relInput>;
    connectOrCreate?: Prisma.ExamAttemptsCreateOrConnectWithoutGrading_assignments_attempt_id_relInput;
    connect?: Prisma.ExamAttemptsWhereUniqueInput;
};
export type ExamAttemptsUpdateOneRequiredWithoutGrading_assignments_attempt_id_relNestedInput = {
    create?: Prisma.XOR<Prisma.ExamAttemptsCreateWithoutGrading_assignments_attempt_id_relInput, Prisma.ExamAttemptsUncheckedCreateWithoutGrading_assignments_attempt_id_relInput>;
    connectOrCreate?: Prisma.ExamAttemptsCreateOrConnectWithoutGrading_assignments_attempt_id_relInput;
    upsert?: Prisma.ExamAttemptsUpsertWithoutGrading_assignments_attempt_id_relInput;
    connect?: Prisma.ExamAttemptsWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.ExamAttemptsUpdateToOneWithWhereWithoutGrading_assignments_attempt_id_relInput, Prisma.ExamAttemptsUpdateWithoutGrading_assignments_attempt_id_relInput>, Prisma.ExamAttemptsUncheckedUpdateWithoutGrading_assignments_attempt_id_relInput>;
};
export type ExamAttemptsCreateNestedOneWithoutGrading_reviews_attempt_id_relInput = {
    create?: Prisma.XOR<Prisma.ExamAttemptsCreateWithoutGrading_reviews_attempt_id_relInput, Prisma.ExamAttemptsUncheckedCreateWithoutGrading_reviews_attempt_id_relInput>;
    connectOrCreate?: Prisma.ExamAttemptsCreateOrConnectWithoutGrading_reviews_attempt_id_relInput;
    connect?: Prisma.ExamAttemptsWhereUniqueInput;
};
export type ExamAttemptsUpdateOneRequiredWithoutGrading_reviews_attempt_id_relNestedInput = {
    create?: Prisma.XOR<Prisma.ExamAttemptsCreateWithoutGrading_reviews_attempt_id_relInput, Prisma.ExamAttemptsUncheckedCreateWithoutGrading_reviews_attempt_id_relInput>;
    connectOrCreate?: Prisma.ExamAttemptsCreateOrConnectWithoutGrading_reviews_attempt_id_relInput;
    upsert?: Prisma.ExamAttemptsUpsertWithoutGrading_reviews_attempt_id_relInput;
    connect?: Prisma.ExamAttemptsWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.ExamAttemptsUpdateToOneWithWhereWithoutGrading_reviews_attempt_id_relInput, Prisma.ExamAttemptsUpdateWithoutGrading_reviews_attempt_id_relInput>, Prisma.ExamAttemptsUncheckedUpdateWithoutGrading_reviews_attempt_id_relInput>;
};
export type ExamAttemptsCreateNestedOneWithoutExam_results_attempt_id_relInput = {
    create?: Prisma.XOR<Prisma.ExamAttemptsCreateWithoutExam_results_attempt_id_relInput, Prisma.ExamAttemptsUncheckedCreateWithoutExam_results_attempt_id_relInput>;
    connectOrCreate?: Prisma.ExamAttemptsCreateOrConnectWithoutExam_results_attempt_id_relInput;
    connect?: Prisma.ExamAttemptsWhereUniqueInput;
};
export type ExamAttemptsUpdateOneRequiredWithoutExam_results_attempt_id_relNestedInput = {
    create?: Prisma.XOR<Prisma.ExamAttemptsCreateWithoutExam_results_attempt_id_relInput, Prisma.ExamAttemptsUncheckedCreateWithoutExam_results_attempt_id_relInput>;
    connectOrCreate?: Prisma.ExamAttemptsCreateOrConnectWithoutExam_results_attempt_id_relInput;
    upsert?: Prisma.ExamAttemptsUpsertWithoutExam_results_attempt_id_relInput;
    connect?: Prisma.ExamAttemptsWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.ExamAttemptsUpdateToOneWithWhereWithoutExam_results_attempt_id_relInput, Prisma.ExamAttemptsUpdateWithoutExam_results_attempt_id_relInput>, Prisma.ExamAttemptsUncheckedUpdateWithoutExam_results_attempt_id_relInput>;
};
export type ExamAttemptsCreateWithoutActive_session_id_relationInput = {
    id?: string;
    shuffle_seed: string;
    generated_at?: Date | string;
    started_at?: Date | string | null;
    deadline_at: Date | string;
    submitted_at?: Date | string | null;
    submit_type?: string | null;
    status: $Enums.AttemptStatus;
    registration_id_relation: Prisma.ExamRegistrationsCreateNestedOneWithoutExam_attempts_registration_id_relInput;
    paper_id_relation: Prisma.ExamPapersCreateNestedOneWithoutExam_attempts_paper_id_relInput;
    attempt_questions_attempt_id_rel?: Prisma.AttemptQuestionsCreateNestedManyWithoutAttempt_id_relationInput;
    attempt_events_attempt_id_rel?: Prisma.AttemptEventsCreateNestedManyWithoutAttempt_id_relationInput;
    time_adjustment_requests_attempt_id_rel?: Prisma.TimeAdjustmentRequestsCreateNestedManyWithoutAttempt_id_relationInput;
    grading_assignments_attempt_id_rel?: Prisma.GradingAssignmentsCreateNestedManyWithoutAttempt_id_relationInput;
    grading_reviews_attempt_id_rel?: Prisma.GradingReviewsCreateNestedManyWithoutAttempt_id_relationInput;
    exam_results_attempt_id_rel?: Prisma.ExamResultsCreateNestedOneWithoutAttempt_id_relationInput;
};
export type ExamAttemptsUncheckedCreateWithoutActive_session_id_relationInput = {
    id?: string;
    registration_id: string;
    paper_id: string;
    shuffle_seed: string;
    generated_at?: Date | string;
    started_at?: Date | string | null;
    deadline_at: Date | string;
    submitted_at?: Date | string | null;
    submit_type?: string | null;
    status: $Enums.AttemptStatus;
    attempt_questions_attempt_id_rel?: Prisma.AttemptQuestionsUncheckedCreateNestedManyWithoutAttempt_id_relationInput;
    attempt_events_attempt_id_rel?: Prisma.AttemptEventsUncheckedCreateNestedManyWithoutAttempt_id_relationInput;
    time_adjustment_requests_attempt_id_rel?: Prisma.TimeAdjustmentRequestsUncheckedCreateNestedManyWithoutAttempt_id_relationInput;
    grading_assignments_attempt_id_rel?: Prisma.GradingAssignmentsUncheckedCreateNestedManyWithoutAttempt_id_relationInput;
    grading_reviews_attempt_id_rel?: Prisma.GradingReviewsUncheckedCreateNestedManyWithoutAttempt_id_relationInput;
    exam_results_attempt_id_rel?: Prisma.ExamResultsUncheckedCreateNestedOneWithoutAttempt_id_relationInput;
};
export type ExamAttemptsCreateOrConnectWithoutActive_session_id_relationInput = {
    where: Prisma.ExamAttemptsWhereUniqueInput;
    create: Prisma.XOR<Prisma.ExamAttemptsCreateWithoutActive_session_id_relationInput, Prisma.ExamAttemptsUncheckedCreateWithoutActive_session_id_relationInput>;
};
export type ExamAttemptsCreateManyActive_session_id_relationInputEnvelope = {
    data: Prisma.ExamAttemptsCreateManyActive_session_id_relationInput | Prisma.ExamAttemptsCreateManyActive_session_id_relationInput[];
    skipDuplicates?: boolean;
};
export type ExamAttemptsUpsertWithWhereUniqueWithoutActive_session_id_relationInput = {
    where: Prisma.ExamAttemptsWhereUniqueInput;
    update: Prisma.XOR<Prisma.ExamAttemptsUpdateWithoutActive_session_id_relationInput, Prisma.ExamAttemptsUncheckedUpdateWithoutActive_session_id_relationInput>;
    create: Prisma.XOR<Prisma.ExamAttemptsCreateWithoutActive_session_id_relationInput, Prisma.ExamAttemptsUncheckedCreateWithoutActive_session_id_relationInput>;
};
export type ExamAttemptsUpdateWithWhereUniqueWithoutActive_session_id_relationInput = {
    where: Prisma.ExamAttemptsWhereUniqueInput;
    data: Prisma.XOR<Prisma.ExamAttemptsUpdateWithoutActive_session_id_relationInput, Prisma.ExamAttemptsUncheckedUpdateWithoutActive_session_id_relationInput>;
};
export type ExamAttemptsUpdateManyWithWhereWithoutActive_session_id_relationInput = {
    where: Prisma.ExamAttemptsScalarWhereInput;
    data: Prisma.XOR<Prisma.ExamAttemptsUpdateManyMutationInput, Prisma.ExamAttemptsUncheckedUpdateManyWithoutActive_session_id_relationInput>;
};
export type ExamAttemptsScalarWhereInput = {
    AND?: Prisma.ExamAttemptsScalarWhereInput | Prisma.ExamAttemptsScalarWhereInput[];
    OR?: Prisma.ExamAttemptsScalarWhereInput[];
    NOT?: Prisma.ExamAttemptsScalarWhereInput | Prisma.ExamAttemptsScalarWhereInput[];
    id?: Prisma.UuidFilter<"ExamAttempts"> | string;
    registration_id?: Prisma.UuidFilter<"ExamAttempts"> | string;
    paper_id?: Prisma.UuidFilter<"ExamAttempts"> | string;
    shuffle_seed?: Prisma.StringFilter<"ExamAttempts"> | string;
    generated_at?: Prisma.DateTimeFilter<"ExamAttempts"> | Date | string;
    started_at?: Prisma.DateTimeNullableFilter<"ExamAttempts"> | Date | string | null;
    deadline_at?: Prisma.DateTimeFilter<"ExamAttempts"> | Date | string;
    submitted_at?: Prisma.DateTimeNullableFilter<"ExamAttempts"> | Date | string | null;
    submit_type?: Prisma.StringNullableFilter<"ExamAttempts"> | string | null;
    status?: Prisma.EnumAttemptStatusFilter<"ExamAttempts"> | $Enums.AttemptStatus;
    active_session_id?: Prisma.UuidNullableFilter<"ExamAttempts"> | string | null;
};
export type ExamAttemptsCreateWithoutPaper_id_relationInput = {
    id?: string;
    shuffle_seed: string;
    generated_at?: Date | string;
    started_at?: Date | string | null;
    deadline_at: Date | string;
    submitted_at?: Date | string | null;
    submit_type?: string | null;
    status: $Enums.AttemptStatus;
    registration_id_relation: Prisma.ExamRegistrationsCreateNestedOneWithoutExam_attempts_registration_id_relInput;
    active_session_id_relation?: Prisma.AuthSessionsCreateNestedOneWithoutExam_attempts_active_session_id_relInput;
    attempt_questions_attempt_id_rel?: Prisma.AttemptQuestionsCreateNestedManyWithoutAttempt_id_relationInput;
    attempt_events_attempt_id_rel?: Prisma.AttemptEventsCreateNestedManyWithoutAttempt_id_relationInput;
    time_adjustment_requests_attempt_id_rel?: Prisma.TimeAdjustmentRequestsCreateNestedManyWithoutAttempt_id_relationInput;
    grading_assignments_attempt_id_rel?: Prisma.GradingAssignmentsCreateNestedManyWithoutAttempt_id_relationInput;
    grading_reviews_attempt_id_rel?: Prisma.GradingReviewsCreateNestedManyWithoutAttempt_id_relationInput;
    exam_results_attempt_id_rel?: Prisma.ExamResultsCreateNestedOneWithoutAttempt_id_relationInput;
};
export type ExamAttemptsUncheckedCreateWithoutPaper_id_relationInput = {
    id?: string;
    registration_id: string;
    shuffle_seed: string;
    generated_at?: Date | string;
    started_at?: Date | string | null;
    deadline_at: Date | string;
    submitted_at?: Date | string | null;
    submit_type?: string | null;
    status: $Enums.AttemptStatus;
    active_session_id?: string | null;
    attempt_questions_attempt_id_rel?: Prisma.AttemptQuestionsUncheckedCreateNestedManyWithoutAttempt_id_relationInput;
    attempt_events_attempt_id_rel?: Prisma.AttemptEventsUncheckedCreateNestedManyWithoutAttempt_id_relationInput;
    time_adjustment_requests_attempt_id_rel?: Prisma.TimeAdjustmentRequestsUncheckedCreateNestedManyWithoutAttempt_id_relationInput;
    grading_assignments_attempt_id_rel?: Prisma.GradingAssignmentsUncheckedCreateNestedManyWithoutAttempt_id_relationInput;
    grading_reviews_attempt_id_rel?: Prisma.GradingReviewsUncheckedCreateNestedManyWithoutAttempt_id_relationInput;
    exam_results_attempt_id_rel?: Prisma.ExamResultsUncheckedCreateNestedOneWithoutAttempt_id_relationInput;
};
export type ExamAttemptsCreateOrConnectWithoutPaper_id_relationInput = {
    where: Prisma.ExamAttemptsWhereUniqueInput;
    create: Prisma.XOR<Prisma.ExamAttemptsCreateWithoutPaper_id_relationInput, Prisma.ExamAttemptsUncheckedCreateWithoutPaper_id_relationInput>;
};
export type ExamAttemptsCreateManyPaper_id_relationInputEnvelope = {
    data: Prisma.ExamAttemptsCreateManyPaper_id_relationInput | Prisma.ExamAttemptsCreateManyPaper_id_relationInput[];
    skipDuplicates?: boolean;
};
export type ExamAttemptsUpsertWithWhereUniqueWithoutPaper_id_relationInput = {
    where: Prisma.ExamAttemptsWhereUniqueInput;
    update: Prisma.XOR<Prisma.ExamAttemptsUpdateWithoutPaper_id_relationInput, Prisma.ExamAttemptsUncheckedUpdateWithoutPaper_id_relationInput>;
    create: Prisma.XOR<Prisma.ExamAttemptsCreateWithoutPaper_id_relationInput, Prisma.ExamAttemptsUncheckedCreateWithoutPaper_id_relationInput>;
};
export type ExamAttemptsUpdateWithWhereUniqueWithoutPaper_id_relationInput = {
    where: Prisma.ExamAttemptsWhereUniqueInput;
    data: Prisma.XOR<Prisma.ExamAttemptsUpdateWithoutPaper_id_relationInput, Prisma.ExamAttemptsUncheckedUpdateWithoutPaper_id_relationInput>;
};
export type ExamAttemptsUpdateManyWithWhereWithoutPaper_id_relationInput = {
    where: Prisma.ExamAttemptsScalarWhereInput;
    data: Prisma.XOR<Prisma.ExamAttemptsUpdateManyMutationInput, Prisma.ExamAttemptsUncheckedUpdateManyWithoutPaper_id_relationInput>;
};
export type ExamAttemptsCreateWithoutRegistration_id_relationInput = {
    id?: string;
    shuffle_seed: string;
    generated_at?: Date | string;
    started_at?: Date | string | null;
    deadline_at: Date | string;
    submitted_at?: Date | string | null;
    submit_type?: string | null;
    status: $Enums.AttemptStatus;
    paper_id_relation: Prisma.ExamPapersCreateNestedOneWithoutExam_attempts_paper_id_relInput;
    active_session_id_relation?: Prisma.AuthSessionsCreateNestedOneWithoutExam_attempts_active_session_id_relInput;
    attempt_questions_attempt_id_rel?: Prisma.AttemptQuestionsCreateNestedManyWithoutAttempt_id_relationInput;
    attempt_events_attempt_id_rel?: Prisma.AttemptEventsCreateNestedManyWithoutAttempt_id_relationInput;
    time_adjustment_requests_attempt_id_rel?: Prisma.TimeAdjustmentRequestsCreateNestedManyWithoutAttempt_id_relationInput;
    grading_assignments_attempt_id_rel?: Prisma.GradingAssignmentsCreateNestedManyWithoutAttempt_id_relationInput;
    grading_reviews_attempt_id_rel?: Prisma.GradingReviewsCreateNestedManyWithoutAttempt_id_relationInput;
    exam_results_attempt_id_rel?: Prisma.ExamResultsCreateNestedOneWithoutAttempt_id_relationInput;
};
export type ExamAttemptsUncheckedCreateWithoutRegistration_id_relationInput = {
    id?: string;
    paper_id: string;
    shuffle_seed: string;
    generated_at?: Date | string;
    started_at?: Date | string | null;
    deadline_at: Date | string;
    submitted_at?: Date | string | null;
    submit_type?: string | null;
    status: $Enums.AttemptStatus;
    active_session_id?: string | null;
    attempt_questions_attempt_id_rel?: Prisma.AttemptQuestionsUncheckedCreateNestedManyWithoutAttempt_id_relationInput;
    attempt_events_attempt_id_rel?: Prisma.AttemptEventsUncheckedCreateNestedManyWithoutAttempt_id_relationInput;
    time_adjustment_requests_attempt_id_rel?: Prisma.TimeAdjustmentRequestsUncheckedCreateNestedManyWithoutAttempt_id_relationInput;
    grading_assignments_attempt_id_rel?: Prisma.GradingAssignmentsUncheckedCreateNestedManyWithoutAttempt_id_relationInput;
    grading_reviews_attempt_id_rel?: Prisma.GradingReviewsUncheckedCreateNestedManyWithoutAttempt_id_relationInput;
    exam_results_attempt_id_rel?: Prisma.ExamResultsUncheckedCreateNestedOneWithoutAttempt_id_relationInput;
};
export type ExamAttemptsCreateOrConnectWithoutRegistration_id_relationInput = {
    where: Prisma.ExamAttemptsWhereUniqueInput;
    create: Prisma.XOR<Prisma.ExamAttemptsCreateWithoutRegistration_id_relationInput, Prisma.ExamAttemptsUncheckedCreateWithoutRegistration_id_relationInput>;
};
export type ExamAttemptsUpsertWithoutRegistration_id_relationInput = {
    update: Prisma.XOR<Prisma.ExamAttemptsUpdateWithoutRegistration_id_relationInput, Prisma.ExamAttemptsUncheckedUpdateWithoutRegistration_id_relationInput>;
    create: Prisma.XOR<Prisma.ExamAttemptsCreateWithoutRegistration_id_relationInput, Prisma.ExamAttemptsUncheckedCreateWithoutRegistration_id_relationInput>;
    where?: Prisma.ExamAttemptsWhereInput;
};
export type ExamAttemptsUpdateToOneWithWhereWithoutRegistration_id_relationInput = {
    where?: Prisma.ExamAttemptsWhereInput;
    data: Prisma.XOR<Prisma.ExamAttemptsUpdateWithoutRegistration_id_relationInput, Prisma.ExamAttemptsUncheckedUpdateWithoutRegistration_id_relationInput>;
};
export type ExamAttemptsUpdateWithoutRegistration_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    shuffle_seed?: Prisma.StringFieldUpdateOperationsInput | string;
    generated_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    started_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deadline_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    submitted_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    submit_type?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumAttemptStatusFieldUpdateOperationsInput | $Enums.AttemptStatus;
    paper_id_relation?: Prisma.ExamPapersUpdateOneRequiredWithoutExam_attempts_paper_id_relNestedInput;
    active_session_id_relation?: Prisma.AuthSessionsUpdateOneWithoutExam_attempts_active_session_id_relNestedInput;
    attempt_questions_attempt_id_rel?: Prisma.AttemptQuestionsUpdateManyWithoutAttempt_id_relationNestedInput;
    attempt_events_attempt_id_rel?: Prisma.AttemptEventsUpdateManyWithoutAttempt_id_relationNestedInput;
    time_adjustment_requests_attempt_id_rel?: Prisma.TimeAdjustmentRequestsUpdateManyWithoutAttempt_id_relationNestedInput;
    grading_assignments_attempt_id_rel?: Prisma.GradingAssignmentsUpdateManyWithoutAttempt_id_relationNestedInput;
    grading_reviews_attempt_id_rel?: Prisma.GradingReviewsUpdateManyWithoutAttempt_id_relationNestedInput;
    exam_results_attempt_id_rel?: Prisma.ExamResultsUpdateOneWithoutAttempt_id_relationNestedInput;
};
export type ExamAttemptsUncheckedUpdateWithoutRegistration_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    paper_id?: Prisma.StringFieldUpdateOperationsInput | string;
    shuffle_seed?: Prisma.StringFieldUpdateOperationsInput | string;
    generated_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    started_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deadline_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    submitted_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    submit_type?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumAttemptStatusFieldUpdateOperationsInput | $Enums.AttemptStatus;
    active_session_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    attempt_questions_attempt_id_rel?: Prisma.AttemptQuestionsUncheckedUpdateManyWithoutAttempt_id_relationNestedInput;
    attempt_events_attempt_id_rel?: Prisma.AttemptEventsUncheckedUpdateManyWithoutAttempt_id_relationNestedInput;
    time_adjustment_requests_attempt_id_rel?: Prisma.TimeAdjustmentRequestsUncheckedUpdateManyWithoutAttempt_id_relationNestedInput;
    grading_assignments_attempt_id_rel?: Prisma.GradingAssignmentsUncheckedUpdateManyWithoutAttempt_id_relationNestedInput;
    grading_reviews_attempt_id_rel?: Prisma.GradingReviewsUncheckedUpdateManyWithoutAttempt_id_relationNestedInput;
    exam_results_attempt_id_rel?: Prisma.ExamResultsUncheckedUpdateOneWithoutAttempt_id_relationNestedInput;
};
export type ExamAttemptsCreateWithoutAttempt_questions_attempt_id_relInput = {
    id?: string;
    shuffle_seed: string;
    generated_at?: Date | string;
    started_at?: Date | string | null;
    deadline_at: Date | string;
    submitted_at?: Date | string | null;
    submit_type?: string | null;
    status: $Enums.AttemptStatus;
    registration_id_relation: Prisma.ExamRegistrationsCreateNestedOneWithoutExam_attempts_registration_id_relInput;
    paper_id_relation: Prisma.ExamPapersCreateNestedOneWithoutExam_attempts_paper_id_relInput;
    active_session_id_relation?: Prisma.AuthSessionsCreateNestedOneWithoutExam_attempts_active_session_id_relInput;
    attempt_events_attempt_id_rel?: Prisma.AttemptEventsCreateNestedManyWithoutAttempt_id_relationInput;
    time_adjustment_requests_attempt_id_rel?: Prisma.TimeAdjustmentRequestsCreateNestedManyWithoutAttempt_id_relationInput;
    grading_assignments_attempt_id_rel?: Prisma.GradingAssignmentsCreateNestedManyWithoutAttempt_id_relationInput;
    grading_reviews_attempt_id_rel?: Prisma.GradingReviewsCreateNestedManyWithoutAttempt_id_relationInput;
    exam_results_attempt_id_rel?: Prisma.ExamResultsCreateNestedOneWithoutAttempt_id_relationInput;
};
export type ExamAttemptsUncheckedCreateWithoutAttempt_questions_attempt_id_relInput = {
    id?: string;
    registration_id: string;
    paper_id: string;
    shuffle_seed: string;
    generated_at?: Date | string;
    started_at?: Date | string | null;
    deadline_at: Date | string;
    submitted_at?: Date | string | null;
    submit_type?: string | null;
    status: $Enums.AttemptStatus;
    active_session_id?: string | null;
    attempt_events_attempt_id_rel?: Prisma.AttemptEventsUncheckedCreateNestedManyWithoutAttempt_id_relationInput;
    time_adjustment_requests_attempt_id_rel?: Prisma.TimeAdjustmentRequestsUncheckedCreateNestedManyWithoutAttempt_id_relationInput;
    grading_assignments_attempt_id_rel?: Prisma.GradingAssignmentsUncheckedCreateNestedManyWithoutAttempt_id_relationInput;
    grading_reviews_attempt_id_rel?: Prisma.GradingReviewsUncheckedCreateNestedManyWithoutAttempt_id_relationInput;
    exam_results_attempt_id_rel?: Prisma.ExamResultsUncheckedCreateNestedOneWithoutAttempt_id_relationInput;
};
export type ExamAttemptsCreateOrConnectWithoutAttempt_questions_attempt_id_relInput = {
    where: Prisma.ExamAttemptsWhereUniqueInput;
    create: Prisma.XOR<Prisma.ExamAttemptsCreateWithoutAttempt_questions_attempt_id_relInput, Prisma.ExamAttemptsUncheckedCreateWithoutAttempt_questions_attempt_id_relInput>;
};
export type ExamAttemptsUpsertWithoutAttempt_questions_attempt_id_relInput = {
    update: Prisma.XOR<Prisma.ExamAttemptsUpdateWithoutAttempt_questions_attempt_id_relInput, Prisma.ExamAttemptsUncheckedUpdateWithoutAttempt_questions_attempt_id_relInput>;
    create: Prisma.XOR<Prisma.ExamAttemptsCreateWithoutAttempt_questions_attempt_id_relInput, Prisma.ExamAttemptsUncheckedCreateWithoutAttempt_questions_attempt_id_relInput>;
    where?: Prisma.ExamAttemptsWhereInput;
};
export type ExamAttemptsUpdateToOneWithWhereWithoutAttempt_questions_attempt_id_relInput = {
    where?: Prisma.ExamAttemptsWhereInput;
    data: Prisma.XOR<Prisma.ExamAttemptsUpdateWithoutAttempt_questions_attempt_id_relInput, Prisma.ExamAttemptsUncheckedUpdateWithoutAttempt_questions_attempt_id_relInput>;
};
export type ExamAttemptsUpdateWithoutAttempt_questions_attempt_id_relInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    shuffle_seed?: Prisma.StringFieldUpdateOperationsInput | string;
    generated_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    started_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deadline_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    submitted_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    submit_type?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumAttemptStatusFieldUpdateOperationsInput | $Enums.AttemptStatus;
    registration_id_relation?: Prisma.ExamRegistrationsUpdateOneRequiredWithoutExam_attempts_registration_id_relNestedInput;
    paper_id_relation?: Prisma.ExamPapersUpdateOneRequiredWithoutExam_attempts_paper_id_relNestedInput;
    active_session_id_relation?: Prisma.AuthSessionsUpdateOneWithoutExam_attempts_active_session_id_relNestedInput;
    attempt_events_attempt_id_rel?: Prisma.AttemptEventsUpdateManyWithoutAttempt_id_relationNestedInput;
    time_adjustment_requests_attempt_id_rel?: Prisma.TimeAdjustmentRequestsUpdateManyWithoutAttempt_id_relationNestedInput;
    grading_assignments_attempt_id_rel?: Prisma.GradingAssignmentsUpdateManyWithoutAttempt_id_relationNestedInput;
    grading_reviews_attempt_id_rel?: Prisma.GradingReviewsUpdateManyWithoutAttempt_id_relationNestedInput;
    exam_results_attempt_id_rel?: Prisma.ExamResultsUpdateOneWithoutAttempt_id_relationNestedInput;
};
export type ExamAttemptsUncheckedUpdateWithoutAttempt_questions_attempt_id_relInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    registration_id?: Prisma.StringFieldUpdateOperationsInput | string;
    paper_id?: Prisma.StringFieldUpdateOperationsInput | string;
    shuffle_seed?: Prisma.StringFieldUpdateOperationsInput | string;
    generated_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    started_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deadline_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    submitted_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    submit_type?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumAttemptStatusFieldUpdateOperationsInput | $Enums.AttemptStatus;
    active_session_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    attempt_events_attempt_id_rel?: Prisma.AttemptEventsUncheckedUpdateManyWithoutAttempt_id_relationNestedInput;
    time_adjustment_requests_attempt_id_rel?: Prisma.TimeAdjustmentRequestsUncheckedUpdateManyWithoutAttempt_id_relationNestedInput;
    grading_assignments_attempt_id_rel?: Prisma.GradingAssignmentsUncheckedUpdateManyWithoutAttempt_id_relationNestedInput;
    grading_reviews_attempt_id_rel?: Prisma.GradingReviewsUncheckedUpdateManyWithoutAttempt_id_relationNestedInput;
    exam_results_attempt_id_rel?: Prisma.ExamResultsUncheckedUpdateOneWithoutAttempt_id_relationNestedInput;
};
export type ExamAttemptsCreateWithoutAttempt_events_attempt_id_relInput = {
    id?: string;
    shuffle_seed: string;
    generated_at?: Date | string;
    started_at?: Date | string | null;
    deadline_at: Date | string;
    submitted_at?: Date | string | null;
    submit_type?: string | null;
    status: $Enums.AttemptStatus;
    registration_id_relation: Prisma.ExamRegistrationsCreateNestedOneWithoutExam_attempts_registration_id_relInput;
    paper_id_relation: Prisma.ExamPapersCreateNestedOneWithoutExam_attempts_paper_id_relInput;
    active_session_id_relation?: Prisma.AuthSessionsCreateNestedOneWithoutExam_attempts_active_session_id_relInput;
    attempt_questions_attempt_id_rel?: Prisma.AttemptQuestionsCreateNestedManyWithoutAttempt_id_relationInput;
    time_adjustment_requests_attempt_id_rel?: Prisma.TimeAdjustmentRequestsCreateNestedManyWithoutAttempt_id_relationInput;
    grading_assignments_attempt_id_rel?: Prisma.GradingAssignmentsCreateNestedManyWithoutAttempt_id_relationInput;
    grading_reviews_attempt_id_rel?: Prisma.GradingReviewsCreateNestedManyWithoutAttempt_id_relationInput;
    exam_results_attempt_id_rel?: Prisma.ExamResultsCreateNestedOneWithoutAttempt_id_relationInput;
};
export type ExamAttemptsUncheckedCreateWithoutAttempt_events_attempt_id_relInput = {
    id?: string;
    registration_id: string;
    paper_id: string;
    shuffle_seed: string;
    generated_at?: Date | string;
    started_at?: Date | string | null;
    deadline_at: Date | string;
    submitted_at?: Date | string | null;
    submit_type?: string | null;
    status: $Enums.AttemptStatus;
    active_session_id?: string | null;
    attempt_questions_attempt_id_rel?: Prisma.AttemptQuestionsUncheckedCreateNestedManyWithoutAttempt_id_relationInput;
    time_adjustment_requests_attempt_id_rel?: Prisma.TimeAdjustmentRequestsUncheckedCreateNestedManyWithoutAttempt_id_relationInput;
    grading_assignments_attempt_id_rel?: Prisma.GradingAssignmentsUncheckedCreateNestedManyWithoutAttempt_id_relationInput;
    grading_reviews_attempt_id_rel?: Prisma.GradingReviewsUncheckedCreateNestedManyWithoutAttempt_id_relationInput;
    exam_results_attempt_id_rel?: Prisma.ExamResultsUncheckedCreateNestedOneWithoutAttempt_id_relationInput;
};
export type ExamAttemptsCreateOrConnectWithoutAttempt_events_attempt_id_relInput = {
    where: Prisma.ExamAttemptsWhereUniqueInput;
    create: Prisma.XOR<Prisma.ExamAttemptsCreateWithoutAttempt_events_attempt_id_relInput, Prisma.ExamAttemptsUncheckedCreateWithoutAttempt_events_attempt_id_relInput>;
};
export type ExamAttemptsUpsertWithoutAttempt_events_attempt_id_relInput = {
    update: Prisma.XOR<Prisma.ExamAttemptsUpdateWithoutAttempt_events_attempt_id_relInput, Prisma.ExamAttemptsUncheckedUpdateWithoutAttempt_events_attempt_id_relInput>;
    create: Prisma.XOR<Prisma.ExamAttemptsCreateWithoutAttempt_events_attempt_id_relInput, Prisma.ExamAttemptsUncheckedCreateWithoutAttempt_events_attempt_id_relInput>;
    where?: Prisma.ExamAttemptsWhereInput;
};
export type ExamAttemptsUpdateToOneWithWhereWithoutAttempt_events_attempt_id_relInput = {
    where?: Prisma.ExamAttemptsWhereInput;
    data: Prisma.XOR<Prisma.ExamAttemptsUpdateWithoutAttempt_events_attempt_id_relInput, Prisma.ExamAttemptsUncheckedUpdateWithoutAttempt_events_attempt_id_relInput>;
};
export type ExamAttemptsUpdateWithoutAttempt_events_attempt_id_relInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    shuffle_seed?: Prisma.StringFieldUpdateOperationsInput | string;
    generated_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    started_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deadline_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    submitted_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    submit_type?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumAttemptStatusFieldUpdateOperationsInput | $Enums.AttemptStatus;
    registration_id_relation?: Prisma.ExamRegistrationsUpdateOneRequiredWithoutExam_attempts_registration_id_relNestedInput;
    paper_id_relation?: Prisma.ExamPapersUpdateOneRequiredWithoutExam_attempts_paper_id_relNestedInput;
    active_session_id_relation?: Prisma.AuthSessionsUpdateOneWithoutExam_attempts_active_session_id_relNestedInput;
    attempt_questions_attempt_id_rel?: Prisma.AttemptQuestionsUpdateManyWithoutAttempt_id_relationNestedInput;
    time_adjustment_requests_attempt_id_rel?: Prisma.TimeAdjustmentRequestsUpdateManyWithoutAttempt_id_relationNestedInput;
    grading_assignments_attempt_id_rel?: Prisma.GradingAssignmentsUpdateManyWithoutAttempt_id_relationNestedInput;
    grading_reviews_attempt_id_rel?: Prisma.GradingReviewsUpdateManyWithoutAttempt_id_relationNestedInput;
    exam_results_attempt_id_rel?: Prisma.ExamResultsUpdateOneWithoutAttempt_id_relationNestedInput;
};
export type ExamAttemptsUncheckedUpdateWithoutAttempt_events_attempt_id_relInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    registration_id?: Prisma.StringFieldUpdateOperationsInput | string;
    paper_id?: Prisma.StringFieldUpdateOperationsInput | string;
    shuffle_seed?: Prisma.StringFieldUpdateOperationsInput | string;
    generated_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    started_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deadline_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    submitted_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    submit_type?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumAttemptStatusFieldUpdateOperationsInput | $Enums.AttemptStatus;
    active_session_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    attempt_questions_attempt_id_rel?: Prisma.AttemptQuestionsUncheckedUpdateManyWithoutAttempt_id_relationNestedInput;
    time_adjustment_requests_attempt_id_rel?: Prisma.TimeAdjustmentRequestsUncheckedUpdateManyWithoutAttempt_id_relationNestedInput;
    grading_assignments_attempt_id_rel?: Prisma.GradingAssignmentsUncheckedUpdateManyWithoutAttempt_id_relationNestedInput;
    grading_reviews_attempt_id_rel?: Prisma.GradingReviewsUncheckedUpdateManyWithoutAttempt_id_relationNestedInput;
    exam_results_attempt_id_rel?: Prisma.ExamResultsUncheckedUpdateOneWithoutAttempt_id_relationNestedInput;
};
export type ExamAttemptsCreateWithoutTime_adjustment_requests_attempt_id_relInput = {
    id?: string;
    shuffle_seed: string;
    generated_at?: Date | string;
    started_at?: Date | string | null;
    deadline_at: Date | string;
    submitted_at?: Date | string | null;
    submit_type?: string | null;
    status: $Enums.AttemptStatus;
    registration_id_relation: Prisma.ExamRegistrationsCreateNestedOneWithoutExam_attempts_registration_id_relInput;
    paper_id_relation: Prisma.ExamPapersCreateNestedOneWithoutExam_attempts_paper_id_relInput;
    active_session_id_relation?: Prisma.AuthSessionsCreateNestedOneWithoutExam_attempts_active_session_id_relInput;
    attempt_questions_attempt_id_rel?: Prisma.AttemptQuestionsCreateNestedManyWithoutAttempt_id_relationInput;
    attempt_events_attempt_id_rel?: Prisma.AttemptEventsCreateNestedManyWithoutAttempt_id_relationInput;
    grading_assignments_attempt_id_rel?: Prisma.GradingAssignmentsCreateNestedManyWithoutAttempt_id_relationInput;
    grading_reviews_attempt_id_rel?: Prisma.GradingReviewsCreateNestedManyWithoutAttempt_id_relationInput;
    exam_results_attempt_id_rel?: Prisma.ExamResultsCreateNestedOneWithoutAttempt_id_relationInput;
};
export type ExamAttemptsUncheckedCreateWithoutTime_adjustment_requests_attempt_id_relInput = {
    id?: string;
    registration_id: string;
    paper_id: string;
    shuffle_seed: string;
    generated_at?: Date | string;
    started_at?: Date | string | null;
    deadline_at: Date | string;
    submitted_at?: Date | string | null;
    submit_type?: string | null;
    status: $Enums.AttemptStatus;
    active_session_id?: string | null;
    attempt_questions_attempt_id_rel?: Prisma.AttemptQuestionsUncheckedCreateNestedManyWithoutAttempt_id_relationInput;
    attempt_events_attempt_id_rel?: Prisma.AttemptEventsUncheckedCreateNestedManyWithoutAttempt_id_relationInput;
    grading_assignments_attempt_id_rel?: Prisma.GradingAssignmentsUncheckedCreateNestedManyWithoutAttempt_id_relationInput;
    grading_reviews_attempt_id_rel?: Prisma.GradingReviewsUncheckedCreateNestedManyWithoutAttempt_id_relationInput;
    exam_results_attempt_id_rel?: Prisma.ExamResultsUncheckedCreateNestedOneWithoutAttempt_id_relationInput;
};
export type ExamAttemptsCreateOrConnectWithoutTime_adjustment_requests_attempt_id_relInput = {
    where: Prisma.ExamAttemptsWhereUniqueInput;
    create: Prisma.XOR<Prisma.ExamAttemptsCreateWithoutTime_adjustment_requests_attempt_id_relInput, Prisma.ExamAttemptsUncheckedCreateWithoutTime_adjustment_requests_attempt_id_relInput>;
};
export type ExamAttemptsUpsertWithoutTime_adjustment_requests_attempt_id_relInput = {
    update: Prisma.XOR<Prisma.ExamAttemptsUpdateWithoutTime_adjustment_requests_attempt_id_relInput, Prisma.ExamAttemptsUncheckedUpdateWithoutTime_adjustment_requests_attempt_id_relInput>;
    create: Prisma.XOR<Prisma.ExamAttemptsCreateWithoutTime_adjustment_requests_attempt_id_relInput, Prisma.ExamAttemptsUncheckedCreateWithoutTime_adjustment_requests_attempt_id_relInput>;
    where?: Prisma.ExamAttemptsWhereInput;
};
export type ExamAttemptsUpdateToOneWithWhereWithoutTime_adjustment_requests_attempt_id_relInput = {
    where?: Prisma.ExamAttemptsWhereInput;
    data: Prisma.XOR<Prisma.ExamAttemptsUpdateWithoutTime_adjustment_requests_attempt_id_relInput, Prisma.ExamAttemptsUncheckedUpdateWithoutTime_adjustment_requests_attempt_id_relInput>;
};
export type ExamAttemptsUpdateWithoutTime_adjustment_requests_attempt_id_relInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    shuffle_seed?: Prisma.StringFieldUpdateOperationsInput | string;
    generated_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    started_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deadline_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    submitted_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    submit_type?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumAttemptStatusFieldUpdateOperationsInput | $Enums.AttemptStatus;
    registration_id_relation?: Prisma.ExamRegistrationsUpdateOneRequiredWithoutExam_attempts_registration_id_relNestedInput;
    paper_id_relation?: Prisma.ExamPapersUpdateOneRequiredWithoutExam_attempts_paper_id_relNestedInput;
    active_session_id_relation?: Prisma.AuthSessionsUpdateOneWithoutExam_attempts_active_session_id_relNestedInput;
    attempt_questions_attempt_id_rel?: Prisma.AttemptQuestionsUpdateManyWithoutAttempt_id_relationNestedInput;
    attempt_events_attempt_id_rel?: Prisma.AttemptEventsUpdateManyWithoutAttempt_id_relationNestedInput;
    grading_assignments_attempt_id_rel?: Prisma.GradingAssignmentsUpdateManyWithoutAttempt_id_relationNestedInput;
    grading_reviews_attempt_id_rel?: Prisma.GradingReviewsUpdateManyWithoutAttempt_id_relationNestedInput;
    exam_results_attempt_id_rel?: Prisma.ExamResultsUpdateOneWithoutAttempt_id_relationNestedInput;
};
export type ExamAttemptsUncheckedUpdateWithoutTime_adjustment_requests_attempt_id_relInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    registration_id?: Prisma.StringFieldUpdateOperationsInput | string;
    paper_id?: Prisma.StringFieldUpdateOperationsInput | string;
    shuffle_seed?: Prisma.StringFieldUpdateOperationsInput | string;
    generated_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    started_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deadline_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    submitted_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    submit_type?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumAttemptStatusFieldUpdateOperationsInput | $Enums.AttemptStatus;
    active_session_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    attempt_questions_attempt_id_rel?: Prisma.AttemptQuestionsUncheckedUpdateManyWithoutAttempt_id_relationNestedInput;
    attempt_events_attempt_id_rel?: Prisma.AttemptEventsUncheckedUpdateManyWithoutAttempt_id_relationNestedInput;
    grading_assignments_attempt_id_rel?: Prisma.GradingAssignmentsUncheckedUpdateManyWithoutAttempt_id_relationNestedInput;
    grading_reviews_attempt_id_rel?: Prisma.GradingReviewsUncheckedUpdateManyWithoutAttempt_id_relationNestedInput;
    exam_results_attempt_id_rel?: Prisma.ExamResultsUncheckedUpdateOneWithoutAttempt_id_relationNestedInput;
};
export type ExamAttemptsCreateWithoutGrading_assignments_attempt_id_relInput = {
    id?: string;
    shuffle_seed: string;
    generated_at?: Date | string;
    started_at?: Date | string | null;
    deadline_at: Date | string;
    submitted_at?: Date | string | null;
    submit_type?: string | null;
    status: $Enums.AttemptStatus;
    registration_id_relation: Prisma.ExamRegistrationsCreateNestedOneWithoutExam_attempts_registration_id_relInput;
    paper_id_relation: Prisma.ExamPapersCreateNestedOneWithoutExam_attempts_paper_id_relInput;
    active_session_id_relation?: Prisma.AuthSessionsCreateNestedOneWithoutExam_attempts_active_session_id_relInput;
    attempt_questions_attempt_id_rel?: Prisma.AttemptQuestionsCreateNestedManyWithoutAttempt_id_relationInput;
    attempt_events_attempt_id_rel?: Prisma.AttemptEventsCreateNestedManyWithoutAttempt_id_relationInput;
    time_adjustment_requests_attempt_id_rel?: Prisma.TimeAdjustmentRequestsCreateNestedManyWithoutAttempt_id_relationInput;
    grading_reviews_attempt_id_rel?: Prisma.GradingReviewsCreateNestedManyWithoutAttempt_id_relationInput;
    exam_results_attempt_id_rel?: Prisma.ExamResultsCreateNestedOneWithoutAttempt_id_relationInput;
};
export type ExamAttemptsUncheckedCreateWithoutGrading_assignments_attempt_id_relInput = {
    id?: string;
    registration_id: string;
    paper_id: string;
    shuffle_seed: string;
    generated_at?: Date | string;
    started_at?: Date | string | null;
    deadline_at: Date | string;
    submitted_at?: Date | string | null;
    submit_type?: string | null;
    status: $Enums.AttemptStatus;
    active_session_id?: string | null;
    attempt_questions_attempt_id_rel?: Prisma.AttemptQuestionsUncheckedCreateNestedManyWithoutAttempt_id_relationInput;
    attempt_events_attempt_id_rel?: Prisma.AttemptEventsUncheckedCreateNestedManyWithoutAttempt_id_relationInput;
    time_adjustment_requests_attempt_id_rel?: Prisma.TimeAdjustmentRequestsUncheckedCreateNestedManyWithoutAttempt_id_relationInput;
    grading_reviews_attempt_id_rel?: Prisma.GradingReviewsUncheckedCreateNestedManyWithoutAttempt_id_relationInput;
    exam_results_attempt_id_rel?: Prisma.ExamResultsUncheckedCreateNestedOneWithoutAttempt_id_relationInput;
};
export type ExamAttemptsCreateOrConnectWithoutGrading_assignments_attempt_id_relInput = {
    where: Prisma.ExamAttemptsWhereUniqueInput;
    create: Prisma.XOR<Prisma.ExamAttemptsCreateWithoutGrading_assignments_attempt_id_relInput, Prisma.ExamAttemptsUncheckedCreateWithoutGrading_assignments_attempt_id_relInput>;
};
export type ExamAttemptsUpsertWithoutGrading_assignments_attempt_id_relInput = {
    update: Prisma.XOR<Prisma.ExamAttemptsUpdateWithoutGrading_assignments_attempt_id_relInput, Prisma.ExamAttemptsUncheckedUpdateWithoutGrading_assignments_attempt_id_relInput>;
    create: Prisma.XOR<Prisma.ExamAttemptsCreateWithoutGrading_assignments_attempt_id_relInput, Prisma.ExamAttemptsUncheckedCreateWithoutGrading_assignments_attempt_id_relInput>;
    where?: Prisma.ExamAttemptsWhereInput;
};
export type ExamAttemptsUpdateToOneWithWhereWithoutGrading_assignments_attempt_id_relInput = {
    where?: Prisma.ExamAttemptsWhereInput;
    data: Prisma.XOR<Prisma.ExamAttemptsUpdateWithoutGrading_assignments_attempt_id_relInput, Prisma.ExamAttemptsUncheckedUpdateWithoutGrading_assignments_attempt_id_relInput>;
};
export type ExamAttemptsUpdateWithoutGrading_assignments_attempt_id_relInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    shuffle_seed?: Prisma.StringFieldUpdateOperationsInput | string;
    generated_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    started_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deadline_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    submitted_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    submit_type?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumAttemptStatusFieldUpdateOperationsInput | $Enums.AttemptStatus;
    registration_id_relation?: Prisma.ExamRegistrationsUpdateOneRequiredWithoutExam_attempts_registration_id_relNestedInput;
    paper_id_relation?: Prisma.ExamPapersUpdateOneRequiredWithoutExam_attempts_paper_id_relNestedInput;
    active_session_id_relation?: Prisma.AuthSessionsUpdateOneWithoutExam_attempts_active_session_id_relNestedInput;
    attempt_questions_attempt_id_rel?: Prisma.AttemptQuestionsUpdateManyWithoutAttempt_id_relationNestedInput;
    attempt_events_attempt_id_rel?: Prisma.AttemptEventsUpdateManyWithoutAttempt_id_relationNestedInput;
    time_adjustment_requests_attempt_id_rel?: Prisma.TimeAdjustmentRequestsUpdateManyWithoutAttempt_id_relationNestedInput;
    grading_reviews_attempt_id_rel?: Prisma.GradingReviewsUpdateManyWithoutAttempt_id_relationNestedInput;
    exam_results_attempt_id_rel?: Prisma.ExamResultsUpdateOneWithoutAttempt_id_relationNestedInput;
};
export type ExamAttemptsUncheckedUpdateWithoutGrading_assignments_attempt_id_relInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    registration_id?: Prisma.StringFieldUpdateOperationsInput | string;
    paper_id?: Prisma.StringFieldUpdateOperationsInput | string;
    shuffle_seed?: Prisma.StringFieldUpdateOperationsInput | string;
    generated_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    started_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deadline_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    submitted_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    submit_type?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumAttemptStatusFieldUpdateOperationsInput | $Enums.AttemptStatus;
    active_session_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    attempt_questions_attempt_id_rel?: Prisma.AttemptQuestionsUncheckedUpdateManyWithoutAttempt_id_relationNestedInput;
    attempt_events_attempt_id_rel?: Prisma.AttemptEventsUncheckedUpdateManyWithoutAttempt_id_relationNestedInput;
    time_adjustment_requests_attempt_id_rel?: Prisma.TimeAdjustmentRequestsUncheckedUpdateManyWithoutAttempt_id_relationNestedInput;
    grading_reviews_attempt_id_rel?: Prisma.GradingReviewsUncheckedUpdateManyWithoutAttempt_id_relationNestedInput;
    exam_results_attempt_id_rel?: Prisma.ExamResultsUncheckedUpdateOneWithoutAttempt_id_relationNestedInput;
};
export type ExamAttemptsCreateWithoutGrading_reviews_attempt_id_relInput = {
    id?: string;
    shuffle_seed: string;
    generated_at?: Date | string;
    started_at?: Date | string | null;
    deadline_at: Date | string;
    submitted_at?: Date | string | null;
    submit_type?: string | null;
    status: $Enums.AttemptStatus;
    registration_id_relation: Prisma.ExamRegistrationsCreateNestedOneWithoutExam_attempts_registration_id_relInput;
    paper_id_relation: Prisma.ExamPapersCreateNestedOneWithoutExam_attempts_paper_id_relInput;
    active_session_id_relation?: Prisma.AuthSessionsCreateNestedOneWithoutExam_attempts_active_session_id_relInput;
    attempt_questions_attempt_id_rel?: Prisma.AttemptQuestionsCreateNestedManyWithoutAttempt_id_relationInput;
    attempt_events_attempt_id_rel?: Prisma.AttemptEventsCreateNestedManyWithoutAttempt_id_relationInput;
    time_adjustment_requests_attempt_id_rel?: Prisma.TimeAdjustmentRequestsCreateNestedManyWithoutAttempt_id_relationInput;
    grading_assignments_attempt_id_rel?: Prisma.GradingAssignmentsCreateNestedManyWithoutAttempt_id_relationInput;
    exam_results_attempt_id_rel?: Prisma.ExamResultsCreateNestedOneWithoutAttempt_id_relationInput;
};
export type ExamAttemptsUncheckedCreateWithoutGrading_reviews_attempt_id_relInput = {
    id?: string;
    registration_id: string;
    paper_id: string;
    shuffle_seed: string;
    generated_at?: Date | string;
    started_at?: Date | string | null;
    deadline_at: Date | string;
    submitted_at?: Date | string | null;
    submit_type?: string | null;
    status: $Enums.AttemptStatus;
    active_session_id?: string | null;
    attempt_questions_attempt_id_rel?: Prisma.AttemptQuestionsUncheckedCreateNestedManyWithoutAttempt_id_relationInput;
    attempt_events_attempt_id_rel?: Prisma.AttemptEventsUncheckedCreateNestedManyWithoutAttempt_id_relationInput;
    time_adjustment_requests_attempt_id_rel?: Prisma.TimeAdjustmentRequestsUncheckedCreateNestedManyWithoutAttempt_id_relationInput;
    grading_assignments_attempt_id_rel?: Prisma.GradingAssignmentsUncheckedCreateNestedManyWithoutAttempt_id_relationInput;
    exam_results_attempt_id_rel?: Prisma.ExamResultsUncheckedCreateNestedOneWithoutAttempt_id_relationInput;
};
export type ExamAttemptsCreateOrConnectWithoutGrading_reviews_attempt_id_relInput = {
    where: Prisma.ExamAttemptsWhereUniqueInput;
    create: Prisma.XOR<Prisma.ExamAttemptsCreateWithoutGrading_reviews_attempt_id_relInput, Prisma.ExamAttemptsUncheckedCreateWithoutGrading_reviews_attempt_id_relInput>;
};
export type ExamAttemptsUpsertWithoutGrading_reviews_attempt_id_relInput = {
    update: Prisma.XOR<Prisma.ExamAttemptsUpdateWithoutGrading_reviews_attempt_id_relInput, Prisma.ExamAttemptsUncheckedUpdateWithoutGrading_reviews_attempt_id_relInput>;
    create: Prisma.XOR<Prisma.ExamAttemptsCreateWithoutGrading_reviews_attempt_id_relInput, Prisma.ExamAttemptsUncheckedCreateWithoutGrading_reviews_attempt_id_relInput>;
    where?: Prisma.ExamAttemptsWhereInput;
};
export type ExamAttemptsUpdateToOneWithWhereWithoutGrading_reviews_attempt_id_relInput = {
    where?: Prisma.ExamAttemptsWhereInput;
    data: Prisma.XOR<Prisma.ExamAttemptsUpdateWithoutGrading_reviews_attempt_id_relInput, Prisma.ExamAttemptsUncheckedUpdateWithoutGrading_reviews_attempt_id_relInput>;
};
export type ExamAttemptsUpdateWithoutGrading_reviews_attempt_id_relInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    shuffle_seed?: Prisma.StringFieldUpdateOperationsInput | string;
    generated_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    started_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deadline_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    submitted_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    submit_type?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumAttemptStatusFieldUpdateOperationsInput | $Enums.AttemptStatus;
    registration_id_relation?: Prisma.ExamRegistrationsUpdateOneRequiredWithoutExam_attempts_registration_id_relNestedInput;
    paper_id_relation?: Prisma.ExamPapersUpdateOneRequiredWithoutExam_attempts_paper_id_relNestedInput;
    active_session_id_relation?: Prisma.AuthSessionsUpdateOneWithoutExam_attempts_active_session_id_relNestedInput;
    attempt_questions_attempt_id_rel?: Prisma.AttemptQuestionsUpdateManyWithoutAttempt_id_relationNestedInput;
    attempt_events_attempt_id_rel?: Prisma.AttemptEventsUpdateManyWithoutAttempt_id_relationNestedInput;
    time_adjustment_requests_attempt_id_rel?: Prisma.TimeAdjustmentRequestsUpdateManyWithoutAttempt_id_relationNestedInput;
    grading_assignments_attempt_id_rel?: Prisma.GradingAssignmentsUpdateManyWithoutAttempt_id_relationNestedInput;
    exam_results_attempt_id_rel?: Prisma.ExamResultsUpdateOneWithoutAttempt_id_relationNestedInput;
};
export type ExamAttemptsUncheckedUpdateWithoutGrading_reviews_attempt_id_relInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    registration_id?: Prisma.StringFieldUpdateOperationsInput | string;
    paper_id?: Prisma.StringFieldUpdateOperationsInput | string;
    shuffle_seed?: Prisma.StringFieldUpdateOperationsInput | string;
    generated_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    started_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deadline_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    submitted_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    submit_type?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumAttemptStatusFieldUpdateOperationsInput | $Enums.AttemptStatus;
    active_session_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    attempt_questions_attempt_id_rel?: Prisma.AttemptQuestionsUncheckedUpdateManyWithoutAttempt_id_relationNestedInput;
    attempt_events_attempt_id_rel?: Prisma.AttemptEventsUncheckedUpdateManyWithoutAttempt_id_relationNestedInput;
    time_adjustment_requests_attempt_id_rel?: Prisma.TimeAdjustmentRequestsUncheckedUpdateManyWithoutAttempt_id_relationNestedInput;
    grading_assignments_attempt_id_rel?: Prisma.GradingAssignmentsUncheckedUpdateManyWithoutAttempt_id_relationNestedInput;
    exam_results_attempt_id_rel?: Prisma.ExamResultsUncheckedUpdateOneWithoutAttempt_id_relationNestedInput;
};
export type ExamAttemptsCreateWithoutExam_results_attempt_id_relInput = {
    id?: string;
    shuffle_seed: string;
    generated_at?: Date | string;
    started_at?: Date | string | null;
    deadline_at: Date | string;
    submitted_at?: Date | string | null;
    submit_type?: string | null;
    status: $Enums.AttemptStatus;
    registration_id_relation: Prisma.ExamRegistrationsCreateNestedOneWithoutExam_attempts_registration_id_relInput;
    paper_id_relation: Prisma.ExamPapersCreateNestedOneWithoutExam_attempts_paper_id_relInput;
    active_session_id_relation?: Prisma.AuthSessionsCreateNestedOneWithoutExam_attempts_active_session_id_relInput;
    attempt_questions_attempt_id_rel?: Prisma.AttemptQuestionsCreateNestedManyWithoutAttempt_id_relationInput;
    attempt_events_attempt_id_rel?: Prisma.AttemptEventsCreateNestedManyWithoutAttempt_id_relationInput;
    time_adjustment_requests_attempt_id_rel?: Prisma.TimeAdjustmentRequestsCreateNestedManyWithoutAttempt_id_relationInput;
    grading_assignments_attempt_id_rel?: Prisma.GradingAssignmentsCreateNestedManyWithoutAttempt_id_relationInput;
    grading_reviews_attempt_id_rel?: Prisma.GradingReviewsCreateNestedManyWithoutAttempt_id_relationInput;
};
export type ExamAttemptsUncheckedCreateWithoutExam_results_attempt_id_relInput = {
    id?: string;
    registration_id: string;
    paper_id: string;
    shuffle_seed: string;
    generated_at?: Date | string;
    started_at?: Date | string | null;
    deadline_at: Date | string;
    submitted_at?: Date | string | null;
    submit_type?: string | null;
    status: $Enums.AttemptStatus;
    active_session_id?: string | null;
    attempt_questions_attempt_id_rel?: Prisma.AttemptQuestionsUncheckedCreateNestedManyWithoutAttempt_id_relationInput;
    attempt_events_attempt_id_rel?: Prisma.AttemptEventsUncheckedCreateNestedManyWithoutAttempt_id_relationInput;
    time_adjustment_requests_attempt_id_rel?: Prisma.TimeAdjustmentRequestsUncheckedCreateNestedManyWithoutAttempt_id_relationInput;
    grading_assignments_attempt_id_rel?: Prisma.GradingAssignmentsUncheckedCreateNestedManyWithoutAttempt_id_relationInput;
    grading_reviews_attempt_id_rel?: Prisma.GradingReviewsUncheckedCreateNestedManyWithoutAttempt_id_relationInput;
};
export type ExamAttemptsCreateOrConnectWithoutExam_results_attempt_id_relInput = {
    where: Prisma.ExamAttemptsWhereUniqueInput;
    create: Prisma.XOR<Prisma.ExamAttemptsCreateWithoutExam_results_attempt_id_relInput, Prisma.ExamAttemptsUncheckedCreateWithoutExam_results_attempt_id_relInput>;
};
export type ExamAttemptsUpsertWithoutExam_results_attempt_id_relInput = {
    update: Prisma.XOR<Prisma.ExamAttemptsUpdateWithoutExam_results_attempt_id_relInput, Prisma.ExamAttemptsUncheckedUpdateWithoutExam_results_attempt_id_relInput>;
    create: Prisma.XOR<Prisma.ExamAttemptsCreateWithoutExam_results_attempt_id_relInput, Prisma.ExamAttemptsUncheckedCreateWithoutExam_results_attempt_id_relInput>;
    where?: Prisma.ExamAttemptsWhereInput;
};
export type ExamAttemptsUpdateToOneWithWhereWithoutExam_results_attempt_id_relInput = {
    where?: Prisma.ExamAttemptsWhereInput;
    data: Prisma.XOR<Prisma.ExamAttemptsUpdateWithoutExam_results_attempt_id_relInput, Prisma.ExamAttemptsUncheckedUpdateWithoutExam_results_attempt_id_relInput>;
};
export type ExamAttemptsUpdateWithoutExam_results_attempt_id_relInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    shuffle_seed?: Prisma.StringFieldUpdateOperationsInput | string;
    generated_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    started_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deadline_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    submitted_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    submit_type?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumAttemptStatusFieldUpdateOperationsInput | $Enums.AttemptStatus;
    registration_id_relation?: Prisma.ExamRegistrationsUpdateOneRequiredWithoutExam_attempts_registration_id_relNestedInput;
    paper_id_relation?: Prisma.ExamPapersUpdateOneRequiredWithoutExam_attempts_paper_id_relNestedInput;
    active_session_id_relation?: Prisma.AuthSessionsUpdateOneWithoutExam_attempts_active_session_id_relNestedInput;
    attempt_questions_attempt_id_rel?: Prisma.AttemptQuestionsUpdateManyWithoutAttempt_id_relationNestedInput;
    attempt_events_attempt_id_rel?: Prisma.AttemptEventsUpdateManyWithoutAttempt_id_relationNestedInput;
    time_adjustment_requests_attempt_id_rel?: Prisma.TimeAdjustmentRequestsUpdateManyWithoutAttempt_id_relationNestedInput;
    grading_assignments_attempt_id_rel?: Prisma.GradingAssignmentsUpdateManyWithoutAttempt_id_relationNestedInput;
    grading_reviews_attempt_id_rel?: Prisma.GradingReviewsUpdateManyWithoutAttempt_id_relationNestedInput;
};
export type ExamAttemptsUncheckedUpdateWithoutExam_results_attempt_id_relInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    registration_id?: Prisma.StringFieldUpdateOperationsInput | string;
    paper_id?: Prisma.StringFieldUpdateOperationsInput | string;
    shuffle_seed?: Prisma.StringFieldUpdateOperationsInput | string;
    generated_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    started_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deadline_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    submitted_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    submit_type?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumAttemptStatusFieldUpdateOperationsInput | $Enums.AttemptStatus;
    active_session_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    attempt_questions_attempt_id_rel?: Prisma.AttemptQuestionsUncheckedUpdateManyWithoutAttempt_id_relationNestedInput;
    attempt_events_attempt_id_rel?: Prisma.AttemptEventsUncheckedUpdateManyWithoutAttempt_id_relationNestedInput;
    time_adjustment_requests_attempt_id_rel?: Prisma.TimeAdjustmentRequestsUncheckedUpdateManyWithoutAttempt_id_relationNestedInput;
    grading_assignments_attempt_id_rel?: Prisma.GradingAssignmentsUncheckedUpdateManyWithoutAttempt_id_relationNestedInput;
    grading_reviews_attempt_id_rel?: Prisma.GradingReviewsUncheckedUpdateManyWithoutAttempt_id_relationNestedInput;
};
export type ExamAttemptsCreateManyActive_session_id_relationInput = {
    id?: string;
    registration_id: string;
    paper_id: string;
    shuffle_seed: string;
    generated_at?: Date | string;
    started_at?: Date | string | null;
    deadline_at: Date | string;
    submitted_at?: Date | string | null;
    submit_type?: string | null;
    status: $Enums.AttemptStatus;
};
export type ExamAttemptsUpdateWithoutActive_session_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    shuffle_seed?: Prisma.StringFieldUpdateOperationsInput | string;
    generated_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    started_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deadline_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    submitted_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    submit_type?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumAttemptStatusFieldUpdateOperationsInput | $Enums.AttemptStatus;
    registration_id_relation?: Prisma.ExamRegistrationsUpdateOneRequiredWithoutExam_attempts_registration_id_relNestedInput;
    paper_id_relation?: Prisma.ExamPapersUpdateOneRequiredWithoutExam_attempts_paper_id_relNestedInput;
    attempt_questions_attempt_id_rel?: Prisma.AttemptQuestionsUpdateManyWithoutAttempt_id_relationNestedInput;
    attempt_events_attempt_id_rel?: Prisma.AttemptEventsUpdateManyWithoutAttempt_id_relationNestedInput;
    time_adjustment_requests_attempt_id_rel?: Prisma.TimeAdjustmentRequestsUpdateManyWithoutAttempt_id_relationNestedInput;
    grading_assignments_attempt_id_rel?: Prisma.GradingAssignmentsUpdateManyWithoutAttempt_id_relationNestedInput;
    grading_reviews_attempt_id_rel?: Prisma.GradingReviewsUpdateManyWithoutAttempt_id_relationNestedInput;
    exam_results_attempt_id_rel?: Prisma.ExamResultsUpdateOneWithoutAttempt_id_relationNestedInput;
};
export type ExamAttemptsUncheckedUpdateWithoutActive_session_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    registration_id?: Prisma.StringFieldUpdateOperationsInput | string;
    paper_id?: Prisma.StringFieldUpdateOperationsInput | string;
    shuffle_seed?: Prisma.StringFieldUpdateOperationsInput | string;
    generated_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    started_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deadline_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    submitted_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    submit_type?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumAttemptStatusFieldUpdateOperationsInput | $Enums.AttemptStatus;
    attempt_questions_attempt_id_rel?: Prisma.AttemptQuestionsUncheckedUpdateManyWithoutAttempt_id_relationNestedInput;
    attempt_events_attempt_id_rel?: Prisma.AttemptEventsUncheckedUpdateManyWithoutAttempt_id_relationNestedInput;
    time_adjustment_requests_attempt_id_rel?: Prisma.TimeAdjustmentRequestsUncheckedUpdateManyWithoutAttempt_id_relationNestedInput;
    grading_assignments_attempt_id_rel?: Prisma.GradingAssignmentsUncheckedUpdateManyWithoutAttempt_id_relationNestedInput;
    grading_reviews_attempt_id_rel?: Prisma.GradingReviewsUncheckedUpdateManyWithoutAttempt_id_relationNestedInput;
    exam_results_attempt_id_rel?: Prisma.ExamResultsUncheckedUpdateOneWithoutAttempt_id_relationNestedInput;
};
export type ExamAttemptsUncheckedUpdateManyWithoutActive_session_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    registration_id?: Prisma.StringFieldUpdateOperationsInput | string;
    paper_id?: Prisma.StringFieldUpdateOperationsInput | string;
    shuffle_seed?: Prisma.StringFieldUpdateOperationsInput | string;
    generated_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    started_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deadline_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    submitted_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    submit_type?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumAttemptStatusFieldUpdateOperationsInput | $Enums.AttemptStatus;
};
export type ExamAttemptsCreateManyPaper_id_relationInput = {
    id?: string;
    registration_id: string;
    shuffle_seed: string;
    generated_at?: Date | string;
    started_at?: Date | string | null;
    deadline_at: Date | string;
    submitted_at?: Date | string | null;
    submit_type?: string | null;
    status: $Enums.AttemptStatus;
    active_session_id?: string | null;
};
export type ExamAttemptsUpdateWithoutPaper_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    shuffle_seed?: Prisma.StringFieldUpdateOperationsInput | string;
    generated_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    started_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deadline_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    submitted_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    submit_type?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumAttemptStatusFieldUpdateOperationsInput | $Enums.AttemptStatus;
    registration_id_relation?: Prisma.ExamRegistrationsUpdateOneRequiredWithoutExam_attempts_registration_id_relNestedInput;
    active_session_id_relation?: Prisma.AuthSessionsUpdateOneWithoutExam_attempts_active_session_id_relNestedInput;
    attempt_questions_attempt_id_rel?: Prisma.AttemptQuestionsUpdateManyWithoutAttempt_id_relationNestedInput;
    attempt_events_attempt_id_rel?: Prisma.AttemptEventsUpdateManyWithoutAttempt_id_relationNestedInput;
    time_adjustment_requests_attempt_id_rel?: Prisma.TimeAdjustmentRequestsUpdateManyWithoutAttempt_id_relationNestedInput;
    grading_assignments_attempt_id_rel?: Prisma.GradingAssignmentsUpdateManyWithoutAttempt_id_relationNestedInput;
    grading_reviews_attempt_id_rel?: Prisma.GradingReviewsUpdateManyWithoutAttempt_id_relationNestedInput;
    exam_results_attempt_id_rel?: Prisma.ExamResultsUpdateOneWithoutAttempt_id_relationNestedInput;
};
export type ExamAttemptsUncheckedUpdateWithoutPaper_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    registration_id?: Prisma.StringFieldUpdateOperationsInput | string;
    shuffle_seed?: Prisma.StringFieldUpdateOperationsInput | string;
    generated_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    started_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deadline_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    submitted_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    submit_type?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumAttemptStatusFieldUpdateOperationsInput | $Enums.AttemptStatus;
    active_session_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    attempt_questions_attempt_id_rel?: Prisma.AttemptQuestionsUncheckedUpdateManyWithoutAttempt_id_relationNestedInput;
    attempt_events_attempt_id_rel?: Prisma.AttemptEventsUncheckedUpdateManyWithoutAttempt_id_relationNestedInput;
    time_adjustment_requests_attempt_id_rel?: Prisma.TimeAdjustmentRequestsUncheckedUpdateManyWithoutAttempt_id_relationNestedInput;
    grading_assignments_attempt_id_rel?: Prisma.GradingAssignmentsUncheckedUpdateManyWithoutAttempt_id_relationNestedInput;
    grading_reviews_attempt_id_rel?: Prisma.GradingReviewsUncheckedUpdateManyWithoutAttempt_id_relationNestedInput;
    exam_results_attempt_id_rel?: Prisma.ExamResultsUncheckedUpdateOneWithoutAttempt_id_relationNestedInput;
};
export type ExamAttemptsUncheckedUpdateManyWithoutPaper_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    registration_id?: Prisma.StringFieldUpdateOperationsInput | string;
    shuffle_seed?: Prisma.StringFieldUpdateOperationsInput | string;
    generated_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    started_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deadline_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    submitted_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    submit_type?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumAttemptStatusFieldUpdateOperationsInput | $Enums.AttemptStatus;
    active_session_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type ExamAttemptsCountOutputType = {
    attempt_questions_attempt_id_rel: number;
    attempt_events_attempt_id_rel: number;
    time_adjustment_requests_attempt_id_rel: number;
    grading_assignments_attempt_id_rel: number;
    grading_reviews_attempt_id_rel: number;
};
export type ExamAttemptsCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    attempt_questions_attempt_id_rel?: boolean | ExamAttemptsCountOutputTypeCountAttempt_questions_attempt_id_relArgs;
    attempt_events_attempt_id_rel?: boolean | ExamAttemptsCountOutputTypeCountAttempt_events_attempt_id_relArgs;
    time_adjustment_requests_attempt_id_rel?: boolean | ExamAttemptsCountOutputTypeCountTime_adjustment_requests_attempt_id_relArgs;
    grading_assignments_attempt_id_rel?: boolean | ExamAttemptsCountOutputTypeCountGrading_assignments_attempt_id_relArgs;
    grading_reviews_attempt_id_rel?: boolean | ExamAttemptsCountOutputTypeCountGrading_reviews_attempt_id_relArgs;
};
export type ExamAttemptsCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ExamAttemptsCountOutputTypeSelect<ExtArgs> | null;
};
export type ExamAttemptsCountOutputTypeCountAttempt_questions_attempt_id_relArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AttemptQuestionsWhereInput;
};
export type ExamAttemptsCountOutputTypeCountAttempt_events_attempt_id_relArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AttemptEventsWhereInput;
};
export type ExamAttemptsCountOutputTypeCountTime_adjustment_requests_attempt_id_relArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.TimeAdjustmentRequestsWhereInput;
};
export type ExamAttemptsCountOutputTypeCountGrading_assignments_attempt_id_relArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.GradingAssignmentsWhereInput;
};
export type ExamAttemptsCountOutputTypeCountGrading_reviews_attempt_id_relArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.GradingReviewsWhereInput;
};
export type ExamAttemptsSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    registration_id?: boolean;
    paper_id?: boolean;
    shuffle_seed?: boolean;
    generated_at?: boolean;
    started_at?: boolean;
    deadline_at?: boolean;
    submitted_at?: boolean;
    submit_type?: boolean;
    status?: boolean;
    active_session_id?: boolean;
    registration_id_relation?: boolean | Prisma.ExamRegistrationsDefaultArgs<ExtArgs>;
    paper_id_relation?: boolean | Prisma.ExamPapersDefaultArgs<ExtArgs>;
    active_session_id_relation?: boolean | Prisma.ExamAttempts$active_session_id_relationArgs<ExtArgs>;
    attempt_questions_attempt_id_rel?: boolean | Prisma.ExamAttempts$attempt_questions_attempt_id_relArgs<ExtArgs>;
    attempt_events_attempt_id_rel?: boolean | Prisma.ExamAttempts$attempt_events_attempt_id_relArgs<ExtArgs>;
    time_adjustment_requests_attempt_id_rel?: boolean | Prisma.ExamAttempts$time_adjustment_requests_attempt_id_relArgs<ExtArgs>;
    grading_assignments_attempt_id_rel?: boolean | Prisma.ExamAttempts$grading_assignments_attempt_id_relArgs<ExtArgs>;
    grading_reviews_attempt_id_rel?: boolean | Prisma.ExamAttempts$grading_reviews_attempt_id_relArgs<ExtArgs>;
    exam_results_attempt_id_rel?: boolean | Prisma.ExamAttempts$exam_results_attempt_id_relArgs<ExtArgs>;
    _count?: boolean | Prisma.ExamAttemptsCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["examAttempts"]>;
export type ExamAttemptsSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    registration_id?: boolean;
    paper_id?: boolean;
    shuffle_seed?: boolean;
    generated_at?: boolean;
    started_at?: boolean;
    deadline_at?: boolean;
    submitted_at?: boolean;
    submit_type?: boolean;
    status?: boolean;
    active_session_id?: boolean;
    registration_id_relation?: boolean | Prisma.ExamRegistrationsDefaultArgs<ExtArgs>;
    paper_id_relation?: boolean | Prisma.ExamPapersDefaultArgs<ExtArgs>;
    active_session_id_relation?: boolean | Prisma.ExamAttempts$active_session_id_relationArgs<ExtArgs>;
}, ExtArgs["result"]["examAttempts"]>;
export type ExamAttemptsSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    registration_id?: boolean;
    paper_id?: boolean;
    shuffle_seed?: boolean;
    generated_at?: boolean;
    started_at?: boolean;
    deadline_at?: boolean;
    submitted_at?: boolean;
    submit_type?: boolean;
    status?: boolean;
    active_session_id?: boolean;
    registration_id_relation?: boolean | Prisma.ExamRegistrationsDefaultArgs<ExtArgs>;
    paper_id_relation?: boolean | Prisma.ExamPapersDefaultArgs<ExtArgs>;
    active_session_id_relation?: boolean | Prisma.ExamAttempts$active_session_id_relationArgs<ExtArgs>;
}, ExtArgs["result"]["examAttempts"]>;
export type ExamAttemptsSelectScalar = {
    id?: boolean;
    registration_id?: boolean;
    paper_id?: boolean;
    shuffle_seed?: boolean;
    generated_at?: boolean;
    started_at?: boolean;
    deadline_at?: boolean;
    submitted_at?: boolean;
    submit_type?: boolean;
    status?: boolean;
    active_session_id?: boolean;
};
export type ExamAttemptsOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "registration_id" | "paper_id" | "shuffle_seed" | "generated_at" | "started_at" | "deadline_at" | "submitted_at" | "submit_type" | "status" | "active_session_id", ExtArgs["result"]["examAttempts"]>;
export type ExamAttemptsInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    registration_id_relation?: boolean | Prisma.ExamRegistrationsDefaultArgs<ExtArgs>;
    paper_id_relation?: boolean | Prisma.ExamPapersDefaultArgs<ExtArgs>;
    active_session_id_relation?: boolean | Prisma.ExamAttempts$active_session_id_relationArgs<ExtArgs>;
    attempt_questions_attempt_id_rel?: boolean | Prisma.ExamAttempts$attempt_questions_attempt_id_relArgs<ExtArgs>;
    attempt_events_attempt_id_rel?: boolean | Prisma.ExamAttempts$attempt_events_attempt_id_relArgs<ExtArgs>;
    time_adjustment_requests_attempt_id_rel?: boolean | Prisma.ExamAttempts$time_adjustment_requests_attempt_id_relArgs<ExtArgs>;
    grading_assignments_attempt_id_rel?: boolean | Prisma.ExamAttempts$grading_assignments_attempt_id_relArgs<ExtArgs>;
    grading_reviews_attempt_id_rel?: boolean | Prisma.ExamAttempts$grading_reviews_attempt_id_relArgs<ExtArgs>;
    exam_results_attempt_id_rel?: boolean | Prisma.ExamAttempts$exam_results_attempt_id_relArgs<ExtArgs>;
    _count?: boolean | Prisma.ExamAttemptsCountOutputTypeDefaultArgs<ExtArgs>;
};
export type ExamAttemptsIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    registration_id_relation?: boolean | Prisma.ExamRegistrationsDefaultArgs<ExtArgs>;
    paper_id_relation?: boolean | Prisma.ExamPapersDefaultArgs<ExtArgs>;
    active_session_id_relation?: boolean | Prisma.ExamAttempts$active_session_id_relationArgs<ExtArgs>;
};
export type ExamAttemptsIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    registration_id_relation?: boolean | Prisma.ExamRegistrationsDefaultArgs<ExtArgs>;
    paper_id_relation?: boolean | Prisma.ExamPapersDefaultArgs<ExtArgs>;
    active_session_id_relation?: boolean | Prisma.ExamAttempts$active_session_id_relationArgs<ExtArgs>;
};
export type $ExamAttemptsPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "ExamAttempts";
    objects: {
        registration_id_relation: Prisma.$ExamRegistrationsPayload<ExtArgs>;
        paper_id_relation: Prisma.$ExamPapersPayload<ExtArgs>;
        active_session_id_relation: Prisma.$AuthSessionsPayload<ExtArgs> | null;
        attempt_questions_attempt_id_rel: Prisma.$AttemptQuestionsPayload<ExtArgs>[];
        attempt_events_attempt_id_rel: Prisma.$AttemptEventsPayload<ExtArgs>[];
        time_adjustment_requests_attempt_id_rel: Prisma.$TimeAdjustmentRequestsPayload<ExtArgs>[];
        grading_assignments_attempt_id_rel: Prisma.$GradingAssignmentsPayload<ExtArgs>[];
        grading_reviews_attempt_id_rel: Prisma.$GradingReviewsPayload<ExtArgs>[];
        exam_results_attempt_id_rel: Prisma.$ExamResultsPayload<ExtArgs> | null;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        registration_id: string;
        paper_id: string;
        shuffle_seed: string;
        generated_at: Date;
        started_at: Date | null;
        deadline_at: Date;
        submitted_at: Date | null;
        submit_type: string | null;
        status: $Enums.AttemptStatus;
        active_session_id: string | null;
    }, ExtArgs["result"]["examAttempts"]>;
    composites: {};
};
export type ExamAttemptsGetPayload<S extends boolean | null | undefined | ExamAttemptsDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$ExamAttemptsPayload, S>;
export type ExamAttemptsCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<ExamAttemptsFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: ExamAttemptsCountAggregateInputType | true;
};
export interface ExamAttemptsDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['ExamAttempts'];
        meta: {
            name: 'ExamAttempts';
        };
    };
    findUnique<T extends ExamAttemptsFindUniqueArgs>(args: Prisma.SelectSubset<T, ExamAttemptsFindUniqueArgs<ExtArgs>>): Prisma.Prisma__ExamAttemptsClient<runtime.Types.Result.GetResult<Prisma.$ExamAttemptsPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends ExamAttemptsFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, ExamAttemptsFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__ExamAttemptsClient<runtime.Types.Result.GetResult<Prisma.$ExamAttemptsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends ExamAttemptsFindFirstArgs>(args?: Prisma.SelectSubset<T, ExamAttemptsFindFirstArgs<ExtArgs>>): Prisma.Prisma__ExamAttemptsClient<runtime.Types.Result.GetResult<Prisma.$ExamAttemptsPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends ExamAttemptsFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, ExamAttemptsFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__ExamAttemptsClient<runtime.Types.Result.GetResult<Prisma.$ExamAttemptsPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends ExamAttemptsFindManyArgs>(args?: Prisma.SelectSubset<T, ExamAttemptsFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ExamAttemptsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends ExamAttemptsCreateArgs>(args: Prisma.SelectSubset<T, ExamAttemptsCreateArgs<ExtArgs>>): Prisma.Prisma__ExamAttemptsClient<runtime.Types.Result.GetResult<Prisma.$ExamAttemptsPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends ExamAttemptsCreateManyArgs>(args?: Prisma.SelectSubset<T, ExamAttemptsCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends ExamAttemptsCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, ExamAttemptsCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ExamAttemptsPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends ExamAttemptsDeleteArgs>(args: Prisma.SelectSubset<T, ExamAttemptsDeleteArgs<ExtArgs>>): Prisma.Prisma__ExamAttemptsClient<runtime.Types.Result.GetResult<Prisma.$ExamAttemptsPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends ExamAttemptsUpdateArgs>(args: Prisma.SelectSubset<T, ExamAttemptsUpdateArgs<ExtArgs>>): Prisma.Prisma__ExamAttemptsClient<runtime.Types.Result.GetResult<Prisma.$ExamAttemptsPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends ExamAttemptsDeleteManyArgs>(args?: Prisma.SelectSubset<T, ExamAttemptsDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends ExamAttemptsUpdateManyArgs>(args: Prisma.SelectSubset<T, ExamAttemptsUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends ExamAttemptsUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, ExamAttemptsUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ExamAttemptsPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends ExamAttemptsUpsertArgs>(args: Prisma.SelectSubset<T, ExamAttemptsUpsertArgs<ExtArgs>>): Prisma.Prisma__ExamAttemptsClient<runtime.Types.Result.GetResult<Prisma.$ExamAttemptsPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends ExamAttemptsCountArgs>(args?: Prisma.Subset<T, ExamAttemptsCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], ExamAttemptsCountAggregateOutputType> : number>;
    aggregate<T extends ExamAttemptsAggregateArgs>(args: Prisma.Subset<T, ExamAttemptsAggregateArgs>): Prisma.PrismaPromise<GetExamAttemptsAggregateType<T>>;
    groupBy<T extends ExamAttemptsGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: ExamAttemptsGroupByArgs['orderBy'];
    } : {
        orderBy?: ExamAttemptsGroupByArgs['orderBy'];
    }, OrderFields extends Prisma.ExcludeUnderscoreKeys<Prisma.Keys<Prisma.MaybeTupleToUnion<T['orderBy']>>>, ByFields extends Prisma.MaybeTupleToUnion<T['by']>, ByValid extends Prisma.Has<ByFields, OrderFields>, HavingFields extends Prisma.GetHavingFields<T['having']>, HavingValid extends Prisma.Has<ByFields, HavingFields>, ByEmpty extends T['by'] extends never[] ? Prisma.True : Prisma.False, InputErrors extends ByEmpty extends Prisma.True ? `Error: "by" must not be empty.` : HavingValid extends Prisma.False ? {
        [P in HavingFields]: P extends ByFields ? never : P extends string ? `Error: Field "${P}" used in "having" needs to be provided in "by".` : [
            Error,
            'Field ',
            P,
            ` in "having" needs to be provided in "by"`
        ];
    }[HavingFields] : 'take' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "take", you also need to provide "orderBy"' : 'skip' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "skip", you also need to provide "orderBy"' : ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, ExamAttemptsGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetExamAttemptsGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: ExamAttemptsFieldRefs;
}
export interface Prisma__ExamAttemptsClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    registration_id_relation<T extends Prisma.ExamRegistrationsDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.ExamRegistrationsDefaultArgs<ExtArgs>>): Prisma.Prisma__ExamRegistrationsClient<runtime.Types.Result.GetResult<Prisma.$ExamRegistrationsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    paper_id_relation<T extends Prisma.ExamPapersDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.ExamPapersDefaultArgs<ExtArgs>>): Prisma.Prisma__ExamPapersClient<runtime.Types.Result.GetResult<Prisma.$ExamPapersPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    active_session_id_relation<T extends Prisma.ExamAttempts$active_session_id_relationArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.ExamAttempts$active_session_id_relationArgs<ExtArgs>>): Prisma.Prisma__AuthSessionsClient<runtime.Types.Result.GetResult<Prisma.$AuthSessionsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    attempt_questions_attempt_id_rel<T extends Prisma.ExamAttempts$attempt_questions_attempt_id_relArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.ExamAttempts$attempt_questions_attempt_id_relArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AttemptQuestionsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    attempt_events_attempt_id_rel<T extends Prisma.ExamAttempts$attempt_events_attempt_id_relArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.ExamAttempts$attempt_events_attempt_id_relArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AttemptEventsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    time_adjustment_requests_attempt_id_rel<T extends Prisma.ExamAttempts$time_adjustment_requests_attempt_id_relArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.ExamAttempts$time_adjustment_requests_attempt_id_relArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$TimeAdjustmentRequestsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    grading_assignments_attempt_id_rel<T extends Prisma.ExamAttempts$grading_assignments_attempt_id_relArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.ExamAttempts$grading_assignments_attempt_id_relArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$GradingAssignmentsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    grading_reviews_attempt_id_rel<T extends Prisma.ExamAttempts$grading_reviews_attempt_id_relArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.ExamAttempts$grading_reviews_attempt_id_relArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$GradingReviewsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    exam_results_attempt_id_rel<T extends Prisma.ExamAttempts$exam_results_attempt_id_relArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.ExamAttempts$exam_results_attempt_id_relArgs<ExtArgs>>): Prisma.Prisma__ExamResultsClient<runtime.Types.Result.GetResult<Prisma.$ExamResultsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface ExamAttemptsFieldRefs {
    readonly id: Prisma.FieldRef<"ExamAttempts", 'String'>;
    readonly registration_id: Prisma.FieldRef<"ExamAttempts", 'String'>;
    readonly paper_id: Prisma.FieldRef<"ExamAttempts", 'String'>;
    readonly shuffle_seed: Prisma.FieldRef<"ExamAttempts", 'String'>;
    readonly generated_at: Prisma.FieldRef<"ExamAttempts", 'DateTime'>;
    readonly started_at: Prisma.FieldRef<"ExamAttempts", 'DateTime'>;
    readonly deadline_at: Prisma.FieldRef<"ExamAttempts", 'DateTime'>;
    readonly submitted_at: Prisma.FieldRef<"ExamAttempts", 'DateTime'>;
    readonly submit_type: Prisma.FieldRef<"ExamAttempts", 'String'>;
    readonly status: Prisma.FieldRef<"ExamAttempts", 'AttemptStatus'>;
    readonly active_session_id: Prisma.FieldRef<"ExamAttempts", 'String'>;
}
export type ExamAttemptsFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ExamAttemptsSelect<ExtArgs> | null;
    omit?: Prisma.ExamAttemptsOmit<ExtArgs> | null;
    include?: Prisma.ExamAttemptsInclude<ExtArgs> | null;
    where: Prisma.ExamAttemptsWhereUniqueInput;
};
export type ExamAttemptsFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ExamAttemptsSelect<ExtArgs> | null;
    omit?: Prisma.ExamAttemptsOmit<ExtArgs> | null;
    include?: Prisma.ExamAttemptsInclude<ExtArgs> | null;
    where: Prisma.ExamAttemptsWhereUniqueInput;
};
export type ExamAttemptsFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ExamAttemptsSelect<ExtArgs> | null;
    omit?: Prisma.ExamAttemptsOmit<ExtArgs> | null;
    include?: Prisma.ExamAttemptsInclude<ExtArgs> | null;
    where?: Prisma.ExamAttemptsWhereInput;
    orderBy?: Prisma.ExamAttemptsOrderByWithRelationInput | Prisma.ExamAttemptsOrderByWithRelationInput[];
    cursor?: Prisma.ExamAttemptsWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ExamAttemptsScalarFieldEnum | Prisma.ExamAttemptsScalarFieldEnum[];
};
export type ExamAttemptsFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ExamAttemptsSelect<ExtArgs> | null;
    omit?: Prisma.ExamAttemptsOmit<ExtArgs> | null;
    include?: Prisma.ExamAttemptsInclude<ExtArgs> | null;
    where?: Prisma.ExamAttemptsWhereInput;
    orderBy?: Prisma.ExamAttemptsOrderByWithRelationInput | Prisma.ExamAttemptsOrderByWithRelationInput[];
    cursor?: Prisma.ExamAttemptsWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ExamAttemptsScalarFieldEnum | Prisma.ExamAttemptsScalarFieldEnum[];
};
export type ExamAttemptsFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ExamAttemptsSelect<ExtArgs> | null;
    omit?: Prisma.ExamAttemptsOmit<ExtArgs> | null;
    include?: Prisma.ExamAttemptsInclude<ExtArgs> | null;
    where?: Prisma.ExamAttemptsWhereInput;
    orderBy?: Prisma.ExamAttemptsOrderByWithRelationInput | Prisma.ExamAttemptsOrderByWithRelationInput[];
    cursor?: Prisma.ExamAttemptsWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ExamAttemptsScalarFieldEnum | Prisma.ExamAttemptsScalarFieldEnum[];
};
export type ExamAttemptsCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ExamAttemptsSelect<ExtArgs> | null;
    omit?: Prisma.ExamAttemptsOmit<ExtArgs> | null;
    include?: Prisma.ExamAttemptsInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ExamAttemptsCreateInput, Prisma.ExamAttemptsUncheckedCreateInput>;
};
export type ExamAttemptsCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.ExamAttemptsCreateManyInput | Prisma.ExamAttemptsCreateManyInput[];
    skipDuplicates?: boolean;
};
export type ExamAttemptsCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ExamAttemptsSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.ExamAttemptsOmit<ExtArgs> | null;
    data: Prisma.ExamAttemptsCreateManyInput | Prisma.ExamAttemptsCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.ExamAttemptsIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type ExamAttemptsUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ExamAttemptsSelect<ExtArgs> | null;
    omit?: Prisma.ExamAttemptsOmit<ExtArgs> | null;
    include?: Prisma.ExamAttemptsInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ExamAttemptsUpdateInput, Prisma.ExamAttemptsUncheckedUpdateInput>;
    where: Prisma.ExamAttemptsWhereUniqueInput;
};
export type ExamAttemptsUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.ExamAttemptsUpdateManyMutationInput, Prisma.ExamAttemptsUncheckedUpdateManyInput>;
    where?: Prisma.ExamAttemptsWhereInput;
    limit?: number;
};
export type ExamAttemptsUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ExamAttemptsSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.ExamAttemptsOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ExamAttemptsUpdateManyMutationInput, Prisma.ExamAttemptsUncheckedUpdateManyInput>;
    where?: Prisma.ExamAttemptsWhereInput;
    limit?: number;
    include?: Prisma.ExamAttemptsIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type ExamAttemptsUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ExamAttemptsSelect<ExtArgs> | null;
    omit?: Prisma.ExamAttemptsOmit<ExtArgs> | null;
    include?: Prisma.ExamAttemptsInclude<ExtArgs> | null;
    where: Prisma.ExamAttemptsWhereUniqueInput;
    create: Prisma.XOR<Prisma.ExamAttemptsCreateInput, Prisma.ExamAttemptsUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.ExamAttemptsUpdateInput, Prisma.ExamAttemptsUncheckedUpdateInput>;
};
export type ExamAttemptsDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ExamAttemptsSelect<ExtArgs> | null;
    omit?: Prisma.ExamAttemptsOmit<ExtArgs> | null;
    include?: Prisma.ExamAttemptsInclude<ExtArgs> | null;
    where: Prisma.ExamAttemptsWhereUniqueInput;
};
export type ExamAttemptsDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ExamAttemptsWhereInput;
    limit?: number;
};
export type ExamAttempts$active_session_id_relationArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AuthSessionsSelect<ExtArgs> | null;
    omit?: Prisma.AuthSessionsOmit<ExtArgs> | null;
    include?: Prisma.AuthSessionsInclude<ExtArgs> | null;
    where?: Prisma.AuthSessionsWhereInput;
};
export type ExamAttempts$attempt_questions_attempt_id_relArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AttemptQuestionsSelect<ExtArgs> | null;
    omit?: Prisma.AttemptQuestionsOmit<ExtArgs> | null;
    include?: Prisma.AttemptQuestionsInclude<ExtArgs> | null;
    where?: Prisma.AttemptQuestionsWhereInput;
    orderBy?: Prisma.AttemptQuestionsOrderByWithRelationInput | Prisma.AttemptQuestionsOrderByWithRelationInput[];
    cursor?: Prisma.AttemptQuestionsWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.AttemptQuestionsScalarFieldEnum | Prisma.AttemptQuestionsScalarFieldEnum[];
};
export type ExamAttempts$attempt_events_attempt_id_relArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AttemptEventsSelect<ExtArgs> | null;
    omit?: Prisma.AttemptEventsOmit<ExtArgs> | null;
    include?: Prisma.AttemptEventsInclude<ExtArgs> | null;
    where?: Prisma.AttemptEventsWhereInput;
    orderBy?: Prisma.AttemptEventsOrderByWithRelationInput | Prisma.AttemptEventsOrderByWithRelationInput[];
    cursor?: Prisma.AttemptEventsWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.AttemptEventsScalarFieldEnum | Prisma.AttemptEventsScalarFieldEnum[];
};
export type ExamAttempts$time_adjustment_requests_attempt_id_relArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.TimeAdjustmentRequestsSelect<ExtArgs> | null;
    omit?: Prisma.TimeAdjustmentRequestsOmit<ExtArgs> | null;
    include?: Prisma.TimeAdjustmentRequestsInclude<ExtArgs> | null;
    where?: Prisma.TimeAdjustmentRequestsWhereInput;
    orderBy?: Prisma.TimeAdjustmentRequestsOrderByWithRelationInput | Prisma.TimeAdjustmentRequestsOrderByWithRelationInput[];
    cursor?: Prisma.TimeAdjustmentRequestsWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.TimeAdjustmentRequestsScalarFieldEnum | Prisma.TimeAdjustmentRequestsScalarFieldEnum[];
};
export type ExamAttempts$grading_assignments_attempt_id_relArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GradingAssignmentsSelect<ExtArgs> | null;
    omit?: Prisma.GradingAssignmentsOmit<ExtArgs> | null;
    include?: Prisma.GradingAssignmentsInclude<ExtArgs> | null;
    where?: Prisma.GradingAssignmentsWhereInput;
    orderBy?: Prisma.GradingAssignmentsOrderByWithRelationInput | Prisma.GradingAssignmentsOrderByWithRelationInput[];
    cursor?: Prisma.GradingAssignmentsWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.GradingAssignmentsScalarFieldEnum | Prisma.GradingAssignmentsScalarFieldEnum[];
};
export type ExamAttempts$grading_reviews_attempt_id_relArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GradingReviewsSelect<ExtArgs> | null;
    omit?: Prisma.GradingReviewsOmit<ExtArgs> | null;
    include?: Prisma.GradingReviewsInclude<ExtArgs> | null;
    where?: Prisma.GradingReviewsWhereInput;
    orderBy?: Prisma.GradingReviewsOrderByWithRelationInput | Prisma.GradingReviewsOrderByWithRelationInput[];
    cursor?: Prisma.GradingReviewsWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.GradingReviewsScalarFieldEnum | Prisma.GradingReviewsScalarFieldEnum[];
};
export type ExamAttempts$exam_results_attempt_id_relArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ExamResultsSelect<ExtArgs> | null;
    omit?: Prisma.ExamResultsOmit<ExtArgs> | null;
    include?: Prisma.ExamResultsInclude<ExtArgs> | null;
    where?: Prisma.ExamResultsWhereInput;
};
export type ExamAttemptsDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ExamAttemptsSelect<ExtArgs> | null;
    omit?: Prisma.ExamAttemptsOmit<ExtArgs> | null;
    include?: Prisma.ExamAttemptsInclude<ExtArgs> | null;
};
