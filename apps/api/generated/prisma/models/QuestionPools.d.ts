import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type QuestionPoolsModel = runtime.Types.Result.DefaultSelection<Prisma.$QuestionPoolsPayload>;
export type AggregateQuestionPools = {
    _count: QuestionPoolsCountAggregateOutputType | null;
    _min: QuestionPoolsMinAggregateOutputType | null;
    _max: QuestionPoolsMaxAggregateOutputType | null;
};
export type QuestionPoolsMinAggregateOutputType = {
    id: string | null;
    subject_id: string | null;
    name: string | null;
    status: string | null;
};
export type QuestionPoolsMaxAggregateOutputType = {
    id: string | null;
    subject_id: string | null;
    name: string | null;
    status: string | null;
};
export type QuestionPoolsCountAggregateOutputType = {
    id: number;
    subject_id: number;
    name: number;
    status: number;
    _all: number;
};
export type QuestionPoolsMinAggregateInputType = {
    id?: true;
    subject_id?: true;
    name?: true;
    status?: true;
};
export type QuestionPoolsMaxAggregateInputType = {
    id?: true;
    subject_id?: true;
    name?: true;
    status?: true;
};
export type QuestionPoolsCountAggregateInputType = {
    id?: true;
    subject_id?: true;
    name?: true;
    status?: true;
    _all?: true;
};
export type QuestionPoolsAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.QuestionPoolsWhereInput;
    orderBy?: Prisma.QuestionPoolsOrderByWithRelationInput | Prisma.QuestionPoolsOrderByWithRelationInput[];
    cursor?: Prisma.QuestionPoolsWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | QuestionPoolsCountAggregateInputType;
    _min?: QuestionPoolsMinAggregateInputType;
    _max?: QuestionPoolsMaxAggregateInputType;
};
export type GetQuestionPoolsAggregateType<T extends QuestionPoolsAggregateArgs> = {
    [P in keyof T & keyof AggregateQuestionPools]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateQuestionPools[P]> : Prisma.GetScalarType<T[P], AggregateQuestionPools[P]>;
};
export type QuestionPoolsGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.QuestionPoolsWhereInput;
    orderBy?: Prisma.QuestionPoolsOrderByWithAggregationInput | Prisma.QuestionPoolsOrderByWithAggregationInput[];
    by: Prisma.QuestionPoolsScalarFieldEnum[] | Prisma.QuestionPoolsScalarFieldEnum;
    having?: Prisma.QuestionPoolsScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: QuestionPoolsCountAggregateInputType | true;
    _min?: QuestionPoolsMinAggregateInputType;
    _max?: QuestionPoolsMaxAggregateInputType;
};
export type QuestionPoolsGroupByOutputType = {
    id: string;
    subject_id: string;
    name: string;
    status: string;
    _count: QuestionPoolsCountAggregateOutputType | null;
    _min: QuestionPoolsMinAggregateOutputType | null;
    _max: QuestionPoolsMaxAggregateOutputType | null;
};
export type GetQuestionPoolsGroupByPayload<T extends QuestionPoolsGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<QuestionPoolsGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof QuestionPoolsGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], QuestionPoolsGroupByOutputType[P]> : Prisma.GetScalarType<T[P], QuestionPoolsGroupByOutputType[P]>;
}>>;
export type QuestionPoolsWhereInput = {
    AND?: Prisma.QuestionPoolsWhereInput | Prisma.QuestionPoolsWhereInput[];
    OR?: Prisma.QuestionPoolsWhereInput[];
    NOT?: Prisma.QuestionPoolsWhereInput | Prisma.QuestionPoolsWhereInput[];
    id?: Prisma.UuidFilter<"QuestionPools"> | string;
    subject_id?: Prisma.UuidFilter<"QuestionPools"> | string;
    name?: Prisma.StringFilter<"QuestionPools"> | string;
    status?: Prisma.StringFilter<"QuestionPools"> | string;
    subject_id_relation?: Prisma.XOR<Prisma.SubjectsScalarRelationFilter, Prisma.SubjectsWhereInput>;
    questions_pool_id_rel?: Prisma.QuestionsListRelationFilter;
    selection_rule_items_pool_id_rel?: Prisma.SelectionRuleItemsListRelationFilter;
};
export type QuestionPoolsOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    subject_id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    subject_id_relation?: Prisma.SubjectsOrderByWithRelationInput;
    questions_pool_id_rel?: Prisma.QuestionsOrderByRelationAggregateInput;
    selection_rule_items_pool_id_rel?: Prisma.SelectionRuleItemsOrderByRelationAggregateInput;
};
export type QuestionPoolsWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.QuestionPoolsWhereInput | Prisma.QuestionPoolsWhereInput[];
    OR?: Prisma.QuestionPoolsWhereInput[];
    NOT?: Prisma.QuestionPoolsWhereInput | Prisma.QuestionPoolsWhereInput[];
    subject_id?: Prisma.UuidFilter<"QuestionPools"> | string;
    name?: Prisma.StringFilter<"QuestionPools"> | string;
    status?: Prisma.StringFilter<"QuestionPools"> | string;
    subject_id_relation?: Prisma.XOR<Prisma.SubjectsScalarRelationFilter, Prisma.SubjectsWhereInput>;
    questions_pool_id_rel?: Prisma.QuestionsListRelationFilter;
    selection_rule_items_pool_id_rel?: Prisma.SelectionRuleItemsListRelationFilter;
}, "id">;
export type QuestionPoolsOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    subject_id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    _count?: Prisma.QuestionPoolsCountOrderByAggregateInput;
    _max?: Prisma.QuestionPoolsMaxOrderByAggregateInput;
    _min?: Prisma.QuestionPoolsMinOrderByAggregateInput;
};
export type QuestionPoolsScalarWhereWithAggregatesInput = {
    AND?: Prisma.QuestionPoolsScalarWhereWithAggregatesInput | Prisma.QuestionPoolsScalarWhereWithAggregatesInput[];
    OR?: Prisma.QuestionPoolsScalarWhereWithAggregatesInput[];
    NOT?: Prisma.QuestionPoolsScalarWhereWithAggregatesInput | Prisma.QuestionPoolsScalarWhereWithAggregatesInput[];
    id?: Prisma.UuidWithAggregatesFilter<"QuestionPools"> | string;
    subject_id?: Prisma.UuidWithAggregatesFilter<"QuestionPools"> | string;
    name?: Prisma.StringWithAggregatesFilter<"QuestionPools"> | string;
    status?: Prisma.StringWithAggregatesFilter<"QuestionPools"> | string;
};
export type QuestionPoolsCreateInput = {
    id?: string;
    name: string;
    status: string;
    subject_id_relation: Prisma.SubjectsCreateNestedOneWithoutQuestion_pools_subject_id_relInput;
    questions_pool_id_rel?: Prisma.QuestionsCreateNestedManyWithoutPool_id_relationInput;
    selection_rule_items_pool_id_rel?: Prisma.SelectionRuleItemsCreateNestedManyWithoutPool_id_relationInput;
};
export type QuestionPoolsUncheckedCreateInput = {
    id?: string;
    subject_id: string;
    name: string;
    status: string;
    questions_pool_id_rel?: Prisma.QuestionsUncheckedCreateNestedManyWithoutPool_id_relationInput;
    selection_rule_items_pool_id_rel?: Prisma.SelectionRuleItemsUncheckedCreateNestedManyWithoutPool_id_relationInput;
};
export type QuestionPoolsUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    subject_id_relation?: Prisma.SubjectsUpdateOneRequiredWithoutQuestion_pools_subject_id_relNestedInput;
    questions_pool_id_rel?: Prisma.QuestionsUpdateManyWithoutPool_id_relationNestedInput;
    selection_rule_items_pool_id_rel?: Prisma.SelectionRuleItemsUpdateManyWithoutPool_id_relationNestedInput;
};
export type QuestionPoolsUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    subject_id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    questions_pool_id_rel?: Prisma.QuestionsUncheckedUpdateManyWithoutPool_id_relationNestedInput;
    selection_rule_items_pool_id_rel?: Prisma.SelectionRuleItemsUncheckedUpdateManyWithoutPool_id_relationNestedInput;
};
export type QuestionPoolsCreateManyInput = {
    id?: string;
    subject_id: string;
    name: string;
    status: string;
};
export type QuestionPoolsUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type QuestionPoolsUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    subject_id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type QuestionPoolsListRelationFilter = {
    every?: Prisma.QuestionPoolsWhereInput;
    some?: Prisma.QuestionPoolsWhereInput;
    none?: Prisma.QuestionPoolsWhereInput;
};
export type QuestionPoolsOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type QuestionPoolsCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    subject_id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
};
export type QuestionPoolsMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    subject_id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
};
export type QuestionPoolsMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    subject_id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
};
export type QuestionPoolsScalarRelationFilter = {
    is?: Prisma.QuestionPoolsWhereInput;
    isNot?: Prisma.QuestionPoolsWhereInput;
};
export type QuestionPoolsNullableScalarRelationFilter = {
    is?: Prisma.QuestionPoolsWhereInput | null;
    isNot?: Prisma.QuestionPoolsWhereInput | null;
};
export type QuestionPoolsCreateNestedManyWithoutSubject_id_relationInput = {
    create?: Prisma.XOR<Prisma.QuestionPoolsCreateWithoutSubject_id_relationInput, Prisma.QuestionPoolsUncheckedCreateWithoutSubject_id_relationInput> | Prisma.QuestionPoolsCreateWithoutSubject_id_relationInput[] | Prisma.QuestionPoolsUncheckedCreateWithoutSubject_id_relationInput[];
    connectOrCreate?: Prisma.QuestionPoolsCreateOrConnectWithoutSubject_id_relationInput | Prisma.QuestionPoolsCreateOrConnectWithoutSubject_id_relationInput[];
    createMany?: Prisma.QuestionPoolsCreateManySubject_id_relationInputEnvelope;
    connect?: Prisma.QuestionPoolsWhereUniqueInput | Prisma.QuestionPoolsWhereUniqueInput[];
};
export type QuestionPoolsUncheckedCreateNestedManyWithoutSubject_id_relationInput = {
    create?: Prisma.XOR<Prisma.QuestionPoolsCreateWithoutSubject_id_relationInput, Prisma.QuestionPoolsUncheckedCreateWithoutSubject_id_relationInput> | Prisma.QuestionPoolsCreateWithoutSubject_id_relationInput[] | Prisma.QuestionPoolsUncheckedCreateWithoutSubject_id_relationInput[];
    connectOrCreate?: Prisma.QuestionPoolsCreateOrConnectWithoutSubject_id_relationInput | Prisma.QuestionPoolsCreateOrConnectWithoutSubject_id_relationInput[];
    createMany?: Prisma.QuestionPoolsCreateManySubject_id_relationInputEnvelope;
    connect?: Prisma.QuestionPoolsWhereUniqueInput | Prisma.QuestionPoolsWhereUniqueInput[];
};
export type QuestionPoolsUpdateManyWithoutSubject_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.QuestionPoolsCreateWithoutSubject_id_relationInput, Prisma.QuestionPoolsUncheckedCreateWithoutSubject_id_relationInput> | Prisma.QuestionPoolsCreateWithoutSubject_id_relationInput[] | Prisma.QuestionPoolsUncheckedCreateWithoutSubject_id_relationInput[];
    connectOrCreate?: Prisma.QuestionPoolsCreateOrConnectWithoutSubject_id_relationInput | Prisma.QuestionPoolsCreateOrConnectWithoutSubject_id_relationInput[];
    upsert?: Prisma.QuestionPoolsUpsertWithWhereUniqueWithoutSubject_id_relationInput | Prisma.QuestionPoolsUpsertWithWhereUniqueWithoutSubject_id_relationInput[];
    createMany?: Prisma.QuestionPoolsCreateManySubject_id_relationInputEnvelope;
    set?: Prisma.QuestionPoolsWhereUniqueInput | Prisma.QuestionPoolsWhereUniqueInput[];
    disconnect?: Prisma.QuestionPoolsWhereUniqueInput | Prisma.QuestionPoolsWhereUniqueInput[];
    delete?: Prisma.QuestionPoolsWhereUniqueInput | Prisma.QuestionPoolsWhereUniqueInput[];
    connect?: Prisma.QuestionPoolsWhereUniqueInput | Prisma.QuestionPoolsWhereUniqueInput[];
    update?: Prisma.QuestionPoolsUpdateWithWhereUniqueWithoutSubject_id_relationInput | Prisma.QuestionPoolsUpdateWithWhereUniqueWithoutSubject_id_relationInput[];
    updateMany?: Prisma.QuestionPoolsUpdateManyWithWhereWithoutSubject_id_relationInput | Prisma.QuestionPoolsUpdateManyWithWhereWithoutSubject_id_relationInput[];
    deleteMany?: Prisma.QuestionPoolsScalarWhereInput | Prisma.QuestionPoolsScalarWhereInput[];
};
export type QuestionPoolsUncheckedUpdateManyWithoutSubject_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.QuestionPoolsCreateWithoutSubject_id_relationInput, Prisma.QuestionPoolsUncheckedCreateWithoutSubject_id_relationInput> | Prisma.QuestionPoolsCreateWithoutSubject_id_relationInput[] | Prisma.QuestionPoolsUncheckedCreateWithoutSubject_id_relationInput[];
    connectOrCreate?: Prisma.QuestionPoolsCreateOrConnectWithoutSubject_id_relationInput | Prisma.QuestionPoolsCreateOrConnectWithoutSubject_id_relationInput[];
    upsert?: Prisma.QuestionPoolsUpsertWithWhereUniqueWithoutSubject_id_relationInput | Prisma.QuestionPoolsUpsertWithWhereUniqueWithoutSubject_id_relationInput[];
    createMany?: Prisma.QuestionPoolsCreateManySubject_id_relationInputEnvelope;
    set?: Prisma.QuestionPoolsWhereUniqueInput | Prisma.QuestionPoolsWhereUniqueInput[];
    disconnect?: Prisma.QuestionPoolsWhereUniqueInput | Prisma.QuestionPoolsWhereUniqueInput[];
    delete?: Prisma.QuestionPoolsWhereUniqueInput | Prisma.QuestionPoolsWhereUniqueInput[];
    connect?: Prisma.QuestionPoolsWhereUniqueInput | Prisma.QuestionPoolsWhereUniqueInput[];
    update?: Prisma.QuestionPoolsUpdateWithWhereUniqueWithoutSubject_id_relationInput | Prisma.QuestionPoolsUpdateWithWhereUniqueWithoutSubject_id_relationInput[];
    updateMany?: Prisma.QuestionPoolsUpdateManyWithWhereWithoutSubject_id_relationInput | Prisma.QuestionPoolsUpdateManyWithWhereWithoutSubject_id_relationInput[];
    deleteMany?: Prisma.QuestionPoolsScalarWhereInput | Prisma.QuestionPoolsScalarWhereInput[];
};
export type QuestionPoolsCreateNestedOneWithoutQuestions_pool_id_relInput = {
    create?: Prisma.XOR<Prisma.QuestionPoolsCreateWithoutQuestions_pool_id_relInput, Prisma.QuestionPoolsUncheckedCreateWithoutQuestions_pool_id_relInput>;
    connectOrCreate?: Prisma.QuestionPoolsCreateOrConnectWithoutQuestions_pool_id_relInput;
    connect?: Prisma.QuestionPoolsWhereUniqueInput;
};
export type QuestionPoolsUpdateOneRequiredWithoutQuestions_pool_id_relNestedInput = {
    create?: Prisma.XOR<Prisma.QuestionPoolsCreateWithoutQuestions_pool_id_relInput, Prisma.QuestionPoolsUncheckedCreateWithoutQuestions_pool_id_relInput>;
    connectOrCreate?: Prisma.QuestionPoolsCreateOrConnectWithoutQuestions_pool_id_relInput;
    upsert?: Prisma.QuestionPoolsUpsertWithoutQuestions_pool_id_relInput;
    connect?: Prisma.QuestionPoolsWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.QuestionPoolsUpdateToOneWithWhereWithoutQuestions_pool_id_relInput, Prisma.QuestionPoolsUpdateWithoutQuestions_pool_id_relInput>, Prisma.QuestionPoolsUncheckedUpdateWithoutQuestions_pool_id_relInput>;
};
export type QuestionPoolsCreateNestedOneWithoutSelection_rule_items_pool_id_relInput = {
    create?: Prisma.XOR<Prisma.QuestionPoolsCreateWithoutSelection_rule_items_pool_id_relInput, Prisma.QuestionPoolsUncheckedCreateWithoutSelection_rule_items_pool_id_relInput>;
    connectOrCreate?: Prisma.QuestionPoolsCreateOrConnectWithoutSelection_rule_items_pool_id_relInput;
    connect?: Prisma.QuestionPoolsWhereUniqueInput;
};
export type QuestionPoolsUpdateOneWithoutSelection_rule_items_pool_id_relNestedInput = {
    create?: Prisma.XOR<Prisma.QuestionPoolsCreateWithoutSelection_rule_items_pool_id_relInput, Prisma.QuestionPoolsUncheckedCreateWithoutSelection_rule_items_pool_id_relInput>;
    connectOrCreate?: Prisma.QuestionPoolsCreateOrConnectWithoutSelection_rule_items_pool_id_relInput;
    upsert?: Prisma.QuestionPoolsUpsertWithoutSelection_rule_items_pool_id_relInput;
    disconnect?: Prisma.QuestionPoolsWhereInput | boolean;
    delete?: Prisma.QuestionPoolsWhereInput | boolean;
    connect?: Prisma.QuestionPoolsWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.QuestionPoolsUpdateToOneWithWhereWithoutSelection_rule_items_pool_id_relInput, Prisma.QuestionPoolsUpdateWithoutSelection_rule_items_pool_id_relInput>, Prisma.QuestionPoolsUncheckedUpdateWithoutSelection_rule_items_pool_id_relInput>;
};
export type QuestionPoolsCreateWithoutSubject_id_relationInput = {
    id?: string;
    name: string;
    status: string;
    questions_pool_id_rel?: Prisma.QuestionsCreateNestedManyWithoutPool_id_relationInput;
    selection_rule_items_pool_id_rel?: Prisma.SelectionRuleItemsCreateNestedManyWithoutPool_id_relationInput;
};
export type QuestionPoolsUncheckedCreateWithoutSubject_id_relationInput = {
    id?: string;
    name: string;
    status: string;
    questions_pool_id_rel?: Prisma.QuestionsUncheckedCreateNestedManyWithoutPool_id_relationInput;
    selection_rule_items_pool_id_rel?: Prisma.SelectionRuleItemsUncheckedCreateNestedManyWithoutPool_id_relationInput;
};
export type QuestionPoolsCreateOrConnectWithoutSubject_id_relationInput = {
    where: Prisma.QuestionPoolsWhereUniqueInput;
    create: Prisma.XOR<Prisma.QuestionPoolsCreateWithoutSubject_id_relationInput, Prisma.QuestionPoolsUncheckedCreateWithoutSubject_id_relationInput>;
};
export type QuestionPoolsCreateManySubject_id_relationInputEnvelope = {
    data: Prisma.QuestionPoolsCreateManySubject_id_relationInput | Prisma.QuestionPoolsCreateManySubject_id_relationInput[];
    skipDuplicates?: boolean;
};
export type QuestionPoolsUpsertWithWhereUniqueWithoutSubject_id_relationInput = {
    where: Prisma.QuestionPoolsWhereUniqueInput;
    update: Prisma.XOR<Prisma.QuestionPoolsUpdateWithoutSubject_id_relationInput, Prisma.QuestionPoolsUncheckedUpdateWithoutSubject_id_relationInput>;
    create: Prisma.XOR<Prisma.QuestionPoolsCreateWithoutSubject_id_relationInput, Prisma.QuestionPoolsUncheckedCreateWithoutSubject_id_relationInput>;
};
export type QuestionPoolsUpdateWithWhereUniqueWithoutSubject_id_relationInput = {
    where: Prisma.QuestionPoolsWhereUniqueInput;
    data: Prisma.XOR<Prisma.QuestionPoolsUpdateWithoutSubject_id_relationInput, Prisma.QuestionPoolsUncheckedUpdateWithoutSubject_id_relationInput>;
};
export type QuestionPoolsUpdateManyWithWhereWithoutSubject_id_relationInput = {
    where: Prisma.QuestionPoolsScalarWhereInput;
    data: Prisma.XOR<Prisma.QuestionPoolsUpdateManyMutationInput, Prisma.QuestionPoolsUncheckedUpdateManyWithoutSubject_id_relationInput>;
};
export type QuestionPoolsScalarWhereInput = {
    AND?: Prisma.QuestionPoolsScalarWhereInput | Prisma.QuestionPoolsScalarWhereInput[];
    OR?: Prisma.QuestionPoolsScalarWhereInput[];
    NOT?: Prisma.QuestionPoolsScalarWhereInput | Prisma.QuestionPoolsScalarWhereInput[];
    id?: Prisma.UuidFilter<"QuestionPools"> | string;
    subject_id?: Prisma.UuidFilter<"QuestionPools"> | string;
    name?: Prisma.StringFilter<"QuestionPools"> | string;
    status?: Prisma.StringFilter<"QuestionPools"> | string;
};
export type QuestionPoolsCreateWithoutQuestions_pool_id_relInput = {
    id?: string;
    name: string;
    status: string;
    subject_id_relation: Prisma.SubjectsCreateNestedOneWithoutQuestion_pools_subject_id_relInput;
    selection_rule_items_pool_id_rel?: Prisma.SelectionRuleItemsCreateNestedManyWithoutPool_id_relationInput;
};
export type QuestionPoolsUncheckedCreateWithoutQuestions_pool_id_relInput = {
    id?: string;
    subject_id: string;
    name: string;
    status: string;
    selection_rule_items_pool_id_rel?: Prisma.SelectionRuleItemsUncheckedCreateNestedManyWithoutPool_id_relationInput;
};
export type QuestionPoolsCreateOrConnectWithoutQuestions_pool_id_relInput = {
    where: Prisma.QuestionPoolsWhereUniqueInput;
    create: Prisma.XOR<Prisma.QuestionPoolsCreateWithoutQuestions_pool_id_relInput, Prisma.QuestionPoolsUncheckedCreateWithoutQuestions_pool_id_relInput>;
};
export type QuestionPoolsUpsertWithoutQuestions_pool_id_relInput = {
    update: Prisma.XOR<Prisma.QuestionPoolsUpdateWithoutQuestions_pool_id_relInput, Prisma.QuestionPoolsUncheckedUpdateWithoutQuestions_pool_id_relInput>;
    create: Prisma.XOR<Prisma.QuestionPoolsCreateWithoutQuestions_pool_id_relInput, Prisma.QuestionPoolsUncheckedCreateWithoutQuestions_pool_id_relInput>;
    where?: Prisma.QuestionPoolsWhereInput;
};
export type QuestionPoolsUpdateToOneWithWhereWithoutQuestions_pool_id_relInput = {
    where?: Prisma.QuestionPoolsWhereInput;
    data: Prisma.XOR<Prisma.QuestionPoolsUpdateWithoutQuestions_pool_id_relInput, Prisma.QuestionPoolsUncheckedUpdateWithoutQuestions_pool_id_relInput>;
};
export type QuestionPoolsUpdateWithoutQuestions_pool_id_relInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    subject_id_relation?: Prisma.SubjectsUpdateOneRequiredWithoutQuestion_pools_subject_id_relNestedInput;
    selection_rule_items_pool_id_rel?: Prisma.SelectionRuleItemsUpdateManyWithoutPool_id_relationNestedInput;
};
export type QuestionPoolsUncheckedUpdateWithoutQuestions_pool_id_relInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    subject_id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    selection_rule_items_pool_id_rel?: Prisma.SelectionRuleItemsUncheckedUpdateManyWithoutPool_id_relationNestedInput;
};
export type QuestionPoolsCreateWithoutSelection_rule_items_pool_id_relInput = {
    id?: string;
    name: string;
    status: string;
    subject_id_relation: Prisma.SubjectsCreateNestedOneWithoutQuestion_pools_subject_id_relInput;
    questions_pool_id_rel?: Prisma.QuestionsCreateNestedManyWithoutPool_id_relationInput;
};
export type QuestionPoolsUncheckedCreateWithoutSelection_rule_items_pool_id_relInput = {
    id?: string;
    subject_id: string;
    name: string;
    status: string;
    questions_pool_id_rel?: Prisma.QuestionsUncheckedCreateNestedManyWithoutPool_id_relationInput;
};
export type QuestionPoolsCreateOrConnectWithoutSelection_rule_items_pool_id_relInput = {
    where: Prisma.QuestionPoolsWhereUniqueInput;
    create: Prisma.XOR<Prisma.QuestionPoolsCreateWithoutSelection_rule_items_pool_id_relInput, Prisma.QuestionPoolsUncheckedCreateWithoutSelection_rule_items_pool_id_relInput>;
};
export type QuestionPoolsUpsertWithoutSelection_rule_items_pool_id_relInput = {
    update: Prisma.XOR<Prisma.QuestionPoolsUpdateWithoutSelection_rule_items_pool_id_relInput, Prisma.QuestionPoolsUncheckedUpdateWithoutSelection_rule_items_pool_id_relInput>;
    create: Prisma.XOR<Prisma.QuestionPoolsCreateWithoutSelection_rule_items_pool_id_relInput, Prisma.QuestionPoolsUncheckedCreateWithoutSelection_rule_items_pool_id_relInput>;
    where?: Prisma.QuestionPoolsWhereInput;
};
export type QuestionPoolsUpdateToOneWithWhereWithoutSelection_rule_items_pool_id_relInput = {
    where?: Prisma.QuestionPoolsWhereInput;
    data: Prisma.XOR<Prisma.QuestionPoolsUpdateWithoutSelection_rule_items_pool_id_relInput, Prisma.QuestionPoolsUncheckedUpdateWithoutSelection_rule_items_pool_id_relInput>;
};
export type QuestionPoolsUpdateWithoutSelection_rule_items_pool_id_relInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    subject_id_relation?: Prisma.SubjectsUpdateOneRequiredWithoutQuestion_pools_subject_id_relNestedInput;
    questions_pool_id_rel?: Prisma.QuestionsUpdateManyWithoutPool_id_relationNestedInput;
};
export type QuestionPoolsUncheckedUpdateWithoutSelection_rule_items_pool_id_relInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    subject_id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    questions_pool_id_rel?: Prisma.QuestionsUncheckedUpdateManyWithoutPool_id_relationNestedInput;
};
export type QuestionPoolsCreateManySubject_id_relationInput = {
    id?: string;
    name: string;
    status: string;
};
export type QuestionPoolsUpdateWithoutSubject_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    questions_pool_id_rel?: Prisma.QuestionsUpdateManyWithoutPool_id_relationNestedInput;
    selection_rule_items_pool_id_rel?: Prisma.SelectionRuleItemsUpdateManyWithoutPool_id_relationNestedInput;
};
export type QuestionPoolsUncheckedUpdateWithoutSubject_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    questions_pool_id_rel?: Prisma.QuestionsUncheckedUpdateManyWithoutPool_id_relationNestedInput;
    selection_rule_items_pool_id_rel?: Prisma.SelectionRuleItemsUncheckedUpdateManyWithoutPool_id_relationNestedInput;
};
export type QuestionPoolsUncheckedUpdateManyWithoutSubject_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type QuestionPoolsCountOutputType = {
    questions_pool_id_rel: number;
    selection_rule_items_pool_id_rel: number;
};
export type QuestionPoolsCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    questions_pool_id_rel?: boolean | QuestionPoolsCountOutputTypeCountQuestions_pool_id_relArgs;
    selection_rule_items_pool_id_rel?: boolean | QuestionPoolsCountOutputTypeCountSelection_rule_items_pool_id_relArgs;
};
export type QuestionPoolsCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.QuestionPoolsCountOutputTypeSelect<ExtArgs> | null;
};
export type QuestionPoolsCountOutputTypeCountQuestions_pool_id_relArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.QuestionsWhereInput;
};
export type QuestionPoolsCountOutputTypeCountSelection_rule_items_pool_id_relArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SelectionRuleItemsWhereInput;
};
export type QuestionPoolsSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    subject_id?: boolean;
    name?: boolean;
    status?: boolean;
    subject_id_relation?: boolean | Prisma.SubjectsDefaultArgs<ExtArgs>;
    questions_pool_id_rel?: boolean | Prisma.QuestionPools$questions_pool_id_relArgs<ExtArgs>;
    selection_rule_items_pool_id_rel?: boolean | Prisma.QuestionPools$selection_rule_items_pool_id_relArgs<ExtArgs>;
    _count?: boolean | Prisma.QuestionPoolsCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["questionPools"]>;
