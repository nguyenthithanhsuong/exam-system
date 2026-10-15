import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums.js";
import type * as Prisma from "../internal/prismaNamespace.js";
export type ResultVersionsModel = runtime.Types.Result.DefaultSelection<Prisma.$ResultVersionsPayload>;
export type AggregateResultVersions = {
    _count: ResultVersionsCountAggregateOutputType | null;
    _avg: ResultVersionsAvgAggregateOutputType | null;
    _sum: ResultVersionsSumAggregateOutputType | null;
    _min: ResultVersionsMinAggregateOutputType | null;
    _max: ResultVersionsMaxAggregateOutputType | null;
};
export type ResultVersionsAvgAggregateOutputType = {
    version: number | null;
    mcq_score: runtime.Decimal | null;
    essay_score: runtime.Decimal | null;
    final_score: runtime.Decimal | null;
};
export type ResultVersionsSumAggregateOutputType = {
    version: number | null;
    mcq_score: runtime.Decimal | null;
    essay_score: runtime.Decimal | null;
    final_score: runtime.Decimal | null;
};
export type ResultVersionsMinAggregateOutputType = {
    id: string | null;
    result_id: string | null;
    version: number | null;
    reason: $Enums.ResultVersionReason | null;
    mcq_score: runtime.Decimal | null;
    essay_score: runtime.Decimal | null;
    final_score: runtime.Decimal | null;
    previous_version_id: string | null;
    created_by: string | null;
    reason_note: string | null;
    created_at: Date | null;
};
export type ResultVersionsMaxAggregateOutputType = {
    id: string | null;
    result_id: string | null;
    version: number | null;
    reason: $Enums.ResultVersionReason | null;
    mcq_score: runtime.Decimal | null;
    essay_score: runtime.Decimal | null;
    final_score: runtime.Decimal | null;
    previous_version_id: string | null;
    created_by: string | null;
    reason_note: string | null;
    created_at: Date | null;
};
export type ResultVersionsCountAggregateOutputType = {
    id: number;
    result_id: number;
    version: number;
    reason: number;
    mcq_score: number;
    essay_score: number;
    final_score: number;
    previous_version_id: number;
    created_by: number;
    reason_note: number;
    created_at: number;
    _all: number;
};
export type ResultVersionsAvgAggregateInputType = {
    version?: true;
    mcq_score?: true;
    essay_score?: true;
    final_score?: true;
};
export type ResultVersionsSumAggregateInputType = {
    version?: true;
    mcq_score?: true;
    essay_score?: true;
    final_score?: true;
};
export type ResultVersionsMinAggregateInputType = {
    id?: true;
    result_id?: true;
    version?: true;
    reason?: true;
    mcq_score?: true;
    essay_score?: true;
    final_score?: true;
    previous_version_id?: true;
    created_by?: true;
    reason_note?: true;
    created_at?: true;
};
export type ResultVersionsMaxAggregateInputType = {
    id?: true;
    result_id?: true;
    version?: true;
    reason?: true;
    mcq_score?: true;
    essay_score?: true;
    final_score?: true;
    previous_version_id?: true;
    created_by?: true;
    reason_note?: true;
    created_at?: true;
};
export type ResultVersionsCountAggregateInputType = {
    id?: true;
    result_id?: true;
    version?: true;
    reason?: true;
    mcq_score?: true;
    essay_score?: true;
    final_score?: true;
    previous_version_id?: true;
    created_by?: true;
    reason_note?: true;
    created_at?: true;
    _all?: true;
};
export type ResultVersionsAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ResultVersionsWhereInput;
    orderBy?: Prisma.ResultVersionsOrderByWithRelationInput | Prisma.ResultVersionsOrderByWithRelationInput[];
    cursor?: Prisma.ResultVersionsWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | ResultVersionsCountAggregateInputType;
    _avg?: ResultVersionsAvgAggregateInputType;
    _sum?: ResultVersionsSumAggregateInputType;
    _min?: ResultVersionsMinAggregateInputType;
    _max?: ResultVersionsMaxAggregateInputType;
};
export type GetResultVersionsAggregateType<T extends ResultVersionsAggregateArgs> = {
    [P in keyof T & keyof AggregateResultVersions]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateResultVersions[P]> : Prisma.GetScalarType<T[P], AggregateResultVersions[P]>;
};
export type ResultVersionsGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ResultVersionsWhereInput;
    orderBy?: Prisma.ResultVersionsOrderByWithAggregationInput | Prisma.ResultVersionsOrderByWithAggregationInput[];
    by: Prisma.ResultVersionsScalarFieldEnum[] | Prisma.ResultVersionsScalarFieldEnum;
    having?: Prisma.ResultVersionsScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: ResultVersionsCountAggregateInputType | true;
    _avg?: ResultVersionsAvgAggregateInputType;
    _sum?: ResultVersionsSumAggregateInputType;
    _min?: ResultVersionsMinAggregateInputType;
    _max?: ResultVersionsMaxAggregateInputType;
};
export type ResultVersionsGroupByOutputType = {
    id: string;
    result_id: string;
    version: number;
    reason: $Enums.ResultVersionReason;
    mcq_score: runtime.Decimal;
    essay_score: runtime.Decimal | null;
    final_score: runtime.Decimal;
    previous_version_id: string | null;
    created_by: string;
    reason_note: string | null;
    created_at: Date;
    _count: ResultVersionsCountAggregateOutputType | null;
    _avg: ResultVersionsAvgAggregateOutputType | null;
    _sum: ResultVersionsSumAggregateOutputType | null;
    _min: ResultVersionsMinAggregateOutputType | null;
    _max: ResultVersionsMaxAggregateOutputType | null;
};
export type GetResultVersionsGroupByPayload<T extends ResultVersionsGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<ResultVersionsGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof ResultVersionsGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], ResultVersionsGroupByOutputType[P]> : Prisma.GetScalarType<T[P], ResultVersionsGroupByOutputType[P]>;
}>>;
export type ResultVersionsWhereInput = {
    AND?: Prisma.ResultVersionsWhereInput | Prisma.ResultVersionsWhereInput[];
    OR?: Prisma.ResultVersionsWhereInput[];
    NOT?: Prisma.ResultVersionsWhereInput | Prisma.ResultVersionsWhereInput[];
    id?: Prisma.UuidFilter<"ResultVersions"> | string;
    result_id?: Prisma.UuidFilter<"ResultVersions"> | string;
    version?: Prisma.IntFilter<"ResultVersions"> | number;
    reason?: Prisma.EnumResultVersionReasonFilter<"ResultVersions"> | $Enums.ResultVersionReason;
    mcq_score?: Prisma.DecimalFilter<"ResultVersions"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    essay_score?: Prisma.DecimalNullableFilter<"ResultVersions"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    final_score?: Prisma.DecimalFilter<"ResultVersions"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    previous_version_id?: Prisma.UuidNullableFilter<"ResultVersions"> | string | null;
    created_by?: Prisma.UuidFilter<"ResultVersions"> | string;
    reason_note?: Prisma.StringNullableFilter<"ResultVersions"> | string | null;
    created_at?: Prisma.DateTimeFilter<"ResultVersions"> | Date | string;
    result_id_relation?: Prisma.XOR<Prisma.ExamResultsScalarRelationFilter, Prisma.ExamResultsWhereInput>;
    previous_version_id_relation?: Prisma.XOR<Prisma.ResultVersionsNullableScalarRelationFilter, Prisma.ResultVersionsWhereInput> | null;
    created_by_relation?: Prisma.XOR<Prisma.UsersScalarRelationFilter, Prisma.UsersWhereInput>;
    result_versions_previous_version_id_rel?: Prisma.ResultVersionsListRelationFilter;
};
export type ResultVersionsOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    result_id?: Prisma.SortOrder;
    version?: Prisma.SortOrder;
    reason?: Prisma.SortOrder;
    mcq_score?: Prisma.SortOrder;
    essay_score?: Prisma.SortOrderInput | Prisma.SortOrder;
    final_score?: Prisma.SortOrder;
    previous_version_id?: Prisma.SortOrderInput | Prisma.SortOrder;
    created_by?: Prisma.SortOrder;
    reason_note?: Prisma.SortOrderInput | Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
    result_id_relation?: Prisma.ExamResultsOrderByWithRelationInput;
    previous_version_id_relation?: Prisma.ResultVersionsOrderByWithRelationInput;
    created_by_relation?: Prisma.UsersOrderByWithRelationInput;
    result_versions_previous_version_id_rel?: Prisma.ResultVersionsOrderByRelationAggregateInput;
};
export type ResultVersionsWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    result_id_version?: Prisma.ResultVersionsResult_idVersionCompoundUniqueInput;
    AND?: Prisma.ResultVersionsWhereInput | Prisma.ResultVersionsWhereInput[];
    OR?: Prisma.ResultVersionsWhereInput[];
    NOT?: Prisma.ResultVersionsWhereInput | Prisma.ResultVersionsWhereInput[];
    result_id?: Prisma.UuidFilter<"ResultVersions"> | string;
    version?: Prisma.IntFilter<"ResultVersions"> | number;
    reason?: Prisma.EnumResultVersionReasonFilter<"ResultVersions"> | $Enums.ResultVersionReason;
    mcq_score?: Prisma.DecimalFilter<"ResultVersions"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    essay_score?: Prisma.DecimalNullableFilter<"ResultVersions"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    final_score?: Prisma.DecimalFilter<"ResultVersions"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    previous_version_id?: Prisma.UuidNullableFilter<"ResultVersions"> | string | null;
    created_by?: Prisma.UuidFilter<"ResultVersions"> | string;
    reason_note?: Prisma.StringNullableFilter<"ResultVersions"> | string | null;
    created_at?: Prisma.DateTimeFilter<"ResultVersions"> | Date | string;
    result_id_relation?: Prisma.XOR<Prisma.ExamResultsScalarRelationFilter, Prisma.ExamResultsWhereInput>;
    previous_version_id_relation?: Prisma.XOR<Prisma.ResultVersionsNullableScalarRelationFilter, Prisma.ResultVersionsWhereInput> | null;
    created_by_relation?: Prisma.XOR<Prisma.UsersScalarRelationFilter, Prisma.UsersWhereInput>;
    result_versions_previous_version_id_rel?: Prisma.ResultVersionsListRelationFilter;
}, "id" | "result_id_version">;
export type ResultVersionsOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    result_id?: Prisma.SortOrder;
    version?: Prisma.SortOrder;
    reason?: Prisma.SortOrder;
    mcq_score?: Prisma.SortOrder;
    essay_score?: Prisma.SortOrderInput | Prisma.SortOrder;
    final_score?: Prisma.SortOrder;
    previous_version_id?: Prisma.SortOrderInput | Prisma.SortOrder;
    created_by?: Prisma.SortOrder;
    reason_note?: Prisma.SortOrderInput | Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
    _count?: Prisma.ResultVersionsCountOrderByAggregateInput;
    _avg?: Prisma.ResultVersionsAvgOrderByAggregateInput;
    _max?: Prisma.ResultVersionsMaxOrderByAggregateInput;
    _min?: Prisma.ResultVersionsMinOrderByAggregateInput;
    _sum?: Prisma.ResultVersionsSumOrderByAggregateInput;
};
export type ResultVersionsScalarWhereWithAggregatesInput = {
    AND?: Prisma.ResultVersionsScalarWhereWithAggregatesInput | Prisma.ResultVersionsScalarWhereWithAggregatesInput[];
    OR?: Prisma.ResultVersionsScalarWhereWithAggregatesInput[];
    NOT?: Prisma.ResultVersionsScalarWhereWithAggregatesInput | Prisma.ResultVersionsScalarWhereWithAggregatesInput[];
    id?: Prisma.UuidWithAggregatesFilter<"ResultVersions"> | string;
    result_id?: Prisma.UuidWithAggregatesFilter<"ResultVersions"> | string;
    version?: Prisma.IntWithAggregatesFilter<"ResultVersions"> | number;
    reason?: Prisma.EnumResultVersionReasonWithAggregatesFilter<"ResultVersions"> | $Enums.ResultVersionReason;
    mcq_score?: Prisma.DecimalWithAggregatesFilter<"ResultVersions"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    essay_score?: Prisma.DecimalNullableWithAggregatesFilter<"ResultVersions"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    final_score?: Prisma.DecimalWithAggregatesFilter<"ResultVersions"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    previous_version_id?: Prisma.UuidNullableWithAggregatesFilter<"ResultVersions"> | string | null;
    created_by?: Prisma.UuidWithAggregatesFilter<"ResultVersions"> | string;
    reason_note?: Prisma.StringNullableWithAggregatesFilter<"ResultVersions"> | string | null;
    created_at?: Prisma.DateTimeWithAggregatesFilter<"ResultVersions"> | Date | string;
};
export type ResultVersionsCreateInput = {
    id?: string;
    version: number;
    reason: $Enums.ResultVersionReason;
    mcq_score: runtime.Decimal | runtime.DecimalJsLike | number | string;
    essay_score?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    final_score: runtime.Decimal | runtime.DecimalJsLike | number | string;
    reason_note?: string | null;
    created_at?: Date | string;
    result_id_relation: Prisma.ExamResultsCreateNestedOneWithoutResult_versions_result_id_relInput;
    previous_version_id_relation?: Prisma.ResultVersionsCreateNestedOneWithoutResult_versions_previous_version_id_relInput;
    created_by_relation: Prisma.UsersCreateNestedOneWithoutResult_versions_created_by_relInput;
    result_versions_previous_version_id_rel?: Prisma.ResultVersionsCreateNestedManyWithoutPrevious_version_id_relationInput;
};
export type ResultVersionsUncheckedCreateInput = {
    id?: string;
    result_id: string;
    version: number;
    reason: $Enums.ResultVersionReason;
    mcq_score: runtime.Decimal | runtime.DecimalJsLike | number | string;
    essay_score?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    final_score: runtime.Decimal | runtime.DecimalJsLike | number | string;
    previous_version_id?: string | null;
    created_by: string;
    reason_note?: string | null;
    created_at?: Date | string;
    result_versions_previous_version_id_rel?: Prisma.ResultVersionsUncheckedCreateNestedManyWithoutPrevious_version_id_relationInput;
};
export type ResultVersionsUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    version?: Prisma.IntFieldUpdateOperationsInput | number;
    reason?: Prisma.EnumResultVersionReasonFieldUpdateOperationsInput | $Enums.ResultVersionReason;
    mcq_score?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    essay_score?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    final_score?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    reason_note?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    result_id_relation?: Prisma.ExamResultsUpdateOneRequiredWithoutResult_versions_result_id_relNestedInput;
    previous_version_id_relation?: Prisma.ResultVersionsUpdateOneWithoutResult_versions_previous_version_id_relNestedInput;
    created_by_relation?: Prisma.UsersUpdateOneRequiredWithoutResult_versions_created_by_relNestedInput;
    result_versions_previous_version_id_rel?: Prisma.ResultVersionsUpdateManyWithoutPrevious_version_id_relationNestedInput;
};
export type ResultVersionsUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    result_id?: Prisma.StringFieldUpdateOperationsInput | string;
    version?: Prisma.IntFieldUpdateOperationsInput | number;
    reason?: Prisma.EnumResultVersionReasonFieldUpdateOperationsInput | $Enums.ResultVersionReason;
    mcq_score?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    essay_score?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    final_score?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    previous_version_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    created_by?: Prisma.StringFieldUpdateOperationsInput | string;
    reason_note?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    result_versions_previous_version_id_rel?: Prisma.ResultVersionsUncheckedUpdateManyWithoutPrevious_version_id_relationNestedInput;
};
export type ResultVersionsCreateManyInput = {
    id?: string;
    result_id: string;
    version: number;
    reason: $Enums.ResultVersionReason;
    mcq_score: runtime.Decimal | runtime.DecimalJsLike | number | string;
    essay_score?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    final_score: runtime.Decimal | runtime.DecimalJsLike | number | string;
    previous_version_id?: string | null;
    created_by: string;
    reason_note?: string | null;
    created_at?: Date | string;
};
export type ResultVersionsUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    version?: Prisma.IntFieldUpdateOperationsInput | number;
    reason?: Prisma.EnumResultVersionReasonFieldUpdateOperationsInput | $Enums.ResultVersionReason;
    mcq_score?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    essay_score?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    final_score?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    reason_note?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ResultVersionsUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    result_id?: Prisma.StringFieldUpdateOperationsInput | string;
    version?: Prisma.IntFieldUpdateOperationsInput | number;
    reason?: Prisma.EnumResultVersionReasonFieldUpdateOperationsInput | $Enums.ResultVersionReason;
    mcq_score?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    essay_score?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    final_score?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    previous_version_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    created_by?: Prisma.StringFieldUpdateOperationsInput | string;
    reason_note?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ResultVersionsListRelationFilter = {
    every?: Prisma.ResultVersionsWhereInput;
    some?: Prisma.ResultVersionsWhereInput;
    none?: Prisma.ResultVersionsWhereInput;
};
export type ResultVersionsOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type ResultVersionsNullableScalarRelationFilter = {
    is?: Prisma.ResultVersionsWhereInput | null;
    isNot?: Prisma.ResultVersionsWhereInput | null;
};
export type ResultVersionsResult_idVersionCompoundUniqueInput = {
    result_id: string;
    version: number;
};
export type ResultVersionsCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    result_id?: Prisma.SortOrder;
    version?: Prisma.SortOrder;
    reason?: Prisma.SortOrder;
    mcq_score?: Prisma.SortOrder;
    essay_score?: Prisma.SortOrder;
    final_score?: Prisma.SortOrder;
    previous_version_id?: Prisma.SortOrder;
    created_by?: Prisma.SortOrder;
    reason_note?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
};
export type ResultVersionsAvgOrderByAggregateInput = {
    version?: Prisma.SortOrder;
    mcq_score?: Prisma.SortOrder;
    essay_score?: Prisma.SortOrder;
    final_score?: Prisma.SortOrder;
};
export type ResultVersionsMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    result_id?: Prisma.SortOrder;
    version?: Prisma.SortOrder;
    reason?: Prisma.SortOrder;
    mcq_score?: Prisma.SortOrder;
    essay_score?: Prisma.SortOrder;
    final_score?: Prisma.SortOrder;
    previous_version_id?: Prisma.SortOrder;
    created_by?: Prisma.SortOrder;
    reason_note?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
};
export type ResultVersionsMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    result_id?: Prisma.SortOrder;
    version?: Prisma.SortOrder;
    reason?: Prisma.SortOrder;
    mcq_score?: Prisma.SortOrder;
    essay_score?: Prisma.SortOrder;
    final_score?: Prisma.SortOrder;
    previous_version_id?: Prisma.SortOrder;
    created_by?: Prisma.SortOrder;
    reason_note?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
};
export type ResultVersionsSumOrderByAggregateInput = {
    version?: Prisma.SortOrder;
    mcq_score?: Prisma.SortOrder;
    essay_score?: Prisma.SortOrder;
    final_score?: Prisma.SortOrder;
};
export type ResultVersionsCreateNestedManyWithoutCreated_by_relationInput = {
    create?: Prisma.XOR<Prisma.ResultVersionsCreateWithoutCreated_by_relationInput, Prisma.ResultVersionsUncheckedCreateWithoutCreated_by_relationInput> | Prisma.ResultVersionsCreateWithoutCreated_by_relationInput[] | Prisma.ResultVersionsUncheckedCreateWithoutCreated_by_relationInput[];
    connectOrCreate?: Prisma.ResultVersionsCreateOrConnectWithoutCreated_by_relationInput | Prisma.ResultVersionsCreateOrConnectWithoutCreated_by_relationInput[];
    createMany?: Prisma.ResultVersionsCreateManyCreated_by_relationInputEnvelope;
    connect?: Prisma.ResultVersionsWhereUniqueInput | Prisma.ResultVersionsWhereUniqueInput[];
};
export type ResultVersionsUncheckedCreateNestedManyWithoutCreated_by_relationInput = {
    create?: Prisma.XOR<Prisma.ResultVersionsCreateWithoutCreated_by_relationInput, Prisma.ResultVersionsUncheckedCreateWithoutCreated_by_relationInput> | Prisma.ResultVersionsCreateWithoutCreated_by_relationInput[] | Prisma.ResultVersionsUncheckedCreateWithoutCreated_by_relationInput[];
    connectOrCreate?: Prisma.ResultVersionsCreateOrConnectWithoutCreated_by_relationInput | Prisma.ResultVersionsCreateOrConnectWithoutCreated_by_relationInput[];
    createMany?: Prisma.ResultVersionsCreateManyCreated_by_relationInputEnvelope;
    connect?: Prisma.ResultVersionsWhereUniqueInput | Prisma.ResultVersionsWhereUniqueInput[];
};
export type ResultVersionsUpdateManyWithoutCreated_by_relationNestedInput = {
    create?: Prisma.XOR<Prisma.ResultVersionsCreateWithoutCreated_by_relationInput, Prisma.ResultVersionsUncheckedCreateWithoutCreated_by_relationInput> | Prisma.ResultVersionsCreateWithoutCreated_by_relationInput[] | Prisma.ResultVersionsUncheckedCreateWithoutCreated_by_relationInput[];
    connectOrCreate?: Prisma.ResultVersionsCreateOrConnectWithoutCreated_by_relationInput | Prisma.ResultVersionsCreateOrConnectWithoutCreated_by_relationInput[];
    upsert?: Prisma.ResultVersionsUpsertWithWhereUniqueWithoutCreated_by_relationInput | Prisma.ResultVersionsUpsertWithWhereUniqueWithoutCreated_by_relationInput[];
    createMany?: Prisma.ResultVersionsCreateManyCreated_by_relationInputEnvelope;
    set?: Prisma.ResultVersionsWhereUniqueInput | Prisma.ResultVersionsWhereUniqueInput[];
    disconnect?: Prisma.ResultVersionsWhereUniqueInput | Prisma.ResultVersionsWhereUniqueInput[];
    delete?: Prisma.ResultVersionsWhereUniqueInput | Prisma.ResultVersionsWhereUniqueInput[];
    connect?: Prisma.ResultVersionsWhereUniqueInput | Prisma.ResultVersionsWhereUniqueInput[];
    update?: Prisma.ResultVersionsUpdateWithWhereUniqueWithoutCreated_by_relationInput | Prisma.ResultVersionsUpdateWithWhereUniqueWithoutCreated_by_relationInput[];
    updateMany?: Prisma.ResultVersionsUpdateManyWithWhereWithoutCreated_by_relationInput | Prisma.ResultVersionsUpdateManyWithWhereWithoutCreated_by_relationInput[];
    deleteMany?: Prisma.ResultVersionsScalarWhereInput | Prisma.ResultVersionsScalarWhereInput[];
};
export type ResultVersionsUncheckedUpdateManyWithoutCreated_by_relationNestedInput = {
    create?: Prisma.XOR<Prisma.ResultVersionsCreateWithoutCreated_by_relationInput, Prisma.ResultVersionsUncheckedCreateWithoutCreated_by_relationInput> | Prisma.ResultVersionsCreateWithoutCreated_by_relationInput[] | Prisma.ResultVersionsUncheckedCreateWithoutCreated_by_relationInput[];
    connectOrCreate?: Prisma.ResultVersionsCreateOrConnectWithoutCreated_by_relationInput | Prisma.ResultVersionsCreateOrConnectWithoutCreated_by_relationInput[];
    upsert?: Prisma.ResultVersionsUpsertWithWhereUniqueWithoutCreated_by_relationInput | Prisma.ResultVersionsUpsertWithWhereUniqueWithoutCreated_by_relationInput[];
    createMany?: Prisma.ResultVersionsCreateManyCreated_by_relationInputEnvelope;
    set?: Prisma.ResultVersionsWhereUniqueInput | Prisma.ResultVersionsWhereUniqueInput[];
    disconnect?: Prisma.ResultVersionsWhereUniqueInput | Prisma.ResultVersionsWhereUniqueInput[];
    delete?: Prisma.ResultVersionsWhereUniqueInput | Prisma.ResultVersionsWhereUniqueInput[];
    connect?: Prisma.ResultVersionsWhereUniqueInput | Prisma.ResultVersionsWhereUniqueInput[];
    update?: Prisma.ResultVersionsUpdateWithWhereUniqueWithoutCreated_by_relationInput | Prisma.ResultVersionsUpdateWithWhereUniqueWithoutCreated_by_relationInput[];
    updateMany?: Prisma.ResultVersionsUpdateManyWithWhereWithoutCreated_by_relationInput | Prisma.ResultVersionsUpdateManyWithWhereWithoutCreated_by_relationInput[];
    deleteMany?: Prisma.ResultVersionsScalarWhereInput | Prisma.ResultVersionsScalarWhereInput[];
};
export type ResultVersionsCreateNestedManyWithoutResult_id_relationInput = {
    create?: Prisma.XOR<Prisma.ResultVersionsCreateWithoutResult_id_relationInput, Prisma.ResultVersionsUncheckedCreateWithoutResult_id_relationInput> | Prisma.ResultVersionsCreateWithoutResult_id_relationInput[] | Prisma.ResultVersionsUncheckedCreateWithoutResult_id_relationInput[];
    connectOrCreate?: Prisma.ResultVersionsCreateOrConnectWithoutResult_id_relationInput | Prisma.ResultVersionsCreateOrConnectWithoutResult_id_relationInput[];
    createMany?: Prisma.ResultVersionsCreateManyResult_id_relationInputEnvelope;
    connect?: Prisma.ResultVersionsWhereUniqueInput | Prisma.ResultVersionsWhereUniqueInput[];
};
export type ResultVersionsUncheckedCreateNestedManyWithoutResult_id_relationInput = {
    create?: Prisma.XOR<Prisma.ResultVersionsCreateWithoutResult_id_relationInput, Prisma.ResultVersionsUncheckedCreateWithoutResult_id_relationInput> | Prisma.ResultVersionsCreateWithoutResult_id_relationInput[] | Prisma.ResultVersionsUncheckedCreateWithoutResult_id_relationInput[];
    connectOrCreate?: Prisma.ResultVersionsCreateOrConnectWithoutResult_id_relationInput | Prisma.ResultVersionsCreateOrConnectWithoutResult_id_relationInput[];
    createMany?: Prisma.ResultVersionsCreateManyResult_id_relationInputEnvelope;
    connect?: Prisma.ResultVersionsWhereUniqueInput | Prisma.ResultVersionsWhereUniqueInput[];
};
export type ResultVersionsUpdateManyWithoutResult_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.ResultVersionsCreateWithoutResult_id_relationInput, Prisma.ResultVersionsUncheckedCreateWithoutResult_id_relationInput> | Prisma.ResultVersionsCreateWithoutResult_id_relationInput[] | Prisma.ResultVersionsUncheckedCreateWithoutResult_id_relationInput[];
    connectOrCreate?: Prisma.ResultVersionsCreateOrConnectWithoutResult_id_relationInput | Prisma.ResultVersionsCreateOrConnectWithoutResult_id_relationInput[];
    upsert?: Prisma.ResultVersionsUpsertWithWhereUniqueWithoutResult_id_relationInput | Prisma.ResultVersionsUpsertWithWhereUniqueWithoutResult_id_relationInput[];
    createMany?: Prisma.ResultVersionsCreateManyResult_id_relationInputEnvelope;
    set?: Prisma.ResultVersionsWhereUniqueInput | Prisma.ResultVersionsWhereUniqueInput[];
    disconnect?: Prisma.ResultVersionsWhereUniqueInput | Prisma.ResultVersionsWhereUniqueInput[];
    delete?: Prisma.ResultVersionsWhereUniqueInput | Prisma.ResultVersionsWhereUniqueInput[];
    connect?: Prisma.ResultVersionsWhereUniqueInput | Prisma.ResultVersionsWhereUniqueInput[];
    update?: Prisma.ResultVersionsUpdateWithWhereUniqueWithoutResult_id_relationInput | Prisma.ResultVersionsUpdateWithWhereUniqueWithoutResult_id_relationInput[];
    updateMany?: Prisma.ResultVersionsUpdateManyWithWhereWithoutResult_id_relationInput | Prisma.ResultVersionsUpdateManyWithWhereWithoutResult_id_relationInput[];
    deleteMany?: Prisma.ResultVersionsScalarWhereInput | Prisma.ResultVersionsScalarWhereInput[];
};
export type ResultVersionsUncheckedUpdateManyWithoutResult_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.ResultVersionsCreateWithoutResult_id_relationInput, Prisma.ResultVersionsUncheckedCreateWithoutResult_id_relationInput> | Prisma.ResultVersionsCreateWithoutResult_id_relationInput[] | Prisma.ResultVersionsUncheckedCreateWithoutResult_id_relationInput[];
    connectOrCreate?: Prisma.ResultVersionsCreateOrConnectWithoutResult_id_relationInput | Prisma.ResultVersionsCreateOrConnectWithoutResult_id_relationInput[];
    upsert?: Prisma.ResultVersionsUpsertWithWhereUniqueWithoutResult_id_relationInput | Prisma.ResultVersionsUpsertWithWhereUniqueWithoutResult_id_relationInput[];
    createMany?: Prisma.ResultVersionsCreateManyResult_id_relationInputEnvelope;
    set?: Prisma.ResultVersionsWhereUniqueInput | Prisma.ResultVersionsWhereUniqueInput[];
    disconnect?: Prisma.ResultVersionsWhereUniqueInput | Prisma.ResultVersionsWhereUniqueInput[];
    delete?: Prisma.ResultVersionsWhereUniqueInput | Prisma.ResultVersionsWhereUniqueInput[];
    connect?: Prisma.ResultVersionsWhereUniqueInput | Prisma.ResultVersionsWhereUniqueInput[];
    update?: Prisma.ResultVersionsUpdateWithWhereUniqueWithoutResult_id_relationInput | Prisma.ResultVersionsUpdateWithWhereUniqueWithoutResult_id_relationInput[];
    updateMany?: Prisma.ResultVersionsUpdateManyWithWhereWithoutResult_id_relationInput | Prisma.ResultVersionsUpdateManyWithWhereWithoutResult_id_relationInput[];
    deleteMany?: Prisma.ResultVersionsScalarWhereInput | Prisma.ResultVersionsScalarWhereInput[];
};
export type ResultVersionsCreateNestedOneWithoutResult_versions_previous_version_id_relInput = {
    create?: Prisma.XOR<Prisma.ResultVersionsCreateWithoutResult_versions_previous_version_id_relInput, Prisma.ResultVersionsUncheckedCreateWithoutResult_versions_previous_version_id_relInput>;
    connectOrCreate?: Prisma.ResultVersionsCreateOrConnectWithoutResult_versions_previous_version_id_relInput;
    connect?: Prisma.ResultVersionsWhereUniqueInput;
};
export type ResultVersionsCreateNestedManyWithoutPrevious_version_id_relationInput = {
    create?: Prisma.XOR<Prisma.ResultVersionsCreateWithoutPrevious_version_id_relationInput, Prisma.ResultVersionsUncheckedCreateWithoutPrevious_version_id_relationInput> | Prisma.ResultVersionsCreateWithoutPrevious_version_id_relationInput[] | Prisma.ResultVersionsUncheckedCreateWithoutPrevious_version_id_relationInput[];
    connectOrCreate?: Prisma.ResultVersionsCreateOrConnectWithoutPrevious_version_id_relationInput | Prisma.ResultVersionsCreateOrConnectWithoutPrevious_version_id_relationInput[];
    createMany?: Prisma.ResultVersionsCreateManyPrevious_version_id_relationInputEnvelope;
    connect?: Prisma.ResultVersionsWhereUniqueInput | Prisma.ResultVersionsWhereUniqueInput[];
};
export type ResultVersionsUncheckedCreateNestedManyWithoutPrevious_version_id_relationInput = {
    create?: Prisma.XOR<Prisma.ResultVersionsCreateWithoutPrevious_version_id_relationInput, Prisma.ResultVersionsUncheckedCreateWithoutPrevious_version_id_relationInput> | Prisma.ResultVersionsCreateWithoutPrevious_version_id_relationInput[] | Prisma.ResultVersionsUncheckedCreateWithoutPrevious_version_id_relationInput[];
    connectOrCreate?: Prisma.ResultVersionsCreateOrConnectWithoutPrevious_version_id_relationInput | Prisma.ResultVersionsCreateOrConnectWithoutPrevious_version_id_relationInput[];
    createMany?: Prisma.ResultVersionsCreateManyPrevious_version_id_relationInputEnvelope;
    connect?: Prisma.ResultVersionsWhereUniqueInput | Prisma.ResultVersionsWhereUniqueInput[];
};
export type EnumResultVersionReasonFieldUpdateOperationsInput = {
    set?: $Enums.ResultVersionReason;
};
export type ResultVersionsUpdateOneWithoutResult_versions_previous_version_id_relNestedInput = {
    create?: Prisma.XOR<Prisma.ResultVersionsCreateWithoutResult_versions_previous_version_id_relInput, Prisma.ResultVersionsUncheckedCreateWithoutResult_versions_previous_version_id_relInput>;
    connectOrCreate?: Prisma.ResultVersionsCreateOrConnectWithoutResult_versions_previous_version_id_relInput;
    upsert?: Prisma.ResultVersionsUpsertWithoutResult_versions_previous_version_id_relInput;
    disconnect?: Prisma.ResultVersionsWhereInput | boolean;
    delete?: Prisma.ResultVersionsWhereInput | boolean;
    connect?: Prisma.ResultVersionsWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.ResultVersionsUpdateToOneWithWhereWithoutResult_versions_previous_version_id_relInput, Prisma.ResultVersionsUpdateWithoutResult_versions_previous_version_id_relInput>, Prisma.ResultVersionsUncheckedUpdateWithoutResult_versions_previous_version_id_relInput>;
};
export type ResultVersionsUpdateManyWithoutPrevious_version_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.ResultVersionsCreateWithoutPrevious_version_id_relationInput, Prisma.ResultVersionsUncheckedCreateWithoutPrevious_version_id_relationInput> | Prisma.ResultVersionsCreateWithoutPrevious_version_id_relationInput[] | Prisma.ResultVersionsUncheckedCreateWithoutPrevious_version_id_relationInput[];
    connectOrCreate?: Prisma.ResultVersionsCreateOrConnectWithoutPrevious_version_id_relationInput | Prisma.ResultVersionsCreateOrConnectWithoutPrevious_version_id_relationInput[];
    upsert?: Prisma.ResultVersionsUpsertWithWhereUniqueWithoutPrevious_version_id_relationInput | Prisma.ResultVersionsUpsertWithWhereUniqueWithoutPrevious_version_id_relationInput[];
    createMany?: Prisma.ResultVersionsCreateManyPrevious_version_id_relationInputEnvelope;
    set?: Prisma.ResultVersionsWhereUniqueInput | Prisma.ResultVersionsWhereUniqueInput[];
    disconnect?: Prisma.ResultVersionsWhereUniqueInput | Prisma.ResultVersionsWhereUniqueInput[];
    delete?: Prisma.ResultVersionsWhereUniqueInput | Prisma.ResultVersionsWhereUniqueInput[];
    connect?: Prisma.ResultVersionsWhereUniqueInput | Prisma.ResultVersionsWhereUniqueInput[];
    update?: Prisma.ResultVersionsUpdateWithWhereUniqueWithoutPrevious_version_id_relationInput | Prisma.ResultVersionsUpdateWithWhereUniqueWithoutPrevious_version_id_relationInput[];
    updateMany?: Prisma.ResultVersionsUpdateManyWithWhereWithoutPrevious_version_id_relationInput | Prisma.ResultVersionsUpdateManyWithWhereWithoutPrevious_version_id_relationInput[];
    deleteMany?: Prisma.ResultVersionsScalarWhereInput | Prisma.ResultVersionsScalarWhereInput[];
};
export type ResultVersionsUncheckedUpdateManyWithoutPrevious_version_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.ResultVersionsCreateWithoutPrevious_version_id_relationInput, Prisma.ResultVersionsUncheckedCreateWithoutPrevious_version_id_relationInput> | Prisma.ResultVersionsCreateWithoutPrevious_version_id_relationInput[] | Prisma.ResultVersionsUncheckedCreateWithoutPrevious_version_id_relationInput[];
    connectOrCreate?: Prisma.ResultVersionsCreateOrConnectWithoutPrevious_version_id_relationInput | Prisma.ResultVersionsCreateOrConnectWithoutPrevious_version_id_relationInput[];
    upsert?: Prisma.ResultVersionsUpsertWithWhereUniqueWithoutPrevious_version_id_relationInput | Prisma.ResultVersionsUpsertWithWhereUniqueWithoutPrevious_version_id_relationInput[];
    createMany?: Prisma.ResultVersionsCreateManyPrevious_version_id_relationInputEnvelope;
    set?: Prisma.ResultVersionsWhereUniqueInput | Prisma.ResultVersionsWhereUniqueInput[];
    disconnect?: Prisma.ResultVersionsWhereUniqueInput | Prisma.ResultVersionsWhereUniqueInput[];
    delete?: Prisma.ResultVersionsWhereUniqueInput | Prisma.ResultVersionsWhereUniqueInput[];
    connect?: Prisma.ResultVersionsWhereUniqueInput | Prisma.ResultVersionsWhereUniqueInput[];
    update?: Prisma.ResultVersionsUpdateWithWhereUniqueWithoutPrevious_version_id_relationInput | Prisma.ResultVersionsUpdateWithWhereUniqueWithoutPrevious_version_id_relationInput[];
    updateMany?: Prisma.ResultVersionsUpdateManyWithWhereWithoutPrevious_version_id_relationInput | Prisma.ResultVersionsUpdateManyWithWhereWithoutPrevious_version_id_relationInput[];
    deleteMany?: Prisma.ResultVersionsScalarWhereInput | Prisma.ResultVersionsScalarWhereInput[];
};
export type ResultVersionsCreateWithoutCreated_by_relationInput = {
    id?: string;
    version: number;
    reason: $Enums.ResultVersionReason;
    mcq_score: runtime.Decimal | runtime.DecimalJsLike | number | string;
    essay_score?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    final_score: runtime.Decimal | runtime.DecimalJsLike | number | string;
    reason_note?: string | null;
    created_at?: Date | string;
    result_id_relation: Prisma.ExamResultsCreateNestedOneWithoutResult_versions_result_id_relInput;
    previous_version_id_relation?: Prisma.ResultVersionsCreateNestedOneWithoutResult_versions_previous_version_id_relInput;
    result_versions_previous_version_id_rel?: Prisma.ResultVersionsCreateNestedManyWithoutPrevious_version_id_relationInput;
};
export type ResultVersionsUncheckedCreateWithoutCreated_by_relationInput = {
    id?: string;
    result_id: string;
    version: number;
    reason: $Enums.ResultVersionReason;
    mcq_score: runtime.Decimal | runtime.DecimalJsLike | number | string;
    essay_score?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    final_score: runtime.Decimal | runtime.DecimalJsLike | number | string;
    previous_version_id?: string | null;
    reason_note?: string | null;
    created_at?: Date | string;
    result_versions_previous_version_id_rel?: Prisma.ResultVersionsUncheckedCreateNestedManyWithoutPrevious_version_id_relationInput;
};
export type ResultVersionsCreateOrConnectWithoutCreated_by_relationInput = {
    where: Prisma.ResultVersionsWhereUniqueInput;
    create: Prisma.XOR<Prisma.ResultVersionsCreateWithoutCreated_by_relationInput, Prisma.ResultVersionsUncheckedCreateWithoutCreated_by_relationInput>;
};
export type ResultVersionsCreateManyCreated_by_relationInputEnvelope = {
    data: Prisma.ResultVersionsCreateManyCreated_by_relationInput | Prisma.ResultVersionsCreateManyCreated_by_relationInput[];
    skipDuplicates?: boolean;
};
export type ResultVersionsUpsertWithWhereUniqueWithoutCreated_by_relationInput = {
    where: Prisma.ResultVersionsWhereUniqueInput;
    update: Prisma.XOR<Prisma.ResultVersionsUpdateWithoutCreated_by_relationInput, Prisma.ResultVersionsUncheckedUpdateWithoutCreated_by_relationInput>;
    create: Prisma.XOR<Prisma.ResultVersionsCreateWithoutCreated_by_relationInput, Prisma.ResultVersionsUncheckedCreateWithoutCreated_by_relationInput>;
};
export type ResultVersionsUpdateWithWhereUniqueWithoutCreated_by_relationInput = {
    where: Prisma.ResultVersionsWhereUniqueInput;
    data: Prisma.XOR<Prisma.ResultVersionsUpdateWithoutCreated_by_relationInput, Prisma.ResultVersionsUncheckedUpdateWithoutCreated_by_relationInput>;
};
export type ResultVersionsUpdateManyWithWhereWithoutCreated_by_relationInput = {
    where: Prisma.ResultVersionsScalarWhereInput;
    data: Prisma.XOR<Prisma.ResultVersionsUpdateManyMutationInput, Prisma.ResultVersionsUncheckedUpdateManyWithoutCreated_by_relationInput>;
};
export type ResultVersionsScalarWhereInput = {
    AND?: Prisma.ResultVersionsScalarWhereInput | Prisma.ResultVersionsScalarWhereInput[];
    OR?: Prisma.ResultVersionsScalarWhereInput[];
    NOT?: Prisma.ResultVersionsScalarWhereInput | Prisma.ResultVersionsScalarWhereInput[];
    id?: Prisma.UuidFilter<"ResultVersions"> | string;
    result_id?: Prisma.UuidFilter<"ResultVersions"> | string;
    version?: Prisma.IntFilter<"ResultVersions"> | number;
    reason?: Prisma.EnumResultVersionReasonFilter<"ResultVersions"> | $Enums.ResultVersionReason;
    mcq_score?: Prisma.DecimalFilter<"ResultVersions"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    essay_score?: Prisma.DecimalNullableFilter<"ResultVersions"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    final_score?: Prisma.DecimalFilter<"ResultVersions"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    previous_version_id?: Prisma.UuidNullableFilter<"ResultVersions"> | string | null;
    created_by?: Prisma.UuidFilter<"ResultVersions"> | string;
    reason_note?: Prisma.StringNullableFilter<"ResultVersions"> | string | null;
    created_at?: Prisma.DateTimeFilter<"ResultVersions"> | Date | string;
};
export type ResultVersionsCreateWithoutResult_id_relationInput = {
    id?: string;
    version: number;
    reason: $Enums.ResultVersionReason;
    mcq_score: runtime.Decimal | runtime.DecimalJsLike | number | string;
    essay_score?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    final_score: runtime.Decimal | runtime.DecimalJsLike | number | string;
    reason_note?: string | null;
    created_at?: Date | string;
    previous_version_id_relation?: Prisma.ResultVersionsCreateNestedOneWithoutResult_versions_previous_version_id_relInput;
    created_by_relation: Prisma.UsersCreateNestedOneWithoutResult_versions_created_by_relInput;
    result_versions_previous_version_id_rel?: Prisma.ResultVersionsCreateNestedManyWithoutPrevious_version_id_relationInput;
};
export type ResultVersionsUncheckedCreateWithoutResult_id_relationInput = {
    id?: string;
    version: number;
    reason: $Enums.ResultVersionReason;
    mcq_score: runtime.Decimal | runtime.DecimalJsLike | number | string;
    essay_score?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    final_score: runtime.Decimal | runtime.DecimalJsLike | number | string;
    previous_version_id?: string | null;
    created_by: string;
    reason_note?: string | null;
    created_at?: Date | string;
    result_versions_previous_version_id_rel?: Prisma.ResultVersionsUncheckedCreateNestedManyWithoutPrevious_version_id_relationInput;
};
export type ResultVersionsCreateOrConnectWithoutResult_id_relationInput = {
    where: Prisma.ResultVersionsWhereUniqueInput;
    create: Prisma.XOR<Prisma.ResultVersionsCreateWithoutResult_id_relationInput, Prisma.ResultVersionsUncheckedCreateWithoutResult_id_relationInput>;
};
export type ResultVersionsCreateManyResult_id_relationInputEnvelope = {
    data: Prisma.ResultVersionsCreateManyResult_id_relationInput | Prisma.ResultVersionsCreateManyResult_id_relationInput[];
    skipDuplicates?: boolean;
};
export type ResultVersionsUpsertWithWhereUniqueWithoutResult_id_relationInput = {
    where: Prisma.ResultVersionsWhereUniqueInput;
    update: Prisma.XOR<Prisma.ResultVersionsUpdateWithoutResult_id_relationInput, Prisma.ResultVersionsUncheckedUpdateWithoutResult_id_relationInput>;
    create: Prisma.XOR<Prisma.ResultVersionsCreateWithoutResult_id_relationInput, Prisma.ResultVersionsUncheckedCreateWithoutResult_id_relationInput>;
};
export type ResultVersionsUpdateWithWhereUniqueWithoutResult_id_relationInput = {
    where: Prisma.ResultVersionsWhereUniqueInput;
    data: Prisma.XOR<Prisma.ResultVersionsUpdateWithoutResult_id_relationInput, Prisma.ResultVersionsUncheckedUpdateWithoutResult_id_relationInput>;
};
export type ResultVersionsUpdateManyWithWhereWithoutResult_id_relationInput = {
    where: Prisma.ResultVersionsScalarWhereInput;
    data: Prisma.XOR<Prisma.ResultVersionsUpdateManyMutationInput, Prisma.ResultVersionsUncheckedUpdateManyWithoutResult_id_relationInput>;
};
export type ResultVersionsCreateWithoutResult_versions_previous_version_id_relInput = {
    id?: string;
    version: number;
    reason: $Enums.ResultVersionReason;
    mcq_score: runtime.Decimal | runtime.DecimalJsLike | number | string;
    essay_score?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    final_score: runtime.Decimal | runtime.DecimalJsLike | number | string;
    reason_note?: string | null;
    created_at?: Date | string;
    result_id_relation: Prisma.ExamResultsCreateNestedOneWithoutResult_versions_result_id_relInput;
    previous_version_id_relation?: Prisma.ResultVersionsCreateNestedOneWithoutResult_versions_previous_version_id_relInput;
    created_by_relation: Prisma.UsersCreateNestedOneWithoutResult_versions_created_by_relInput;
};
export type ResultVersionsUncheckedCreateWithoutResult_versions_previous_version_id_relInput = {
    id?: string;
    result_id: string;
    version: number;
    reason: $Enums.ResultVersionReason;
    mcq_score: runtime.Decimal | runtime.DecimalJsLike | number | string;
    essay_score?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    final_score: runtime.Decimal | runtime.DecimalJsLike | number | string;
    previous_version_id?: string | null;
    created_by: string;
    reason_note?: string | null;
    created_at?: Date | string;
};
export type ResultVersionsCreateOrConnectWithoutResult_versions_previous_version_id_relInput = {
    where: Prisma.ResultVersionsWhereUniqueInput;
    create: Prisma.XOR<Prisma.ResultVersionsCreateWithoutResult_versions_previous_version_id_relInput, Prisma.ResultVersionsUncheckedCreateWithoutResult_versions_previous_version_id_relInput>;
};
export type ResultVersionsCreateWithoutPrevious_version_id_relationInput = {
    id?: string;
    version: number;
    reason: $Enums.ResultVersionReason;
    mcq_score: runtime.Decimal | runtime.DecimalJsLike | number | string;
    essay_score?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    final_score: runtime.Decimal | runtime.DecimalJsLike | number | string;
    reason_note?: string | null;
    created_at?: Date | string;
    result_id_relation: Prisma.ExamResultsCreateNestedOneWithoutResult_versions_result_id_relInput;
    created_by_relation: Prisma.UsersCreateNestedOneWithoutResult_versions_created_by_relInput;
    result_versions_previous_version_id_rel?: Prisma.ResultVersionsCreateNestedManyWithoutPrevious_version_id_relationInput;
};
export type ResultVersionsUncheckedCreateWithoutPrevious_version_id_relationInput = {
    id?: string;
    result_id: string;
    version: number;
    reason: $Enums.ResultVersionReason;
    mcq_score: runtime.Decimal | runtime.DecimalJsLike | number | string;
    essay_score?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    final_score: runtime.Decimal | runtime.DecimalJsLike | number | string;
    created_by: string;
    reason_note?: string | null;
    created_at?: Date | string;
    result_versions_previous_version_id_rel?: Prisma.ResultVersionsUncheckedCreateNestedManyWithoutPrevious_version_id_relationInput;
};
export type ResultVersionsCreateOrConnectWithoutPrevious_version_id_relationInput = {
    where: Prisma.ResultVersionsWhereUniqueInput;
    create: Prisma.XOR<Prisma.ResultVersionsCreateWithoutPrevious_version_id_relationInput, Prisma.ResultVersionsUncheckedCreateWithoutPrevious_version_id_relationInput>;
};
export type ResultVersionsCreateManyPrevious_version_id_relationInputEnvelope = {
    data: Prisma.ResultVersionsCreateManyPrevious_version_id_relationInput | Prisma.ResultVersionsCreateManyPrevious_version_id_relationInput[];
    skipDuplicates?: boolean;
};
export type ResultVersionsUpsertWithoutResult_versions_previous_version_id_relInput = {
    update: Prisma.XOR<Prisma.ResultVersionsUpdateWithoutResult_versions_previous_version_id_relInput, Prisma.ResultVersionsUncheckedUpdateWithoutResult_versions_previous_version_id_relInput>;
    create: Prisma.XOR<Prisma.ResultVersionsCreateWithoutResult_versions_previous_version_id_relInput, Prisma.ResultVersionsUncheckedCreateWithoutResult_versions_previous_version_id_relInput>;
    where?: Prisma.ResultVersionsWhereInput;
};
export type ResultVersionsUpdateToOneWithWhereWithoutResult_versions_previous_version_id_relInput = {
    where?: Prisma.ResultVersionsWhereInput;
    data: Prisma.XOR<Prisma.ResultVersionsUpdateWithoutResult_versions_previous_version_id_relInput, Prisma.ResultVersionsUncheckedUpdateWithoutResult_versions_previous_version_id_relInput>;
};
export type ResultVersionsUpdateWithoutResult_versions_previous_version_id_relInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    version?: Prisma.IntFieldUpdateOperationsInput | number;
    reason?: Prisma.EnumResultVersionReasonFieldUpdateOperationsInput | $Enums.ResultVersionReason;
    mcq_score?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    essay_score?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    final_score?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    reason_note?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    result_id_relation?: Prisma.ExamResultsUpdateOneRequiredWithoutResult_versions_result_id_relNestedInput;
    previous_version_id_relation?: Prisma.ResultVersionsUpdateOneWithoutResult_versions_previous_version_id_relNestedInput;
    created_by_relation?: Prisma.UsersUpdateOneRequiredWithoutResult_versions_created_by_relNestedInput;
};
export type ResultVersionsUncheckedUpdateWithoutResult_versions_previous_version_id_relInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    result_id?: Prisma.StringFieldUpdateOperationsInput | string;
    version?: Prisma.IntFieldUpdateOperationsInput | number;
    reason?: Prisma.EnumResultVersionReasonFieldUpdateOperationsInput | $Enums.ResultVersionReason;
    mcq_score?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    essay_score?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    final_score?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    previous_version_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    created_by?: Prisma.StringFieldUpdateOperationsInput | string;
    reason_note?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ResultVersionsUpsertWithWhereUniqueWithoutPrevious_version_id_relationInput = {
    where: Prisma.ResultVersionsWhereUniqueInput;
    update: Prisma.XOR<Prisma.ResultVersionsUpdateWithoutPrevious_version_id_relationInput, Prisma.ResultVersionsUncheckedUpdateWithoutPrevious_version_id_relationInput>;
    create: Prisma.XOR<Prisma.ResultVersionsCreateWithoutPrevious_version_id_relationInput, Prisma.ResultVersionsUncheckedCreateWithoutPrevious_version_id_relationInput>;
};
export type ResultVersionsUpdateWithWhereUniqueWithoutPrevious_version_id_relationInput = {
    where: Prisma.ResultVersionsWhereUniqueInput;
    data: Prisma.XOR<Prisma.ResultVersionsUpdateWithoutPrevious_version_id_relationInput, Prisma.ResultVersionsUncheckedUpdateWithoutPrevious_version_id_relationInput>;
};
export type ResultVersionsUpdateManyWithWhereWithoutPrevious_version_id_relationInput = {
    where: Prisma.ResultVersionsScalarWhereInput;
    data: Prisma.XOR<Prisma.ResultVersionsUpdateManyMutationInput, Prisma.ResultVersionsUncheckedUpdateManyWithoutPrevious_version_id_relationInput>;
};
export type ResultVersionsCreateManyCreated_by_relationInput = {
    id?: string;
    result_id: string;
    version: number;
    reason: $Enums.ResultVersionReason;
    mcq_score: runtime.Decimal | runtime.DecimalJsLike | number | string;
    essay_score?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    final_score: runtime.Decimal | runtime.DecimalJsLike | number | string;
    previous_version_id?: string | null;
    reason_note?: string | null;
    created_at?: Date | string;
};
export type ResultVersionsUpdateWithoutCreated_by_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    version?: Prisma.IntFieldUpdateOperationsInput | number;
    reason?: Prisma.EnumResultVersionReasonFieldUpdateOperationsInput | $Enums.ResultVersionReason;
    mcq_score?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    essay_score?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    final_score?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    reason_note?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    result_id_relation?: Prisma.ExamResultsUpdateOneRequiredWithoutResult_versions_result_id_relNestedInput;
    previous_version_id_relation?: Prisma.ResultVersionsUpdateOneWithoutResult_versions_previous_version_id_relNestedInput;
    result_versions_previous_version_id_rel?: Prisma.ResultVersionsUpdateManyWithoutPrevious_version_id_relationNestedInput;
};
export type ResultVersionsUncheckedUpdateWithoutCreated_by_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    result_id?: Prisma.StringFieldUpdateOperationsInput | string;
    version?: Prisma.IntFieldUpdateOperationsInput | number;
    reason?: Prisma.EnumResultVersionReasonFieldUpdateOperationsInput | $Enums.ResultVersionReason;
    mcq_score?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    essay_score?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    final_score?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    previous_version_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    reason_note?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    result_versions_previous_version_id_rel?: Prisma.ResultVersionsUncheckedUpdateManyWithoutPrevious_version_id_relationNestedInput;
};
export type ResultVersionsUncheckedUpdateManyWithoutCreated_by_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    result_id?: Prisma.StringFieldUpdateOperationsInput | string;
    version?: Prisma.IntFieldUpdateOperationsInput | number;
    reason?: Prisma.EnumResultVersionReasonFieldUpdateOperationsInput | $Enums.ResultVersionReason;
    mcq_score?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    essay_score?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    final_score?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    previous_version_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    reason_note?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ResultVersionsCreateManyResult_id_relationInput = {
    id?: string;
    version: number;
    reason: $Enums.ResultVersionReason;
    mcq_score: runtime.Decimal | runtime.DecimalJsLike | number | string;
    essay_score?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    final_score: runtime.Decimal | runtime.DecimalJsLike | number | string;
    previous_version_id?: string | null;
    created_by: string;
    reason_note?: string | null;
    created_at?: Date | string;
};
export type ResultVersionsUpdateWithoutResult_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    version?: Prisma.IntFieldUpdateOperationsInput | number;
    reason?: Prisma.EnumResultVersionReasonFieldUpdateOperationsInput | $Enums.ResultVersionReason;
    mcq_score?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    essay_score?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    final_score?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    reason_note?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    previous_version_id_relation?: Prisma.ResultVersionsUpdateOneWithoutResult_versions_previous_version_id_relNestedInput;
    created_by_relation?: Prisma.UsersUpdateOneRequiredWithoutResult_versions_created_by_relNestedInput;
    result_versions_previous_version_id_rel?: Prisma.ResultVersionsUpdateManyWithoutPrevious_version_id_relationNestedInput;
};
export type ResultVersionsUncheckedUpdateWithoutResult_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    version?: Prisma.IntFieldUpdateOperationsInput | number;
    reason?: Prisma.EnumResultVersionReasonFieldUpdateOperationsInput | $Enums.ResultVersionReason;
    mcq_score?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    essay_score?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    final_score?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    previous_version_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    created_by?: Prisma.StringFieldUpdateOperationsInput | string;
    reason_note?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    result_versions_previous_version_id_rel?: Prisma.ResultVersionsUncheckedUpdateManyWithoutPrevious_version_id_relationNestedInput;
};
export type ResultVersionsUncheckedUpdateManyWithoutResult_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    version?: Prisma.IntFieldUpdateOperationsInput | number;
    reason?: Prisma.EnumResultVersionReasonFieldUpdateOperationsInput | $Enums.ResultVersionReason;
    mcq_score?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    essay_score?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    final_score?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    previous_version_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    created_by?: Prisma.StringFieldUpdateOperationsInput | string;
    reason_note?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ResultVersionsCreateManyPrevious_version_id_relationInput = {
    id?: string;
    result_id: string;
    version: number;
    reason: $Enums.ResultVersionReason;
    mcq_score: runtime.Decimal | runtime.DecimalJsLike | number | string;
    essay_score?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    final_score: runtime.Decimal | runtime.DecimalJsLike | number | string;
    created_by: string;
    reason_note?: string | null;
    created_at?: Date | string;
};
export type ResultVersionsUpdateWithoutPrevious_version_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    version?: Prisma.IntFieldUpdateOperationsInput | number;
    reason?: Prisma.EnumResultVersionReasonFieldUpdateOperationsInput | $Enums.ResultVersionReason;
    mcq_score?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    essay_score?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    final_score?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    reason_note?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    result_id_relation?: Prisma.ExamResultsUpdateOneRequiredWithoutResult_versions_result_id_relNestedInput;
    created_by_relation?: Prisma.UsersUpdateOneRequiredWithoutResult_versions_created_by_relNestedInput;
    result_versions_previous_version_id_rel?: Prisma.ResultVersionsUpdateManyWithoutPrevious_version_id_relationNestedInput;
};
export type ResultVersionsUncheckedUpdateWithoutPrevious_version_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    result_id?: Prisma.StringFieldUpdateOperationsInput | string;
    version?: Prisma.IntFieldUpdateOperationsInput | number;
    reason?: Prisma.EnumResultVersionReasonFieldUpdateOperationsInput | $Enums.ResultVersionReason;
    mcq_score?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    essay_score?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    final_score?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    created_by?: Prisma.StringFieldUpdateOperationsInput | string;
    reason_note?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    result_versions_previous_version_id_rel?: Prisma.ResultVersionsUncheckedUpdateManyWithoutPrevious_version_id_relationNestedInput;
};
export type ResultVersionsUncheckedUpdateManyWithoutPrevious_version_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    result_id?: Prisma.StringFieldUpdateOperationsInput | string;
    version?: Prisma.IntFieldUpdateOperationsInput | number;
    reason?: Prisma.EnumResultVersionReasonFieldUpdateOperationsInput | $Enums.ResultVersionReason;
    mcq_score?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    essay_score?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    final_score?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    created_by?: Prisma.StringFieldUpdateOperationsInput | string;
    reason_note?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ResultVersionsCountOutputType = {
    result_versions_previous_version_id_rel: number;
};
export type ResultVersionsCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    result_versions_previous_version_id_rel?: boolean | ResultVersionsCountOutputTypeCountResult_versions_previous_version_id_relArgs;
};
export type ResultVersionsCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ResultVersionsCountOutputTypeSelect<ExtArgs> | null;
};
export type ResultVersionsCountOutputTypeCountResult_versions_previous_version_id_relArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ResultVersionsWhereInput;
};
export type ResultVersionsSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    result_id?: boolean;
    version?: boolean;
    reason?: boolean;
    mcq_score?: boolean;
    essay_score?: boolean;
    final_score?: boolean;
    previous_version_id?: boolean;
    created_by?: boolean;
    reason_note?: boolean;
    created_at?: boolean;
    result_id_relation?: boolean | Prisma.ExamResultsDefaultArgs<ExtArgs>;
    previous_version_id_relation?: boolean | Prisma.ResultVersions$previous_version_id_relationArgs<ExtArgs>;
    created_by_relation?: boolean | Prisma.UsersDefaultArgs<ExtArgs>;
    result_versions_previous_version_id_rel?: boolean | Prisma.ResultVersions$result_versions_previous_version_id_relArgs<ExtArgs>;
    _count?: boolean | Prisma.ResultVersionsCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["resultVersions"]>;
