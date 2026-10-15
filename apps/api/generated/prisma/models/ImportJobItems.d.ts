import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type ImportJobItemsModel = runtime.Types.Result.DefaultSelection<Prisma.$ImportJobItemsPayload>;
export type AggregateImportJobItems = {
    _count: ImportJobItemsCountAggregateOutputType | null;
    _min: ImportJobItemsMinAggregateOutputType | null;
    _max: ImportJobItemsMaxAggregateOutputType | null;
};
export type ImportJobItemsMinAggregateOutputType = {
    id: string | null;
    import_job_id: string | null;
    source_position: string | null;
    status: string | null;
    target_id: string | null;
};
export type ImportJobItemsMaxAggregateOutputType = {
    id: string | null;
    import_job_id: string | null;
    source_position: string | null;
    status: string | null;
    target_id: string | null;
};
export type ImportJobItemsCountAggregateOutputType = {
    id: number;
    import_job_id: number;
    source_position: number;
    raw_data: number;
    status: number;
    target_id: number;
    error_detail: number;
    _all: number;
};
export type ImportJobItemsMinAggregateInputType = {
    id?: true;
    import_job_id?: true;
    source_position?: true;
    status?: true;
    target_id?: true;
};
export type ImportJobItemsMaxAggregateInputType = {
    id?: true;
    import_job_id?: true;
    source_position?: true;
    status?: true;
    target_id?: true;
};
export type ImportJobItemsCountAggregateInputType = {
    id?: true;
    import_job_id?: true;
    source_position?: true;
    raw_data?: true;
    status?: true;
    target_id?: true;
    error_detail?: true;
    _all?: true;
};
export type ImportJobItemsAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ImportJobItemsWhereInput;
    orderBy?: Prisma.ImportJobItemsOrderByWithRelationInput | Prisma.ImportJobItemsOrderByWithRelationInput[];
    cursor?: Prisma.ImportJobItemsWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | ImportJobItemsCountAggregateInputType;
    _min?: ImportJobItemsMinAggregateInputType;
    _max?: ImportJobItemsMaxAggregateInputType;
};
export type GetImportJobItemsAggregateType<T extends ImportJobItemsAggregateArgs> = {
    [P in keyof T & keyof AggregateImportJobItems]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateImportJobItems[P]> : Prisma.GetScalarType<T[P], AggregateImportJobItems[P]>;
};
export type ImportJobItemsGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ImportJobItemsWhereInput;
    orderBy?: Prisma.ImportJobItemsOrderByWithAggregationInput | Prisma.ImportJobItemsOrderByWithAggregationInput[];
    by: Prisma.ImportJobItemsScalarFieldEnum[] | Prisma.ImportJobItemsScalarFieldEnum;
    having?: Prisma.ImportJobItemsScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: ImportJobItemsCountAggregateInputType | true;
    _min?: ImportJobItemsMinAggregateInputType;
    _max?: ImportJobItemsMaxAggregateInputType;
};
export type ImportJobItemsGroupByOutputType = {
    id: string;
    import_job_id: string;
    source_position: string;
    raw_data: runtime.JsonValue | null;
    status: string;
    target_id: string | null;
    error_detail: runtime.JsonValue | null;
    _count: ImportJobItemsCountAggregateOutputType | null;
    _min: ImportJobItemsMinAggregateOutputType | null;
    _max: ImportJobItemsMaxAggregateOutputType | null;
};
export type GetImportJobItemsGroupByPayload<T extends ImportJobItemsGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<ImportJobItemsGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof ImportJobItemsGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], ImportJobItemsGroupByOutputType[P]> : Prisma.GetScalarType<T[P], ImportJobItemsGroupByOutputType[P]>;
}>>;
export type ImportJobItemsWhereInput = {
    AND?: Prisma.ImportJobItemsWhereInput | Prisma.ImportJobItemsWhereInput[];
    OR?: Prisma.ImportJobItemsWhereInput[];
    NOT?: Prisma.ImportJobItemsWhereInput | Prisma.ImportJobItemsWhereInput[];
    id?: Prisma.UuidFilter<"ImportJobItems"> | string;
    import_job_id?: Prisma.UuidFilter<"ImportJobItems"> | string;
    source_position?: Prisma.StringFilter<"ImportJobItems"> | string;
    raw_data?: Prisma.JsonNullableFilter<"ImportJobItems">;
    status?: Prisma.StringFilter<"ImportJobItems"> | string;
    target_id?: Prisma.StringNullableFilter<"ImportJobItems"> | string | null;
    error_detail?: Prisma.JsonNullableFilter<"ImportJobItems">;
    import_job_id_relation?: Prisma.XOR<Prisma.ImportJobsScalarRelationFilter, Prisma.ImportJobsWhereInput>;
};
export type ImportJobItemsOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    import_job_id?: Prisma.SortOrder;
    source_position?: Prisma.SortOrder;
    raw_data?: Prisma.SortOrderInput | Prisma.SortOrder;
    status?: Prisma.SortOrder;
    target_id?: Prisma.SortOrderInput | Prisma.SortOrder;
    error_detail?: Prisma.SortOrderInput | Prisma.SortOrder;
    import_job_id_relation?: Prisma.ImportJobsOrderByWithRelationInput;
};
export type ImportJobItemsWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.ImportJobItemsWhereInput | Prisma.ImportJobItemsWhereInput[];
    OR?: Prisma.ImportJobItemsWhereInput[];
    NOT?: Prisma.ImportJobItemsWhereInput | Prisma.ImportJobItemsWhereInput[];
    import_job_id?: Prisma.UuidFilter<"ImportJobItems"> | string;
    source_position?: Prisma.StringFilter<"ImportJobItems"> | string;
    raw_data?: Prisma.JsonNullableFilter<"ImportJobItems">;
    status?: Prisma.StringFilter<"ImportJobItems"> | string;
    target_id?: Prisma.StringNullableFilter<"ImportJobItems"> | string | null;
    error_detail?: Prisma.JsonNullableFilter<"ImportJobItems">;
    import_job_id_relation?: Prisma.XOR<Prisma.ImportJobsScalarRelationFilter, Prisma.ImportJobsWhereInput>;
}, "id">;
export type ImportJobItemsOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    import_job_id?: Prisma.SortOrder;
    source_position?: Prisma.SortOrder;
    raw_data?: Prisma.SortOrderInput | Prisma.SortOrder;
    status?: Prisma.SortOrder;
    target_id?: Prisma.SortOrderInput | Prisma.SortOrder;
    error_detail?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.ImportJobItemsCountOrderByAggregateInput;
    _max?: Prisma.ImportJobItemsMaxOrderByAggregateInput;
    _min?: Prisma.ImportJobItemsMinOrderByAggregateInput;
};
export type ImportJobItemsScalarWhereWithAggregatesInput = {
    AND?: Prisma.ImportJobItemsScalarWhereWithAggregatesInput | Prisma.ImportJobItemsScalarWhereWithAggregatesInput[];
    OR?: Prisma.ImportJobItemsScalarWhereWithAggregatesInput[];
    NOT?: Prisma.ImportJobItemsScalarWhereWithAggregatesInput | Prisma.ImportJobItemsScalarWhereWithAggregatesInput[];
    id?: Prisma.UuidWithAggregatesFilter<"ImportJobItems"> | string;
    import_job_id?: Prisma.UuidWithAggregatesFilter<"ImportJobItems"> | string;
    source_position?: Prisma.StringWithAggregatesFilter<"ImportJobItems"> | string;
    raw_data?: Prisma.JsonNullableWithAggregatesFilter<"ImportJobItems">;
    status?: Prisma.StringWithAggregatesFilter<"ImportJobItems"> | string;
    target_id?: Prisma.StringNullableWithAggregatesFilter<"ImportJobItems"> | string | null;
    error_detail?: Prisma.JsonNullableWithAggregatesFilter<"ImportJobItems">;
};
export type ImportJobItemsCreateInput = {
    id?: string;
    source_position: string;
    raw_data?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    status: string;
    target_id?: string | null;
    error_detail?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    import_job_id_relation: Prisma.ImportJobsCreateNestedOneWithoutImport_job_items_import_job_id_relInput;
};
export type ImportJobItemsUncheckedCreateInput = {
    id?: string;
    import_job_id: string;
    source_position: string;
    raw_data?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    status: string;
    target_id?: string | null;
    error_detail?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
};
export type ImportJobItemsUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    source_position?: Prisma.StringFieldUpdateOperationsInput | string;
    raw_data?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    target_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    error_detail?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    import_job_id_relation?: Prisma.ImportJobsUpdateOneRequiredWithoutImport_job_items_import_job_id_relNestedInput;
};
export type ImportJobItemsUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    import_job_id?: Prisma.StringFieldUpdateOperationsInput | string;
    source_position?: Prisma.StringFieldUpdateOperationsInput | string;
    raw_data?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    target_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    error_detail?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
};
export type ImportJobItemsCreateManyInput = {
    id?: string;
    import_job_id: string;
    source_position: string;
    raw_data?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    status: string;
    target_id?: string | null;
    error_detail?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
};
export type ImportJobItemsUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    source_position?: Prisma.StringFieldUpdateOperationsInput | string;
    raw_data?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    target_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    error_detail?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
};
export type ImportJobItemsUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    import_job_id?: Prisma.StringFieldUpdateOperationsInput | string;
    source_position?: Prisma.StringFieldUpdateOperationsInput | string;
    raw_data?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    target_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    error_detail?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
};
export type ImportJobItemsListRelationFilter = {
    every?: Prisma.ImportJobItemsWhereInput;
    some?: Prisma.ImportJobItemsWhereInput;
    none?: Prisma.ImportJobItemsWhereInput;
};
export type ImportJobItemsOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type ImportJobItemsCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    import_job_id?: Prisma.SortOrder;
    source_position?: Prisma.SortOrder;
    raw_data?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    target_id?: Prisma.SortOrder;
    error_detail?: Prisma.SortOrder;
};
export type ImportJobItemsMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    import_job_id?: Prisma.SortOrder;
    source_position?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    target_id?: Prisma.SortOrder;
};
export type ImportJobItemsMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    import_job_id?: Prisma.SortOrder;
    source_position?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    target_id?: Prisma.SortOrder;
};
export type ImportJobItemsCreateNestedManyWithoutImport_job_id_relationInput = {
    create?: Prisma.XOR<Prisma.ImportJobItemsCreateWithoutImport_job_id_relationInput, Prisma.ImportJobItemsUncheckedCreateWithoutImport_job_id_relationInput> | Prisma.ImportJobItemsCreateWithoutImport_job_id_relationInput[] | Prisma.ImportJobItemsUncheckedCreateWithoutImport_job_id_relationInput[];
    connectOrCreate?: Prisma.ImportJobItemsCreateOrConnectWithoutImport_job_id_relationInput | Prisma.ImportJobItemsCreateOrConnectWithoutImport_job_id_relationInput[];
    createMany?: Prisma.ImportJobItemsCreateManyImport_job_id_relationInputEnvelope;
    connect?: Prisma.ImportJobItemsWhereUniqueInput | Prisma.ImportJobItemsWhereUniqueInput[];
};
export type ImportJobItemsUncheckedCreateNestedManyWithoutImport_job_id_relationInput = {
    create?: Prisma.XOR<Prisma.ImportJobItemsCreateWithoutImport_job_id_relationInput, Prisma.ImportJobItemsUncheckedCreateWithoutImport_job_id_relationInput> | Prisma.ImportJobItemsCreateWithoutImport_job_id_relationInput[] | Prisma.ImportJobItemsUncheckedCreateWithoutImport_job_id_relationInput[];
    connectOrCreate?: Prisma.ImportJobItemsCreateOrConnectWithoutImport_job_id_relationInput | Prisma.ImportJobItemsCreateOrConnectWithoutImport_job_id_relationInput[];
    createMany?: Prisma.ImportJobItemsCreateManyImport_job_id_relationInputEnvelope;
    connect?: Prisma.ImportJobItemsWhereUniqueInput | Prisma.ImportJobItemsWhereUniqueInput[];
};
export type ImportJobItemsUpdateManyWithoutImport_job_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.ImportJobItemsCreateWithoutImport_job_id_relationInput, Prisma.ImportJobItemsUncheckedCreateWithoutImport_job_id_relationInput> | Prisma.ImportJobItemsCreateWithoutImport_job_id_relationInput[] | Prisma.ImportJobItemsUncheckedCreateWithoutImport_job_id_relationInput[];
    connectOrCreate?: Prisma.ImportJobItemsCreateOrConnectWithoutImport_job_id_relationInput | Prisma.ImportJobItemsCreateOrConnectWithoutImport_job_id_relationInput[];
    upsert?: Prisma.ImportJobItemsUpsertWithWhereUniqueWithoutImport_job_id_relationInput | Prisma.ImportJobItemsUpsertWithWhereUniqueWithoutImport_job_id_relationInput[];
    createMany?: Prisma.ImportJobItemsCreateManyImport_job_id_relationInputEnvelope;
    set?: Prisma.ImportJobItemsWhereUniqueInput | Prisma.ImportJobItemsWhereUniqueInput[];
    disconnect?: Prisma.ImportJobItemsWhereUniqueInput | Prisma.ImportJobItemsWhereUniqueInput[];
    delete?: Prisma.ImportJobItemsWhereUniqueInput | Prisma.ImportJobItemsWhereUniqueInput[];
    connect?: Prisma.ImportJobItemsWhereUniqueInput | Prisma.ImportJobItemsWhereUniqueInput[];
    update?: Prisma.ImportJobItemsUpdateWithWhereUniqueWithoutImport_job_id_relationInput | Prisma.ImportJobItemsUpdateWithWhereUniqueWithoutImport_job_id_relationInput[];
    updateMany?: Prisma.ImportJobItemsUpdateManyWithWhereWithoutImport_job_id_relationInput | Prisma.ImportJobItemsUpdateManyWithWhereWithoutImport_job_id_relationInput[];
    deleteMany?: Prisma.ImportJobItemsScalarWhereInput | Prisma.ImportJobItemsScalarWhereInput[];
};
export type ImportJobItemsUncheckedUpdateManyWithoutImport_job_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.ImportJobItemsCreateWithoutImport_job_id_relationInput, Prisma.ImportJobItemsUncheckedCreateWithoutImport_job_id_relationInput> | Prisma.ImportJobItemsCreateWithoutImport_job_id_relationInput[] | Prisma.ImportJobItemsUncheckedCreateWithoutImport_job_id_relationInput[];
    connectOrCreate?: Prisma.ImportJobItemsCreateOrConnectWithoutImport_job_id_relationInput | Prisma.ImportJobItemsCreateOrConnectWithoutImport_job_id_relationInput[];
    upsert?: Prisma.ImportJobItemsUpsertWithWhereUniqueWithoutImport_job_id_relationInput | Prisma.ImportJobItemsUpsertWithWhereUniqueWithoutImport_job_id_relationInput[];
    createMany?: Prisma.ImportJobItemsCreateManyImport_job_id_relationInputEnvelope;
    set?: Prisma.ImportJobItemsWhereUniqueInput | Prisma.ImportJobItemsWhereUniqueInput[];
    disconnect?: Prisma.ImportJobItemsWhereUniqueInput | Prisma.ImportJobItemsWhereUniqueInput[];
    delete?: Prisma.ImportJobItemsWhereUniqueInput | Prisma.ImportJobItemsWhereUniqueInput[];
    connect?: Prisma.ImportJobItemsWhereUniqueInput | Prisma.ImportJobItemsWhereUniqueInput[];
    update?: Prisma.ImportJobItemsUpdateWithWhereUniqueWithoutImport_job_id_relationInput | Prisma.ImportJobItemsUpdateWithWhereUniqueWithoutImport_job_id_relationInput[];
    updateMany?: Prisma.ImportJobItemsUpdateManyWithWhereWithoutImport_job_id_relationInput | Prisma.ImportJobItemsUpdateManyWithWhereWithoutImport_job_id_relationInput[];
    deleteMany?: Prisma.ImportJobItemsScalarWhereInput | Prisma.ImportJobItemsScalarWhereInput[];
};
export type ImportJobItemsCreateWithoutImport_job_id_relationInput = {
    id?: string;
    source_position: string;
    raw_data?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    status: string;
    target_id?: string | null;
    error_detail?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
};
export type ImportJobItemsUncheckedCreateWithoutImport_job_id_relationInput = {
    id?: string;
    source_position: string;
    raw_data?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    status: string;
    target_id?: string | null;
    error_detail?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
};
export type ImportJobItemsCreateOrConnectWithoutImport_job_id_relationInput = {
    where: Prisma.ImportJobItemsWhereUniqueInput;
    create: Prisma.XOR<Prisma.ImportJobItemsCreateWithoutImport_job_id_relationInput, Prisma.ImportJobItemsUncheckedCreateWithoutImport_job_id_relationInput>;
};
export type ImportJobItemsCreateManyImport_job_id_relationInputEnvelope = {
    data: Prisma.ImportJobItemsCreateManyImport_job_id_relationInput | Prisma.ImportJobItemsCreateManyImport_job_id_relationInput[];
    skipDuplicates?: boolean;
};
export type ImportJobItemsUpsertWithWhereUniqueWithoutImport_job_id_relationInput = {
    where: Prisma.ImportJobItemsWhereUniqueInput;
    update: Prisma.XOR<Prisma.ImportJobItemsUpdateWithoutImport_job_id_relationInput, Prisma.ImportJobItemsUncheckedUpdateWithoutImport_job_id_relationInput>;
    create: Prisma.XOR<Prisma.ImportJobItemsCreateWithoutImport_job_id_relationInput, Prisma.ImportJobItemsUncheckedCreateWithoutImport_job_id_relationInput>;
};
export type ImportJobItemsUpdateWithWhereUniqueWithoutImport_job_id_relationInput = {
    where: Prisma.ImportJobItemsWhereUniqueInput;
    data: Prisma.XOR<Prisma.ImportJobItemsUpdateWithoutImport_job_id_relationInput, Prisma.ImportJobItemsUncheckedUpdateWithoutImport_job_id_relationInput>;
};
export type ImportJobItemsUpdateManyWithWhereWithoutImport_job_id_relationInput = {
    where: Prisma.ImportJobItemsScalarWhereInput;
    data: Prisma.XOR<Prisma.ImportJobItemsUpdateManyMutationInput, Prisma.ImportJobItemsUncheckedUpdateManyWithoutImport_job_id_relationInput>;
};
export type ImportJobItemsScalarWhereInput = {
    AND?: Prisma.ImportJobItemsScalarWhereInput | Prisma.ImportJobItemsScalarWhereInput[];
    OR?: Prisma.ImportJobItemsScalarWhereInput[];
    NOT?: Prisma.ImportJobItemsScalarWhereInput | Prisma.ImportJobItemsScalarWhereInput[];
    id?: Prisma.UuidFilter<"ImportJobItems"> | string;
    import_job_id?: Prisma.UuidFilter<"ImportJobItems"> | string;
    source_position?: Prisma.StringFilter<"ImportJobItems"> | string;
    raw_data?: Prisma.JsonNullableFilter<"ImportJobItems">;
    status?: Prisma.StringFilter<"ImportJobItems"> | string;
    target_id?: Prisma.StringNullableFilter<"ImportJobItems"> | string | null;
    error_detail?: Prisma.JsonNullableFilter<"ImportJobItems">;
};
export type ImportJobItemsCreateManyImport_job_id_relationInput = {
    id?: string;
    source_position: string;
    raw_data?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    status: string;
    target_id?: string | null;
    error_detail?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
};
export type ImportJobItemsUpdateWithoutImport_job_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    source_position?: Prisma.StringFieldUpdateOperationsInput | string;
    raw_data?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    target_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    error_detail?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
};
export type ImportJobItemsUncheckedUpdateWithoutImport_job_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    source_position?: Prisma.StringFieldUpdateOperationsInput | string;
    raw_data?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    target_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    error_detail?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
};
export type ImportJobItemsUncheckedUpdateManyWithoutImport_job_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    source_position?: Prisma.StringFieldUpdateOperationsInput | string;
    raw_data?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    target_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    error_detail?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
};
export type ImportJobItemsSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    import_job_id?: boolean;
    source_position?: boolean;
    raw_data?: boolean;
    status?: boolean;
    target_id?: boolean;
    error_detail?: boolean;
    import_job_id_relation?: boolean | Prisma.ImportJobsDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["importJobItems"]>;
