import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums.js";
import type * as Prisma from "../internal/prismaNamespace.js";
export type GradingReviewsModel = runtime.Types.Result.DefaultSelection<Prisma.$GradingReviewsPayload>;
export type AggregateGradingReviews = {
    _count: GradingReviewsCountAggregateOutputType | null;
    _avg: GradingReviewsAvgAggregateOutputType | null;
    _sum: GradingReviewsSumAggregateOutputType | null;
    _min: GradingReviewsMinAggregateOutputType | null;
    _max: GradingReviewsMaxAggregateOutputType | null;
};
export type GradingReviewsAvgAggregateOutputType = {
    round: number | null;
    grader1_total: runtime.Decimal | null;
    grader2_total: runtime.Decimal | null;
    score_gap: runtime.Decimal | null;
    average_score: runtime.Decimal | null;
};
export type GradingReviewsSumAggregateOutputType = {
    round: number | null;
    grader1_total: runtime.Decimal | null;
    grader2_total: runtime.Decimal | null;
    score_gap: runtime.Decimal | null;
    average_score: runtime.Decimal | null;
};
export type GradingReviewsMinAggregateOutputType = {
    id: string | null;
    attempt_id: string | null;
    round: number | null;
    grader1_total: runtime.Decimal | null;
    grader2_total: runtime.Decimal | null;
    score_gap: runtime.Decimal | null;
    average_score: runtime.Decimal | null;
    status: $Enums.GradingReviewStatus | null;
    evaluated_at: Date | null;
};
export type GradingReviewsMaxAggregateOutputType = {
    id: string | null;
    attempt_id: string | null;
    round: number | null;
    grader1_total: runtime.Decimal | null;
    grader2_total: runtime.Decimal | null;
    score_gap: runtime.Decimal | null;
    average_score: runtime.Decimal | null;
    status: $Enums.GradingReviewStatus | null;
    evaluated_at: Date | null;
};
export type GradingReviewsCountAggregateOutputType = {
    id: number;
    attempt_id: number;
    round: number;
    grader1_total: number;
    grader2_total: number;
    score_gap: number;
    average_score: number;
    status: number;
    evaluated_at: number;
    _all: number;
};
export type GradingReviewsAvgAggregateInputType = {
    round?: true;
    grader1_total?: true;
    grader2_total?: true;
    score_gap?: true;
    average_score?: true;
};
export type GradingReviewsSumAggregateInputType = {
    round?: true;
    grader1_total?: true;
    grader2_total?: true;
    score_gap?: true;
    average_score?: true;
};
export type GradingReviewsMinAggregateInputType = {
    id?: true;
    attempt_id?: true;
    round?: true;
    grader1_total?: true;
    grader2_total?: true;
    score_gap?: true;
    average_score?: true;
    status?: true;
    evaluated_at?: true;
};
export type GradingReviewsMaxAggregateInputType = {
    id?: true;
    attempt_id?: true;
    round?: true;
    grader1_total?: true;
    grader2_total?: true;
    score_gap?: true;
    average_score?: true;
    status?: true;
    evaluated_at?: true;
};
export type GradingReviewsCountAggregateInputType = {
    id?: true;
    attempt_id?: true;
    round?: true;
    grader1_total?: true;
    grader2_total?: true;
    score_gap?: true;
    average_score?: true;
    status?: true;
    evaluated_at?: true;
    _all?: true;
};
export type GradingReviewsAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.GradingReviewsWhereInput;
    orderBy?: Prisma.GradingReviewsOrderByWithRelationInput | Prisma.GradingReviewsOrderByWithRelationInput[];
    cursor?: Prisma.GradingReviewsWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | GradingReviewsCountAggregateInputType;
    _avg?: GradingReviewsAvgAggregateInputType;
    _sum?: GradingReviewsSumAggregateInputType;
    _min?: GradingReviewsMinAggregateInputType;
    _max?: GradingReviewsMaxAggregateInputType;
};
export type GetGradingReviewsAggregateType<T extends GradingReviewsAggregateArgs> = {
    [P in keyof T & keyof AggregateGradingReviews]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateGradingReviews[P]> : Prisma.GetScalarType<T[P], AggregateGradingReviews[P]>;
};
export type GradingReviewsGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.GradingReviewsWhereInput;
    orderBy?: Prisma.GradingReviewsOrderByWithAggregationInput | Prisma.GradingReviewsOrderByWithAggregationInput[];
    by: Prisma.GradingReviewsScalarFieldEnum[] | Prisma.GradingReviewsScalarFieldEnum;
    having?: Prisma.GradingReviewsScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: GradingReviewsCountAggregateInputType | true;
    _avg?: GradingReviewsAvgAggregateInputType;
    _sum?: GradingReviewsSumAggregateInputType;
    _min?: GradingReviewsMinAggregateInputType;
    _max?: GradingReviewsMaxAggregateInputType;
};
export type GradingReviewsGroupByOutputType = {
    id: string;
    attempt_id: string;
    round: number;
    grader1_total: runtime.Decimal;
    grader2_total: runtime.Decimal;
    score_gap: runtime.Decimal;
    average_score: runtime.Decimal | null;
    status: $Enums.GradingReviewStatus;
    evaluated_at: Date;
    _count: GradingReviewsCountAggregateOutputType | null;
    _avg: GradingReviewsAvgAggregateOutputType | null;
    _sum: GradingReviewsSumAggregateOutputType | null;
    _min: GradingReviewsMinAggregateOutputType | null;
    _max: GradingReviewsMaxAggregateOutputType | null;
};
export type GetGradingReviewsGroupByPayload<T extends GradingReviewsGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<GradingReviewsGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof GradingReviewsGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], GradingReviewsGroupByOutputType[P]> : Prisma.GetScalarType<T[P], GradingReviewsGroupByOutputType[P]>;
}>>;
export type GradingReviewsWhereInput = {
    AND?: Prisma.GradingReviewsWhereInput | Prisma.GradingReviewsWhereInput[];
    OR?: Prisma.GradingReviewsWhereInput[];
    NOT?: Prisma.GradingReviewsWhereInput | Prisma.GradingReviewsWhereInput[];
    id?: Prisma.UuidFilter<"GradingReviews"> | string;
    attempt_id?: Prisma.UuidFilter<"GradingReviews"> | string;
    round?: Prisma.IntFilter<"GradingReviews"> | number;
    grader1_total?: Prisma.DecimalFilter<"GradingReviews"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    grader2_total?: Prisma.DecimalFilter<"GradingReviews"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    score_gap?: Prisma.DecimalFilter<"GradingReviews"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    average_score?: Prisma.DecimalNullableFilter<"GradingReviews"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    status?: Prisma.EnumGradingReviewStatusFilter<"GradingReviews"> | $Enums.GradingReviewStatus;
    evaluated_at?: Prisma.DateTimeFilter<"GradingReviews"> | Date | string;
    attempt_id_relation?: Prisma.XOR<Prisma.ExamAttemptsScalarRelationFilter, Prisma.ExamAttemptsWhereInput>;
};
export type GradingReviewsOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    attempt_id?: Prisma.SortOrder;
    round?: Prisma.SortOrder;
    grader1_total?: Prisma.SortOrder;
    grader2_total?: Prisma.SortOrder;
    score_gap?: Prisma.SortOrder;
    average_score?: Prisma.SortOrderInput | Prisma.SortOrder;
    status?: Prisma.SortOrder;
    evaluated_at?: Prisma.SortOrder;
    attempt_id_relation?: Prisma.ExamAttemptsOrderByWithRelationInput;
};
export type GradingReviewsWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    attempt_id_round?: Prisma.GradingReviewsAttempt_idRoundCompoundUniqueInput;
    AND?: Prisma.GradingReviewsWhereInput | Prisma.GradingReviewsWhereInput[];
    OR?: Prisma.GradingReviewsWhereInput[];
    NOT?: Prisma.GradingReviewsWhereInput | Prisma.GradingReviewsWhereInput[];
    attempt_id?: Prisma.UuidFilter<"GradingReviews"> | string;
    round?: Prisma.IntFilter<"GradingReviews"> | number;
    grader1_total?: Prisma.DecimalFilter<"GradingReviews"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    grader2_total?: Prisma.DecimalFilter<"GradingReviews"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    score_gap?: Prisma.DecimalFilter<"GradingReviews"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    average_score?: Prisma.DecimalNullableFilter<"GradingReviews"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    status?: Prisma.EnumGradingReviewStatusFilter<"GradingReviews"> | $Enums.GradingReviewStatus;
    evaluated_at?: Prisma.DateTimeFilter<"GradingReviews"> | Date | string;
    attempt_id_relation?: Prisma.XOR<Prisma.ExamAttemptsScalarRelationFilter, Prisma.ExamAttemptsWhereInput>;
}, "id" | "attempt_id_round">;
export type GradingReviewsOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    attempt_id?: Prisma.SortOrder;
    round?: Prisma.SortOrder;
    grader1_total?: Prisma.SortOrder;
    grader2_total?: Prisma.SortOrder;
    score_gap?: Prisma.SortOrder;
    average_score?: Prisma.SortOrderInput | Prisma.SortOrder;
    status?: Prisma.SortOrder;
    evaluated_at?: Prisma.SortOrder;
    _count?: Prisma.GradingReviewsCountOrderByAggregateInput;
    _avg?: Prisma.GradingReviewsAvgOrderByAggregateInput;
    _max?: Prisma.GradingReviewsMaxOrderByAggregateInput;
    _min?: Prisma.GradingReviewsMinOrderByAggregateInput;
    _sum?: Prisma.GradingReviewsSumOrderByAggregateInput;
};
export type GradingReviewsScalarWhereWithAggregatesInput = {
    AND?: Prisma.GradingReviewsScalarWhereWithAggregatesInput | Prisma.GradingReviewsScalarWhereWithAggregatesInput[];
    OR?: Prisma.GradingReviewsScalarWhereWithAggregatesInput[];
    NOT?: Prisma.GradingReviewsScalarWhereWithAggregatesInput | Prisma.GradingReviewsScalarWhereWithAggregatesInput[];
    id?: Prisma.UuidWithAggregatesFilter<"GradingReviews"> | string;
    attempt_id?: Prisma.UuidWithAggregatesFilter<"GradingReviews"> | string;
    round?: Prisma.IntWithAggregatesFilter<"GradingReviews"> | number;
    grader1_total?: Prisma.DecimalWithAggregatesFilter<"GradingReviews"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    grader2_total?: Prisma.DecimalWithAggregatesFilter<"GradingReviews"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    score_gap?: Prisma.DecimalWithAggregatesFilter<"GradingReviews"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    average_score?: Prisma.DecimalNullableWithAggregatesFilter<"GradingReviews"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    status?: Prisma.EnumGradingReviewStatusWithAggregatesFilter<"GradingReviews"> | $Enums.GradingReviewStatus;
    evaluated_at?: Prisma.DateTimeWithAggregatesFilter<"GradingReviews"> | Date | string;
};
export type GradingReviewsCreateInput = {
    id?: string;
    round: number;
    grader1_total: runtime.Decimal | runtime.DecimalJsLike | number | string;
    grader2_total: runtime.Decimal | runtime.DecimalJsLike | number | string;
    score_gap: runtime.Decimal | runtime.DecimalJsLike | number | string;
    average_score?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    status: $Enums.GradingReviewStatus;
    evaluated_at?: Date | string;
    attempt_id_relation: Prisma.ExamAttemptsCreateNestedOneWithoutGrading_reviews_attempt_id_relInput;
};
export type GradingReviewsUncheckedCreateInput = {
    id?: string;
    attempt_id: string;
    round: number;
    grader1_total: runtime.Decimal | runtime.DecimalJsLike | number | string;
    grader2_total: runtime.Decimal | runtime.DecimalJsLike | number | string;
    score_gap: runtime.Decimal | runtime.DecimalJsLike | number | string;
    average_score?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    status: $Enums.GradingReviewStatus;
    evaluated_at?: Date | string;
};
export type GradingReviewsUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    round?: Prisma.IntFieldUpdateOperationsInput | number;
    grader1_total?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    grader2_total?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    score_gap?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    average_score?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    status?: Prisma.EnumGradingReviewStatusFieldUpdateOperationsInput | $Enums.GradingReviewStatus;
    evaluated_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    attempt_id_relation?: Prisma.ExamAttemptsUpdateOneRequiredWithoutGrading_reviews_attempt_id_relNestedInput;
};
export type GradingReviewsUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    attempt_id?: Prisma.StringFieldUpdateOperationsInput | string;
    round?: Prisma.IntFieldUpdateOperationsInput | number;
    grader1_total?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    grader2_total?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    score_gap?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    average_score?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    status?: Prisma.EnumGradingReviewStatusFieldUpdateOperationsInput | $Enums.GradingReviewStatus;
    evaluated_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type GradingReviewsCreateManyInput = {
    id?: string;
    attempt_id: string;
    round: number;
    grader1_total: runtime.Decimal | runtime.DecimalJsLike | number | string;
    grader2_total: runtime.Decimal | runtime.DecimalJsLike | number | string;
    score_gap: runtime.Decimal | runtime.DecimalJsLike | number | string;
    average_score?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    status: $Enums.GradingReviewStatus;
    evaluated_at?: Date | string;
};
export type GradingReviewsUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    round?: Prisma.IntFieldUpdateOperationsInput | number;
    grader1_total?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    grader2_total?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    score_gap?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    average_score?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    status?: Prisma.EnumGradingReviewStatusFieldUpdateOperationsInput | $Enums.GradingReviewStatus;
    evaluated_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type GradingReviewsUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    attempt_id?: Prisma.StringFieldUpdateOperationsInput | string;
    round?: Prisma.IntFieldUpdateOperationsInput | number;
    grader1_total?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    grader2_total?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    score_gap?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    average_score?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    status?: Prisma.EnumGradingReviewStatusFieldUpdateOperationsInput | $Enums.GradingReviewStatus;
    evaluated_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type GradingReviewsListRelationFilter = {
    every?: Prisma.GradingReviewsWhereInput;
    some?: Prisma.GradingReviewsWhereInput;
    none?: Prisma.GradingReviewsWhereInput;
};
export type GradingReviewsOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type GradingReviewsAttempt_idRoundCompoundUniqueInput = {
    attempt_id: string;
    round: number;
};
export type GradingReviewsCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    attempt_id?: Prisma.SortOrder;
    round?: Prisma.SortOrder;
    grader1_total?: Prisma.SortOrder;
    grader2_total?: Prisma.SortOrder;
    score_gap?: Prisma.SortOrder;
    average_score?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    evaluated_at?: Prisma.SortOrder;
};
export type GradingReviewsAvgOrderByAggregateInput = {
    round?: Prisma.SortOrder;
    grader1_total?: Prisma.SortOrder;
    grader2_total?: Prisma.SortOrder;
    score_gap?: Prisma.SortOrder;
    average_score?: Prisma.SortOrder;
};
export type GradingReviewsMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    attempt_id?: Prisma.SortOrder;
    round?: Prisma.SortOrder;
    grader1_total?: Prisma.SortOrder;
    grader2_total?: Prisma.SortOrder;
    score_gap?: Prisma.SortOrder;
    average_score?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    evaluated_at?: Prisma.SortOrder;
};
export type GradingReviewsMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    attempt_id?: Prisma.SortOrder;
    round?: Prisma.SortOrder;
    grader1_total?: Prisma.SortOrder;
    grader2_total?: Prisma.SortOrder;
    score_gap?: Prisma.SortOrder;
    average_score?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    evaluated_at?: Prisma.SortOrder;
};
export type GradingReviewsSumOrderByAggregateInput = {
    round?: Prisma.SortOrder;
    grader1_total?: Prisma.SortOrder;
    grader2_total?: Prisma.SortOrder;
    score_gap?: Prisma.SortOrder;
    average_score?: Prisma.SortOrder;
};
export type GradingReviewsCreateNestedManyWithoutAttempt_id_relationInput = {
    create?: Prisma.XOR<Prisma.GradingReviewsCreateWithoutAttempt_id_relationInput, Prisma.GradingReviewsUncheckedCreateWithoutAttempt_id_relationInput> | Prisma.GradingReviewsCreateWithoutAttempt_id_relationInput[] | Prisma.GradingReviewsUncheckedCreateWithoutAttempt_id_relationInput[];
    connectOrCreate?: Prisma.GradingReviewsCreateOrConnectWithoutAttempt_id_relationInput | Prisma.GradingReviewsCreateOrConnectWithoutAttempt_id_relationInput[];
    createMany?: Prisma.GradingReviewsCreateManyAttempt_id_relationInputEnvelope;
    connect?: Prisma.GradingReviewsWhereUniqueInput | Prisma.GradingReviewsWhereUniqueInput[];
};
export type GradingReviewsUncheckedCreateNestedManyWithoutAttempt_id_relationInput = {
    create?: Prisma.XOR<Prisma.GradingReviewsCreateWithoutAttempt_id_relationInput, Prisma.GradingReviewsUncheckedCreateWithoutAttempt_id_relationInput> | Prisma.GradingReviewsCreateWithoutAttempt_id_relationInput[] | Prisma.GradingReviewsUncheckedCreateWithoutAttempt_id_relationInput[];
    connectOrCreate?: Prisma.GradingReviewsCreateOrConnectWithoutAttempt_id_relationInput | Prisma.GradingReviewsCreateOrConnectWithoutAttempt_id_relationInput[];
    createMany?: Prisma.GradingReviewsCreateManyAttempt_id_relationInputEnvelope;
    connect?: Prisma.GradingReviewsWhereUniqueInput | Prisma.GradingReviewsWhereUniqueInput[];
};
export type GradingReviewsUpdateManyWithoutAttempt_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.GradingReviewsCreateWithoutAttempt_id_relationInput, Prisma.GradingReviewsUncheckedCreateWithoutAttempt_id_relationInput> | Prisma.GradingReviewsCreateWithoutAttempt_id_relationInput[] | Prisma.GradingReviewsUncheckedCreateWithoutAttempt_id_relationInput[];
    connectOrCreate?: Prisma.GradingReviewsCreateOrConnectWithoutAttempt_id_relationInput | Prisma.GradingReviewsCreateOrConnectWithoutAttempt_id_relationInput[];
    upsert?: Prisma.GradingReviewsUpsertWithWhereUniqueWithoutAttempt_id_relationInput | Prisma.GradingReviewsUpsertWithWhereUniqueWithoutAttempt_id_relationInput[];
    createMany?: Prisma.GradingReviewsCreateManyAttempt_id_relationInputEnvelope;
    set?: Prisma.GradingReviewsWhereUniqueInput | Prisma.GradingReviewsWhereUniqueInput[];
    disconnect?: Prisma.GradingReviewsWhereUniqueInput | Prisma.GradingReviewsWhereUniqueInput[];
    delete?: Prisma.GradingReviewsWhereUniqueInput | Prisma.GradingReviewsWhereUniqueInput[];
    connect?: Prisma.GradingReviewsWhereUniqueInput | Prisma.GradingReviewsWhereUniqueInput[];
    update?: Prisma.GradingReviewsUpdateWithWhereUniqueWithoutAttempt_id_relationInput | Prisma.GradingReviewsUpdateWithWhereUniqueWithoutAttempt_id_relationInput[];
    updateMany?: Prisma.GradingReviewsUpdateManyWithWhereWithoutAttempt_id_relationInput | Prisma.GradingReviewsUpdateManyWithWhereWithoutAttempt_id_relationInput[];
    deleteMany?: Prisma.GradingReviewsScalarWhereInput | Prisma.GradingReviewsScalarWhereInput[];
};
export type GradingReviewsUncheckedUpdateManyWithoutAttempt_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.GradingReviewsCreateWithoutAttempt_id_relationInput, Prisma.GradingReviewsUncheckedCreateWithoutAttempt_id_relationInput> | Prisma.GradingReviewsCreateWithoutAttempt_id_relationInput[] | Prisma.GradingReviewsUncheckedCreateWithoutAttempt_id_relationInput[];
    connectOrCreate?: Prisma.GradingReviewsCreateOrConnectWithoutAttempt_id_relationInput | Prisma.GradingReviewsCreateOrConnectWithoutAttempt_id_relationInput[];
    upsert?: Prisma.GradingReviewsUpsertWithWhereUniqueWithoutAttempt_id_relationInput | Prisma.GradingReviewsUpsertWithWhereUniqueWithoutAttempt_id_relationInput[];
    createMany?: Prisma.GradingReviewsCreateManyAttempt_id_relationInputEnvelope;
    set?: Prisma.GradingReviewsWhereUniqueInput | Prisma.GradingReviewsWhereUniqueInput[];
    disconnect?: Prisma.GradingReviewsWhereUniqueInput | Prisma.GradingReviewsWhereUniqueInput[];
    delete?: Prisma.GradingReviewsWhereUniqueInput | Prisma.GradingReviewsWhereUniqueInput[];
    connect?: Prisma.GradingReviewsWhereUniqueInput | Prisma.GradingReviewsWhereUniqueInput[];
    update?: Prisma.GradingReviewsUpdateWithWhereUniqueWithoutAttempt_id_relationInput | Prisma.GradingReviewsUpdateWithWhereUniqueWithoutAttempt_id_relationInput[];
    updateMany?: Prisma.GradingReviewsUpdateManyWithWhereWithoutAttempt_id_relationInput | Prisma.GradingReviewsUpdateManyWithWhereWithoutAttempt_id_relationInput[];
    deleteMany?: Prisma.GradingReviewsScalarWhereInput | Prisma.GradingReviewsScalarWhereInput[];
};
export type EnumGradingReviewStatusFieldUpdateOperationsInput = {
    set?: $Enums.GradingReviewStatus;
};
export type GradingReviewsCreateWithoutAttempt_id_relationInput = {
    id?: string;
    round: number;
    grader1_total: runtime.Decimal | runtime.DecimalJsLike | number | string;
    grader2_total: runtime.Decimal | runtime.DecimalJsLike | number | string;
    score_gap: runtime.Decimal | runtime.DecimalJsLike | number | string;
    average_score?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    status: $Enums.GradingReviewStatus;
    evaluated_at?: Date | string;
};
export type GradingReviewsUncheckedCreateWithoutAttempt_id_relationInput = {
    id?: string;
    round: number;
    grader1_total: runtime.Decimal | runtime.DecimalJsLike | number | string;
    grader2_total: runtime.Decimal | runtime.DecimalJsLike | number | string;
    score_gap: runtime.Decimal | runtime.DecimalJsLike | number | string;
    average_score?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    status: $Enums.GradingReviewStatus;
    evaluated_at?: Date | string;
};
export type GradingReviewsCreateOrConnectWithoutAttempt_id_relationInput = {
    where: Prisma.GradingReviewsWhereUniqueInput;
    create: Prisma.XOR<Prisma.GradingReviewsCreateWithoutAttempt_id_relationInput, Prisma.GradingReviewsUncheckedCreateWithoutAttempt_id_relationInput>;
};
export type GradingReviewsCreateManyAttempt_id_relationInputEnvelope = {
    data: Prisma.GradingReviewsCreateManyAttempt_id_relationInput | Prisma.GradingReviewsCreateManyAttempt_id_relationInput[];
    skipDuplicates?: boolean;
};
export type GradingReviewsUpsertWithWhereUniqueWithoutAttempt_id_relationInput = {
    where: Prisma.GradingReviewsWhereUniqueInput;
    update: Prisma.XOR<Prisma.GradingReviewsUpdateWithoutAttempt_id_relationInput, Prisma.GradingReviewsUncheckedUpdateWithoutAttempt_id_relationInput>;
    create: Prisma.XOR<Prisma.GradingReviewsCreateWithoutAttempt_id_relationInput, Prisma.GradingReviewsUncheckedCreateWithoutAttempt_id_relationInput>;
};
export type GradingReviewsUpdateWithWhereUniqueWithoutAttempt_id_relationInput = {
    where: Prisma.GradingReviewsWhereUniqueInput;
    data: Prisma.XOR<Prisma.GradingReviewsUpdateWithoutAttempt_id_relationInput, Prisma.GradingReviewsUncheckedUpdateWithoutAttempt_id_relationInput>;
};
export type GradingReviewsUpdateManyWithWhereWithoutAttempt_id_relationInput = {
    where: Prisma.GradingReviewsScalarWhereInput;
    data: Prisma.XOR<Prisma.GradingReviewsUpdateManyMutationInput, Prisma.GradingReviewsUncheckedUpdateManyWithoutAttempt_id_relationInput>;
};
export type GradingReviewsScalarWhereInput = {
    AND?: Prisma.GradingReviewsScalarWhereInput | Prisma.GradingReviewsScalarWhereInput[];
    OR?: Prisma.GradingReviewsScalarWhereInput[];
    NOT?: Prisma.GradingReviewsScalarWhereInput | Prisma.GradingReviewsScalarWhereInput[];
    id?: Prisma.UuidFilter<"GradingReviews"> | string;
    attempt_id?: Prisma.UuidFilter<"GradingReviews"> | string;
    round?: Prisma.IntFilter<"GradingReviews"> | number;
    grader1_total?: Prisma.DecimalFilter<"GradingReviews"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    grader2_total?: Prisma.DecimalFilter<"GradingReviews"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    score_gap?: Prisma.DecimalFilter<"GradingReviews"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    average_score?: Prisma.DecimalNullableFilter<"GradingReviews"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    status?: Prisma.EnumGradingReviewStatusFilter<"GradingReviews"> | $Enums.GradingReviewStatus;
    evaluated_at?: Prisma.DateTimeFilter<"GradingReviews"> | Date | string;
};
export type GradingReviewsCreateManyAttempt_id_relationInput = {
    id?: string;
    round: number;
    grader1_total: runtime.Decimal | runtime.DecimalJsLike | number | string;
    grader2_total: runtime.Decimal | runtime.DecimalJsLike | number | string;
    score_gap: runtime.Decimal | runtime.DecimalJsLike | number | string;
    average_score?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    status: $Enums.GradingReviewStatus;
    evaluated_at?: Date | string;
};
export type GradingReviewsUpdateWithoutAttempt_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    round?: Prisma.IntFieldUpdateOperationsInput | number;
    grader1_total?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    grader2_total?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    score_gap?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    average_score?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    status?: Prisma.EnumGradingReviewStatusFieldUpdateOperationsInput | $Enums.GradingReviewStatus;
    evaluated_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type GradingReviewsUncheckedUpdateWithoutAttempt_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    round?: Prisma.IntFieldUpdateOperationsInput | number;
    grader1_total?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    grader2_total?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    score_gap?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    average_score?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    status?: Prisma.EnumGradingReviewStatusFieldUpdateOperationsInput | $Enums.GradingReviewStatus;
    evaluated_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type GradingReviewsUncheckedUpdateManyWithoutAttempt_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    round?: Prisma.IntFieldUpdateOperationsInput | number;
    grader1_total?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    grader2_total?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    score_gap?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    average_score?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    status?: Prisma.EnumGradingReviewStatusFieldUpdateOperationsInput | $Enums.GradingReviewStatus;
    evaluated_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type GradingReviewsSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    attempt_id?: boolean;
    round?: boolean;
    grader1_total?: boolean;
    grader2_total?: boolean;
    score_gap?: boolean;
    average_score?: boolean;
    status?: boolean;
    evaluated_at?: boolean;
    attempt_id_relation?: boolean | Prisma.ExamAttemptsDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["gradingReviews"]>;