export type ResultVersionsSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    result_id?: boolean;
    version?: boolean;
    reason?: boolean;
    mcq_score?: boolean;
    essay_score?: boolean;
    final_score?: boolean;
    previous_version_id?: boolean;
    created_by?: boolean;
    reason_note?: boolean;
    created_at?: boolean;
    result_id_relation?: boolean | Prisma.ExamResultsDefaultArgs<ExtArgs>;
    previous_version_id_relation?: boolean | Prisma.ResultVersions$previous_version_id_relationArgs<ExtArgs>;
    created_by_relation?: boolean | Prisma.UsersDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["resultVersions"]>;
export type ResultVersionsSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    result_id?: boolean;
    version?: boolean;
    reason?: boolean;
    mcq_score?: boolean;
    essay_score?: boolean;
    final_score?: boolean;
    previous_version_id?: boolean;
    created_by?: boolean;
    reason_note?: boolean;
    created_at?: boolean;
    result_id_relation?: boolean | Prisma.ExamResultsDefaultArgs<ExtArgs>;
    previous_version_id_relation?: boolean | Prisma.ResultVersions$previous_version_id_relationArgs<ExtArgs>;
    created_by_relation?: boolean | Prisma.UsersDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["resultVersions"]>;
export type ResultVersionsSelectScalar = {
    id?: boolean;
    result_id?: boolean;
    version?: boolean;
    reason?: boolean;
    mcq_score?: boolean;
    essay_score?: boolean;
    final_score?: boolean;
    previous_version_id?: boolean;
    created_by?: boolean;
    reason_note?: boolean;
    created_at?: boolean;
};
export type ResultVersionsOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "result_id" | "version" | "reason" | "mcq_score" | "essay_score" | "final_score" | "previous_version_id" | "created_by" | "reason_note" | "created_at", ExtArgs["result"]["resultVersions"]>;
export type ResultVersionsInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    result_id_relation?: boolean | Prisma.ExamResultsDefaultArgs<ExtArgs>;
    previous_version_id_relation?: boolean | Prisma.ResultVersions$previous_version_id_relationArgs<ExtArgs>;
    created_by_relation?: boolean | Prisma.UsersDefaultArgs<ExtArgs>;
    result_versions_previous_version_id_rel?: boolean | Prisma.ResultVersions$result_versions_previous_version_id_relArgs<ExtArgs>;
    _count?: boolean | Prisma.ResultVersionsCountOutputTypeDefaultArgs<ExtArgs>;
};
export type ResultVersionsIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    result_id_relation?: boolean | Prisma.ExamResultsDefaultArgs<ExtArgs>;
    previous_version_id_relation?: boolean | Prisma.ResultVersions$previous_version_id_relationArgs<ExtArgs>;
    created_by_relation?: boolean | Prisma.UsersDefaultArgs<ExtArgs>;
};
export type ResultVersionsIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    result_id_relation?: boolean | Prisma.ExamResultsDefaultArgs<ExtArgs>;
    previous_version_id_relation?: boolean | Prisma.ResultVersions$previous_version_id_relationArgs<ExtArgs>;
    created_by_relation?: boolean | Prisma.UsersDefaultArgs<ExtArgs>;
};
export type $ResultVersionsPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "ResultVersions";
    objects: {
        result_id_relation: Prisma.$ExamResultsPayload<ExtArgs>;
        previous_version_id_relation: Prisma.$ResultVersionsPayload<ExtArgs> | null;
        created_by_relation: Prisma.$UsersPayload<ExtArgs>;
        result_versions_previous_version_id_rel: Prisma.$ResultVersionsPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        result_id: string;
        version: number;
        reason: $Enums.ResultVersionReason;
        mcq_score: runtime.Decimal;
        essay_score: runtime.Decimal | null;
        final_score: runtime.Decimal;
        previous_version_id: string | null;
        created_by: string;
        reason_note: string | null;
        created_at: Date;
    }, ExtArgs["result"]["resultVersions"]>;
    composites: {};
};
export type ResultVersionsGetPayload<S extends boolean | null | undefined | ResultVersionsDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$ResultVersionsPayload, S>;
export type ResultVersionsCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<ResultVersionsFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: ResultVersionsCountAggregateInputType | true;
};
export interface ResultVersionsDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['ResultVersions'];
        meta: {
            name: 'ResultVersions';
        };
    };
    findUnique<T extends ResultVersionsFindUniqueArgs>(args: Prisma.SelectSubset<T, ResultVersionsFindUniqueArgs<ExtArgs>>): Prisma.Prisma__ResultVersionsClient<runtime.Types.Result.GetResult<Prisma.$ResultVersionsPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends ResultVersionsFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, ResultVersionsFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__ResultVersionsClient<runtime.Types.Result.GetResult<Prisma.$ResultVersionsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends ResultVersionsFindFirstArgs>(args?: Prisma.SelectSubset<T, ResultVersionsFindFirstArgs<ExtArgs>>): Prisma.Prisma__ResultVersionsClient<runtime.Types.Result.GetResult<Prisma.$ResultVersionsPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends ResultVersionsFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, ResultVersionsFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__ResultVersionsClient<runtime.Types.Result.GetResult<Prisma.$ResultVersionsPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends ResultVersionsFindManyArgs>(args?: Prisma.SelectSubset<T, ResultVersionsFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ResultVersionsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends ResultVersionsCreateArgs>(args: Prisma.SelectSubset<T, ResultVersionsCreateArgs<ExtArgs>>): Prisma.Prisma__ResultVersionsClient<runtime.Types.Result.GetResult<Prisma.$ResultVersionsPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends ResultVersionsCreateManyArgs>(args?: Prisma.SelectSubset<T, ResultVersionsCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends ResultVersionsCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, ResultVersionsCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ResultVersionsPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends ResultVersionsDeleteArgs>(args: Prisma.SelectSubset<T, ResultVersionsDeleteArgs<ExtArgs>>): Prisma.Prisma__ResultVersionsClient<runtime.Types.Result.GetResult<Prisma.$ResultVersionsPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends ResultVersionsUpdateArgs>(args: Prisma.SelectSubset<T, ResultVersionsUpdateArgs<ExtArgs>>): Prisma.Prisma__ResultVersionsClient<runtime.Types.Result.GetResult<Prisma.$ResultVersionsPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends ResultVersionsDeleteManyArgs>(args?: Prisma.SelectSubset<T, ResultVersionsDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends ResultVersionsUpdateManyArgs>(args: Prisma.SelectSubset<T, ResultVersionsUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends ResultVersionsUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, ResultVersionsUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ResultVersionsPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends ResultVersionsUpsertArgs>(args: Prisma.SelectSubset<T, ResultVersionsUpsertArgs<ExtArgs>>): Prisma.Prisma__ResultVersionsClient<runtime.Types.Result.GetResult<Prisma.$ResultVersionsPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends ResultVersionsCountArgs>(args?: Prisma.Subset<T, ResultVersionsCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], ResultVersionsCountAggregateOutputType> : number>;
    aggregate<T extends ResultVersionsAggregateArgs>(args: Prisma.Subset<T, ResultVersionsAggregateArgs>): Prisma.PrismaPromise<GetResultVersionsAggregateType<T>>;
    groupBy<T extends ResultVersionsGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: ResultVersionsGroupByArgs['orderBy'];
    } : {
        orderBy?: ResultVersionsGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, ResultVersionsGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetResultVersionsGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: ResultVersionsFieldRefs;
}
export interface Prisma__ResultVersionsClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    result_id_relation<T extends Prisma.ExamResultsDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.ExamResultsDefaultArgs<ExtArgs>>): Prisma.Prisma__ExamResultsClient<runtime.Types.Result.GetResult<Prisma.$ExamResultsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    previous_version_id_relation<T extends Prisma.ResultVersions$previous_version_id_relationArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.ResultVersions$previous_version_id_relationArgs<ExtArgs>>): Prisma.Prisma__ResultVersionsClient<runtime.Types.Result.GetResult<Prisma.$ResultVersionsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    created_by_relation<T extends Prisma.UsersDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.UsersDefaultArgs<ExtArgs>>): Prisma.Prisma__UsersClient<runtime.Types.Result.GetResult<Prisma.$UsersPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    result_versions_previous_version_id_rel<T extends Prisma.ResultVersions$result_versions_previous_version_id_relArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.ResultVersions$result_versions_previous_version_id_relArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ResultVersionsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface ResultVersionsFieldRefs {
    readonly id: Prisma.FieldRef<"ResultVersions", 'String'>;
    readonly result_id: Prisma.FieldRef<"ResultVersions", 'String'>;
    readonly version: Prisma.FieldRef<"ResultVersions", 'Int'>;
    readonly reason: Prisma.FieldRef<"ResultVersions", 'ResultVersionReason'>;
    readonly mcq_score: Prisma.FieldRef<"ResultVersions", 'Decimal'>;
    readonly essay_score: Prisma.FieldRef<"ResultVersions", 'Decimal'>;
    readonly final_score: Prisma.FieldRef<"ResultVersions", 'Decimal'>;
    readonly previous_version_id: Prisma.FieldRef<"ResultVersions", 'String'>;
    readonly created_by: Prisma.FieldRef<"ResultVersions", 'String'>;
    readonly reason_note: Prisma.FieldRef<"ResultVersions", 'String'>;
    readonly created_at: Prisma.FieldRef<"ResultVersions", 'DateTime'>;
}
export type ResultVersionsFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ResultVersionsSelect<ExtArgs> | null;
    omit?: Prisma.ResultVersionsOmit<ExtArgs> | null;
    include?: Prisma.ResultVersionsInclude<ExtArgs> | null;
    where: Prisma.ResultVersionsWhereUniqueInput;
};
export type ResultVersionsFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ResultVersionsSelect<ExtArgs> | null;
    omit?: Prisma.ResultVersionsOmit<ExtArgs> | null;
    include?: Prisma.ResultVersionsInclude<ExtArgs> | null;
    where: Prisma.ResultVersionsWhereUniqueInput;
};
export type ResultVersionsFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type ResultVersionsFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type ResultVersionsFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type ResultVersionsCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ResultVersionsSelect<ExtArgs> | null;
    omit?: Prisma.ResultVersionsOmit<ExtArgs> | null;
    include?: Prisma.ResultVersionsInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ResultVersionsCreateInput, Prisma.ResultVersionsUncheckedCreateInput>;
};
export type ResultVersionsCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.ResultVersionsCreateManyInput | Prisma.ResultVersionsCreateManyInput[];
    skipDuplicates?: boolean;
};
export type ResultVersionsCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ResultVersionsSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.ResultVersionsOmit<ExtArgs> | null;
    data: Prisma.ResultVersionsCreateManyInput | Prisma.ResultVersionsCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.ResultVersionsIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type ResultVersionsUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ResultVersionsSelect<ExtArgs> | null;
    omit?: Prisma.ResultVersionsOmit<ExtArgs> | null;
    include?: Prisma.ResultVersionsInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ResultVersionsUpdateInput, Prisma.ResultVersionsUncheckedUpdateInput>;
    where: Prisma.ResultVersionsWhereUniqueInput;
};
export type ResultVersionsUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.ResultVersionsUpdateManyMutationInput, Prisma.ResultVersionsUncheckedUpdateManyInput>;
    where?: Prisma.ResultVersionsWhereInput;
    limit?: number;
};
export type ResultVersionsUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ResultVersionsSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.ResultVersionsOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ResultVersionsUpdateManyMutationInput, Prisma.ResultVersionsUncheckedUpdateManyInput>;
    where?: Prisma.ResultVersionsWhereInput;
    limit?: number;
    include?: Prisma.ResultVersionsIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type ResultVersionsUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ResultVersionsSelect<ExtArgs> | null;
    omit?: Prisma.ResultVersionsOmit<ExtArgs> | null;
    include?: Prisma.ResultVersionsInclude<ExtArgs> | null;
    where: Prisma.ResultVersionsWhereUniqueInput;
    create: Prisma.XOR<Prisma.ResultVersionsCreateInput, Prisma.ResultVersionsUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.ResultVersionsUpdateInput, Prisma.ResultVersionsUncheckedUpdateInput>;
};
export type ResultVersionsDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ResultVersionsSelect<ExtArgs> | null;
    omit?: Prisma.ResultVersionsOmit<ExtArgs> | null;
    include?: Prisma.ResultVersionsInclude<ExtArgs> | null;
    where: Prisma.ResultVersionsWhereUniqueInput;
};
export type ResultVersionsDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ResultVersionsWhereInput;
    limit?: number;
};
export type ResultVersions$previous_version_id_relationArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ResultVersionsSelect<ExtArgs> | null;
    omit?: Prisma.ResultVersionsOmit<ExtArgs> | null;
    include?: Prisma.ResultVersionsInclude<ExtArgs> | null;
    where?: Prisma.ResultVersionsWhereInput;
};
export type ResultVersions$result_versions_previous_version_id_relArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type ResultVersionsDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ResultVersionsSelect<ExtArgs> | null;
    omit?: Prisma.ResultVersionsOmit<ExtArgs> | null;
    include?: Prisma.ResultVersionsInclude<ExtArgs> | null;
};