export type ImportJobItemsSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    import_job_id?: boolean;
    source_position?: boolean;
    raw_data?: boolean;
    status?: boolean;
    target_id?: boolean;
    error_detail?: boolean;
    import_job_id_relation?: boolean | Prisma.ImportJobsDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["importJobItems"]>;
export type ImportJobItemsSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    import_job_id?: boolean;
    source_position?: boolean;
    raw_data?: boolean;
    status?: boolean;
    target_id?: boolean;
    error_detail?: boolean;
    import_job_id_relation?: boolean | Prisma.ImportJobsDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["importJobItems"]>;
export type ImportJobItemsSelectScalar = {
    id?: boolean;
    import_job_id?: boolean;
    source_position?: boolean;
    raw_data?: boolean;
    status?: boolean;
    target_id?: boolean;
    error_detail?: boolean;
};
export type ImportJobItemsOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "import_job_id" | "source_position" | "raw_data" | "status" | "target_id" | "error_detail", ExtArgs["result"]["importJobItems"]>;
export type ImportJobItemsInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    import_job_id_relation?: boolean | Prisma.ImportJobsDefaultArgs<ExtArgs>;
};
export type ImportJobItemsIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    import_job_id_relation?: boolean | Prisma.ImportJobsDefaultArgs<ExtArgs>;
};
export type ImportJobItemsIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    import_job_id_relation?: boolean | Prisma.ImportJobsDefaultArgs<ExtArgs>;
};
export type $ImportJobItemsPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "ImportJobItems";
    objects: {
        import_job_id_relation: Prisma.$ImportJobsPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        import_job_id: string;
        source_position: string;
        raw_data: runtime.JsonValue | null;
        status: string;
        target_id: string | null;
        error_detail: runtime.JsonValue | null;
    }, ExtArgs["result"]["importJobItems"]>;
    composites: {};
};
export type ImportJobItemsGetPayload<S extends boolean | null | undefined | ImportJobItemsDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$ImportJobItemsPayload, S>;
export type ImportJobItemsCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<ImportJobItemsFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: ImportJobItemsCountAggregateInputType | true;
};
export interface ImportJobItemsDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['ImportJobItems'];
        meta: {
            name: 'ImportJobItems';
        };
    };
    findUnique<T extends ImportJobItemsFindUniqueArgs>(args: Prisma.SelectSubset<T, ImportJobItemsFindUniqueArgs<ExtArgs>>): Prisma.Prisma__ImportJobItemsClient<runtime.Types.Result.GetResult<Prisma.$ImportJobItemsPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends ImportJobItemsFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, ImportJobItemsFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__ImportJobItemsClient<runtime.Types.Result.GetResult<Prisma.$ImportJobItemsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends ImportJobItemsFindFirstArgs>(args?: Prisma.SelectSubset<T, ImportJobItemsFindFirstArgs<ExtArgs>>): Prisma.Prisma__ImportJobItemsClient<runtime.Types.Result.GetResult<Prisma.$ImportJobItemsPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends ImportJobItemsFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, ImportJobItemsFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__ImportJobItemsClient<runtime.Types.Result.GetResult<Prisma.$ImportJobItemsPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends ImportJobItemsFindManyArgs>(args?: Prisma.SelectSubset<T, ImportJobItemsFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ImportJobItemsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends ImportJobItemsCreateArgs>(args: Prisma.SelectSubset<T, ImportJobItemsCreateArgs<ExtArgs>>): Prisma.Prisma__ImportJobItemsClient<runtime.Types.Result.GetResult<Prisma.$ImportJobItemsPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends ImportJobItemsCreateManyArgs>(args?: Prisma.SelectSubset<T, ImportJobItemsCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends ImportJobItemsCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, ImportJobItemsCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ImportJobItemsPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends ImportJobItemsDeleteArgs>(args: Prisma.SelectSubset<T, ImportJobItemsDeleteArgs<ExtArgs>>): Prisma.Prisma__ImportJobItemsClient<runtime.Types.Result.GetResult<Prisma.$ImportJobItemsPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends ImportJobItemsUpdateArgs>(args: Prisma.SelectSubset<T, ImportJobItemsUpdateArgs<ExtArgs>>): Prisma.Prisma__ImportJobItemsClient<runtime.Types.Result.GetResult<Prisma.$ImportJobItemsPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends ImportJobItemsDeleteManyArgs>(args?: Prisma.SelectSubset<T, ImportJobItemsDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends ImportJobItemsUpdateManyArgs>(args: Prisma.SelectSubset<T, ImportJobItemsUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends ImportJobItemsUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, ImportJobItemsUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ImportJobItemsPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends ImportJobItemsUpsertArgs>(args: Prisma.SelectSubset<T, ImportJobItemsUpsertArgs<ExtArgs>>): Prisma.Prisma__ImportJobItemsClient<runtime.Types.Result.GetResult<Prisma.$ImportJobItemsPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends ImportJobItemsCountArgs>(args?: Prisma.Subset<T, ImportJobItemsCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], ImportJobItemsCountAggregateOutputType> : number>;
    aggregate<T extends ImportJobItemsAggregateArgs>(args: Prisma.Subset<T, ImportJobItemsAggregateArgs>): Prisma.PrismaPromise<GetImportJobItemsAggregateType<T>>;
    groupBy<T extends ImportJobItemsGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: ImportJobItemsGroupByArgs['orderBy'];
    } : {
        orderBy?: ImportJobItemsGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, ImportJobItemsGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetImportJobItemsGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: ImportJobItemsFieldRefs;
}
export interface Prisma__ImportJobItemsClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    import_job_id_relation<T extends Prisma.ImportJobsDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.ImportJobsDefaultArgs<ExtArgs>>): Prisma.Prisma__ImportJobsClient<runtime.Types.Result.GetResult<Prisma.$ImportJobsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface ImportJobItemsFieldRefs {
    readonly id: Prisma.FieldRef<"ImportJobItems", 'String'>;
    readonly import_job_id: Prisma.FieldRef<"ImportJobItems", 'String'>;
    readonly source_position: Prisma.FieldRef<"ImportJobItems", 'String'>;
    readonly raw_data: Prisma.FieldRef<"ImportJobItems", 'Json'>;
    readonly status: Prisma.FieldRef<"ImportJobItems", 'String'>;
    readonly target_id: Prisma.FieldRef<"ImportJobItems", 'String'>;
    readonly error_detail: Prisma.FieldRef<"ImportJobItems", 'Json'>;
}
export type ImportJobItemsFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ImportJobItemsSelect<ExtArgs> | null;
    omit?: Prisma.ImportJobItemsOmit<ExtArgs> | null;
    include?: Prisma.ImportJobItemsInclude<ExtArgs> | null;
    where: Prisma.ImportJobItemsWhereUniqueInput;
};
export type ImportJobItemsFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ImportJobItemsSelect<ExtArgs> | null;
    omit?: Prisma.ImportJobItemsOmit<ExtArgs> | null;
    include?: Prisma.ImportJobItemsInclude<ExtArgs> | null;
    where: Prisma.ImportJobItemsWhereUniqueInput;
};
export type ImportJobItemsFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ImportJobItemsSelect<ExtArgs> | null;
    omit?: Prisma.ImportJobItemsOmit<ExtArgs> | null;
    include?: Prisma.ImportJobItemsInclude<ExtArgs> | null;
    where?: Prisma.ImportJobItemsWhereInput;
    orderBy?: Prisma.ImportJobItemsOrderByWithRelationInput | Prisma.ImportJobItemsOrderByWithRelationInput[];
    cursor?: Prisma.ImportJobItemsWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ImportJobItemsScalarFieldEnum | Prisma.ImportJobItemsScalarFieldEnum[];
};
export type ImportJobItemsFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ImportJobItemsSelect<ExtArgs> | null;
    omit?: Prisma.ImportJobItemsOmit<ExtArgs> | null;
    include?: Prisma.ImportJobItemsInclude<ExtArgs> | null;
    where?: Prisma.ImportJobItemsWhereInput;
    orderBy?: Prisma.ImportJobItemsOrderByWithRelationInput | Prisma.ImportJobItemsOrderByWithRelationInput[];
    cursor?: Prisma.ImportJobItemsWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ImportJobItemsScalarFieldEnum | Prisma.ImportJobItemsScalarFieldEnum[];
};
export type ImportJobItemsFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ImportJobItemsSelect<ExtArgs> | null;
    omit?: Prisma.ImportJobItemsOmit<ExtArgs> | null;
    include?: Prisma.ImportJobItemsInclude<ExtArgs> | null;
    where?: Prisma.ImportJobItemsWhereInput;
    orderBy?: Prisma.ImportJobItemsOrderByWithRelationInput | Prisma.ImportJobItemsOrderByWithRelationInput[];
    cursor?: Prisma.ImportJobItemsWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ImportJobItemsScalarFieldEnum | Prisma.ImportJobItemsScalarFieldEnum[];
};
export type ImportJobItemsCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ImportJobItemsSelect<ExtArgs> | null;
    omit?: Prisma.ImportJobItemsOmit<ExtArgs> | null;
    include?: Prisma.ImportJobItemsInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ImportJobItemsCreateInput, Prisma.ImportJobItemsUncheckedCreateInput>;
};
export type ImportJobItemsCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.ImportJobItemsCreateManyInput | Prisma.ImportJobItemsCreateManyInput[];
    skipDuplicates?: boolean;
};
export type ImportJobItemsCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ImportJobItemsSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.ImportJobItemsOmit<ExtArgs> | null;
    data: Prisma.ImportJobItemsCreateManyInput | Prisma.ImportJobItemsCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.ImportJobItemsIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type ImportJobItemsUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ImportJobItemsSelect<ExtArgs> | null;
    omit?: Prisma.ImportJobItemsOmit<ExtArgs> | null;
    include?: Prisma.ImportJobItemsInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ImportJobItemsUpdateInput, Prisma.ImportJobItemsUncheckedUpdateInput>;
    where: Prisma.ImportJobItemsWhereUniqueInput;
};
export type ImportJobItemsUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.ImportJobItemsUpdateManyMutationInput, Prisma.ImportJobItemsUncheckedUpdateManyInput>;
    where?: Prisma.ImportJobItemsWhereInput;
    limit?: number;
};
export type ImportJobItemsUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ImportJobItemsSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.ImportJobItemsOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ImportJobItemsUpdateManyMutationInput, Prisma.ImportJobItemsUncheckedUpdateManyInput>;
    where?: Prisma.ImportJobItemsWhereInput;
    limit?: number;
    include?: Prisma.ImportJobItemsIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type ImportJobItemsUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ImportJobItemsSelect<ExtArgs> | null;
    omit?: Prisma.ImportJobItemsOmit<ExtArgs> | null;
    include?: Prisma.ImportJobItemsInclude<ExtArgs> | null;
    where: Prisma.ImportJobItemsWhereUniqueInput;
    create: Prisma.XOR<Prisma.ImportJobItemsCreateInput, Prisma.ImportJobItemsUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.ImportJobItemsUpdateInput, Prisma.ImportJobItemsUncheckedUpdateInput>;
};
export type ImportJobItemsDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ImportJobItemsSelect<ExtArgs> | null;
    omit?: Prisma.ImportJobItemsOmit<ExtArgs> | null;
    include?: Prisma.ImportJobItemsInclude<ExtArgs> | null;
    where: Prisma.ImportJobItemsWhereUniqueInput;
};
export type ImportJobItemsDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ImportJobItemsWhereInput;
    limit?: number;
};
export type ImportJobItemsDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ImportJobItemsSelect<ExtArgs> | null;
    omit?: Prisma.ImportJobItemsOmit<ExtArgs> | null;
    include?: Prisma.ImportJobItemsInclude<ExtArgs> | null;
};
