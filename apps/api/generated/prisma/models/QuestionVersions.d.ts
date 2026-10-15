import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type QuestionVersionsModel = runtime.Types.Result.DefaultSelection<Prisma.$QuestionVersionsPayload>;
export type AggregateQuestionVersions = {
    _count: QuestionVersionsCountAggregateOutputType | null;
    _avg: QuestionVersionsAvgAggregateOutputType | null;
    _sum: QuestionVersionsSumAggregateOutputType | null;
    _min: QuestionVersionsMinAggregateOutputType | null;
    _max: QuestionVersionsMaxAggregateOutputType | null;
};
export type QuestionVersionsAvgAggregateOutputType = {
    version: number | null;
};
export type QuestionVersionsSumAggregateOutputType = {
    version: number | null;
};
export type QuestionVersionsMinAggregateOutputType = {
    id: string | null;
    question_id: string | null;
    version: number | null;
    content: string | null;
    created_at: Date | null;
};
export type QuestionVersionsMaxAggregateOutputType = {
    id: string | null;
    question_id: string | null;
    version: number | null;
    content: string | null;
    created_at: Date | null;
};
export type QuestionVersionsCountAggregateOutputType = {
    id: number;
    question_id: number;
    version: number;
    content: number;
    options_snapshot: number;
    rubric_snapshot: number;
    created_at: number;
    _all: number;
};
export type QuestionVersionsAvgAggregateInputType = {
    version?: true;
};
export type QuestionVersionsSumAggregateInputType = {
    version?: true;
};
export type QuestionVersionsMinAggregateInputType = {
    id?: true;
    question_id?: true;
    version?: true;
    content?: true;
    created_at?: true;
};
export type QuestionVersionsMaxAggregateInputType = {
    id?: true;
    question_id?: true;
    version?: true;
    content?: true;
    created_at?: true;
};
export type QuestionVersionsCountAggregateInputType = {
    id?: true;
    question_id?: true;
    version?: true;
    content?: true;
    options_snapshot?: true;
    rubric_snapshot?: true;
    created_at?: true;
    _all?: true;
};
export type QuestionVersionsAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.QuestionVersionsWhereInput;
    orderBy?: Prisma.QuestionVersionsOrderByWithRelationInput | Prisma.QuestionVersionsOrderByWithRelationInput[];
    cursor?: Prisma.QuestionVersionsWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | QuestionVersionsCountAggregateInputType;
    _avg?: QuestionVersionsAvgAggregateInputType;
    _sum?: QuestionVersionsSumAggregateInputType;
    _min?: QuestionVersionsMinAggregateInputType;
    _max?: QuestionVersionsMaxAggregateInputType;
};
export type GetQuestionVersionsAggregateType<T extends QuestionVersionsAggregateArgs> = {
    [P in keyof T & keyof AggregateQuestionVersions]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateQuestionVersions[P]> : Prisma.GetScalarType<T[P], AggregateQuestionVersions[P]>;
};
export type QuestionVersionsGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.QuestionVersionsWhereInput;
    orderBy?: Prisma.QuestionVersionsOrderByWithAggregationInput | Prisma.QuestionVersionsOrderByWithAggregationInput[];
    by: Prisma.QuestionVersionsScalarFieldEnum[] | Prisma.QuestionVersionsScalarFieldEnum;
    having?: Prisma.QuestionVersionsScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: QuestionVersionsCountAggregateInputType | true;
    _avg?: QuestionVersionsAvgAggregateInputType;
    _sum?: QuestionVersionsSumAggregateInputType;
    _min?: QuestionVersionsMinAggregateInputType;
    _max?: QuestionVersionsMaxAggregateInputType;
};
export type QuestionVersionsGroupByOutputType = {
    id: string;
    question_id: string;
    version: number;
    content: string;
    options_snapshot: runtime.JsonValue | null;
    rubric_snapshot: runtime.JsonValue | null;
    created_at: Date;
    _count: QuestionVersionsCountAggregateOutputType | null;
    _avg: QuestionVersionsAvgAggregateOutputType | null;
    _sum: QuestionVersionsSumAggregateOutputType | null;
    _min: QuestionVersionsMinAggregateOutputType | null;
    _max: QuestionVersionsMaxAggregateOutputType | null;
};
export type GetQuestionVersionsGroupByPayload<T extends QuestionVersionsGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<QuestionVersionsGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof QuestionVersionsGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], QuestionVersionsGroupByOutputType[P]> : Prisma.GetScalarType<T[P], QuestionVersionsGroupByOutputType[P]>;
}>>;
export type QuestionVersionsWhereInput = {
    AND?: Prisma.QuestionVersionsWhereInput | Prisma.QuestionVersionsWhereInput[];
    OR?: Prisma.QuestionVersionsWhereInput[];
    NOT?: Prisma.QuestionVersionsWhereInput | Prisma.QuestionVersionsWhereInput[];
    id?: Prisma.UuidFilter<"QuestionVersions"> | string;
    question_id?: Prisma.UuidFilter<"QuestionVersions"> | string;
    version?: Prisma.IntFilter<"QuestionVersions"> | number;
    content?: Prisma.StringFilter<"QuestionVersions"> | string;
    options_snapshot?: Prisma.JsonNullableFilter<"QuestionVersions">;
    rubric_snapshot?: Prisma.JsonNullableFilter<"QuestionVersions">;
    created_at?: Prisma.DateTimeFilter<"QuestionVersions"> | Date | string;
    question_id_relation?: Prisma.XOR<Prisma.QuestionsScalarRelationFilter, Prisma.QuestionsWhereInput>;
    paper_questions_question_version_id_rel?: Prisma.PaperQuestionsListRelationFilter;
};
export type QuestionVersionsOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    question_id?: Prisma.SortOrder;
    version?: Prisma.SortOrder;
    content?: Prisma.SortOrder;
    options_snapshot?: Prisma.SortOrderInput | Prisma.SortOrder;
    rubric_snapshot?: Prisma.SortOrderInput | Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
    question_id_relation?: Prisma.QuestionsOrderByWithRelationInput;
    paper_questions_question_version_id_rel?: Prisma.PaperQuestionsOrderByRelationAggregateInput;
};
export type QuestionVersionsWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    question_id_version?: Prisma.QuestionVersionsQuestion_idVersionCompoundUniqueInput;
    AND?: Prisma.QuestionVersionsWhereInput | Prisma.QuestionVersionsWhereInput[];
    OR?: Prisma.QuestionVersionsWhereInput[];
    NOT?: Prisma.QuestionVersionsWhereInput | Prisma.QuestionVersionsWhereInput[];
    question_id?: Prisma.UuidFilter<"QuestionVersions"> | string;
    version?: Prisma.IntFilter<"QuestionVersions"> | number;
    content?: Prisma.StringFilter<"QuestionVersions"> | string;
    options_snapshot?: Prisma.JsonNullableFilter<"QuestionVersions">;
    rubric_snapshot?: Prisma.JsonNullableFilter<"QuestionVersions">;
    created_at?: Prisma.DateTimeFilter<"QuestionVersions"> | Date | string;
    question_id_relation?: Prisma.XOR<Prisma.QuestionsScalarRelationFilter, Prisma.QuestionsWhereInput>;
    paper_questions_question_version_id_rel?: Prisma.PaperQuestionsListRelationFilter;
}, "id" | "question_id_version">;
export type QuestionVersionsOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    question_id?: Prisma.SortOrder;
    version?: Prisma.SortOrder;
    content?: Prisma.SortOrder;
    options_snapshot?: Prisma.SortOrderInput | Prisma.SortOrder;
    rubric_snapshot?: Prisma.SortOrderInput | Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
    _count?: Prisma.QuestionVersionsCountOrderByAggregateInput;
    _avg?: Prisma.QuestionVersionsAvgOrderByAggregateInput;
    _max?: Prisma.QuestionVersionsMaxOrderByAggregateInput;
    _min?: Prisma.QuestionVersionsMinOrderByAggregateInput;
    _sum?: Prisma.QuestionVersionsSumOrderByAggregateInput;
};
export type QuestionVersionsScalarWhereWithAggregatesInput = {
    AND?: Prisma.QuestionVersionsScalarWhereWithAggregatesInput | Prisma.QuestionVersionsScalarWhereWithAggregatesInput[];
    OR?: Prisma.QuestionVersionsScalarWhereWithAggregatesInput[];
    NOT?: Prisma.QuestionVersionsScalarWhereWithAggregatesInput | Prisma.QuestionVersionsScalarWhereWithAggregatesInput[];
    id?: Prisma.UuidWithAggregatesFilter<"QuestionVersions"> | string;
    question_id?: Prisma.UuidWithAggregatesFilter<"QuestionVersions"> | string;
    version?: Prisma.IntWithAggregatesFilter<"QuestionVersions"> | number;
    content?: Prisma.StringWithAggregatesFilter<"QuestionVersions"> | string;
    options_snapshot?: Prisma.JsonNullableWithAggregatesFilter<"QuestionVersions">;
    rubric_snapshot?: Prisma.JsonNullableWithAggregatesFilter<"QuestionVersions">;
    created_at?: Prisma.DateTimeWithAggregatesFilter<"QuestionVersions"> | Date | string;
};
export type QuestionVersionsCreateInput = {
    id?: string;
    version: number;
    content: string;
    options_snapshot?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    rubric_snapshot?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    created_at?: Date | string;
    question_id_relation: Prisma.QuestionsCreateNestedOneWithoutQuestion_versions_question_id_relInput;
    paper_questions_question_version_id_rel?: Prisma.PaperQuestionsCreateNestedManyWithoutQuestion_version_id_relationInput;
};
export type QuestionVersionsUncheckedCreateInput = {
    id?: string;
    question_id: string;
    version: number;
    content: string;
    options_snapshot?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    rubric_snapshot?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    created_at?: Date | string;
    paper_questions_question_version_id_rel?: Prisma.PaperQuestionsUncheckedCreateNestedManyWithoutQuestion_version_id_relationInput;
};
export type QuestionVersionsUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    version?: Prisma.IntFieldUpdateOperationsInput | number;
    content?: Prisma.StringFieldUpdateOperationsInput | string;
    options_snapshot?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    rubric_snapshot?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    question_id_relation?: Prisma.QuestionsUpdateOneRequiredWithoutQuestion_versions_question_id_relNestedInput;
    paper_questions_question_version_id_rel?: Prisma.PaperQuestionsUpdateManyWithoutQuestion_version_id_relationNestedInput;
};
export type QuestionVersionsUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    question_id?: Prisma.StringFieldUpdateOperationsInput | string;
    version?: Prisma.IntFieldUpdateOperationsInput | number;
    content?: Prisma.StringFieldUpdateOperationsInput | string;
    options_snapshot?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    rubric_snapshot?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    paper_questions_question_version_id_rel?: Prisma.PaperQuestionsUncheckedUpdateManyWithoutQuestion_version_id_relationNestedInput;
};
export type QuestionVersionsCreateManyInput = {
    id?: string;
    question_id: string;
    version: number;
    content: string;
    options_snapshot?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    rubric_snapshot?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    created_at?: Date | string;
};
export type QuestionVersionsUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    version?: Prisma.IntFieldUpdateOperationsInput | number;
    content?: Prisma.StringFieldUpdateOperationsInput | string;
    options_snapshot?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    rubric_snapshot?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type QuestionVersionsUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    question_id?: Prisma.StringFieldUpdateOperationsInput | string;
    version?: Prisma.IntFieldUpdateOperationsInput | number;
    content?: Prisma.StringFieldUpdateOperationsInput | string;
    options_snapshot?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    rubric_snapshot?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type QuestionVersionsListRelationFilter = {
    every?: Prisma.QuestionVersionsWhereInput;
    some?: Prisma.QuestionVersionsWhereInput;
    none?: Prisma.QuestionVersionsWhereInput;
};
export type QuestionVersionsOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type QuestionVersionsQuestion_idVersionCompoundUniqueInput = {
    question_id: string;
    version: number;
};
export type QuestionVersionsCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    question_id?: Prisma.SortOrder;
    version?: Prisma.SortOrder;
    content?: Prisma.SortOrder;
    options_snapshot?: Prisma.SortOrder;
    rubric_snapshot?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
};
export type QuestionVersionsAvgOrderByAggregateInput = {
    version?: Prisma.SortOrder;
};
export type QuestionVersionsMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    question_id?: Prisma.SortOrder;
    version?: Prisma.SortOrder;
    content?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
};
export type QuestionVersionsMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    question_id?: Prisma.SortOrder;
    version?: Prisma.SortOrder;
    content?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
};
export type QuestionVersionsSumOrderByAggregateInput = {
    version?: Prisma.SortOrder;
};
export type QuestionVersionsScalarRelationFilter = {
    is?: Prisma.QuestionVersionsWhereInput;
    isNot?: Prisma.QuestionVersionsWhereInput;
};
export type QuestionVersionsCreateNestedManyWithoutQuestion_id_relationInput = {
    create?: Prisma.XOR<Prisma.QuestionVersionsCreateWithoutQuestion_id_relationInput, Prisma.QuestionVersionsUncheckedCreateWithoutQuestion_id_relationInput> | Prisma.QuestionVersionsCreateWithoutQuestion_id_relationInput[] | Prisma.QuestionVersionsUncheckedCreateWithoutQuestion_id_relationInput[];
    connectOrCreate?: Prisma.QuestionVersionsCreateOrConnectWithoutQuestion_id_relationInput | Prisma.QuestionVersionsCreateOrConnectWithoutQuestion_id_relationInput[];
    createMany?: Prisma.QuestionVersionsCreateManyQuestion_id_relationInputEnvelope;
    connect?: Prisma.QuestionVersionsWhereUniqueInput | Prisma.QuestionVersionsWhereUniqueInput[];
};
export type QuestionVersionsUncheckedCreateNestedManyWithoutQuestion_id_relationInput = {
    create?: Prisma.XOR<Prisma.QuestionVersionsCreateWithoutQuestion_id_relationInput, Prisma.QuestionVersionsUncheckedCreateWithoutQuestion_id_relationInput> | Prisma.QuestionVersionsCreateWithoutQuestion_id_relationInput[] | Prisma.QuestionVersionsUncheckedCreateWithoutQuestion_id_relationInput[];
    connectOrCreate?: Prisma.QuestionVersionsCreateOrConnectWithoutQuestion_id_relationInput | Prisma.QuestionVersionsCreateOrConnectWithoutQuestion_id_relationInput[];
    createMany?: Prisma.QuestionVersionsCreateManyQuestion_id_relationInputEnvelope;
    connect?: Prisma.QuestionVersionsWhereUniqueInput | Prisma.QuestionVersionsWhereUniqueInput[];
};
export type QuestionVersionsUpdateManyWithoutQuestion_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.QuestionVersionsCreateWithoutQuestion_id_relationInput, Prisma.QuestionVersionsUncheckedCreateWithoutQuestion_id_relationInput> | Prisma.QuestionVersionsCreateWithoutQuestion_id_relationInput[] | Prisma.QuestionVersionsUncheckedCreateWithoutQuestion_id_relationInput[];
    connectOrCreate?: Prisma.QuestionVersionsCreateOrConnectWithoutQuestion_id_relationInput | Prisma.QuestionVersionsCreateOrConnectWithoutQuestion_id_relationInput[];
    upsert?: Prisma.QuestionVersionsUpsertWithWhereUniqueWithoutQuestion_id_relationInput | Prisma.QuestionVersionsUpsertWithWhereUniqueWithoutQuestion_id_relationInput[];
    createMany?: Prisma.QuestionVersionsCreateManyQuestion_id_relationInputEnvelope;
    set?: Prisma.QuestionVersionsWhereUniqueInput | Prisma.QuestionVersionsWhereUniqueInput[];
    disconnect?: Prisma.QuestionVersionsWhereUniqueInput | Prisma.QuestionVersionsWhereUniqueInput[];
    delete?: Prisma.QuestionVersionsWhereUniqueInput | Prisma.QuestionVersionsWhereUniqueInput[];
    connect?: Prisma.QuestionVersionsWhereUniqueInput | Prisma.QuestionVersionsWhereUniqueInput[];
    update?: Prisma.QuestionVersionsUpdateWithWhereUniqueWithoutQuestion_id_relationInput | Prisma.QuestionVersionsUpdateWithWhereUniqueWithoutQuestion_id_relationInput[];
    updateMany?: Prisma.QuestionVersionsUpdateManyWithWhereWithoutQuestion_id_relationInput | Prisma.QuestionVersionsUpdateManyWithWhereWithoutQuestion_id_relationInput[];
    deleteMany?: Prisma.QuestionVersionsScalarWhereInput | Prisma.QuestionVersionsScalarWhereInput[];
};
export type QuestionVersionsUncheckedUpdateManyWithoutQuestion_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.QuestionVersionsCreateWithoutQuestion_id_relationInput, Prisma.QuestionVersionsUncheckedCreateWithoutQuestion_id_relationInput> | Prisma.QuestionVersionsCreateWithoutQuestion_id_relationInput[] | Prisma.QuestionVersionsUncheckedCreateWithoutQuestion_id_relationInput[];
    connectOrCreate?: Prisma.QuestionVersionsCreateOrConnectWithoutQuestion_id_relationInput | Prisma.QuestionVersionsCreateOrConnectWithoutQuestion_id_relationInput[];
    upsert?: Prisma.QuestionVersionsUpsertWithWhereUniqueWithoutQuestion_id_relationInput | Prisma.QuestionVersionsUpsertWithWhereUniqueWithoutQuestion_id_relationInput[];
    createMany?: Prisma.QuestionVersionsCreateManyQuestion_id_relationInputEnvelope;
    set?: Prisma.QuestionVersionsWhereUniqueInput | Prisma.QuestionVersionsWhereUniqueInput[];
    disconnect?: Prisma.QuestionVersionsWhereUniqueInput | Prisma.QuestionVersionsWhereUniqueInput[];
    delete?: Prisma.QuestionVersionsWhereUniqueInput | Prisma.QuestionVersionsWhereUniqueInput[];
    connect?: Prisma.QuestionVersionsWhereUniqueInput | Prisma.QuestionVersionsWhereUniqueInput[];
    update?: Prisma.QuestionVersionsUpdateWithWhereUniqueWithoutQuestion_id_relationInput | Prisma.QuestionVersionsUpdateWithWhereUniqueWithoutQuestion_id_relationInput[];
    updateMany?: Prisma.QuestionVersionsUpdateManyWithWhereWithoutQuestion_id_relationInput | Prisma.QuestionVersionsUpdateManyWithWhereWithoutQuestion_id_relationInput[];
    deleteMany?: Prisma.QuestionVersionsScalarWhereInput | Prisma.QuestionVersionsScalarWhereInput[];
};
export type QuestionVersionsCreateNestedOneWithoutPaper_questions_question_version_id_relInput = {
    create?: Prisma.XOR<Prisma.QuestionVersionsCreateWithoutPaper_questions_question_version_id_relInput, Prisma.QuestionVersionsUncheckedCreateWithoutPaper_questions_question_version_id_relInput>;
    connectOrCreate?: Prisma.QuestionVersionsCreateOrConnectWithoutPaper_questions_question_version_id_relInput;
    connect?: Prisma.QuestionVersionsWhereUniqueInput;
};
export type QuestionVersionsUpdateOneRequiredWithoutPaper_questions_question_version_id_relNestedInput = {
    create?: Prisma.XOR<Prisma.QuestionVersionsCreateWithoutPaper_questions_question_version_id_relInput, Prisma.QuestionVersionsUncheckedCreateWithoutPaper_questions_question_version_id_relInput>;
    connectOrCreate?: Prisma.QuestionVersionsCreateOrConnectWithoutPaper_questions_question_version_id_relInput;
    upsert?: Prisma.QuestionVersionsUpsertWithoutPaper_questions_question_version_id_relInput;
    connect?: Prisma.QuestionVersionsWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.QuestionVersionsUpdateToOneWithWhereWithoutPaper_questions_question_version_id_relInput, Prisma.QuestionVersionsUpdateWithoutPaper_questions_question_version_id_relInput>, Prisma.QuestionVersionsUncheckedUpdateWithoutPaper_questions_question_version_id_relInput>;
};
export type QuestionVersionsCreateWithoutQuestion_id_relationInput = {
    id?: string;
    version: number;
    content: string;
    options_snapshot?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    rubric_snapshot?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    created_at?: Date | string;
    paper_questions_question_version_id_rel?: Prisma.PaperQuestionsCreateNestedManyWithoutQuestion_version_id_relationInput;
};
export type QuestionVersionsUncheckedCreateWithoutQuestion_id_relationInput = {
    id?: string;
    version: number;
    content: string;
    options_snapshot?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    rubric_snapshot?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    created_at?: Date | string;
    paper_questions_question_version_id_rel?: Prisma.PaperQuestionsUncheckedCreateNestedManyWithoutQuestion_version_id_relationInput;
};
export type QuestionVersionsCreateOrConnectWithoutQuestion_id_relationInput = {
    where: Prisma.QuestionVersionsWhereUniqueInput;
    create: Prisma.XOR<Prisma.QuestionVersionsCreateWithoutQuestion_id_relationInput, Prisma.QuestionVersionsUncheckedCreateWithoutQuestion_id_relationInput>;
};
export type QuestionVersionsCreateManyQuestion_id_relationInputEnvelope = {
    data: Prisma.QuestionVersionsCreateManyQuestion_id_relationInput | Prisma.QuestionVersionsCreateManyQuestion_id_relationInput[];
    skipDuplicates?: boolean;
};
export type QuestionVersionsUpsertWithWhereUniqueWithoutQuestion_id_relationInput = {
    where: Prisma.QuestionVersionsWhereUniqueInput;
    update: Prisma.XOR<Prisma.QuestionVersionsUpdateWithoutQuestion_id_relationInput, Prisma.QuestionVersionsUncheckedUpdateWithoutQuestion_id_relationInput>;
    create: Prisma.XOR<Prisma.QuestionVersionsCreateWithoutQuestion_id_relationInput, Prisma.QuestionVersionsUncheckedCreateWithoutQuestion_id_relationInput>;
};
export type QuestionVersionsUpdateWithWhereUniqueWithoutQuestion_id_relationInput = {
    where: Prisma.QuestionVersionsWhereUniqueInput;
    data: Prisma.XOR<Prisma.QuestionVersionsUpdateWithoutQuestion_id_relationInput, Prisma.QuestionVersionsUncheckedUpdateWithoutQuestion_id_relationInput>;
};
export type QuestionVersionsUpdateManyWithWhereWithoutQuestion_id_relationInput = {
    where: Prisma.QuestionVersionsScalarWhereInput;
    data: Prisma.XOR<Prisma.QuestionVersionsUpdateManyMutationInput, Prisma.QuestionVersionsUncheckedUpdateManyWithoutQuestion_id_relationInput>;
};
export type QuestionVersionsScalarWhereInput = {
    AND?: Prisma.QuestionVersionsScalarWhereInput | Prisma.QuestionVersionsScalarWhereInput[];
    OR?: Prisma.QuestionVersionsScalarWhereInput[];
    NOT?: Prisma.QuestionVersionsScalarWhereInput | Prisma.QuestionVersionsScalarWhereInput[];
    id?: Prisma.UuidFilter<"QuestionVersions"> | string;
    question_id?: Prisma.UuidFilter<"QuestionVersions"> | string;
    version?: Prisma.IntFilter<"QuestionVersions"> | number;
    content?: Prisma.StringFilter<"QuestionVersions"> | string;
    options_snapshot?: Prisma.JsonNullableFilter<"QuestionVersions">;
    rubric_snapshot?: Prisma.JsonNullableFilter<"QuestionVersions">;
    created_at?: Prisma.DateTimeFilter<"QuestionVersions"> | Date | string;
};
export type QuestionVersionsCreateWithoutPaper_questions_question_version_id_relInput = {
    id?: string;
    version: number;
    content: string;
    options_snapshot?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    rubric_snapshot?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    created_at?: Date | string;
    question_id_relation: Prisma.QuestionsCreateNestedOneWithoutQuestion_versions_question_id_relInput;
};
export type QuestionVersionsUncheckedCreateWithoutPaper_questions_question_version_id_relInput = {
    id?: string;
    question_id: string;
    version: number;
    content: string;
    options_snapshot?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    rubric_snapshot?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    created_at?: Date | string;
};
export type QuestionVersionsCreateOrConnectWithoutPaper_questions_question_version_id_relInput = {
    where: Prisma.QuestionVersionsWhereUniqueInput;
    create: Prisma.XOR<Prisma.QuestionVersionsCreateWithoutPaper_questions_question_version_id_relInput, Prisma.QuestionVersionsUncheckedCreateWithoutPaper_questions_question_version_id_relInput>;
};
export type QuestionVersionsUpsertWithoutPaper_questions_question_version_id_relInput = {
    update: Prisma.XOR<Prisma.QuestionVersionsUpdateWithoutPaper_questions_question_version_id_relInput, Prisma.QuestionVersionsUncheckedUpdateWithoutPaper_questions_question_version_id_relInput>;
    create: Prisma.XOR<Prisma.QuestionVersionsCreateWithoutPaper_questions_question_version_id_relInput, Prisma.QuestionVersionsUncheckedCreateWithoutPaper_questions_question_version_id_relInput>;
    where?: Prisma.QuestionVersionsWhereInput;
};
export type QuestionVersionsUpdateToOneWithWhereWithoutPaper_questions_question_version_id_relInput = {
    where?: Prisma.QuestionVersionsWhereInput;
    data: Prisma.XOR<Prisma.QuestionVersionsUpdateWithoutPaper_questions_question_version_id_relInput, Prisma.QuestionVersionsUncheckedUpdateWithoutPaper_questions_question_version_id_relInput>;
};
export type QuestionVersionsUpdateWithoutPaper_questions_question_version_id_relInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    version?: Prisma.IntFieldUpdateOperationsInput | number;
    content?: Prisma.StringFieldUpdateOperationsInput | string;
    options_snapshot?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    rubric_snapshot?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    question_id_relation?: Prisma.QuestionsUpdateOneRequiredWithoutQuestion_versions_question_id_relNestedInput;
};
export type QuestionVersionsUncheckedUpdateWithoutPaper_questions_question_version_id_relInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    question_id?: Prisma.StringFieldUpdateOperationsInput | string;
    version?: Prisma.IntFieldUpdateOperationsInput | number;
    content?: Prisma.StringFieldUpdateOperationsInput | string;
    options_snapshot?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    rubric_snapshot?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type QuestionVersionsCreateManyQuestion_id_relationInput = {
    id?: string;
    version: number;
    content: string;
    options_snapshot?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    rubric_snapshot?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    created_at?: Date | string;
};
export type QuestionVersionsUpdateWithoutQuestion_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    version?: Prisma.IntFieldUpdateOperationsInput | number;
    content?: Prisma.StringFieldUpdateOperationsInput | string;
    options_snapshot?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    rubric_snapshot?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    paper_questions_question_version_id_rel?: Prisma.PaperQuestionsUpdateManyWithoutQuestion_version_id_relationNestedInput;
};
export type QuestionVersionsUncheckedUpdateWithoutQuestion_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    version?: Prisma.IntFieldUpdateOperationsInput | number;
    content?: Prisma.StringFieldUpdateOperationsInput | string;
    options_snapshot?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    rubric_snapshot?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    paper_questions_question_version_id_rel?: Prisma.PaperQuestionsUncheckedUpdateManyWithoutQuestion_version_id_relationNestedInput;
};
export type QuestionVersionsUncheckedUpdateManyWithoutQuestion_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    version?: Prisma.IntFieldUpdateOperationsInput | number;
    content?: Prisma.StringFieldUpdateOperationsInput | string;
    options_snapshot?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    rubric_snapshot?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type QuestionVersionsCountOutputType = {
    paper_questions_question_version_id_rel: number;
};
export type QuestionVersionsCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    paper_questions_question_version_id_rel?: boolean | QuestionVersionsCountOutputTypeCountPaper_questions_question_version_id_relArgs;
};
export type QuestionVersionsCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.QuestionVersionsCountOutputTypeSelect<ExtArgs> | null;
};
export type QuestionVersionsCountOutputTypeCountPaper_questions_question_version_id_relArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PaperQuestionsWhereInput;
};
export type QuestionVersionsSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    question_id?: boolean;
    version?: boolean;
    content?: boolean;
    options_snapshot?: boolean;
    rubric_snapshot?: boolean;
    created_at?: boolean;
    question_id_relation?: boolean | Prisma.QuestionsDefaultArgs<ExtArgs>;
    paper_questions_question_version_id_rel?: boolean | Prisma.QuestionVersions$paper_questions_question_version_id_relArgs<ExtArgs>;
    _count?: boolean | Prisma.QuestionVersionsCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["questionVersions"]>;
