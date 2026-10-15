import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums.js";
import type * as Prisma from "../internal/prismaNamespace.js";
export type QuestionsModel = runtime.Types.Result.DefaultSelection<Prisma.$QuestionsPayload>;
export type AggregateQuestions = {
    _count: QuestionsCountAggregateOutputType | null;
    _avg: QuestionsAvgAggregateOutputType | null;
    _sum: QuestionsSumAggregateOutputType | null;
    _min: QuestionsMinAggregateOutputType | null;
    _max: QuestionsMaxAggregateOutputType | null;
};
export type QuestionsAvgAggregateOutputType = {
    difficulty_level: number | null;
    default_score: runtime.Decimal | null;
    current_version: number | null;
};
export type QuestionsSumAggregateOutputType = {
    difficulty_level: number | null;
    default_score: runtime.Decimal | null;
    current_version: number | null;
};
export type QuestionsMinAggregateOutputType = {
    id: string | null;
    pool_id: string | null;
    knowledge_unit_id: string | null;
    type: $Enums.QuestionType | null;
    difficulty_level: number | null;
    default_score: runtime.Decimal | null;
    current_version: number | null;
    status: string | null;
    created_by: string | null;
    created_at: Date | null;
};
export type QuestionsMaxAggregateOutputType = {
    id: string | null;
    pool_id: string | null;
    knowledge_unit_id: string | null;
    type: $Enums.QuestionType | null;
    difficulty_level: number | null;
    default_score: runtime.Decimal | null;
    current_version: number | null;
    status: string | null;
    created_by: string | null;
    created_at: Date | null;
};
export type QuestionsCountAggregateOutputType = {
    id: number;
    pool_id: number;
    knowledge_unit_id: number;
    type: number;
    difficulty_level: number;
    default_score: number;
    current_version: number;
    status: number;
    created_by: number;
    created_at: number;
    _all: number;
};
export type QuestionsAvgAggregateInputType = {
    difficulty_level?: true;
    default_score?: true;
    current_version?: true;
};
export type QuestionsSumAggregateInputType = {
    difficulty_level?: true;
    default_score?: true;
    current_version?: true;
};
export type QuestionsMinAggregateInputType = {
    id?: true;
    pool_id?: true;
    knowledge_unit_id?: true;
    type?: true;
    difficulty_level?: true;
    default_score?: true;
    current_version?: true;
    status?: true;
    created_by?: true;
    created_at?: true;
};
export type QuestionsMaxAggregateInputType = {
    id?: true;
    pool_id?: true;
    knowledge_unit_id?: true;
    type?: true;
    difficulty_level?: true;
    default_score?: true;
    current_version?: true;
    status?: true;
    created_by?: true;
    created_at?: true;
};
export type QuestionsCountAggregateInputType = {
    id?: true;
    pool_id?: true;
    knowledge_unit_id?: true;
    type?: true;
    difficulty_level?: true;
    default_score?: true;
    current_version?: true;
    status?: true;
    created_by?: true;
    created_at?: true;
    _all?: true;
};
export type QuestionsAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.QuestionsWhereInput;
    orderBy?: Prisma.QuestionsOrderByWithRelationInput | Prisma.QuestionsOrderByWithRelationInput[];
    cursor?: Prisma.QuestionsWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | QuestionsCountAggregateInputType;
    _avg?: QuestionsAvgAggregateInputType;
    _sum?: QuestionsSumAggregateInputType;
    _min?: QuestionsMinAggregateInputType;
    _max?: QuestionsMaxAggregateInputType;
};
export type GetQuestionsAggregateType<T extends QuestionsAggregateArgs> = {
    [P in keyof T & keyof AggregateQuestions]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateQuestions[P]> : Prisma.GetScalarType<T[P], AggregateQuestions[P]>;
};
export type QuestionsGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.QuestionsWhereInput;
    orderBy?: Prisma.QuestionsOrderByWithAggregationInput | Prisma.QuestionsOrderByWithAggregationInput[];
    by: Prisma.QuestionsScalarFieldEnum[] | Prisma.QuestionsScalarFieldEnum;
    having?: Prisma.QuestionsScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: QuestionsCountAggregateInputType | true;
    _avg?: QuestionsAvgAggregateInputType;
    _sum?: QuestionsSumAggregateInputType;
    _min?: QuestionsMinAggregateInputType;
    _max?: QuestionsMaxAggregateInputType;
};
export type QuestionsGroupByOutputType = {
    id: string;
    pool_id: string;
    knowledge_unit_id: string | null;
    type: $Enums.QuestionType;
    difficulty_level: number;
    default_score: runtime.Decimal;
    current_version: number;
    status: string;
    created_by: string;
    created_at: Date;
    _count: QuestionsCountAggregateOutputType | null;
    _avg: QuestionsAvgAggregateOutputType | null;
    _sum: QuestionsSumAggregateOutputType | null;
    _min: QuestionsMinAggregateOutputType | null;
    _max: QuestionsMaxAggregateOutputType | null;
};
export type GetQuestionsGroupByPayload<T extends QuestionsGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<QuestionsGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof QuestionsGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], QuestionsGroupByOutputType[P]> : Prisma.GetScalarType<T[P], QuestionsGroupByOutputType[P]>;
}>>;
export type QuestionsWhereInput = {
    AND?: Prisma.QuestionsWhereInput | Prisma.QuestionsWhereInput[];
    OR?: Prisma.QuestionsWhereInput[];
    NOT?: Prisma.QuestionsWhereInput | Prisma.QuestionsWhereInput[];
    id?: Prisma.UuidFilter<"Questions"> | string;
    pool_id?: Prisma.UuidFilter<"Questions"> | string;
    knowledge_unit_id?: Prisma.UuidNullableFilter<"Questions"> | string | null;
    type?: Prisma.EnumQuestionTypeFilter<"Questions"> | $Enums.QuestionType;
    difficulty_level?: Prisma.IntFilter<"Questions"> | number;
    default_score?: Prisma.DecimalFilter<"Questions"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    current_version?: Prisma.IntFilter<"Questions"> | number;
    status?: Prisma.StringFilter<"Questions"> | string;
    created_by?: Prisma.UuidFilter<"Questions"> | string;
    created_at?: Prisma.DateTimeFilter<"Questions"> | Date | string;
    pool_id_relation?: Prisma.XOR<Prisma.QuestionPoolsScalarRelationFilter, Prisma.QuestionPoolsWhereInput>;
    knowledge_unit_id_relation?: Prisma.XOR<Prisma.KnowledgeUnitsNullableScalarRelationFilter, Prisma.KnowledgeUnitsWhereInput> | null;
    created_by_relation?: Prisma.XOR<Prisma.UsersScalarRelationFilter, Prisma.UsersWhereInput>;
    question_versions_question_id_rel?: Prisma.QuestionVersionsListRelationFilter;
    question_import_sources_question_id_rel?: Prisma.QuestionImportSourcesListRelationFilter;
};
export type QuestionsOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    pool_id?: Prisma.SortOrder;
    knowledge_unit_id?: Prisma.SortOrderInput | Prisma.SortOrder;
    type?: Prisma.SortOrder;
    difficulty_level?: Prisma.SortOrder;
    default_score?: Prisma.SortOrder;
    current_version?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    created_by?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
    pool_id_relation?: Prisma.QuestionPoolsOrderByWithRelationInput;
    knowledge_unit_id_relation?: Prisma.KnowledgeUnitsOrderByWithRelationInput;
    created_by_relation?: Prisma.UsersOrderByWithRelationInput;
    question_versions_question_id_rel?: Prisma.QuestionVersionsOrderByRelationAggregateInput;
    question_import_sources_question_id_rel?: Prisma.QuestionImportSourcesOrderByRelationAggregateInput;
};
export type QuestionsWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.QuestionsWhereInput | Prisma.QuestionsWhereInput[];
    OR?: Prisma.QuestionsWhereInput[];
    NOT?: Prisma.QuestionsWhereInput | Prisma.QuestionsWhereInput[];
    pool_id?: Prisma.UuidFilter<"Questions"> | string;
    knowledge_unit_id?: Prisma.UuidNullableFilter<"Questions"> | string | null;
    type?: Prisma.EnumQuestionTypeFilter<"Questions"> | $Enums.QuestionType;
    difficulty_level?: Prisma.IntFilter<"Questions"> | number;
    default_score?: Prisma.DecimalFilter<"Questions"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    current_version?: Prisma.IntFilter<"Questions"> | number;
    status?: Prisma.StringFilter<"Questions"> | string;
    created_by?: Prisma.UuidFilter<"Questions"> | string;
    created_at?: Prisma.DateTimeFilter<"Questions"> | Date | string;
    pool_id_relation?: Prisma.XOR<Prisma.QuestionPoolsScalarRelationFilter, Prisma.QuestionPoolsWhereInput>;
    knowledge_unit_id_relation?: Prisma.XOR<Prisma.KnowledgeUnitsNullableScalarRelationFilter, Prisma.KnowledgeUnitsWhereInput> | null;
    created_by_relation?: Prisma.XOR<Prisma.UsersScalarRelationFilter, Prisma.UsersWhereInput>;
    question_versions_question_id_rel?: Prisma.QuestionVersionsListRelationFilter;
    question_import_sources_question_id_rel?: Prisma.QuestionImportSourcesListRelationFilter;
}, "id">;
export type QuestionsOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    pool_id?: Prisma.SortOrder;
    knowledge_unit_id?: Prisma.SortOrderInput | Prisma.SortOrder;
    type?: Prisma.SortOrder;
    difficulty_level?: Prisma.SortOrder;
    default_score?: Prisma.SortOrder;
    current_version?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    created_by?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
    _count?: Prisma.QuestionsCountOrderByAggregateInput;
    _avg?: Prisma.QuestionsAvgOrderByAggregateInput;
    _max?: Prisma.QuestionsMaxOrderByAggregateInput;
    _min?: Prisma.QuestionsMinOrderByAggregateInput;
    _sum?: Prisma.QuestionsSumOrderByAggregateInput;
};
export type QuestionsScalarWhereWithAggregatesInput = {
    AND?: Prisma.QuestionsScalarWhereWithAggregatesInput | Prisma.QuestionsScalarWhereWithAggregatesInput[];
    OR?: Prisma.QuestionsScalarWhereWithAggregatesInput[];
    NOT?: Prisma.QuestionsScalarWhereWithAggregatesInput | Prisma.QuestionsScalarWhereWithAggregatesInput[];
    id?: Prisma.UuidWithAggregatesFilter<"Questions"> | string;
    pool_id?: Prisma.UuidWithAggregatesFilter<"Questions"> | string;
    knowledge_unit_id?: Prisma.UuidNullableWithAggregatesFilter<"Questions"> | string | null;
    type?: Prisma.EnumQuestionTypeWithAggregatesFilter<"Questions"> | $Enums.QuestionType;
    difficulty_level?: Prisma.IntWithAggregatesFilter<"Questions"> | number;
    default_score?: Prisma.DecimalWithAggregatesFilter<"Questions"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    current_version?: Prisma.IntWithAggregatesFilter<"Questions"> | number;
    status?: Prisma.StringWithAggregatesFilter<"Questions"> | string;
    created_by?: Prisma.UuidWithAggregatesFilter<"Questions"> | string;
    created_at?: Prisma.DateTimeWithAggregatesFilter<"Questions"> | Date | string;
};
export type QuestionsCreateInput = {
    id?: string;
    type: $Enums.QuestionType;
    difficulty_level: number;
    default_score: runtime.Decimal | runtime.DecimalJsLike | number | string;
    current_version?: number;
    status: string;
    created_at?: Date | string;
    pool_id_relation: Prisma.QuestionPoolsCreateNestedOneWithoutQuestions_pool_id_relInput;
    knowledge_unit_id_relation?: Prisma.KnowledgeUnitsCreateNestedOneWithoutQuestions_knowledge_unit_id_relInput;
    created_by_relation: Prisma.UsersCreateNestedOneWithoutQuestions_created_by_relInput;
    question_versions_question_id_rel?: Prisma.QuestionVersionsCreateNestedManyWithoutQuestion_id_relationInput;
    question_import_sources_question_id_rel?: Prisma.QuestionImportSourcesCreateNestedManyWithoutQuestion_id_relationInput;
};
export type QuestionsUncheckedCreateInput = {
    id?: string;
    pool_id: string;
    knowledge_unit_id?: string | null;
    type: $Enums.QuestionType;
    difficulty_level: number;
    default_score: runtime.Decimal | runtime.DecimalJsLike | number | string;
    current_version?: number;
    status: string;
    created_by: string;
    created_at?: Date | string;
    question_versions_question_id_rel?: Prisma.QuestionVersionsUncheckedCreateNestedManyWithoutQuestion_id_relationInput;
    question_import_sources_question_id_rel?: Prisma.QuestionImportSourcesUncheckedCreateNestedManyWithoutQuestion_id_relationInput;
};
export type QuestionsUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumQuestionTypeFieldUpdateOperationsInput | $Enums.QuestionType;
    difficulty_level?: Prisma.IntFieldUpdateOperationsInput | number;
    default_score?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    current_version?: Prisma.IntFieldUpdateOperationsInput | number;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    pool_id_relation?: Prisma.QuestionPoolsUpdateOneRequiredWithoutQuestions_pool_id_relNestedInput;
    knowledge_unit_id_relation?: Prisma.KnowledgeUnitsUpdateOneWithoutQuestions_knowledge_unit_id_relNestedInput;
    created_by_relation?: Prisma.UsersUpdateOneRequiredWithoutQuestions_created_by_relNestedInput;
    question_versions_question_id_rel?: Prisma.QuestionVersionsUpdateManyWithoutQuestion_id_relationNestedInput;
    question_import_sources_question_id_rel?: Prisma.QuestionImportSourcesUpdateManyWithoutQuestion_id_relationNestedInput;
};
export type QuestionsUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    pool_id?: Prisma.StringFieldUpdateOperationsInput | string;
    knowledge_unit_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    type?: Prisma.EnumQuestionTypeFieldUpdateOperationsInput | $Enums.QuestionType;
    difficulty_level?: Prisma.IntFieldUpdateOperationsInput | number;
    default_score?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    current_version?: Prisma.IntFieldUpdateOperationsInput | number;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    created_by?: Prisma.StringFieldUpdateOperationsInput | string;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    question_versions_question_id_rel?: Prisma.QuestionVersionsUncheckedUpdateManyWithoutQuestion_id_relationNestedInput;
    question_import_sources_question_id_rel?: Prisma.QuestionImportSourcesUncheckedUpdateManyWithoutQuestion_id_relationNestedInput;
};
export type QuestionsCreateManyInput = {
    id?: string;
    pool_id: string;
    knowledge_unit_id?: string | null;
    type: $Enums.QuestionType;
    difficulty_level: number;
    default_score: runtime.Decimal | runtime.DecimalJsLike | number | string;
    current_version?: number;
    status: string;
    created_by: string;
    created_at?: Date | string;
};
export type QuestionsUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumQuestionTypeFieldUpdateOperationsInput | $Enums.QuestionType;
    difficulty_level?: Prisma.IntFieldUpdateOperationsInput | number;
    default_score?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    current_version?: Prisma.IntFieldUpdateOperationsInput | number;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type QuestionsUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    pool_id?: Prisma.StringFieldUpdateOperationsInput | string;
    knowledge_unit_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    type?: Prisma.EnumQuestionTypeFieldUpdateOperationsInput | $Enums.QuestionType;
    difficulty_level?: Prisma.IntFieldUpdateOperationsInput | number;
    default_score?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    current_version?: Prisma.IntFieldUpdateOperationsInput | number;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    created_by?: Prisma.StringFieldUpdateOperationsInput | string;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type QuestionsListRelationFilter = {
    every?: Prisma.QuestionsWhereInput;
    some?: Prisma.QuestionsWhereInput;
    none?: Prisma.QuestionsWhereInput;
};
export type QuestionsOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type QuestionsCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    pool_id?: Prisma.SortOrder;
    knowledge_unit_id?: Prisma.SortOrder;
    type?: Prisma.SortOrder;
    difficulty_level?: Prisma.SortOrder;
    default_score?: Prisma.SortOrder;
    current_version?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    created_by?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
};
export type QuestionsAvgOrderByAggregateInput = {
    difficulty_level?: Prisma.SortOrder;
    default_score?: Prisma.SortOrder;
    current_version?: Prisma.SortOrder;
};
export type QuestionsMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    pool_id?: Prisma.SortOrder;
    knowledge_unit_id?: Prisma.SortOrder;
    type?: Prisma.SortOrder;
    difficulty_level?: Prisma.SortOrder;
    default_score?: Prisma.SortOrder;
    current_version?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    created_by?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
};
export type QuestionsMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    pool_id?: Prisma.SortOrder;
    knowledge_unit_id?: Prisma.SortOrder;
    type?: Prisma.SortOrder;
    difficulty_level?: Prisma.SortOrder;
    default_score?: Prisma.SortOrder;
    current_version?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    created_by?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
};
export type QuestionsSumOrderByAggregateInput = {
    difficulty_level?: Prisma.SortOrder;
    default_score?: Prisma.SortOrder;
    current_version?: Prisma.SortOrder;
};
export type QuestionsScalarRelationFilter = {
    is?: Prisma.QuestionsWhereInput;
    isNot?: Prisma.QuestionsWhereInput;
};
export type QuestionsCreateNestedManyWithoutCreated_by_relationInput = {
    create?: Prisma.XOR<Prisma.QuestionsCreateWithoutCreated_by_relationInput, Prisma.QuestionsUncheckedCreateWithoutCreated_by_relationInput> | Prisma.QuestionsCreateWithoutCreated_by_relationInput[] | Prisma.QuestionsUncheckedCreateWithoutCreated_by_relationInput[];
    connectOrCreate?: Prisma.QuestionsCreateOrConnectWithoutCreated_by_relationInput | Prisma.QuestionsCreateOrConnectWithoutCreated_by_relationInput[];
    createMany?: Prisma.QuestionsCreateManyCreated_by_relationInputEnvelope;
    connect?: Prisma.QuestionsWhereUniqueInput | Prisma.QuestionsWhereUniqueInput[];
};
export type QuestionsUncheckedCreateNestedManyWithoutCreated_by_relationInput = {
    create?: Prisma.XOR<Prisma.QuestionsCreateWithoutCreated_by_relationInput, Prisma.QuestionsUncheckedCreateWithoutCreated_by_relationInput> | Prisma.QuestionsCreateWithoutCreated_by_relationInput[] | Prisma.QuestionsUncheckedCreateWithoutCreated_by_relationInput[];
    connectOrCreate?: Prisma.QuestionsCreateOrConnectWithoutCreated_by_relationInput | Prisma.QuestionsCreateOrConnectWithoutCreated_by_relationInput[];
    createMany?: Prisma.QuestionsCreateManyCreated_by_relationInputEnvelope;
    connect?: Prisma.QuestionsWhereUniqueInput | Prisma.QuestionsWhereUniqueInput[];
};
export type QuestionsUpdateManyWithoutCreated_by_relationNestedInput = {
    create?: Prisma.XOR<Prisma.QuestionsCreateWithoutCreated_by_relationInput, Prisma.QuestionsUncheckedCreateWithoutCreated_by_relationInput> | Prisma.QuestionsCreateWithoutCreated_by_relationInput[] | Prisma.QuestionsUncheckedCreateWithoutCreated_by_relationInput[];
    connectOrCreate?: Prisma.QuestionsCreateOrConnectWithoutCreated_by_relationInput | Prisma.QuestionsCreateOrConnectWithoutCreated_by_relationInput[];
    upsert?: Prisma.QuestionsUpsertWithWhereUniqueWithoutCreated_by_relationInput | Prisma.QuestionsUpsertWithWhereUniqueWithoutCreated_by_relationInput[];
    createMany?: Prisma.QuestionsCreateManyCreated_by_relationInputEnvelope;
    set?: Prisma.QuestionsWhereUniqueInput | Prisma.QuestionsWhereUniqueInput[];
    disconnect?: Prisma.QuestionsWhereUniqueInput | Prisma.QuestionsWhereUniqueInput[];
    delete?: Prisma.QuestionsWhereUniqueInput | Prisma.QuestionsWhereUniqueInput[];
    connect?: Prisma.QuestionsWhereUniqueInput | Prisma.QuestionsWhereUniqueInput[];
    update?: Prisma.QuestionsUpdateWithWhereUniqueWithoutCreated_by_relationInput | Prisma.QuestionsUpdateWithWhereUniqueWithoutCreated_by_relationInput[];
    updateMany?: Prisma.QuestionsUpdateManyWithWhereWithoutCreated_by_relationInput | Prisma.QuestionsUpdateManyWithWhereWithoutCreated_by_relationInput[];
    deleteMany?: Prisma.QuestionsScalarWhereInput | Prisma.QuestionsScalarWhereInput[];
};
export type QuestionsUncheckedUpdateManyWithoutCreated_by_relationNestedInput = {
    create?: Prisma.XOR<Prisma.QuestionsCreateWithoutCreated_by_relationInput, Prisma.QuestionsUncheckedCreateWithoutCreated_by_relationInput> | Prisma.QuestionsCreateWithoutCreated_by_relationInput[] | Prisma.QuestionsUncheckedCreateWithoutCreated_by_relationInput[];
    connectOrCreate?: Prisma.QuestionsCreateOrConnectWithoutCreated_by_relationInput | Prisma.QuestionsCreateOrConnectWithoutCreated_by_relationInput[];
    upsert?: Prisma.QuestionsUpsertWithWhereUniqueWithoutCreated_by_relationInput | Prisma.QuestionsUpsertWithWhereUniqueWithoutCreated_by_relationInput[];
    createMany?: Prisma.QuestionsCreateManyCreated_by_relationInputEnvelope;
    set?: Prisma.QuestionsWhereUniqueInput | Prisma.QuestionsWhereUniqueInput[];
    disconnect?: Prisma.QuestionsWhereUniqueInput | Prisma.QuestionsWhereUniqueInput[];
    delete?: Prisma.QuestionsWhereUniqueInput | Prisma.QuestionsWhereUniqueInput[];
    connect?: Prisma.QuestionsWhereUniqueInput | Prisma.QuestionsWhereUniqueInput[];
    update?: Prisma.QuestionsUpdateWithWhereUniqueWithoutCreated_by_relationInput | Prisma.QuestionsUpdateWithWhereUniqueWithoutCreated_by_relationInput[];
    updateMany?: Prisma.QuestionsUpdateManyWithWhereWithoutCreated_by_relationInput | Prisma.QuestionsUpdateManyWithWhereWithoutCreated_by_relationInput[];
    deleteMany?: Prisma.QuestionsScalarWhereInput | Prisma.QuestionsScalarWhereInput[];
};
export type QuestionsCreateNestedManyWithoutKnowledge_unit_id_relationInput = {
    create?: Prisma.XOR<Prisma.QuestionsCreateWithoutKnowledge_unit_id_relationInput, Prisma.QuestionsUncheckedCreateWithoutKnowledge_unit_id_relationInput> | Prisma.QuestionsCreateWithoutKnowledge_unit_id_relationInput[] | Prisma.QuestionsUncheckedCreateWithoutKnowledge_unit_id_relationInput[];
    connectOrCreate?: Prisma.QuestionsCreateOrConnectWithoutKnowledge_unit_id_relationInput | Prisma.QuestionsCreateOrConnectWithoutKnowledge_unit_id_relationInput[];
    createMany?: Prisma.QuestionsCreateManyKnowledge_unit_id_relationInputEnvelope;
    connect?: Prisma.QuestionsWhereUniqueInput | Prisma.QuestionsWhereUniqueInput[];
};
export type QuestionsUncheckedCreateNestedManyWithoutKnowledge_unit_id_relationInput = {
    create?: Prisma.XOR<Prisma.QuestionsCreateWithoutKnowledge_unit_id_relationInput, Prisma.QuestionsUncheckedCreateWithoutKnowledge_unit_id_relationInput> | Prisma.QuestionsCreateWithoutKnowledge_unit_id_relationInput[] | Prisma.QuestionsUncheckedCreateWithoutKnowledge_unit_id_relationInput[];
    connectOrCreate?: Prisma.QuestionsCreateOrConnectWithoutKnowledge_unit_id_relationInput | Prisma.QuestionsCreateOrConnectWithoutKnowledge_unit_id_relationInput[];
    createMany?: Prisma.QuestionsCreateManyKnowledge_unit_id_relationInputEnvelope;
    connect?: Prisma.QuestionsWhereUniqueInput | Prisma.QuestionsWhereUniqueInput[];
};
export type QuestionsUpdateManyWithoutKnowledge_unit_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.QuestionsCreateWithoutKnowledge_unit_id_relationInput, Prisma.QuestionsUncheckedCreateWithoutKnowledge_unit_id_relationInput> | Prisma.QuestionsCreateWithoutKnowledge_unit_id_relationInput[] | Prisma.QuestionsUncheckedCreateWithoutKnowledge_unit_id_relationInput[];
    connectOrCreate?: Prisma.QuestionsCreateOrConnectWithoutKnowledge_unit_id_relationInput | Prisma.QuestionsCreateOrConnectWithoutKnowledge_unit_id_relationInput[];
    upsert?: Prisma.QuestionsUpsertWithWhereUniqueWithoutKnowledge_unit_id_relationInput | Prisma.QuestionsUpsertWithWhereUniqueWithoutKnowledge_unit_id_relationInput[];
    createMany?: Prisma.QuestionsCreateManyKnowledge_unit_id_relationInputEnvelope;
    set?: Prisma.QuestionsWhereUniqueInput | Prisma.QuestionsWhereUniqueInput[];
    disconnect?: Prisma.QuestionsWhereUniqueInput | Prisma.QuestionsWhereUniqueInput[];
    delete?: Prisma.QuestionsWhereUniqueInput | Prisma.QuestionsWhereUniqueInput[];
    connect?: Prisma.QuestionsWhereUniqueInput | Prisma.QuestionsWhereUniqueInput[];
    update?: Prisma.QuestionsUpdateWithWhereUniqueWithoutKnowledge_unit_id_relationInput | Prisma.QuestionsUpdateWithWhereUniqueWithoutKnowledge_unit_id_relationInput[];
    updateMany?: Prisma.QuestionsUpdateManyWithWhereWithoutKnowledge_unit_id_relationInput | Prisma.QuestionsUpdateManyWithWhereWithoutKnowledge_unit_id_relationInput[];
    deleteMany?: Prisma.QuestionsScalarWhereInput | Prisma.QuestionsScalarWhereInput[];
};
export type QuestionsUncheckedUpdateManyWithoutKnowledge_unit_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.QuestionsCreateWithoutKnowledge_unit_id_relationInput, Prisma.QuestionsUncheckedCreateWithoutKnowledge_unit_id_relationInput> | Prisma.QuestionsCreateWithoutKnowledge_unit_id_relationInput[] | Prisma.QuestionsUncheckedCreateWithoutKnowledge_unit_id_relationInput[];
    connectOrCreate?: Prisma.QuestionsCreateOrConnectWithoutKnowledge_unit_id_relationInput | Prisma.QuestionsCreateOrConnectWithoutKnowledge_unit_id_relationInput[];
    upsert?: Prisma.QuestionsUpsertWithWhereUniqueWithoutKnowledge_unit_id_relationInput | Prisma.QuestionsUpsertWithWhereUniqueWithoutKnowledge_unit_id_relationInput[];
    createMany?: Prisma.QuestionsCreateManyKnowledge_unit_id_relationInputEnvelope;
    set?: Prisma.QuestionsWhereUniqueInput | Prisma.QuestionsWhereUniqueInput[];
    disconnect?: Prisma.QuestionsWhereUniqueInput | Prisma.QuestionsWhereUniqueInput[];
    delete?: Prisma.QuestionsWhereUniqueInput | Prisma.QuestionsWhereUniqueInput[];
    connect?: Prisma.QuestionsWhereUniqueInput | Prisma.QuestionsWhereUniqueInput[];
    update?: Prisma.QuestionsUpdateWithWhereUniqueWithoutKnowledge_unit_id_relationInput | Prisma.QuestionsUpdateWithWhereUniqueWithoutKnowledge_unit_id_relationInput[];
    updateMany?: Prisma.QuestionsUpdateManyWithWhereWithoutKnowledge_unit_id_relationInput | Prisma.QuestionsUpdateManyWithWhereWithoutKnowledge_unit_id_relationInput[];
    deleteMany?: Prisma.QuestionsScalarWhereInput | Prisma.QuestionsScalarWhereInput[];
};
export type QuestionsCreateNestedManyWithoutPool_id_relationInput = {
    create?: Prisma.XOR<Prisma.QuestionsCreateWithoutPool_id_relationInput, Prisma.QuestionsUncheckedCreateWithoutPool_id_relationInput> | Prisma.QuestionsCreateWithoutPool_id_relationInput[] | Prisma.QuestionsUncheckedCreateWithoutPool_id_relationInput[];
    connectOrCreate?: Prisma.QuestionsCreateOrConnectWithoutPool_id_relationInput | Prisma.QuestionsCreateOrConnectWithoutPool_id_relationInput[];
    createMany?: Prisma.QuestionsCreateManyPool_id_relationInputEnvelope;
    connect?: Prisma.QuestionsWhereUniqueInput | Prisma.QuestionsWhereUniqueInput[];
};
export type QuestionsUncheckedCreateNestedManyWithoutPool_id_relationInput = {
    create?: Prisma.XOR<Prisma.QuestionsCreateWithoutPool_id_relationInput, Prisma.QuestionsUncheckedCreateWithoutPool_id_relationInput> | Prisma.QuestionsCreateWithoutPool_id_relationInput[] | Prisma.QuestionsUncheckedCreateWithoutPool_id_relationInput[];
    connectOrCreate?: Prisma.QuestionsCreateOrConnectWithoutPool_id_relationInput | Prisma.QuestionsCreateOrConnectWithoutPool_id_relationInput[];
    createMany?: Prisma.QuestionsCreateManyPool_id_relationInputEnvelope;
    connect?: Prisma.QuestionsWhereUniqueInput | Prisma.QuestionsWhereUniqueInput[];
};
export type QuestionsUpdateManyWithoutPool_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.QuestionsCreateWithoutPool_id_relationInput, Prisma.QuestionsUncheckedCreateWithoutPool_id_relationInput> | Prisma.QuestionsCreateWithoutPool_id_relationInput[] | Prisma.QuestionsUncheckedCreateWithoutPool_id_relationInput[];
    connectOrCreate?: Prisma.QuestionsCreateOrConnectWithoutPool_id_relationInput | Prisma.QuestionsCreateOrConnectWithoutPool_id_relationInput[];
    upsert?: Prisma.QuestionsUpsertWithWhereUniqueWithoutPool_id_relationInput | Prisma.QuestionsUpsertWithWhereUniqueWithoutPool_id_relationInput[];
    createMany?: Prisma.QuestionsCreateManyPool_id_relationInputEnvelope;
    set?: Prisma.QuestionsWhereUniqueInput | Prisma.QuestionsWhereUniqueInput[];
    disconnect?: Prisma.QuestionsWhereUniqueInput | Prisma.QuestionsWhereUniqueInput[];
    delete?: Prisma.QuestionsWhereUniqueInput | Prisma.QuestionsWhereUniqueInput[];
    connect?: Prisma.QuestionsWhereUniqueInput | Prisma.QuestionsWhereUniqueInput[];
    update?: Prisma.QuestionsUpdateWithWhereUniqueWithoutPool_id_relationInput | Prisma.QuestionsUpdateWithWhereUniqueWithoutPool_id_relationInput[];
    updateMany?: Prisma.QuestionsUpdateManyWithWhereWithoutPool_id_relationInput | Prisma.QuestionsUpdateManyWithWhereWithoutPool_id_relationInput[];
    deleteMany?: Prisma.QuestionsScalarWhereInput | Prisma.QuestionsScalarWhereInput[];
};
export type QuestionsUncheckedUpdateManyWithoutPool_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.QuestionsCreateWithoutPool_id_relationInput, Prisma.QuestionsUncheckedCreateWithoutPool_id_relationInput> | Prisma.QuestionsCreateWithoutPool_id_relationInput[] | Prisma.QuestionsUncheckedCreateWithoutPool_id_relationInput[];
    connectOrCreate?: Prisma.QuestionsCreateOrConnectWithoutPool_id_relationInput | Prisma.QuestionsCreateOrConnectWithoutPool_id_relationInput[];
    upsert?: Prisma.QuestionsUpsertWithWhereUniqueWithoutPool_id_relationInput | Prisma.QuestionsUpsertWithWhereUniqueWithoutPool_id_relationInput[];
    createMany?: Prisma.QuestionsCreateManyPool_id_relationInputEnvelope;
    set?: Prisma.QuestionsWhereUniqueInput | Prisma.QuestionsWhereUniqueInput[];
    disconnect?: Prisma.QuestionsWhereUniqueInput | Prisma.QuestionsWhereUniqueInput[];
    delete?: Prisma.QuestionsWhereUniqueInput | Prisma.QuestionsWhereUniqueInput[];
    connect?: Prisma.QuestionsWhereUniqueInput | Prisma.QuestionsWhereUniqueInput[];
    update?: Prisma.QuestionsUpdateWithWhereUniqueWithoutPool_id_relationInput | Prisma.QuestionsUpdateWithWhereUniqueWithoutPool_id_relationInput[];
    updateMany?: Prisma.QuestionsUpdateManyWithWhereWithoutPool_id_relationInput | Prisma.QuestionsUpdateManyWithWhereWithoutPool_id_relationInput[];
    deleteMany?: Prisma.QuestionsScalarWhereInput | Prisma.QuestionsScalarWhereInput[];
};
export type EnumQuestionTypeFieldUpdateOperationsInput = {
    set?: $Enums.QuestionType;
};
export type DecimalFieldUpdateOperationsInput = {
    set?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    increment?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    decrement?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    multiply?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    divide?: runtime.Decimal | runtime.DecimalJsLike | number | string;
};
export type QuestionsCreateNestedOneWithoutQuestion_versions_question_id_relInput = {
    create?: Prisma.XOR<Prisma.QuestionsCreateWithoutQuestion_versions_question_id_relInput, Prisma.QuestionsUncheckedCreateWithoutQuestion_versions_question_id_relInput>;
    connectOrCreate?: Prisma.QuestionsCreateOrConnectWithoutQuestion_versions_question_id_relInput;
    connect?: Prisma.QuestionsWhereUniqueInput;
};
export type QuestionsUpdateOneRequiredWithoutQuestion_versions_question_id_relNestedInput = {
    create?: Prisma.XOR<Prisma.QuestionsCreateWithoutQuestion_versions_question_id_relInput, Prisma.QuestionsUncheckedCreateWithoutQuestion_versions_question_id_relInput>;
    connectOrCreate?: Prisma.QuestionsCreateOrConnectWithoutQuestion_versions_question_id_relInput;
    upsert?: Prisma.QuestionsUpsertWithoutQuestion_versions_question_id_relInput;
    connect?: Prisma.QuestionsWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.QuestionsUpdateToOneWithWhereWithoutQuestion_versions_question_id_relInput, Prisma.QuestionsUpdateWithoutQuestion_versions_question_id_relInput>, Prisma.QuestionsUncheckedUpdateWithoutQuestion_versions_question_id_relInput>;
};
export type QuestionsCreateNestedOneWithoutQuestion_import_sources_question_id_relInput = {
    create?: Prisma.XOR<Prisma.QuestionsCreateWithoutQuestion_import_sources_question_id_relInput, Prisma.QuestionsUncheckedCreateWithoutQuestion_import_sources_question_id_relInput>;
    connectOrCreate?: Prisma.QuestionsCreateOrConnectWithoutQuestion_import_sources_question_id_relInput;
    connect?: Prisma.QuestionsWhereUniqueInput;
};
export type QuestionsUpdateOneRequiredWithoutQuestion_import_sources_question_id_relNestedInput = {
    create?: Prisma.XOR<Prisma.QuestionsCreateWithoutQuestion_import_sources_question_id_relInput, Prisma.QuestionsUncheckedCreateWithoutQuestion_import_sources_question_id_relInput>;
    connectOrCreate?: Prisma.QuestionsCreateOrConnectWithoutQuestion_import_sources_question_id_relInput;
    upsert?: Prisma.QuestionsUpsertWithoutQuestion_import_sources_question_id_relInput;
    connect?: Prisma.QuestionsWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.QuestionsUpdateToOneWithWhereWithoutQuestion_import_sources_question_id_relInput, Prisma.QuestionsUpdateWithoutQuestion_import_sources_question_id_relInput>, Prisma.QuestionsUncheckedUpdateWithoutQuestion_import_sources_question_id_relInput>;
};
export type QuestionsCreateWithoutCreated_by_relationInput = {
    id?: string;
    type: $Enums.QuestionType;
    difficulty_level: number;
    default_score: runtime.Decimal | runtime.DecimalJsLike | number | string;
    current_version?: number;
    status: string;
    created_at?: Date | string;
    pool_id_relation: Prisma.QuestionPoolsCreateNestedOneWithoutQuestions_pool_id_relInput;
    knowledge_unit_id_relation?: Prisma.KnowledgeUnitsCreateNestedOneWithoutQuestions_knowledge_unit_id_relInput;
    question_versions_question_id_rel?: Prisma.QuestionVersionsCreateNestedManyWithoutQuestion_id_relationInput;
    question_import_sources_question_id_rel?: Prisma.QuestionImportSourcesCreateNestedManyWithoutQuestion_id_relationInput;
};
export type QuestionsUncheckedCreateWithoutCreated_by_relationInput = {
    id?: string;
    pool_id: string;
    knowledge_unit_id?: string | null;
    type: $Enums.QuestionType;
    difficulty_level: number;
    default_score: runtime.Decimal | runtime.DecimalJsLike | number | string;
    current_version?: number;
    status: string;
    created_at?: Date | string;
    question_versions_question_id_rel?: Prisma.QuestionVersionsUncheckedCreateNestedManyWithoutQuestion_id_relationInput;
    question_import_sources_question_id_rel?: Prisma.QuestionImportSourcesUncheckedCreateNestedManyWithoutQuestion_id_relationInput;
};
export type QuestionsCreateOrConnectWithoutCreated_by_relationInput = {
    where: Prisma.QuestionsWhereUniqueInput;
    create: Prisma.XOR<Prisma.QuestionsCreateWithoutCreated_by_relationInput, Prisma.QuestionsUncheckedCreateWithoutCreated_by_relationInput>;
};
export type QuestionsCreateManyCreated_by_relationInputEnvelope = {
    data: Prisma.QuestionsCreateManyCreated_by_relationInput | Prisma.QuestionsCreateManyCreated_by_relationInput[];
    skipDuplicates?: boolean;
};
export type QuestionsUpsertWithWhereUniqueWithoutCreated_by_relationInput = {
    where: Prisma.QuestionsWhereUniqueInput;
    update: Prisma.XOR<Prisma.QuestionsUpdateWithoutCreated_by_relationInput, Prisma.QuestionsUncheckedUpdateWithoutCreated_by_relationInput>;
    create: Prisma.XOR<Prisma.QuestionsCreateWithoutCreated_by_relationInput, Prisma.QuestionsUncheckedCreateWithoutCreated_by_relationInput>;
};
export type QuestionsUpdateWithWhereUniqueWithoutCreated_by_relationInput = {
    where: Prisma.QuestionsWhereUniqueInput;
    data: Prisma.XOR<Prisma.QuestionsUpdateWithoutCreated_by_relationInput, Prisma.QuestionsUncheckedUpdateWithoutCreated_by_relationInput>;
};
export type QuestionsUpdateManyWithWhereWithoutCreated_by_relationInput = {
    where: Prisma.QuestionsScalarWhereInput;
    data: Prisma.XOR<Prisma.QuestionsUpdateManyMutationInput, Prisma.QuestionsUncheckedUpdateManyWithoutCreated_by_relationInput>;
};
export type QuestionsScalarWhereInput = {
    AND?: Prisma.QuestionsScalarWhereInput | Prisma.QuestionsScalarWhereInput[];
    OR?: Prisma.QuestionsScalarWhereInput[];
    NOT?: Prisma.QuestionsScalarWhereInput | Prisma.QuestionsScalarWhereInput[];
    id?: Prisma.UuidFilter<"Questions"> | string;
    pool_id?: Prisma.UuidFilter<"Questions"> | string;
    knowledge_unit_id?: Prisma.UuidNullableFilter<"Questions"> | string | null;
    type?: Prisma.EnumQuestionTypeFilter<"Questions"> | $Enums.QuestionType;
    difficulty_level?: Prisma.IntFilter<"Questions"> | number;
    default_score?: Prisma.DecimalFilter<"Questions"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    current_version?: Prisma.IntFilter<"Questions"> | number;
    status?: Prisma.StringFilter<"Questions"> | string;
    created_by?: Prisma.UuidFilter<"Questions"> | string;
    created_at?: Prisma.DateTimeFilter<"Questions"> | Date | string;
};
export type QuestionsCreateWithoutKnowledge_unit_id_relationInput = {
    id?: string;
    type: $Enums.QuestionType;
    difficulty_level: number;
    default_score: runtime.Decimal | runtime.DecimalJsLike | number | string;
    current_version?: number;
    status: string;
    created_at?: Date | string;
    pool_id_relation: Prisma.QuestionPoolsCreateNestedOneWithoutQuestions_pool_id_relInput;
    created_by_relation: Prisma.UsersCreateNestedOneWithoutQuestions_created_by_relInput;
    question_versions_question_id_rel?: Prisma.QuestionVersionsCreateNestedManyWithoutQuestion_id_relationInput;
    question_import_sources_question_id_rel?: Prisma.QuestionImportSourcesCreateNestedManyWithoutQuestion_id_relationInput;
};
export type QuestionsUncheckedCreateWithoutKnowledge_unit_id_relationInput = {
    id?: string;
    pool_id: string;
    type: $Enums.QuestionType;
    difficulty_level: number;
    default_score: runtime.Decimal | runtime.DecimalJsLike | number | string;
    current_version?: number;
    status: string;
    created_by: string;
    created_at?: Date | string;
    question_versions_question_id_rel?: Prisma.QuestionVersionsUncheckedCreateNestedManyWithoutQuestion_id_relationInput;
    question_import_sources_question_id_rel?: Prisma.QuestionImportSourcesUncheckedCreateNestedManyWithoutQuestion_id_relationInput;
};
export type QuestionsCreateOrConnectWithoutKnowledge_unit_id_relationInput = {
    where: Prisma.QuestionsWhereUniqueInput;
    create: Prisma.XOR<Prisma.QuestionsCreateWithoutKnowledge_unit_id_relationInput, Prisma.QuestionsUncheckedCreateWithoutKnowledge_unit_id_relationInput>;
};
export type QuestionsCreateManyKnowledge_unit_id_relationInputEnvelope = {
    data: Prisma.QuestionsCreateManyKnowledge_unit_id_relationInput | Prisma.QuestionsCreateManyKnowledge_unit_id_relationInput[];
    skipDuplicates?: boolean;
};
export type QuestionsUpsertWithWhereUniqueWithoutKnowledge_unit_id_relationInput = {
    where: Prisma.QuestionsWhereUniqueInput;
    update: Prisma.XOR<Prisma.QuestionsUpdateWithoutKnowledge_unit_id_relationInput, Prisma.QuestionsUncheckedUpdateWithoutKnowledge_unit_id_relationInput>;
    create: Prisma.XOR<Prisma.QuestionsCreateWithoutKnowledge_unit_id_relationInput, Prisma.QuestionsUncheckedCreateWithoutKnowledge_unit_id_relationInput>;
};
export type QuestionsUpdateWithWhereUniqueWithoutKnowledge_unit_id_relationInput = {
    where: Prisma.QuestionsWhereUniqueInput;
    data: Prisma.XOR<Prisma.QuestionsUpdateWithoutKnowledge_unit_id_relationInput, Prisma.QuestionsUncheckedUpdateWithoutKnowledge_unit_id_relationInput>;
};
export type QuestionsUpdateManyWithWhereWithoutKnowledge_unit_id_relationInput = {
    where: Prisma.QuestionsScalarWhereInput;
    data: Prisma.XOR<Prisma.QuestionsUpdateManyMutationInput, Prisma.QuestionsUncheckedUpdateManyWithoutKnowledge_unit_id_relationInput>;
};
export type QuestionsCreateWithoutPool_id_relationInput = {
    id?: string;
    type: $Enums.QuestionType;
    difficulty_level: number;
    default_score: runtime.Decimal | runtime.DecimalJsLike | number | string;
    current_version?: number;
    status: string;
    created_at?: Date | string;
    knowledge_unit_id_relation?: Prisma.KnowledgeUnitsCreateNestedOneWithoutQuestions_knowledge_unit_id_relInput;
    created_by_relation: Prisma.UsersCreateNestedOneWithoutQuestions_created_by_relInput;
    question_versions_question_id_rel?: Prisma.QuestionVersionsCreateNestedManyWithoutQuestion_id_relationInput;
    question_import_sources_question_id_rel?: Prisma.QuestionImportSourcesCreateNestedManyWithoutQuestion_id_relationInput;
};
export type QuestionsUncheckedCreateWithoutPool_id_relationInput = {
    id?: string;
    knowledge_unit_id?: string | null;
    type: $Enums.QuestionType;
    difficulty_level: number;
    default_score: runtime.Decimal | runtime.DecimalJsLike | number | string;
    current_version?: number;
    status: string;
    created_by: string;
    created_at?: Date | string;
    question_versions_question_id_rel?: Prisma.QuestionVersionsUncheckedCreateNestedManyWithoutQuestion_id_relationInput;
    question_import_sources_question_id_rel?: Prisma.QuestionImportSourcesUncheckedCreateNestedManyWithoutQuestion_id_relationInput;
};
export type QuestionsCreateOrConnectWithoutPool_id_relationInput = {
    where: Prisma.QuestionsWhereUniqueInput;
    create: Prisma.XOR<Prisma.QuestionsCreateWithoutPool_id_relationInput, Prisma.QuestionsUncheckedCreateWithoutPool_id_relationInput>;
};
export type QuestionsCreateManyPool_id_relationInputEnvelope = {
    data: Prisma.QuestionsCreateManyPool_id_relationInput | Prisma.QuestionsCreateManyPool_id_relationInput[];
    skipDuplicates?: boolean;
};
export type QuestionsUpsertWithWhereUniqueWithoutPool_id_relationInput = {
    where: Prisma.QuestionsWhereUniqueInput;
    update: Prisma.XOR<Prisma.QuestionsUpdateWithoutPool_id_relationInput, Prisma.QuestionsUncheckedUpdateWithoutPool_id_relationInput>;
    create: Prisma.XOR<Prisma.QuestionsCreateWithoutPool_id_relationInput, Prisma.QuestionsUncheckedCreateWithoutPool_id_relationInput>;
};
export type QuestionsUpdateWithWhereUniqueWithoutPool_id_relationInput = {
    where: Prisma.QuestionsWhereUniqueInput;
    data: Prisma.XOR<Prisma.QuestionsUpdateWithoutPool_id_relationInput, Prisma.QuestionsUncheckedUpdateWithoutPool_id_relationInput>;
};
export type QuestionsUpdateManyWithWhereWithoutPool_id_relationInput = {
    where: Prisma.QuestionsScalarWhereInput;
    data: Prisma.XOR<Prisma.QuestionsUpdateManyMutationInput, Prisma.QuestionsUncheckedUpdateManyWithoutPool_id_relationInput>;
};
export type QuestionsCreateWithoutQuestion_versions_question_id_relInput = {
    id?: string;
    type: $Enums.QuestionType;
    difficulty_level: number;
    default_score: runtime.Decimal | runtime.DecimalJsLike | number | string;
    current_version?: number;
    status: string;
    created_at?: Date | string;
    pool_id_relation: Prisma.QuestionPoolsCreateNestedOneWithoutQuestions_pool_id_relInput;
    knowledge_unit_id_relation?: Prisma.KnowledgeUnitsCreateNestedOneWithoutQuestions_knowledge_unit_id_relInput;
    created_by_relation: Prisma.UsersCreateNestedOneWithoutQuestions_created_by_relInput;
    question_import_sources_question_id_rel?: Prisma.QuestionImportSourcesCreateNestedManyWithoutQuestion_id_relationInput;
};
export type QuestionsUncheckedCreateWithoutQuestion_versions_question_id_relInput = {
    id?: string;
    pool_id: string;
    knowledge_unit_id?: string | null;
    type: $Enums.QuestionType;
    difficulty_level: number;
    default_score: runtime.Decimal | runtime.DecimalJsLike | number | string;
    current_version?: number;
    status: string;
    created_by: string;
    created_at?: Date | string;
    question_import_sources_question_id_rel?: Prisma.QuestionImportSourcesUncheckedCreateNestedManyWithoutQuestion_id_relationInput;
};
export type QuestionsCreateOrConnectWithoutQuestion_versions_question_id_relInput = {
    where: Prisma.QuestionsWhereUniqueInput;
    create: Prisma.XOR<Prisma.QuestionsCreateWithoutQuestion_versions_question_id_relInput, Prisma.QuestionsUncheckedCreateWithoutQuestion_versions_question_id_relInput>;
};
export type QuestionsUpsertWithoutQuestion_versions_question_id_relInput = {
    update: Prisma.XOR<Prisma.QuestionsUpdateWithoutQuestion_versions_question_id_relInput, Prisma.QuestionsUncheckedUpdateWithoutQuestion_versions_question_id_relInput>;
    create: Prisma.XOR<Prisma.QuestionsCreateWithoutQuestion_versions_question_id_relInput, Prisma.QuestionsUncheckedCreateWithoutQuestion_versions_question_id_relInput>;
    where?: Prisma.QuestionsWhereInput;
};
export type QuestionsUpdateToOneWithWhereWithoutQuestion_versions_question_id_relInput = {
    where?: Prisma.QuestionsWhereInput;
    data: Prisma.XOR<Prisma.QuestionsUpdateWithoutQuestion_versions_question_id_relInput, Prisma.QuestionsUncheckedUpdateWithoutQuestion_versions_question_id_relInput>;
};
export type QuestionsUpdateWithoutQuestion_versions_question_id_relInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumQuestionTypeFieldUpdateOperationsInput | $Enums.QuestionType;
    difficulty_level?: Prisma.IntFieldUpdateOperationsInput | number;
    default_score?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    current_version?: Prisma.IntFieldUpdateOperationsInput | number;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    pool_id_relation?: Prisma.QuestionPoolsUpdateOneRequiredWithoutQuestions_pool_id_relNestedInput;
    knowledge_unit_id_relation?: Prisma.KnowledgeUnitsUpdateOneWithoutQuestions_knowledge_unit_id_relNestedInput;
    created_by_relation?: Prisma.UsersUpdateOneRequiredWithoutQuestions_created_by_relNestedInput;
    question_import_sources_question_id_rel?: Prisma.QuestionImportSourcesUpdateManyWithoutQuestion_id_relationNestedInput;
};
export type QuestionsUncheckedUpdateWithoutQuestion_versions_question_id_relInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    pool_id?: Prisma.StringFieldUpdateOperationsInput | string;
    knowledge_unit_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    type?: Prisma.EnumQuestionTypeFieldUpdateOperationsInput | $Enums.QuestionType;
    difficulty_level?: Prisma.IntFieldUpdateOperationsInput | number;
    default_score?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    current_version?: Prisma.IntFieldUpdateOperationsInput | number;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    created_by?: Prisma.StringFieldUpdateOperationsInput | string;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    question_import_sources_question_id_rel?: Prisma.QuestionImportSourcesUncheckedUpdateManyWithoutQuestion_id_relationNestedInput;
};
export type QuestionsCreateWithoutQuestion_import_sources_question_id_relInput = {
    id?: string;
    type: $Enums.QuestionType;
    difficulty_level: number;
    default_score: runtime.Decimal | runtime.DecimalJsLike | number | string;
    current_version?: number;
    status: string;
    created_at?: Date | string;
    pool_id_relation: Prisma.QuestionPoolsCreateNestedOneWithoutQuestions_pool_id_relInput;
    knowledge_unit_id_relation?: Prisma.KnowledgeUnitsCreateNestedOneWithoutQuestions_knowledge_unit_id_relInput;
    created_by_relation: Prisma.UsersCreateNestedOneWithoutQuestions_created_by_relInput;
    question_versions_question_id_rel?: Prisma.QuestionVersionsCreateNestedManyWithoutQuestion_id_relationInput;
};
export type QuestionsUncheckedCreateWithoutQuestion_import_sources_question_id_relInput = {
    id?: string;
    pool_id: string;
    knowledge_unit_id?: string | null;
    type: $Enums.QuestionType;
    difficulty_level: number;
    default_score: runtime.Decimal | runtime.DecimalJsLike | number | string;
    current_version?: number;
    status: string;
    created_by: string;
    created_at?: Date | string;
    question_versions_question_id_rel?: Prisma.QuestionVersionsUncheckedCreateNestedManyWithoutQuestion_id_relationInput;
};
export type QuestionsCreateOrConnectWithoutQuestion_import_sources_question_id_relInput = {
    where: Prisma.QuestionsWhereUniqueInput;
    create: Prisma.XOR<Prisma.QuestionsCreateWithoutQuestion_import_sources_question_id_relInput, Prisma.QuestionsUncheckedCreateWithoutQuestion_import_sources_question_id_relInput>;
};
export type QuestionsUpsertWithoutQuestion_import_sources_question_id_relInput = {
    update: Prisma.XOR<Prisma.QuestionsUpdateWithoutQuestion_import_sources_question_id_relInput, Prisma.QuestionsUncheckedUpdateWithoutQuestion_import_sources_question_id_relInput>;
    create: Prisma.XOR<Prisma.QuestionsCreateWithoutQuestion_import_sources_question_id_relInput, Prisma.QuestionsUncheckedCreateWithoutQuestion_import_sources_question_id_relInput>;
    where?: Prisma.QuestionsWhereInput;
};
export type QuestionsUpdateToOneWithWhereWithoutQuestion_import_sources_question_id_relInput = {
    where?: Prisma.QuestionsWhereInput;
    data: Prisma.XOR<Prisma.QuestionsUpdateWithoutQuestion_import_sources_question_id_relInput, Prisma.QuestionsUncheckedUpdateWithoutQuestion_import_sources_question_id_relInput>;
};
export type QuestionsUpdateWithoutQuestion_import_sources_question_id_relInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumQuestionTypeFieldUpdateOperationsInput | $Enums.QuestionType;
    difficulty_level?: Prisma.IntFieldUpdateOperationsInput | number;
    default_score?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    current_version?: Prisma.IntFieldUpdateOperationsInput | number;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    pool_id_relation?: Prisma.QuestionPoolsUpdateOneRequiredWithoutQuestions_pool_id_relNestedInput;
    knowledge_unit_id_relation?: Prisma.KnowledgeUnitsUpdateOneWithoutQuestions_knowledge_unit_id_relNestedInput;
    created_by_relation?: Prisma.UsersUpdateOneRequiredWithoutQuestions_created_by_relNestedInput;
    question_versions_question_id_rel?: Prisma.QuestionVersionsUpdateManyWithoutQuestion_id_relationNestedInput;
};
export type QuestionsUncheckedUpdateWithoutQuestion_import_sources_question_id_relInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    pool_id?: Prisma.StringFieldUpdateOperationsInput | string;
    knowledge_unit_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    type?: Prisma.EnumQuestionTypeFieldUpdateOperationsInput | $Enums.QuestionType;
    difficulty_level?: Prisma.IntFieldUpdateOperationsInput | number;
    default_score?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    current_version?: Prisma.IntFieldUpdateOperationsInput | number;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    created_by?: Prisma.StringFieldUpdateOperationsInput | string;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    question_versions_question_id_rel?: Prisma.QuestionVersionsUncheckedUpdateManyWithoutQuestion_id_relationNestedInput;
};
export type QuestionsCreateManyCreated_by_relationInput = {
    id?: string;
    pool_id: string;
    knowledge_unit_id?: string | null;
    type: $Enums.QuestionType;
    difficulty_level: number;
    default_score: runtime.Decimal | runtime.DecimalJsLike | number | string;
    current_version?: number;
    status: string;
    created_at?: Date | string;
};
export type QuestionsUpdateWithoutCreated_by_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumQuestionTypeFieldUpdateOperationsInput | $Enums.QuestionType;
    difficulty_level?: Prisma.IntFieldUpdateOperationsInput | number;
    default_score?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    current_version?: Prisma.IntFieldUpdateOperationsInput | number;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    pool_id_relation?: Prisma.QuestionPoolsUpdateOneRequiredWithoutQuestions_pool_id_relNestedInput;
    knowledge_unit_id_relation?: Prisma.KnowledgeUnitsUpdateOneWithoutQuestions_knowledge_unit_id_relNestedInput;
    question_versions_question_id_rel?: Prisma.QuestionVersionsUpdateManyWithoutQuestion_id_relationNestedInput;
    question_import_sources_question_id_rel?: Prisma.QuestionImportSourcesUpdateManyWithoutQuestion_id_relationNestedInput;
};
export type QuestionsUncheckedUpdateWithoutCreated_by_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    pool_id?: Prisma.StringFieldUpdateOperationsInput | string;
    knowledge_unit_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    type?: Prisma.EnumQuestionTypeFieldUpdateOperationsInput | $Enums.QuestionType;
    difficulty_level?: Prisma.IntFieldUpdateOperationsInput | number;
    default_score?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    current_version?: Prisma.IntFieldUpdateOperationsInput | number;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    question_versions_question_id_rel?: Prisma.QuestionVersionsUncheckedUpdateManyWithoutQuestion_id_relationNestedInput;
    question_import_sources_question_id_rel?: Prisma.QuestionImportSourcesUncheckedUpdateManyWithoutQuestion_id_relationNestedInput;
};
export type QuestionsUncheckedUpdateManyWithoutCreated_by_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    pool_id?: Prisma.StringFieldUpdateOperationsInput | string;
    knowledge_unit_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    type?: Prisma.EnumQuestionTypeFieldUpdateOperationsInput | $Enums.QuestionType;
    difficulty_level?: Prisma.IntFieldUpdateOperationsInput | number;
    default_score?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    current_version?: Prisma.IntFieldUpdateOperationsInput | number;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type QuestionsCreateManyKnowledge_unit_id_relationInput = {
    id?: string;
    pool_id: string;
    type: $Enums.QuestionType;
    difficulty_level: number;
    default_score: runtime.Decimal | runtime.DecimalJsLike | number | string;
    current_version?: number;
    status: string;
    created_by: string;
    created_at?: Date | string;
};
export type QuestionsUpdateWithoutKnowledge_unit_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumQuestionTypeFieldUpdateOperationsInput | $Enums.QuestionType;
    difficulty_level?: Prisma.IntFieldUpdateOperationsInput | number;
    default_score?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    current_version?: Prisma.IntFieldUpdateOperationsInput | number;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    pool_id_relation?: Prisma.QuestionPoolsUpdateOneRequiredWithoutQuestions_pool_id_relNestedInput;
    created_by_relation?: Prisma.UsersUpdateOneRequiredWithoutQuestions_created_by_relNestedInput;
    question_versions_question_id_rel?: Prisma.QuestionVersionsUpdateManyWithoutQuestion_id_relationNestedInput;
    question_import_sources_question_id_rel?: Prisma.QuestionImportSourcesUpdateManyWithoutQuestion_id_relationNestedInput;
};
export type QuestionsUncheckedUpdateWithoutKnowledge_unit_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    pool_id?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumQuestionTypeFieldUpdateOperationsInput | $Enums.QuestionType;
    difficulty_level?: Prisma.IntFieldUpdateOperationsInput | number;
    default_score?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    current_version?: Prisma.IntFieldUpdateOperationsInput | number;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    created_by?: Prisma.StringFieldUpdateOperationsInput | string;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    question_versions_question_id_rel?: Prisma.QuestionVersionsUncheckedUpdateManyWithoutQuestion_id_relationNestedInput;
    question_import_sources_question_id_rel?: Prisma.QuestionImportSourcesUncheckedUpdateManyWithoutQuestion_id_relationNestedInput;
};
export type QuestionsUncheckedUpdateManyWithoutKnowledge_unit_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    pool_id?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumQuestionTypeFieldUpdateOperationsInput | $Enums.QuestionType;
    difficulty_level?: Prisma.IntFieldUpdateOperationsInput | number;
    default_score?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    current_version?: Prisma.IntFieldUpdateOperationsInput | number;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    created_by?: Prisma.StringFieldUpdateOperationsInput | string;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type QuestionsCreateManyPool_id_relationInput = {
    id?: string;
    knowledge_unit_id?: string | null;
    type: $Enums.QuestionType;
    difficulty_level: number;
    default_score: runtime.Decimal | runtime.DecimalJsLike | number | string;
    current_version?: number;
    status: string;
    created_by: string;
    created_at?: Date | string;
};
export type QuestionsUpdateWithoutPool_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumQuestionTypeFieldUpdateOperationsInput | $Enums.QuestionType;
    difficulty_level?: Prisma.IntFieldUpdateOperationsInput | number;
    default_score?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    current_version?: Prisma.IntFieldUpdateOperationsInput | number;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    knowledge_unit_id_relation?: Prisma.KnowledgeUnitsUpdateOneWithoutQuestions_knowledge_unit_id_relNestedInput;
    created_by_relation?: Prisma.UsersUpdateOneRequiredWithoutQuestions_created_by_relNestedInput;
    question_versions_question_id_rel?: Prisma.QuestionVersionsUpdateManyWithoutQuestion_id_relationNestedInput;
    question_import_sources_question_id_rel?: Prisma.QuestionImportSourcesUpdateManyWithoutQuestion_id_relationNestedInput;
};
export type QuestionsUncheckedUpdateWithoutPool_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    knowledge_unit_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    type?: Prisma.EnumQuestionTypeFieldUpdateOperationsInput | $Enums.QuestionType;
    difficulty_level?: Prisma.IntFieldUpdateOperationsInput | number;
    default_score?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    current_version?: Prisma.IntFieldUpdateOperationsInput | number;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    created_by?: Prisma.StringFieldUpdateOperationsInput | string;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    question_versions_question_id_rel?: Prisma.QuestionVersionsUncheckedUpdateManyWithoutQuestion_id_relationNestedInput;
    question_import_sources_question_id_rel?: Prisma.QuestionImportSourcesUncheckedUpdateManyWithoutQuestion_id_relationNestedInput;
};
export type QuestionsUncheckedUpdateManyWithoutPool_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    knowledge_unit_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    type?: Prisma.EnumQuestionTypeFieldUpdateOperationsInput | $Enums.QuestionType;
    difficulty_level?: Prisma.IntFieldUpdateOperationsInput | number;
    default_score?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    current_version?: Prisma.IntFieldUpdateOperationsInput | number;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    created_by?: Prisma.StringFieldUpdateOperationsInput | string;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type QuestionsCountOutputType = {
    question_versions_question_id_rel: number;
    question_import_sources_question_id_rel: number;
};
export type QuestionsCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    question_versions_question_id_rel?: boolean | QuestionsCountOutputTypeCountQuestion_versions_question_id_relArgs;
    question_import_sources_question_id_rel?: boolean | QuestionsCountOutputTypeCountQuestion_import_sources_question_id_relArgs;
};
export type QuestionsCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.QuestionsCountOutputTypeSelect<ExtArgs> | null;
};
export type QuestionsCountOutputTypeCountQuestion_versions_question_id_relArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.QuestionVersionsWhereInput;
};
export type QuestionsCountOutputTypeCountQuestion_import_sources_question_id_relArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.QuestionImportSourcesWhereInput;
};
export type QuestionsSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    pool_id?: boolean;
    knowledge_unit_id?: boolean;
    type?: boolean;
    difficulty_level?: boolean;
    default_score?: boolean;
    current_version?: boolean;
    status?: boolean;
    created_by?: boolean;
    created_at?: boolean;
    pool_id_relation?: boolean | Prisma.QuestionPoolsDefaultArgs<ExtArgs>;
    knowledge_unit_id_relation?: boolean | Prisma.Questions$knowledge_unit_id_relationArgs<ExtArgs>;
    created_by_relation?: boolean | Prisma.UsersDefaultArgs<ExtArgs>;
    question_versions_question_id_rel?: boolean | Prisma.Questions$question_versions_question_id_relArgs<ExtArgs>;
    question_import_sources_question_id_rel?: boolean | Prisma.Questions$question_import_sources_question_id_relArgs<ExtArgs>;
    _count?: boolean | Prisma.QuestionsCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["questions"]>;