export type GradingReviewsSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    attempt_id?: boolean;
    round?: boolean;
    grader1_total?: boolean;
    grader2_total?: boolean;
    score_gap?: boolean;
    average_score?: boolean;
    status?: boolean;
    evaluated_at?: boolean;
    attempt_id_relation?: boolean | Prisma.ExamAttemptsDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["gradingReviews"]>;
export type GradingReviewsSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    attempt_id?: boolean;
    round?: boolean;
    grader1_total?: boolean;
    grader2_total?: boolean;
    score_gap?: boolean;
    average_score?: boolean;
    status?: boolean;
    evaluated_at?: boolean;
    attempt_id_relation?: boolean | Prisma.ExamAttemptsDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["gradingReviews"]>;
export type GradingReviewsSelectScalar = {
    id?: boolean;
    attempt_id?: boolean;
    round?: boolean;
    grader1_total?: boolean;
    grader2_total?: boolean;
    score_gap?: boolean;
    average_score?: boolean;
    status?: boolean;
    evaluated_at?: boolean;
};
export type GradingReviewsOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "attempt_id" | "round" | "grader1_total" | "grader2_total" | "score_gap" | "average_score" | "status" | "evaluated_at", ExtArgs["result"]["gradingReviews"]>;
export type GradingReviewsInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    attempt_id_relation?: boolean | Prisma.ExamAttemptsDefaultArgs<ExtArgs>;
};
export type GradingReviewsIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    attempt_id_relation?: boolean | Prisma.ExamAttemptsDefaultArgs<ExtArgs>;
};
export type GradingReviewsIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    attempt_id_relation?: boolean | Prisma.ExamAttemptsDefaultArgs<ExtArgs>;
};
export type $GradingReviewsPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "GradingReviews";
    objects: {
        attempt_id_relation: Prisma.$ExamAttemptsPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        attempt_id: string;
        round: number;
        grader1_total: runtime.Decimal;
        grader2_total: runtime.Decimal;
        score_gap: runtime.Decimal;
        average_score: runtime.Decimal | null;
        status: $Enums.GradingReviewStatus;
        evaluated_at: Date;
    }, ExtArgs["result"]["gradingReviews"]>;
    composites: {};
};
export type GradingReviewsGetPayload<S extends boolean | null | undefined | GradingReviewsDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$GradingReviewsPayload, S>;
export type GradingReviewsCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<GradingReviewsFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: GradingReviewsCountAggregateInputType | true;
};
export interface GradingReviewsDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['GradingReviews'];
        meta: {
            name: 'GradingReviews';
        };
    };
    findUnique<T extends GradingReviewsFindUniqueArgs>(args: Prisma.SelectSubset<T, GradingReviewsFindUniqueArgs<ExtArgs>>): Prisma.Prisma__GradingReviewsClient<runtime.Types.Result.GetResult<Prisma.$GradingReviewsPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends GradingReviewsFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, GradingReviewsFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__GradingReviewsClient<runtime.Types.Result.GetResult<Prisma.$GradingReviewsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends GradingReviewsFindFirstArgs>(args?: Prisma.SelectSubset<T, GradingReviewsFindFirstArgs<ExtArgs>>): Prisma.Prisma__GradingReviewsClient<runtime.Types.Result.GetResult<Prisma.$GradingReviewsPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends GradingReviewsFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, GradingReviewsFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__GradingReviewsClient<runtime.Types.Result.GetResult<Prisma.$GradingReviewsPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends GradingReviewsFindManyArgs>(args?: Prisma.SelectSubset<T, GradingReviewsFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$GradingReviewsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends GradingReviewsCreateArgs>(args: Prisma.SelectSubset<T, GradingReviewsCreateArgs<ExtArgs>>): Prisma.Prisma__GradingReviewsClient<runtime.Types.Result.GetResult<Prisma.$GradingReviewsPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends GradingReviewsCreateManyArgs>(args?: Prisma.SelectSubset<T, GradingReviewsCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends GradingReviewsCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, GradingReviewsCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$GradingReviewsPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends GradingReviewsDeleteArgs>(args: Prisma.SelectSubset<T, GradingReviewsDeleteArgs<ExtArgs>>): Prisma.Prisma__GradingReviewsClient<runtime.Types.Result.GetResult<Prisma.$GradingReviewsPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends GradingReviewsUpdateArgs>(args: Prisma.SelectSubset<T, GradingReviewsUpdateArgs<ExtArgs>>): Prisma.Prisma__GradingReviewsClient<runtime.Types.Result.GetResult<Prisma.$GradingReviewsPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends GradingReviewsDeleteManyArgs>(args?: Prisma.SelectSubset<T, GradingReviewsDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends GradingReviewsUpdateManyArgs>(args: Prisma.SelectSubset<T, GradingReviewsUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends GradingReviewsUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, GradingReviewsUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$GradingReviewsPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends GradingReviewsUpsertArgs>(args: Prisma.SelectSubset<T, GradingReviewsUpsertArgs<ExtArgs>>): Prisma.Prisma__GradingReviewsClient<runtime.Types.Result.GetResult<Prisma.$GradingReviewsPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends GradingReviewsCountArgs>(args?: Prisma.Subset<T, GradingReviewsCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], GradingReviewsCountAggregateOutputType> : number>;
    aggregate<T extends GradingReviewsAggregateArgs>(args: Prisma.Subset<T, GradingReviewsAggregateArgs>): Prisma.PrismaPromise<GetGradingReviewsAggregateType<T>>;
    groupBy<T extends GradingReviewsGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: GradingReviewsGroupByArgs['orderBy'];
    } : {
        orderBy?: GradingReviewsGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, GradingReviewsGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetGradingReviewsGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: GradingReviewsFieldRefs;
}
export interface Prisma__GradingReviewsClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    attempt_id_relation<T extends Prisma.ExamAttemptsDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.ExamAttemptsDefaultArgs<ExtArgs>>): Prisma.Prisma__ExamAttemptsClient<runtime.Types.Result.GetResult<Prisma.$ExamAttemptsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface GradingReviewsFieldRefs {
    readonly id: Prisma.FieldRef<"GradingReviews", 'String'>;
    readonly attempt_id: Prisma.FieldRef<"GradingReviews", 'String'>;
    readonly round: Prisma.FieldRef<"GradingReviews", 'Int'>;
    readonly grader1_total: Prisma.FieldRef<"GradingReviews", 'Decimal'>;
    readonly grader2_total: Prisma.FieldRef<"GradingReviews", 'Decimal'>;
    readonly score_gap: Prisma.FieldRef<"GradingReviews", 'Decimal'>;
    readonly average_score: Prisma.FieldRef<"GradingReviews", 'Decimal'>;
    readonly status: Prisma.FieldRef<"GradingReviews", 'GradingReviewStatus'>;
    readonly evaluated_at: Prisma.FieldRef<"GradingReviews", 'DateTime'>;
}
export type GradingReviewsFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GradingReviewsSelect<ExtArgs> | null;
    omit?: Prisma.GradingReviewsOmit<ExtArgs> | null;
    include?: Prisma.GradingReviewsInclude<ExtArgs> | null;
    where: Prisma.GradingReviewsWhereUniqueInput;
};
export type GradingReviewsFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GradingReviewsSelect<ExtArgs> | null;
    omit?: Prisma.GradingReviewsOmit<ExtArgs> | null;
    include?: Prisma.GradingReviewsInclude<ExtArgs> | null;
    where: Prisma.GradingReviewsWhereUniqueInput;
};
export type GradingReviewsFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type GradingReviewsFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type GradingReviewsFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type GradingReviewsCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GradingReviewsSelect<ExtArgs> | null;
    omit?: Prisma.GradingReviewsOmit<ExtArgs> | null;
    include?: Prisma.GradingReviewsInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.GradingReviewsCreateInput, Prisma.GradingReviewsUncheckedCreateInput>;
};
export type GradingReviewsCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.GradingReviewsCreateManyInput | Prisma.GradingReviewsCreateManyInput[];
    skipDuplicates?: boolean;
};
export type GradingReviewsCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GradingReviewsSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.GradingReviewsOmit<ExtArgs> | null;
    data: Prisma.GradingReviewsCreateManyInput | Prisma.GradingReviewsCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.GradingReviewsIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type GradingReviewsUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GradingReviewsSelect<ExtArgs> | null;
    omit?: Prisma.GradingReviewsOmit<ExtArgs> | null;
    include?: Prisma.GradingReviewsInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.GradingReviewsUpdateInput, Prisma.GradingReviewsUncheckedUpdateInput>;
    where: Prisma.GradingReviewsWhereUniqueInput;
};
export type GradingReviewsUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.GradingReviewsUpdateManyMutationInput, Prisma.GradingReviewsUncheckedUpdateManyInput>;
    where?: Prisma.GradingReviewsWhereInput;
    limit?: number;
};
export type GradingReviewsUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GradingReviewsSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.GradingReviewsOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.GradingReviewsUpdateManyMutationInput, Prisma.GradingReviewsUncheckedUpdateManyInput>;
    where?: Prisma.GradingReviewsWhereInput;
    limit?: number;
    include?: Prisma.GradingReviewsIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type GradingReviewsUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GradingReviewsSelect<ExtArgs> | null;
    omit?: Prisma.GradingReviewsOmit<ExtArgs> | null;
    include?: Prisma.GradingReviewsInclude<ExtArgs> | null;
    where: Prisma.GradingReviewsWhereUniqueInput;
    create: Prisma.XOR<Prisma.GradingReviewsCreateInput, Prisma.GradingReviewsUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.GradingReviewsUpdateInput, Prisma.GradingReviewsUncheckedUpdateInput>;
};
export type GradingReviewsDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GradingReviewsSelect<ExtArgs> | null;
    omit?: Prisma.GradingReviewsOmit<ExtArgs> | null;
    include?: Prisma.GradingReviewsInclude<ExtArgs> | null;
    where: Prisma.GradingReviewsWhereUniqueInput;
};
export type GradingReviewsDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.GradingReviewsWhereInput;
    limit?: number;
};
export type GradingReviewsDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GradingReviewsSelect<ExtArgs> | null;
    omit?: Prisma.GradingReviewsOmit<ExtArgs> | null;
    include?: Prisma.GradingReviewsInclude<ExtArgs> | null;
};