export type QuestionVersionsSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    question_id?: boolean;
    version?: boolean;
    content?: boolean;
    options_snapshot?: boolean;
    rubric_snapshot?: boolean;
    created_at?: boolean;
    question_id_relation?: boolean | Prisma.QuestionsDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["questionVersions"]>;
export type QuestionVersionsSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    question_id?: boolean;
    version?: boolean;
    content?: boolean;
    options_snapshot?: boolean;
    rubric_snapshot?: boolean;
    created_at?: boolean;
    question_id_relation?: boolean | Prisma.QuestionsDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["questionVersions"]>;
export type QuestionVersionsSelectScalar = {
    id?: boolean;
    question_id?: boolean;
    version?: boolean;
    content?: boolean;
    options_snapshot?: boolean;
    rubric_snapshot?: boolean;
    created_at?: boolean;
};
export type QuestionVersionsOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "question_id" | "version" | "content" | "options_snapshot" | "rubric_snapshot" | "created_at", ExtArgs["result"]["questionVersions"]>;
export type QuestionVersionsInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    question_id_relation?: boolean | Prisma.QuestionsDefaultArgs<ExtArgs>;
    paper_questions_question_version_id_rel?: boolean | Prisma.QuestionVersions$paper_questions_question_version_id_relArgs<ExtArgs>;
    _count?: boolean | Prisma.QuestionVersionsCountOutputTypeDefaultArgs<ExtArgs>;
};
export type QuestionVersionsIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    question_id_relation?: boolean | Prisma.QuestionsDefaultArgs<ExtArgs>;
};
export type QuestionVersionsIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    question_id_relation?: boolean | Prisma.QuestionsDefaultArgs<ExtArgs>;
};
export type $QuestionVersionsPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "QuestionVersions";
    objects: {
        question_id_relation: Prisma.$QuestionsPayload<ExtArgs>;
        paper_questions_question_version_id_rel: Prisma.$PaperQuestionsPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        question_id: string;
        version: number;
        content: string;
        options_snapshot: runtime.JsonValue | null;
        rubric_snapshot: runtime.JsonValue | null;
        created_at: Date;
    }, ExtArgs["result"]["questionVersions"]>;
    composites: {};
};
export type QuestionVersionsGetPayload<S extends boolean | null | undefined | QuestionVersionsDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$QuestionVersionsPayload, S>;
export type QuestionVersionsCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<QuestionVersionsFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: QuestionVersionsCountAggregateInputType | true;
};
export interface QuestionVersionsDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['QuestionVersions'];
        meta: {
            name: 'QuestionVersions';
        };
    };
    findUnique<T extends QuestionVersionsFindUniqueArgs>(args: Prisma.SelectSubset<T, QuestionVersionsFindUniqueArgs<ExtArgs>>): Prisma.Prisma__QuestionVersionsClient<runtime.Types.Result.GetResult<Prisma.$QuestionVersionsPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends QuestionVersionsFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, QuestionVersionsFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__QuestionVersionsClient<runtime.Types.Result.GetResult<Prisma.$QuestionVersionsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends QuestionVersionsFindFirstArgs>(args?: Prisma.SelectSubset<T, QuestionVersionsFindFirstArgs<ExtArgs>>): Prisma.Prisma__QuestionVersionsClient<runtime.Types.Result.GetResult<Prisma.$QuestionVersionsPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends QuestionVersionsFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, QuestionVersionsFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__QuestionVersionsClient<runtime.Types.Result.GetResult<Prisma.$QuestionVersionsPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends QuestionVersionsFindManyArgs>(args?: Prisma.SelectSubset<T, QuestionVersionsFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$QuestionVersionsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends QuestionVersionsCreateArgs>(args: Prisma.SelectSubset<T, QuestionVersionsCreateArgs<ExtArgs>>): Prisma.Prisma__QuestionVersionsClient<runtime.Types.Result.GetResult<Prisma.$QuestionVersionsPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends QuestionVersionsCreateManyArgs>(args?: Prisma.SelectSubset<T, QuestionVersionsCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends QuestionVersionsCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, QuestionVersionsCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$QuestionVersionsPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends QuestionVersionsDeleteArgs>(args: Prisma.SelectSubset<T, QuestionVersionsDeleteArgs<ExtArgs>>): Prisma.Prisma__QuestionVersionsClient<runtime.Types.Result.GetResult<Prisma.$QuestionVersionsPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends QuestionVersionsUpdateArgs>(args: Prisma.SelectSubset<T, QuestionVersionsUpdateArgs<ExtArgs>>): Prisma.Prisma__QuestionVersionsClient<runtime.Types.Result.GetResult<Prisma.$QuestionVersionsPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends QuestionVersionsDeleteManyArgs>(args?: Prisma.SelectSubset<T, QuestionVersionsDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends QuestionVersionsUpdateManyArgs>(args: Prisma.SelectSubset<T, QuestionVersionsUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends QuestionVersionsUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, QuestionVersionsUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$QuestionVersionsPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends QuestionVersionsUpsertArgs>(args: Prisma.SelectSubset<T, QuestionVersionsUpsertArgs<ExtArgs>>): Prisma.Prisma__QuestionVersionsClient<runtime.Types.Result.GetResult<Prisma.$QuestionVersionsPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends QuestionVersionsCountArgs>(args?: Prisma.Subset<T, QuestionVersionsCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], QuestionVersionsCountAggregateOutputType> : number>;
    aggregate<T extends QuestionVersionsAggregateArgs>(args: Prisma.Subset<T, QuestionVersionsAggregateArgs>): Prisma.PrismaPromise<GetQuestionVersionsAggregateType<T>>;
    groupBy<T extends QuestionVersionsGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: QuestionVersionsGroupByArgs['orderBy'];
    } : {
        orderBy?: QuestionVersionsGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, QuestionVersionsGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetQuestionVersionsGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: QuestionVersionsFieldRefs;
}
export interface Prisma__QuestionVersionsClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    question_id_relation<T extends Prisma.QuestionsDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.QuestionsDefaultArgs<ExtArgs>>): Prisma.Prisma__QuestionsClient<runtime.Types.Result.GetResult<Prisma.$QuestionsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    paper_questions_question_version_id_rel<T extends Prisma.QuestionVersions$paper_questions_question_version_id_relArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.QuestionVersions$paper_questions_question_version_id_relArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PaperQuestionsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface QuestionVersionsFieldRefs {
    readonly id: Prisma.FieldRef<"QuestionVersions", 'String'>;
    readonly question_id: Prisma.FieldRef<"QuestionVersions", 'String'>;
    readonly version: Prisma.FieldRef<"QuestionVersions", 'Int'>;
    readonly content: Prisma.FieldRef<"QuestionVersions", 'String'>;
    readonly options_snapshot: Prisma.FieldRef<"QuestionVersions", 'Json'>;
    readonly rubric_snapshot: Prisma.FieldRef<"QuestionVersions", 'Json'>;
    readonly created_at: Prisma.FieldRef<"QuestionVersions", 'DateTime'>;
}
export type QuestionVersionsFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.QuestionVersionsSelect<ExtArgs> | null;
    omit?: Prisma.QuestionVersionsOmit<ExtArgs> | null;
    include?: Prisma.QuestionVersionsInclude<ExtArgs> | null;
    where: Prisma.QuestionVersionsWhereUniqueInput;
};
export type QuestionVersionsFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.QuestionVersionsSelect<ExtArgs> | null;
    omit?: Prisma.QuestionVersionsOmit<ExtArgs> | null;
    include?: Prisma.QuestionVersionsInclude<ExtArgs> | null;
    where: Prisma.QuestionVersionsWhereUniqueInput;
};
export type QuestionVersionsFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type QuestionVersionsFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type QuestionVersionsFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type QuestionVersionsCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.QuestionVersionsSelect<ExtArgs> | null;
    omit?: Prisma.QuestionVersionsOmit<ExtArgs> | null;
    include?: Prisma.QuestionVersionsInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.QuestionVersionsCreateInput, Prisma.QuestionVersionsUncheckedCreateInput>;
};
export type QuestionVersionsCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.QuestionVersionsCreateManyInput | Prisma.QuestionVersionsCreateManyInput[];
    skipDuplicates?: boolean;
};
export type QuestionVersionsCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.QuestionVersionsSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.QuestionVersionsOmit<ExtArgs> | null;
    data: Prisma.QuestionVersionsCreateManyInput | Prisma.QuestionVersionsCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.QuestionVersionsIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type QuestionVersionsUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.QuestionVersionsSelect<ExtArgs> | null;
    omit?: Prisma.QuestionVersionsOmit<ExtArgs> | null;
    include?: Prisma.QuestionVersionsInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.QuestionVersionsUpdateInput, Prisma.QuestionVersionsUncheckedUpdateInput>;
    where: Prisma.QuestionVersionsWhereUniqueInput;
};
export type QuestionVersionsUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.QuestionVersionsUpdateManyMutationInput, Prisma.QuestionVersionsUncheckedUpdateManyInput>;
    where?: Prisma.QuestionVersionsWhereInput;
    limit?: number;
};
export type QuestionVersionsUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.QuestionVersionsSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.QuestionVersionsOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.QuestionVersionsUpdateManyMutationInput, Prisma.QuestionVersionsUncheckedUpdateManyInput>;
    where?: Prisma.QuestionVersionsWhereInput;
    limit?: number;
    include?: Prisma.QuestionVersionsIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type QuestionVersionsUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.QuestionVersionsSelect<ExtArgs> | null;
    omit?: Prisma.QuestionVersionsOmit<ExtArgs> | null;
    include?: Prisma.QuestionVersionsInclude<ExtArgs> | null;
    where: Prisma.QuestionVersionsWhereUniqueInput;
    create: Prisma.XOR<Prisma.QuestionVersionsCreateInput, Prisma.QuestionVersionsUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.QuestionVersionsUpdateInput, Prisma.QuestionVersionsUncheckedUpdateInput>;
};
export type QuestionVersionsDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.QuestionVersionsSelect<ExtArgs> | null;
    omit?: Prisma.QuestionVersionsOmit<ExtArgs> | null;
    include?: Prisma.QuestionVersionsInclude<ExtArgs> | null;
    where: Prisma.QuestionVersionsWhereUniqueInput;
};
export type QuestionVersionsDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.QuestionVersionsWhereInput;
    limit?: number;
};
export type QuestionVersions$paper_questions_question_version_id_relArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PaperQuestionsSelect<ExtArgs> | null;
    omit?: Prisma.PaperQuestionsOmit<ExtArgs> | null;
    include?: Prisma.PaperQuestionsInclude<ExtArgs> | null;
    where?: Prisma.PaperQuestionsWhereInput;
    orderBy?: Prisma.PaperQuestionsOrderByWithRelationInput | Prisma.PaperQuestionsOrderByWithRelationInput[];
    cursor?: Prisma.PaperQuestionsWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.PaperQuestionsScalarFieldEnum | Prisma.PaperQuestionsScalarFieldEnum[];
};
export type QuestionVersionsDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.QuestionVersionsSelect<ExtArgs> | null;
    omit?: Prisma.QuestionVersionsOmit<ExtArgs> | null;
    include?: Prisma.QuestionVersionsInclude<ExtArgs> | null;
};
