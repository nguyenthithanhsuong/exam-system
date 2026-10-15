import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type QuestionImportSourcesModel = runtime.Types.Result.DefaultSelection<Prisma.$QuestionImportSourcesPayload>;
export type AggregateQuestionImportSources = {
    _count: QuestionImportSourcesCountAggregateOutputType | null;
    _min: QuestionImportSourcesMinAggregateOutputType | null;
    _max: QuestionImportSourcesMaxAggregateOutputType | null;
};
export type QuestionImportSourcesMinAggregateOutputType = {
    id: string | null;
    question_id: string | null;
    import_job_id: string | null;
    fingerprint: string | null;
    source_identifier: string | null;
};
export type QuestionImportSourcesMaxAggregateOutputType = {
    id: string | null;
    question_id: string | null;
    import_job_id: string | null;
    fingerprint: string | null;
    source_identifier: string | null;
};
export type QuestionImportSourcesCountAggregateOutputType = {
    id: number;
    question_id: number;
    import_job_id: number;
    fingerprint: number;
    source_identifier: number;
    _all: number;
};
export type QuestionImportSourcesMinAggregateInputType = {
    id?: true;
    question_id?: true;
    import_job_id?: true;
    fingerprint?: true;
    source_identifier?: true;
};
export type QuestionImportSourcesMaxAggregateInputType = {
    id?: true;
    question_id?: true;
    import_job_id?: true;
    fingerprint?: true;
    source_identifier?: true;
};
export type QuestionImportSourcesCountAggregateInputType = {
    id?: true;
    question_id?: true;
    import_job_id?: true;
    fingerprint?: true;
    source_identifier?: true;
    _all?: true;
};
export type QuestionImportSourcesAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.QuestionImportSourcesWhereInput;
    orderBy?: Prisma.QuestionImportSourcesOrderByWithRelationInput | Prisma.QuestionImportSourcesOrderByWithRelationInput[];
    cursor?: Prisma.QuestionImportSourcesWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | QuestionImportSourcesCountAggregateInputType;
    _min?: QuestionImportSourcesMinAggregateInputType;
    _max?: QuestionImportSourcesMaxAggregateInputType;
};
export type GetQuestionImportSourcesAggregateType<T extends QuestionImportSourcesAggregateArgs> = {
    [P in keyof T & keyof AggregateQuestionImportSources]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateQuestionImportSources[P]> : Prisma.GetScalarType<T[P], AggregateQuestionImportSources[P]>;
};
export type QuestionImportSourcesGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.QuestionImportSourcesWhereInput;
    orderBy?: Prisma.QuestionImportSourcesOrderByWithAggregationInput | Prisma.QuestionImportSourcesOrderByWithAggregationInput[];
    by: Prisma.QuestionImportSourcesScalarFieldEnum[] | Prisma.QuestionImportSourcesScalarFieldEnum;
    having?: Prisma.QuestionImportSourcesScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: QuestionImportSourcesCountAggregateInputType | true;
    _min?: QuestionImportSourcesMinAggregateInputType;
    _max?: QuestionImportSourcesMaxAggregateInputType;
};
export type QuestionImportSourcesGroupByOutputType = {
    id: string;
    question_id: string;
    import_job_id: string;
    fingerprint: string;
    source_identifier: string | null;
    _count: QuestionImportSourcesCountAggregateOutputType | null;
    _min: QuestionImportSourcesMinAggregateOutputType | null;
    _max: QuestionImportSourcesMaxAggregateOutputType | null;
};
export type GetQuestionImportSourcesGroupByPayload<T extends QuestionImportSourcesGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<QuestionImportSourcesGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof QuestionImportSourcesGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], QuestionImportSourcesGroupByOutputType[P]> : Prisma.GetScalarType<T[P], QuestionImportSourcesGroupByOutputType[P]>;
}>>;
export type QuestionImportSourcesWhereInput = {
    AND?: Prisma.QuestionImportSourcesWhereInput | Prisma.QuestionImportSourcesWhereInput[];
    OR?: Prisma.QuestionImportSourcesWhereInput[];
    NOT?: Prisma.QuestionImportSourcesWhereInput | Prisma.QuestionImportSourcesWhereInput[];
    id?: Prisma.UuidFilter<"QuestionImportSources"> | string;
    question_id?: Prisma.UuidFilter<"QuestionImportSources"> | string;
    import_job_id?: Prisma.UuidFilter<"QuestionImportSources"> | string;
    fingerprint?: Prisma.StringFilter<"QuestionImportSources"> | string;
    source_identifier?: Prisma.StringNullableFilter<"QuestionImportSources"> | string | null;
    question_id_relation?: Prisma.XOR<Prisma.QuestionsScalarRelationFilter, Prisma.QuestionsWhereInput>;
    import_job_id_relation?: Prisma.XOR<Prisma.ImportJobsScalarRelationFilter, Prisma.ImportJobsWhereInput>;
};
export type QuestionImportSourcesOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    question_id?: Prisma.SortOrder;
    import_job_id?: Prisma.SortOrder;
    fingerprint?: Prisma.SortOrder;
    source_identifier?: Prisma.SortOrderInput | Prisma.SortOrder;
    question_id_relation?: Prisma.QuestionsOrderByWithRelationInput;
    import_job_id_relation?: Prisma.ImportJobsOrderByWithRelationInput;
};
export type QuestionImportSourcesWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.QuestionImportSourcesWhereInput | Prisma.QuestionImportSourcesWhereInput[];
    OR?: Prisma.QuestionImportSourcesWhereInput[];
    NOT?: Prisma.QuestionImportSourcesWhereInput | Prisma.QuestionImportSourcesWhereInput[];
    question_id?: Prisma.UuidFilter<"QuestionImportSources"> | string;
    import_job_id?: Prisma.UuidFilter<"QuestionImportSources"> | string;
    fingerprint?: Prisma.StringFilter<"QuestionImportSources"> | string;
    source_identifier?: Prisma.StringNullableFilter<"QuestionImportSources"> | string | null;
    question_id_relation?: Prisma.XOR<Prisma.QuestionsScalarRelationFilter, Prisma.QuestionsWhereInput>;
    import_job_id_relation?: Prisma.XOR<Prisma.ImportJobsScalarRelationFilter, Prisma.ImportJobsWhereInput>;
}, "id">;
export type QuestionImportSourcesOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    question_id?: Prisma.SortOrder;
    import_job_id?: Prisma.SortOrder;
    fingerprint?: Prisma.SortOrder;
    source_identifier?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.QuestionImportSourcesCountOrderByAggregateInput;
    _max?: Prisma.QuestionImportSourcesMaxOrderByAggregateInput;
    _min?: Prisma.QuestionImportSourcesMinOrderByAggregateInput;
};
export type QuestionImportSourcesScalarWhereWithAggregatesInput = {
    AND?: Prisma.QuestionImportSourcesScalarWhereWithAggregatesInput | Prisma.QuestionImportSourcesScalarWhereWithAggregatesInput[];
    OR?: Prisma.QuestionImportSourcesScalarWhereWithAggregatesInput[];
    NOT?: Prisma.QuestionImportSourcesScalarWhereWithAggregatesInput | Prisma.QuestionImportSourcesScalarWhereWithAggregatesInput[];
    id?: Prisma.UuidWithAggregatesFilter<"QuestionImportSources"> | string;
    question_id?: Prisma.UuidWithAggregatesFilter<"QuestionImportSources"> | string;
    import_job_id?: Prisma.UuidWithAggregatesFilter<"QuestionImportSources"> | string;
    fingerprint?: Prisma.StringWithAggregatesFilter<"QuestionImportSources"> | string;
    source_identifier?: Prisma.StringNullableWithAggregatesFilter<"QuestionImportSources"> | string | null;
};
export type QuestionImportSourcesCreateInput = {
    id?: string;
    fingerprint: string;
    source_identifier?: string | null;
    question_id_relation: Prisma.QuestionsCreateNestedOneWithoutQuestion_import_sources_question_id_relInput;
    import_job_id_relation: Prisma.ImportJobsCreateNestedOneWithoutQuestion_import_sources_import_job_id_relInput;
};
export type QuestionImportSourcesUncheckedCreateInput = {
    id?: string;
    question_id: string;
    import_job_id: string;
    fingerprint: string;
    source_identifier?: string | null;
};
export type QuestionImportSourcesUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    fingerprint?: Prisma.StringFieldUpdateOperationsInput | string;
    source_identifier?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    question_id_relation?: Prisma.QuestionsUpdateOneRequiredWithoutQuestion_import_sources_question_id_relNestedInput;
    import_job_id_relation?: Prisma.ImportJobsUpdateOneRequiredWithoutQuestion_import_sources_import_job_id_relNestedInput;
};
export type QuestionImportSourcesUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    question_id?: Prisma.StringFieldUpdateOperationsInput | string;
    import_job_id?: Prisma.StringFieldUpdateOperationsInput | string;
    fingerprint?: Prisma.StringFieldUpdateOperationsInput | string;
    source_identifier?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type QuestionImportSourcesCreateManyInput = {
    id?: string;
    question_id: string;
    import_job_id: string;
    fingerprint: string;
    source_identifier?: string | null;
};
export type QuestionImportSourcesUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    fingerprint?: Prisma.StringFieldUpdateOperationsInput | string;
    source_identifier?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type QuestionImportSourcesUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    question_id?: Prisma.StringFieldUpdateOperationsInput | string;
    import_job_id?: Prisma.StringFieldUpdateOperationsInput | string;
    fingerprint?: Prisma.StringFieldUpdateOperationsInput | string;
    source_identifier?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type QuestionImportSourcesListRelationFilter = {
    every?: Prisma.QuestionImportSourcesWhereInput;
    some?: Prisma.QuestionImportSourcesWhereInput;
    none?: Prisma.QuestionImportSourcesWhereInput;
};
export type QuestionImportSourcesOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type QuestionImportSourcesCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    question_id?: Prisma.SortOrder;
    import_job_id?: Prisma.SortOrder;
    fingerprint?: Prisma.SortOrder;
    source_identifier?: Prisma.SortOrder;
};
export type QuestionImportSourcesMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    question_id?: Prisma.SortOrder;
    import_job_id?: Prisma.SortOrder;
    fingerprint?: Prisma.SortOrder;
    source_identifier?: Prisma.SortOrder;
};
export type QuestionImportSourcesMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    question_id?: Prisma.SortOrder;
    import_job_id?: Prisma.SortOrder;
    fingerprint?: Prisma.SortOrder;
    source_identifier?: Prisma.SortOrder;
};
export type QuestionImportSourcesCreateNestedManyWithoutImport_job_id_relationInput = {
    create?: Prisma.XOR<Prisma.QuestionImportSourcesCreateWithoutImport_job_id_relationInput, Prisma.QuestionImportSourcesUncheckedCreateWithoutImport_job_id_relationInput> | Prisma.QuestionImportSourcesCreateWithoutImport_job_id_relationInput[] | Prisma.QuestionImportSourcesUncheckedCreateWithoutImport_job_id_relationInput[];
    connectOrCreate?: Prisma.QuestionImportSourcesCreateOrConnectWithoutImport_job_id_relationInput | Prisma.QuestionImportSourcesCreateOrConnectWithoutImport_job_id_relationInput[];
    createMany?: Prisma.QuestionImportSourcesCreateManyImport_job_id_relationInputEnvelope;
    connect?: Prisma.QuestionImportSourcesWhereUniqueInput | Prisma.QuestionImportSourcesWhereUniqueInput[];
};
export type QuestionImportSourcesUncheckedCreateNestedManyWithoutImport_job_id_relationInput = {
    create?: Prisma.XOR<Prisma.QuestionImportSourcesCreateWithoutImport_job_id_relationInput, Prisma.QuestionImportSourcesUncheckedCreateWithoutImport_job_id_relationInput> | Prisma.QuestionImportSourcesCreateWithoutImport_job_id_relationInput[] | Prisma.QuestionImportSourcesUncheckedCreateWithoutImport_job_id_relationInput[];
    connectOrCreate?: Prisma.QuestionImportSourcesCreateOrConnectWithoutImport_job_id_relationInput | Prisma.QuestionImportSourcesCreateOrConnectWithoutImport_job_id_relationInput[];
    createMany?: Prisma.QuestionImportSourcesCreateManyImport_job_id_relationInputEnvelope;
    connect?: Prisma.QuestionImportSourcesWhereUniqueInput | Prisma.QuestionImportSourcesWhereUniqueInput[];
};
export type QuestionImportSourcesUpdateManyWithoutImport_job_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.QuestionImportSourcesCreateWithoutImport_job_id_relationInput, Prisma.QuestionImportSourcesUncheckedCreateWithoutImport_job_id_relationInput> | Prisma.QuestionImportSourcesCreateWithoutImport_job_id_relationInput[] | Prisma.QuestionImportSourcesUncheckedCreateWithoutImport_job_id_relationInput[];
    connectOrCreate?: Prisma.QuestionImportSourcesCreateOrConnectWithoutImport_job_id_relationInput | Prisma.QuestionImportSourcesCreateOrConnectWithoutImport_job_id_relationInput[];
    upsert?: Prisma.QuestionImportSourcesUpsertWithWhereUniqueWithoutImport_job_id_relationInput | Prisma.QuestionImportSourcesUpsertWithWhereUniqueWithoutImport_job_id_relationInput[];
    createMany?: Prisma.QuestionImportSourcesCreateManyImport_job_id_relationInputEnvelope;
    set?: Prisma.QuestionImportSourcesWhereUniqueInput | Prisma.QuestionImportSourcesWhereUniqueInput[];
    disconnect?: Prisma.QuestionImportSourcesWhereUniqueInput | Prisma.QuestionImportSourcesWhereUniqueInput[];
    delete?: Prisma.QuestionImportSourcesWhereUniqueInput | Prisma.QuestionImportSourcesWhereUniqueInput[];
    connect?: Prisma.QuestionImportSourcesWhereUniqueInput | Prisma.QuestionImportSourcesWhereUniqueInput[];
    update?: Prisma.QuestionImportSourcesUpdateWithWhereUniqueWithoutImport_job_id_relationInput | Prisma.QuestionImportSourcesUpdateWithWhereUniqueWithoutImport_job_id_relationInput[];
    updateMany?: Prisma.QuestionImportSourcesUpdateManyWithWhereWithoutImport_job_id_relationInput | Prisma.QuestionImportSourcesUpdateManyWithWhereWithoutImport_job_id_relationInput[];
    deleteMany?: Prisma.QuestionImportSourcesScalarWhereInput | Prisma.QuestionImportSourcesScalarWhereInput[];
};
export type QuestionImportSourcesUncheckedUpdateManyWithoutImport_job_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.QuestionImportSourcesCreateWithoutImport_job_id_relationInput, Prisma.QuestionImportSourcesUncheckedCreateWithoutImport_job_id_relationInput> | Prisma.QuestionImportSourcesCreateWithoutImport_job_id_relationInput[] | Prisma.QuestionImportSourcesUncheckedCreateWithoutImport_job_id_relationInput[];
    connectOrCreate?: Prisma.QuestionImportSourcesCreateOrConnectWithoutImport_job_id_relationInput | Prisma.QuestionImportSourcesCreateOrConnectWithoutImport_job_id_relationInput[];
    upsert?: Prisma.QuestionImportSourcesUpsertWithWhereUniqueWithoutImport_job_id_relationInput | Prisma.QuestionImportSourcesUpsertWithWhereUniqueWithoutImport_job_id_relationInput[];
    createMany?: Prisma.QuestionImportSourcesCreateManyImport_job_id_relationInputEnvelope;
    set?: Prisma.QuestionImportSourcesWhereUniqueInput | Prisma.QuestionImportSourcesWhereUniqueInput[];
    disconnect?: Prisma.QuestionImportSourcesWhereUniqueInput | Prisma.QuestionImportSourcesWhereUniqueInput[];
    delete?: Prisma.QuestionImportSourcesWhereUniqueInput | Prisma.QuestionImportSourcesWhereUniqueInput[];
    connect?: Prisma.QuestionImportSourcesWhereUniqueInput | Prisma.QuestionImportSourcesWhereUniqueInput[];
    update?: Prisma.QuestionImportSourcesUpdateWithWhereUniqueWithoutImport_job_id_relationInput | Prisma.QuestionImportSourcesUpdateWithWhereUniqueWithoutImport_job_id_relationInput[];
    updateMany?: Prisma.QuestionImportSourcesUpdateManyWithWhereWithoutImport_job_id_relationInput | Prisma.QuestionImportSourcesUpdateManyWithWhereWithoutImport_job_id_relationInput[];
    deleteMany?: Prisma.QuestionImportSourcesScalarWhereInput | Prisma.QuestionImportSourcesScalarWhereInput[];
};
export type QuestionImportSourcesCreateNestedManyWithoutQuestion_id_relationInput = {
    create?: Prisma.XOR<Prisma.QuestionImportSourcesCreateWithoutQuestion_id_relationInput, Prisma.QuestionImportSourcesUncheckedCreateWithoutQuestion_id_relationInput> | Prisma.QuestionImportSourcesCreateWithoutQuestion_id_relationInput[] | Prisma.QuestionImportSourcesUncheckedCreateWithoutQuestion_id_relationInput[];
    connectOrCreate?: Prisma.QuestionImportSourcesCreateOrConnectWithoutQuestion_id_relationInput | Prisma.QuestionImportSourcesCreateOrConnectWithoutQuestion_id_relationInput[];
    createMany?: Prisma.QuestionImportSourcesCreateManyQuestion_id_relationInputEnvelope;
    connect?: Prisma.QuestionImportSourcesWhereUniqueInput | Prisma.QuestionImportSourcesWhereUniqueInput[];
};
export type QuestionImportSourcesUncheckedCreateNestedManyWithoutQuestion_id_relationInput = {
    create?: Prisma.XOR<Prisma.QuestionImportSourcesCreateWithoutQuestion_id_relationInput, Prisma.QuestionImportSourcesUncheckedCreateWithoutQuestion_id_relationInput> | Prisma.QuestionImportSourcesCreateWithoutQuestion_id_relationInput[] | Prisma.QuestionImportSourcesUncheckedCreateWithoutQuestion_id_relationInput[];
    connectOrCreate?: Prisma.QuestionImportSourcesCreateOrConnectWithoutQuestion_id_relationInput | Prisma.QuestionImportSourcesCreateOrConnectWithoutQuestion_id_relationInput[];
    createMany?: Prisma.QuestionImportSourcesCreateManyQuestion_id_relationInputEnvelope;
    connect?: Prisma.QuestionImportSourcesWhereUniqueInput | Prisma.QuestionImportSourcesWhereUniqueInput[];
};
export type QuestionImportSourcesUpdateManyWithoutQuestion_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.QuestionImportSourcesCreateWithoutQuestion_id_relationInput, Prisma.QuestionImportSourcesUncheckedCreateWithoutQuestion_id_relationInput> | Prisma.QuestionImportSourcesCreateWithoutQuestion_id_relationInput[] | Prisma.QuestionImportSourcesUncheckedCreateWithoutQuestion_id_relationInput[];
    connectOrCreate?: Prisma.QuestionImportSourcesCreateOrConnectWithoutQuestion_id_relationInput | Prisma.QuestionImportSourcesCreateOrConnectWithoutQuestion_id_relationInput[];
    upsert?: Prisma.QuestionImportSourcesUpsertWithWhereUniqueWithoutQuestion_id_relationInput | Prisma.QuestionImportSourcesUpsertWithWhereUniqueWithoutQuestion_id_relationInput[];
    createMany?: Prisma.QuestionImportSourcesCreateManyQuestion_id_relationInputEnvelope;
    set?: Prisma.QuestionImportSourcesWhereUniqueInput | Prisma.QuestionImportSourcesWhereUniqueInput[];
    disconnect?: Prisma.QuestionImportSourcesWhereUniqueInput | Prisma.QuestionImportSourcesWhereUniqueInput[];
    delete?: Prisma.QuestionImportSourcesWhereUniqueInput | Prisma.QuestionImportSourcesWhereUniqueInput[];
    connect?: Prisma.QuestionImportSourcesWhereUniqueInput | Prisma.QuestionImportSourcesWhereUniqueInput[];
    update?: Prisma.QuestionImportSourcesUpdateWithWhereUniqueWithoutQuestion_id_relationInput | Prisma.QuestionImportSourcesUpdateWithWhereUniqueWithoutQuestion_id_relationInput[];
    updateMany?: Prisma.QuestionImportSourcesUpdateManyWithWhereWithoutQuestion_id_relationInput | Prisma.QuestionImportSourcesUpdateManyWithWhereWithoutQuestion_id_relationInput[];
    deleteMany?: Prisma.QuestionImportSourcesScalarWhereInput | Prisma.QuestionImportSourcesScalarWhereInput[];
};
export type QuestionImportSourcesUncheckedUpdateManyWithoutQuestion_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.QuestionImportSourcesCreateWithoutQuestion_id_relationInput, Prisma.QuestionImportSourcesUncheckedCreateWithoutQuestion_id_relationInput> | Prisma.QuestionImportSourcesCreateWithoutQuestion_id_relationInput[] | Prisma.QuestionImportSourcesUncheckedCreateWithoutQuestion_id_relationInput[];
    connectOrCreate?: Prisma.QuestionImportSourcesCreateOrConnectWithoutQuestion_id_relationInput | Prisma.QuestionImportSourcesCreateOrConnectWithoutQuestion_id_relationInput[];
    upsert?: Prisma.QuestionImportSourcesUpsertWithWhereUniqueWithoutQuestion_id_relationInput | Prisma.QuestionImportSourcesUpsertWithWhereUniqueWithoutQuestion_id_relationInput[];
    createMany?: Prisma.QuestionImportSourcesCreateManyQuestion_id_relationInputEnvelope;
    set?: Prisma.QuestionImportSourcesWhereUniqueInput | Prisma.QuestionImportSourcesWhereUniqueInput[];
    disconnect?: Prisma.QuestionImportSourcesWhereUniqueInput | Prisma.QuestionImportSourcesWhereUniqueInput[];
    delete?: Prisma.QuestionImportSourcesWhereUniqueInput | Prisma.QuestionImportSourcesWhereUniqueInput[];
    connect?: Prisma.QuestionImportSourcesWhereUniqueInput | Prisma.QuestionImportSourcesWhereUniqueInput[];
    update?: Prisma.QuestionImportSourcesUpdateWithWhereUniqueWithoutQuestion_id_relationInput | Prisma.QuestionImportSourcesUpdateWithWhereUniqueWithoutQuestion_id_relationInput[];
    updateMany?: Prisma.QuestionImportSourcesUpdateManyWithWhereWithoutQuestion_id_relationInput | Prisma.QuestionImportSourcesUpdateManyWithWhereWithoutQuestion_id_relationInput[];
    deleteMany?: Prisma.QuestionImportSourcesScalarWhereInput | Prisma.QuestionImportSourcesScalarWhereInput[];
};
export type QuestionImportSourcesCreateWithoutImport_job_id_relationInput = {
    id?: string;
    fingerprint: string;
    source_identifier?: string | null;
    question_id_relation: Prisma.QuestionsCreateNestedOneWithoutQuestion_import_sources_question_id_relInput;
};
export type QuestionImportSourcesUncheckedCreateWithoutImport_job_id_relationInput = {
    id?: string;
    question_id: string;
    fingerprint: string;
    source_identifier?: string | null;
};
export type QuestionImportSourcesCreateOrConnectWithoutImport_job_id_relationInput = {
    where: Prisma.QuestionImportSourcesWhereUniqueInput;
    create: Prisma.XOR<Prisma.QuestionImportSourcesCreateWithoutImport_job_id_relationInput, Prisma.QuestionImportSourcesUncheckedCreateWithoutImport_job_id_relationInput>;
};
export type QuestionImportSourcesCreateManyImport_job_id_relationInputEnvelope = {
    data: Prisma.QuestionImportSourcesCreateManyImport_job_id_relationInput | Prisma.QuestionImportSourcesCreateManyImport_job_id_relationInput[];
    skipDuplicates?: boolean;
};
export type QuestionImportSourcesUpsertWithWhereUniqueWithoutImport_job_id_relationInput = {
    where: Prisma.QuestionImportSourcesWhereUniqueInput;
    update: Prisma.XOR<Prisma.QuestionImportSourcesUpdateWithoutImport_job_id_relationInput, Prisma.QuestionImportSourcesUncheckedUpdateWithoutImport_job_id_relationInput>;
    create: Prisma.XOR<Prisma.QuestionImportSourcesCreateWithoutImport_job_id_relationInput, Prisma.QuestionImportSourcesUncheckedCreateWithoutImport_job_id_relationInput>;
};
export type QuestionImportSourcesUpdateWithWhereUniqueWithoutImport_job_id_relationInput = {
    where: Prisma.QuestionImportSourcesWhereUniqueInput;
    data: Prisma.XOR<Prisma.QuestionImportSourcesUpdateWithoutImport_job_id_relationInput, Prisma.QuestionImportSourcesUncheckedUpdateWithoutImport_job_id_relationInput>;
};
export type QuestionImportSourcesUpdateManyWithWhereWithoutImport_job_id_relationInput = {
    where: Prisma.QuestionImportSourcesScalarWhereInput;
    data: Prisma.XOR<Prisma.QuestionImportSourcesUpdateManyMutationInput, Prisma.QuestionImportSourcesUncheckedUpdateManyWithoutImport_job_id_relationInput>;
};
export type QuestionImportSourcesScalarWhereInput = {
    AND?: Prisma.QuestionImportSourcesScalarWhereInput | Prisma.QuestionImportSourcesScalarWhereInput[];
    OR?: Prisma.QuestionImportSourcesScalarWhereInput[];
    NOT?: Prisma.QuestionImportSourcesScalarWhereInput | Prisma.QuestionImportSourcesScalarWhereInput[];
    id?: Prisma.UuidFilter<"QuestionImportSources"> | string;
    question_id?: Prisma.UuidFilter<"QuestionImportSources"> | string;
    import_job_id?: Prisma.UuidFilter<"QuestionImportSources"> | string;
    fingerprint?: Prisma.StringFilter<"QuestionImportSources"> | string;
    source_identifier?: Prisma.StringNullableFilter<"QuestionImportSources"> | string | null;
};
export type QuestionImportSourcesCreateWithoutQuestion_id_relationInput = {
    id?: string;
    fingerprint: string;
    source_identifier?: string | null;
    import_job_id_relation: Prisma.ImportJobsCreateNestedOneWithoutQuestion_import_sources_import_job_id_relInput;
};
export type QuestionImportSourcesUncheckedCreateWithoutQuestion_id_relationInput = {
    id?: string;
    import_job_id: string;
    fingerprint: string;
    source_identifier?: string | null;
};
export type QuestionImportSourcesCreateOrConnectWithoutQuestion_id_relationInput = {
    where: Prisma.QuestionImportSourcesWhereUniqueInput;
    create: Prisma.XOR<Prisma.QuestionImportSourcesCreateWithoutQuestion_id_relationInput, Prisma.QuestionImportSourcesUncheckedCreateWithoutQuestion_id_relationInput>;
};
export type QuestionImportSourcesCreateManyQuestion_id_relationInputEnvelope = {
    data: Prisma.QuestionImportSourcesCreateManyQuestion_id_relationInput | Prisma.QuestionImportSourcesCreateManyQuestion_id_relationInput[];
    skipDuplicates?: boolean;
};
export type QuestionImportSourcesUpsertWithWhereUniqueWithoutQuestion_id_relationInput = {
    where: Prisma.QuestionImportSourcesWhereUniqueInput;
    update: Prisma.XOR<Prisma.QuestionImportSourcesUpdateWithoutQuestion_id_relationInput, Prisma.QuestionImportSourcesUncheckedUpdateWithoutQuestion_id_relationInput>;
    create: Prisma.XOR<Prisma.QuestionImportSourcesCreateWithoutQuestion_id_relationInput, Prisma.QuestionImportSourcesUncheckedCreateWithoutQuestion_id_relationInput>;
};
export type QuestionImportSourcesUpdateWithWhereUniqueWithoutQuestion_id_relationInput = {
    where: Prisma.QuestionImportSourcesWhereUniqueInput;
    data: Prisma.XOR<Prisma.QuestionImportSourcesUpdateWithoutQuestion_id_relationInput, Prisma.QuestionImportSourcesUncheckedUpdateWithoutQuestion_id_relationInput>;
};
export type QuestionImportSourcesUpdateManyWithWhereWithoutQuestion_id_relationInput = {
    where: Prisma.QuestionImportSourcesScalarWhereInput;
    data: Prisma.XOR<Prisma.QuestionImportSourcesUpdateManyMutationInput, Prisma.QuestionImportSourcesUncheckedUpdateManyWithoutQuestion_id_relationInput>;
};
export type QuestionImportSourcesCreateManyImport_job_id_relationInput = {
    id?: string;
    question_id: string;
    fingerprint: string;
    source_identifier?: string | null;
};
export type QuestionImportSourcesUpdateWithoutImport_job_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    fingerprint?: Prisma.StringFieldUpdateOperationsInput | string;
    source_identifier?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    question_id_relation?: Prisma.QuestionsUpdateOneRequiredWithoutQuestion_import_sources_question_id_relNestedInput;
};
export type QuestionImportSourcesUncheckedUpdateWithoutImport_job_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    question_id?: Prisma.StringFieldUpdateOperationsInput | string;
    fingerprint?: Prisma.StringFieldUpdateOperationsInput | string;
    source_identifier?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type QuestionImportSourcesUncheckedUpdateManyWithoutImport_job_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    question_id?: Prisma.StringFieldUpdateOperationsInput | string;
    fingerprint?: Prisma.StringFieldUpdateOperationsInput | string;
    source_identifier?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type QuestionImportSourcesCreateManyQuestion_id_relationInput = {
    id?: string;
    import_job_id: string;
    fingerprint: string;
    source_identifier?: string | null;
};
export type QuestionImportSourcesUpdateWithoutQuestion_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    fingerprint?: Prisma.StringFieldUpdateOperationsInput | string;
    source_identifier?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    import_job_id_relation?: Prisma.ImportJobsUpdateOneRequiredWithoutQuestion_import_sources_import_job_id_relNestedInput;
};
export type QuestionImportSourcesUncheckedUpdateWithoutQuestion_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    import_job_id?: Prisma.StringFieldUpdateOperationsInput | string;
    fingerprint?: Prisma.StringFieldUpdateOperationsInput | string;
    source_identifier?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type QuestionImportSourcesUncheckedUpdateManyWithoutQuestion_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    import_job_id?: Prisma.StringFieldUpdateOperationsInput | string;
    fingerprint?: Prisma.StringFieldUpdateOperationsInput | string;
    source_identifier?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type QuestionImportSourcesSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    question_id?: boolean;
    import_job_id?: boolean;
    fingerprint?: boolean;
    source_identifier?: boolean;
    question_id_relation?: boolean | Prisma.QuestionsDefaultArgs<ExtArgs>;
    import_job_id_relation?: boolean | Prisma.ImportJobsDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["questionImportSources"]>;
