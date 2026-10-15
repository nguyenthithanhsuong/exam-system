import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type ExamResultsModel = runtime.Types.Result.DefaultSelection<Prisma.$ExamResultsPayload>;
export type AggregateExamResults = {
    _count: ExamResultsCountAggregateOutputType | null;
    _avg: ExamResultsAvgAggregateOutputType | null;
    _sum: ExamResultsSumAggregateOutputType | null;
    _min: ExamResultsMinAggregateOutputType | null;
    _max: ExamResultsMaxAggregateOutputType | null;
};
export type ExamResultsAvgAggregateOutputType = {
    mcq_score: runtime.Decimal | null;
    essay_score: runtime.Decimal | null;
    final_score: runtime.Decimal | null;
};
export type ExamResultsSumAggregateOutputType = {
    mcq_score: runtime.Decimal | null;
    essay_score: runtime.Decimal | null;
    final_score: runtime.Decimal | null;
};
export type ExamResultsMinAggregateOutputType = {
    id: string | null;
    attempt_id: string | null;
    mcq_score: runtime.Decimal | null;
    essay_score: runtime.Decimal | null;
    final_score: runtime.Decimal | null;
    passed: boolean | null;
    status: string | null;
    finalized_by: string | null;
    finalized_at: Date | null;
    published_at: Date | null;
};
export type ExamResultsMaxAggregateOutputType = {
    id: string | null;
    attempt_id: string | null;
    mcq_score: runtime.Decimal | null;
    essay_score: runtime.Decimal | null;
    final_score: runtime.Decimal | null;
    passed: boolean | null;
    status: string | null;
    finalized_by: string | null;
    finalized_at: Date | null;
    published_at: Date | null;
};
export type ExamResultsCountAggregateOutputType = {
    id: number;
    attempt_id: number;
    mcq_score: number;
    essay_score: number;
    final_score: number;
    passed: number;
    status: number;
    finalized_by: number;
    finalized_at: number;
    published_at: number;
    _all: number;
};
export type ExamResultsAvgAggregateInputType = {
    mcq_score?: true;
    essay_score?: true;
    final_score?: true;
};
export type ExamResultsSumAggregateInputType = {
    mcq_score?: true;
    essay_score?: true;
    final_score?: true;
};
export type ExamResultsMinAggregateInputType = {
    id?: true;
    attempt_id?: true;
    mcq_score?: true;
    essay_score?: true;
    final_score?: true;
    passed?: true;
    status?: true;
    finalized_by?: true;
    finalized_at?: true;
    published_at?: true;
};
export type ExamResultsMaxAggregateInputType = {
    id?: true;
    attempt_id?: true;
    mcq_score?: true;
    essay_score?: true;
    final_score?: true;
    passed?: true;
    status?: true;
    finalized_by?: true;
    finalized_at?: true;
    published_at?: true;
};
export type ExamResultsCountAggregateInputType = {
    id?: true;
    attempt_id?: true;
    mcq_score?: true;
    essay_score?: true;
    final_score?: true;
    passed?: true;
    status?: true;
    finalized_by?: true;
    finalized_at?: true;
    published_at?: true;
    _all?: true;
};
export type ExamResultsAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ExamResultsWhereInput;
    orderBy?: Prisma.ExamResultsOrderByWithRelationInput | Prisma.ExamResultsOrderByWithRelationInput[];
    cursor?: Prisma.ExamResultsWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | ExamResultsCountAggregateInputType;
    _avg?: ExamResultsAvgAggregateInputType;
    _sum?: ExamResultsSumAggregateInputType;
    _min?: ExamResultsMinAggregateInputType;
    _max?: ExamResultsMaxAggregateInputType;
};
export type GetExamResultsAggregateType<T extends ExamResultsAggregateArgs> = {
    [P in keyof T & keyof AggregateExamResults]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateExamResults[P]> : Prisma.GetScalarType<T[P], AggregateExamResults[P]>;
};
export type ExamResultsGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ExamResultsWhereInput;
    orderBy?: Prisma.ExamResultsOrderByWithAggregationInput | Prisma.ExamResultsOrderByWithAggregationInput[];
    by: Prisma.ExamResultsScalarFieldEnum[] | Prisma.ExamResultsScalarFieldEnum;
    having?: Prisma.ExamResultsScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: ExamResultsCountAggregateInputType | true;
    _avg?: ExamResultsAvgAggregateInputType;
    _sum?: ExamResultsSumAggregateInputType;
    _min?: ExamResultsMinAggregateInputType;
    _max?: ExamResultsMaxAggregateInputType;
};
export type ExamResultsGroupByOutputType = {
    id: string;
    attempt_id: string;
    mcq_score: runtime.Decimal | null;
    essay_score: runtime.Decimal | null;
    final_score: runtime.Decimal | null;
    passed: boolean | null;
    status: string;
    finalized_by: string | null;
    finalized_at: Date | null;
    published_at: Date | null;
    _count: ExamResultsCountAggregateOutputType | null;
    _avg: ExamResultsAvgAggregateOutputType | null;
    _sum: ExamResultsSumAggregateOutputType | null;
    _min: ExamResultsMinAggregateOutputType | null;
    _max: ExamResultsMaxAggregateOutputType | null;
};
export type GetExamResultsGroupByPayload<T extends ExamResultsGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<ExamResultsGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof ExamResultsGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], ExamResultsGroupByOutputType[P]> : Prisma.GetScalarType<T[P], ExamResultsGroupByOutputType[P]>;
}>>;
export type ExamResultsWhereInput = {
    AND?: Prisma.ExamResultsWhereInput | Prisma.ExamResultsWhereInput[];
    OR?: Prisma.ExamResultsWhereInput[];
    NOT?: Prisma.ExamResultsWhereInput | Prisma.ExamResultsWhereInput[];
    id?: Prisma.UuidFilter<"ExamResults"> | string;
    attempt_id?: Prisma.UuidFilter<"ExamResults"> | string;
    mcq_score?: Prisma.DecimalNullableFilter<"ExamResults"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    essay_score?: Prisma.DecimalNullableFilter<"ExamResults"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    final_score?: Prisma.DecimalNullableFilter<"ExamResults"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    passed?: Prisma.BoolNullableFilter<"ExamResults"> | boolean | null;
    status?: Prisma.StringFilter<"ExamResults"> | string;
    finalized_by?: Prisma.UuidNullableFilter<"ExamResults"> | string | null;
    finalized_at?: Prisma.DateTimeNullableFilter<"ExamResults"> | Date | string | null;
    published_at?: Prisma.DateTimeNullableFilter<"ExamResults"> | Date | string | null;
    attempt_id_relation?: Prisma.XOR<Prisma.ExamAttemptsScalarRelationFilter, Prisma.ExamAttemptsWhereInput>;
    finalized_by_relation?: Prisma.XOR<Prisma.UsersNullableScalarRelationFilter, Prisma.UsersWhereInput> | null;
    result_versions_result_id_rel?: Prisma.ResultVersionsListRelationFilter;
};
export type ExamResultsOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    attempt_id?: Prisma.SortOrder;
    mcq_score?: Prisma.SortOrderInput | Prisma.SortOrder;
    essay_score?: Prisma.SortOrderInput | Prisma.SortOrder;
    final_score?: Prisma.SortOrderInput | Prisma.SortOrder;
    passed?: Prisma.SortOrderInput | Prisma.SortOrder;
    status?: Prisma.SortOrder;
    finalized_by?: Prisma.SortOrderInput | Prisma.SortOrder;
    finalized_at?: Prisma.SortOrderInput | Prisma.SortOrder;
    published_at?: Prisma.SortOrderInput | Prisma.SortOrder;
    attempt_id_relation?: Prisma.ExamAttemptsOrderByWithRelationInput;
    finalized_by_relation?: Prisma.UsersOrderByWithRelationInput;
    result_versions_result_id_rel?: Prisma.ResultVersionsOrderByRelationAggregateInput;
};
export type ExamResultsWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    attempt_id?: string;
    AND?: Prisma.ExamResultsWhereInput | Prisma.ExamResultsWhereInput[];
    OR?: Prisma.ExamResultsWhereInput[];
    NOT?: Prisma.ExamResultsWhereInput | Prisma.ExamResultsWhereInput[];
    mcq_score?: Prisma.DecimalNullableFilter<"ExamResults"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    essay_score?: Prisma.DecimalNullableFilter<"ExamResults"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    final_score?: Prisma.DecimalNullableFilter<"ExamResults"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    passed?: Prisma.BoolNullableFilter<"ExamResults"> | boolean | null;
    status?: Prisma.StringFilter<"ExamResults"> | string;
    finalized_by?: Prisma.UuidNullableFilter<"ExamResults"> | string | null;
    finalized_at?: Prisma.DateTimeNullableFilter<"ExamResults"> | Date | string | null;
    published_at?: Prisma.DateTimeNullableFilter<"ExamResults"> | Date | string | null;
    attempt_id_relation?: Prisma.XOR<Prisma.ExamAttemptsScalarRelationFilter, Prisma.ExamAttemptsWhereInput>;
    finalized_by_relation?: Prisma.XOR<Prisma.UsersNullableScalarRelationFilter, Prisma.UsersWhereInput> | null;
    result_versions_result_id_rel?: Prisma.ResultVersionsListRelationFilter;
}, "id" | "attempt_id">;
export type ExamResultsOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    attempt_id?: Prisma.SortOrder;
    mcq_score?: Prisma.SortOrderInput | Prisma.SortOrder;
    essay_score?: Prisma.SortOrderInput | Prisma.SortOrder;
    final_score?: Prisma.SortOrderInput | Prisma.SortOrder;
    passed?: Prisma.SortOrderInput | Prisma.SortOrder;
    status?: Prisma.SortOrder;
    finalized_by?: Prisma.SortOrderInput | Prisma.SortOrder;
    finalized_at?: Prisma.SortOrderInput | Prisma.SortOrder;
    published_at?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.ExamResultsCountOrderByAggregateInput;
    _avg?: Prisma.ExamResultsAvgOrderByAggregateInput;
    _max?: Prisma.ExamResultsMaxOrderByAggregateInput;
    _min?: Prisma.ExamResultsMinOrderByAggregateInput;
    _sum?: Prisma.ExamResultsSumOrderByAggregateInput;
};
export type ExamResultsScalarWhereWithAggregatesInput = {
    AND?: Prisma.ExamResultsScalarWhereWithAggregatesInput | Prisma.ExamResultsScalarWhereWithAggregatesInput[];
    OR?: Prisma.ExamResultsScalarWhereWithAggregatesInput[];
    NOT?: Prisma.ExamResultsScalarWhereWithAggregatesInput | Prisma.ExamResultsScalarWhereWithAggregatesInput[];
    id?: Prisma.UuidWithAggregatesFilter<"ExamResults"> | string;
    attempt_id?: Prisma.UuidWithAggregatesFilter<"ExamResults"> | string;
    mcq_score?: Prisma.DecimalNullableWithAggregatesFilter<"ExamResults"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    essay_score?: Prisma.DecimalNullableWithAggregatesFilter<"ExamResults"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    final_score?: Prisma.DecimalNullableWithAggregatesFilter<"ExamResults"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    passed?: Prisma.BoolNullableWithAggregatesFilter<"ExamResults"> | boolean | null;
    status?: Prisma.StringWithAggregatesFilter<"ExamResults"> | string;
    finalized_by?: Prisma.UuidNullableWithAggregatesFilter<"ExamResults"> | string | null;
    finalized_at?: Prisma.DateTimeNullableWithAggregatesFilter<"ExamResults"> | Date | string | null;
    published_at?: Prisma.DateTimeNullableWithAggregatesFilter<"ExamResults"> | Date | string | null;
};
export type ExamResultsCreateInput = {
    id?: string;
    mcq_score?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    essay_score?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    final_score?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    passed?: boolean | null;
    status: string;
    finalized_at?: Date | string | null;
    published_at?: Date | string | null;
    attempt_id_relation: Prisma.ExamAttemptsCreateNestedOneWithoutExam_results_attempt_id_relInput;
    finalized_by_relation?: Prisma.UsersCreateNestedOneWithoutExam_results_finalized_by_relInput;
    result_versions_result_id_rel?: Prisma.ResultVersionsCreateNestedManyWithoutResult_id_relationInput;
};
export type ExamResultsUncheckedCreateInput = {
    id?: string;
    attempt_id: string;
    mcq_score?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    essay_score?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    final_score?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    passed?: boolean | null;
    status: string;
    finalized_by?: string | null;
    finalized_at?: Date | string | null;
    published_at?: Date | string | null;
    result_versions_result_id_rel?: Prisma.ResultVersionsUncheckedCreateNestedManyWithoutResult_id_relationInput;
};
export type ExamResultsUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    mcq_score?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    essay_score?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    final_score?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    passed?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    finalized_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    published_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    attempt_id_relation?: Prisma.ExamAttemptsUpdateOneRequiredWithoutExam_results_attempt_id_relNestedInput;
    finalized_by_relation?: Prisma.UsersUpdateOneWithoutExam_results_finalized_by_relNestedInput;
    result_versions_result_id_rel?: Prisma.ResultVersionsUpdateManyWithoutResult_id_relationNestedInput;
};
export type ExamResultsUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    attempt_id?: Prisma.StringFieldUpdateOperationsInput | string;
    mcq_score?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    essay_score?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    final_score?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    passed?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    finalized_by?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    finalized_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    published_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    result_versions_result_id_rel?: Prisma.ResultVersionsUncheckedUpdateManyWithoutResult_id_relationNestedInput;
};
export type ExamResultsCreateManyInput = {
    id?: string;
    attempt_id: string;
    mcq_score?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    essay_score?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    final_score?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    passed?: boolean | null;
    status: string;
    finalized_by?: string | null;
    finalized_at?: Date | string | null;
    published_at?: Date | string | null;
};
export type ExamResultsUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    mcq_score?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    essay_score?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    final_score?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    passed?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    finalized_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    published_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type ExamResultsUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    attempt_id?: Prisma.StringFieldUpdateOperationsInput | string;
    mcq_score?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    essay_score?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    final_score?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    passed?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    finalized_by?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    finalized_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    published_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type ExamResultsListRelationFilter = {
    every?: Prisma.ExamResultsWhereInput;
    some?: Prisma.ExamResultsWhereInput;
    none?: Prisma.ExamResultsWhereInput;
};
export type ExamResultsOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type ExamResultsNullableScalarRelationFilter = {
    is?: Prisma.ExamResultsWhereInput | null;
    isNot?: Prisma.ExamResultsWhereInput | null;
};
export type ExamResultsCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    attempt_id?: Prisma.SortOrder;
    mcq_score?: Prisma.SortOrder;
    essay_score?: Prisma.SortOrder;
    final_score?: Prisma.SortOrder;
    passed?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    finalized_by?: Prisma.SortOrder;
    finalized_at?: Prisma.SortOrder;
    published_at?: Prisma.SortOrder;
};
export type ExamResultsAvgOrderByAggregateInput = {
    mcq_score?: Prisma.SortOrder;
    essay_score?: Prisma.SortOrder;
    final_score?: Prisma.SortOrder;
};
export type ExamResultsMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    attempt_id?: Prisma.SortOrder;
    mcq_score?: Prisma.SortOrder;
    essay_score?: Prisma.SortOrder;
    final_score?: Prisma.SortOrder;
    passed?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    finalized_by?: Prisma.SortOrder;
    finalized_at?: Prisma.SortOrder;
    published_at?: Prisma.SortOrder;
};
export type ExamResultsMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    attempt_id?: Prisma.SortOrder;
    mcq_score?: Prisma.SortOrder;
    essay_score?: Prisma.SortOrder;
    final_score?: Prisma.SortOrder;
    passed?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    finalized_by?: Prisma.SortOrder;
    finalized_at?: Prisma.SortOrder;
    published_at?: Prisma.SortOrder;
};
export type ExamResultsSumOrderByAggregateInput = {
    mcq_score?: Prisma.SortOrder;
    essay_score?: Prisma.SortOrder;
    final_score?: Prisma.SortOrder;
};
export type ExamResultsScalarRelationFilter = {
    is?: Prisma.ExamResultsWhereInput;
    isNot?: Prisma.ExamResultsWhereInput;
};
export type ExamResultsCreateNestedManyWithoutFinalized_by_relationInput = {
    create?: Prisma.XOR<Prisma.ExamResultsCreateWithoutFinalized_by_relationInput, Prisma.ExamResultsUncheckedCreateWithoutFinalized_by_relationInput> | Prisma.ExamResultsCreateWithoutFinalized_by_relationInput[] | Prisma.ExamResultsUncheckedCreateWithoutFinalized_by_relationInput[];
    connectOrCreate?: Prisma.ExamResultsCreateOrConnectWithoutFinalized_by_relationInput | Prisma.ExamResultsCreateOrConnectWithoutFinalized_by_relationInput[];
    createMany?: Prisma.ExamResultsCreateManyFinalized_by_relationInputEnvelope;
    connect?: Prisma.ExamResultsWhereUniqueInput | Prisma.ExamResultsWhereUniqueInput[];
};
export type ExamResultsUncheckedCreateNestedManyWithoutFinalized_by_relationInput = {
    create?: Prisma.XOR<Prisma.ExamResultsCreateWithoutFinalized_by_relationInput, Prisma.ExamResultsUncheckedCreateWithoutFinalized_by_relationInput> | Prisma.ExamResultsCreateWithoutFinalized_by_relationInput[] | Prisma.ExamResultsUncheckedCreateWithoutFinalized_by_relationInput[];
    connectOrCreate?: Prisma.ExamResultsCreateOrConnectWithoutFinalized_by_relationInput | Prisma.ExamResultsCreateOrConnectWithoutFinalized_by_relationInput[];
    createMany?: Prisma.ExamResultsCreateManyFinalized_by_relationInputEnvelope;
    connect?: Prisma.ExamResultsWhereUniqueInput | Prisma.ExamResultsWhereUniqueInput[];
};
export type ExamResultsUpdateManyWithoutFinalized_by_relationNestedInput = {
    create?: Prisma.XOR<Prisma.ExamResultsCreateWithoutFinalized_by_relationInput, Prisma.ExamResultsUncheckedCreateWithoutFinalized_by_relationInput> | Prisma.ExamResultsCreateWithoutFinalized_by_relationInput[] | Prisma.ExamResultsUncheckedCreateWithoutFinalized_by_relationInput[];
    connectOrCreate?: Prisma.ExamResultsCreateOrConnectWithoutFinalized_by_relationInput | Prisma.ExamResultsCreateOrConnectWithoutFinalized_by_relationInput[];
    upsert?: Prisma.ExamResultsUpsertWithWhereUniqueWithoutFinalized_by_relationInput | Prisma.ExamResultsUpsertWithWhereUniqueWithoutFinalized_by_relationInput[];
    createMany?: Prisma.ExamResultsCreateManyFinalized_by_relationInputEnvelope;
    set?: Prisma.ExamResultsWhereUniqueInput | Prisma.ExamResultsWhereUniqueInput[];
    disconnect?: Prisma.ExamResultsWhereUniqueInput | Prisma.ExamResultsWhereUniqueInput[];
    delete?: Prisma.ExamResultsWhereUniqueInput | Prisma.ExamResultsWhereUniqueInput[];
    connect?: Prisma.ExamResultsWhereUniqueInput | Prisma.ExamResultsWhereUniqueInput[];
    update?: Prisma.ExamResultsUpdateWithWhereUniqueWithoutFinalized_by_relationInput | Prisma.ExamResultsUpdateWithWhereUniqueWithoutFinalized_by_relationInput[];
    updateMany?: Prisma.ExamResultsUpdateManyWithWhereWithoutFinalized_by_relationInput | Prisma.ExamResultsUpdateManyWithWhereWithoutFinalized_by_relationInput[];
    deleteMany?: Prisma.ExamResultsScalarWhereInput | Prisma.ExamResultsScalarWhereInput[];
};
export type ExamResultsUncheckedUpdateManyWithoutFinalized_by_relationNestedInput = {
    create?: Prisma.XOR<Prisma.ExamResultsCreateWithoutFinalized_by_relationInput, Prisma.ExamResultsUncheckedCreateWithoutFinalized_by_relationInput> | Prisma.ExamResultsCreateWithoutFinalized_by_relationInput[] | Prisma.ExamResultsUncheckedCreateWithoutFinalized_by_relationInput[];
    connectOrCreate?: Prisma.ExamResultsCreateOrConnectWithoutFinalized_by_relationInput | Prisma.ExamResultsCreateOrConnectWithoutFinalized_by_relationInput[];
    upsert?: Prisma.ExamResultsUpsertWithWhereUniqueWithoutFinalized_by_relationInput | Prisma.ExamResultsUpsertWithWhereUniqueWithoutFinalized_by_relationInput[];
    createMany?: Prisma.ExamResultsCreateManyFinalized_by_relationInputEnvelope;
    set?: Prisma.ExamResultsWhereUniqueInput | Prisma.ExamResultsWhereUniqueInput[];
    disconnect?: Prisma.ExamResultsWhereUniqueInput | Prisma.ExamResultsWhereUniqueInput[];
    delete?: Prisma.ExamResultsWhereUniqueInput | Prisma.ExamResultsWhereUniqueInput[];
    connect?: Prisma.ExamResultsWhereUniqueInput | Prisma.ExamResultsWhereUniqueInput[];
    update?: Prisma.ExamResultsUpdateWithWhereUniqueWithoutFinalized_by_relationInput | Prisma.ExamResultsUpdateWithWhereUniqueWithoutFinalized_by_relationInput[];
    updateMany?: Prisma.ExamResultsUpdateManyWithWhereWithoutFinalized_by_relationInput | Prisma.ExamResultsUpdateManyWithWhereWithoutFinalized_by_relationInput[];
    deleteMany?: Prisma.ExamResultsScalarWhereInput | Prisma.ExamResultsScalarWhereInput[];
};
export type ExamResultsCreateNestedOneWithoutAttempt_id_relationInput = {
    create?: Prisma.XOR<Prisma.ExamResultsCreateWithoutAttempt_id_relationInput, Prisma.ExamResultsUncheckedCreateWithoutAttempt_id_relationInput>;
    connectOrCreate?: Prisma.ExamResultsCreateOrConnectWithoutAttempt_id_relationInput;
    connect?: Prisma.ExamResultsWhereUniqueInput;
};
export type ExamResultsUncheckedCreateNestedOneWithoutAttempt_id_relationInput = {
    create?: Prisma.XOR<Prisma.ExamResultsCreateWithoutAttempt_id_relationInput, Prisma.ExamResultsUncheckedCreateWithoutAttempt_id_relationInput>;
    connectOrCreate?: Prisma.ExamResultsCreateOrConnectWithoutAttempt_id_relationInput;
    connect?: Prisma.ExamResultsWhereUniqueInput;
};
export type ExamResultsUpdateOneWithoutAttempt_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.ExamResultsCreateWithoutAttempt_id_relationInput, Prisma.ExamResultsUncheckedCreateWithoutAttempt_id_relationInput>;
    connectOrCreate?: Prisma.ExamResultsCreateOrConnectWithoutAttempt_id_relationInput;
    upsert?: Prisma.ExamResultsUpsertWithoutAttempt_id_relationInput;
    disconnect?: Prisma.ExamResultsWhereInput | boolean;
    delete?: Prisma.ExamResultsWhereInput | boolean;
    connect?: Prisma.ExamResultsWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.ExamResultsUpdateToOneWithWhereWithoutAttempt_id_relationInput, Prisma.ExamResultsUpdateWithoutAttempt_id_relationInput>, Prisma.ExamResultsUncheckedUpdateWithoutAttempt_id_relationInput>;
};
export type ExamResultsUncheckedUpdateOneWithoutAttempt_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.ExamResultsCreateWithoutAttempt_id_relationInput, Prisma.ExamResultsUncheckedCreateWithoutAttempt_id_relationInput>;
    connectOrCreate?: Prisma.ExamResultsCreateOrConnectWithoutAttempt_id_relationInput;
    upsert?: Prisma.ExamResultsUpsertWithoutAttempt_id_relationInput;
    disconnect?: Prisma.ExamResultsWhereInput | boolean;
    delete?: Prisma.ExamResultsWhereInput | boolean;
    connect?: Prisma.ExamResultsWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.ExamResultsUpdateToOneWithWhereWithoutAttempt_id_relationInput, Prisma.ExamResultsUpdateWithoutAttempt_id_relationInput>, Prisma.ExamResultsUncheckedUpdateWithoutAttempt_id_relationInput>;
};
export type NullableBoolFieldUpdateOperationsInput = {
    set?: boolean | null;
};
export type ExamResultsCreateNestedOneWithoutResult_versions_result_id_relInput = {
    create?: Prisma.XOR<Prisma.ExamResultsCreateWithoutResult_versions_result_id_relInput, Prisma.ExamResultsUncheckedCreateWithoutResult_versions_result_id_relInput>;
    connectOrCreate?: Prisma.ExamResultsCreateOrConnectWithoutResult_versions_result_id_relInput;
    connect?: Prisma.ExamResultsWhereUniqueInput;
};
export type ExamResultsUpdateOneRequiredWithoutResult_versions_result_id_relNestedInput = {
    create?: Prisma.XOR<Prisma.ExamResultsCreateWithoutResult_versions_result_id_relInput, Prisma.ExamResultsUncheckedCreateWithoutResult_versions_result_id_relInput>;
    connectOrCreate?: Prisma.ExamResultsCreateOrConnectWithoutResult_versions_result_id_relInput;
    upsert?: Prisma.ExamResultsUpsertWithoutResult_versions_result_id_relInput;
    connect?: Prisma.ExamResultsWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.ExamResultsUpdateToOneWithWhereWithoutResult_versions_result_id_relInput, Prisma.ExamResultsUpdateWithoutResult_versions_result_id_relInput>, Prisma.ExamResultsUncheckedUpdateWithoutResult_versions_result_id_relInput>;
};
export type ExamResultsCreateWithoutFinalized_by_relationInput = {
    id?: string;
    mcq_score?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    essay_score?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    final_score?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    passed?: boolean | null;
    status: string;
    finalized_at?: Date | string | null;
    published_at?: Date | string | null;
    attempt_id_relation: Prisma.ExamAttemptsCreateNestedOneWithoutExam_results_attempt_id_relInput;
    result_versions_result_id_rel?: Prisma.ResultVersionsCreateNestedManyWithoutResult_id_relationInput;
};
export type ExamResultsUncheckedCreateWithoutFinalized_by_relationInput = {
    id?: string;
    attempt_id: string;
    mcq_score?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    essay_score?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    final_score?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    passed?: boolean | null;
    status: string;
    finalized_at?: Date | string | null;
    published_at?: Date | string | null;
    result_versions_result_id_rel?: Prisma.ResultVersionsUncheckedCreateNestedManyWithoutResult_id_relationInput;
};
export type ExamResultsCreateOrConnectWithoutFinalized_by_relationInput = {
    where: Prisma.ExamResultsWhereUniqueInput;
    create: Prisma.XOR<Prisma.ExamResultsCreateWithoutFinalized_by_relationInput, Prisma.ExamResultsUncheckedCreateWithoutFinalized_by_relationInput>;
};
export type ExamResultsCreateManyFinalized_by_relationInputEnvelope = {
    data: Prisma.ExamResultsCreateManyFinalized_by_relationInput | Prisma.ExamResultsCreateManyFinalized_by_relationInput[];
    skipDuplicates?: boolean;
};
export type ExamResultsUpsertWithWhereUniqueWithoutFinalized_by_relationInput = {
    where: Prisma.ExamResultsWhereUniqueInput;
    update: Prisma.XOR<Prisma.ExamResultsUpdateWithoutFinalized_by_relationInput, Prisma.ExamResultsUncheckedUpdateWithoutFinalized_by_relationInput>;
    create: Prisma.XOR<Prisma.ExamResultsCreateWithoutFinalized_by_relationInput, Prisma.ExamResultsUncheckedCreateWithoutFinalized_by_relationInput>;
};
export type ExamResultsUpdateWithWhereUniqueWithoutFinalized_by_relationInput = {
    where: Prisma.ExamResultsWhereUniqueInput;
    data: Prisma.XOR<Prisma.ExamResultsUpdateWithoutFinalized_by_relationInput, Prisma.ExamResultsUncheckedUpdateWithoutFinalized_by_relationInput>;
};
export type ExamResultsUpdateManyWithWhereWithoutFinalized_by_relationInput = {
    where: Prisma.ExamResultsScalarWhereInput;
    data: Prisma.XOR<Prisma.ExamResultsUpdateManyMutationInput, Prisma.ExamResultsUncheckedUpdateManyWithoutFinalized_by_relationInput>;
};
export type ExamResultsScalarWhereInput = {
    AND?: Prisma.ExamResultsScalarWhereInput | Prisma.ExamResultsScalarWhereInput[];
    OR?: Prisma.ExamResultsScalarWhereInput[];
    NOT?: Prisma.ExamResultsScalarWhereInput | Prisma.ExamResultsScalarWhereInput[];
    id?: Prisma.UuidFilter<"ExamResults"> | string;
    attempt_id?: Prisma.UuidFilter<"ExamResults"> | string;
    mcq_score?: Prisma.DecimalNullableFilter<"ExamResults"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    essay_score?: Prisma.DecimalNullableFilter<"ExamResults"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    final_score?: Prisma.DecimalNullableFilter<"ExamResults"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    passed?: Prisma.BoolNullableFilter<"ExamResults"> | boolean | null;
    status?: Prisma.StringFilter<"ExamResults"> | string;
    finalized_by?: Prisma.UuidNullableFilter<"ExamResults"> | string | null;
    finalized_at?: Prisma.DateTimeNullableFilter<"ExamResults"> | Date | string | null;
    published_at?: Prisma.DateTimeNullableFilter<"ExamResults"> | Date | string | null;
};
export type ExamResultsCreateWithoutAttempt_id_relationInput = {
    id?: string;
    mcq_score?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    essay_score?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    final_score?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    passed?: boolean | null;
    status: string;
    finalized_at?: Date | string | null;
    published_at?: Date | string | null;
    finalized_by_relation?: Prisma.UsersCreateNestedOneWithoutExam_results_finalized_by_relInput;
    result_versions_result_id_rel?: Prisma.ResultVersionsCreateNestedManyWithoutResult_id_relationInput;
};
export type ExamResultsUncheckedCreateWithoutAttempt_id_relationInput = {
    id?: string;
    mcq_score?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    essay_score?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    final_score?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    passed?: boolean | null;
    status: string;
    finalized_by?: string | null;
    finalized_at?: Date | string | null;
    published_at?: Date | string | null;
    result_versions_result_id_rel?: Prisma.ResultVersionsUncheckedCreateNestedManyWithoutResult_id_relationInput;
};
export type ExamResultsCreateOrConnectWithoutAttempt_id_relationInput = {
    where: Prisma.ExamResultsWhereUniqueInput;
    create: Prisma.XOR<Prisma.ExamResultsCreateWithoutAttempt_id_relationInput, Prisma.ExamResultsUncheckedCreateWithoutAttempt_id_relationInput>;
};
export type ExamResultsUpsertWithoutAttempt_id_relationInput = {
    update: Prisma.XOR<Prisma.ExamResultsUpdateWithoutAttempt_id_relationInput, Prisma.ExamResultsUncheckedUpdateWithoutAttempt_id_relationInput>;
    create: Prisma.XOR<Prisma.ExamResultsCreateWithoutAttempt_id_relationInput, Prisma.ExamResultsUncheckedCreateWithoutAttempt_id_relationInput>;
    where?: Prisma.ExamResultsWhereInput;
};
export type ExamResultsUpdateToOneWithWhereWithoutAttempt_id_relationInput = {
    where?: Prisma.ExamResultsWhereInput;
    data: Prisma.XOR<Prisma.ExamResultsUpdateWithoutAttempt_id_relationInput, Prisma.ExamResultsUncheckedUpdateWithoutAttempt_id_relationInput>;
};
export type ExamResultsUpdateWithoutAttempt_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    mcq_score?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    essay_score?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    final_score?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    passed?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    finalized_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    published_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    finalized_by_relation?: Prisma.UsersUpdateOneWithoutExam_results_finalized_by_relNestedInput;
    result_versions_result_id_rel?: Prisma.ResultVersionsUpdateManyWithoutResult_id_relationNestedInput;
};
export type ExamResultsUncheckedUpdateWithoutAttempt_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    mcq_score?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    essay_score?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    final_score?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    passed?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    finalized_by?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    finalized_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    published_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    result_versions_result_id_rel?: Prisma.ResultVersionsUncheckedUpdateManyWithoutResult_id_relationNestedInput;
};
export type ExamResultsCreateWithoutResult_versions_result_id_relInput = {
    id?: string;
    mcq_score?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    essay_score?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    final_score?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    passed?: boolean | null;
    status: string;
    finalized_at?: Date | string | null;
    published_at?: Date | string | null;
    attempt_id_relation: Prisma.ExamAttemptsCreateNestedOneWithoutExam_results_attempt_id_relInput;
    finalized_by_relation?: Prisma.UsersCreateNestedOneWithoutExam_results_finalized_by_relInput;
};
export type ExamResultsUncheckedCreateWithoutResult_versions_result_id_relInput = {
    id?: string;
    attempt_id: string;
    mcq_score?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    essay_score?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    final_score?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    passed?: boolean | null;
    status: string;
    finalized_by?: string | null;
    finalized_at?: Date | string | null;
    published_at?: Date | string | null;
};
export type ExamResultsCreateOrConnectWithoutResult_versions_result_id_relInput = {
    where: Prisma.ExamResultsWhereUniqueInput;
    create: Prisma.XOR<Prisma.ExamResultsCreateWithoutResult_versions_result_id_relInput, Prisma.ExamResultsUncheckedCreateWithoutResult_versions_result_id_relInput>;
};
export type ExamResultsUpsertWithoutResult_versions_result_id_relInput = {
    update: Prisma.XOR<Prisma.ExamResultsUpdateWithoutResult_versions_result_id_relInput, Prisma.ExamResultsUncheckedUpdateWithoutResult_versions_result_id_relInput>;
    create: Prisma.XOR<Prisma.ExamResultsCreateWithoutResult_versions_result_id_relInput, Prisma.ExamResultsUncheckedCreateWithoutResult_versions_result_id_relInput>;
    where?: Prisma.ExamResultsWhereInput;
};
export type ExamResultsUpdateToOneWithWhereWithoutResult_versions_result_id_relInput = {
    where?: Prisma.ExamResultsWhereInput;
    data: Prisma.XOR<Prisma.ExamResultsUpdateWithoutResult_versions_result_id_relInput, Prisma.ExamResultsUncheckedUpdateWithoutResult_versions_result_id_relInput>;
};
export type ExamResultsUpdateWithoutResult_versions_result_id_relInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    mcq_score?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    essay_score?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    final_score?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    passed?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    finalized_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    published_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    attempt_id_relation?: Prisma.ExamAttemptsUpdateOneRequiredWithoutExam_results_attempt_id_relNestedInput;
    finalized_by_relation?: Prisma.UsersUpdateOneWithoutExam_results_finalized_by_relNestedInput;
};
export type ExamResultsUncheckedUpdateWithoutResult_versions_result_id_relInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    attempt_id?: Prisma.StringFieldUpdateOperationsInput | string;
    mcq_score?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    essay_score?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    final_score?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    passed?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    finalized_by?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    finalized_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    published_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type ExamResultsCreateManyFinalized_by_relationInput = {
    id?: string;
    attempt_id: string;
    mcq_score?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    essay_score?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    final_score?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    passed?: boolean | null;
    status: string;
    finalized_at?: Date | string | null;
    published_at?: Date | string | null;
};
export type ExamResultsUpdateWithoutFinalized_by_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    mcq_score?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    essay_score?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    final_score?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    passed?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    finalized_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    published_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    attempt_id_relation?: Prisma.ExamAttemptsUpdateOneRequiredWithoutExam_results_attempt_id_relNestedInput;
    result_versions_result_id_rel?: Prisma.ResultVersionsUpdateManyWithoutResult_id_relationNestedInput;
};
export type ExamResultsUncheckedUpdateWithoutFinalized_by_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    attempt_id?: Prisma.StringFieldUpdateOperationsInput | string;
    mcq_score?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    essay_score?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    final_score?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    passed?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    finalized_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    published_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    result_versions_result_id_rel?: Prisma.ResultVersionsUncheckedUpdateManyWithoutResult_id_relationNestedInput;
};
export type ExamResultsUncheckedUpdateManyWithoutFinalized_by_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    attempt_id?: Prisma.StringFieldUpdateOperationsInput | string;
    mcq_score?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    essay_score?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    final_score?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    passed?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    finalized_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    published_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type ExamResultsCountOutputType = {
    result_versions_result_id_rel: number;
};
export type ExamResultsCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    result_versions_result_id_rel?: boolean | ExamResultsCountOutputTypeCountResult_versions_result_id_relArgs;
};
export type ExamResultsCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ExamResultsCountOutputTypeSelect<ExtArgs> | null;
};
export type ExamResultsCountOutputTypeCountResult_versions_result_id_relArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ResultVersionsWhereInput;
};
export type ExamResultsSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    attempt_id?: boolean;
    mcq_score?: boolean;
    essay_score?: boolean;
    final_score?: boolean;
    passed?: boolean;
    status?: boolean;
    finalized_by?: boolean;
    finalized_at?: boolean;
    published_at?: boolean;
    attempt_id_relation?: boolean | Prisma.ExamAttemptsDefaultArgs<ExtArgs>;
    finalized_by_relation?: boolean | Prisma.ExamResults$finalized_by_relationArgs<ExtArgs>;
    result_versions_result_id_rel?: boolean | Prisma.ExamResults$result_versions_result_id_relArgs<ExtArgs>;
    _count?: boolean | Prisma.ExamResultsCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["examResults"]>;