export type QuestionsSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    pool_id?: boolean;
    knowledge_unit_id?: boolean;
    type?: boolean;
    difficulty_level?: boolean;
    default_score?: boolean;
    current_version?: boolean;
    status?: boolean;
    created_by?: boolean;
    created_at?: boolean;
    pool_id_relation?: boolean | Prisma.QuestionPoolsDefaultArgs<ExtArgs>;
    knowledge_unit_id_relation?: boolean | Prisma.Questions$knowledge_unit_id_relationArgs<ExtArgs>;
    created_by_relation?: boolean | Prisma.UsersDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["questions"]>;
export type QuestionsSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    pool_id?: boolean;
    knowledge_unit_id?: boolean;
    type?: boolean;
    difficulty_level?: boolean;
    default_score?: boolean;
    current_version?: boolean;
    status?: boolean;
    created_by?: boolean;
    created_at?: boolean;
    pool_id_relation?: boolean | Prisma.QuestionPoolsDefaultArgs<ExtArgs>;
    knowledge_unit_id_relation?: boolean | Prisma.Questions$knowledge_unit_id_relationArgs<ExtArgs>;
    created_by_relation?: boolean | Prisma.UsersDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["questions"]>;
export type QuestionsSelectScalar = {
    id?: boolean;
    pool_id?: boolean;
    knowledge_unit_id?: boolean;
    type?: boolean;
    difficulty_level?: boolean;
    default_score?: boolean;
    current_version?: boolean;
    status?: boolean;
    created_by?: boolean;
    created_at?: boolean;
};
export type QuestionsOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "pool_id" | "knowledge_unit_id" | "type" | "difficulty_level" | "default_score" | "current_version" | "status" | "created_by" | "created_at", ExtArgs["result"]["questions"]>;
export type QuestionsInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    pool_id_relation?: boolean | Prisma.QuestionPoolsDefaultArgs<ExtArgs>;
    knowledge_unit_id_relation?: boolean | Prisma.Questions$knowledge_unit_id_relationArgs<ExtArgs>;
    created_by_relation?: boolean | Prisma.UsersDefaultArgs<ExtArgs>;
    question_versions_question_id_rel?: boolean | Prisma.Questions$question_versions_question_id_relArgs<ExtArgs>;
    question_import_sources_question_id_rel?: boolean | Prisma.Questions$question_import_sources_question_id_relArgs<ExtArgs>;
    _count?: boolean | Prisma.QuestionsCountOutputTypeDefaultArgs<ExtArgs>;
};
export type QuestionsIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    pool_id_relation?: boolean | Prisma.QuestionPoolsDefaultArgs<ExtArgs>;
    knowledge_unit_id_relation?: boolean | Prisma.Questions$knowledge_unit_id_relationArgs<ExtArgs>;
    created_by_relation?: boolean | Prisma.UsersDefaultArgs<ExtArgs>;
};
export type QuestionsIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    pool_id_relation?: boolean | Prisma.QuestionPoolsDefaultArgs<ExtArgs>;
    knowledge_unit_id_relation?: boolean | Prisma.Questions$knowledge_unit_id_relationArgs<ExtArgs>;
    created_by_relation?: boolean | Prisma.UsersDefaultArgs<ExtArgs>;
};
export type $QuestionsPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Questions";
    objects: {
        pool_id_relation: Prisma.$QuestionPoolsPayload<ExtArgs>;
        knowledge_unit_id_relation: Prisma.$KnowledgeUnitsPayload<ExtArgs> | null;
        created_by_relation: Prisma.$UsersPayload<ExtArgs>;
        question_versions_question_id_rel: Prisma.$QuestionVersionsPayload<ExtArgs>[];
        question_import_sources_question_id_rel: Prisma.$QuestionImportSourcesPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        pool_id: string;
        knowledge_unit_id: string | null;
        type: $Enums.QuestionType;
        difficulty_level: number;
        default_score: runtime.Decimal;
        current_version: number;
        status: string;
        created_by: string;
        created_at: Date;
    }, ExtArgs["result"]["questions"]>;
    composites: {};
};
export type QuestionsGetPayload<S extends boolean | null | undefined | QuestionsDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$QuestionsPayload, S>;
export type QuestionsCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<QuestionsFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: QuestionsCountAggregateInputType | true;
};
export interface QuestionsDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Questions'];
        meta: {
            name: 'Questions';
        };
    };
    findUnique<T extends QuestionsFindUniqueArgs>(args: Prisma.SelectSubset<T, QuestionsFindUniqueArgs<ExtArgs>>): Prisma.Prisma__QuestionsClient<runtime.Types.Result.GetResult<Prisma.$QuestionsPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends QuestionsFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, QuestionsFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__QuestionsClient<runtime.Types.Result.GetResult<Prisma.$QuestionsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends QuestionsFindFirstArgs>(args?: Prisma.SelectSubset<T, QuestionsFindFirstArgs<ExtArgs>>): Prisma.Prisma__QuestionsClient<runtime.Types.Result.GetResult<Prisma.$QuestionsPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends QuestionsFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, QuestionsFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__QuestionsClient<runtime.Types.Result.GetResult<Prisma.$QuestionsPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends QuestionsFindManyArgs>(args?: Prisma.SelectSubset<T, QuestionsFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$QuestionsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends QuestionsCreateArgs>(args: Prisma.SelectSubset<T, QuestionsCreateArgs<ExtArgs>>): Prisma.Prisma__QuestionsClient<runtime.Types.Result.GetResult<Prisma.$QuestionsPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends QuestionsCreateManyArgs>(args?: Prisma.SelectSubset<T, QuestionsCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends QuestionsCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, QuestionsCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$QuestionsPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends QuestionsDeleteArgs>(args: Prisma.SelectSubset<T, QuestionsDeleteArgs<ExtArgs>>): Prisma.Prisma__QuestionsClient<runtime.Types.Result.GetResult<Prisma.$QuestionsPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends QuestionsUpdateArgs>(args: Prisma.SelectSubset<T, QuestionsUpdateArgs<ExtArgs>>): Prisma.Prisma__QuestionsClient<runtime.Types.Result.GetResult<Prisma.$QuestionsPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends QuestionsDeleteManyArgs>(args?: Prisma.SelectSubset<T, QuestionsDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends QuestionsUpdateManyArgs>(args: Prisma.SelectSubset<T, QuestionsUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends QuestionsUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, QuestionsUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$QuestionsPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends QuestionsUpsertArgs>(args: Prisma.SelectSubset<T, QuestionsUpsertArgs<ExtArgs>>): Prisma.Prisma__QuestionsClient<runtime.Types.Result.GetResult<Prisma.$QuestionsPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends QuestionsCountArgs>(args?: Prisma.Subset<T, QuestionsCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], QuestionsCountAggregateOutputType> : number>;
    aggregate<T extends QuestionsAggregateArgs>(args: Prisma.Subset<T, QuestionsAggregateArgs>): Prisma.PrismaPromise<GetQuestionsAggregateType<T>>;
    groupBy<T extends QuestionsGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: QuestionsGroupByArgs['orderBy'];
    } : {
        orderBy?: QuestionsGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, QuestionsGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetQuestionsGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: QuestionsFieldRefs;
}
export interface Prisma__QuestionsClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    pool_id_relation<T extends Prisma.QuestionPoolsDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.QuestionPoolsDefaultArgs<ExtArgs>>): Prisma.Prisma__QuestionPoolsClient<runtime.Types.Result.GetResult<Prisma.$QuestionPoolsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    knowledge_unit_id_relation<T extends Prisma.Questions$knowledge_unit_id_relationArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Questions$knowledge_unit_id_relationArgs<ExtArgs>>): Prisma.Prisma__KnowledgeUnitsClient<runtime.Types.Result.GetResult<Prisma.$KnowledgeUnitsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    created_by_relation<T extends Prisma.UsersDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.UsersDefaultArgs<ExtArgs>>): Prisma.Prisma__UsersClient<runtime.Types.Result.GetResult<Prisma.$UsersPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    question_versions_question_id_rel<T extends Prisma.Questions$question_versions_question_id_relArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Questions$question_versions_question_id_relArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$QuestionVersionsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    question_import_sources_question_id_rel<T extends Prisma.Questions$question_import_sources_question_id_relArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Questions$question_import_sources_question_id_relArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$QuestionImportSourcesPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface QuestionsFieldRefs {
    readonly id: Prisma.FieldRef<"Questions", 'String'>;
    readonly pool_id: Prisma.FieldRef<"Questions", 'String'>;
    readonly knowledge_unit_id: Prisma.FieldRef<"Questions", 'String'>;
    readonly type: Prisma.FieldRef<"Questions", 'QuestionType'>;
    readonly difficulty_level: Prisma.FieldRef<"Questions", 'Int'>;
    readonly default_score: Prisma.FieldRef<"Questions", 'Decimal'>;
    readonly current_version: Prisma.FieldRef<"Questions", 'Int'>;
    readonly status: Prisma.FieldRef<"Questions", 'String'>;
    readonly created_by: Prisma.FieldRef<"Questions", 'String'>;
    readonly created_at: Prisma.FieldRef<"Questions", 'DateTime'>;
}
export type QuestionsFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.QuestionsSelect<ExtArgs> | null;
    omit?: Prisma.QuestionsOmit<ExtArgs> | null;
    include?: Prisma.QuestionsInclude<ExtArgs> | null;
    where: Prisma.QuestionsWhereUniqueInput;
};
export type QuestionsFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.QuestionsSelect<ExtArgs> | null;
    omit?: Prisma.QuestionsOmit<ExtArgs> | null;
    include?: Prisma.QuestionsInclude<ExtArgs> | null;
    where: Prisma.QuestionsWhereUniqueInput;
};
export type QuestionsFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.QuestionsSelect<ExtArgs> | null;
    omit?: Prisma.QuestionsOmit<ExtArgs> | null;
    include?: Prisma.QuestionsInclude<ExtArgs> | null;
    where?: Prisma.QuestionsWhereInput;
    orderBy?: Prisma.QuestionsOrderByWithRelationInput | Prisma.QuestionsOrderByWithRelationInput[];
    cursor?: Prisma.QuestionsWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.QuestionsScalarFieldEnum | Prisma.QuestionsScalarFieldEnum[];
};
export type QuestionsFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.QuestionsSelect<ExtArgs> | null;
    omit?: Prisma.QuestionsOmit<ExtArgs> | null;
    include?: Prisma.QuestionsInclude<ExtArgs> | null;
    where?: Prisma.QuestionsWhereInput;
    orderBy?: Prisma.QuestionsOrderByWithRelationInput | Prisma.QuestionsOrderByWithRelationInput[];
    cursor?: Prisma.QuestionsWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.QuestionsScalarFieldEnum | Prisma.QuestionsScalarFieldEnum[];
};
export type QuestionsFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.QuestionsSelect<ExtArgs> | null;
    omit?: Prisma.QuestionsOmit<ExtArgs> | null;
    include?: Prisma.QuestionsInclude<ExtArgs> | null;
    where?: Prisma.QuestionsWhereInput;
    orderBy?: Prisma.QuestionsOrderByWithRelationInput | Prisma.QuestionsOrderByWithRelationInput[];
    cursor?: Prisma.QuestionsWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.QuestionsScalarFieldEnum | Prisma.QuestionsScalarFieldEnum[];
};
export type QuestionsCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.QuestionsSelect<ExtArgs> | null;
    omit?: Prisma.QuestionsOmit<ExtArgs> | null;
    include?: Prisma.QuestionsInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.QuestionsCreateInput, Prisma.QuestionsUncheckedCreateInput>;
};
export type QuestionsCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.QuestionsCreateManyInput | Prisma.QuestionsCreateManyInput[];
    skipDuplicates?: boolean;
};
export type QuestionsCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.QuestionsSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.QuestionsOmit<ExtArgs> | null;
    data: Prisma.QuestionsCreateManyInput | Prisma.QuestionsCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.QuestionsIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type QuestionsUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.QuestionsSelect<ExtArgs> | null;
    omit?: Prisma.QuestionsOmit<ExtArgs> | null;
    include?: Prisma.QuestionsInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.QuestionsUpdateInput, Prisma.QuestionsUncheckedUpdateInput>;
    where: Prisma.QuestionsWhereUniqueInput;
};
export type QuestionsUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.QuestionsUpdateManyMutationInput, Prisma.QuestionsUncheckedUpdateManyInput>;
    where?: Prisma.QuestionsWhereInput;
    limit?: number;
};
export type QuestionsUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.QuestionsSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.QuestionsOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.QuestionsUpdateManyMutationInput, Prisma.QuestionsUncheckedUpdateManyInput>;
    where?: Prisma.QuestionsWhereInput;
    limit?: number;
    include?: Prisma.QuestionsIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type QuestionsUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.QuestionsSelect<ExtArgs> | null;
    omit?: Prisma.QuestionsOmit<ExtArgs> | null;
    include?: Prisma.QuestionsInclude<ExtArgs> | null;
    where: Prisma.QuestionsWhereUniqueInput;
    create: Prisma.XOR<Prisma.QuestionsCreateInput, Prisma.QuestionsUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.QuestionsUpdateInput, Prisma.QuestionsUncheckedUpdateInput>;
};
export type QuestionsDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.QuestionsSelect<ExtArgs> | null;
    omit?: Prisma.QuestionsOmit<ExtArgs> | null;
    include?: Prisma.QuestionsInclude<ExtArgs> | null;
    where: Prisma.QuestionsWhereUniqueInput;
};
export type QuestionsDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.QuestionsWhereInput;
    limit?: number;
};
export type Questions$knowledge_unit_id_relationArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.KnowledgeUnitsSelect<ExtArgs> | null;
    omit?: Prisma.KnowledgeUnitsOmit<ExtArgs> | null;
    include?: Prisma.KnowledgeUnitsInclude<ExtArgs> | null;
    where?: Prisma.KnowledgeUnitsWhereInput;
};
export type Questions$question_versions_question_id_relArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.QuestionVersionsSelect<ExtArgs> | null;
    omit?: Prisma.QuestionVersionsOmit<ExtArgs> | null;
    include?: Prisma.QuestionVersionsInclude<ExtArgs> | null;
    where?: Prisma.QuestionVersionsWhereInput;
    orderBy?: Prisma.QuestionVersionsOrderByWithRelationInput | Prisma.QuestionVersionsOrderByWithRelationInput[];
    cursor?: Prisma.QuestionVersionsWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.QuestionVersionsScalarFieldEnum | Prisma.QuestionVersionsScalarFieldEnum[];
};
export type Questions$question_import_sources_question_id_relArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type QuestionsDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.QuestionsSelect<ExtArgs> | null;
    omit?: Prisma.QuestionsOmit<ExtArgs> | null;
    include?: Prisma.QuestionsInclude<ExtArgs> | null;
};
