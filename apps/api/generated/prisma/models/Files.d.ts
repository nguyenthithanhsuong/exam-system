import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type FilesModel = runtime.Types.Result.DefaultSelection<Prisma.$FilesPayload>;
export type AggregateFiles = {
    _count: FilesCountAggregateOutputType | null;
    _avg: FilesAvgAggregateOutputType | null;
    _sum: FilesSumAggregateOutputType | null;
    _min: FilesMinAggregateOutputType | null;
    _max: FilesMaxAggregateOutputType | null;
};
export type FilesAvgAggregateOutputType = {
    size_bytes: number | null;
};
export type FilesSumAggregateOutputType = {
    size_bytes: number | null;
};
export type FilesMinAggregateOutputType = {
    id: string | null;
    file_type: string | null;
    storage_key: string | null;
    filename: string | null;
    mime_type: string | null;
    size_bytes: number | null;
    checksum: string | null;
    uploaded_by: string | null;
    created_at: Date | null;
    retention_status: string | null;
};
export type FilesMaxAggregateOutputType = {
    id: string | null;
    file_type: string | null;
    storage_key: string | null;
    filename: string | null;
    mime_type: string | null;
    size_bytes: number | null;
    checksum: string | null;
    uploaded_by: string | null;
    created_at: Date | null;
    retention_status: string | null;
};
export type FilesCountAggregateOutputType = {
    id: number;
    file_type: number;
    storage_key: number;
    filename: number;
    mime_type: number;
    size_bytes: number;
    checksum: number;
    uploaded_by: number;
    created_at: number;
    retention_status: number;
    _all: number;
};
export type FilesAvgAggregateInputType = {
    size_bytes?: true;
};
export type FilesSumAggregateInputType = {
    size_bytes?: true;
};
export type FilesMinAggregateInputType = {
    id?: true;
    file_type?: true;
    storage_key?: true;
    filename?: true;
    mime_type?: true;
    size_bytes?: true;
    checksum?: true;
    uploaded_by?: true;
    created_at?: true;
    retention_status?: true;
};
export type FilesMaxAggregateInputType = {
    id?: true;
    file_type?: true;
    storage_key?: true;
    filename?: true;
    mime_type?: true;
    size_bytes?: true;
    checksum?: true;
    uploaded_by?: true;
    created_at?: true;
    retention_status?: true;
};
export type FilesCountAggregateInputType = {
    id?: true;
    file_type?: true;
    storage_key?: true;
    filename?: true;
    mime_type?: true;
    size_bytes?: true;
    checksum?: true;
    uploaded_by?: true;
    created_at?: true;
    retention_status?: true;
    _all?: true;
};
export type FilesAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.FilesWhereInput;
    orderBy?: Prisma.FilesOrderByWithRelationInput | Prisma.FilesOrderByWithRelationInput[];
    cursor?: Prisma.FilesWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | FilesCountAggregateInputType;
    _avg?: FilesAvgAggregateInputType;
    _sum?: FilesSumAggregateInputType;
    _min?: FilesMinAggregateInputType;
    _max?: FilesMaxAggregateInputType;
};
export type GetFilesAggregateType<T extends FilesAggregateArgs> = {
    [P in keyof T & keyof AggregateFiles]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateFiles[P]> : Prisma.GetScalarType<T[P], AggregateFiles[P]>;
};
export type FilesGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.FilesWhereInput;
    orderBy?: Prisma.FilesOrderByWithAggregationInput | Prisma.FilesOrderByWithAggregationInput[];
    by: Prisma.FilesScalarFieldEnum[] | Prisma.FilesScalarFieldEnum;
    having?: Prisma.FilesScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: FilesCountAggregateInputType | true;
    _avg?: FilesAvgAggregateInputType;
    _sum?: FilesSumAggregateInputType;
    _min?: FilesMinAggregateInputType;
    _max?: FilesMaxAggregateInputType;
};
export type FilesGroupByOutputType = {
    id: string;
    file_type: string;
    storage_key: string;
    filename: string;
    mime_type: string;
    size_bytes: number;
    checksum: string | null;
    uploaded_by: string;
    created_at: Date;
    retention_status: string;
    _count: FilesCountAggregateOutputType | null;
    _avg: FilesAvgAggregateOutputType | null;
    _sum: FilesSumAggregateOutputType | null;
    _min: FilesMinAggregateOutputType | null;
    _max: FilesMaxAggregateOutputType | null;
};
export type GetFilesGroupByPayload<T extends FilesGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<FilesGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof FilesGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], FilesGroupByOutputType[P]> : Prisma.GetScalarType<T[P], FilesGroupByOutputType[P]>;
}>>;
export type FilesWhereInput = {
    AND?: Prisma.FilesWhereInput | Prisma.FilesWhereInput[];
    OR?: Prisma.FilesWhereInput[];
    NOT?: Prisma.FilesWhereInput | Prisma.FilesWhereInput[];
    id?: Prisma.UuidFilter<"Files"> | string;
    file_type?: Prisma.StringFilter<"Files"> | string;
    storage_key?: Prisma.StringFilter<"Files"> | string;
    filename?: Prisma.StringFilter<"Files"> | string;
    mime_type?: Prisma.StringFilter<"Files"> | string;
    size_bytes?: Prisma.IntFilter<"Files"> | number;
    checksum?: Prisma.StringNullableFilter<"Files"> | string | null;
    uploaded_by?: Prisma.UuidFilter<"Files"> | string;
    created_at?: Prisma.DateTimeFilter<"Files"> | Date | string;
    retention_status?: Prisma.StringFilter<"Files"> | string;
    uploaded_by_relation?: Prisma.XOR<Prisma.UsersScalarRelationFilter, Prisma.UsersWhereInput>;
    import_jobs_file_id_rel?: Prisma.ImportJobsListRelationFilter;
    attempt_answers_answer_file_id_rel?: Prisma.AttemptAnswersListRelationFilter;
};
export type FilesOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    file_type?: Prisma.SortOrder;
    storage_key?: Prisma.SortOrder;
    filename?: Prisma.SortOrder;
    mime_type?: Prisma.SortOrder;
    size_bytes?: Prisma.SortOrder;
    checksum?: Prisma.SortOrderInput | Prisma.SortOrder;
    uploaded_by?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
    retention_status?: Prisma.SortOrder;
    uploaded_by_relation?: Prisma.UsersOrderByWithRelationInput;
    import_jobs_file_id_rel?: Prisma.ImportJobsOrderByRelationAggregateInput;
    attempt_answers_answer_file_id_rel?: Prisma.AttemptAnswersOrderByRelationAggregateInput;
};
export type FilesWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    storage_key?: string;
    AND?: Prisma.FilesWhereInput | Prisma.FilesWhereInput[];
    OR?: Prisma.FilesWhereInput[];
    NOT?: Prisma.FilesWhereInput | Prisma.FilesWhereInput[];
    file_type?: Prisma.StringFilter<"Files"> | string;
    filename?: Prisma.StringFilter<"Files"> | string;
    mime_type?: Prisma.StringFilter<"Files"> | string;
    size_bytes?: Prisma.IntFilter<"Files"> | number;
    checksum?: Prisma.StringNullableFilter<"Files"> | string | null;
    uploaded_by?: Prisma.UuidFilter<"Files"> | string;
    created_at?: Prisma.DateTimeFilter<"Files"> | Date | string;
    retention_status?: Prisma.StringFilter<"Files"> | string;
    uploaded_by_relation?: Prisma.XOR<Prisma.UsersScalarRelationFilter, Prisma.UsersWhereInput>;
    import_jobs_file_id_rel?: Prisma.ImportJobsListRelationFilter;
    attempt_answers_answer_file_id_rel?: Prisma.AttemptAnswersListRelationFilter;
}, "id" | "storage_key">;
export type FilesOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    file_type?: Prisma.SortOrder;
    storage_key?: Prisma.SortOrder;
    filename?: Prisma.SortOrder;
    mime_type?: Prisma.SortOrder;
    size_bytes?: Prisma.SortOrder;
    checksum?: Prisma.SortOrderInput | Prisma.SortOrder;
    uploaded_by?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
    retention_status?: Prisma.SortOrder;
    _count?: Prisma.FilesCountOrderByAggregateInput;
    _avg?: Prisma.FilesAvgOrderByAggregateInput;
    _max?: Prisma.FilesMaxOrderByAggregateInput;
    _min?: Prisma.FilesMinOrderByAggregateInput;
    _sum?: Prisma.FilesSumOrderByAggregateInput;
};
export type FilesScalarWhereWithAggregatesInput = {
    AND?: Prisma.FilesScalarWhereWithAggregatesInput | Prisma.FilesScalarWhereWithAggregatesInput[];
    OR?: Prisma.FilesScalarWhereWithAggregatesInput[];
    NOT?: Prisma.FilesScalarWhereWithAggregatesInput | Prisma.FilesScalarWhereWithAggregatesInput[];
    id?: Prisma.UuidWithAggregatesFilter<"Files"> | string;
    file_type?: Prisma.StringWithAggregatesFilter<"Files"> | string;
    storage_key?: Prisma.StringWithAggregatesFilter<"Files"> | string;
    filename?: Prisma.StringWithAggregatesFilter<"Files"> | string;
    mime_type?: Prisma.StringWithAggregatesFilter<"Files"> | string;
    size_bytes?: Prisma.IntWithAggregatesFilter<"Files"> | number;
    checksum?: Prisma.StringNullableWithAggregatesFilter<"Files"> | string | null;
    uploaded_by?: Prisma.UuidWithAggregatesFilter<"Files"> | string;
    created_at?: Prisma.DateTimeWithAggregatesFilter<"Files"> | Date | string;
    retention_status?: Prisma.StringWithAggregatesFilter<"Files"> | string;
};
export type FilesCreateInput = {
    id?: string;
    file_type: string;
    storage_key: string;
    filename: string;
    mime_type: string;
    size_bytes: number;
    checksum?: string | null;
    created_at?: Date | string;
    retention_status: string;
    uploaded_by_relation: Prisma.UsersCreateNestedOneWithoutFiles_uploaded_by_relInput;
    import_jobs_file_id_rel?: Prisma.ImportJobsCreateNestedManyWithoutFile_id_relationInput;
    attempt_answers_answer_file_id_rel?: Prisma.AttemptAnswersCreateNestedManyWithoutAnswer_file_id_relationInput;
};
export type FilesUncheckedCreateInput = {
    id?: string;
    file_type: string;
    storage_key: string;
    filename: string;
    mime_type: string;
    size_bytes: number;
    checksum?: string | null;
    uploaded_by: string;
    created_at?: Date | string;
    retention_status: string;
    import_jobs_file_id_rel?: Prisma.ImportJobsUncheckedCreateNestedManyWithoutFile_id_relationInput;
    attempt_answers_answer_file_id_rel?: Prisma.AttemptAnswersUncheckedCreateNestedManyWithoutAnswer_file_id_relationInput;
};
export type FilesUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    file_type?: Prisma.StringFieldUpdateOperationsInput | string;
    storage_key?: Prisma.StringFieldUpdateOperationsInput | string;
    filename?: Prisma.StringFieldUpdateOperationsInput | string;
    mime_type?: Prisma.StringFieldUpdateOperationsInput | string;
    size_bytes?: Prisma.IntFieldUpdateOperationsInput | number;
    checksum?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    retention_status?: Prisma.StringFieldUpdateOperationsInput | string;
    uploaded_by_relation?: Prisma.UsersUpdateOneRequiredWithoutFiles_uploaded_by_relNestedInput;
    import_jobs_file_id_rel?: Prisma.ImportJobsUpdateManyWithoutFile_id_relationNestedInput;
    attempt_answers_answer_file_id_rel?: Prisma.AttemptAnswersUpdateManyWithoutAnswer_file_id_relationNestedInput;
};
export type FilesUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    file_type?: Prisma.StringFieldUpdateOperationsInput | string;
    storage_key?: Prisma.StringFieldUpdateOperationsInput | string;
    filename?: Prisma.StringFieldUpdateOperationsInput | string;
    mime_type?: Prisma.StringFieldUpdateOperationsInput | string;
    size_bytes?: Prisma.IntFieldUpdateOperationsInput | number;
    checksum?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    uploaded_by?: Prisma.StringFieldUpdateOperationsInput | string;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    retention_status?: Prisma.StringFieldUpdateOperationsInput | string;
    import_jobs_file_id_rel?: Prisma.ImportJobsUncheckedUpdateManyWithoutFile_id_relationNestedInput;
    attempt_answers_answer_file_id_rel?: Prisma.AttemptAnswersUncheckedUpdateManyWithoutAnswer_file_id_relationNestedInput;
};
export type FilesCreateManyInput = {
    id?: string;
    file_type: string;
    storage_key: string;
    filename: string;
    mime_type: string;
    size_bytes: number;
    checksum?: string | null;
    uploaded_by: string;
    created_at?: Date | string;
    retention_status: string;
};
export type FilesUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    file_type?: Prisma.StringFieldUpdateOperationsInput | string;
    storage_key?: Prisma.StringFieldUpdateOperationsInput | string;
    filename?: Prisma.StringFieldUpdateOperationsInput | string;
    mime_type?: Prisma.StringFieldUpdateOperationsInput | string;
    size_bytes?: Prisma.IntFieldUpdateOperationsInput | number;
    checksum?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    retention_status?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type FilesUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    file_type?: Prisma.StringFieldUpdateOperationsInput | string;
    storage_key?: Prisma.StringFieldUpdateOperationsInput | string;
    filename?: Prisma.StringFieldUpdateOperationsInput | string;
    mime_type?: Prisma.StringFieldUpdateOperationsInput | string;
    size_bytes?: Prisma.IntFieldUpdateOperationsInput | number;
    checksum?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    uploaded_by?: Prisma.StringFieldUpdateOperationsInput | string;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    retention_status?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type FilesListRelationFilter = {
    every?: Prisma.FilesWhereInput;
    some?: Prisma.FilesWhereInput;
    none?: Prisma.FilesWhereInput;
};
export type FilesOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type FilesCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    file_type?: Prisma.SortOrder;
    storage_key?: Prisma.SortOrder;
    filename?: Prisma.SortOrder;
    mime_type?: Prisma.SortOrder;
    size_bytes?: Prisma.SortOrder;
    checksum?: Prisma.SortOrder;
    uploaded_by?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
    retention_status?: Prisma.SortOrder;
};
export type FilesAvgOrderByAggregateInput = {
    size_bytes?: Prisma.SortOrder;
};
export type FilesMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    file_type?: Prisma.SortOrder;
    storage_key?: Prisma.SortOrder;
    filename?: Prisma.SortOrder;
    mime_type?: Prisma.SortOrder;
    size_bytes?: Prisma.SortOrder;
    checksum?: Prisma.SortOrder;
    uploaded_by?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
    retention_status?: Prisma.SortOrder;
};
export type FilesMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    file_type?: Prisma.SortOrder;
    storage_key?: Prisma.SortOrder;
    filename?: Prisma.SortOrder;
    mime_type?: Prisma.SortOrder;
    size_bytes?: Prisma.SortOrder;
    checksum?: Prisma.SortOrder;
    uploaded_by?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
    retention_status?: Prisma.SortOrder;
};
export type FilesSumOrderByAggregateInput = {
    size_bytes?: Prisma.SortOrder;
};
export type FilesScalarRelationFilter = {
    is?: Prisma.FilesWhereInput;
    isNot?: Prisma.FilesWhereInput;
};
export type FilesNullableScalarRelationFilter = {
    is?: Prisma.FilesWhereInput | null;
    isNot?: Prisma.FilesWhereInput | null;
};
export type FilesCreateNestedManyWithoutUploaded_by_relationInput = {
    create?: Prisma.XOR<Prisma.FilesCreateWithoutUploaded_by_relationInput, Prisma.FilesUncheckedCreateWithoutUploaded_by_relationInput> | Prisma.FilesCreateWithoutUploaded_by_relationInput[] | Prisma.FilesUncheckedCreateWithoutUploaded_by_relationInput[];
    connectOrCreate?: Prisma.FilesCreateOrConnectWithoutUploaded_by_relationInput | Prisma.FilesCreateOrConnectWithoutUploaded_by_relationInput[];
    createMany?: Prisma.FilesCreateManyUploaded_by_relationInputEnvelope;
    connect?: Prisma.FilesWhereUniqueInput | Prisma.FilesWhereUniqueInput[];
};
export type FilesUncheckedCreateNestedManyWithoutUploaded_by_relationInput = {
    create?: Prisma.XOR<Prisma.FilesCreateWithoutUploaded_by_relationInput, Prisma.FilesUncheckedCreateWithoutUploaded_by_relationInput> | Prisma.FilesCreateWithoutUploaded_by_relationInput[] | Prisma.FilesUncheckedCreateWithoutUploaded_by_relationInput[];
    connectOrCreate?: Prisma.FilesCreateOrConnectWithoutUploaded_by_relationInput | Prisma.FilesCreateOrConnectWithoutUploaded_by_relationInput[];
    createMany?: Prisma.FilesCreateManyUploaded_by_relationInputEnvelope;
    connect?: Prisma.FilesWhereUniqueInput | Prisma.FilesWhereUniqueInput[];
};
export type FilesUpdateManyWithoutUploaded_by_relationNestedInput = {
    create?: Prisma.XOR<Prisma.FilesCreateWithoutUploaded_by_relationInput, Prisma.FilesUncheckedCreateWithoutUploaded_by_relationInput> | Prisma.FilesCreateWithoutUploaded_by_relationInput[] | Prisma.FilesUncheckedCreateWithoutUploaded_by_relationInput[];
    connectOrCreate?: Prisma.FilesCreateOrConnectWithoutUploaded_by_relationInput | Prisma.FilesCreateOrConnectWithoutUploaded_by_relationInput[];
    upsert?: Prisma.FilesUpsertWithWhereUniqueWithoutUploaded_by_relationInput | Prisma.FilesUpsertWithWhereUniqueWithoutUploaded_by_relationInput[];
    createMany?: Prisma.FilesCreateManyUploaded_by_relationInputEnvelope;
    set?: Prisma.FilesWhereUniqueInput | Prisma.FilesWhereUniqueInput[];
    disconnect?: Prisma.FilesWhereUniqueInput | Prisma.FilesWhereUniqueInput[];
    delete?: Prisma.FilesWhereUniqueInput | Prisma.FilesWhereUniqueInput[];
    connect?: Prisma.FilesWhereUniqueInput | Prisma.FilesWhereUniqueInput[];
    update?: Prisma.FilesUpdateWithWhereUniqueWithoutUploaded_by_relationInput | Prisma.FilesUpdateWithWhereUniqueWithoutUploaded_by_relationInput[];
    updateMany?: Prisma.FilesUpdateManyWithWhereWithoutUploaded_by_relationInput | Prisma.FilesUpdateManyWithWhereWithoutUploaded_by_relationInput[];
    deleteMany?: Prisma.FilesScalarWhereInput | Prisma.FilesScalarWhereInput[];
};
export type FilesUncheckedUpdateManyWithoutUploaded_by_relationNestedInput = {
    create?: Prisma.XOR<Prisma.FilesCreateWithoutUploaded_by_relationInput, Prisma.FilesUncheckedCreateWithoutUploaded_by_relationInput> | Prisma.FilesCreateWithoutUploaded_by_relationInput[] | Prisma.FilesUncheckedCreateWithoutUploaded_by_relationInput[];
    connectOrCreate?: Prisma.FilesCreateOrConnectWithoutUploaded_by_relationInput | Prisma.FilesCreateOrConnectWithoutUploaded_by_relationInput[];
    upsert?: Prisma.FilesUpsertWithWhereUniqueWithoutUploaded_by_relationInput | Prisma.FilesUpsertWithWhereUniqueWithoutUploaded_by_relationInput[];
    createMany?: Prisma.FilesCreateManyUploaded_by_relationInputEnvelope;
    set?: Prisma.FilesWhereUniqueInput | Prisma.FilesWhereUniqueInput[];
    disconnect?: Prisma.FilesWhereUniqueInput | Prisma.FilesWhereUniqueInput[];
    delete?: Prisma.FilesWhereUniqueInput | Prisma.FilesWhereUniqueInput[];
    connect?: Prisma.FilesWhereUniqueInput | Prisma.FilesWhereUniqueInput[];
    update?: Prisma.FilesUpdateWithWhereUniqueWithoutUploaded_by_relationInput | Prisma.FilesUpdateWithWhereUniqueWithoutUploaded_by_relationInput[];
    updateMany?: Prisma.FilesUpdateManyWithWhereWithoutUploaded_by_relationInput | Prisma.FilesUpdateManyWithWhereWithoutUploaded_by_relationInput[];
    deleteMany?: Prisma.FilesScalarWhereInput | Prisma.FilesScalarWhereInput[];
};
export type IntFieldUpdateOperationsInput = {
    set?: number;
    increment?: number;
    decrement?: number;
    multiply?: number;
    divide?: number;
};
export type FilesCreateNestedOneWithoutImport_jobs_file_id_relInput = {
    create?: Prisma.XOR<Prisma.FilesCreateWithoutImport_jobs_file_id_relInput, Prisma.FilesUncheckedCreateWithoutImport_jobs_file_id_relInput>;
    connectOrCreate?: Prisma.FilesCreateOrConnectWithoutImport_jobs_file_id_relInput;
    connect?: Prisma.FilesWhereUniqueInput;
};
export type FilesUpdateOneRequiredWithoutImport_jobs_file_id_relNestedInput = {
    create?: Prisma.XOR<Prisma.FilesCreateWithoutImport_jobs_file_id_relInput, Prisma.FilesUncheckedCreateWithoutImport_jobs_file_id_relInput>;
    connectOrCreate?: Prisma.FilesCreateOrConnectWithoutImport_jobs_file_id_relInput;
    upsert?: Prisma.FilesUpsertWithoutImport_jobs_file_id_relInput;
    connect?: Prisma.FilesWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.FilesUpdateToOneWithWhereWithoutImport_jobs_file_id_relInput, Prisma.FilesUpdateWithoutImport_jobs_file_id_relInput>, Prisma.FilesUncheckedUpdateWithoutImport_jobs_file_id_relInput>;
};
export type FilesCreateNestedOneWithoutAttempt_answers_answer_file_id_relInput = {
    create?: Prisma.XOR<Prisma.FilesCreateWithoutAttempt_answers_answer_file_id_relInput, Prisma.FilesUncheckedCreateWithoutAttempt_answers_answer_file_id_relInput>;
    connectOrCreate?: Prisma.FilesCreateOrConnectWithoutAttempt_answers_answer_file_id_relInput;
    connect?: Prisma.FilesWhereUniqueInput;
};
export type FilesUpdateOneWithoutAttempt_answers_answer_file_id_relNestedInput = {
    create?: Prisma.XOR<Prisma.FilesCreateWithoutAttempt_answers_answer_file_id_relInput, Prisma.FilesUncheckedCreateWithoutAttempt_answers_answer_file_id_relInput>;
    connectOrCreate?: Prisma.FilesCreateOrConnectWithoutAttempt_answers_answer_file_id_relInput;
    upsert?: Prisma.FilesUpsertWithoutAttempt_answers_answer_file_id_relInput;
    disconnect?: Prisma.FilesWhereInput | boolean;
    delete?: Prisma.FilesWhereInput | boolean;
    connect?: Prisma.FilesWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.FilesUpdateToOneWithWhereWithoutAttempt_answers_answer_file_id_relInput, Prisma.FilesUpdateWithoutAttempt_answers_answer_file_id_relInput>, Prisma.FilesUncheckedUpdateWithoutAttempt_answers_answer_file_id_relInput>;
};
export type FilesCreateWithoutUploaded_by_relationInput = {
    id?: string;
    file_type: string;
    storage_key: string;
    filename: string;
    mime_type: string;
    size_bytes: number;
    checksum?: string | null;
    created_at?: Date | string;
    retention_status: string;
    import_jobs_file_id_rel?: Prisma.ImportJobsCreateNestedManyWithoutFile_id_relationInput;
    attempt_answers_answer_file_id_rel?: Prisma.AttemptAnswersCreateNestedManyWithoutAnswer_file_id_relationInput;
};
export type FilesUncheckedCreateWithoutUploaded_by_relationInput = {
    id?: string;
    file_type: string;
    storage_key: string;
    filename: string;
    mime_type: string;
    size_bytes: number;
    checksum?: string | null;
    created_at?: Date | string;
    retention_status: string;
    import_jobs_file_id_rel?: Prisma.ImportJobsUncheckedCreateNestedManyWithoutFile_id_relationInput;
    attempt_answers_answer_file_id_rel?: Prisma.AttemptAnswersUncheckedCreateNestedManyWithoutAnswer_file_id_relationInput;
};
export type FilesCreateOrConnectWithoutUploaded_by_relationInput = {
    where: Prisma.FilesWhereUniqueInput;
    create: Prisma.XOR<Prisma.FilesCreateWithoutUploaded_by_relationInput, Prisma.FilesUncheckedCreateWithoutUploaded_by_relationInput>;
};
export type FilesCreateManyUploaded_by_relationInputEnvelope = {
    data: Prisma.FilesCreateManyUploaded_by_relationInput | Prisma.FilesCreateManyUploaded_by_relationInput[];
    skipDuplicates?: boolean;
};
export type FilesUpsertWithWhereUniqueWithoutUploaded_by_relationInput = {
    where: Prisma.FilesWhereUniqueInput;
    update: Prisma.XOR<Prisma.FilesUpdateWithoutUploaded_by_relationInput, Prisma.FilesUncheckedUpdateWithoutUploaded_by_relationInput>;
    create: Prisma.XOR<Prisma.FilesCreateWithoutUploaded_by_relationInput, Prisma.FilesUncheckedCreateWithoutUploaded_by_relationInput>;
};
export type FilesUpdateWithWhereUniqueWithoutUploaded_by_relationInput = {
    where: Prisma.FilesWhereUniqueInput;
    data: Prisma.XOR<Prisma.FilesUpdateWithoutUploaded_by_relationInput, Prisma.FilesUncheckedUpdateWithoutUploaded_by_relationInput>;
};
export type FilesUpdateManyWithWhereWithoutUploaded_by_relationInput = {
    where: Prisma.FilesScalarWhereInput;
    data: Prisma.XOR<Prisma.FilesUpdateManyMutationInput, Prisma.FilesUncheckedUpdateManyWithoutUploaded_by_relationInput>;
};
export type FilesScalarWhereInput = {
    AND?: Prisma.FilesScalarWhereInput | Prisma.FilesScalarWhereInput[];
    OR?: Prisma.FilesScalarWhereInput[];
    NOT?: Prisma.FilesScalarWhereInput | Prisma.FilesScalarWhereInput[];
    id?: Prisma.UuidFilter<"Files"> | string;
    file_type?: Prisma.StringFilter<"Files"> | string;
    storage_key?: Prisma.StringFilter<"Files"> | string;
    filename?: Prisma.StringFilter<"Files"> | string;
    mime_type?: Prisma.StringFilter<"Files"> | string;
    size_bytes?: Prisma.IntFilter<"Files"> | number;
    checksum?: Prisma.StringNullableFilter<"Files"> | string | null;
    uploaded_by?: Prisma.UuidFilter<"Files"> | string;
    created_at?: Prisma.DateTimeFilter<"Files"> | Date | string;
    retention_status?: Prisma.StringFilter<"Files"> | string;
};
export type FilesCreateWithoutImport_jobs_file_id_relInput = {
    id?: string;
    file_type: string;
    storage_key: string;
    filename: string;
    mime_type: string;
    size_bytes: number;
    checksum?: string | null;
    created_at?: Date | string;
    retention_status: string;
    uploaded_by_relation: Prisma.UsersCreateNestedOneWithoutFiles_uploaded_by_relInput;
    attempt_answers_answer_file_id_rel?: Prisma.AttemptAnswersCreateNestedManyWithoutAnswer_file_id_relationInput;
};
export type FilesUncheckedCreateWithoutImport_jobs_file_id_relInput = {
    id?: string;
    file_type: string;
    storage_key: string;
    filename: string;
    mime_type: string;
    size_bytes: number;
    checksum?: string | null;
    uploaded_by: string;
    created_at?: Date | string;
    retention_status: string;
    attempt_answers_answer_file_id_rel?: Prisma.AttemptAnswersUncheckedCreateNestedManyWithoutAnswer_file_id_relationInput;
};
export type FilesCreateOrConnectWithoutImport_jobs_file_id_relInput = {
    where: Prisma.FilesWhereUniqueInput;
    create: Prisma.XOR<Prisma.FilesCreateWithoutImport_jobs_file_id_relInput, Prisma.FilesUncheckedCreateWithoutImport_jobs_file_id_relInput>;
};
export type FilesUpsertWithoutImport_jobs_file_id_relInput = {
    update: Prisma.XOR<Prisma.FilesUpdateWithoutImport_jobs_file_id_relInput, Prisma.FilesUncheckedUpdateWithoutImport_jobs_file_id_relInput>;
    create: Prisma.XOR<Prisma.FilesCreateWithoutImport_jobs_file_id_relInput, Prisma.FilesUncheckedCreateWithoutImport_jobs_file_id_relInput>;
    where?: Prisma.FilesWhereInput;
};
export type FilesUpdateToOneWithWhereWithoutImport_jobs_file_id_relInput = {
    where?: Prisma.FilesWhereInput;
    data: Prisma.XOR<Prisma.FilesUpdateWithoutImport_jobs_file_id_relInput, Prisma.FilesUncheckedUpdateWithoutImport_jobs_file_id_relInput>;
};
export type FilesUpdateWithoutImport_jobs_file_id_relInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    file_type?: Prisma.StringFieldUpdateOperationsInput | string;
    storage_key?: Prisma.StringFieldUpdateOperationsInput | string;
    filename?: Prisma.StringFieldUpdateOperationsInput | string;
    mime_type?: Prisma.StringFieldUpdateOperationsInput | string;
    size_bytes?: Prisma.IntFieldUpdateOperationsInput | number;
    checksum?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    retention_status?: Prisma.StringFieldUpdateOperationsInput | string;
    uploaded_by_relation?: Prisma.UsersUpdateOneRequiredWithoutFiles_uploaded_by_relNestedInput;
    attempt_answers_answer_file_id_rel?: Prisma.AttemptAnswersUpdateManyWithoutAnswer_file_id_relationNestedInput;
};
export type FilesUncheckedUpdateWithoutImport_jobs_file_id_relInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    file_type?: Prisma.StringFieldUpdateOperationsInput | string;
    storage_key?: Prisma.StringFieldUpdateOperationsInput | string;
    filename?: Prisma.StringFieldUpdateOperationsInput | string;
    mime_type?: Prisma.StringFieldUpdateOperationsInput | string;
    size_bytes?: Prisma.IntFieldUpdateOperationsInput | number;
    checksum?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    uploaded_by?: Prisma.StringFieldUpdateOperationsInput | string;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    retention_status?: Prisma.StringFieldUpdateOperationsInput | string;
    attempt_answers_answer_file_id_rel?: Prisma.AttemptAnswersUncheckedUpdateManyWithoutAnswer_file_id_relationNestedInput;
};
export type FilesCreateWithoutAttempt_answers_answer_file_id_relInput = {
    id?: string;
    file_type: string;
    storage_key: string;
    filename: string;
    mime_type: string;
    size_bytes: number;
    checksum?: string | null;
    created_at?: Date | string;
    retention_status: string;
    uploaded_by_relation: Prisma.UsersCreateNestedOneWithoutFiles_uploaded_by_relInput;
    import_jobs_file_id_rel?: Prisma.ImportJobsCreateNestedManyWithoutFile_id_relationInput;
};
export type FilesUncheckedCreateWithoutAttempt_answers_answer_file_id_relInput = {
    id?: string;
    file_type: string;
    storage_key: string;
    filename: string;
    mime_type: string;
    size_bytes: number;
    checksum?: string | null;
    uploaded_by: string;
    created_at?: Date | string;
    retention_status: string;
    import_jobs_file_id_rel?: Prisma.ImportJobsUncheckedCreateNestedManyWithoutFile_id_relationInput;
};
export type FilesCreateOrConnectWithoutAttempt_answers_answer_file_id_relInput = {
    where: Prisma.FilesWhereUniqueInput;
    create: Prisma.XOR<Prisma.FilesCreateWithoutAttempt_answers_answer_file_id_relInput, Prisma.FilesUncheckedCreateWithoutAttempt_answers_answer_file_id_relInput>;
};
export type FilesUpsertWithoutAttempt_answers_answer_file_id_relInput = {
    update: Prisma.XOR<Prisma.FilesUpdateWithoutAttempt_answers_answer_file_id_relInput, Prisma.FilesUncheckedUpdateWithoutAttempt_answers_answer_file_id_relInput>;
    create: Prisma.XOR<Prisma.FilesCreateWithoutAttempt_answers_answer_file_id_relInput, Prisma.FilesUncheckedCreateWithoutAttempt_answers_answer_file_id_relInput>;
    where?: Prisma.FilesWhereInput;
};
export type FilesUpdateToOneWithWhereWithoutAttempt_answers_answer_file_id_relInput = {
    where?: Prisma.FilesWhereInput;
    data: Prisma.XOR<Prisma.FilesUpdateWithoutAttempt_answers_answer_file_id_relInput, Prisma.FilesUncheckedUpdateWithoutAttempt_answers_answer_file_id_relInput>;
};
export type FilesUpdateWithoutAttempt_answers_answer_file_id_relInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    file_type?: Prisma.StringFieldUpdateOperationsInput | string;
    storage_key?: Prisma.StringFieldUpdateOperationsInput | string;
    filename?: Prisma.StringFieldUpdateOperationsInput | string;
    mime_type?: Prisma.StringFieldUpdateOperationsInput | string;
    size_bytes?: Prisma.IntFieldUpdateOperationsInput | number;
    checksum?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    retention_status?: Prisma.StringFieldUpdateOperationsInput | string;
    uploaded_by_relation?: Prisma.UsersUpdateOneRequiredWithoutFiles_uploaded_by_relNestedInput;
    import_jobs_file_id_rel?: Prisma.ImportJobsUpdateManyWithoutFile_id_relationNestedInput;
};
export type FilesUncheckedUpdateWithoutAttempt_answers_answer_file_id_relInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    file_type?: Prisma.StringFieldUpdateOperationsInput | string;
    storage_key?: Prisma.StringFieldUpdateOperationsInput | string;
    filename?: Prisma.StringFieldUpdateOperationsInput | string;
    mime_type?: Prisma.StringFieldUpdateOperationsInput | string;
    size_bytes?: Prisma.IntFieldUpdateOperationsInput | number;
    checksum?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    uploaded_by?: Prisma.StringFieldUpdateOperationsInput | string;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    retention_status?: Prisma.StringFieldUpdateOperationsInput | string;
    import_jobs_file_id_rel?: Prisma.ImportJobsUncheckedUpdateManyWithoutFile_id_relationNestedInput;
};
export type FilesCreateManyUploaded_by_relationInput = {
    id?: string;
    file_type: string;
    storage_key: string;
    filename: string;
    mime_type: string;
    size_bytes: number;
    checksum?: string | null;
    created_at?: Date | string;
    retention_status: string;
};
export type FilesUpdateWithoutUploaded_by_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    file_type?: Prisma.StringFieldUpdateOperationsInput | string;
    storage_key?: Prisma.StringFieldUpdateOperationsInput | string;
    filename?: Prisma.StringFieldUpdateOperationsInput | string;
    mime_type?: Prisma.StringFieldUpdateOperationsInput | string;
    size_bytes?: Prisma.IntFieldUpdateOperationsInput | number;
    checksum?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    retention_status?: Prisma.StringFieldUpdateOperationsInput | string;
    import_jobs_file_id_rel?: Prisma.ImportJobsUpdateManyWithoutFile_id_relationNestedInput;
    attempt_answers_answer_file_id_rel?: Prisma.AttemptAnswersUpdateManyWithoutAnswer_file_id_relationNestedInput;
};
export type FilesUncheckedUpdateWithoutUploaded_by_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    file_type?: Prisma.StringFieldUpdateOperationsInput | string;
    storage_key?: Prisma.StringFieldUpdateOperationsInput | string;
    filename?: Prisma.StringFieldUpdateOperationsInput | string;
    mime_type?: Prisma.StringFieldUpdateOperationsInput | string;
    size_bytes?: Prisma.IntFieldUpdateOperationsInput | number;
    checksum?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    retention_status?: Prisma.StringFieldUpdateOperationsInput | string;
    import_jobs_file_id_rel?: Prisma.ImportJobsUncheckedUpdateManyWithoutFile_id_relationNestedInput;
    attempt_answers_answer_file_id_rel?: Prisma.AttemptAnswersUncheckedUpdateManyWithoutAnswer_file_id_relationNestedInput;
};
export type FilesUncheckedUpdateManyWithoutUploaded_by_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    file_type?: Prisma.StringFieldUpdateOperationsInput | string;
    storage_key?: Prisma.StringFieldUpdateOperationsInput | string;
    filename?: Prisma.StringFieldUpdateOperationsInput | string;
    mime_type?: Prisma.StringFieldUpdateOperationsInput | string;
    size_bytes?: Prisma.IntFieldUpdateOperationsInput | number;
    checksum?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    retention_status?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type FilesCountOutputType = {
    import_jobs_file_id_rel: number;
    attempt_answers_answer_file_id_rel: number;
};
export type FilesCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    import_jobs_file_id_rel?: boolean | FilesCountOutputTypeCountImport_jobs_file_id_relArgs;
    attempt_answers_answer_file_id_rel?: boolean | FilesCountOutputTypeCountAttempt_answers_answer_file_id_relArgs;
};
export type FilesCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FilesCountOutputTypeSelect<ExtArgs> | null;
};
export type FilesCountOutputTypeCountImport_jobs_file_id_relArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ImportJobsWhereInput;
};
export type FilesCountOutputTypeCountAttempt_answers_answer_file_id_relArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AttemptAnswersWhereInput;
};
export type FilesSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    file_type?: boolean;
    storage_key?: boolean;
    filename?: boolean;
    mime_type?: boolean;
    size_bytes?: boolean;
    checksum?: boolean;
    uploaded_by?: boolean;
    created_at?: boolean;
    retention_status?: boolean;
    uploaded_by_relation?: boolean | Prisma.UsersDefaultArgs<ExtArgs>;
    import_jobs_file_id_rel?: boolean | Prisma.Files$import_jobs_file_id_relArgs<ExtArgs>;
    attempt_answers_answer_file_id_rel?: boolean | Prisma.Files$attempt_answers_answer_file_id_relArgs<ExtArgs>;
    _count?: boolean | Prisma.FilesCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["files"]>;