export type QuestionPoolsSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    subject_id?: boolean;
    name?: boolean;
    status?: boolean;
    subject_id_relation?: boolean | Prisma.SubjectsDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["questionPools"]>;
export type QuestionPoolsSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    subject_id?: boolean;
    name?: boolean;
    status?: boolean;
    subject_id_relation?: boolean | Prisma.SubjectsDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["questionPools"]>;
export type QuestionPoolsSelectScalar = {
    id?: boolean;
    subject_id?: boolean;
    name?: boolean;
    status?: boolean;
};
export type QuestionPoolsOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "subject_id" | "name" | "status", ExtArgs["result"]["questionPools"]>;
export type QuestionPoolsInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    subject_id_relation?: boolean | Prisma.SubjectsDefaultArgs<ExtArgs>;
    questions_pool_id_rel?: boolean | Prisma.QuestionPools$questions_pool_id_relArgs<ExtArgs>;
    selection_rule_items_pool_id_rel?: boolean | Prisma.QuestionPools$selection_rule_items_pool_id_relArgs<ExtArgs>;
    _count?: boolean | Prisma.QuestionPoolsCountOutputTypeDefaultArgs<ExtArgs>;
};
export type QuestionPoolsIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    subject_id_relation?: boolean | Prisma.SubjectsDefaultArgs<ExtArgs>;
};
export type QuestionPoolsIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    subject_id_relation?: boolean | Prisma.SubjectsDefaultArgs<ExtArgs>;
};
export type $QuestionPoolsPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "QuestionPools";
    objects: {
        subject_id_relation: Prisma.$SubjectsPayload<ExtArgs>;
        questions_pool_id_rel: Prisma.$QuestionsPayload<ExtArgs>[];
        selection_rule_items_pool_id_rel: Prisma.$SelectionRuleItemsPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        subject_id: string;
        name: string;
        status: string;
    }, ExtArgs["result"]["questionPools"]>;
    composites: {};
};
export type QuestionPoolsGetPayload<S extends boolean | null | undefined | QuestionPoolsDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$QuestionPoolsPayload, S>;
export type QuestionPoolsCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<QuestionPoolsFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: QuestionPoolsCountAggregateInputType | true;
};
export interface QuestionPoolsDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['QuestionPools'];
        meta: {
            name: 'QuestionPools';
        };
    };
    findUnique<T extends QuestionPoolsFindUniqueArgs>(args: Prisma.SelectSubset<T, QuestionPoolsFindUniqueArgs<ExtArgs>>): Prisma.Prisma__QuestionPoolsClient<runtime.Types.Result.GetResult<Prisma.$QuestionPoolsPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends QuestionPoolsFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, QuestionPoolsFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__QuestionPoolsClient<runtime.Types.Result.GetResult<Prisma.$QuestionPoolsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends QuestionPoolsFindFirstArgs>(args?: Prisma.SelectSubset<T, QuestionPoolsFindFirstArgs<ExtArgs>>): Prisma.Prisma__QuestionPoolsClient<runtime.Types.Result.GetResult<Prisma.$QuestionPoolsPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends QuestionPoolsFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, QuestionPoolsFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__QuestionPoolsClient<runtime.Types.Result.GetResult<Prisma.$QuestionPoolsPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends QuestionPoolsFindManyArgs>(args?: Prisma.SelectSubset<T, QuestionPoolsFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$QuestionPoolsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends QuestionPoolsCreateArgs>(args: Prisma.SelectSubset<T, QuestionPoolsCreateArgs<ExtArgs>>): Prisma.Prisma__QuestionPoolsClient<runtime.Types.Result.GetResult<Prisma.$QuestionPoolsPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends QuestionPoolsCreateManyArgs>(args?: Prisma.SelectSubset<T, QuestionPoolsCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends QuestionPoolsCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, QuestionPoolsCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$QuestionPoolsPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends QuestionPoolsDeleteArgs>(args: Prisma.SelectSubset<T, QuestionPoolsDeleteArgs<ExtArgs>>): Prisma.Prisma__QuestionPoolsClient<runtime.Types.Result.GetResult<Prisma.$QuestionPoolsPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends QuestionPoolsUpdateArgs>(args: Prisma.SelectSubset<T, QuestionPoolsUpdateArgs<ExtArgs>>): Prisma.Prisma__QuestionPoolsClient<runtime.Types.Result.GetResult<Prisma.$QuestionPoolsPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends QuestionPoolsDeleteManyArgs>(args?: Prisma.SelectSubset<T, QuestionPoolsDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends QuestionPoolsUpdateManyArgs>(args: Prisma.SelectSubset<T, QuestionPoolsUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends QuestionPoolsUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, QuestionPoolsUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$QuestionPoolsPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends QuestionPoolsUpsertArgs>(args: Prisma.SelectSubset<T, QuestionPoolsUpsertArgs<ExtArgs>>): Prisma.Prisma__QuestionPoolsClient<runtime.Types.Result.GetResult<Prisma.$QuestionPoolsPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends QuestionPoolsCountArgs>(args?: Prisma.Subset<T, QuestionPoolsCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], QuestionPoolsCountAggregateOutputType> : number>;
    aggregate<T extends QuestionPoolsAggregateArgs>(args: Prisma.Subset<T, QuestionPoolsAggregateArgs>): Prisma.PrismaPromise<GetQuestionPoolsAggregateType<T>>;
    groupBy<T extends QuestionPoolsGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: QuestionPoolsGroupByArgs['orderBy'];
    } : {
        orderBy?: QuestionPoolsGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, QuestionPoolsGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetQuestionPoolsGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: QuestionPoolsFieldRefs;
}
export interface Prisma__QuestionPoolsClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    subject_id_relation<T extends Prisma.SubjectsDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.SubjectsDefaultArgs<ExtArgs>>): Prisma.Prisma__SubjectsClient<runtime.Types.Result.GetResult<Prisma.$SubjectsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    questions_pool_id_rel<T extends Prisma.QuestionPools$questions_pool_id_relArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.QuestionPools$questions_pool_id_relArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$QuestionsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    selection_rule_items_pool_id_rel<T extends Prisma.QuestionPools$selection_rule_items_pool_id_relArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.QuestionPools$selection_rule_items_pool_id_relArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SelectionRuleItemsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface QuestionPoolsFieldRefs {
    readonly id: Prisma.FieldRef<"QuestionPools", 'String'>;
    readonly subject_id: Prisma.FieldRef<"QuestionPools", 'String'>;
    readonly name: Prisma.FieldRef<"QuestionPools", 'String'>;
    readonly status: Prisma.FieldRef<"QuestionPools", 'String'>;
}
export type QuestionPoolsFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.QuestionPoolsSelect<ExtArgs> | null;
    omit?: Prisma.QuestionPoolsOmit<ExtArgs> | null;
    include?: Prisma.QuestionPoolsInclude<ExtArgs> | null;
    where: Prisma.QuestionPoolsWhereUniqueInput;
};
export type QuestionPoolsFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.QuestionPoolsSelect<ExtArgs> | null;
    omit?: Prisma.QuestionPoolsOmit<ExtArgs> | null;
    include?: Prisma.QuestionPoolsInclude<ExtArgs> | null;
    where: Prisma.QuestionPoolsWhereUniqueInput;
};
export type QuestionPoolsFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.QuestionPoolsSelect<ExtArgs> | null;
    omit?: Prisma.QuestionPoolsOmit<ExtArgs> | null;
    include?: Prisma.QuestionPoolsInclude<ExtArgs> | null;
    where?: Prisma.QuestionPoolsWhereInput;
    orderBy?: Prisma.QuestionPoolsOrderByWithRelationInput | Prisma.QuestionPoolsOrderByWithRelationInput[];
    cursor?: Prisma.QuestionPoolsWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.QuestionPoolsScalarFieldEnum | Prisma.QuestionPoolsScalarFieldEnum[];
};
export type QuestionPoolsFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.QuestionPoolsSelect<ExtArgs> | null;
    omit?: Prisma.QuestionPoolsOmit<ExtArgs> | null;
    include?: Prisma.QuestionPoolsInclude<ExtArgs> | null;
    where?: Prisma.QuestionPoolsWhereInput;
    orderBy?: Prisma.QuestionPoolsOrderByWithRelationInput | Prisma.QuestionPoolsOrderByWithRelationInput[];
    cursor?: Prisma.QuestionPoolsWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.QuestionPoolsScalarFieldEnum | Prisma.QuestionPoolsScalarFieldEnum[];
};
export type QuestionPoolsFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.QuestionPoolsSelect<ExtArgs> | null;
    omit?: Prisma.QuestionPoolsOmit<ExtArgs> | null;
    include?: Prisma.QuestionPoolsInclude<ExtArgs> | null;
    where?: Prisma.QuestionPoolsWhereInput;
    orderBy?: Prisma.QuestionPoolsOrderByWithRelationInput | Prisma.QuestionPoolsOrderByWithRelationInput[];
    cursor?: Prisma.QuestionPoolsWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.QuestionPoolsScalarFieldEnum | Prisma.QuestionPoolsScalarFieldEnum[];
};
export type QuestionPoolsCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.QuestionPoolsSelect<ExtArgs> | null;
    omit?: Prisma.QuestionPoolsOmit<ExtArgs> | null;
    include?: Prisma.QuestionPoolsInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.QuestionPoolsCreateInput, Prisma.QuestionPoolsUncheckedCreateInput>;
};
export type QuestionPoolsCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.QuestionPoolsCreateManyInput | Prisma.QuestionPoolsCreateManyInput[];
    skipDuplicates?: boolean;
};
export type QuestionPoolsCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.QuestionPoolsSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.QuestionPoolsOmit<ExtArgs> | null;
    data: Prisma.QuestionPoolsCreateManyInput | Prisma.QuestionPoolsCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.QuestionPoolsIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type QuestionPoolsUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.QuestionPoolsSelect<ExtArgs> | null;
    omit?: Prisma.QuestionPoolsOmit<ExtArgs> | null;
    include?: Prisma.QuestionPoolsInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.QuestionPoolsUpdateInput, Prisma.QuestionPoolsUncheckedUpdateInput>;
    where: Prisma.QuestionPoolsWhereUniqueInput;
};
export type QuestionPoolsUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.QuestionPoolsUpdateManyMutationInput, Prisma.QuestionPoolsUncheckedUpdateManyInput>;
    where?: Prisma.QuestionPoolsWhereInput;
    limit?: number;
};
export type QuestionPoolsUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.QuestionPoolsSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.QuestionPoolsOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.QuestionPoolsUpdateManyMutationInput, Prisma.QuestionPoolsUncheckedUpdateManyInput>;
    where?: Prisma.QuestionPoolsWhereInput;
    limit?: number;
    include?: Prisma.QuestionPoolsIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type QuestionPoolsUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.QuestionPoolsSelect<ExtArgs> | null;
    omit?: Prisma.QuestionPoolsOmit<ExtArgs> | null;
    include?: Prisma.QuestionPoolsInclude<ExtArgs> | null;
    where: Prisma.QuestionPoolsWhereUniqueInput;
    create: Prisma.XOR<Prisma.QuestionPoolsCreateInput, Prisma.QuestionPoolsUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.QuestionPoolsUpdateInput, Prisma.QuestionPoolsUncheckedUpdateInput>;
};
export type QuestionPoolsDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.QuestionPoolsSelect<ExtArgs> | null;
    omit?: Prisma.QuestionPoolsOmit<ExtArgs> | null;
    include?: Prisma.QuestionPoolsInclude<ExtArgs> | null;
    where: Prisma.QuestionPoolsWhereUniqueInput;
};
export type QuestionPoolsDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.QuestionPoolsWhereInput;
    limit?: number;
};
export type QuestionPools$questions_pool_id_relArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type QuestionPools$selection_rule_items_pool_id_relArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SelectionRuleItemsSelect<ExtArgs> | null;
    omit?: Prisma.SelectionRuleItemsOmit<ExtArgs> | null;
    include?: Prisma.SelectionRuleItemsInclude<ExtArgs> | null;
    where?: Prisma.SelectionRuleItemsWhereInput;
    orderBy?: Prisma.SelectionRuleItemsOrderByWithRelationInput | Prisma.SelectionRuleItemsOrderByWithRelationInput[];
    cursor?: Prisma.SelectionRuleItemsWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.SelectionRuleItemsScalarFieldEnum | Prisma.SelectionRuleItemsScalarFieldEnum[];
};
export type QuestionPoolsDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.QuestionPoolsSelect<ExtArgs> | null;
    omit?: Prisma.QuestionPoolsOmit<ExtArgs> | null;
    include?: Prisma.QuestionPoolsInclude<ExtArgs> | null;
};
