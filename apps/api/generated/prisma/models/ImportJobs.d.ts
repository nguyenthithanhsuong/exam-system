import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type ImportJobsModel = runtime.Types.Result.DefaultSelection<Prisma.$ImportJobsPayload>;
export type AggregateImportJobs = {
    _count: ImportJobsCountAggregateOutputType | null;
    _avg: ImportJobsAvgAggregateOutputType | null;
    _sum: ImportJobsSumAggregateOutputType | null;
    _min: ImportJobsMinAggregateOutputType | null;
    _max: ImportJobsMaxAggregateOutputType | null;
};
export type ImportJobsAvgAggregateOutputType = {
    total_count: number | null;
    success_count: number | null;
    error_count: number | null;
};
export type ImportJobsSumAggregateOutputType = {
    total_count: number | null;
    success_count: number | null;
    error_count: number | null;
};
export type ImportJobsMinAggregateOutputType = {
    id: string | null;
    type: string | null;
    file_id: string | null;
    parser_version: string | null;
    status: string | null;
    total_count: number | null;
    success_count: number | null;
    error_count: number | null;
    created_by: string | null;
    accepted_at: Date | null;
};
export type ImportJobsMaxAggregateOutputType = {
    id: string | null;
    type: string | null;
    file_id: string | null;
    parser_version: string | null;
    status: string | null;
    total_count: number | null;
    success_count: number | null;
    error_count: number | null;
    created_by: string | null;
    accepted_at: Date | null;
};
export type ImportJobsCountAggregateOutputType = {
    id: number;
    type: number;
    file_id: number;
    parser_version: number;
    status: number;
    total_count: number;
    success_count: number;
    error_count: number;
    created_by: number;
    accepted_at: number;
    _all: number;
};
export type ImportJobsAvgAggregateInputType = {
    total_count?: true;
    success_count?: true;
    error_count?: true;
};
export type ImportJobsSumAggregateInputType = {
    total_count?: true;
    success_count?: true;
    error_count?: true;
};
export type ImportJobsMinAggregateInputType = {
    id?: true;
    type?: true;
    file_id?: true;
    parser_version?: true;
    status?: true;
    total_count?: true;
    success_count?: true;
    error_count?: true;
    created_by?: true;
    accepted_at?: true;
};
export type ImportJobsMaxAggregateInputType = {
    id?: true;
    type?: true;
    file_id?: true;
    parser_version?: true;
    status?: true;
    total_count?: true;
    success_count?: true;
    error_count?: true;
    created_by?: true;
    accepted_at?: true;
};
export type ImportJobsCountAggregateInputType = {
    id?: true;
    type?: true;
    file_id?: true;
    parser_version?: true;
    status?: true;
    total_count?: true;
    success_count?: true;
    error_count?: true;
    created_by?: true;
    accepted_at?: true;
    _all?: true;
};
export type ImportJobsAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ImportJobsWhereInput;
    orderBy?: Prisma.ImportJobsOrderByWithRelationInput | Prisma.ImportJobsOrderByWithRelationInput[];
    cursor?: Prisma.ImportJobsWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | ImportJobsCountAggregateInputType;
    _avg?: ImportJobsAvgAggregateInputType;
    _sum?: ImportJobsSumAggregateInputType;
    _min?: ImportJobsMinAggregateInputType;
    _max?: ImportJobsMaxAggregateInputType;
};
export type GetImportJobsAggregateType<T extends ImportJobsAggregateArgs> = {
    [P in keyof T & keyof AggregateImportJobs]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateImportJobs[P]> : Prisma.GetScalarType<T[P], AggregateImportJobs[P]>;
};
export type ImportJobsGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ImportJobsWhereInput;
    orderBy?: Prisma.ImportJobsOrderByWithAggregationInput | Prisma.ImportJobsOrderByWithAggregationInput[];
    by: Prisma.ImportJobsScalarFieldEnum[] | Prisma.ImportJobsScalarFieldEnum;
    having?: Prisma.ImportJobsScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: ImportJobsCountAggregateInputType | true;
    _avg?: ImportJobsAvgAggregateInputType;
    _sum?: ImportJobsSumAggregateInputType;
    _min?: ImportJobsMinAggregateInputType;
    _max?: ImportJobsMaxAggregateInputType;
};
export type ImportJobsGroupByOutputType = {
    id: string;
    type: string;
    file_id: string;
    parser_version: string | null;
    status: string;
    total_count: number;
    success_count: number;
    error_count: number;
    created_by: string;
    accepted_at: Date | null;
    _count: ImportJobsCountAggregateOutputType | null;
    _avg: ImportJobsAvgAggregateOutputType | null;
    _sum: ImportJobsSumAggregateOutputType | null;
    _min: ImportJobsMinAggregateOutputType | null;
    _max: ImportJobsMaxAggregateOutputType | null;
};
export type GetImportJobsGroupByPayload<T extends ImportJobsGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<ImportJobsGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof ImportJobsGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], ImportJobsGroupByOutputType[P]> : Prisma.GetScalarType<T[P], ImportJobsGroupByOutputType[P]>;
}>>;
export type ImportJobsWhereInput = {
    AND?: Prisma.ImportJobsWhereInput | Prisma.ImportJobsWhereInput[];
    OR?: Prisma.ImportJobsWhereInput[];
    NOT?: Prisma.ImportJobsWhereInput | Prisma.ImportJobsWhereInput[];
    id?: Prisma.UuidFilter<"ImportJobs"> | string;
    type?: Prisma.StringFilter<"ImportJobs"> | string;
    file_id?: Prisma.UuidFilter<"ImportJobs"> | string;
    parser_version?: Prisma.StringNullableFilter<"ImportJobs"> | string | null;
    status?: Prisma.StringFilter<"ImportJobs"> | string;
    total_count?: Prisma.IntFilter<"ImportJobs"> | number;
    success_count?: Prisma.IntFilter<"ImportJobs"> | number;
    error_count?: Prisma.IntFilter<"ImportJobs"> | number;
    created_by?: Prisma.UuidFilter<"ImportJobs"> | string;
    accepted_at?: Prisma.DateTimeNullableFilter<"ImportJobs"> | Date | string | null;
    file_id_relation?: Prisma.XOR<Prisma.FilesScalarRelationFilter, Prisma.FilesWhereInput>;
    created_by_relation?: Prisma.XOR<Prisma.UsersScalarRelationFilter, Prisma.UsersWhereInput>;
    import_job_items_import_job_id_rel?: Prisma.ImportJobItemsListRelationFilter;
    question_import_sources_import_job_id_rel?: Prisma.QuestionImportSourcesListRelationFilter;
    exam_registrations_import_job_id_rel?: Prisma.ExamRegistrationsListRelationFilter;
};
export type ImportJobsOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    type?: Prisma.SortOrder;
    file_id?: Prisma.SortOrder;
    parser_version?: Prisma.SortOrderInput | Prisma.SortOrder;
    status?: Prisma.SortOrder;
    total_count?: Prisma.SortOrder;
    success_count?: Prisma.SortOrder;
    error_count?: Prisma.SortOrder;
    created_by?: Prisma.SortOrder;
    accepted_at?: Prisma.SortOrderInput | Prisma.SortOrder;
    file_id_relation?: Prisma.FilesOrderByWithRelationInput;
    created_by_relation?: Prisma.UsersOrderByWithRelationInput;
    import_job_items_import_job_id_rel?: Prisma.ImportJobItemsOrderByRelationAggregateInput;
    question_import_sources_import_job_id_rel?: Prisma.QuestionImportSourcesOrderByRelationAggregateInput;
    exam_registrations_import_job_id_rel?: Prisma.ExamRegistrationsOrderByRelationAggregateInput;
};
export type ImportJobsWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.ImportJobsWhereInput | Prisma.ImportJobsWhereInput[];
    OR?: Prisma.ImportJobsWhereInput[];
    NOT?: Prisma.ImportJobsWhereInput | Prisma.ImportJobsWhereInput[];
    type?: Prisma.StringFilter<"ImportJobs"> | string;
    file_id?: Prisma.UuidFilter<"ImportJobs"> | string;
    parser_version?: Prisma.StringNullableFilter<"ImportJobs"> | string | null;
    status?: Prisma.StringFilter<"ImportJobs"> | string;
    total_count?: Prisma.IntFilter<"ImportJobs"> | number;
    success_count?: Prisma.IntFilter<"ImportJobs"> | number;
    error_count?: Prisma.IntFilter<"ImportJobs"> | number;
    created_by?: Prisma.UuidFilter<"ImportJobs"> | string;
    accepted_at?: Prisma.DateTimeNullableFilter<"ImportJobs"> | Date | string | null;
    file_id_relation?: Prisma.XOR<Prisma.FilesScalarRelationFilter, Prisma.FilesWhereInput>;
    created_by_relation?: Prisma.XOR<Prisma.UsersScalarRelationFilter, Prisma.UsersWhereInput>;
    import_job_items_import_job_id_rel?: Prisma.ImportJobItemsListRelationFilter;
    question_import_sources_import_job_id_rel?: Prisma.QuestionImportSourcesListRelationFilter;
    exam_registrations_import_job_id_rel?: Prisma.ExamRegistrationsListRelationFilter;
}, "id">;
export type ImportJobsOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    type?: Prisma.SortOrder;
    file_id?: Prisma.SortOrder;
    parser_version?: Prisma.SortOrderInput | Prisma.SortOrder;
    status?: Prisma.SortOrder;
    total_count?: Prisma.SortOrder;
    success_count?: Prisma.SortOrder;
    error_count?: Prisma.SortOrder;
    created_by?: Prisma.SortOrder;
    accepted_at?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.ImportJobsCountOrderByAggregateInput;
    _avg?: Prisma.ImportJobsAvgOrderByAggregateInput;
    _max?: Prisma.ImportJobsMaxOrderByAggregateInput;
    _min?: Prisma.ImportJobsMinOrderByAggregateInput;
    _sum?: Prisma.ImportJobsSumOrderByAggregateInput;
};
export type ImportJobsScalarWhereWithAggregatesInput = {
    AND?: Prisma.ImportJobsScalarWhereWithAggregatesInput | Prisma.ImportJobsScalarWhereWithAggregatesInput[];
    OR?: Prisma.ImportJobsScalarWhereWithAggregatesInput[];
    NOT?: Prisma.ImportJobsScalarWhereWithAggregatesInput | Prisma.ImportJobsScalarWhereWithAggregatesInput[];
    id?: Prisma.UuidWithAggregatesFilter<"ImportJobs"> | string;
    type?: Prisma.StringWithAggregatesFilter<"ImportJobs"> | string;
    file_id?: Prisma.UuidWithAggregatesFilter<"ImportJobs"> | string;
    parser_version?: Prisma.StringNullableWithAggregatesFilter<"ImportJobs"> | string | null;
    status?: Prisma.StringWithAggregatesFilter<"ImportJobs"> | string;
    total_count?: Prisma.IntWithAggregatesFilter<"ImportJobs"> | number;
    success_count?: Prisma.IntWithAggregatesFilter<"ImportJobs"> | number;
    error_count?: Prisma.IntWithAggregatesFilter<"ImportJobs"> | number;
    created_by?: Prisma.UuidWithAggregatesFilter<"ImportJobs"> | string;
    accepted_at?: Prisma.DateTimeNullableWithAggregatesFilter<"ImportJobs"> | Date | string | null;
};
export type ImportJobsCreateInput = {
    id?: string;
    type: string;
    parser_version?: string | null;
    status: string;
    total_count?: number;
    success_count?: number;
    error_count?: number;
    accepted_at?: Date | string | null;
    file_id_relation: Prisma.FilesCreateNestedOneWithoutImport_jobs_file_id_relInput;
    created_by_relation: Prisma.UsersCreateNestedOneWithoutImport_jobs_created_by_relInput;
    import_job_items_import_job_id_rel?: Prisma.ImportJobItemsCreateNestedManyWithoutImport_job_id_relationInput;
    question_import_sources_import_job_id_rel?: Prisma.QuestionImportSourcesCreateNestedManyWithoutImport_job_id_relationInput;
    exam_registrations_import_job_id_rel?: Prisma.ExamRegistrationsCreateNestedManyWithoutImport_job_id_relationInput;
};
export type ImportJobsUncheckedCreateInput = {
    id?: string;
    type: string;
    file_id: string;
    parser_version?: string | null;
    status: string;
    total_count?: number;
    success_count?: number;
    error_count?: number;
    created_by: string;
    accepted_at?: Date | string | null;
    import_job_items_import_job_id_rel?: Prisma.ImportJobItemsUncheckedCreateNestedManyWithoutImport_job_id_relationInput;
    question_import_sources_import_job_id_rel?: Prisma.QuestionImportSourcesUncheckedCreateNestedManyWithoutImport_job_id_relationInput;
    exam_registrations_import_job_id_rel?: Prisma.ExamRegistrationsUncheckedCreateNestedManyWithoutImport_job_id_relationInput;
};
export type ImportJobsUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.StringFieldUpdateOperationsInput | string;
    parser_version?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    total_count?: Prisma.IntFieldUpdateOperationsInput | number;
    success_count?: Prisma.IntFieldUpdateOperationsInput | number;
    error_count?: Prisma.IntFieldUpdateOperationsInput | number;
    accepted_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    file_id_relation?: Prisma.FilesUpdateOneRequiredWithoutImport_jobs_file_id_relNestedInput;
    created_by_relation?: Prisma.UsersUpdateOneRequiredWithoutImport_jobs_created_by_relNestedInput;
    import_job_items_import_job_id_rel?: Prisma.ImportJobItemsUpdateManyWithoutImport_job_id_relationNestedInput;
    question_import_sources_import_job_id_rel?: Prisma.QuestionImportSourcesUpdateManyWithoutImport_job_id_relationNestedInput;
    exam_registrations_import_job_id_rel?: Prisma.ExamRegistrationsUpdateManyWithoutImport_job_id_relationNestedInput;
};
export type ImportJobsUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.StringFieldUpdateOperationsInput | string;
    file_id?: Prisma.StringFieldUpdateOperationsInput | string;
    parser_version?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    total_count?: Prisma.IntFieldUpdateOperationsInput | number;
    success_count?: Prisma.IntFieldUpdateOperationsInput | number;
    error_count?: Prisma.IntFieldUpdateOperationsInput | number;
    created_by?: Prisma.StringFieldUpdateOperationsInput | string;
    accepted_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    import_job_items_import_job_id_rel?: Prisma.ImportJobItemsUncheckedUpdateManyWithoutImport_job_id_relationNestedInput;
    question_import_sources_import_job_id_rel?: Prisma.QuestionImportSourcesUncheckedUpdateManyWithoutImport_job_id_relationNestedInput;
    exam_registrations_import_job_id_rel?: Prisma.ExamRegistrationsUncheckedUpdateManyWithoutImport_job_id_relationNestedInput;
};
export type ImportJobsCreateManyInput = {
    id?: string;
    type: string;
    file_id: string;
    parser_version?: string | null;
    status: string;
    total_count?: number;
    success_count?: number;
    error_count?: number;
    created_by: string;
    accepted_at?: Date | string | null;
};
export type ImportJobsUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.StringFieldUpdateOperationsInput | string;
    parser_version?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    total_count?: Prisma.IntFieldUpdateOperationsInput | number;
    success_count?: Prisma.IntFieldUpdateOperationsInput | number;
    error_count?: Prisma.IntFieldUpdateOperationsInput | number;
    accepted_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type ImportJobsUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.StringFieldUpdateOperationsInput | string;
    file_id?: Prisma.StringFieldUpdateOperationsInput | string;
    parser_version?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    total_count?: Prisma.IntFieldUpdateOperationsInput | number;
    success_count?: Prisma.IntFieldUpdateOperationsInput | number;
    error_count?: Prisma.IntFieldUpdateOperationsInput | number;
    created_by?: Prisma.StringFieldUpdateOperationsInput | string;
    accepted_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type ImportJobsListRelationFilter = {
    every?: Prisma.ImportJobsWhereInput;
    some?: Prisma.ImportJobsWhereInput;
    none?: Prisma.ImportJobsWhereInput;
};
export type ImportJobsOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type ImportJobsCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    type?: Prisma.SortOrder;
    file_id?: Prisma.SortOrder;
    parser_version?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    total_count?: Prisma.SortOrder;
    success_count?: Prisma.SortOrder;
    error_count?: Prisma.SortOrder;
    created_by?: Prisma.SortOrder;
    accepted_at?: Prisma.SortOrder;
};
export type ImportJobsAvgOrderByAggregateInput = {
    total_count?: Prisma.SortOrder;
    success_count?: Prisma.SortOrder;
    error_count?: Prisma.SortOrder;
};
export type ImportJobsMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    type?: Prisma.SortOrder;
    file_id?: Prisma.SortOrder;
    parser_version?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    total_count?: Prisma.SortOrder;
    success_count?: Prisma.SortOrder;
    error_count?: Prisma.SortOrder;
    created_by?: Prisma.SortOrder;
    accepted_at?: Prisma.SortOrder;
};
export type ImportJobsMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    type?: Prisma.SortOrder;
    file_id?: Prisma.SortOrder;
    parser_version?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    total_count?: Prisma.SortOrder;
    success_count?: Prisma.SortOrder;
    error_count?: Prisma.SortOrder;
    created_by?: Prisma.SortOrder;
    accepted_at?: Prisma.SortOrder;
};
export type ImportJobsSumOrderByAggregateInput = {
    total_count?: Prisma.SortOrder;
    success_count?: Prisma.SortOrder;
    error_count?: Prisma.SortOrder;
};
export type ImportJobsScalarRelationFilter = {
    is?: Prisma.ImportJobsWhereInput;
    isNot?: Prisma.ImportJobsWhereInput;
};
export type ImportJobsNullableScalarRelationFilter = {
    is?: Prisma.ImportJobsWhereInput | null;
    isNot?: Prisma.ImportJobsWhereInput | null;
};
export type ImportJobsCreateNestedManyWithoutCreated_by_relationInput = {
    create?: Prisma.XOR<Prisma.ImportJobsCreateWithoutCreated_by_relationInput, Prisma.ImportJobsUncheckedCreateWithoutCreated_by_relationInput> | Prisma.ImportJobsCreateWithoutCreated_by_relationInput[] | Prisma.ImportJobsUncheckedCreateWithoutCreated_by_relationInput[];
    connectOrCreate?: Prisma.ImportJobsCreateOrConnectWithoutCreated_by_relationInput | Prisma.ImportJobsCreateOrConnectWithoutCreated_by_relationInput[];
    createMany?: Prisma.ImportJobsCreateManyCreated_by_relationInputEnvelope;
    connect?: Prisma.ImportJobsWhereUniqueInput | Prisma.ImportJobsWhereUniqueInput[];
};
export type ImportJobsUncheckedCreateNestedManyWithoutCreated_by_relationInput = {
    create?: Prisma.XOR<Prisma.ImportJobsCreateWithoutCreated_by_relationInput, Prisma.ImportJobsUncheckedCreateWithoutCreated_by_relationInput> | Prisma.ImportJobsCreateWithoutCreated_by_relationInput[] | Prisma.ImportJobsUncheckedCreateWithoutCreated_by_relationInput[];
    connectOrCreate?: Prisma.ImportJobsCreateOrConnectWithoutCreated_by_relationInput | Prisma.ImportJobsCreateOrConnectWithoutCreated_by_relationInput[];
    createMany?: Prisma.ImportJobsCreateManyCreated_by_relationInputEnvelope;
    connect?: Prisma.ImportJobsWhereUniqueInput | Prisma.ImportJobsWhereUniqueInput[];
};
export type ImportJobsUpdateManyWithoutCreated_by_relationNestedInput = {
    create?: Prisma.XOR<Prisma.ImportJobsCreateWithoutCreated_by_relationInput, Prisma.ImportJobsUncheckedCreateWithoutCreated_by_relationInput> | Prisma.ImportJobsCreateWithoutCreated_by_relationInput[] | Prisma.ImportJobsUncheckedCreateWithoutCreated_by_relationInput[];
    connectOrCreate?: Prisma.ImportJobsCreateOrConnectWithoutCreated_by_relationInput | Prisma.ImportJobsCreateOrConnectWithoutCreated_by_relationInput[];
    upsert?: Prisma.ImportJobsUpsertWithWhereUniqueWithoutCreated_by_relationInput | Prisma.ImportJobsUpsertWithWhereUniqueWithoutCreated_by_relationInput[];
    createMany?: Prisma.ImportJobsCreateManyCreated_by_relationInputEnvelope;
    set?: Prisma.ImportJobsWhereUniqueInput | Prisma.ImportJobsWhereUniqueInput[];
    disconnect?: Prisma.ImportJobsWhereUniqueInput | Prisma.ImportJobsWhereUniqueInput[];
    delete?: Prisma.ImportJobsWhereUniqueInput | Prisma.ImportJobsWhereUniqueInput[];
    connect?: Prisma.ImportJobsWhereUniqueInput | Prisma.ImportJobsWhereUniqueInput[];
    update?: Prisma.ImportJobsUpdateWithWhereUniqueWithoutCreated_by_relationInput | Prisma.ImportJobsUpdateWithWhereUniqueWithoutCreated_by_relationInput[];
    updateMany?: Prisma.ImportJobsUpdateManyWithWhereWithoutCreated_by_relationInput | Prisma.ImportJobsUpdateManyWithWhereWithoutCreated_by_relationInput[];
    deleteMany?: Prisma.ImportJobsScalarWhereInput | Prisma.ImportJobsScalarWhereInput[];
};
export type ImportJobsUncheckedUpdateManyWithoutCreated_by_relationNestedInput = {
    create?: Prisma.XOR<Prisma.ImportJobsCreateWithoutCreated_by_relationInput, Prisma.ImportJobsUncheckedCreateWithoutCreated_by_relationInput> | Prisma.ImportJobsCreateWithoutCreated_by_relationInput[] | Prisma.ImportJobsUncheckedCreateWithoutCreated_by_relationInput[];
    connectOrCreate?: Prisma.ImportJobsCreateOrConnectWithoutCreated_by_relationInput | Prisma.ImportJobsCreateOrConnectWithoutCreated_by_relationInput[];
    upsert?: Prisma.ImportJobsUpsertWithWhereUniqueWithoutCreated_by_relationInput | Prisma.ImportJobsUpsertWithWhereUniqueWithoutCreated_by_relationInput[];
    createMany?: Prisma.ImportJobsCreateManyCreated_by_relationInputEnvelope;
    set?: Prisma.ImportJobsWhereUniqueInput | Prisma.ImportJobsWhereUniqueInput[];
    disconnect?: Prisma.ImportJobsWhereUniqueInput | Prisma.ImportJobsWhereUniqueInput[];
    delete?: Prisma.ImportJobsWhereUniqueInput | Prisma.ImportJobsWhereUniqueInput[];
    connect?: Prisma.ImportJobsWhereUniqueInput | Prisma.ImportJobsWhereUniqueInput[];
    update?: Prisma.ImportJobsUpdateWithWhereUniqueWithoutCreated_by_relationInput | Prisma.ImportJobsUpdateWithWhereUniqueWithoutCreated_by_relationInput[];
    updateMany?: Prisma.ImportJobsUpdateManyWithWhereWithoutCreated_by_relationInput | Prisma.ImportJobsUpdateManyWithWhereWithoutCreated_by_relationInput[];
    deleteMany?: Prisma.ImportJobsScalarWhereInput | Prisma.ImportJobsScalarWhereInput[];
};
export type ImportJobsCreateNestedManyWithoutFile_id_relationInput = {
    create?: Prisma.XOR<Prisma.ImportJobsCreateWithoutFile_id_relationInput, Prisma.ImportJobsUncheckedCreateWithoutFile_id_relationInput> | Prisma.ImportJobsCreateWithoutFile_id_relationInput[] | Prisma.ImportJobsUncheckedCreateWithoutFile_id_relationInput[];
    connectOrCreate?: Prisma.ImportJobsCreateOrConnectWithoutFile_id_relationInput | Prisma.ImportJobsCreateOrConnectWithoutFile_id_relationInput[];
    createMany?: Prisma.ImportJobsCreateManyFile_id_relationInputEnvelope;
    connect?: Prisma.ImportJobsWhereUniqueInput | Prisma.ImportJobsWhereUniqueInput[];
};
export type ImportJobsUncheckedCreateNestedManyWithoutFile_id_relationInput = {
    create?: Prisma.XOR<Prisma.ImportJobsCreateWithoutFile_id_relationInput, Prisma.ImportJobsUncheckedCreateWithoutFile_id_relationInput> | Prisma.ImportJobsCreateWithoutFile_id_relationInput[] | Prisma.ImportJobsUncheckedCreateWithoutFile_id_relationInput[];
    connectOrCreate?: Prisma.ImportJobsCreateOrConnectWithoutFile_id_relationInput | Prisma.ImportJobsCreateOrConnectWithoutFile_id_relationInput[];
    createMany?: Prisma.ImportJobsCreateManyFile_id_relationInputEnvelope;
    connect?: Prisma.ImportJobsWhereUniqueInput | Prisma.ImportJobsWhereUniqueInput[];
};
export type ImportJobsUpdateManyWithoutFile_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.ImportJobsCreateWithoutFile_id_relationInput, Prisma.ImportJobsUncheckedCreateWithoutFile_id_relationInput> | Prisma.ImportJobsCreateWithoutFile_id_relationInput[] | Prisma.ImportJobsUncheckedCreateWithoutFile_id_relationInput[];
    connectOrCreate?: Prisma.ImportJobsCreateOrConnectWithoutFile_id_relationInput | Prisma.ImportJobsCreateOrConnectWithoutFile_id_relationInput[];
    upsert?: Prisma.ImportJobsUpsertWithWhereUniqueWithoutFile_id_relationInput | Prisma.ImportJobsUpsertWithWhereUniqueWithoutFile_id_relationInput[];
    createMany?: Prisma.ImportJobsCreateManyFile_id_relationInputEnvelope;
    set?: Prisma.ImportJobsWhereUniqueInput | Prisma.ImportJobsWhereUniqueInput[];
    disconnect?: Prisma.ImportJobsWhereUniqueInput | Prisma.ImportJobsWhereUniqueInput[];
    delete?: Prisma.ImportJobsWhereUniqueInput | Prisma.ImportJobsWhereUniqueInput[];
    connect?: Prisma.ImportJobsWhereUniqueInput | Prisma.ImportJobsWhereUniqueInput[];
    update?: Prisma.ImportJobsUpdateWithWhereUniqueWithoutFile_id_relationInput | Prisma.ImportJobsUpdateWithWhereUniqueWithoutFile_id_relationInput[];
    updateMany?: Prisma.ImportJobsUpdateManyWithWhereWithoutFile_id_relationInput | Prisma.ImportJobsUpdateManyWithWhereWithoutFile_id_relationInput[];
    deleteMany?: Prisma.ImportJobsScalarWhereInput | Prisma.ImportJobsScalarWhereInput[];
};
export type ImportJobsUncheckedUpdateManyWithoutFile_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.ImportJobsCreateWithoutFile_id_relationInput, Prisma.ImportJobsUncheckedCreateWithoutFile_id_relationInput> | Prisma.ImportJobsCreateWithoutFile_id_relationInput[] | Prisma.ImportJobsUncheckedCreateWithoutFile_id_relationInput[];
    connectOrCreate?: Prisma.ImportJobsCreateOrConnectWithoutFile_id_relationInput | Prisma.ImportJobsCreateOrConnectWithoutFile_id_relationInput[];
    upsert?: Prisma.ImportJobsUpsertWithWhereUniqueWithoutFile_id_relationInput | Prisma.ImportJobsUpsertWithWhereUniqueWithoutFile_id_relationInput[];
    createMany?: Prisma.ImportJobsCreateManyFile_id_relationInputEnvelope;
    set?: Prisma.ImportJobsWhereUniqueInput | Prisma.ImportJobsWhereUniqueInput[];
    disconnect?: Prisma.ImportJobsWhereUniqueInput | Prisma.ImportJobsWhereUniqueInput[];
    delete?: Prisma.ImportJobsWhereUniqueInput | Prisma.ImportJobsWhereUniqueInput[];
    connect?: Prisma.ImportJobsWhereUniqueInput | Prisma.ImportJobsWhereUniqueInput[];
    update?: Prisma.ImportJobsUpdateWithWhereUniqueWithoutFile_id_relationInput | Prisma.ImportJobsUpdateWithWhereUniqueWithoutFile_id_relationInput[];
    updateMany?: Prisma.ImportJobsUpdateManyWithWhereWithoutFile_id_relationInput | Prisma.ImportJobsUpdateManyWithWhereWithoutFile_id_relationInput[];
    deleteMany?: Prisma.ImportJobsScalarWhereInput | Prisma.ImportJobsScalarWhereInput[];
};
export type ImportJobsCreateNestedOneWithoutImport_job_items_import_job_id_relInput = {
    create?: Prisma.XOR<Prisma.ImportJobsCreateWithoutImport_job_items_import_job_id_relInput, Prisma.ImportJobsUncheckedCreateWithoutImport_job_items_import_job_id_relInput>;
    connectOrCreate?: Prisma.ImportJobsCreateOrConnectWithoutImport_job_items_import_job_id_relInput;
    connect?: Prisma.ImportJobsWhereUniqueInput;
};
export type ImportJobsUpdateOneRequiredWithoutImport_job_items_import_job_id_relNestedInput = {
    create?: Prisma.XOR<Prisma.ImportJobsCreateWithoutImport_job_items_import_job_id_relInput, Prisma.ImportJobsUncheckedCreateWithoutImport_job_items_import_job_id_relInput>;
    connectOrCreate?: Prisma.ImportJobsCreateOrConnectWithoutImport_job_items_import_job_id_relInput;
    upsert?: Prisma.ImportJobsUpsertWithoutImport_job_items_import_job_id_relInput;
    connect?: Prisma.ImportJobsWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.ImportJobsUpdateToOneWithWhereWithoutImport_job_items_import_job_id_relInput, Prisma.ImportJobsUpdateWithoutImport_job_items_import_job_id_relInput>, Prisma.ImportJobsUncheckedUpdateWithoutImport_job_items_import_job_id_relInput>;
};
export type ImportJobsCreateNestedOneWithoutQuestion_import_sources_import_job_id_relInput = {
    create?: Prisma.XOR<Prisma.ImportJobsCreateWithoutQuestion_import_sources_import_job_id_relInput, Prisma.ImportJobsUncheckedCreateWithoutQuestion_import_sources_import_job_id_relInput>;
    connectOrCreate?: Prisma.ImportJobsCreateOrConnectWithoutQuestion_import_sources_import_job_id_relInput;
    connect?: Prisma.ImportJobsWhereUniqueInput;
};
export type ImportJobsUpdateOneRequiredWithoutQuestion_import_sources_import_job_id_relNestedInput = {
    create?: Prisma.XOR<Prisma.ImportJobsCreateWithoutQuestion_import_sources_import_job_id_relInput, Prisma.ImportJobsUncheckedCreateWithoutQuestion_import_sources_import_job_id_relInput>;
    connectOrCreate?: Prisma.ImportJobsCreateOrConnectWithoutQuestion_import_sources_import_job_id_relInput;
    upsert?: Prisma.ImportJobsUpsertWithoutQuestion_import_sources_import_job_id_relInput;
    connect?: Prisma.ImportJobsWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.ImportJobsUpdateToOneWithWhereWithoutQuestion_import_sources_import_job_id_relInput, Prisma.ImportJobsUpdateWithoutQuestion_import_sources_import_job_id_relInput>, Prisma.ImportJobsUncheckedUpdateWithoutQuestion_import_sources_import_job_id_relInput>;
};
export type ImportJobsCreateNestedOneWithoutExam_registrations_import_job_id_relInput = {
    create?: Prisma.XOR<Prisma.ImportJobsCreateWithoutExam_registrations_import_job_id_relInput, Prisma.ImportJobsUncheckedCreateWithoutExam_registrations_import_job_id_relInput>;
    connectOrCreate?: Prisma.ImportJobsCreateOrConnectWithoutExam_registrations_import_job_id_relInput;
    connect?: Prisma.ImportJobsWhereUniqueInput;
};
export type ImportJobsUpdateOneWithoutExam_registrations_import_job_id_relNestedInput = {
    create?: Prisma.XOR<Prisma.ImportJobsCreateWithoutExam_registrations_import_job_id_relInput, Prisma.ImportJobsUncheckedCreateWithoutExam_registrations_import_job_id_relInput>;
    connectOrCreate?: Prisma.ImportJobsCreateOrConnectWithoutExam_registrations_import_job_id_relInput;
    upsert?: Prisma.ImportJobsUpsertWithoutExam_registrations_import_job_id_relInput;
    disconnect?: Prisma.ImportJobsWhereInput | boolean;
    delete?: Prisma.ImportJobsWhereInput | boolean;
    connect?: Prisma.ImportJobsWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.ImportJobsUpdateToOneWithWhereWithoutExam_registrations_import_job_id_relInput, Prisma.ImportJobsUpdateWithoutExam_registrations_import_job_id_relInput>, Prisma.ImportJobsUncheckedUpdateWithoutExam_registrations_import_job_id_relInput>;
};
export type ImportJobsCreateWithoutCreated_by_relationInput = {
    id?: string;
    type: string;
    parser_version?: string | null;
    status: string;
    total_count?: number;
    success_count?: number;
    error_count?: number;
    accepted_at?: Date | string | null;
    file_id_relation: Prisma.FilesCreateNestedOneWithoutImport_jobs_file_id_relInput;
    import_job_items_import_job_id_rel?: Prisma.ImportJobItemsCreateNestedManyWithoutImport_job_id_relationInput;
    question_import_sources_import_job_id_rel?: Prisma.QuestionImportSourcesCreateNestedManyWithoutImport_job_id_relationInput;
    exam_registrations_import_job_id_rel?: Prisma.ExamRegistrationsCreateNestedManyWithoutImport_job_id_relationInput;
};
export type ImportJobsUncheckedCreateWithoutCreated_by_relationInput = {
    id?: string;
    type: string;
    file_id: string;
    parser_version?: string | null;
    status: string;
    total_count?: number;
    success_count?: number;
    error_count?: number;
    accepted_at?: Date | string | null;
    import_job_items_import_job_id_rel?: Prisma.ImportJobItemsUncheckedCreateNestedManyWithoutImport_job_id_relationInput;
    question_import_sources_import_job_id_rel?: Prisma.QuestionImportSourcesUncheckedCreateNestedManyWithoutImport_job_id_relationInput;
    exam_registrations_import_job_id_rel?: Prisma.ExamRegistrationsUncheckedCreateNestedManyWithoutImport_job_id_relationInput;
};
export type ImportJobsCreateOrConnectWithoutCreated_by_relationInput = {
    where: Prisma.ImportJobsWhereUniqueInput;
    create: Prisma.XOR<Prisma.ImportJobsCreateWithoutCreated_by_relationInput, Prisma.ImportJobsUncheckedCreateWithoutCreated_by_relationInput>;
};
export type ImportJobsCreateManyCreated_by_relationInputEnvelope = {
    data: Prisma.ImportJobsCreateManyCreated_by_relationInput | Prisma.ImportJobsCreateManyCreated_by_relationInput[];
    skipDuplicates?: boolean;
};
export type ImportJobsUpsertWithWhereUniqueWithoutCreated_by_relationInput = {
    where: Prisma.ImportJobsWhereUniqueInput;
    update: Prisma.XOR<Prisma.ImportJobsUpdateWithoutCreated_by_relationInput, Prisma.ImportJobsUncheckedUpdateWithoutCreated_by_relationInput>;
    create: Prisma.XOR<Prisma.ImportJobsCreateWithoutCreated_by_relationInput, Prisma.ImportJobsUncheckedCreateWithoutCreated_by_relationInput>;
};
export type ImportJobsUpdateWithWhereUniqueWithoutCreated_by_relationInput = {
    where: Prisma.ImportJobsWhereUniqueInput;
    data: Prisma.XOR<Prisma.ImportJobsUpdateWithoutCreated_by_relationInput, Prisma.ImportJobsUncheckedUpdateWithoutCreated_by_relationInput>;
};
export type ImportJobsUpdateManyWithWhereWithoutCreated_by_relationInput = {
    where: Prisma.ImportJobsScalarWhereInput;
    data: Prisma.XOR<Prisma.ImportJobsUpdateManyMutationInput, Prisma.ImportJobsUncheckedUpdateManyWithoutCreated_by_relationInput>;
};
export type ImportJobsScalarWhereInput = {
    AND?: Prisma.ImportJobsScalarWhereInput | Prisma.ImportJobsScalarWhereInput[];
    OR?: Prisma.ImportJobsScalarWhereInput[];
    NOT?: Prisma.ImportJobsScalarWhereInput | Prisma.ImportJobsScalarWhereInput[];
    id?: Prisma.UuidFilter<"ImportJobs"> | string;
    type?: Prisma.StringFilter<"ImportJobs"> | string;
    file_id?: Prisma.UuidFilter<"ImportJobs"> | string;
    parser_version?: Prisma.StringNullableFilter<"ImportJobs"> | string | null;
    status?: Prisma.StringFilter<"ImportJobs"> | string;
    total_count?: Prisma.IntFilter<"ImportJobs"> | number;
    success_count?: Prisma.IntFilter<"ImportJobs"> | number;
    error_count?: Prisma.IntFilter<"ImportJobs"> | number;
    created_by?: Prisma.UuidFilter<"ImportJobs"> | string;
    accepted_at?: Prisma.DateTimeNullableFilter<"ImportJobs"> | Date | string | null;
};
export type ImportJobsCreateWithoutFile_id_relationInput = {
    id?: string;
    type: string;
    parser_version?: string | null;
    status: string;
    total_count?: number;
    success_count?: number;
    error_count?: number;
    accepted_at?: Date | string | null;
    created_by_relation: Prisma.UsersCreateNestedOneWithoutImport_jobs_created_by_relInput;
    import_job_items_import_job_id_rel?: Prisma.ImportJobItemsCreateNestedManyWithoutImport_job_id_relationInput;
    question_import_sources_import_job_id_rel?: Prisma.QuestionImportSourcesCreateNestedManyWithoutImport_job_id_relationInput;
    exam_registrations_import_job_id_rel?: Prisma.ExamRegistrationsCreateNestedManyWithoutImport_job_id_relationInput;
};
export type ImportJobsUncheckedCreateWithoutFile_id_relationInput = {
    id?: string;
    type: string;
    parser_version?: string | null;
    status: string;
    total_count?: number;
    success_count?: number;
    error_count?: number;
    created_by: string;
    accepted_at?: Date | string | null;
    import_job_items_import_job_id_rel?: Prisma.ImportJobItemsUncheckedCreateNestedManyWithoutImport_job_id_relationInput;
    question_import_sources_import_job_id_rel?: Prisma.QuestionImportSourcesUncheckedCreateNestedManyWithoutImport_job_id_relationInput;
    exam_registrations_import_job_id_rel?: Prisma.ExamRegistrationsUncheckedCreateNestedManyWithoutImport_job_id_relationInput;
};
export type ImportJobsCreateOrConnectWithoutFile_id_relationInput = {
    where: Prisma.ImportJobsWhereUniqueInput;
    create: Prisma.XOR<Prisma.ImportJobsCreateWithoutFile_id_relationInput, Prisma.ImportJobsUncheckedCreateWithoutFile_id_relationInput>;
};
export type ImportJobsCreateManyFile_id_relationInputEnvelope = {
    data: Prisma.ImportJobsCreateManyFile_id_relationInput | Prisma.ImportJobsCreateManyFile_id_relationInput[];
    skipDuplicates?: boolean;
};
export type ImportJobsUpsertWithWhereUniqueWithoutFile_id_relationInput = {
    where: Prisma.ImportJobsWhereUniqueInput;
    update: Prisma.XOR<Prisma.ImportJobsUpdateWithoutFile_id_relationInput, Prisma.ImportJobsUncheckedUpdateWithoutFile_id_relationInput>;
    create: Prisma.XOR<Prisma.ImportJobsCreateWithoutFile_id_relationInput, Prisma.ImportJobsUncheckedCreateWithoutFile_id_relationInput>;
};
export type ImportJobsUpdateWithWhereUniqueWithoutFile_id_relationInput = {
    where: Prisma.ImportJobsWhereUniqueInput;
    data: Prisma.XOR<Prisma.ImportJobsUpdateWithoutFile_id_relationInput, Prisma.ImportJobsUncheckedUpdateWithoutFile_id_relationInput>;
};
export type ImportJobsUpdateManyWithWhereWithoutFile_id_relationInput = {
    where: Prisma.ImportJobsScalarWhereInput;
    data: Prisma.XOR<Prisma.ImportJobsUpdateManyMutationInput, Prisma.ImportJobsUncheckedUpdateManyWithoutFile_id_relationInput>;
};
export type ImportJobsCreateWithoutImport_job_items_import_job_id_relInput = {
    id?: string;
    type: string;
    parser_version?: string | null;
    status: string;
    total_count?: number;
    success_count?: number;
    error_count?: number;
    accepted_at?: Date | string | null;
    file_id_relation: Prisma.FilesCreateNestedOneWithoutImport_jobs_file_id_relInput;
    created_by_relation: Prisma.UsersCreateNestedOneWithoutImport_jobs_created_by_relInput;
    question_import_sources_import_job_id_rel?: Prisma.QuestionImportSourcesCreateNestedManyWithoutImport_job_id_relationInput;
    exam_registrations_import_job_id_rel?: Prisma.ExamRegistrationsCreateNestedManyWithoutImport_job_id_relationInput;
};
export type ImportJobsUncheckedCreateWithoutImport_job_items_import_job_id_relInput = {
    id?: string;
    type: string;
    file_id: string;
    parser_version?: string | null;
    status: string;
    total_count?: number;
    success_count?: number;
    error_count?: number;
    created_by: string;
    accepted_at?: Date | string | null;
    question_import_sources_import_job_id_rel?: Prisma.QuestionImportSourcesUncheckedCreateNestedManyWithoutImport_job_id_relationInput;
    exam_registrations_import_job_id_rel?: Prisma.ExamRegistrationsUncheckedCreateNestedManyWithoutImport_job_id_relationInput;
};
export type ImportJobsCreateOrConnectWithoutImport_job_items_import_job_id_relInput = {
    where: Prisma.ImportJobsWhereUniqueInput;
    create: Prisma.XOR<Prisma.ImportJobsCreateWithoutImport_job_items_import_job_id_relInput, Prisma.ImportJobsUncheckedCreateWithoutImport_job_items_import_job_id_relInput>;
};
export type ImportJobsUpsertWithoutImport_job_items_import_job_id_relInput = {
    update: Prisma.XOR<Prisma.ImportJobsUpdateWithoutImport_job_items_import_job_id_relInput, Prisma.ImportJobsUncheckedUpdateWithoutImport_job_items_import_job_id_relInput>;
    create: Prisma.XOR<Prisma.ImportJobsCreateWithoutImport_job_items_import_job_id_relInput, Prisma.ImportJobsUncheckedCreateWithoutImport_job_items_import_job_id_relInput>;
    where?: Prisma.ImportJobsWhereInput;
};
export type ImportJobsUpdateToOneWithWhereWithoutImport_job_items_import_job_id_relInput = {
    where?: Prisma.ImportJobsWhereInput;
    data: Prisma.XOR<Prisma.ImportJobsUpdateWithoutImport_job_items_import_job_id_relInput, Prisma.ImportJobsUncheckedUpdateWithoutImport_job_items_import_job_id_relInput>;
};
export type ImportJobsUpdateWithoutImport_job_items_import_job_id_relInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.StringFieldUpdateOperationsInput | string;
    parser_version?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    total_count?: Prisma.IntFieldUpdateOperationsInput | number;
    success_count?: Prisma.IntFieldUpdateOperationsInput | number;
    error_count?: Prisma.IntFieldUpdateOperationsInput | number;
    accepted_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    file_id_relation?: Prisma.FilesUpdateOneRequiredWithoutImport_jobs_file_id_relNestedInput;
    created_by_relation?: Prisma.UsersUpdateOneRequiredWithoutImport_jobs_created_by_relNestedInput;
    question_import_sources_import_job_id_rel?: Prisma.QuestionImportSourcesUpdateManyWithoutImport_job_id_relationNestedInput;
    exam_registrations_import_job_id_rel?: Prisma.ExamRegistrationsUpdateManyWithoutImport_job_id_relationNestedInput;
};
export type ImportJobsUncheckedUpdateWithoutImport_job_items_import_job_id_relInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.StringFieldUpdateOperationsInput | string;
    file_id?: Prisma.StringFieldUpdateOperationsInput | string;
    parser_version?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    total_count?: Prisma.IntFieldUpdateOperationsInput | number;
    success_count?: Prisma.IntFieldUpdateOperationsInput | number;
    error_count?: Prisma.IntFieldUpdateOperationsInput | number;
    created_by?: Prisma.StringFieldUpdateOperationsInput | string;
    accepted_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    question_import_sources_import_job_id_rel?: Prisma.QuestionImportSourcesUncheckedUpdateManyWithoutImport_job_id_relationNestedInput;
    exam_registrations_import_job_id_rel?: Prisma.ExamRegistrationsUncheckedUpdateManyWithoutImport_job_id_relationNestedInput;
};
export type ImportJobsCreateWithoutQuestion_import_sources_import_job_id_relInput = {
    id?: string;
    type: string;
    parser_version?: string | null;
    status: string;
    total_count?: number;
    success_count?: number;
    error_count?: number;
    accepted_at?: Date | string | null;
    file_id_relation: Prisma.FilesCreateNestedOneWithoutImport_jobs_file_id_relInput;
    created_by_relation: Prisma.UsersCreateNestedOneWithoutImport_jobs_created_by_relInput;
    import_job_items_import_job_id_rel?: Prisma.ImportJobItemsCreateNestedManyWithoutImport_job_id_relationInput;
    exam_registrations_import_job_id_rel?: Prisma.ExamRegistrationsCreateNestedManyWithoutImport_job_id_relationInput;
};
export type ImportJobsUncheckedCreateWithoutQuestion_import_sources_import_job_id_relInput = {
    id?: string;
    type: string;
    file_id: string;
    parser_version?: string | null;
    status: string;
    total_count?: number;
    success_count?: number;
    error_count?: number;
    created_by: string;
    accepted_at?: Date | string | null;
    import_job_items_import_job_id_rel?: Prisma.ImportJobItemsUncheckedCreateNestedManyWithoutImport_job_id_relationInput;
    exam_registrations_import_job_id_rel?: Prisma.ExamRegistrationsUncheckedCreateNestedManyWithoutImport_job_id_relationInput;
};
export type ImportJobsCreateOrConnectWithoutQuestion_import_sources_import_job_id_relInput = {
    where: Prisma.ImportJobsWhereUniqueInput;
    create: Prisma.XOR<Prisma.ImportJobsCreateWithoutQuestion_import_sources_import_job_id_relInput, Prisma.ImportJobsUncheckedCreateWithoutQuestion_import_sources_import_job_id_relInput>;
};
export type ImportJobsUpsertWithoutQuestion_import_sources_import_job_id_relInput = {
    update: Prisma.XOR<Prisma.ImportJobsUpdateWithoutQuestion_import_sources_import_job_id_relInput, Prisma.ImportJobsUncheckedUpdateWithoutQuestion_import_sources_import_job_id_relInput>;
    create: Prisma.XOR<Prisma.ImportJobsCreateWithoutQuestion_import_sources_import_job_id_relInput, Prisma.ImportJobsUncheckedCreateWithoutQuestion_import_sources_import_job_id_relInput>;
    where?: Prisma.ImportJobsWhereInput;
};
export type ImportJobsUpdateToOneWithWhereWithoutQuestion_import_sources_import_job_id_relInput = {
    where?: Prisma.ImportJobsWhereInput;
    data: Prisma.XOR<Prisma.ImportJobsUpdateWithoutQuestion_import_sources_import_job_id_relInput, Prisma.ImportJobsUncheckedUpdateWithoutQuestion_import_sources_import_job_id_relInput>;
};
export type ImportJobsUpdateWithoutQuestion_import_sources_import_job_id_relInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.StringFieldUpdateOperationsInput | string;
    parser_version?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    total_count?: Prisma.IntFieldUpdateOperationsInput | number;
    success_count?: Prisma.IntFieldUpdateOperationsInput | number;
    error_count?: Prisma.IntFieldUpdateOperationsInput | number;
    accepted_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    file_id_relation?: Prisma.FilesUpdateOneRequiredWithoutImport_jobs_file_id_relNestedInput;
    created_by_relation?: Prisma.UsersUpdateOneRequiredWithoutImport_jobs_created_by_relNestedInput;
    import_job_items_import_job_id_rel?: Prisma.ImportJobItemsUpdateManyWithoutImport_job_id_relationNestedInput;
    exam_registrations_import_job_id_rel?: Prisma.ExamRegistrationsUpdateManyWithoutImport_job_id_relationNestedInput;
};
export type ImportJobsUncheckedUpdateWithoutQuestion_import_sources_import_job_id_relInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.StringFieldUpdateOperationsInput | string;
    file_id?: Prisma.StringFieldUpdateOperationsInput | string;
    parser_version?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    total_count?: Prisma.IntFieldUpdateOperationsInput | number;
    success_count?: Prisma.IntFieldUpdateOperationsInput | number;
    error_count?: Prisma.IntFieldUpdateOperationsInput | number;
    created_by?: Prisma.StringFieldUpdateOperationsInput | string;
    accepted_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    import_job_items_import_job_id_rel?: Prisma.ImportJobItemsUncheckedUpdateManyWithoutImport_job_id_relationNestedInput;
    exam_registrations_import_job_id_rel?: Prisma.ExamRegistrationsUncheckedUpdateManyWithoutImport_job_id_relationNestedInput;
};
export type ImportJobsCreateWithoutExam_registrations_import_job_id_relInput = {
    id?: string;
    type: string;
    parser_version?: string | null;
    status: string;
    total_count?: number;
    success_count?: number;
    error_count?: number;
    accepted_at?: Date | string | null;
    file_id_relation: Prisma.FilesCreateNestedOneWithoutImport_jobs_file_id_relInput;
    created_by_relation: Prisma.UsersCreateNestedOneWithoutImport_jobs_created_by_relInput;
    import_job_items_import_job_id_rel?: Prisma.ImportJobItemsCreateNestedManyWithoutImport_job_id_relationInput;
    question_import_sources_import_job_id_rel?: Prisma.QuestionImportSourcesCreateNestedManyWithoutImport_job_id_relationInput;
};
export type ImportJobsUncheckedCreateWithoutExam_registrations_import_job_id_relInput = {
    id?: string;
    type: string;
    file_id: string;
    parser_version?: string | null;
    status: string;
    total_count?: number;
    success_count?: number;
    error_count?: number;
    created_by: string;
    accepted_at?: Date | string | null;
    import_job_items_import_job_id_rel?: Prisma.ImportJobItemsUncheckedCreateNestedManyWithoutImport_job_id_relationInput;
    question_import_sources_import_job_id_rel?: Prisma.QuestionImportSourcesUncheckedCreateNestedManyWithoutImport_job_id_relationInput;
};
export type ImportJobsCreateOrConnectWithoutExam_registrations_import_job_id_relInput = {
    where: Prisma.ImportJobsWhereUniqueInput;
    create: Prisma.XOR<Prisma.ImportJobsCreateWithoutExam_registrations_import_job_id_relInput, Prisma.ImportJobsUncheckedCreateWithoutExam_registrations_import_job_id_relInput>;
};
export type ImportJobsUpsertWithoutExam_registrations_import_job_id_relInput = {
    update: Prisma.XOR<Prisma.ImportJobsUpdateWithoutExam_registrations_import_job_id_relInput, Prisma.ImportJobsUncheckedUpdateWithoutExam_registrations_import_job_id_relInput>;
    create: Prisma.XOR<Prisma.ImportJobsCreateWithoutExam_registrations_import_job_id_relInput, Prisma.ImportJobsUncheckedCreateWithoutExam_registrations_import_job_id_relInput>;
    where?: Prisma.ImportJobsWhereInput;
};
export type ImportJobsUpdateToOneWithWhereWithoutExam_registrations_import_job_id_relInput = {
    where?: Prisma.ImportJobsWhereInput;
    data: Prisma.XOR<Prisma.ImportJobsUpdateWithoutExam_registrations_import_job_id_relInput, Prisma.ImportJobsUncheckedUpdateWithoutExam_registrations_import_job_id_relInput>;
};
export type ImportJobsUpdateWithoutExam_registrations_import_job_id_relInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.StringFieldUpdateOperationsInput | string;
    parser_version?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    total_count?: Prisma.IntFieldUpdateOperationsInput | number;
    success_count?: Prisma.IntFieldUpdateOperationsInput | number;
    error_count?: Prisma.IntFieldUpdateOperationsInput | number;
    accepted_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    file_id_relation?: Prisma.FilesUpdateOneRequiredWithoutImport_jobs_file_id_relNestedInput;
    created_by_relation?: Prisma.UsersUpdateOneRequiredWithoutImport_jobs_created_by_relNestedInput;
    import_job_items_import_job_id_rel?: Prisma.ImportJobItemsUpdateManyWithoutImport_job_id_relationNestedInput;
    question_import_sources_import_job_id_rel?: Prisma.QuestionImportSourcesUpdateManyWithoutImport_job_id_relationNestedInput;
};
export type ImportJobsUncheckedUpdateWithoutExam_registrations_import_job_id_relInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.StringFieldUpdateOperationsInput | string;
    file_id?: Prisma.StringFieldUpdateOperationsInput | string;
    parser_version?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    total_count?: Prisma.IntFieldUpdateOperationsInput | number;
    success_count?: Prisma.IntFieldUpdateOperationsInput | number;
    error_count?: Prisma.IntFieldUpdateOperationsInput | number;
    created_by?: Prisma.StringFieldUpdateOperationsInput | string;
    accepted_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    import_job_items_import_job_id_rel?: Prisma.ImportJobItemsUncheckedUpdateManyWithoutImport_job_id_relationNestedInput;
    question_import_sources_import_job_id_rel?: Prisma.QuestionImportSourcesUncheckedUpdateManyWithoutImport_job_id_relationNestedInput;
};
export type ImportJobsCreateManyCreated_by_relationInput = {
    id?: string;
    type: string;
    file_id: string;
    parser_version?: string | null;
    status: string;
    total_count?: number;
    success_count?: number;
    error_count?: number;
    accepted_at?: Date | string | null;
};
export type ImportJobsUpdateWithoutCreated_by_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.StringFieldUpdateOperationsInput | string;
    parser_version?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    total_count?: Prisma.IntFieldUpdateOperationsInput | number;
    success_count?: Prisma.IntFieldUpdateOperationsInput | number;
    error_count?: Prisma.IntFieldUpdateOperationsInput | number;
    accepted_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    file_id_relation?: Prisma.FilesUpdateOneRequiredWithoutImport_jobs_file_id_relNestedInput;
    import_job_items_import_job_id_rel?: Prisma.ImportJobItemsUpdateManyWithoutImport_job_id_relationNestedInput;
    question_import_sources_import_job_id_rel?: Prisma.QuestionImportSourcesUpdateManyWithoutImport_job_id_relationNestedInput;
    exam_registrations_import_job_id_rel?: Prisma.ExamRegistrationsUpdateManyWithoutImport_job_id_relationNestedInput;
};
export type ImportJobsUncheckedUpdateWithoutCreated_by_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.StringFieldUpdateOperationsInput | string;
    file_id?: Prisma.StringFieldUpdateOperationsInput | string;
    parser_version?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    total_count?: Prisma.IntFieldUpdateOperationsInput | number;
    success_count?: Prisma.IntFieldUpdateOperationsInput | number;
    error_count?: Prisma.IntFieldUpdateOperationsInput | number;
    accepted_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    import_job_items_import_job_id_rel?: Prisma.ImportJobItemsUncheckedUpdateManyWithoutImport_job_id_relationNestedInput;
    question_import_sources_import_job_id_rel?: Prisma.QuestionImportSourcesUncheckedUpdateManyWithoutImport_job_id_relationNestedInput;
    exam_registrations_import_job_id_rel?: Prisma.ExamRegistrationsUncheckedUpdateManyWithoutImport_job_id_relationNestedInput;
};
export type ImportJobsUncheckedUpdateManyWithoutCreated_by_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.StringFieldUpdateOperationsInput | string;
    file_id?: Prisma.StringFieldUpdateOperationsInput | string;
    parser_version?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    total_count?: Prisma.IntFieldUpdateOperationsInput | number;
    success_count?: Prisma.IntFieldUpdateOperationsInput | number;
    error_count?: Prisma.IntFieldUpdateOperationsInput | number;
    accepted_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type ImportJobsCreateManyFile_id_relationInput = {
    id?: string;
    type: string;
    parser_version?: string | null;
    status: string;
    total_count?: number;
    success_count?: number;
    error_count?: number;
    created_by: string;
    accepted_at?: Date | string | null;
};
export type ImportJobsUpdateWithoutFile_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.StringFieldUpdateOperationsInput | string;
    parser_version?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    total_count?: Prisma.IntFieldUpdateOperationsInput | number;
    success_count?: Prisma.IntFieldUpdateOperationsInput | number;
    error_count?: Prisma.IntFieldUpdateOperationsInput | number;
    accepted_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    created_by_relation?: Prisma.UsersUpdateOneRequiredWithoutImport_jobs_created_by_relNestedInput;
    import_job_items_import_job_id_rel?: Prisma.ImportJobItemsUpdateManyWithoutImport_job_id_relationNestedInput;
    question_import_sources_import_job_id_rel?: Prisma.QuestionImportSourcesUpdateManyWithoutImport_job_id_relationNestedInput;
    exam_registrations_import_job_id_rel?: Prisma.ExamRegistrationsUpdateManyWithoutImport_job_id_relationNestedInput;
};
export type ImportJobsUncheckedUpdateWithoutFile_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.StringFieldUpdateOperationsInput | string;
    parser_version?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    total_count?: Prisma.IntFieldUpdateOperationsInput | number;
    success_count?: Prisma.IntFieldUpdateOperationsInput | number;
    error_count?: Prisma.IntFieldUpdateOperationsInput | number;
    created_by?: Prisma.StringFieldUpdateOperationsInput | string;
    accepted_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    import_job_items_import_job_id_rel?: Prisma.ImportJobItemsUncheckedUpdateManyWithoutImport_job_id_relationNestedInput;
    question_import_sources_import_job_id_rel?: Prisma.QuestionImportSourcesUncheckedUpdateManyWithoutImport_job_id_relationNestedInput;
    exam_registrations_import_job_id_rel?: Prisma.ExamRegistrationsUncheckedUpdateManyWithoutImport_job_id_relationNestedInput;
};
export type ImportJobsUncheckedUpdateManyWithoutFile_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.StringFieldUpdateOperationsInput | string;
    parser_version?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    total_count?: Prisma.IntFieldUpdateOperationsInput | number;
    success_count?: Prisma.IntFieldUpdateOperationsInput | number;
    error_count?: Prisma.IntFieldUpdateOperationsInput | number;
    created_by?: Prisma.StringFieldUpdateOperationsInput | string;
    accepted_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type ImportJobsCountOutputType = {
    import_job_items_import_job_id_rel: number;
    question_import_sources_import_job_id_rel: number;
    exam_registrations_import_job_id_rel: number;
};
export type ImportJobsCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    import_job_items_import_job_id_rel?: boolean | ImportJobsCountOutputTypeCountImport_job_items_import_job_id_relArgs;
    question_import_sources_import_job_id_rel?: boolean | ImportJobsCountOutputTypeCountQuestion_import_sources_import_job_id_relArgs;
    exam_registrations_import_job_id_rel?: boolean | ImportJobsCountOutputTypeCountExam_registrations_import_job_id_relArgs;
};
export type ImportJobsCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ImportJobsCountOutputTypeSelect<ExtArgs> | null;
};
export type ImportJobsCountOutputTypeCountImport_job_items_import_job_id_relArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ImportJobItemsWhereInput;
};
export type ImportJobsCountOutputTypeCountQuestion_import_sources_import_job_id_relArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.QuestionImportSourcesWhereInput;
};
export type ImportJobsCountOutputTypeCountExam_registrations_import_job_id_relArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ExamRegistrationsWhereInput;
};
export type ImportJobsSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    type?: boolean;
    file_id?: boolean;
    parser_version?: boolean;
    status?: boolean;
    total_count?: boolean;
    success_count?: boolean;
    error_count?: boolean;
    created_by?: boolean;
    accepted_at?: boolean;
    file_id_relation?: boolean | Prisma.FilesDefaultArgs<ExtArgs>;
    created_by_relation?: boolean | Prisma.UsersDefaultArgs<ExtArgs>;
    import_job_items_import_job_id_rel?: boolean | Prisma.ImportJobs$import_job_items_import_job_id_relArgs<ExtArgs>;
    question_import_sources_import_job_id_rel?: boolean | Prisma.ImportJobs$question_import_sources_import_job_id_relArgs<ExtArgs>;
    exam_registrations_import_job_id_rel?: boolean | Prisma.ImportJobs$exam_registrations_import_job_id_relArgs<ExtArgs>;
    _count?: boolean | Prisma.ImportJobsCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["importJobs"]>;