export type FilesSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    file_type?: boolean;
    storage_key?: boolean;
    filename?: boolean;
    mime_type?: boolean;
    size_bytes?: boolean;
    checksum?: boolean;
    uploaded_by?: boolean;
    created_at?: boolean;
    retention_status?: boolean;
    uploaded_by_relation?: boolean | Prisma.UsersDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["files"]>;
export type FilesSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    file_type?: boolean;
    storage_key?: boolean;
    filename?: boolean;
    mime_type?: boolean;
    size_bytes?: boolean;
    checksum?: boolean;
    uploaded_by?: boolean;
    created_at?: boolean;
    retention_status?: boolean;
    uploaded_by_relation?: boolean | Prisma.UsersDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["files"]>;
export type FilesSelectScalar = {
    id?: boolean;
    file_type?: boolean;
    storage_key?: boolean;
    filename?: boolean;
    mime_type?: boolean;
    size_bytes?: boolean;
    checksum?: boolean;
    uploaded_by?: boolean;
    created_at?: boolean;
    retention_status?: boolean;
};
export type FilesOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "file_type" | "storage_key" | "filename" | "mime_type" | "size_bytes" | "checksum" | "uploaded_by" | "created_at" | "retention_status", ExtArgs["result"]["files"]>;
export type FilesInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    uploaded_by_relation?: boolean | Prisma.UsersDefaultArgs<ExtArgs>;
    import_jobs_file_id_rel?: boolean | Prisma.Files$import_jobs_file_id_relArgs<ExtArgs>;
    attempt_answers_answer_file_id_rel?: boolean | Prisma.Files$attempt_answers_answer_file_id_relArgs<ExtArgs>;
    _count?: boolean | Prisma.FilesCountOutputTypeDefaultArgs<ExtArgs>;
};
export type FilesIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    uploaded_by_relation?: boolean | Prisma.UsersDefaultArgs<ExtArgs>;
};
export type FilesIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    uploaded_by_relation?: boolean | Prisma.UsersDefaultArgs<ExtArgs>;
};
export type $FilesPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Files";
    objects: {
        uploaded_by_relation: Prisma.$UsersPayload<ExtArgs>;
        import_jobs_file_id_rel: Prisma.$ImportJobsPayload<ExtArgs>[];
        attempt_answers_answer_file_id_rel: Prisma.$AttemptAnswersPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        file_type: string;
        storage_key: string;
        filename: string;
        mime_type: string;
        size_bytes: number;
        checksum: string | null;
        uploaded_by: string;
        created_at: Date;
        retention_status: string;
    }, ExtArgs["result"]["files"]>;
    composites: {};
};
export type FilesGetPayload<S extends boolean | null | undefined | FilesDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$FilesPayload, S>;
export type FilesCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<FilesFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: FilesCountAggregateInputType | true;
};
export interface FilesDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Files'];
        meta: {
            name: 'Files';
        };
    };
    findUnique<T extends FilesFindUniqueArgs>(args: Prisma.SelectSubset<T, FilesFindUniqueArgs<ExtArgs>>): Prisma.Prisma__FilesClient<runtime.Types.Result.GetResult<Prisma.$FilesPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends FilesFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, FilesFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__FilesClient<runtime.Types.Result.GetResult<Prisma.$FilesPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends FilesFindFirstArgs>(args?: Prisma.SelectSubset<T, FilesFindFirstArgs<ExtArgs>>): Prisma.Prisma__FilesClient<runtime.Types.Result.GetResult<Prisma.$FilesPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends FilesFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, FilesFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__FilesClient<runtime.Types.Result.GetResult<Prisma.$FilesPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends FilesFindManyArgs>(args?: Prisma.SelectSubset<T, FilesFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$FilesPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends FilesCreateArgs>(args: Prisma.SelectSubset<T, FilesCreateArgs<ExtArgs>>): Prisma.Prisma__FilesClient<runtime.Types.Result.GetResult<Prisma.$FilesPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends FilesCreateManyArgs>(args?: Prisma.SelectSubset<T, FilesCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends FilesCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, FilesCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$FilesPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends FilesDeleteArgs>(args: Prisma.SelectSubset<T, FilesDeleteArgs<ExtArgs>>): Prisma.Prisma__FilesClient<runtime.Types.Result.GetResult<Prisma.$FilesPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends FilesUpdateArgs>(args: Prisma.SelectSubset<T, FilesUpdateArgs<ExtArgs>>): Prisma.Prisma__FilesClient<runtime.Types.Result.GetResult<Prisma.$FilesPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends FilesDeleteManyArgs>(args?: Prisma.SelectSubset<T, FilesDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends FilesUpdateManyArgs>(args: Prisma.SelectSubset<T, FilesUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends FilesUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, FilesUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$FilesPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends FilesUpsertArgs>(args: Prisma.SelectSubset<T, FilesUpsertArgs<ExtArgs>>): Prisma.Prisma__FilesClient<runtime.Types.Result.GetResult<Prisma.$FilesPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends FilesCountArgs>(args?: Prisma.Subset<T, FilesCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], FilesCountAggregateOutputType> : number>;
    aggregate<T extends FilesAggregateArgs>(args: Prisma.Subset<T, FilesAggregateArgs>): Prisma.PrismaPromise<GetFilesAggregateType<T>>;
    groupBy<T extends FilesGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: FilesGroupByArgs['orderBy'];
    } : {
        orderBy?: FilesGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, FilesGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetFilesGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: FilesFieldRefs;
}
export interface Prisma__FilesClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    uploaded_by_relation<T extends Prisma.UsersDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.UsersDefaultArgs<ExtArgs>>): Prisma.Prisma__UsersClient<runtime.Types.Result.GetResult<Prisma.$UsersPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    import_jobs_file_id_rel<T extends Prisma.Files$import_jobs_file_id_relArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Files$import_jobs_file_id_relArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ImportJobsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    attempt_answers_answer_file_id_rel<T extends Prisma.Files$attempt_answers_answer_file_id_relArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Files$attempt_answers_answer_file_id_relArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AttemptAnswersPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface FilesFieldRefs {
    readonly id: Prisma.FieldRef<"Files", 'String'>;
    readonly file_type: Prisma.FieldRef<"Files", 'String'>;
    readonly storage_key: Prisma.FieldRef<"Files", 'String'>;
    readonly filename: Prisma.FieldRef<"Files", 'String'>;
    readonly mime_type: Prisma.FieldRef<"Files", 'String'>;
    readonly size_bytes: Prisma.FieldRef<"Files", 'Int'>;
    readonly checksum: Prisma.FieldRef<"Files", 'String'>;
    readonly uploaded_by: Prisma.FieldRef<"Files", 'String'>;
    readonly created_at: Prisma.FieldRef<"Files", 'DateTime'>;
    readonly retention_status: Prisma.FieldRef<"Files", 'String'>;
}
export type FilesFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FilesSelect<ExtArgs> | null;
    omit?: Prisma.FilesOmit<ExtArgs> | null;
    include?: Prisma.FilesInclude<ExtArgs> | null;
    where: Prisma.FilesWhereUniqueInput;
};
export type FilesFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FilesSelect<ExtArgs> | null;
    omit?: Prisma.FilesOmit<ExtArgs> | null;
    include?: Prisma.FilesInclude<ExtArgs> | null;
    where: Prisma.FilesWhereUniqueInput;
};
export type FilesFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FilesSelect<ExtArgs> | null;
    omit?: Prisma.FilesOmit<ExtArgs> | null;
    include?: Prisma.FilesInclude<ExtArgs> | null;
    where?: Prisma.FilesWhereInput;
    orderBy?: Prisma.FilesOrderByWithRelationInput | Prisma.FilesOrderByWithRelationInput[];
    cursor?: Prisma.FilesWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.FilesScalarFieldEnum | Prisma.FilesScalarFieldEnum[];
};
export type FilesFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FilesSelect<ExtArgs> | null;
    omit?: Prisma.FilesOmit<ExtArgs> | null;
    include?: Prisma.FilesInclude<ExtArgs> | null;
    where?: Prisma.FilesWhereInput;
    orderBy?: Prisma.FilesOrderByWithRelationInput | Prisma.FilesOrderByWithRelationInput[];
    cursor?: Prisma.FilesWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.FilesScalarFieldEnum | Prisma.FilesScalarFieldEnum[];
};
export type FilesFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FilesSelect<ExtArgs> | null;
    omit?: Prisma.FilesOmit<ExtArgs> | null;
    include?: Prisma.FilesInclude<ExtArgs> | null;
    where?: Prisma.FilesWhereInput;
    orderBy?: Prisma.FilesOrderByWithRelationInput | Prisma.FilesOrderByWithRelationInput[];
    cursor?: Prisma.FilesWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.FilesScalarFieldEnum | Prisma.FilesScalarFieldEnum[];
};
export type FilesCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FilesSelect<ExtArgs> | null;
    omit?: Prisma.FilesOmit<ExtArgs> | null;
    include?: Prisma.FilesInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.FilesCreateInput, Prisma.FilesUncheckedCreateInput>;
};
export type FilesCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.FilesCreateManyInput | Prisma.FilesCreateManyInput[];
    skipDuplicates?: boolean;
};
export type FilesCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FilesSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.FilesOmit<ExtArgs> | null;
    data: Prisma.FilesCreateManyInput | Prisma.FilesCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.FilesIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type FilesUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FilesSelect<ExtArgs> | null;
    omit?: Prisma.FilesOmit<ExtArgs> | null;
    include?: Prisma.FilesInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.FilesUpdateInput, Prisma.FilesUncheckedUpdateInput>;
    where: Prisma.FilesWhereUniqueInput;
};
export type FilesUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.FilesUpdateManyMutationInput, Prisma.FilesUncheckedUpdateManyInput>;
    where?: Prisma.FilesWhereInput;
    limit?: number;
};
export type FilesUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FilesSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.FilesOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.FilesUpdateManyMutationInput, Prisma.FilesUncheckedUpdateManyInput>;
    where?: Prisma.FilesWhereInput;
    limit?: number;
    include?: Prisma.FilesIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type FilesUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FilesSelect<ExtArgs> | null;
    omit?: Prisma.FilesOmit<ExtArgs> | null;
    include?: Prisma.FilesInclude<ExtArgs> | null;
    where: Prisma.FilesWhereUniqueInput;
    create: Prisma.XOR<Prisma.FilesCreateInput, Prisma.FilesUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.FilesUpdateInput, Prisma.FilesUncheckedUpdateInput>;
};
export type FilesDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FilesSelect<ExtArgs> | null;
    omit?: Prisma.FilesOmit<ExtArgs> | null;
    include?: Prisma.FilesInclude<ExtArgs> | null;
    where: Prisma.FilesWhereUniqueInput;
};
export type FilesDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.FilesWhereInput;
    limit?: number;
};
export type Files$import_jobs_file_id_relArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type Files$attempt_answers_answer_file_id_relArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AttemptAnswersSelect<ExtArgs> | null;
    omit?: Prisma.AttemptAnswersOmit<ExtArgs> | null;
    include?: Prisma.AttemptAnswersInclude<ExtArgs> | null;
    where?: Prisma.AttemptAnswersWhereInput;
    orderBy?: Prisma.AttemptAnswersOrderByWithRelationInput | Prisma.AttemptAnswersOrderByWithRelationInput[];
    cursor?: Prisma.AttemptAnswersWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.AttemptAnswersScalarFieldEnum | Prisma.AttemptAnswersScalarFieldEnum[];
};
export type FilesDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FilesSelect<ExtArgs> | null;
    omit?: Prisma.FilesOmit<ExtArgs> | null;
    include?: Prisma.FilesInclude<ExtArgs> | null;
};
