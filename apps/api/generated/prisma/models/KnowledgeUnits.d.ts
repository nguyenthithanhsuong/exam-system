import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type KnowledgeUnitsModel = runtime.Types.Result.DefaultSelection<Prisma.$KnowledgeUnitsPayload>;
export type AggregateKnowledgeUnits = {
    _count: KnowledgeUnitsCountAggregateOutputType | null;
    _min: KnowledgeUnitsMinAggregateOutputType | null;
    _max: KnowledgeUnitsMaxAggregateOutputType | null;
};
export type KnowledgeUnitsMinAggregateOutputType = {
    id: string | null;
    subject_id: string | null;
    parent_id: string | null;
    code: string | null;
    name: string | null;
};
export type KnowledgeUnitsMaxAggregateOutputType = {
    id: string | null;
    subject_id: string | null;
    parent_id: string | null;
    code: string | null;
    name: string | null;
};
export type KnowledgeUnitsCountAggregateOutputType = {
    id: number;
    subject_id: number;
    parent_id: number;
    code: number;
    name: number;
    _all: number;
};
export type KnowledgeUnitsMinAggregateInputType = {
    id?: true;
    subject_id?: true;
    parent_id?: true;
    code?: true;
    name?: true;
};
export type KnowledgeUnitsMaxAggregateInputType = {
    id?: true;
    subject_id?: true;
    parent_id?: true;
    code?: true;
    name?: true;
};
export type KnowledgeUnitsCountAggregateInputType = {
    id?: true;
    subject_id?: true;
    parent_id?: true;
    code?: true;
    name?: true;
    _all?: true;
};
export type KnowledgeUnitsAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.KnowledgeUnitsWhereInput;
    orderBy?: Prisma.KnowledgeUnitsOrderByWithRelationInput | Prisma.KnowledgeUnitsOrderByWithRelationInput[];
    cursor?: Prisma.KnowledgeUnitsWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | KnowledgeUnitsCountAggregateInputType;
    _min?: KnowledgeUnitsMinAggregateInputType;
    _max?: KnowledgeUnitsMaxAggregateInputType;
};
export type GetKnowledgeUnitsAggregateType<T extends KnowledgeUnitsAggregateArgs> = {
    [P in keyof T & keyof AggregateKnowledgeUnits]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateKnowledgeUnits[P]> : Prisma.GetScalarType<T[P], AggregateKnowledgeUnits[P]>;
};
export type KnowledgeUnitsGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.KnowledgeUnitsWhereInput;
    orderBy?: Prisma.KnowledgeUnitsOrderByWithAggregationInput | Prisma.KnowledgeUnitsOrderByWithAggregationInput[];
    by: Prisma.KnowledgeUnitsScalarFieldEnum[] | Prisma.KnowledgeUnitsScalarFieldEnum;
    having?: Prisma.KnowledgeUnitsScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: KnowledgeUnitsCountAggregateInputType | true;
    _min?: KnowledgeUnitsMinAggregateInputType;
    _max?: KnowledgeUnitsMaxAggregateInputType;
};
export type KnowledgeUnitsGroupByOutputType = {
    id: string;
    subject_id: string;
    parent_id: string | null;
    code: string;
    name: string;
    _count: KnowledgeUnitsCountAggregateOutputType | null;
    _min: KnowledgeUnitsMinAggregateOutputType | null;
    _max: KnowledgeUnitsMaxAggregateOutputType | null;
};
export type GetKnowledgeUnitsGroupByPayload<T extends KnowledgeUnitsGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<KnowledgeUnitsGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof KnowledgeUnitsGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], KnowledgeUnitsGroupByOutputType[P]> : Prisma.GetScalarType<T[P], KnowledgeUnitsGroupByOutputType[P]>;
}>>;
export type KnowledgeUnitsWhereInput = {
    AND?: Prisma.KnowledgeUnitsWhereInput | Prisma.KnowledgeUnitsWhereInput[];
    OR?: Prisma.KnowledgeUnitsWhereInput[];
    NOT?: Prisma.KnowledgeUnitsWhereInput | Prisma.KnowledgeUnitsWhereInput[];
    id?: Prisma.UuidFilter<"KnowledgeUnits"> | string;
    subject_id?: Prisma.UuidFilter<"KnowledgeUnits"> | string;
    parent_id?: Prisma.UuidNullableFilter<"KnowledgeUnits"> | string | null;
    code?: Prisma.StringFilter<"KnowledgeUnits"> | string;
    name?: Prisma.StringFilter<"KnowledgeUnits"> | string;
    subject_id_relation?: Prisma.XOR<Prisma.SubjectsScalarRelationFilter, Prisma.SubjectsWhereInput>;
    parent_id_relation?: Prisma.XOR<Prisma.KnowledgeUnitsNullableScalarRelationFilter, Prisma.KnowledgeUnitsWhereInput> | null;
    knowledge_units_parent_id_rel?: Prisma.KnowledgeUnitsListRelationFilter;
    questions_knowledge_unit_id_rel?: Prisma.QuestionsListRelationFilter;
    selection_rule_items_knowledge_unit_id_rel?: Prisma.SelectionRuleItemsListRelationFilter;
};
export type KnowledgeUnitsOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    subject_id?: Prisma.SortOrder;
    parent_id?: Prisma.SortOrderInput | Prisma.SortOrder;
    code?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    subject_id_relation?: Prisma.SubjectsOrderByWithRelationInput;
    parent_id_relation?: Prisma.KnowledgeUnitsOrderByWithRelationInput;
    knowledge_units_parent_id_rel?: Prisma.KnowledgeUnitsOrderByRelationAggregateInput;
    questions_knowledge_unit_id_rel?: Prisma.QuestionsOrderByRelationAggregateInput;
    selection_rule_items_knowledge_unit_id_rel?: Prisma.SelectionRuleItemsOrderByRelationAggregateInput;
};
export type KnowledgeUnitsWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    subject_id_code?: Prisma.KnowledgeUnitsSubject_idCodeCompoundUniqueInput;
    AND?: Prisma.KnowledgeUnitsWhereInput | Prisma.KnowledgeUnitsWhereInput[];
    OR?: Prisma.KnowledgeUnitsWhereInput[];
    NOT?: Prisma.KnowledgeUnitsWhereInput | Prisma.KnowledgeUnitsWhereInput[];
    subject_id?: Prisma.UuidFilter<"KnowledgeUnits"> | string;
    parent_id?: Prisma.UuidNullableFilter<"KnowledgeUnits"> | string | null;
    code?: Prisma.StringFilter<"KnowledgeUnits"> | string;
    name?: Prisma.StringFilter<"KnowledgeUnits"> | string;
    subject_id_relation?: Prisma.XOR<Prisma.SubjectsScalarRelationFilter, Prisma.SubjectsWhereInput>;
    parent_id_relation?: Prisma.XOR<Prisma.KnowledgeUnitsNullableScalarRelationFilter, Prisma.KnowledgeUnitsWhereInput> | null;
    knowledge_units_parent_id_rel?: Prisma.KnowledgeUnitsListRelationFilter;
    questions_knowledge_unit_id_rel?: Prisma.QuestionsListRelationFilter;
    selection_rule_items_knowledge_unit_id_rel?: Prisma.SelectionRuleItemsListRelationFilter;
}, "id" | "subject_id_code">;
export type KnowledgeUnitsOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    subject_id?: Prisma.SortOrder;
    parent_id?: Prisma.SortOrderInput | Prisma.SortOrder;
    code?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    _count?: Prisma.KnowledgeUnitsCountOrderByAggregateInput;
    _max?: Prisma.KnowledgeUnitsMaxOrderByAggregateInput;
    _min?: Prisma.KnowledgeUnitsMinOrderByAggregateInput;
};
export type KnowledgeUnitsScalarWhereWithAggregatesInput = {
    AND?: Prisma.KnowledgeUnitsScalarWhereWithAggregatesInput | Prisma.KnowledgeUnitsScalarWhereWithAggregatesInput[];
    OR?: Prisma.KnowledgeUnitsScalarWhereWithAggregatesInput[];
    NOT?: Prisma.KnowledgeUnitsScalarWhereWithAggregatesInput | Prisma.KnowledgeUnitsScalarWhereWithAggregatesInput[];
    id?: Prisma.UuidWithAggregatesFilter<"KnowledgeUnits"> | string;
    subject_id?: Prisma.UuidWithAggregatesFilter<"KnowledgeUnits"> | string;
    parent_id?: Prisma.UuidNullableWithAggregatesFilter<"KnowledgeUnits"> | string | null;
    code?: Prisma.StringWithAggregatesFilter<"KnowledgeUnits"> | string;
    name?: Prisma.StringWithAggregatesFilter<"KnowledgeUnits"> | string;
};
export type KnowledgeUnitsCreateInput = {
    id?: string;
    code: string;
    name: string;
    subject_id_relation: Prisma.SubjectsCreateNestedOneWithoutKnowledge_units_subject_id_relInput;
    parent_id_relation?: Prisma.KnowledgeUnitsCreateNestedOneWithoutKnowledge_units_parent_id_relInput;
    knowledge_units_parent_id_rel?: Prisma.KnowledgeUnitsCreateNestedManyWithoutParent_id_relationInput;
    questions_knowledge_unit_id_rel?: Prisma.QuestionsCreateNestedManyWithoutKnowledge_unit_id_relationInput;
    selection_rule_items_knowledge_unit_id_rel?: Prisma.SelectionRuleItemsCreateNestedManyWithoutKnowledge_unit_id_relationInput;
};
export type KnowledgeUnitsUncheckedCreateInput = {
    id?: string;
    subject_id: string;
    parent_id?: string | null;
    code: string;
    name: string;
    knowledge_units_parent_id_rel?: Prisma.KnowledgeUnitsUncheckedCreateNestedManyWithoutParent_id_relationInput;
    questions_knowledge_unit_id_rel?: Prisma.QuestionsUncheckedCreateNestedManyWithoutKnowledge_unit_id_relationInput;
    selection_rule_items_knowledge_unit_id_rel?: Prisma.SelectionRuleItemsUncheckedCreateNestedManyWithoutKnowledge_unit_id_relationInput;
};
export type KnowledgeUnitsUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    subject_id_relation?: Prisma.SubjectsUpdateOneRequiredWithoutKnowledge_units_subject_id_relNestedInput;
    parent_id_relation?: Prisma.KnowledgeUnitsUpdateOneWithoutKnowledge_units_parent_id_relNestedInput;
    knowledge_units_parent_id_rel?: Prisma.KnowledgeUnitsUpdateManyWithoutParent_id_relationNestedInput;
    questions_knowledge_unit_id_rel?: Prisma.QuestionsUpdateManyWithoutKnowledge_unit_id_relationNestedInput;
    selection_rule_items_knowledge_unit_id_rel?: Prisma.SelectionRuleItemsUpdateManyWithoutKnowledge_unit_id_relationNestedInput;
};
export type KnowledgeUnitsUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    subject_id?: Prisma.StringFieldUpdateOperationsInput | string;
    parent_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    knowledge_units_parent_id_rel?: Prisma.KnowledgeUnitsUncheckedUpdateManyWithoutParent_id_relationNestedInput;
    questions_knowledge_unit_id_rel?: Prisma.QuestionsUncheckedUpdateManyWithoutKnowledge_unit_id_relationNestedInput;
    selection_rule_items_knowledge_unit_id_rel?: Prisma.SelectionRuleItemsUncheckedUpdateManyWithoutKnowledge_unit_id_relationNestedInput;
};
export type KnowledgeUnitsCreateManyInput = {
    id?: string;
    subject_id: string;
    parent_id?: string | null;
    code: string;
    name: string;
};
export type KnowledgeUnitsUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type KnowledgeUnitsUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    subject_id?: Prisma.StringFieldUpdateOperationsInput | string;
    parent_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type KnowledgeUnitsListRelationFilter = {
    every?: Prisma.KnowledgeUnitsWhereInput;
    some?: Prisma.KnowledgeUnitsWhereInput;
    none?: Prisma.KnowledgeUnitsWhereInput;
};
export type KnowledgeUnitsOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type KnowledgeUnitsNullableScalarRelationFilter = {
    is?: Prisma.KnowledgeUnitsWhereInput | null;
    isNot?: Prisma.KnowledgeUnitsWhereInput | null;
};
export type KnowledgeUnitsSubject_idCodeCompoundUniqueInput = {
    subject_id: string;
    code: string;
};
export type KnowledgeUnitsCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    subject_id?: Prisma.SortOrder;
    parent_id?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
};
export type KnowledgeUnitsMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    subject_id?: Prisma.SortOrder;
    parent_id?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
};
export type KnowledgeUnitsMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    subject_id?: Prisma.SortOrder;
    parent_id?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
};
export type KnowledgeUnitsCreateNestedManyWithoutSubject_id_relationInput = {
    create?: Prisma.XOR<Prisma.KnowledgeUnitsCreateWithoutSubject_id_relationInput, Prisma.KnowledgeUnitsUncheckedCreateWithoutSubject_id_relationInput> | Prisma.KnowledgeUnitsCreateWithoutSubject_id_relationInput[] | Prisma.KnowledgeUnitsUncheckedCreateWithoutSubject_id_relationInput[];
    connectOrCreate?: Prisma.KnowledgeUnitsCreateOrConnectWithoutSubject_id_relationInput | Prisma.KnowledgeUnitsCreateOrConnectWithoutSubject_id_relationInput[];
    createMany?: Prisma.KnowledgeUnitsCreateManySubject_id_relationInputEnvelope;
    connect?: Prisma.KnowledgeUnitsWhereUniqueInput | Prisma.KnowledgeUnitsWhereUniqueInput[];
};
export type KnowledgeUnitsUncheckedCreateNestedManyWithoutSubject_id_relationInput = {
    create?: Prisma.XOR<Prisma.KnowledgeUnitsCreateWithoutSubject_id_relationInput, Prisma.KnowledgeUnitsUncheckedCreateWithoutSubject_id_relationInput> | Prisma.KnowledgeUnitsCreateWithoutSubject_id_relationInput[] | Prisma.KnowledgeUnitsUncheckedCreateWithoutSubject_id_relationInput[];
    connectOrCreate?: Prisma.KnowledgeUnitsCreateOrConnectWithoutSubject_id_relationInput | Prisma.KnowledgeUnitsCreateOrConnectWithoutSubject_id_relationInput[];
    createMany?: Prisma.KnowledgeUnitsCreateManySubject_id_relationInputEnvelope;
    connect?: Prisma.KnowledgeUnitsWhereUniqueInput | Prisma.KnowledgeUnitsWhereUniqueInput[];
};
export type KnowledgeUnitsUpdateManyWithoutSubject_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.KnowledgeUnitsCreateWithoutSubject_id_relationInput, Prisma.KnowledgeUnitsUncheckedCreateWithoutSubject_id_relationInput> | Prisma.KnowledgeUnitsCreateWithoutSubject_id_relationInput[] | Prisma.KnowledgeUnitsUncheckedCreateWithoutSubject_id_relationInput[];
    connectOrCreate?: Prisma.KnowledgeUnitsCreateOrConnectWithoutSubject_id_relationInput | Prisma.KnowledgeUnitsCreateOrConnectWithoutSubject_id_relationInput[];
    upsert?: Prisma.KnowledgeUnitsUpsertWithWhereUniqueWithoutSubject_id_relationInput | Prisma.KnowledgeUnitsUpsertWithWhereUniqueWithoutSubject_id_relationInput[];
    createMany?: Prisma.KnowledgeUnitsCreateManySubject_id_relationInputEnvelope;
    set?: Prisma.KnowledgeUnitsWhereUniqueInput | Prisma.KnowledgeUnitsWhereUniqueInput[];
    disconnect?: Prisma.KnowledgeUnitsWhereUniqueInput | Prisma.KnowledgeUnitsWhereUniqueInput[];
    delete?: Prisma.KnowledgeUnitsWhereUniqueInput | Prisma.KnowledgeUnitsWhereUniqueInput[];
    connect?: Prisma.KnowledgeUnitsWhereUniqueInput | Prisma.KnowledgeUnitsWhereUniqueInput[];
    update?: Prisma.KnowledgeUnitsUpdateWithWhereUniqueWithoutSubject_id_relationInput | Prisma.KnowledgeUnitsUpdateWithWhereUniqueWithoutSubject_id_relationInput[];
    updateMany?: Prisma.KnowledgeUnitsUpdateManyWithWhereWithoutSubject_id_relationInput | Prisma.KnowledgeUnitsUpdateManyWithWhereWithoutSubject_id_relationInput[];
    deleteMany?: Prisma.KnowledgeUnitsScalarWhereInput | Prisma.KnowledgeUnitsScalarWhereInput[];
};
export type KnowledgeUnitsUncheckedUpdateManyWithoutSubject_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.KnowledgeUnitsCreateWithoutSubject_id_relationInput, Prisma.KnowledgeUnitsUncheckedCreateWithoutSubject_id_relationInput> | Prisma.KnowledgeUnitsCreateWithoutSubject_id_relationInput[] | Prisma.KnowledgeUnitsUncheckedCreateWithoutSubject_id_relationInput[];
    connectOrCreate?: Prisma.KnowledgeUnitsCreateOrConnectWithoutSubject_id_relationInput | Prisma.KnowledgeUnitsCreateOrConnectWithoutSubject_id_relationInput[];
    upsert?: Prisma.KnowledgeUnitsUpsertWithWhereUniqueWithoutSubject_id_relationInput | Prisma.KnowledgeUnitsUpsertWithWhereUniqueWithoutSubject_id_relationInput[];
    createMany?: Prisma.KnowledgeUnitsCreateManySubject_id_relationInputEnvelope;
    set?: Prisma.KnowledgeUnitsWhereUniqueInput | Prisma.KnowledgeUnitsWhereUniqueInput[];
    disconnect?: Prisma.KnowledgeUnitsWhereUniqueInput | Prisma.KnowledgeUnitsWhereUniqueInput[];
    delete?: Prisma.KnowledgeUnitsWhereUniqueInput | Prisma.KnowledgeUnitsWhereUniqueInput[];
    connect?: Prisma.KnowledgeUnitsWhereUniqueInput | Prisma.KnowledgeUnitsWhereUniqueInput[];
    update?: Prisma.KnowledgeUnitsUpdateWithWhereUniqueWithoutSubject_id_relationInput | Prisma.KnowledgeUnitsUpdateWithWhereUniqueWithoutSubject_id_relationInput[];
    updateMany?: Prisma.KnowledgeUnitsUpdateManyWithWhereWithoutSubject_id_relationInput | Prisma.KnowledgeUnitsUpdateManyWithWhereWithoutSubject_id_relationInput[];
    deleteMany?: Prisma.KnowledgeUnitsScalarWhereInput | Prisma.KnowledgeUnitsScalarWhereInput[];
};
export type KnowledgeUnitsCreateNestedOneWithoutKnowledge_units_parent_id_relInput = {
    create?: Prisma.XOR<Prisma.KnowledgeUnitsCreateWithoutKnowledge_units_parent_id_relInput, Prisma.KnowledgeUnitsUncheckedCreateWithoutKnowledge_units_parent_id_relInput>;
    connectOrCreate?: Prisma.KnowledgeUnitsCreateOrConnectWithoutKnowledge_units_parent_id_relInput;
    connect?: Prisma.KnowledgeUnitsWhereUniqueInput;
};
export type KnowledgeUnitsCreateNestedManyWithoutParent_id_relationInput = {
    create?: Prisma.XOR<Prisma.KnowledgeUnitsCreateWithoutParent_id_relationInput, Prisma.KnowledgeUnitsUncheckedCreateWithoutParent_id_relationInput> | Prisma.KnowledgeUnitsCreateWithoutParent_id_relationInput[] | Prisma.KnowledgeUnitsUncheckedCreateWithoutParent_id_relationInput[];
    connectOrCreate?: Prisma.KnowledgeUnitsCreateOrConnectWithoutParent_id_relationInput | Prisma.KnowledgeUnitsCreateOrConnectWithoutParent_id_relationInput[];
    createMany?: Prisma.KnowledgeUnitsCreateManyParent_id_relationInputEnvelope;
    connect?: Prisma.KnowledgeUnitsWhereUniqueInput | Prisma.KnowledgeUnitsWhereUniqueInput[];
};
export type KnowledgeUnitsUncheckedCreateNestedManyWithoutParent_id_relationInput = {
    create?: Prisma.XOR<Prisma.KnowledgeUnitsCreateWithoutParent_id_relationInput, Prisma.KnowledgeUnitsUncheckedCreateWithoutParent_id_relationInput> | Prisma.KnowledgeUnitsCreateWithoutParent_id_relationInput[] | Prisma.KnowledgeUnitsUncheckedCreateWithoutParent_id_relationInput[];
    connectOrCreate?: Prisma.KnowledgeUnitsCreateOrConnectWithoutParent_id_relationInput | Prisma.KnowledgeUnitsCreateOrConnectWithoutParent_id_relationInput[];
    createMany?: Prisma.KnowledgeUnitsCreateManyParent_id_relationInputEnvelope;
    connect?: Prisma.KnowledgeUnitsWhereUniqueInput | Prisma.KnowledgeUnitsWhereUniqueInput[];
};
export type KnowledgeUnitsUpdateOneWithoutKnowledge_units_parent_id_relNestedInput = {
    create?: Prisma.XOR<Prisma.KnowledgeUnitsCreateWithoutKnowledge_units_parent_id_relInput, Prisma.KnowledgeUnitsUncheckedCreateWithoutKnowledge_units_parent_id_relInput>;
    connectOrCreate?: Prisma.KnowledgeUnitsCreateOrConnectWithoutKnowledge_units_parent_id_relInput;
    upsert?: Prisma.KnowledgeUnitsUpsertWithoutKnowledge_units_parent_id_relInput;
    disconnect?: Prisma.KnowledgeUnitsWhereInput | boolean;
    delete?: Prisma.KnowledgeUnitsWhereInput | boolean;
    connect?: Prisma.KnowledgeUnitsWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.KnowledgeUnitsUpdateToOneWithWhereWithoutKnowledge_units_parent_id_relInput, Prisma.KnowledgeUnitsUpdateWithoutKnowledge_units_parent_id_relInput>, Prisma.KnowledgeUnitsUncheckedUpdateWithoutKnowledge_units_parent_id_relInput>;
};
export type KnowledgeUnitsUpdateManyWithoutParent_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.KnowledgeUnitsCreateWithoutParent_id_relationInput, Prisma.KnowledgeUnitsUncheckedCreateWithoutParent_id_relationInput> | Prisma.KnowledgeUnitsCreateWithoutParent_id_relationInput[] | Prisma.KnowledgeUnitsUncheckedCreateWithoutParent_id_relationInput[];
    connectOrCreate?: Prisma.KnowledgeUnitsCreateOrConnectWithoutParent_id_relationInput | Prisma.KnowledgeUnitsCreateOrConnectWithoutParent_id_relationInput[];
    upsert?: Prisma.KnowledgeUnitsUpsertWithWhereUniqueWithoutParent_id_relationInput | Prisma.KnowledgeUnitsUpsertWithWhereUniqueWithoutParent_id_relationInput[];
    createMany?: Prisma.KnowledgeUnitsCreateManyParent_id_relationInputEnvelope;
    set?: Prisma.KnowledgeUnitsWhereUniqueInput | Prisma.KnowledgeUnitsWhereUniqueInput[];
    disconnect?: Prisma.KnowledgeUnitsWhereUniqueInput | Prisma.KnowledgeUnitsWhereUniqueInput[];
    delete?: Prisma.KnowledgeUnitsWhereUniqueInput | Prisma.KnowledgeUnitsWhereUniqueInput[];
    connect?: Prisma.KnowledgeUnitsWhereUniqueInput | Prisma.KnowledgeUnitsWhereUniqueInput[];
    update?: Prisma.KnowledgeUnitsUpdateWithWhereUniqueWithoutParent_id_relationInput | Prisma.KnowledgeUnitsUpdateWithWhereUniqueWithoutParent_id_relationInput[];
    updateMany?: Prisma.KnowledgeUnitsUpdateManyWithWhereWithoutParent_id_relationInput | Prisma.KnowledgeUnitsUpdateManyWithWhereWithoutParent_id_relationInput[];
    deleteMany?: Prisma.KnowledgeUnitsScalarWhereInput | Prisma.KnowledgeUnitsScalarWhereInput[];
};
export type KnowledgeUnitsUncheckedUpdateManyWithoutParent_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.KnowledgeUnitsCreateWithoutParent_id_relationInput, Prisma.KnowledgeUnitsUncheckedCreateWithoutParent_id_relationInput> | Prisma.KnowledgeUnitsCreateWithoutParent_id_relationInput[] | Prisma.KnowledgeUnitsUncheckedCreateWithoutParent_id_relationInput[];
    connectOrCreate?: Prisma.KnowledgeUnitsCreateOrConnectWithoutParent_id_relationInput | Prisma.KnowledgeUnitsCreateOrConnectWithoutParent_id_relationInput[];
    upsert?: Prisma.KnowledgeUnitsUpsertWithWhereUniqueWithoutParent_id_relationInput | Prisma.KnowledgeUnitsUpsertWithWhereUniqueWithoutParent_id_relationInput[];
    createMany?: Prisma.KnowledgeUnitsCreateManyParent_id_relationInputEnvelope;
    set?: Prisma.KnowledgeUnitsWhereUniqueInput | Prisma.KnowledgeUnitsWhereUniqueInput[];
    disconnect?: Prisma.KnowledgeUnitsWhereUniqueInput | Prisma.KnowledgeUnitsWhereUniqueInput[];
    delete?: Prisma.KnowledgeUnitsWhereUniqueInput | Prisma.KnowledgeUnitsWhereUniqueInput[];
    connect?: Prisma.KnowledgeUnitsWhereUniqueInput | Prisma.KnowledgeUnitsWhereUniqueInput[];
    update?: Prisma.KnowledgeUnitsUpdateWithWhereUniqueWithoutParent_id_relationInput | Prisma.KnowledgeUnitsUpdateWithWhereUniqueWithoutParent_id_relationInput[];
    updateMany?: Prisma.KnowledgeUnitsUpdateManyWithWhereWithoutParent_id_relationInput | Prisma.KnowledgeUnitsUpdateManyWithWhereWithoutParent_id_relationInput[];
    deleteMany?: Prisma.KnowledgeUnitsScalarWhereInput | Prisma.KnowledgeUnitsScalarWhereInput[];
};
export type KnowledgeUnitsCreateNestedOneWithoutQuestions_knowledge_unit_id_relInput = {
    create?: Prisma.XOR<Prisma.KnowledgeUnitsCreateWithoutQuestions_knowledge_unit_id_relInput, Prisma.KnowledgeUnitsUncheckedCreateWithoutQuestions_knowledge_unit_id_relInput>;
    connectOrCreate?: Prisma.KnowledgeUnitsCreateOrConnectWithoutQuestions_knowledge_unit_id_relInput;
    connect?: Prisma.KnowledgeUnitsWhereUniqueInput;
};
export type KnowledgeUnitsUpdateOneWithoutQuestions_knowledge_unit_id_relNestedInput = {
    create?: Prisma.XOR<Prisma.KnowledgeUnitsCreateWithoutQuestions_knowledge_unit_id_relInput, Prisma.KnowledgeUnitsUncheckedCreateWithoutQuestions_knowledge_unit_id_relInput>;
    connectOrCreate?: Prisma.KnowledgeUnitsCreateOrConnectWithoutQuestions_knowledge_unit_id_relInput;
    upsert?: Prisma.KnowledgeUnitsUpsertWithoutQuestions_knowledge_unit_id_relInput;
    disconnect?: Prisma.KnowledgeUnitsWhereInput | boolean;
    delete?: Prisma.KnowledgeUnitsWhereInput | boolean;
    connect?: Prisma.KnowledgeUnitsWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.KnowledgeUnitsUpdateToOneWithWhereWithoutQuestions_knowledge_unit_id_relInput, Prisma.KnowledgeUnitsUpdateWithoutQuestions_knowledge_unit_id_relInput>, Prisma.KnowledgeUnitsUncheckedUpdateWithoutQuestions_knowledge_unit_id_relInput>;
};
export type KnowledgeUnitsCreateNestedOneWithoutSelection_rule_items_knowledge_unit_id_relInput = {
    create?: Prisma.XOR<Prisma.KnowledgeUnitsCreateWithoutSelection_rule_items_knowledge_unit_id_relInput, Prisma.KnowledgeUnitsUncheckedCreateWithoutSelection_rule_items_knowledge_unit_id_relInput>;
    connectOrCreate?: Prisma.KnowledgeUnitsCreateOrConnectWithoutSelection_rule_items_knowledge_unit_id_relInput;
    connect?: Prisma.KnowledgeUnitsWhereUniqueInput;
};
export type KnowledgeUnitsUpdateOneWithoutSelection_rule_items_knowledge_unit_id_relNestedInput = {
    create?: Prisma.XOR<Prisma.KnowledgeUnitsCreateWithoutSelection_rule_items_knowledge_unit_id_relInput, Prisma.KnowledgeUnitsUncheckedCreateWithoutSelection_rule_items_knowledge_unit_id_relInput>;
    connectOrCreate?: Prisma.KnowledgeUnitsCreateOrConnectWithoutSelection_rule_items_knowledge_unit_id_relInput;
    upsert?: Prisma.KnowledgeUnitsUpsertWithoutSelection_rule_items_knowledge_unit_id_relInput;
    disconnect?: Prisma.KnowledgeUnitsWhereInput | boolean;
    delete?: Prisma.KnowledgeUnitsWhereInput | boolean;
    connect?: Prisma.KnowledgeUnitsWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.KnowledgeUnitsUpdateToOneWithWhereWithoutSelection_rule_items_knowledge_unit_id_relInput, Prisma.KnowledgeUnitsUpdateWithoutSelection_rule_items_knowledge_unit_id_relInput>, Prisma.KnowledgeUnitsUncheckedUpdateWithoutSelection_rule_items_knowledge_unit_id_relInput>;
};
export type KnowledgeUnitsCreateWithoutSubject_id_relationInput = {
    id?: string;
    code: string;
    name: string;
    parent_id_relation?: Prisma.KnowledgeUnitsCreateNestedOneWithoutKnowledge_units_parent_id_relInput;
    knowledge_units_parent_id_rel?: Prisma.KnowledgeUnitsCreateNestedManyWithoutParent_id_relationInput;
    questions_knowledge_unit_id_rel?: Prisma.QuestionsCreateNestedManyWithoutKnowledge_unit_id_relationInput;
    selection_rule_items_knowledge_unit_id_rel?: Prisma.SelectionRuleItemsCreateNestedManyWithoutKnowledge_unit_id_relationInput;
};
export type KnowledgeUnitsUncheckedCreateWithoutSubject_id_relationInput = {
    id?: string;
    parent_id?: string | null;
    code: string;
    name: string;
    knowledge_units_parent_id_rel?: Prisma.KnowledgeUnitsUncheckedCreateNestedManyWithoutParent_id_relationInput;
    questions_knowledge_unit_id_rel?: Prisma.QuestionsUncheckedCreateNestedManyWithoutKnowledge_unit_id_relationInput;
    selection_rule_items_knowledge_unit_id_rel?: Prisma.SelectionRuleItemsUncheckedCreateNestedManyWithoutKnowledge_unit_id_relationInput;
};
export type KnowledgeUnitsCreateOrConnectWithoutSubject_id_relationInput = {
    where: Prisma.KnowledgeUnitsWhereUniqueInput;
    create: Prisma.XOR<Prisma.KnowledgeUnitsCreateWithoutSubject_id_relationInput, Prisma.KnowledgeUnitsUncheckedCreateWithoutSubject_id_relationInput>;
};
export type KnowledgeUnitsCreateManySubject_id_relationInputEnvelope = {
    data: Prisma.KnowledgeUnitsCreateManySubject_id_relationInput | Prisma.KnowledgeUnitsCreateManySubject_id_relationInput[];
    skipDuplicates?: boolean;
};
export type KnowledgeUnitsUpsertWithWhereUniqueWithoutSubject_id_relationInput = {
    where: Prisma.KnowledgeUnitsWhereUniqueInput;
    update: Prisma.XOR<Prisma.KnowledgeUnitsUpdateWithoutSubject_id_relationInput, Prisma.KnowledgeUnitsUncheckedUpdateWithoutSubject_id_relationInput>;
    create: Prisma.XOR<Prisma.KnowledgeUnitsCreateWithoutSubject_id_relationInput, Prisma.KnowledgeUnitsUncheckedCreateWithoutSubject_id_relationInput>;
};
export type KnowledgeUnitsUpdateWithWhereUniqueWithoutSubject_id_relationInput = {
    where: Prisma.KnowledgeUnitsWhereUniqueInput;
    data: Prisma.XOR<Prisma.KnowledgeUnitsUpdateWithoutSubject_id_relationInput, Prisma.KnowledgeUnitsUncheckedUpdateWithoutSubject_id_relationInput>;
};
export type KnowledgeUnitsUpdateManyWithWhereWithoutSubject_id_relationInput = {
    where: Prisma.KnowledgeUnitsScalarWhereInput;
    data: Prisma.XOR<Prisma.KnowledgeUnitsUpdateManyMutationInput, Prisma.KnowledgeUnitsUncheckedUpdateManyWithoutSubject_id_relationInput>;
};
export type KnowledgeUnitsScalarWhereInput = {
    AND?: Prisma.KnowledgeUnitsScalarWhereInput | Prisma.KnowledgeUnitsScalarWhereInput[];
    OR?: Prisma.KnowledgeUnitsScalarWhereInput[];
    NOT?: Prisma.KnowledgeUnitsScalarWhereInput | Prisma.KnowledgeUnitsScalarWhereInput[];
    id?: Prisma.UuidFilter<"KnowledgeUnits"> | string;
    subject_id?: Prisma.UuidFilter<"KnowledgeUnits"> | string;
    parent_id?: Prisma.UuidNullableFilter<"KnowledgeUnits"> | string | null;
    code?: Prisma.StringFilter<"KnowledgeUnits"> | string;
    name?: Prisma.StringFilter<"KnowledgeUnits"> | string;
};
export type KnowledgeUnitsCreateWithoutKnowledge_units_parent_id_relInput = {
    id?: string;
    code: string;
    name: string;
    subject_id_relation: Prisma.SubjectsCreateNestedOneWithoutKnowledge_units_subject_id_relInput;
    parent_id_relation?: Prisma.KnowledgeUnitsCreateNestedOneWithoutKnowledge_units_parent_id_relInput;
    questions_knowledge_unit_id_rel?: Prisma.QuestionsCreateNestedManyWithoutKnowledge_unit_id_relationInput;
    selection_rule_items_knowledge_unit_id_rel?: Prisma.SelectionRuleItemsCreateNestedManyWithoutKnowledge_unit_id_relationInput;
};
export type KnowledgeUnitsUncheckedCreateWithoutKnowledge_units_parent_id_relInput = {
    id?: string;
    subject_id: string;
    parent_id?: string | null;
    code: string;
    name: string;
    questions_knowledge_unit_id_rel?: Prisma.QuestionsUncheckedCreateNestedManyWithoutKnowledge_unit_id_relationInput;
    selection_rule_items_knowledge_unit_id_rel?: Prisma.SelectionRuleItemsUncheckedCreateNestedManyWithoutKnowledge_unit_id_relationInput;
};
export type KnowledgeUnitsCreateOrConnectWithoutKnowledge_units_parent_id_relInput = {
    where: Prisma.KnowledgeUnitsWhereUniqueInput;
    create: Prisma.XOR<Prisma.KnowledgeUnitsCreateWithoutKnowledge_units_parent_id_relInput, Prisma.KnowledgeUnitsUncheckedCreateWithoutKnowledge_units_parent_id_relInput>;
};
export type KnowledgeUnitsCreateWithoutParent_id_relationInput = {
    id?: string;
    code: string;
    name: string;
    subject_id_relation: Prisma.SubjectsCreateNestedOneWithoutKnowledge_units_subject_id_relInput;
    knowledge_units_parent_id_rel?: Prisma.KnowledgeUnitsCreateNestedManyWithoutParent_id_relationInput;
    questions_knowledge_unit_id_rel?: Prisma.QuestionsCreateNestedManyWithoutKnowledge_unit_id_relationInput;
    selection_rule_items_knowledge_unit_id_rel?: Prisma.SelectionRuleItemsCreateNestedManyWithoutKnowledge_unit_id_relationInput;
};
export type KnowledgeUnitsUncheckedCreateWithoutParent_id_relationInput = {
    id?: string;
    subject_id: string;
    code: string;
    name: string;
    knowledge_units_parent_id_rel?: Prisma.KnowledgeUnitsUncheckedCreateNestedManyWithoutParent_id_relationInput;
    questions_knowledge_unit_id_rel?: Prisma.QuestionsUncheckedCreateNestedManyWithoutKnowledge_unit_id_relationInput;
    selection_rule_items_knowledge_unit_id_rel?: Prisma.SelectionRuleItemsUncheckedCreateNestedManyWithoutKnowledge_unit_id_relationInput;
};
export type KnowledgeUnitsCreateOrConnectWithoutParent_id_relationInput = {
    where: Prisma.KnowledgeUnitsWhereUniqueInput;
    create: Prisma.XOR<Prisma.KnowledgeUnitsCreateWithoutParent_id_relationInput, Prisma.KnowledgeUnitsUncheckedCreateWithoutParent_id_relationInput>;
};
export type KnowledgeUnitsCreateManyParent_id_relationInputEnvelope = {
    data: Prisma.KnowledgeUnitsCreateManyParent_id_relationInput | Prisma.KnowledgeUnitsCreateManyParent_id_relationInput[];
    skipDuplicates?: boolean;
};
export type KnowledgeUnitsUpsertWithoutKnowledge_units_parent_id_relInput = {
    update: Prisma.XOR<Prisma.KnowledgeUnitsUpdateWithoutKnowledge_units_parent_id_relInput, Prisma.KnowledgeUnitsUncheckedUpdateWithoutKnowledge_units_parent_id_relInput>;
    create: Prisma.XOR<Prisma.KnowledgeUnitsCreateWithoutKnowledge_units_parent_id_relInput, Prisma.KnowledgeUnitsUncheckedCreateWithoutKnowledge_units_parent_id_relInput>;
    where?: Prisma.KnowledgeUnitsWhereInput;
};
export type KnowledgeUnitsUpdateToOneWithWhereWithoutKnowledge_units_parent_id_relInput = {
    where?: Prisma.KnowledgeUnitsWhereInput;
    data: Prisma.XOR<Prisma.KnowledgeUnitsUpdateWithoutKnowledge_units_parent_id_relInput, Prisma.KnowledgeUnitsUncheckedUpdateWithoutKnowledge_units_parent_id_relInput>;
};
export type KnowledgeUnitsUpdateWithoutKnowledge_units_parent_id_relInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    subject_id_relation?: Prisma.SubjectsUpdateOneRequiredWithoutKnowledge_units_subject_id_relNestedInput;
    parent_id_relation?: Prisma.KnowledgeUnitsUpdateOneWithoutKnowledge_units_parent_id_relNestedInput;
    questions_knowledge_unit_id_rel?: Prisma.QuestionsUpdateManyWithoutKnowledge_unit_id_relationNestedInput;
    selection_rule_items_knowledge_unit_id_rel?: Prisma.SelectionRuleItemsUpdateManyWithoutKnowledge_unit_id_relationNestedInput;
};
export type KnowledgeUnitsUncheckedUpdateWithoutKnowledge_units_parent_id_relInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    subject_id?: Prisma.StringFieldUpdateOperationsInput | string;
    parent_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    questions_knowledge_unit_id_rel?: Prisma.QuestionsUncheckedUpdateManyWithoutKnowledge_unit_id_relationNestedInput;
    selection_rule_items_knowledge_unit_id_rel?: Prisma.SelectionRuleItemsUncheckedUpdateManyWithoutKnowledge_unit_id_relationNestedInput;
};
export type KnowledgeUnitsUpsertWithWhereUniqueWithoutParent_id_relationInput = {
    where: Prisma.KnowledgeUnitsWhereUniqueInput;
    update: Prisma.XOR<Prisma.KnowledgeUnitsUpdateWithoutParent_id_relationInput, Prisma.KnowledgeUnitsUncheckedUpdateWithoutParent_id_relationInput>;
    create: Prisma.XOR<Prisma.KnowledgeUnitsCreateWithoutParent_id_relationInput, Prisma.KnowledgeUnitsUncheckedCreateWithoutParent_id_relationInput>;
};
export type KnowledgeUnitsUpdateWithWhereUniqueWithoutParent_id_relationInput = {
    where: Prisma.KnowledgeUnitsWhereUniqueInput;
    data: Prisma.XOR<Prisma.KnowledgeUnitsUpdateWithoutParent_id_relationInput, Prisma.KnowledgeUnitsUncheckedUpdateWithoutParent_id_relationInput>;
};
export type KnowledgeUnitsUpdateManyWithWhereWithoutParent_id_relationInput = {
    where: Prisma.KnowledgeUnitsScalarWhereInput;
    data: Prisma.XOR<Prisma.KnowledgeUnitsUpdateManyMutationInput, Prisma.KnowledgeUnitsUncheckedUpdateManyWithoutParent_id_relationInput>;
};
export type KnowledgeUnitsCreateWithoutQuestions_knowledge_unit_id_relInput = {
    id?: string;
    code: string;
    name: string;
    subject_id_relation: Prisma.SubjectsCreateNestedOneWithoutKnowledge_units_subject_id_relInput;
    parent_id_relation?: Prisma.KnowledgeUnitsCreateNestedOneWithoutKnowledge_units_parent_id_relInput;
    knowledge_units_parent_id_rel?: Prisma.KnowledgeUnitsCreateNestedManyWithoutParent_id_relationInput;
    selection_rule_items_knowledge_unit_id_rel?: Prisma.SelectionRuleItemsCreateNestedManyWithoutKnowledge_unit_id_relationInput;
};
export type KnowledgeUnitsUncheckedCreateWithoutQuestions_knowledge_unit_id_relInput = {
    id?: string;
    subject_id: string;
    parent_id?: string | null;
    code: string;
    name: string;
    knowledge_units_parent_id_rel?: Prisma.KnowledgeUnitsUncheckedCreateNestedManyWithoutParent_id_relationInput;
    selection_rule_items_knowledge_unit_id_rel?: Prisma.SelectionRuleItemsUncheckedCreateNestedManyWithoutKnowledge_unit_id_relationInput;
};
export type KnowledgeUnitsCreateOrConnectWithoutQuestions_knowledge_unit_id_relInput = {
    where: Prisma.KnowledgeUnitsWhereUniqueInput;
    create: Prisma.XOR<Prisma.KnowledgeUnitsCreateWithoutQuestions_knowledge_unit_id_relInput, Prisma.KnowledgeUnitsUncheckedCreateWithoutQuestions_knowledge_unit_id_relInput>;
};
export type KnowledgeUnitsUpsertWithoutQuestions_knowledge_unit_id_relInput = {
    update: Prisma.XOR<Prisma.KnowledgeUnitsUpdateWithoutQuestions_knowledge_unit_id_relInput, Prisma.KnowledgeUnitsUncheckedUpdateWithoutQuestions_knowledge_unit_id_relInput>;
    create: Prisma.XOR<Prisma.KnowledgeUnitsCreateWithoutQuestions_knowledge_unit_id_relInput, Prisma.KnowledgeUnitsUncheckedCreateWithoutQuestions_knowledge_unit_id_relInput>;
    where?: Prisma.KnowledgeUnitsWhereInput;
};
export type KnowledgeUnitsUpdateToOneWithWhereWithoutQuestions_knowledge_unit_id_relInput = {
    where?: Prisma.KnowledgeUnitsWhereInput;
    data: Prisma.XOR<Prisma.KnowledgeUnitsUpdateWithoutQuestions_knowledge_unit_id_relInput, Prisma.KnowledgeUnitsUncheckedUpdateWithoutQuestions_knowledge_unit_id_relInput>;
};
export type KnowledgeUnitsUpdateWithoutQuestions_knowledge_unit_id_relInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    subject_id_relation?: Prisma.SubjectsUpdateOneRequiredWithoutKnowledge_units_subject_id_relNestedInput;
    parent_id_relation?: Prisma.KnowledgeUnitsUpdateOneWithoutKnowledge_units_parent_id_relNestedInput;
    knowledge_units_parent_id_rel?: Prisma.KnowledgeUnitsUpdateManyWithoutParent_id_relationNestedInput;
    selection_rule_items_knowledge_unit_id_rel?: Prisma.SelectionRuleItemsUpdateManyWithoutKnowledge_unit_id_relationNestedInput;
};
export type KnowledgeUnitsUncheckedUpdateWithoutQuestions_knowledge_unit_id_relInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    subject_id?: Prisma.StringFieldUpdateOperationsInput | string;
    parent_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    knowledge_units_parent_id_rel?: Prisma.KnowledgeUnitsUncheckedUpdateManyWithoutParent_id_relationNestedInput;
    selection_rule_items_knowledge_unit_id_rel?: Prisma.SelectionRuleItemsUncheckedUpdateManyWithoutKnowledge_unit_id_relationNestedInput;
};
export type KnowledgeUnitsCreateWithoutSelection_rule_items_knowledge_unit_id_relInput = {
    id?: string;
    code: string;
    name: string;
    subject_id_relation: Prisma.SubjectsCreateNestedOneWithoutKnowledge_units_subject_id_relInput;
    parent_id_relation?: Prisma.KnowledgeUnitsCreateNestedOneWithoutKnowledge_units_parent_id_relInput;
    knowledge_units_parent_id_rel?: Prisma.KnowledgeUnitsCreateNestedManyWithoutParent_id_relationInput;
    questions_knowledge_unit_id_rel?: Prisma.QuestionsCreateNestedManyWithoutKnowledge_unit_id_relationInput;
};
export type KnowledgeUnitsUncheckedCreateWithoutSelection_rule_items_knowledge_unit_id_relInput = {
    id?: string;
    subject_id: string;
    parent_id?: string | null;
    code: string;
    name: string;
    knowledge_units_parent_id_rel?: Prisma.KnowledgeUnitsUncheckedCreateNestedManyWithoutParent_id_relationInput;
    questions_knowledge_unit_id_rel?: Prisma.QuestionsUncheckedCreateNestedManyWithoutKnowledge_unit_id_relationInput;
};
export type KnowledgeUnitsCreateOrConnectWithoutSelection_rule_items_knowledge_unit_id_relInput = {
    where: Prisma.KnowledgeUnitsWhereUniqueInput;
    create: Prisma.XOR<Prisma.KnowledgeUnitsCreateWithoutSelection_rule_items_knowledge_unit_id_relInput, Prisma.KnowledgeUnitsUncheckedCreateWithoutSelection_rule_items_knowledge_unit_id_relInput>;
};
export type KnowledgeUnitsUpsertWithoutSelection_rule_items_knowledge_unit_id_relInput = {
    update: Prisma.XOR<Prisma.KnowledgeUnitsUpdateWithoutSelection_rule_items_knowledge_unit_id_relInput, Prisma.KnowledgeUnitsUncheckedUpdateWithoutSelection_rule_items_knowledge_unit_id_relInput>;
    create: Prisma.XOR<Prisma.KnowledgeUnitsCreateWithoutSelection_rule_items_knowledge_unit_id_relInput, Prisma.KnowledgeUnitsUncheckedCreateWithoutSelection_rule_items_knowledge_unit_id_relInput>;
    where?: Prisma.KnowledgeUnitsWhereInput;
};
export type KnowledgeUnitsUpdateToOneWithWhereWithoutSelection_rule_items_knowledge_unit_id_relInput = {
    where?: Prisma.KnowledgeUnitsWhereInput;
    data: Prisma.XOR<Prisma.KnowledgeUnitsUpdateWithoutSelection_rule_items_knowledge_unit_id_relInput, Prisma.KnowledgeUnitsUncheckedUpdateWithoutSelection_rule_items_knowledge_unit_id_relInput>;
};
export type KnowledgeUnitsUpdateWithoutSelection_rule_items_knowledge_unit_id_relInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    subject_id_relation?: Prisma.SubjectsUpdateOneRequiredWithoutKnowledge_units_subject_id_relNestedInput;
    parent_id_relation?: Prisma.KnowledgeUnitsUpdateOneWithoutKnowledge_units_parent_id_relNestedInput;
    knowledge_units_parent_id_rel?: Prisma.KnowledgeUnitsUpdateManyWithoutParent_id_relationNestedInput;
    questions_knowledge_unit_id_rel?: Prisma.QuestionsUpdateManyWithoutKnowledge_unit_id_relationNestedInput;
};
export type KnowledgeUnitsUncheckedUpdateWithoutSelection_rule_items_knowledge_unit_id_relInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    subject_id?: Prisma.StringFieldUpdateOperationsInput | string;
    parent_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    knowledge_units_parent_id_rel?: Prisma.KnowledgeUnitsUncheckedUpdateManyWithoutParent_id_relationNestedInput;
    questions_knowledge_unit_id_rel?: Prisma.QuestionsUncheckedUpdateManyWithoutKnowledge_unit_id_relationNestedInput;
};
export type KnowledgeUnitsCreateManySubject_id_relationInput = {
    id?: string;
    parent_id?: string | null;
    code: string;
    name: string;
};
export type KnowledgeUnitsUpdateWithoutSubject_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    parent_id_relation?: Prisma.KnowledgeUnitsUpdateOneWithoutKnowledge_units_parent_id_relNestedInput;
    knowledge_units_parent_id_rel?: Prisma.KnowledgeUnitsUpdateManyWithoutParent_id_relationNestedInput;
    questions_knowledge_unit_id_rel?: Prisma.QuestionsUpdateManyWithoutKnowledge_unit_id_relationNestedInput;
    selection_rule_items_knowledge_unit_id_rel?: Prisma.SelectionRuleItemsUpdateManyWithoutKnowledge_unit_id_relationNestedInput;
};
export type KnowledgeUnitsUncheckedUpdateWithoutSubject_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    parent_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    knowledge_units_parent_id_rel?: Prisma.KnowledgeUnitsUncheckedUpdateManyWithoutParent_id_relationNestedInput;
    questions_knowledge_unit_id_rel?: Prisma.QuestionsUncheckedUpdateManyWithoutKnowledge_unit_id_relationNestedInput;
    selection_rule_items_knowledge_unit_id_rel?: Prisma.SelectionRuleItemsUncheckedUpdateManyWithoutKnowledge_unit_id_relationNestedInput;
};
export type KnowledgeUnitsUncheckedUpdateManyWithoutSubject_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    parent_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type KnowledgeUnitsCreateManyParent_id_relationInput = {
    id?: string;
    subject_id: string;
    code: string;
    name: string;
};
export type KnowledgeUnitsUpdateWithoutParent_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    subject_id_relation?: Prisma.SubjectsUpdateOneRequiredWithoutKnowledge_units_subject_id_relNestedInput;
    knowledge_units_parent_id_rel?: Prisma.KnowledgeUnitsUpdateManyWithoutParent_id_relationNestedInput;
    questions_knowledge_unit_id_rel?: Prisma.QuestionsUpdateManyWithoutKnowledge_unit_id_relationNestedInput;
    selection_rule_items_knowledge_unit_id_rel?: Prisma.SelectionRuleItemsUpdateManyWithoutKnowledge_unit_id_relationNestedInput;
};
export type KnowledgeUnitsUncheckedUpdateWithoutParent_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    subject_id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    knowledge_units_parent_id_rel?: Prisma.KnowledgeUnitsUncheckedUpdateManyWithoutParent_id_relationNestedInput;
    questions_knowledge_unit_id_rel?: Prisma.QuestionsUncheckedUpdateManyWithoutKnowledge_unit_id_relationNestedInput;
    selection_rule_items_knowledge_unit_id_rel?: Prisma.SelectionRuleItemsUncheckedUpdateManyWithoutKnowledge_unit_id_relationNestedInput;
};
export type KnowledgeUnitsUncheckedUpdateManyWithoutParent_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    subject_id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type KnowledgeUnitsCountOutputType = {
    knowledge_units_parent_id_rel: number;
    questions_knowledge_unit_id_rel: number;
    selection_rule_items_knowledge_unit_id_rel: number;
};
export type KnowledgeUnitsCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    knowledge_units_parent_id_rel?: boolean | KnowledgeUnitsCountOutputTypeCountKnowledge_units_parent_id_relArgs;
    questions_knowledge_unit_id_rel?: boolean | KnowledgeUnitsCountOutputTypeCountQuestions_knowledge_unit_id_relArgs;
    selection_rule_items_knowledge_unit_id_rel?: boolean | KnowledgeUnitsCountOutputTypeCountSelection_rule_items_knowledge_unit_id_relArgs;
};
export type KnowledgeUnitsCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.KnowledgeUnitsCountOutputTypeSelect<ExtArgs> | null;
};
export type KnowledgeUnitsCountOutputTypeCountKnowledge_units_parent_id_relArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.KnowledgeUnitsWhereInput;
};
export type KnowledgeUnitsCountOutputTypeCountQuestions_knowledge_unit_id_relArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.QuestionsWhereInput;
};
export type KnowledgeUnitsCountOutputTypeCountSelection_rule_items_knowledge_unit_id_relArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SelectionRuleItemsWhereInput;
};
export type KnowledgeUnitsSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    subject_id?: boolean;
    parent_id?: boolean;
    code?: boolean;
    name?: boolean;
    subject_id_relation?: boolean | Prisma.SubjectsDefaultArgs<ExtArgs>;
    parent_id_relation?: boolean | Prisma.KnowledgeUnits$parent_id_relationArgs<ExtArgs>;
    knowledge_units_parent_id_rel?: boolean | Prisma.KnowledgeUnits$knowledge_units_parent_id_relArgs<ExtArgs>;
    questions_knowledge_unit_id_rel?: boolean | Prisma.KnowledgeUnits$questions_knowledge_unit_id_relArgs<ExtArgs>;
    selection_rule_items_knowledge_unit_id_rel?: boolean | Prisma.KnowledgeUnits$selection_rule_items_knowledge_unit_id_relArgs<ExtArgs>;
    _count?: boolean | Prisma.KnowledgeUnitsCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["knowledgeUnits"]>;