export type ExamResultsSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    attempt_id?: boolean;
    mcq_score?: boolean;
    essay_score?: boolean;
    final_score?: boolean;
    passed?: boolean;
    status?: boolean;
    finalized_by?: boolean;
    finalized_at?: boolean;
    published_at?: boolean;
    attempt_id_relation?: boolean | Prisma.ExamAttemptsDefaultArgs<ExtArgs>;
    finalized_by_relation?: boolean | Prisma.ExamResults$finalized_by_relationArgs<ExtArgs>;
}, ExtArgs["result"]["examResults"]>;
export type ExamResultsSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    attempt_id?: boolean;
    mcq_score?: boolean;
    essay_score?: boolean;
    final_score?: boolean;
    passed?: boolean;
    status?: boolean;
    finalized_by?: boolean;
    finalized_at?: boolean;
    published_at?: boolean;
    attempt_id_relation?: boolean | Prisma.ExamAttemptsDefaultArgs<ExtArgs>;
    finalized_by_relation?: boolean | Prisma.ExamResults$finalized_by_relationArgs<ExtArgs>;
}, ExtArgs["result"]["examResults"]>;
export type ExamResultsSelectScalar = {
    id?: boolean;
    attempt_id?: boolean;
    mcq_score?: boolean;
    essay_score?: boolean;
    final_score?: boolean;
    passed?: boolean;
    status?: boolean;
    finalized_by?: boolean;
    finalized_at?: boolean;
    published_at?: boolean;
};
export type ExamResultsOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "attempt_id" | "mcq_score" | "essay_score" | "final_score" | "passed" | "status" | "finalized_by" | "finalized_at" | "published_at", ExtArgs["result"]["examResults"]>;
export type ExamResultsInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    attempt_id_relation?: boolean | Prisma.ExamAttemptsDefaultArgs<ExtArgs>;
    finalized_by_relation?: boolean | Prisma.ExamResults$finalized_by_relationArgs<ExtArgs>;
    result_versions_result_id_rel?: boolean | Prisma.ExamResults$result_versions_result_id_relArgs<ExtArgs>;
    _count?: boolean | Prisma.ExamResultsCountOutputTypeDefaultArgs<ExtArgs>;
};
export type ExamResultsIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    attempt_id_relation?: boolean | Prisma.ExamAttemptsDefaultArgs<ExtArgs>;
    finalized_by_relation?: boolean | Prisma.ExamResults$finalized_by_relationArgs<ExtArgs>;
};
export type ExamResultsIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    attempt_id_relation?: boolean | Prisma.ExamAttemptsDefaultArgs<ExtArgs>;
    finalized_by_relation?: boolean | Prisma.ExamResults$finalized_by_relationArgs<ExtArgs>;
};
export type $ExamResultsPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "ExamResults";
    objects: {
        attempt_id_relation: Prisma.$ExamAttemptsPayload<ExtArgs>;
        finalized_by_relation: Prisma.$UsersPayload<ExtArgs> | null;
        result_versions_result_id_rel: Prisma.$ResultVersionsPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        attempt_id: string;
        mcq_score: runtime.Decimal | null;
        essay_score: runtime.Decimal | null;
        final_score: runtime.Decimal | null;
        passed: boolean | null;
        status: string;
        finalized_by: string | null;
        finalized_at: Date | null;
        published_at: Date | null;
    }, ExtArgs["result"]["examResults"]>;
    composites: {};
};
export type ExamResultsGetPayload<S extends boolean | null | undefined | ExamResultsDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$ExamResultsPayload, S>;
export type ExamResultsCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<ExamResultsFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: ExamResultsCountAggregateInputType | true;
};
export interface ExamResultsDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['ExamResults'];
        meta: {
            name: 'ExamResults';
        };
    };
    findUnique<T extends ExamResultsFindUniqueArgs>(args: Prisma.SelectSubset<T, ExamResultsFindUniqueArgs<ExtArgs>>): Prisma.Prisma__ExamResultsClient<runtime.Types.Result.GetResult<Prisma.$ExamResultsPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends ExamResultsFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, ExamResultsFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__ExamResultsClient<runtime.Types.Result.GetResult<Prisma.$ExamResultsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends ExamResultsFindFirstArgs>(args?: Prisma.SelectSubset<T, ExamResultsFindFirstArgs<ExtArgs>>): Prisma.Prisma__ExamResultsClient<runtime.Types.Result.GetResult<Prisma.$ExamResultsPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends ExamResultsFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, ExamResultsFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__ExamResultsClient<runtime.Types.Result.GetResult<Prisma.$ExamResultsPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends ExamResultsFindManyArgs>(args?: Prisma.SelectSubset<T, ExamResultsFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ExamResultsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends ExamResultsCreateArgs>(args: Prisma.SelectSubset<T, ExamResultsCreateArgs<ExtArgs>>): Prisma.Prisma__ExamResultsClient<runtime.Types.Result.GetResult<Prisma.$ExamResultsPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends ExamResultsCreateManyArgs>(args?: Prisma.SelectSubset<T, ExamResultsCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends ExamResultsCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, ExamResultsCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ExamResultsPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends ExamResultsDeleteArgs>(args: Prisma.SelectSubset<T, ExamResultsDeleteArgs<ExtArgs>>): Prisma.Prisma__ExamResultsClient<runtime.Types.Result.GetResult<Prisma.$ExamResultsPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends ExamResultsUpdateArgs>(args: Prisma.SelectSubset<T, ExamResultsUpdateArgs<ExtArgs>>): Prisma.Prisma__ExamResultsClient<runtime.Types.Result.GetResult<Prisma.$ExamResultsPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends ExamResultsDeleteManyArgs>(args?: Prisma.SelectSubset<T, ExamResultsDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends ExamResultsUpdateManyArgs>(args: Prisma.SelectSubset<T, ExamResultsUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends ExamResultsUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, ExamResultsUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ExamResultsPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends ExamResultsUpsertArgs>(args: Prisma.SelectSubset<T, ExamResultsUpsertArgs<ExtArgs>>): Prisma.Prisma__ExamResultsClient<runtime.Types.Result.GetResult<Prisma.$ExamResultsPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends ExamResultsCountArgs>(args?: Prisma.Subset<T, ExamResultsCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], ExamResultsCountAggregateOutputType> : number>;
    aggregate<T extends ExamResultsAggregateArgs>(args: Prisma.Subset<T, ExamResultsAggregateArgs>): Prisma.PrismaPromise<GetExamResultsAggregateType<T>>;
    groupBy<T extends ExamResultsGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: ExamResultsGroupByArgs['orderBy'];
    } : {
        orderBy?: ExamResultsGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, ExamResultsGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetExamResultsGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: ExamResultsFieldRefs;
}
export interface Prisma__ExamResultsClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    attempt_id_relation<T extends Prisma.ExamAttemptsDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.ExamAttemptsDefaultArgs<ExtArgs>>): Prisma.Prisma__ExamAttemptsClient<runtime.Types.Result.GetResult<Prisma.$ExamAttemptsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    finalized_by_relation<T extends Prisma.ExamResults$finalized_by_relationArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.ExamResults$finalized_by_relationArgs<ExtArgs>>): Prisma.Prisma__UsersClient<runtime.Types.Result.GetResult<Prisma.$UsersPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    result_versions_result_id_rel<T extends Prisma.ExamResults$result_versions_result_id_relArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.ExamResults$result_versions_result_id_relArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ResultVersionsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface ExamResultsFieldRefs {
    readonly id: Prisma.FieldRef<"ExamResults", 'String'>;
    readonly attempt_id: Prisma.FieldRef<"ExamResults", 'String'>;
    readonly mcq_score: Prisma.FieldRef<"ExamResults", 'Decimal'>;
    readonly essay_score: Prisma.FieldRef<"ExamResults", 'Decimal'>;
    readonly final_score: Prisma.FieldRef<"ExamResults", 'Decimal'>;
    readonly passed: Prisma.FieldRef<"ExamResults", 'Boolean'>;
    readonly status: Prisma.FieldRef<"ExamResults", 'String'>;
    readonly finalized_by: Prisma.FieldRef<"ExamResults", 'String'>;
    readonly finalized_at: Prisma.FieldRef<"ExamResults", 'DateTime'>;
    readonly published_at: Prisma.FieldRef<"ExamResults", 'DateTime'>;
}
export type ExamResultsFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ExamResultsSelect<ExtArgs> | null;
    omit?: Prisma.ExamResultsOmit<ExtArgs> | null;
    include?: Prisma.ExamResultsInclude<ExtArgs> | null;
    where: Prisma.ExamResultsWhereUniqueInput;
};
export type ExamResultsFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ExamResultsSelect<ExtArgs> | null;
    omit?: Prisma.ExamResultsOmit<ExtArgs> | null;
    include?: Prisma.ExamResultsInclude<ExtArgs> | null;
    where: Prisma.ExamResultsWhereUniqueInput;
};
export type ExamResultsFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ExamResultsSelect<ExtArgs> | null;
    omit?: Prisma.ExamResultsOmit<ExtArgs> | null;
    include?: Prisma.ExamResultsInclude<ExtArgs> | null;
    where?: Prisma.ExamResultsWhereInput;
    orderBy?: Prisma.ExamResultsOrderByWithRelationInput | Prisma.ExamResultsOrderByWithRelationInput[];
    cursor?: Prisma.ExamResultsWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ExamResultsScalarFieldEnum | Prisma.ExamResultsScalarFieldEnum[];
};
export type ExamResultsFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ExamResultsSelect<ExtArgs> | null;
    omit?: Prisma.ExamResultsOmit<ExtArgs> | null;
    include?: Prisma.ExamResultsInclude<ExtArgs> | null;
    where?: Prisma.ExamResultsWhereInput;
    orderBy?: Prisma.ExamResultsOrderByWithRelationInput | Prisma.ExamResultsOrderByWithRelationInput[];
    cursor?: Prisma.ExamResultsWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ExamResultsScalarFieldEnum | Prisma.ExamResultsScalarFieldEnum[];
};
export type ExamResultsFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ExamResultsSelect<ExtArgs> | null;
    omit?: Prisma.ExamResultsOmit<ExtArgs> | null;
    include?: Prisma.ExamResultsInclude<ExtArgs> | null;
    where?: Prisma.ExamResultsWhereInput;
    orderBy?: Prisma.ExamResultsOrderByWithRelationInput | Prisma.ExamResultsOrderByWithRelationInput[];
    cursor?: Prisma.ExamResultsWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ExamResultsScalarFieldEnum | Prisma.ExamResultsScalarFieldEnum[];
};
export type ExamResultsCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ExamResultsSelect<ExtArgs> | null;
    omit?: Prisma.ExamResultsOmit<ExtArgs> | null;
    include?: Prisma.ExamResultsInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ExamResultsCreateInput, Prisma.ExamResultsUncheckedCreateInput>;
};
export type ExamResultsCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.ExamResultsCreateManyInput | Prisma.ExamResultsCreateManyInput[];
    skipDuplicates?: boolean;
};
export type ExamResultsCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ExamResultsSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.ExamResultsOmit<ExtArgs> | null;
    data: Prisma.ExamResultsCreateManyInput | Prisma.ExamResultsCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.ExamResultsIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type ExamResultsUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ExamResultsSelect<ExtArgs> | null;
    omit?: Prisma.ExamResultsOmit<ExtArgs> | null;
    include?: Prisma.ExamResultsInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ExamResultsUpdateInput, Prisma.ExamResultsUncheckedUpdateInput>;
    where: Prisma.ExamResultsWhereUniqueInput;
};
export type ExamResultsUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.ExamResultsUpdateManyMutationInput, Prisma.ExamResultsUncheckedUpdateManyInput>;
    where?: Prisma.ExamResultsWhereInput;
    limit?: number;
};
export type ExamResultsUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ExamResultsSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.ExamResultsOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ExamResultsUpdateManyMutationInput, Prisma.ExamResultsUncheckedUpdateManyInput>;
    where?: Prisma.ExamResultsWhereInput;
    limit?: number;
    include?: Prisma.ExamResultsIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type ExamResultsUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ExamResultsSelect<ExtArgs> | null;
    omit?: Prisma.ExamResultsOmit<ExtArgs> | null;
    include?: Prisma.ExamResultsInclude<ExtArgs> | null;
    where: Prisma.ExamResultsWhereUniqueInput;
    create: Prisma.XOR<Prisma.ExamResultsCreateInput, Prisma.ExamResultsUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.ExamResultsUpdateInput, Prisma.ExamResultsUncheckedUpdateInput>;
};
export type ExamResultsDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ExamResultsSelect<ExtArgs> | null;
    omit?: Prisma.ExamResultsOmit<ExtArgs> | null;
    include?: Prisma.ExamResultsInclude<ExtArgs> | null;
    where: Prisma.ExamResultsWhereUniqueInput;
};
export type ExamResultsDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ExamResultsWhereInput;
    limit?: number;
};
export type ExamResults$finalized_by_relationArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UsersSelect<ExtArgs> | null;
    omit?: Prisma.UsersOmit<ExtArgs> | null;
    include?: Prisma.UsersInclude<ExtArgs> | null;
    where?: Prisma.UsersWhereInput;
};
export type ExamResults$result_versions_result_id_relArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ResultVersionsSelect<ExtArgs> | null;
    omit?: Prisma.ResultVersionsOmit<ExtArgs> | null;
    include?: Prisma.ResultVersionsInclude<ExtArgs> | null;
    where?: Prisma.ResultVersionsWhereInput;
    orderBy?: Prisma.ResultVersionsOrderByWithRelationInput | Prisma.ResultVersionsOrderByWithRelationInput[];
    cursor?: Prisma.ResultVersionsWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ResultVersionsScalarFieldEnum | Prisma.ResultVersionsScalarFieldEnum[];
};
export type ExamResultsDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ExamResultsSelect<ExtArgs> | null;
    omit?: Prisma.ExamResultsOmit<ExtArgs> | null;
    include?: Prisma.ExamResultsInclude<ExtArgs> | null;
};