export type QuestionImportSourcesSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    question_id?: boolean;
    import_job_id?: boolean;
    fingerprint?: boolean;
    source_identifier?: boolean;
    question_id_relation?: boolean | Prisma.QuestionsDefaultArgs<ExtArgs>;
    import_job_id_relation?: boolean | Prisma.ImportJobsDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["questionImportSources"]>;
export type QuestionImportSourcesSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    question_id?: boolean;
    import_job_id?: boolean;
    fingerprint?: boolean;
    source_identifier?: boolean;
    question_id_relation?: boolean | Prisma.QuestionsDefaultArgs<ExtArgs>;
    import_job_id_relation?: boolean | Prisma.ImportJobsDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["questionImportSources"]>;
export type QuestionImportSourcesSelectScalar = {
    id?: boolean;
    question_id?: boolean;
    import_job_id?: boolean;
    fingerprint?: boolean;
    source_identifier?: boolean;
};
export type QuestionImportSourcesOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "question_id" | "import_job_id" | "fingerprint" | "source_identifier", ExtArgs["result"]["questionImportSources"]>;
export type QuestionImportSourcesInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    question_id_relation?: boolean | Prisma.QuestionsDefaultArgs<ExtArgs>;
    import_job_id_relation?: boolean | Prisma.ImportJobsDefaultArgs<ExtArgs>;
};
export type QuestionImportSourcesIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    question_id_relation?: boolean | Prisma.QuestionsDefaultArgs<ExtArgs>;
    import_job_id_relation?: boolean | Prisma.ImportJobsDefaultArgs<ExtArgs>;
};
export type QuestionImportSourcesIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    question_id_relation?: boolean | Prisma.QuestionsDefaultArgs<ExtArgs>;
    import_job_id_relation?: boolean | Prisma.ImportJobsDefaultArgs<ExtArgs>;
};
export type $QuestionImportSourcesPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "QuestionImportSources";
    objects: {
        question_id_relation: Prisma.$QuestionsPayload<ExtArgs>;
        import_job_id_relation: Prisma.$ImportJobsPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        question_id: string;
        import_job_id: string;
        fingerprint: string;
        source_identifier: string | null;
    }, ExtArgs["result"]["questionImportSources"]>;
    composites: {};
};
export type QuestionImportSourcesGetPayload<S extends boolean | null | undefined | QuestionImportSourcesDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$QuestionImportSourcesPayload, S>;
export type QuestionImportSourcesCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<QuestionImportSourcesFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: QuestionImportSourcesCountAggregateInputType | true;
};
export interface QuestionImportSourcesDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['QuestionImportSources'];
        meta: {
            name: 'QuestionImportSources';
        };
    };
    findUnique<T extends QuestionImportSourcesFindUniqueArgs>(args: Prisma.SelectSubset<T, QuestionImportSourcesFindUniqueArgs<ExtArgs>>): Prisma.Prisma__QuestionImportSourcesClient<runtime.Types.Result.GetResult<Prisma.$QuestionImportSourcesPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends QuestionImportSourcesFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, QuestionImportSourcesFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__QuestionImportSourcesClient<runtime.Types.Result.GetResult<Prisma.$QuestionImportSourcesPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends QuestionImportSourcesFindFirstArgs>(args?: Prisma.SelectSubset<T, QuestionImportSourcesFindFirstArgs<ExtArgs>>): Prisma.Prisma__QuestionImportSourcesClient<runtime.Types.Result.GetResult<Prisma.$QuestionImportSourcesPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends QuestionImportSourcesFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, QuestionImportSourcesFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__QuestionImportSourcesClient<runtime.Types.Result.GetResult<Prisma.$QuestionImportSourcesPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends QuestionImportSourcesFindManyArgs>(args?: Prisma.SelectSubset<T, QuestionImportSourcesFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$QuestionImportSourcesPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends QuestionImportSourcesCreateArgs>(args: Prisma.SelectSubset<T, QuestionImportSourcesCreateArgs<ExtArgs>>): Prisma.Prisma__QuestionImportSourcesClient<runtime.Types.Result.GetResult<Prisma.$QuestionImportSourcesPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends QuestionImportSourcesCreateManyArgs>(args?: Prisma.SelectSubset<T, QuestionImportSourcesCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends QuestionImportSourcesCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, QuestionImportSourcesCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$QuestionImportSourcesPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends QuestionImportSourcesDeleteArgs>(args: Prisma.SelectSubset<T, QuestionImportSourcesDeleteArgs<ExtArgs>>): Prisma.Prisma__QuestionImportSourcesClient<runtime.Types.Result.GetResult<Prisma.$QuestionImportSourcesPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends QuestionImportSourcesUpdateArgs>(args: Prisma.SelectSubset<T, QuestionImportSourcesUpdateArgs<ExtArgs>>): Prisma.Prisma__QuestionImportSourcesClient<runtime.Types.Result.GetResult<Prisma.$QuestionImportSourcesPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends QuestionImportSourcesDeleteManyArgs>(args?: Prisma.SelectSubset<T, QuestionImportSourcesDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends QuestionImportSourcesUpdateManyArgs>(args: Prisma.SelectSubset<T, QuestionImportSourcesUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends QuestionImportSourcesUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, QuestionImportSourcesUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$QuestionImportSourcesPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends QuestionImportSourcesUpsertArgs>(args: Prisma.SelectSubset<T, QuestionImportSourcesUpsertArgs<ExtArgs>>): Prisma.Prisma__QuestionImportSourcesClient<runtime.Types.Result.GetResult<Prisma.$QuestionImportSourcesPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends QuestionImportSourcesCountArgs>(args?: Prisma.Subset<T, QuestionImportSourcesCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], QuestionImportSourcesCountAggregateOutputType> : number>;
    aggregate<T extends QuestionImportSourcesAggregateArgs>(args: Prisma.Subset<T, QuestionImportSourcesAggregateArgs>): Prisma.PrismaPromise<GetQuestionImportSourcesAggregateType<T>>;
    groupBy<T extends QuestionImportSourcesGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: QuestionImportSourcesGroupByArgs['orderBy'];
    } : {
        orderBy?: QuestionImportSourcesGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, QuestionImportSourcesGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetQuestionImportSourcesGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: QuestionImportSourcesFieldRefs;
}
export interface Prisma__QuestionImportSourcesClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    question_id_relation<T extends Prisma.QuestionsDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.QuestionsDefaultArgs<ExtArgs>>): Prisma.Prisma__QuestionsClient<runtime.Types.Result.GetResult<Prisma.$QuestionsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    import_job_id_relation<T extends Prisma.ImportJobsDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.ImportJobsDefaultArgs<ExtArgs>>): Prisma.Prisma__ImportJobsClient<runtime.Types.Result.GetResult<Prisma.$ImportJobsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface QuestionImportSourcesFieldRefs {
    readonly id: Prisma.FieldRef<"QuestionImportSources", 'String'>;
    readonly question_id: Prisma.FieldRef<"QuestionImportSources", 'String'>;
    readonly import_job_id: Prisma.FieldRef<"QuestionImportSources", 'String'>;
    readonly fingerprint: Prisma.FieldRef<"QuestionImportSources", 'String'>;
    readonly source_identifier: Prisma.FieldRef<"QuestionImportSources", 'String'>;
}
export type QuestionImportSourcesFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.QuestionImportSourcesSelect<ExtArgs> | null;
    omit?: Prisma.QuestionImportSourcesOmit<ExtArgs> | null;
    include?: Prisma.QuestionImportSourcesInclude<ExtArgs> | null;
    where: Prisma.QuestionImportSourcesWhereUniqueInput;
};
export type QuestionImportSourcesFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.QuestionImportSourcesSelect<ExtArgs> | null;
    omit?: Prisma.QuestionImportSourcesOmit<ExtArgs> | null;
    include?: Prisma.QuestionImportSourcesInclude<ExtArgs> | null;
    where: Prisma.QuestionImportSourcesWhereUniqueInput;
};
export type QuestionImportSourcesFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.QuestionImportSourcesSelect<ExtArgs> | null;
    omit?: Prisma.QuestionImportSourcesOmit<ExtArgs> | null;
    include?: Prisma.QuestionImportSourcesInclude<ExtArgs> | null;
    where?: Prisma.QuestionImportSourcesWhereInput;
    orderBy?: Prisma.QuestionImportSourcesOrderByWithRelationInput | Prisma.QuestionImportSourcesOrderByWithRelationInput[];
    cursor?: Prisma.QuestionImportSourcesWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.QuestionImportSourcesScalarFieldEnum | Prisma.QuestionImportSourcesScalarFieldEnum[];
};
export type QuestionImportSourcesFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.QuestionImportSourcesSelect<ExtArgs> | null;
    omit?: Prisma.QuestionImportSourcesOmit<ExtArgs> | null;
    include?: Prisma.QuestionImportSourcesInclude<ExtArgs> | null;
    where?: Prisma.QuestionImportSourcesWhereInput;
    orderBy?: Prisma.QuestionImportSourcesOrderByWithRelationInput | Prisma.QuestionImportSourcesOrderByWithRelationInput[];
    cursor?: Prisma.QuestionImportSourcesWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.QuestionImportSourcesScalarFieldEnum | Prisma.QuestionImportSourcesScalarFieldEnum[];
};
export type QuestionImportSourcesFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.QuestionImportSourcesSelect<ExtArgs> | null;
    omit?: Prisma.QuestionImportSourcesOmit<ExtArgs> | null;
    include?: Prisma.QuestionImportSourcesInclude<ExtArgs> | null;
    where?: Prisma.QuestionImportSourcesWhereInput;
    orderBy?: Prisma.QuestionImportSourcesOrderByWithRelationInput | Prisma.QuestionImportSourcesOrderByWithRelationInput[];
    cursor?: Prisma.QuestionImportSourcesWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.QuestionImportSourcesScalarFieldEnum | Prisma.QuestionImportSourcesScalarFieldEnum[];
};
export type QuestionImportSourcesCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.QuestionImportSourcesSelect<ExtArgs> | null;
    omit?: Prisma.QuestionImportSourcesOmit<ExtArgs> | null;
    include?: Prisma.QuestionImportSourcesInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.QuestionImportSourcesCreateInput, Prisma.QuestionImportSourcesUncheckedCreateInput>;
};
export type QuestionImportSourcesCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.QuestionImportSourcesCreateManyInput | Prisma.QuestionImportSourcesCreateManyInput[];
    skipDuplicates?: boolean;
};
export type QuestionImportSourcesCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.QuestionImportSourcesSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.QuestionImportSourcesOmit<ExtArgs> | null;
    data: Prisma.QuestionImportSourcesCreateManyInput | Prisma.QuestionImportSourcesCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.QuestionImportSourcesIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type QuestionImportSourcesUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.QuestionImportSourcesSelect<ExtArgs> | null;
    omit?: Prisma.QuestionImportSourcesOmit<ExtArgs> | null;
    include?: Prisma.QuestionImportSourcesInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.QuestionImportSourcesUpdateInput, Prisma.QuestionImportSourcesUncheckedUpdateInput>;
    where: Prisma.QuestionImportSourcesWhereUniqueInput;
};
export type QuestionImportSourcesUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.QuestionImportSourcesUpdateManyMutationInput, Prisma.QuestionImportSourcesUncheckedUpdateManyInput>;
    where?: Prisma.QuestionImportSourcesWhereInput;
    limit?: number;
};
export type QuestionImportSourcesUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.QuestionImportSourcesSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.QuestionImportSourcesOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.QuestionImportSourcesUpdateManyMutationInput, Prisma.QuestionImportSourcesUncheckedUpdateManyInput>;
    where?: Prisma.QuestionImportSourcesWhereInput;
    limit?: number;
    include?: Prisma.QuestionImportSourcesIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type QuestionImportSourcesUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.QuestionImportSourcesSelect<ExtArgs> | null;
    omit?: Prisma.QuestionImportSourcesOmit<ExtArgs> | null;
    include?: Prisma.QuestionImportSourcesInclude<ExtArgs> | null;
    where: Prisma.QuestionImportSourcesWhereUniqueInput;
    create: Prisma.XOR<Prisma.QuestionImportSourcesCreateInput, Prisma.QuestionImportSourcesUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.QuestionImportSourcesUpdateInput, Prisma.QuestionImportSourcesUncheckedUpdateInput>;
};
export type QuestionImportSourcesDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.QuestionImportSourcesSelect<ExtArgs> | null;
    omit?: Prisma.QuestionImportSourcesOmit<ExtArgs> | null;
    include?: Prisma.QuestionImportSourcesInclude<ExtArgs> | null;
    where: Prisma.QuestionImportSourcesWhereUniqueInput;
};
export type QuestionImportSourcesDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.QuestionImportSourcesWhereInput;
    limit?: number;
};
export type QuestionImportSourcesDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.QuestionImportSourcesSelect<ExtArgs> | null;
    omit?: Prisma.QuestionImportSourcesOmit<ExtArgs> | null;
    include?: Prisma.QuestionImportSourcesInclude<ExtArgs> | null;
};