export type ImportJobsSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    type?: boolean;
    file_id?: boolean;
    parser_version?: boolean;
    status?: boolean;
    total_count?: boolean;
    success_count?: boolean;
    error_count?: boolean;
    created_by?: boolean;
    accepted_at?: boolean;
    file_id_relation?: boolean | Prisma.FilesDefaultArgs<ExtArgs>;
    created_by_relation?: boolean | Prisma.UsersDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["importJobs"]>;
export type ImportJobsSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    type?: boolean;
    file_id?: boolean;
    parser_version?: boolean;
    status?: boolean;
    total_count?: boolean;
    success_count?: boolean;
    error_count?: boolean;
    created_by?: boolean;
    accepted_at?: boolean;
    file_id_relation?: boolean | Prisma.FilesDefaultArgs<ExtArgs>;
    created_by_relation?: boolean | Prisma.UsersDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["importJobs"]>;
export type ImportJobsSelectScalar = {
    id?: boolean;
    type?: boolean;
    file_id?: boolean;
    parser_version?: boolean;
    status?: boolean;
    total_count?: boolean;
    success_count?: boolean;
    error_count?: boolean;
    created_by?: boolean;
    accepted_at?: boolean;
};
export type ImportJobsOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "type" | "file_id" | "parser_version" | "status" | "total_count" | "success_count" | "error_count" | "created_by" | "accepted_at", ExtArgs["result"]["importJobs"]>;
export type ImportJobsInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    file_id_relation?: boolean | Prisma.FilesDefaultArgs<ExtArgs>;
    created_by_relation?: boolean | Prisma.UsersDefaultArgs<ExtArgs>;
    import_job_items_import_job_id_rel?: boolean | Prisma.ImportJobs$import_job_items_import_job_id_relArgs<ExtArgs>;
    question_import_sources_import_job_id_rel?: boolean | Prisma.ImportJobs$question_import_sources_import_job_id_relArgs<ExtArgs>;
    exam_registrations_import_job_id_rel?: boolean | Prisma.ImportJobs$exam_registrations_import_job_id_relArgs<ExtArgs>;
    _count?: boolean | Prisma.ImportJobsCountOutputTypeDefaultArgs<ExtArgs>;
};
export type ImportJobsIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    file_id_relation?: boolean | Prisma.FilesDefaultArgs<ExtArgs>;
    created_by_relation?: boolean | Prisma.UsersDefaultArgs<ExtArgs>;
};
export type ImportJobsIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    file_id_relation?: boolean | Prisma.FilesDefaultArgs<ExtArgs>;
    created_by_relation?: boolean | Prisma.UsersDefaultArgs<ExtArgs>;
};
export type $ImportJobsPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "ImportJobs";
    objects: {
        file_id_relation: Prisma.$FilesPayload<ExtArgs>;
        created_by_relation: Prisma.$UsersPayload<ExtArgs>;
        import_job_items_import_job_id_rel: Prisma.$ImportJobItemsPayload<ExtArgs>[];
        question_import_sources_import_job_id_rel: Prisma.$QuestionImportSourcesPayload<ExtArgs>[];
        exam_registrations_import_job_id_rel: Prisma.$ExamRegistrationsPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        type: string;
        file_id: string;
        parser_version: string | null;
        status: string;
        total_count: number;
        success_count: number;
        error_count: number;
        created_by: string;
        accepted_at: Date | null;
    }, ExtArgs["result"]["importJobs"]>;
    composites: {};
};
export type ImportJobsGetPayload<S extends boolean | null | undefined | ImportJobsDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$ImportJobsPayload, S>;
export type ImportJobsCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<ImportJobsFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: ImportJobsCountAggregateInputType | true;
};
export interface ImportJobsDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['ImportJobs'];
        meta: {
            name: 'ImportJobs';
        };
    };
    findUnique<T extends ImportJobsFindUniqueArgs>(args: Prisma.SelectSubset<T, ImportJobsFindUniqueArgs<ExtArgs>>): Prisma.Prisma__ImportJobsClient<runtime.Types.Result.GetResult<Prisma.$ImportJobsPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends ImportJobsFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, ImportJobsFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__ImportJobsClient<runtime.Types.Result.GetResult<Prisma.$ImportJobsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends ImportJobsFindFirstArgs>(args?: Prisma.SelectSubset<T, ImportJobsFindFirstArgs<ExtArgs>>): Prisma.Prisma__ImportJobsClient<runtime.Types.Result.GetResult<Prisma.$ImportJobsPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends ImportJobsFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, ImportJobsFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__ImportJobsClient<runtime.Types.Result.GetResult<Prisma.$ImportJobsPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends ImportJobsFindManyArgs>(args?: Prisma.SelectSubset<T, ImportJobsFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ImportJobsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends ImportJobsCreateArgs>(args: Prisma.SelectSubset<T, ImportJobsCreateArgs<ExtArgs>>): Prisma.Prisma__ImportJobsClient<runtime.Types.Result.GetResult<Prisma.$ImportJobsPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends ImportJobsCreateManyArgs>(args?: Prisma.SelectSubset<T, ImportJobsCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends ImportJobsCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, ImportJobsCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ImportJobsPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends ImportJobsDeleteArgs>(args: Prisma.SelectSubset<T, ImportJobsDeleteArgs<ExtArgs>>): Prisma.Prisma__ImportJobsClient<runtime.Types.Result.GetResult<Prisma.$ImportJobsPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends ImportJobsUpdateArgs>(args: Prisma.SelectSubset<T, ImportJobsUpdateArgs<ExtArgs>>): Prisma.Prisma__ImportJobsClient<runtime.Types.Result.GetResult<Prisma.$ImportJobsPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends ImportJobsDeleteManyArgs>(args?: Prisma.SelectSubset<T, ImportJobsDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends ImportJobsUpdateManyArgs>(args: Prisma.SelectSubset<T, ImportJobsUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends ImportJobsUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, ImportJobsUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ImportJobsPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends ImportJobsUpsertArgs>(args: Prisma.SelectSubset<T, ImportJobsUpsertArgs<ExtArgs>>): Prisma.Prisma__ImportJobsClient<runtime.Types.Result.GetResult<Prisma.$ImportJobsPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends ImportJobsCountArgs>(args?: Prisma.Subset<T, ImportJobsCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], ImportJobsCountAggregateOutputType> : number>;
    aggregate<T extends ImportJobsAggregateArgs>(args: Prisma.Subset<T, ImportJobsAggregateArgs>): Prisma.PrismaPromise<GetImportJobsAggregateType<T>>;
    groupBy<T extends ImportJobsGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: ImportJobsGroupByArgs['orderBy'];
    } : {
        orderBy?: ImportJobsGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, ImportJobsGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetImportJobsGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: ImportJobsFieldRefs;
}
export interface Prisma__ImportJobsClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    file_id_relation<T extends Prisma.FilesDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.FilesDefaultArgs<ExtArgs>>): Prisma.Prisma__FilesClient<runtime.Types.Result.GetResult<Prisma.$FilesPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    created_by_relation<T extends Prisma.UsersDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.UsersDefaultArgs<ExtArgs>>): Prisma.Prisma__UsersClient<runtime.Types.Result.GetResult<Prisma.$UsersPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    import_job_items_import_job_id_rel<T extends Prisma.ImportJobs$import_job_items_import_job_id_relArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.ImportJobs$import_job_items_import_job_id_relArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ImportJobItemsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    question_import_sources_import_job_id_rel<T extends Prisma.ImportJobs$question_import_sources_import_job_id_relArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.ImportJobs$question_import_sources_import_job_id_relArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$QuestionImportSourcesPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    exam_registrations_import_job_id_rel<T extends Prisma.ImportJobs$exam_registrations_import_job_id_relArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.ImportJobs$exam_registrations_import_job_id_relArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ExamRegistrationsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface ImportJobsFieldRefs {
    readonly id: Prisma.FieldRef<"ImportJobs", 'String'>;
    readonly type: Prisma.FieldRef<"ImportJobs", 'String'>;
    readonly file_id: Prisma.FieldRef<"ImportJobs", 'String'>;
    readonly parser_version: Prisma.FieldRef<"ImportJobs", 'String'>;
    readonly status: Prisma.FieldRef<"ImportJobs", 'String'>;
    readonly total_count: Prisma.FieldRef<"ImportJobs", 'Int'>;
    readonly success_count: Prisma.FieldRef<"ImportJobs", 'Int'>;
    readonly error_count: Prisma.FieldRef<"ImportJobs", 'Int'>;
    readonly created_by: Prisma.FieldRef<"ImportJobs", 'String'>;
    readonly accepted_at: Prisma.FieldRef<"ImportJobs", 'DateTime'>;
}
export type ImportJobsFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ImportJobsSelect<ExtArgs> | null;
    omit?: Prisma.ImportJobsOmit<ExtArgs> | null;
    include?: Prisma.ImportJobsInclude<ExtArgs> | null;
    where: Prisma.ImportJobsWhereUniqueInput;
};
export type ImportJobsFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ImportJobsSelect<ExtArgs> | null;
    omit?: Prisma.ImportJobsOmit<ExtArgs> | null;
    include?: Prisma.ImportJobsInclude<ExtArgs> | null;
    where: Prisma.ImportJobsWhereUniqueInput;
};
export type ImportJobsFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ImportJobsSelect<ExtArgs> | null;
    omit?: Prisma.ImportJobsOmit<ExtArgs> | null;
    include?: Prisma.ImportJobsInclude<ExtArgs> | null;
    where?: Prisma.ImportJobsWhereInput;
    orderBy?: Prisma.ImportJobsOrderByWithRelationInput | Prisma.ImportJobsOrderByWithRelationInput[];
    cursor?: Prisma.ImportJobsWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ImportJobsScalarFieldEnum | Prisma.ImportJobsScalarFieldEnum[];
};
export type ImportJobsFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ImportJobsSelect<ExtArgs> | null;
    omit?: Prisma.ImportJobsOmit<ExtArgs> | null;
    include?: Prisma.ImportJobsInclude<ExtArgs> | null;
    where?: Prisma.ImportJobsWhereInput;
    orderBy?: Prisma.ImportJobsOrderByWithRelationInput | Prisma.ImportJobsOrderByWithRelationInput[];
    cursor?: Prisma.ImportJobsWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ImportJobsScalarFieldEnum | Prisma.ImportJobsScalarFieldEnum[];
};
export type ImportJobsFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ImportJobsSelect<ExtArgs> | null;
    omit?: Prisma.ImportJobsOmit<ExtArgs> | null;
    include?: Prisma.ImportJobsInclude<ExtArgs> | null;
    where?: Prisma.ImportJobsWhereInput;
    orderBy?: Prisma.ImportJobsOrderByWithRelationInput | Prisma.ImportJobsOrderByWithRelationInput[];
    cursor?: Prisma.ImportJobsWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ImportJobsScalarFieldEnum | Prisma.ImportJobsScalarFieldEnum[];
};
export type ImportJobsCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ImportJobsSelect<ExtArgs> | null;
    omit?: Prisma.ImportJobsOmit<ExtArgs> | null;
    include?: Prisma.ImportJobsInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ImportJobsCreateInput, Prisma.ImportJobsUncheckedCreateInput>;
};
export type ImportJobsCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.ImportJobsCreateManyInput | Prisma.ImportJobsCreateManyInput[];
    skipDuplicates?: boolean;
};
export type ImportJobsCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ImportJobsSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.ImportJobsOmit<ExtArgs> | null;
    data: Prisma.ImportJobsCreateManyInput | Prisma.ImportJobsCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.ImportJobsIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type ImportJobsUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ImportJobsSelect<ExtArgs> | null;
    omit?: Prisma.ImportJobsOmit<ExtArgs> | null;
    include?: Prisma.ImportJobsInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ImportJobsUpdateInput, Prisma.ImportJobsUncheckedUpdateInput>;
    where: Prisma.ImportJobsWhereUniqueInput;
};
export type ImportJobsUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.ImportJobsUpdateManyMutationInput, Prisma.ImportJobsUncheckedUpdateManyInput>;
    where?: Prisma.ImportJobsWhereInput;
    limit?: number;
};
export type ImportJobsUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ImportJobsSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.ImportJobsOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ImportJobsUpdateManyMutationInput, Prisma.ImportJobsUncheckedUpdateManyInput>;
    where?: Prisma.ImportJobsWhereInput;
    limit?: number;
    include?: Prisma.ImportJobsIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type ImportJobsUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ImportJobsSelect<ExtArgs> | null;
    omit?: Prisma.ImportJobsOmit<ExtArgs> | null;
    include?: Prisma.ImportJobsInclude<ExtArgs> | null;
    where: Prisma.ImportJobsWhereUniqueInput;
    create: Prisma.XOR<Prisma.ImportJobsCreateInput, Prisma.ImportJobsUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.ImportJobsUpdateInput, Prisma.ImportJobsUncheckedUpdateInput>;
};
export type ImportJobsDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ImportJobsSelect<ExtArgs> | null;
    omit?: Prisma.ImportJobsOmit<ExtArgs> | null;
    include?: Prisma.ImportJobsInclude<ExtArgs> | null;
    where: Prisma.ImportJobsWhereUniqueInput;
};
export type ImportJobsDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ImportJobsWhereInput;
    limit?: number;
};
export type ImportJobs$import_job_items_import_job_id_relArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type ImportJobs$question_import_sources_import_job_id_relArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type ImportJobs$exam_registrations_import_job_id_relArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ExamRegistrationsSelect<ExtArgs> | null;
    omit?: Prisma.ExamRegistrationsOmit<ExtArgs> | null;
    include?: Prisma.ExamRegistrationsInclude<ExtArgs> | null;
    where?: Prisma.ExamRegistrationsWhereInput;
    orderBy?: Prisma.ExamRegistrationsOrderByWithRelationInput | Prisma.ExamRegistrationsOrderByWithRelationInput[];
    cursor?: Prisma.ExamRegistrationsWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ExamRegistrationsScalarFieldEnum | Prisma.ExamRegistrationsScalarFieldEnum[];
};
export type ImportJobsDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ImportJobsSelect<ExtArgs> | null;
    omit?: Prisma.ImportJobsOmit<ExtArgs> | null;
    include?: Prisma.ImportJobsInclude<ExtArgs> | null;
};