export type KnowledgeUnitsSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    subject_id?: boolean;
    parent_id?: boolean;
    code?: boolean;
    name?: boolean;
    subject_id_relation?: boolean | Prisma.SubjectsDefaultArgs<ExtArgs>;
    parent_id_relation?: boolean | Prisma.KnowledgeUnits$parent_id_relationArgs<ExtArgs>;
}, ExtArgs["result"]["knowledgeUnits"]>;
export type KnowledgeUnitsSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    subject_id?: boolean;
    parent_id?: boolean;
    code?: boolean;
    name?: boolean;
    subject_id_relation?: boolean | Prisma.SubjectsDefaultArgs<ExtArgs>;
    parent_id_relation?: boolean | Prisma.KnowledgeUnits$parent_id_relationArgs<ExtArgs>;
}, ExtArgs["result"]["knowledgeUnits"]>;
export type KnowledgeUnitsSelectScalar = {
    id?: boolean;
    subject_id?: boolean;
    parent_id?: boolean;
    code?: boolean;
    name?: boolean;
};
export type KnowledgeUnitsOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "subject_id" | "parent_id" | "code" | "name", ExtArgs["result"]["knowledgeUnits"]>;
export type KnowledgeUnitsInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    subject_id_relation?: boolean | Prisma.SubjectsDefaultArgs<ExtArgs>;
    parent_id_relation?: boolean | Prisma.KnowledgeUnits$parent_id_relationArgs<ExtArgs>;
    knowledge_units_parent_id_rel?: boolean | Prisma.KnowledgeUnits$knowledge_units_parent_id_relArgs<ExtArgs>;
    questions_knowledge_unit_id_rel?: boolean | Prisma.KnowledgeUnits$questions_knowledge_unit_id_relArgs<ExtArgs>;
    selection_rule_items_knowledge_unit_id_rel?: boolean | Prisma.KnowledgeUnits$selection_rule_items_knowledge_unit_id_relArgs<ExtArgs>;
    _count?: boolean | Prisma.KnowledgeUnitsCountOutputTypeDefaultArgs<ExtArgs>;
};
export type KnowledgeUnitsIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    subject_id_relation?: boolean | Prisma.SubjectsDefaultArgs<ExtArgs>;
    parent_id_relation?: boolean | Prisma.KnowledgeUnits$parent_id_relationArgs<ExtArgs>;
};
export type KnowledgeUnitsIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    subject_id_relation?: boolean | Prisma.SubjectsDefaultArgs<ExtArgs>;
    parent_id_relation?: boolean | Prisma.KnowledgeUnits$parent_id_relationArgs<ExtArgs>;
};
export type $KnowledgeUnitsPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "KnowledgeUnits";
    objects: {
        subject_id_relation: Prisma.$SubjectsPayload<ExtArgs>;
        parent_id_relation: Prisma.$KnowledgeUnitsPayload<ExtArgs> | null;
        knowledge_units_parent_id_rel: Prisma.$KnowledgeUnitsPayload<ExtArgs>[];
        questions_knowledge_unit_id_rel: Prisma.$QuestionsPayload<ExtArgs>[];
        selection_rule_items_knowledge_unit_id_rel: Prisma.$SelectionRuleItemsPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        subject_id: string;
        parent_id: string | null;
        code: string;
        name: string;
    }, ExtArgs["result"]["knowledgeUnits"]>;
    composites: {};
};
export type KnowledgeUnitsGetPayload<S extends boolean | null | undefined | KnowledgeUnitsDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$KnowledgeUnitsPayload, S>;
export type KnowledgeUnitsCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<KnowledgeUnitsFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: KnowledgeUnitsCountAggregateInputType | true;
};
export interface KnowledgeUnitsDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['KnowledgeUnits'];
        meta: {
            name: 'KnowledgeUnits';
        };
    };
    findUnique<T extends KnowledgeUnitsFindUniqueArgs>(args: Prisma.SelectSubset<T, KnowledgeUnitsFindUniqueArgs<ExtArgs>>): Prisma.Prisma__KnowledgeUnitsClient<runtime.Types.Result.GetResult<Prisma.$KnowledgeUnitsPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends KnowledgeUnitsFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, KnowledgeUnitsFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__KnowledgeUnitsClient<runtime.Types.Result.GetResult<Prisma.$KnowledgeUnitsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends KnowledgeUnitsFindFirstArgs>(args?: Prisma.SelectSubset<T, KnowledgeUnitsFindFirstArgs<ExtArgs>>): Prisma.Prisma__KnowledgeUnitsClient<runtime.Types.Result.GetResult<Prisma.$KnowledgeUnitsPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends KnowledgeUnitsFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, KnowledgeUnitsFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__KnowledgeUnitsClient<runtime.Types.Result.GetResult<Prisma.$KnowledgeUnitsPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends KnowledgeUnitsFindManyArgs>(args?: Prisma.SelectSubset<T, KnowledgeUnitsFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$KnowledgeUnitsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends KnowledgeUnitsCreateArgs>(args: Prisma.SelectSubset<T, KnowledgeUnitsCreateArgs<ExtArgs>>): Prisma.Prisma__KnowledgeUnitsClient<runtime.Types.Result.GetResult<Prisma.$KnowledgeUnitsPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends KnowledgeUnitsCreateManyArgs>(args?: Prisma.SelectSubset<T, KnowledgeUnitsCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends KnowledgeUnitsCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, KnowledgeUnitsCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$KnowledgeUnitsPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends KnowledgeUnitsDeleteArgs>(args: Prisma.SelectSubset<T, KnowledgeUnitsDeleteArgs<ExtArgs>>): Prisma.Prisma__KnowledgeUnitsClient<runtime.Types.Result.GetResult<Prisma.$KnowledgeUnitsPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends KnowledgeUnitsUpdateArgs>(args: Prisma.SelectSubset<T, KnowledgeUnitsUpdateArgs<ExtArgs>>): Prisma.Prisma__KnowledgeUnitsClient<runtime.Types.Result.GetResult<Prisma.$KnowledgeUnitsPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends KnowledgeUnitsDeleteManyArgs>(args?: Prisma.SelectSubset<T, KnowledgeUnitsDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends KnowledgeUnitsUpdateManyArgs>(args: Prisma.SelectSubset<T, KnowledgeUnitsUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends KnowledgeUnitsUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, KnowledgeUnitsUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$KnowledgeUnitsPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends KnowledgeUnitsUpsertArgs>(args: Prisma.SelectSubset<T, KnowledgeUnitsUpsertArgs<ExtArgs>>): Prisma.Prisma__KnowledgeUnitsClient<runtime.Types.Result.GetResult<Prisma.$KnowledgeUnitsPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends KnowledgeUnitsCountArgs>(args?: Prisma.Subset<T, KnowledgeUnitsCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], KnowledgeUnitsCountAggregateOutputType> : number>;
    aggregate<T extends KnowledgeUnitsAggregateArgs>(args: Prisma.Subset<T, KnowledgeUnitsAggregateArgs>): Prisma.PrismaPromise<GetKnowledgeUnitsAggregateType<T>>;
    groupBy<T extends KnowledgeUnitsGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: KnowledgeUnitsGroupByArgs['orderBy'];
    } : {
        orderBy?: KnowledgeUnitsGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, KnowledgeUnitsGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetKnowledgeUnitsGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: KnowledgeUnitsFieldRefs;
}
export interface Prisma__KnowledgeUnitsClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    subject_id_relation<T extends Prisma.SubjectsDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.SubjectsDefaultArgs<ExtArgs>>): Prisma.Prisma__SubjectsClient<runtime.Types.Result.GetResult<Prisma.$SubjectsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    parent_id_relation<T extends Prisma.KnowledgeUnits$parent_id_relationArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.KnowledgeUnits$parent_id_relationArgs<ExtArgs>>): Prisma.Prisma__KnowledgeUnitsClient<runtime.Types.Result.GetResult<Prisma.$KnowledgeUnitsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    knowledge_units_parent_id_rel<T extends Prisma.KnowledgeUnits$knowledge_units_parent_id_relArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.KnowledgeUnits$knowledge_units_parent_id_relArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$KnowledgeUnitsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    questions_knowledge_unit_id_rel<T extends Prisma.KnowledgeUnits$questions_knowledge_unit_id_relArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.KnowledgeUnits$questions_knowledge_unit_id_relArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$QuestionsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    selection_rule_items_knowledge_unit_id_rel<T extends Prisma.KnowledgeUnits$selection_rule_items_knowledge_unit_id_relArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.KnowledgeUnits$selection_rule_items_knowledge_unit_id_relArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SelectionRuleItemsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface KnowledgeUnitsFieldRefs {
    readonly id: Prisma.FieldRef<"KnowledgeUnits", 'String'>;
    readonly subject_id: Prisma.FieldRef<"KnowledgeUnits", 'String'>;
    readonly parent_id: Prisma.FieldRef<"KnowledgeUnits", 'String'>;
    readonly code: Prisma.FieldRef<"KnowledgeUnits", 'String'>;
    readonly name: Prisma.FieldRef<"KnowledgeUnits", 'String'>;
}
export type KnowledgeUnitsFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.KnowledgeUnitsSelect<ExtArgs> | null;
    omit?: Prisma.KnowledgeUnitsOmit<ExtArgs> | null;
    include?: Prisma.KnowledgeUnitsInclude<ExtArgs> | null;
    where: Prisma.KnowledgeUnitsWhereUniqueInput;
};
export type KnowledgeUnitsFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.KnowledgeUnitsSelect<ExtArgs> | null;
    omit?: Prisma.KnowledgeUnitsOmit<ExtArgs> | null;
    include?: Prisma.KnowledgeUnitsInclude<ExtArgs> | null;
    where: Prisma.KnowledgeUnitsWhereUniqueInput;
};
export type KnowledgeUnitsFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.KnowledgeUnitsSelect<ExtArgs> | null;
    omit?: Prisma.KnowledgeUnitsOmit<ExtArgs> | null;
    include?: Prisma.KnowledgeUnitsInclude<ExtArgs> | null;
    where?: Prisma.KnowledgeUnitsWhereInput;
    orderBy?: Prisma.KnowledgeUnitsOrderByWithRelationInput | Prisma.KnowledgeUnitsOrderByWithRelationInput[];
    cursor?: Prisma.KnowledgeUnitsWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.KnowledgeUnitsScalarFieldEnum | Prisma.KnowledgeUnitsScalarFieldEnum[];
};
export type KnowledgeUnitsFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.KnowledgeUnitsSelect<ExtArgs> | null;
    omit?: Prisma.KnowledgeUnitsOmit<ExtArgs> | null;
    include?: Prisma.KnowledgeUnitsInclude<ExtArgs> | null;
    where?: Prisma.KnowledgeUnitsWhereInput;
    orderBy?: Prisma.KnowledgeUnitsOrderByWithRelationInput | Prisma.KnowledgeUnitsOrderByWithRelationInput[];
    cursor?: Prisma.KnowledgeUnitsWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.KnowledgeUnitsScalarFieldEnum | Prisma.KnowledgeUnitsScalarFieldEnum[];
};
export type KnowledgeUnitsFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.KnowledgeUnitsSelect<ExtArgs> | null;
    omit?: Prisma.KnowledgeUnitsOmit<ExtArgs> | null;
    include?: Prisma.KnowledgeUnitsInclude<ExtArgs> | null;
    where?: Prisma.KnowledgeUnitsWhereInput;
    orderBy?: Prisma.KnowledgeUnitsOrderByWithRelationInput | Prisma.KnowledgeUnitsOrderByWithRelationInput[];
    cursor?: Prisma.KnowledgeUnitsWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.KnowledgeUnitsScalarFieldEnum | Prisma.KnowledgeUnitsScalarFieldEnum[];
};
export type KnowledgeUnitsCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.KnowledgeUnitsSelect<ExtArgs> | null;
    omit?: Prisma.KnowledgeUnitsOmit<ExtArgs> | null;
    include?: Prisma.KnowledgeUnitsInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.KnowledgeUnitsCreateInput, Prisma.KnowledgeUnitsUncheckedCreateInput>;
};
export type KnowledgeUnitsCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.KnowledgeUnitsCreateManyInput | Prisma.KnowledgeUnitsCreateManyInput[];
    skipDuplicates?: boolean;
};
export type KnowledgeUnitsCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.KnowledgeUnitsSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.KnowledgeUnitsOmit<ExtArgs> | null;
    data: Prisma.KnowledgeUnitsCreateManyInput | Prisma.KnowledgeUnitsCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.KnowledgeUnitsIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type KnowledgeUnitsUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.KnowledgeUnitsSelect<ExtArgs> | null;
    omit?: Prisma.KnowledgeUnitsOmit<ExtArgs> | null;
    include?: Prisma.KnowledgeUnitsInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.KnowledgeUnitsUpdateInput, Prisma.KnowledgeUnitsUncheckedUpdateInput>;
    where: Prisma.KnowledgeUnitsWhereUniqueInput;
};
export type KnowledgeUnitsUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.KnowledgeUnitsUpdateManyMutationInput, Prisma.KnowledgeUnitsUncheckedUpdateManyInput>;
    where?: Prisma.KnowledgeUnitsWhereInput;
    limit?: number;
};
export type KnowledgeUnitsUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.KnowledgeUnitsSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.KnowledgeUnitsOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.KnowledgeUnitsUpdateManyMutationInput, Prisma.KnowledgeUnitsUncheckedUpdateManyInput>;
    where?: Prisma.KnowledgeUnitsWhereInput;
    limit?: number;
    include?: Prisma.KnowledgeUnitsIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type KnowledgeUnitsUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.KnowledgeUnitsSelect<ExtArgs> | null;
    omit?: Prisma.KnowledgeUnitsOmit<ExtArgs> | null;
    include?: Prisma.KnowledgeUnitsInclude<ExtArgs> | null;
    where: Prisma.KnowledgeUnitsWhereUniqueInput;
    create: Prisma.XOR<Prisma.KnowledgeUnitsCreateInput, Prisma.KnowledgeUnitsUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.KnowledgeUnitsUpdateInput, Prisma.KnowledgeUnitsUncheckedUpdateInput>;
};
export type KnowledgeUnitsDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.KnowledgeUnitsSelect<ExtArgs> | null;
    omit?: Prisma.KnowledgeUnitsOmit<ExtArgs> | null;
    include?: Prisma.KnowledgeUnitsInclude<ExtArgs> | null;
    where: Prisma.KnowledgeUnitsWhereUniqueInput;
};
export type KnowledgeUnitsDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.KnowledgeUnitsWhereInput;
    limit?: number;
};
export type KnowledgeUnits$parent_id_relationArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.KnowledgeUnitsSelect<ExtArgs> | null;
    omit?: Prisma.KnowledgeUnitsOmit<ExtArgs> | null;
    include?: Prisma.KnowledgeUnitsInclude<ExtArgs> | null;
    where?: Prisma.KnowledgeUnitsWhereInput;
};
export type KnowledgeUnits$knowledge_units_parent_id_relArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.KnowledgeUnitsSelect<ExtArgs> | null;
    omit?: Prisma.KnowledgeUnitsOmit<ExtArgs> | null;
    include?: Prisma.KnowledgeUnitsInclude<ExtArgs> | null;
    where?: Prisma.KnowledgeUnitsWhereInput;
    orderBy?: Prisma.KnowledgeUnitsOrderByWithRelationInput | Prisma.KnowledgeUnitsOrderByWithRelationInput[];
    cursor?: Prisma.KnowledgeUnitsWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.KnowledgeUnitsScalarFieldEnum | Prisma.KnowledgeUnitsScalarFieldEnum[];
};
export type KnowledgeUnits$questions_knowledge_unit_id_relArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type KnowledgeUnits$selection_rule_items_knowledge_unit_id_relArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type KnowledgeUnitsDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.KnowledgeUnitsSelect<ExtArgs> | null;
    omit?: Prisma.KnowledgeUnitsOmit<ExtArgs> | null;
    include?: Prisma.KnowledgeUnitsInclude<ExtArgs> | null;
};
