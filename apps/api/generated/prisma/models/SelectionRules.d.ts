import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums.js";
import type * as Prisma from "../internal/prismaNamespace.js";
export type SelectionRulesModel = runtime.Types.Result.DefaultSelection<Prisma.$SelectionRulesPayload>;
export type AggregateSelectionRules = {
    _count: SelectionRulesCountAggregateOutputType | null;
    _min: SelectionRulesMinAggregateOutputType | null;
    _max: SelectionRulesMaxAggregateOutputType | null;
};
export type SelectionRulesMinAggregateOutputType = {
    id: string | null;
    subject_id: string | null;
    name: string | null;
    status: $Enums.SelectionRuleStatus | null;
    proposed_by: string | null;
    published_by: string | null;
};
export type SelectionRulesMaxAggregateOutputType = {
    id: string | null;
    subject_id: string | null;
    name: string | null;
    status: $Enums.SelectionRuleStatus | null;
    proposed_by: string | null;
    published_by: string | null;
};
export type SelectionRulesCountAggregateOutputType = {
    id: number;
    subject_id: number;
    name: number;
    status: number;
    proposed_by: number;
    published_by: number;
    _all: number;
};
export type SelectionRulesMinAggregateInputType = {
    id?: true;
    subject_id?: true;
    name?: true;
    status?: true;
    proposed_by?: true;
    published_by?: true;
};
export type SelectionRulesMaxAggregateInputType = {
    id?: true;
    subject_id?: true;
    name?: true;
    status?: true;
    proposed_by?: true;
    published_by?: true;
};
export type SelectionRulesCountAggregateInputType = {
    id?: true;
    subject_id?: true;
    name?: true;
    status?: true;
    proposed_by?: true;
    published_by?: true;
    _all?: true;
};
export type SelectionRulesAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SelectionRulesWhereInput;
    orderBy?: Prisma.SelectionRulesOrderByWithRelationInput | Prisma.SelectionRulesOrderByWithRelationInput[];
    cursor?: Prisma.SelectionRulesWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | SelectionRulesCountAggregateInputType;
    _min?: SelectionRulesMinAggregateInputType;
    _max?: SelectionRulesMaxAggregateInputType;
};
export type GetSelectionRulesAggregateType<T extends SelectionRulesAggregateArgs> = {
    [P in keyof T & keyof AggregateSelectionRules]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateSelectionRules[P]> : Prisma.GetScalarType<T[P], AggregateSelectionRules[P]>;
};
export type SelectionRulesGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SelectionRulesWhereInput;
    orderBy?: Prisma.SelectionRulesOrderByWithAggregationInput | Prisma.SelectionRulesOrderByWithAggregationInput[];
    by: Prisma.SelectionRulesScalarFieldEnum[] | Prisma.SelectionRulesScalarFieldEnum;
    having?: Prisma.SelectionRulesScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: SelectionRulesCountAggregateInputType | true;
    _min?: SelectionRulesMinAggregateInputType;
    _max?: SelectionRulesMaxAggregateInputType;
};
export type SelectionRulesGroupByOutputType = {
    id: string;
    subject_id: string;
    name: string;
    status: $Enums.SelectionRuleStatus;
    proposed_by: string;
    published_by: string | null;
    _count: SelectionRulesCountAggregateOutputType | null;
    _min: SelectionRulesMinAggregateOutputType | null;
    _max: SelectionRulesMaxAggregateOutputType | null;
};
export type GetSelectionRulesGroupByPayload<T extends SelectionRulesGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<SelectionRulesGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof SelectionRulesGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], SelectionRulesGroupByOutputType[P]> : Prisma.GetScalarType<T[P], SelectionRulesGroupByOutputType[P]>;
}>>;
export type SelectionRulesWhereInput = {
    AND?: Prisma.SelectionRulesWhereInput | Prisma.SelectionRulesWhereInput[];
    OR?: Prisma.SelectionRulesWhereInput[];
    NOT?: Prisma.SelectionRulesWhereInput | Prisma.SelectionRulesWhereInput[];
    id?: Prisma.UuidFilter<"SelectionRules"> | string;
    subject_id?: Prisma.UuidFilter<"SelectionRules"> | string;
    name?: Prisma.StringFilter<"SelectionRules"> | string;
    status?: Prisma.EnumSelectionRuleStatusFilter<"SelectionRules"> | $Enums.SelectionRuleStatus;
    proposed_by?: Prisma.UuidFilter<"SelectionRules"> | string;
    published_by?: Prisma.UuidNullableFilter<"SelectionRules"> | string | null;
    subject_id_relation?: Prisma.XOR<Prisma.SubjectsScalarRelationFilter, Prisma.SubjectsWhereInput>;
    proposed_by_relation?: Prisma.XOR<Prisma.UsersScalarRelationFilter, Prisma.UsersWhereInput>;
    published_by_relation?: Prisma.XOR<Prisma.UsersNullableScalarRelationFilter, Prisma.UsersWhereInput> | null;
    selection_rule_items_rule_id_rel?: Prisma.SelectionRuleItemsListRelationFilter;
    exam_papers_rule_id_rel?: Prisma.ExamPapersListRelationFilter;
};
export type SelectionRulesOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    subject_id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    proposed_by?: Prisma.SortOrder;
    published_by?: Prisma.SortOrderInput | Prisma.SortOrder;
    subject_id_relation?: Prisma.SubjectsOrderByWithRelationInput;
    proposed_by_relation?: Prisma.UsersOrderByWithRelationInput;
    published_by_relation?: Prisma.UsersOrderByWithRelationInput;
    selection_rule_items_rule_id_rel?: Prisma.SelectionRuleItemsOrderByRelationAggregateInput;
    exam_papers_rule_id_rel?: Prisma.ExamPapersOrderByRelationAggregateInput;
};
export type SelectionRulesWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.SelectionRulesWhereInput | Prisma.SelectionRulesWhereInput[];
    OR?: Prisma.SelectionRulesWhereInput[];
    NOT?: Prisma.SelectionRulesWhereInput | Prisma.SelectionRulesWhereInput[];
    subject_id?: Prisma.UuidFilter<"SelectionRules"> | string;
    name?: Prisma.StringFilter<"SelectionRules"> | string;
    status?: Prisma.EnumSelectionRuleStatusFilter<"SelectionRules"> | $Enums.SelectionRuleStatus;
    proposed_by?: Prisma.UuidFilter<"SelectionRules"> | string;
    published_by?: Prisma.UuidNullableFilter<"SelectionRules"> | string | null;
    subject_id_relation?: Prisma.XOR<Prisma.SubjectsScalarRelationFilter, Prisma.SubjectsWhereInput>;
    proposed_by_relation?: Prisma.XOR<Prisma.UsersScalarRelationFilter, Prisma.UsersWhereInput>;
    published_by_relation?: Prisma.XOR<Prisma.UsersNullableScalarRelationFilter, Prisma.UsersWhereInput> | null;
    selection_rule_items_rule_id_rel?: Prisma.SelectionRuleItemsListRelationFilter;
    exam_papers_rule_id_rel?: Prisma.ExamPapersListRelationFilter;
}, "id">;
export type SelectionRulesOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    subject_id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    proposed_by?: Prisma.SortOrder;
    published_by?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.SelectionRulesCountOrderByAggregateInput;
    _max?: Prisma.SelectionRulesMaxOrderByAggregateInput;
    _min?: Prisma.SelectionRulesMinOrderByAggregateInput;
};
export type SelectionRulesScalarWhereWithAggregatesInput = {
    AND?: Prisma.SelectionRulesScalarWhereWithAggregatesInput | Prisma.SelectionRulesScalarWhereWithAggregatesInput[];
    OR?: Prisma.SelectionRulesScalarWhereWithAggregatesInput[];
    NOT?: Prisma.SelectionRulesScalarWhereWithAggregatesInput | Prisma.SelectionRulesScalarWhereWithAggregatesInput[];
    id?: Prisma.UuidWithAggregatesFilter<"SelectionRules"> | string;
    subject_id?: Prisma.UuidWithAggregatesFilter<"SelectionRules"> | string;
    name?: Prisma.StringWithAggregatesFilter<"SelectionRules"> | string;
    status?: Prisma.EnumSelectionRuleStatusWithAggregatesFilter<"SelectionRules"> | $Enums.SelectionRuleStatus;
    proposed_by?: Prisma.UuidWithAggregatesFilter<"SelectionRules"> | string;
    published_by?: Prisma.UuidNullableWithAggregatesFilter<"SelectionRules"> | string | null;
};
export type SelectionRulesCreateInput = {
    id?: string;
    name: string;
    status: $Enums.SelectionRuleStatus;
    subject_id_relation: Prisma.SubjectsCreateNestedOneWithoutSelection_rules_subject_id_relInput;
    proposed_by_relation: Prisma.UsersCreateNestedOneWithoutSelection_rules_proposed_by_relInput;
    published_by_relation?: Prisma.UsersCreateNestedOneWithoutSelection_rules_published_by_relInput;
    selection_rule_items_rule_id_rel?: Prisma.SelectionRuleItemsCreateNestedManyWithoutRule_id_relationInput;
    exam_papers_rule_id_rel?: Prisma.ExamPapersCreateNestedManyWithoutRule_id_relationInput;
};
export type SelectionRulesUncheckedCreateInput = {
    id?: string;
    subject_id: string;
    name: string;
    status: $Enums.SelectionRuleStatus;
    proposed_by: string;
    published_by?: string | null;
    selection_rule_items_rule_id_rel?: Prisma.SelectionRuleItemsUncheckedCreateNestedManyWithoutRule_id_relationInput;
    exam_papers_rule_id_rel?: Prisma.ExamPapersUncheckedCreateNestedManyWithoutRule_id_relationInput;
};
export type SelectionRulesUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumSelectionRuleStatusFieldUpdateOperationsInput | $Enums.SelectionRuleStatus;
    subject_id_relation?: Prisma.SubjectsUpdateOneRequiredWithoutSelection_rules_subject_id_relNestedInput;
    proposed_by_relation?: Prisma.UsersUpdateOneRequiredWithoutSelection_rules_proposed_by_relNestedInput;
    published_by_relation?: Prisma.UsersUpdateOneWithoutSelection_rules_published_by_relNestedInput;
    selection_rule_items_rule_id_rel?: Prisma.SelectionRuleItemsUpdateManyWithoutRule_id_relationNestedInput;
    exam_papers_rule_id_rel?: Prisma.ExamPapersUpdateManyWithoutRule_id_relationNestedInput;
};
export type SelectionRulesUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    subject_id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumSelectionRuleStatusFieldUpdateOperationsInput | $Enums.SelectionRuleStatus;
    proposed_by?: Prisma.StringFieldUpdateOperationsInput | string;
    published_by?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    selection_rule_items_rule_id_rel?: Prisma.SelectionRuleItemsUncheckedUpdateManyWithoutRule_id_relationNestedInput;
    exam_papers_rule_id_rel?: Prisma.ExamPapersUncheckedUpdateManyWithoutRule_id_relationNestedInput;
};
export type SelectionRulesCreateManyInput = {
    id?: string;
    subject_id: string;
    name: string;
    status: $Enums.SelectionRuleStatus;
    proposed_by: string;
    published_by?: string | null;
};
export type SelectionRulesUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumSelectionRuleStatusFieldUpdateOperationsInput | $Enums.SelectionRuleStatus;
};
export type SelectionRulesUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    subject_id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumSelectionRuleStatusFieldUpdateOperationsInput | $Enums.SelectionRuleStatus;
    proposed_by?: Prisma.StringFieldUpdateOperationsInput | string;
    published_by?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type SelectionRulesListRelationFilter = {
    every?: Prisma.SelectionRulesWhereInput;
    some?: Prisma.SelectionRulesWhereInput;
    none?: Prisma.SelectionRulesWhereInput;
};
export type SelectionRulesOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type SelectionRulesCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    subject_id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    proposed_by?: Prisma.SortOrder;
    published_by?: Prisma.SortOrder;
};
export type SelectionRulesMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    subject_id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    proposed_by?: Prisma.SortOrder;
    published_by?: Prisma.SortOrder;
};
export type SelectionRulesMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    subject_id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    proposed_by?: Prisma.SortOrder;
    published_by?: Prisma.SortOrder;
};
export type SelectionRulesScalarRelationFilter = {
    is?: Prisma.SelectionRulesWhereInput;
    isNot?: Prisma.SelectionRulesWhereInput;
};
export type SelectionRulesNullableScalarRelationFilter = {
    is?: Prisma.SelectionRulesWhereInput | null;
    isNot?: Prisma.SelectionRulesWhereInput | null;
};
export type SelectionRulesCreateNestedManyWithoutProposed_by_relationInput = {
    create?: Prisma.XOR<Prisma.SelectionRulesCreateWithoutProposed_by_relationInput, Prisma.SelectionRulesUncheckedCreateWithoutProposed_by_relationInput> | Prisma.SelectionRulesCreateWithoutProposed_by_relationInput[] | Prisma.SelectionRulesUncheckedCreateWithoutProposed_by_relationInput[];
    connectOrCreate?: Prisma.SelectionRulesCreateOrConnectWithoutProposed_by_relationInput | Prisma.SelectionRulesCreateOrConnectWithoutProposed_by_relationInput[];
    createMany?: Prisma.SelectionRulesCreateManyProposed_by_relationInputEnvelope;
    connect?: Prisma.SelectionRulesWhereUniqueInput | Prisma.SelectionRulesWhereUniqueInput[];
};
export type SelectionRulesCreateNestedManyWithoutPublished_by_relationInput = {
    create?: Prisma.XOR<Prisma.SelectionRulesCreateWithoutPublished_by_relationInput, Prisma.SelectionRulesUncheckedCreateWithoutPublished_by_relationInput> | Prisma.SelectionRulesCreateWithoutPublished_by_relationInput[] | Prisma.SelectionRulesUncheckedCreateWithoutPublished_by_relationInput[];
    connectOrCreate?: Prisma.SelectionRulesCreateOrConnectWithoutPublished_by_relationInput | Prisma.SelectionRulesCreateOrConnectWithoutPublished_by_relationInput[];
    createMany?: Prisma.SelectionRulesCreateManyPublished_by_relationInputEnvelope;
    connect?: Prisma.SelectionRulesWhereUniqueInput | Prisma.SelectionRulesWhereUniqueInput[];
};
export type SelectionRulesUncheckedCreateNestedManyWithoutProposed_by_relationInput = {
    create?: Prisma.XOR<Prisma.SelectionRulesCreateWithoutProposed_by_relationInput, Prisma.SelectionRulesUncheckedCreateWithoutProposed_by_relationInput> | Prisma.SelectionRulesCreateWithoutProposed_by_relationInput[] | Prisma.SelectionRulesUncheckedCreateWithoutProposed_by_relationInput[];
    connectOrCreate?: Prisma.SelectionRulesCreateOrConnectWithoutProposed_by_relationInput | Prisma.SelectionRulesCreateOrConnectWithoutProposed_by_relationInput[];
    createMany?: Prisma.SelectionRulesCreateManyProposed_by_relationInputEnvelope;
    connect?: Prisma.SelectionRulesWhereUniqueInput | Prisma.SelectionRulesWhereUniqueInput[];
};
export type SelectionRulesUncheckedCreateNestedManyWithoutPublished_by_relationInput = {
    create?: Prisma.XOR<Prisma.SelectionRulesCreateWithoutPublished_by_relationInput, Prisma.SelectionRulesUncheckedCreateWithoutPublished_by_relationInput> | Prisma.SelectionRulesCreateWithoutPublished_by_relationInput[] | Prisma.SelectionRulesUncheckedCreateWithoutPublished_by_relationInput[];
    connectOrCreate?: Prisma.SelectionRulesCreateOrConnectWithoutPublished_by_relationInput | Prisma.SelectionRulesCreateOrConnectWithoutPublished_by_relationInput[];
    createMany?: Prisma.SelectionRulesCreateManyPublished_by_relationInputEnvelope;
    connect?: Prisma.SelectionRulesWhereUniqueInput | Prisma.SelectionRulesWhereUniqueInput[];
};
export type SelectionRulesUpdateManyWithoutProposed_by_relationNestedInput = {
    create?: Prisma.XOR<Prisma.SelectionRulesCreateWithoutProposed_by_relationInput, Prisma.SelectionRulesUncheckedCreateWithoutProposed_by_relationInput> | Prisma.SelectionRulesCreateWithoutProposed_by_relationInput[] | Prisma.SelectionRulesUncheckedCreateWithoutProposed_by_relationInput[];
    connectOrCreate?: Prisma.SelectionRulesCreateOrConnectWithoutProposed_by_relationInput | Prisma.SelectionRulesCreateOrConnectWithoutProposed_by_relationInput[];
    upsert?: Prisma.SelectionRulesUpsertWithWhereUniqueWithoutProposed_by_relationInput | Prisma.SelectionRulesUpsertWithWhereUniqueWithoutProposed_by_relationInput[];
    createMany?: Prisma.SelectionRulesCreateManyProposed_by_relationInputEnvelope;
    set?: Prisma.SelectionRulesWhereUniqueInput | Prisma.SelectionRulesWhereUniqueInput[];
    disconnect?: Prisma.SelectionRulesWhereUniqueInput | Prisma.SelectionRulesWhereUniqueInput[];
    delete?: Prisma.SelectionRulesWhereUniqueInput | Prisma.SelectionRulesWhereUniqueInput[];
    connect?: Prisma.SelectionRulesWhereUniqueInput | Prisma.SelectionRulesWhereUniqueInput[];
    update?: Prisma.SelectionRulesUpdateWithWhereUniqueWithoutProposed_by_relationInput | Prisma.SelectionRulesUpdateWithWhereUniqueWithoutProposed_by_relationInput[];
    updateMany?: Prisma.SelectionRulesUpdateManyWithWhereWithoutProposed_by_relationInput | Prisma.SelectionRulesUpdateManyWithWhereWithoutProposed_by_relationInput[];
    deleteMany?: Prisma.SelectionRulesScalarWhereInput | Prisma.SelectionRulesScalarWhereInput[];
};
export type SelectionRulesUpdateManyWithoutPublished_by_relationNestedInput = {
    create?: Prisma.XOR<Prisma.SelectionRulesCreateWithoutPublished_by_relationInput, Prisma.SelectionRulesUncheckedCreateWithoutPublished_by_relationInput> | Prisma.SelectionRulesCreateWithoutPublished_by_relationInput[] | Prisma.SelectionRulesUncheckedCreateWithoutPublished_by_relationInput[];
    connectOrCreate?: Prisma.SelectionRulesCreateOrConnectWithoutPublished_by_relationInput | Prisma.SelectionRulesCreateOrConnectWithoutPublished_by_relationInput[];
    upsert?: Prisma.SelectionRulesUpsertWithWhereUniqueWithoutPublished_by_relationInput | Prisma.SelectionRulesUpsertWithWhereUniqueWithoutPublished_by_relationInput[];
    createMany?: Prisma.SelectionRulesCreateManyPublished_by_relationInputEnvelope;
    set?: Prisma.SelectionRulesWhereUniqueInput | Prisma.SelectionRulesWhereUniqueInput[];
    disconnect?: Prisma.SelectionRulesWhereUniqueInput | Prisma.SelectionRulesWhereUniqueInput[];
    delete?: Prisma.SelectionRulesWhereUniqueInput | Prisma.SelectionRulesWhereUniqueInput[];
    connect?: Prisma.SelectionRulesWhereUniqueInput | Prisma.SelectionRulesWhereUniqueInput[];
    update?: Prisma.SelectionRulesUpdateWithWhereUniqueWithoutPublished_by_relationInput | Prisma.SelectionRulesUpdateWithWhereUniqueWithoutPublished_by_relationInput[];
    updateMany?: Prisma.SelectionRulesUpdateManyWithWhereWithoutPublished_by_relationInput | Prisma.SelectionRulesUpdateManyWithWhereWithoutPublished_by_relationInput[];
    deleteMany?: Prisma.SelectionRulesScalarWhereInput | Prisma.SelectionRulesScalarWhereInput[];
};
export type SelectionRulesUncheckedUpdateManyWithoutProposed_by_relationNestedInput = {
    create?: Prisma.XOR<Prisma.SelectionRulesCreateWithoutProposed_by_relationInput, Prisma.SelectionRulesUncheckedCreateWithoutProposed_by_relationInput> | Prisma.SelectionRulesCreateWithoutProposed_by_relationInput[] | Prisma.SelectionRulesUncheckedCreateWithoutProposed_by_relationInput[];
    connectOrCreate?: Prisma.SelectionRulesCreateOrConnectWithoutProposed_by_relationInput | Prisma.SelectionRulesCreateOrConnectWithoutProposed_by_relationInput[];
    upsert?: Prisma.SelectionRulesUpsertWithWhereUniqueWithoutProposed_by_relationInput | Prisma.SelectionRulesUpsertWithWhereUniqueWithoutProposed_by_relationInput[];
    createMany?: Prisma.SelectionRulesCreateManyProposed_by_relationInputEnvelope;
    set?: Prisma.SelectionRulesWhereUniqueInput | Prisma.SelectionRulesWhereUniqueInput[];
    disconnect?: Prisma.SelectionRulesWhereUniqueInput | Prisma.SelectionRulesWhereUniqueInput[];
    delete?: Prisma.SelectionRulesWhereUniqueInput | Prisma.SelectionRulesWhereUniqueInput[];
    connect?: Prisma.SelectionRulesWhereUniqueInput | Prisma.SelectionRulesWhereUniqueInput[];
    update?: Prisma.SelectionRulesUpdateWithWhereUniqueWithoutProposed_by_relationInput | Prisma.SelectionRulesUpdateWithWhereUniqueWithoutProposed_by_relationInput[];
    updateMany?: Prisma.SelectionRulesUpdateManyWithWhereWithoutProposed_by_relationInput | Prisma.SelectionRulesUpdateManyWithWhereWithoutProposed_by_relationInput[];
    deleteMany?: Prisma.SelectionRulesScalarWhereInput | Prisma.SelectionRulesScalarWhereInput[];
};
export type SelectionRulesUncheckedUpdateManyWithoutPublished_by_relationNestedInput = {
    create?: Prisma.XOR<Prisma.SelectionRulesCreateWithoutPublished_by_relationInput, Prisma.SelectionRulesUncheckedCreateWithoutPublished_by_relationInput> | Prisma.SelectionRulesCreateWithoutPublished_by_relationInput[] | Prisma.SelectionRulesUncheckedCreateWithoutPublished_by_relationInput[];
    connectOrCreate?: Prisma.SelectionRulesCreateOrConnectWithoutPublished_by_relationInput | Prisma.SelectionRulesCreateOrConnectWithoutPublished_by_relationInput[];
    upsert?: Prisma.SelectionRulesUpsertWithWhereUniqueWithoutPublished_by_relationInput | Prisma.SelectionRulesUpsertWithWhereUniqueWithoutPublished_by_relationInput[];
    createMany?: Prisma.SelectionRulesCreateManyPublished_by_relationInputEnvelope;
    set?: Prisma.SelectionRulesWhereUniqueInput | Prisma.SelectionRulesWhereUniqueInput[];
    disconnect?: Prisma.SelectionRulesWhereUniqueInput | Prisma.SelectionRulesWhereUniqueInput[];
    delete?: Prisma.SelectionRulesWhereUniqueInput | Prisma.SelectionRulesWhereUniqueInput[];
    connect?: Prisma.SelectionRulesWhereUniqueInput | Prisma.SelectionRulesWhereUniqueInput[];
    update?: Prisma.SelectionRulesUpdateWithWhereUniqueWithoutPublished_by_relationInput | Prisma.SelectionRulesUpdateWithWhereUniqueWithoutPublished_by_relationInput[];
    updateMany?: Prisma.SelectionRulesUpdateManyWithWhereWithoutPublished_by_relationInput | Prisma.SelectionRulesUpdateManyWithWhereWithoutPublished_by_relationInput[];
    deleteMany?: Prisma.SelectionRulesScalarWhereInput | Prisma.SelectionRulesScalarWhereInput[];
};
export type SelectionRulesCreateNestedManyWithoutSubject_id_relationInput = {
    create?: Prisma.XOR<Prisma.SelectionRulesCreateWithoutSubject_id_relationInput, Prisma.SelectionRulesUncheckedCreateWithoutSubject_id_relationInput> | Prisma.SelectionRulesCreateWithoutSubject_id_relationInput[] | Prisma.SelectionRulesUncheckedCreateWithoutSubject_id_relationInput[];
    connectOrCreate?: Prisma.SelectionRulesCreateOrConnectWithoutSubject_id_relationInput | Prisma.SelectionRulesCreateOrConnectWithoutSubject_id_relationInput[];
    createMany?: Prisma.SelectionRulesCreateManySubject_id_relationInputEnvelope;
    connect?: Prisma.SelectionRulesWhereUniqueInput | Prisma.SelectionRulesWhereUniqueInput[];
};
export type SelectionRulesUncheckedCreateNestedManyWithoutSubject_id_relationInput = {
    create?: Prisma.XOR<Prisma.SelectionRulesCreateWithoutSubject_id_relationInput, Prisma.SelectionRulesUncheckedCreateWithoutSubject_id_relationInput> | Prisma.SelectionRulesCreateWithoutSubject_id_relationInput[] | Prisma.SelectionRulesUncheckedCreateWithoutSubject_id_relationInput[];
    connectOrCreate?: Prisma.SelectionRulesCreateOrConnectWithoutSubject_id_relationInput | Prisma.SelectionRulesCreateOrConnectWithoutSubject_id_relationInput[];
    createMany?: Prisma.SelectionRulesCreateManySubject_id_relationInputEnvelope;
    connect?: Prisma.SelectionRulesWhereUniqueInput | Prisma.SelectionRulesWhereUniqueInput[];
};
export type SelectionRulesUpdateManyWithoutSubject_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.SelectionRulesCreateWithoutSubject_id_relationInput, Prisma.SelectionRulesUncheckedCreateWithoutSubject_id_relationInput> | Prisma.SelectionRulesCreateWithoutSubject_id_relationInput[] | Prisma.SelectionRulesUncheckedCreateWithoutSubject_id_relationInput[];
    connectOrCreate?: Prisma.SelectionRulesCreateOrConnectWithoutSubject_id_relationInput | Prisma.SelectionRulesCreateOrConnectWithoutSubject_id_relationInput[];
    upsert?: Prisma.SelectionRulesUpsertWithWhereUniqueWithoutSubject_id_relationInput | Prisma.SelectionRulesUpsertWithWhereUniqueWithoutSubject_id_relationInput[];
    createMany?: Prisma.SelectionRulesCreateManySubject_id_relationInputEnvelope;
    set?: Prisma.SelectionRulesWhereUniqueInput | Prisma.SelectionRulesWhereUniqueInput[];
    disconnect?: Prisma.SelectionRulesWhereUniqueInput | Prisma.SelectionRulesWhereUniqueInput[];
    delete?: Prisma.SelectionRulesWhereUniqueInput | Prisma.SelectionRulesWhereUniqueInput[];
    connect?: Prisma.SelectionRulesWhereUniqueInput | Prisma.SelectionRulesWhereUniqueInput[];
    update?: Prisma.SelectionRulesUpdateWithWhereUniqueWithoutSubject_id_relationInput | Prisma.SelectionRulesUpdateWithWhereUniqueWithoutSubject_id_relationInput[];
    updateMany?: Prisma.SelectionRulesUpdateManyWithWhereWithoutSubject_id_relationInput | Prisma.SelectionRulesUpdateManyWithWhereWithoutSubject_id_relationInput[];
    deleteMany?: Prisma.SelectionRulesScalarWhereInput | Prisma.SelectionRulesScalarWhereInput[];
};
export type SelectionRulesUncheckedUpdateManyWithoutSubject_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.SelectionRulesCreateWithoutSubject_id_relationInput, Prisma.SelectionRulesUncheckedCreateWithoutSubject_id_relationInput> | Prisma.SelectionRulesCreateWithoutSubject_id_relationInput[] | Prisma.SelectionRulesUncheckedCreateWithoutSubject_id_relationInput[];
    connectOrCreate?: Prisma.SelectionRulesCreateOrConnectWithoutSubject_id_relationInput | Prisma.SelectionRulesCreateOrConnectWithoutSubject_id_relationInput[];
    upsert?: Prisma.SelectionRulesUpsertWithWhereUniqueWithoutSubject_id_relationInput | Prisma.SelectionRulesUpsertWithWhereUniqueWithoutSubject_id_relationInput[];
    createMany?: Prisma.SelectionRulesCreateManySubject_id_relationInputEnvelope;
    set?: Prisma.SelectionRulesWhereUniqueInput | Prisma.SelectionRulesWhereUniqueInput[];
    disconnect?: Prisma.SelectionRulesWhereUniqueInput | Prisma.SelectionRulesWhereUniqueInput[];
    delete?: Prisma.SelectionRulesWhereUniqueInput | Prisma.SelectionRulesWhereUniqueInput[];
    connect?: Prisma.SelectionRulesWhereUniqueInput | Prisma.SelectionRulesWhereUniqueInput[];
    update?: Prisma.SelectionRulesUpdateWithWhereUniqueWithoutSubject_id_relationInput | Prisma.SelectionRulesUpdateWithWhereUniqueWithoutSubject_id_relationInput[];
    updateMany?: Prisma.SelectionRulesUpdateManyWithWhereWithoutSubject_id_relationInput | Prisma.SelectionRulesUpdateManyWithWhereWithoutSubject_id_relationInput[];
    deleteMany?: Prisma.SelectionRulesScalarWhereInput | Prisma.SelectionRulesScalarWhereInput[];
};
export type EnumSelectionRuleStatusFieldUpdateOperationsInput = {
    set?: $Enums.SelectionRuleStatus;
};
export type SelectionRulesCreateNestedOneWithoutSelection_rule_items_rule_id_relInput = {
    create?: Prisma.XOR<Prisma.SelectionRulesCreateWithoutSelection_rule_items_rule_id_relInput, Prisma.SelectionRulesUncheckedCreateWithoutSelection_rule_items_rule_id_relInput>;
    connectOrCreate?: Prisma.SelectionRulesCreateOrConnectWithoutSelection_rule_items_rule_id_relInput;
    connect?: Prisma.SelectionRulesWhereUniqueInput;
};
export type SelectionRulesUpdateOneRequiredWithoutSelection_rule_items_rule_id_relNestedInput = {
    create?: Prisma.XOR<Prisma.SelectionRulesCreateWithoutSelection_rule_items_rule_id_relInput, Prisma.SelectionRulesUncheckedCreateWithoutSelection_rule_items_rule_id_relInput>;
    connectOrCreate?: Prisma.SelectionRulesCreateOrConnectWithoutSelection_rule_items_rule_id_relInput;
    upsert?: Prisma.SelectionRulesUpsertWithoutSelection_rule_items_rule_id_relInput;
    connect?: Prisma.SelectionRulesWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.SelectionRulesUpdateToOneWithWhereWithoutSelection_rule_items_rule_id_relInput, Prisma.SelectionRulesUpdateWithoutSelection_rule_items_rule_id_relInput>, Prisma.SelectionRulesUncheckedUpdateWithoutSelection_rule_items_rule_id_relInput>;
};
export type SelectionRulesCreateNestedOneWithoutExam_papers_rule_id_relInput = {
    create?: Prisma.XOR<Prisma.SelectionRulesCreateWithoutExam_papers_rule_id_relInput, Prisma.SelectionRulesUncheckedCreateWithoutExam_papers_rule_id_relInput>;
    connectOrCreate?: Prisma.SelectionRulesCreateOrConnectWithoutExam_papers_rule_id_relInput;
    connect?: Prisma.SelectionRulesWhereUniqueInput;
};
export type SelectionRulesUpdateOneWithoutExam_papers_rule_id_relNestedInput = {
    create?: Prisma.XOR<Prisma.SelectionRulesCreateWithoutExam_papers_rule_id_relInput, Prisma.SelectionRulesUncheckedCreateWithoutExam_papers_rule_id_relInput>;
    connectOrCreate?: Prisma.SelectionRulesCreateOrConnectWithoutExam_papers_rule_id_relInput;
    upsert?: Prisma.SelectionRulesUpsertWithoutExam_papers_rule_id_relInput;
    disconnect?: Prisma.SelectionRulesWhereInput | boolean;
    delete?: Prisma.SelectionRulesWhereInput | boolean;
    connect?: Prisma.SelectionRulesWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.SelectionRulesUpdateToOneWithWhereWithoutExam_papers_rule_id_relInput, Prisma.SelectionRulesUpdateWithoutExam_papers_rule_id_relInput>, Prisma.SelectionRulesUncheckedUpdateWithoutExam_papers_rule_id_relInput>;
};
export type SelectionRulesCreateWithoutProposed_by_relationInput = {
    id?: string;
    name: string;
    status: $Enums.SelectionRuleStatus;
    subject_id_relation: Prisma.SubjectsCreateNestedOneWithoutSelection_rules_subject_id_relInput;
    published_by_relation?: Prisma.UsersCreateNestedOneWithoutSelection_rules_published_by_relInput;
    selection_rule_items_rule_id_rel?: Prisma.SelectionRuleItemsCreateNestedManyWithoutRule_id_relationInput;
    exam_papers_rule_id_rel?: Prisma.ExamPapersCreateNestedManyWithoutRule_id_relationInput;
};
export type SelectionRulesUncheckedCreateWithoutProposed_by_relationInput = {
    id?: string;
    subject_id: string;
    name: string;
    status: $Enums.SelectionRuleStatus;
    published_by?: string | null;
    selection_rule_items_rule_id_rel?: Prisma.SelectionRuleItemsUncheckedCreateNestedManyWithoutRule_id_relationInput;
    exam_papers_rule_id_rel?: Prisma.ExamPapersUncheckedCreateNestedManyWithoutRule_id_relationInput;
};
export type SelectionRulesCreateOrConnectWithoutProposed_by_relationInput = {
    where: Prisma.SelectionRulesWhereUniqueInput;
    create: Prisma.XOR<Prisma.SelectionRulesCreateWithoutProposed_by_relationInput, Prisma.SelectionRulesUncheckedCreateWithoutProposed_by_relationInput>;
};
export type SelectionRulesCreateManyProposed_by_relationInputEnvelope = {
    data: Prisma.SelectionRulesCreateManyProposed_by_relationInput | Prisma.SelectionRulesCreateManyProposed_by_relationInput[];
    skipDuplicates?: boolean;
};
export type SelectionRulesCreateWithoutPublished_by_relationInput = {
    id?: string;
    name: string;
    status: $Enums.SelectionRuleStatus;
    subject_id_relation: Prisma.SubjectsCreateNestedOneWithoutSelection_rules_subject_id_relInput;
    proposed_by_relation: Prisma.UsersCreateNestedOneWithoutSelection_rules_proposed_by_relInput;
    selection_rule_items_rule_id_rel?: Prisma.SelectionRuleItemsCreateNestedManyWithoutRule_id_relationInput;
    exam_papers_rule_id_rel?: Prisma.ExamPapersCreateNestedManyWithoutRule_id_relationInput;
};
export type SelectionRulesUncheckedCreateWithoutPublished_by_relationInput = {
    id?: string;
    subject_id: string;
    name: string;
    status: $Enums.SelectionRuleStatus;
    proposed_by: string;
    selection_rule_items_rule_id_rel?: Prisma.SelectionRuleItemsUncheckedCreateNestedManyWithoutRule_id_relationInput;
    exam_papers_rule_id_rel?: Prisma.ExamPapersUncheckedCreateNestedManyWithoutRule_id_relationInput;
};
export type SelectionRulesCreateOrConnectWithoutPublished_by_relationInput = {
    where: Prisma.SelectionRulesWhereUniqueInput;
    create: Prisma.XOR<Prisma.SelectionRulesCreateWithoutPublished_by_relationInput, Prisma.SelectionRulesUncheckedCreateWithoutPublished_by_relationInput>;
};
export type SelectionRulesCreateManyPublished_by_relationInputEnvelope = {
    data: Prisma.SelectionRulesCreateManyPublished_by_relationInput | Prisma.SelectionRulesCreateManyPublished_by_relationInput[];
    skipDuplicates?: boolean;
};
export type SelectionRulesUpsertWithWhereUniqueWithoutProposed_by_relationInput = {
    where: Prisma.SelectionRulesWhereUniqueInput;
    update: Prisma.XOR<Prisma.SelectionRulesUpdateWithoutProposed_by_relationInput, Prisma.SelectionRulesUncheckedUpdateWithoutProposed_by_relationInput>;
    create: Prisma.XOR<Prisma.SelectionRulesCreateWithoutProposed_by_relationInput, Prisma.SelectionRulesUncheckedCreateWithoutProposed_by_relationInput>;
};
export type SelectionRulesUpdateWithWhereUniqueWithoutProposed_by_relationInput = {
    where: Prisma.SelectionRulesWhereUniqueInput;
    data: Prisma.XOR<Prisma.SelectionRulesUpdateWithoutProposed_by_relationInput, Prisma.SelectionRulesUncheckedUpdateWithoutProposed_by_relationInput>;
};
export type SelectionRulesUpdateManyWithWhereWithoutProposed_by_relationInput = {
    where: Prisma.SelectionRulesScalarWhereInput;
    data: Prisma.XOR<Prisma.SelectionRulesUpdateManyMutationInput, Prisma.SelectionRulesUncheckedUpdateManyWithoutProposed_by_relationInput>;
};
export type SelectionRulesScalarWhereInput = {
    AND?: Prisma.SelectionRulesScalarWhereInput | Prisma.SelectionRulesScalarWhereInput[];
    OR?: Prisma.SelectionRulesScalarWhereInput[];
    NOT?: Prisma.SelectionRulesScalarWhereInput | Prisma.SelectionRulesScalarWhereInput[];
    id?: Prisma.UuidFilter<"SelectionRules"> | string;
    subject_id?: Prisma.UuidFilter<"SelectionRules"> | string;
    name?: Prisma.StringFilter<"SelectionRules"> | string;
    status?: Prisma.EnumSelectionRuleStatusFilter<"SelectionRules"> | $Enums.SelectionRuleStatus;
    proposed_by?: Prisma.UuidFilter<"SelectionRules"> | string;
    published_by?: Prisma.UuidNullableFilter<"SelectionRules"> | string | null;
};
export type SelectionRulesUpsertWithWhereUniqueWithoutPublished_by_relationInput = {
    where: Prisma.SelectionRulesWhereUniqueInput;
    update: Prisma.XOR<Prisma.SelectionRulesUpdateWithoutPublished_by_relationInput, Prisma.SelectionRulesUncheckedUpdateWithoutPublished_by_relationInput>;
    create: Prisma.XOR<Prisma.SelectionRulesCreateWithoutPublished_by_relationInput, Prisma.SelectionRulesUncheckedCreateWithoutPublished_by_relationInput>;
};
export type SelectionRulesUpdateWithWhereUniqueWithoutPublished_by_relationInput = {
    where: Prisma.SelectionRulesWhereUniqueInput;
    data: Prisma.XOR<Prisma.SelectionRulesUpdateWithoutPublished_by_relationInput, Prisma.SelectionRulesUncheckedUpdateWithoutPublished_by_relationInput>;
};
export type SelectionRulesUpdateManyWithWhereWithoutPublished_by_relationInput = {
    where: Prisma.SelectionRulesScalarWhereInput;
    data: Prisma.XOR<Prisma.SelectionRulesUpdateManyMutationInput, Prisma.SelectionRulesUncheckedUpdateManyWithoutPublished_by_relationInput>;
};
export type SelectionRulesCreateWithoutSubject_id_relationInput = {
    id?: string;
    name: string;
    status: $Enums.SelectionRuleStatus;
    proposed_by_relation: Prisma.UsersCreateNestedOneWithoutSelection_rules_proposed_by_relInput;
    published_by_relation?: Prisma.UsersCreateNestedOneWithoutSelection_rules_published_by_relInput;
    selection_rule_items_rule_id_rel?: Prisma.SelectionRuleItemsCreateNestedManyWithoutRule_id_relationInput;
    exam_papers_rule_id_rel?: Prisma.ExamPapersCreateNestedManyWithoutRule_id_relationInput;
};
export type SelectionRulesUncheckedCreateWithoutSubject_id_relationInput = {
    id?: string;
    name: string;
    status: $Enums.SelectionRuleStatus;
    proposed_by: string;
    published_by?: string | null;
    selection_rule_items_rule_id_rel?: Prisma.SelectionRuleItemsUncheckedCreateNestedManyWithoutRule_id_relationInput;
    exam_papers_rule_id_rel?: Prisma.ExamPapersUncheckedCreateNestedManyWithoutRule_id_relationInput;
};
export type SelectionRulesCreateOrConnectWithoutSubject_id_relationInput = {
    where: Prisma.SelectionRulesWhereUniqueInput;
    create: Prisma.XOR<Prisma.SelectionRulesCreateWithoutSubject_id_relationInput, Prisma.SelectionRulesUncheckedCreateWithoutSubject_id_relationInput>;
};
export type SelectionRulesCreateManySubject_id_relationInputEnvelope = {
    data: Prisma.SelectionRulesCreateManySubject_id_relationInput | Prisma.SelectionRulesCreateManySubject_id_relationInput[];
    skipDuplicates?: boolean;
};
export type SelectionRulesUpsertWithWhereUniqueWithoutSubject_id_relationInput = {
    where: Prisma.SelectionRulesWhereUniqueInput;
    update: Prisma.XOR<Prisma.SelectionRulesUpdateWithoutSubject_id_relationInput, Prisma.SelectionRulesUncheckedUpdateWithoutSubject_id_relationInput>;
    create: Prisma.XOR<Prisma.SelectionRulesCreateWithoutSubject_id_relationInput, Prisma.SelectionRulesUncheckedCreateWithoutSubject_id_relationInput>;
};
export type SelectionRulesUpdateWithWhereUniqueWithoutSubject_id_relationInput = {
    where: Prisma.SelectionRulesWhereUniqueInput;
    data: Prisma.XOR<Prisma.SelectionRulesUpdateWithoutSubject_id_relationInput, Prisma.SelectionRulesUncheckedUpdateWithoutSubject_id_relationInput>;
};
export type SelectionRulesUpdateManyWithWhereWithoutSubject_id_relationInput = {
    where: Prisma.SelectionRulesScalarWhereInput;
    data: Prisma.XOR<Prisma.SelectionRulesUpdateManyMutationInput, Prisma.SelectionRulesUncheckedUpdateManyWithoutSubject_id_relationInput>;
};
export type SelectionRulesCreateWithoutSelection_rule_items_rule_id_relInput = {
    id?: string;
    name: string;
    status: $Enums.SelectionRuleStatus;
    subject_id_relation: Prisma.SubjectsCreateNestedOneWithoutSelection_rules_subject_id_relInput;
    proposed_by_relation: Prisma.UsersCreateNestedOneWithoutSelection_rules_proposed_by_relInput;
    published_by_relation?: Prisma.UsersCreateNestedOneWithoutSelection_rules_published_by_relInput;
    exam_papers_rule_id_rel?: Prisma.ExamPapersCreateNestedManyWithoutRule_id_relationInput;
};
export type SelectionRulesUncheckedCreateWithoutSelection_rule_items_rule_id_relInput = {
    id?: string;
    subject_id: string;
    name: string;
    status: $Enums.SelectionRuleStatus;
    proposed_by: string;
    published_by?: string | null;
    exam_papers_rule_id_rel?: Prisma.ExamPapersUncheckedCreateNestedManyWithoutRule_id_relationInput;
};
export type SelectionRulesCreateOrConnectWithoutSelection_rule_items_rule_id_relInput = {
    where: Prisma.SelectionRulesWhereUniqueInput;
    create: Prisma.XOR<Prisma.SelectionRulesCreateWithoutSelection_rule_items_rule_id_relInput, Prisma.SelectionRulesUncheckedCreateWithoutSelection_rule_items_rule_id_relInput>;
};
export type SelectionRulesUpsertWithoutSelection_rule_items_rule_id_relInput = {
    update: Prisma.XOR<Prisma.SelectionRulesUpdateWithoutSelection_rule_items_rule_id_relInput, Prisma.SelectionRulesUncheckedUpdateWithoutSelection_rule_items_rule_id_relInput>;
    create: Prisma.XOR<Prisma.SelectionRulesCreateWithoutSelection_rule_items_rule_id_relInput, Prisma.SelectionRulesUncheckedCreateWithoutSelection_rule_items_rule_id_relInput>;
    where?: Prisma.SelectionRulesWhereInput;
};
export type SelectionRulesUpdateToOneWithWhereWithoutSelection_rule_items_rule_id_relInput = {
    where?: Prisma.SelectionRulesWhereInput;
    data: Prisma.XOR<Prisma.SelectionRulesUpdateWithoutSelection_rule_items_rule_id_relInput, Prisma.SelectionRulesUncheckedUpdateWithoutSelection_rule_items_rule_id_relInput>;
};
export type SelectionRulesUpdateWithoutSelection_rule_items_rule_id_relInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumSelectionRuleStatusFieldUpdateOperationsInput | $Enums.SelectionRuleStatus;
    subject_id_relation?: Prisma.SubjectsUpdateOneRequiredWithoutSelection_rules_subject_id_relNestedInput;
    proposed_by_relation?: Prisma.UsersUpdateOneRequiredWithoutSelection_rules_proposed_by_relNestedInput;
    published_by_relation?: Prisma.UsersUpdateOneWithoutSelection_rules_published_by_relNestedInput;
    exam_papers_rule_id_rel?: Prisma.ExamPapersUpdateManyWithoutRule_id_relationNestedInput;
};
export type SelectionRulesUncheckedUpdateWithoutSelection_rule_items_rule_id_relInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    subject_id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumSelectionRuleStatusFieldUpdateOperationsInput | $Enums.SelectionRuleStatus;
    proposed_by?: Prisma.StringFieldUpdateOperationsInput | string;
    published_by?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    exam_papers_rule_id_rel?: Prisma.ExamPapersUncheckedUpdateManyWithoutRule_id_relationNestedInput;
};
export type SelectionRulesCreateWithoutExam_papers_rule_id_relInput = {
    id?: string;
    name: string;
    status: $Enums.SelectionRuleStatus;
    subject_id_relation: Prisma.SubjectsCreateNestedOneWithoutSelection_rules_subject_id_relInput;
    proposed_by_relation: Prisma.UsersCreateNestedOneWithoutSelection_rules_proposed_by_relInput;
    published_by_relation?: Prisma.UsersCreateNestedOneWithoutSelection_rules_published_by_relInput;
    selection_rule_items_rule_id_rel?: Prisma.SelectionRuleItemsCreateNestedManyWithoutRule_id_relationInput;
};
export type SelectionRulesUncheckedCreateWithoutExam_papers_rule_id_relInput = {
    id?: string;
    subject_id: string;
    name: string;
    status: $Enums.SelectionRuleStatus;
    proposed_by: string;
    published_by?: string | null;
    selection_rule_items_rule_id_rel?: Prisma.SelectionRuleItemsUncheckedCreateNestedManyWithoutRule_id_relationInput;
};
export type SelectionRulesCreateOrConnectWithoutExam_papers_rule_id_relInput = {
    where: Prisma.SelectionRulesWhereUniqueInput;
    create: Prisma.XOR<Prisma.SelectionRulesCreateWithoutExam_papers_rule_id_relInput, Prisma.SelectionRulesUncheckedCreateWithoutExam_papers_rule_id_relInput>;
};
export type SelectionRulesUpsertWithoutExam_papers_rule_id_relInput = {
    update: Prisma.XOR<Prisma.SelectionRulesUpdateWithoutExam_papers_rule_id_relInput, Prisma.SelectionRulesUncheckedUpdateWithoutExam_papers_rule_id_relInput>;
    create: Prisma.XOR<Prisma.SelectionRulesCreateWithoutExam_papers_rule_id_relInput, Prisma.SelectionRulesUncheckedCreateWithoutExam_papers_rule_id_relInput>;
    where?: Prisma.SelectionRulesWhereInput;
};
export type SelectionRulesUpdateToOneWithWhereWithoutExam_papers_rule_id_relInput = {
    where?: Prisma.SelectionRulesWhereInput;
    data: Prisma.XOR<Prisma.SelectionRulesUpdateWithoutExam_papers_rule_id_relInput, Prisma.SelectionRulesUncheckedUpdateWithoutExam_papers_rule_id_relInput>;
};
export type SelectionRulesUpdateWithoutExam_papers_rule_id_relInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumSelectionRuleStatusFieldUpdateOperationsInput | $Enums.SelectionRuleStatus;
    subject_id_relation?: Prisma.SubjectsUpdateOneRequiredWithoutSelection_rules_subject_id_relNestedInput;
    proposed_by_relation?: Prisma.UsersUpdateOneRequiredWithoutSelection_rules_proposed_by_relNestedInput;
    published_by_relation?: Prisma.UsersUpdateOneWithoutSelection_rules_published_by_relNestedInput;
    selection_rule_items_rule_id_rel?: Prisma.SelectionRuleItemsUpdateManyWithoutRule_id_relationNestedInput;
};
export type SelectionRulesUncheckedUpdateWithoutExam_papers_rule_id_relInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    subject_id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumSelectionRuleStatusFieldUpdateOperationsInput | $Enums.SelectionRuleStatus;
    proposed_by?: Prisma.StringFieldUpdateOperationsInput | string;
    published_by?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    selection_rule_items_rule_id_rel?: Prisma.SelectionRuleItemsUncheckedUpdateManyWithoutRule_id_relationNestedInput;
};
export type SelectionRulesCreateManyProposed_by_relationInput = {
    id?: string;
    subject_id: string;
    name: string;
    status: $Enums.SelectionRuleStatus;
    published_by?: string | null;
};
export type SelectionRulesCreateManyPublished_by_relationInput = {
    id?: string;
    subject_id: string;
    name: string;
    status: $Enums.SelectionRuleStatus;
    proposed_by: string;
};
export type SelectionRulesUpdateWithoutProposed_by_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumSelectionRuleStatusFieldUpdateOperationsInput | $Enums.SelectionRuleStatus;
    subject_id_relation?: Prisma.SubjectsUpdateOneRequiredWithoutSelection_rules_subject_id_relNestedInput;
    published_by_relation?: Prisma.UsersUpdateOneWithoutSelection_rules_published_by_relNestedInput;
    selection_rule_items_rule_id_rel?: Prisma.SelectionRuleItemsUpdateManyWithoutRule_id_relationNestedInput;
    exam_papers_rule_id_rel?: Prisma.ExamPapersUpdateManyWithoutRule_id_relationNestedInput;
};
export type SelectionRulesUncheckedUpdateWithoutProposed_by_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    subject_id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumSelectionRuleStatusFieldUpdateOperationsInput | $Enums.SelectionRuleStatus;
    published_by?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    selection_rule_items_rule_id_rel?: Prisma.SelectionRuleItemsUncheckedUpdateManyWithoutRule_id_relationNestedInput;
    exam_papers_rule_id_rel?: Prisma.ExamPapersUncheckedUpdateManyWithoutRule_id_relationNestedInput;
};
export type SelectionRulesUncheckedUpdateManyWithoutProposed_by_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    subject_id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumSelectionRuleStatusFieldUpdateOperationsInput | $Enums.SelectionRuleStatus;
    published_by?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type SelectionRulesUpdateWithoutPublished_by_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumSelectionRuleStatusFieldUpdateOperationsInput | $Enums.SelectionRuleStatus;
    subject_id_relation?: Prisma.SubjectsUpdateOneRequiredWithoutSelection_rules_subject_id_relNestedInput;
    proposed_by_relation?: Prisma.UsersUpdateOneRequiredWithoutSelection_rules_proposed_by_relNestedInput;
    selection_rule_items_rule_id_rel?: Prisma.SelectionRuleItemsUpdateManyWithoutRule_id_relationNestedInput;
    exam_papers_rule_id_rel?: Prisma.ExamPapersUpdateManyWithoutRule_id_relationNestedInput;
};
export type SelectionRulesUncheckedUpdateWithoutPublished_by_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    subject_id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumSelectionRuleStatusFieldUpdateOperationsInput | $Enums.SelectionRuleStatus;
    proposed_by?: Prisma.StringFieldUpdateOperationsInput | string;
    selection_rule_items_rule_id_rel?: Prisma.SelectionRuleItemsUncheckedUpdateManyWithoutRule_id_relationNestedInput;
    exam_papers_rule_id_rel?: Prisma.ExamPapersUncheckedUpdateManyWithoutRule_id_relationNestedInput;
};
export type SelectionRulesUncheckedUpdateManyWithoutPublished_by_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    subject_id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumSelectionRuleStatusFieldUpdateOperationsInput | $Enums.SelectionRuleStatus;
    proposed_by?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type SelectionRulesCreateManySubject_id_relationInput = {
    id?: string;
    name: string;
    status: $Enums.SelectionRuleStatus;
    proposed_by: string;
    published_by?: string | null;
};
export type SelectionRulesUpdateWithoutSubject_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumSelectionRuleStatusFieldUpdateOperationsInput | $Enums.SelectionRuleStatus;
    proposed_by_relation?: Prisma.UsersUpdateOneRequiredWithoutSelection_rules_proposed_by_relNestedInput;
    published_by_relation?: Prisma.UsersUpdateOneWithoutSelection_rules_published_by_relNestedInput;
    selection_rule_items_rule_id_rel?: Prisma.SelectionRuleItemsUpdateManyWithoutRule_id_relationNestedInput;
    exam_papers_rule_id_rel?: Prisma.ExamPapersUpdateManyWithoutRule_id_relationNestedInput;
};
export type SelectionRulesUncheckedUpdateWithoutSubject_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumSelectionRuleStatusFieldUpdateOperationsInput | $Enums.SelectionRuleStatus;
    proposed_by?: Prisma.StringFieldUpdateOperationsInput | string;
    published_by?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    selection_rule_items_rule_id_rel?: Prisma.SelectionRuleItemsUncheckedUpdateManyWithoutRule_id_relationNestedInput;
    exam_papers_rule_id_rel?: Prisma.ExamPapersUncheckedUpdateManyWithoutRule_id_relationNestedInput;
};
export type SelectionRulesUncheckedUpdateManyWithoutSubject_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumSelectionRuleStatusFieldUpdateOperationsInput | $Enums.SelectionRuleStatus;
    proposed_by?: Prisma.StringFieldUpdateOperationsInput | string;
    published_by?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type SelectionRulesCountOutputType = {
    selection_rule_items_rule_id_rel: number;
    exam_papers_rule_id_rel: number;
};
export type SelectionRulesCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    selection_rule_items_rule_id_rel?: boolean | SelectionRulesCountOutputTypeCountSelection_rule_items_rule_id_relArgs;
    exam_papers_rule_id_rel?: boolean | SelectionRulesCountOutputTypeCountExam_papers_rule_id_relArgs;
};
export type SelectionRulesCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SelectionRulesCountOutputTypeSelect<ExtArgs> | null;
};
export type SelectionRulesCountOutputTypeCountSelection_rule_items_rule_id_relArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SelectionRuleItemsWhereInput;
};
export type SelectionRulesCountOutputTypeCountExam_papers_rule_id_relArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ExamPapersWhereInput;
};
export type SelectionRulesSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    subject_id?: boolean;
    name?: boolean;
    status?: boolean;
    proposed_by?: boolean;
    published_by?: boolean;
    subject_id_relation?: boolean | Prisma.SubjectsDefaultArgs<ExtArgs>;
    proposed_by_relation?: boolean | Prisma.UsersDefaultArgs<ExtArgs>;
    published_by_relation?: boolean | Prisma.SelectionRules$published_by_relationArgs<ExtArgs>;
    selection_rule_items_rule_id_rel?: boolean | Prisma.SelectionRules$selection_rule_items_rule_id_relArgs<ExtArgs>;
    exam_papers_rule_id_rel?: boolean | Prisma.SelectionRules$exam_papers_rule_id_relArgs<ExtArgs>;
    _count?: boolean | Prisma.SelectionRulesCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["selectionRules"]>;
export type SelectionRulesSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    subject_id?: boolean;
    name?: boolean;
    status?: boolean;
    proposed_by?: boolean;
    published_by?: boolean;
    subject_id_relation?: boolean | Prisma.SubjectsDefaultArgs<ExtArgs>;
    proposed_by_relation?: boolean | Prisma.UsersDefaultArgs<ExtArgs>;
    published_by_relation?: boolean | Prisma.SelectionRules$published_by_relationArgs<ExtArgs>;
}, ExtArgs["result"]["selectionRules"]>;
export type SelectionRulesSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    subject_id?: boolean;
    name?: boolean;
    status?: boolean;
    proposed_by?: boolean;
    published_by?: boolean;
    subject_id_relation?: boolean | Prisma.SubjectsDefaultArgs<ExtArgs>;
    proposed_by_relation?: boolean | Prisma.UsersDefaultArgs<ExtArgs>;
    published_by_relation?: boolean | Prisma.SelectionRules$published_by_relationArgs<ExtArgs>;
}, ExtArgs["result"]["selectionRules"]>;
export type SelectionRulesSelectScalar = {
    id?: boolean;
    subject_id?: boolean;
    name?: boolean;
    status?: boolean;
    proposed_by?: boolean;
    published_by?: boolean;
};
export type SelectionRulesOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "subject_id" | "name" | "status" | "proposed_by" | "published_by", ExtArgs["result"]["selectionRules"]>;
export type SelectionRulesInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    subject_id_relation?: boolean | Prisma.SubjectsDefaultArgs<ExtArgs>;
    proposed_by_relation?: boolean | Prisma.UsersDefaultArgs<ExtArgs>;
    published_by_relation?: boolean | Prisma.SelectionRules$published_by_relationArgs<ExtArgs>;
    selection_rule_items_rule_id_rel?: boolean | Prisma.SelectionRules$selection_rule_items_rule_id_relArgs<ExtArgs>;
    exam_papers_rule_id_rel?: boolean | Prisma.SelectionRules$exam_papers_rule_id_relArgs<ExtArgs>;
    _count?: boolean | Prisma.SelectionRulesCountOutputTypeDefaultArgs<ExtArgs>;
};
export type SelectionRulesIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    subject_id_relation?: boolean | Prisma.SubjectsDefaultArgs<ExtArgs>;
    proposed_by_relation?: boolean | Prisma.UsersDefaultArgs<ExtArgs>;
    published_by_relation?: boolean | Prisma.SelectionRules$published_by_relationArgs<ExtArgs>;
};
export type SelectionRulesIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    subject_id_relation?: boolean | Prisma.SubjectsDefaultArgs<ExtArgs>;
    proposed_by_relation?: boolean | Prisma.UsersDefaultArgs<ExtArgs>;
    published_by_relation?: boolean | Prisma.SelectionRules$published_by_relationArgs<ExtArgs>;
};
export type $SelectionRulesPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "SelectionRules";
    objects: {
        subject_id_relation: Prisma.$SubjectsPayload<ExtArgs>;
        proposed_by_relation: Prisma.$UsersPayload<ExtArgs>;
        published_by_relation: Prisma.$UsersPayload<ExtArgs> | null;
        selection_rule_items_rule_id_rel: Prisma.$SelectionRuleItemsPayload<ExtArgs>[];
        exam_papers_rule_id_rel: Prisma.$ExamPapersPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        subject_id: string;
        name: string;
        status: $Enums.SelectionRuleStatus;
        proposed_by: string;
        published_by: string | null;
    }, ExtArgs["result"]["selectionRules"]>;
    composites: {};
};
export type SelectionRulesGetPayload<S extends boolean | null | undefined | SelectionRulesDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$SelectionRulesPayload, S>;
export type SelectionRulesCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<SelectionRulesFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: SelectionRulesCountAggregateInputType | true;
};
export interface SelectionRulesDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['SelectionRules'];
        meta: {
            name: 'SelectionRules';
        };
    };
    findUnique<T extends SelectionRulesFindUniqueArgs>(args: Prisma.SelectSubset<T, SelectionRulesFindUniqueArgs<ExtArgs>>): Prisma.Prisma__SelectionRulesClient<runtime.Types.Result.GetResult<Prisma.$SelectionRulesPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends SelectionRulesFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, SelectionRulesFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__SelectionRulesClient<runtime.Types.Result.GetResult<Prisma.$SelectionRulesPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends SelectionRulesFindFirstArgs>(args?: Prisma.SelectSubset<T, SelectionRulesFindFirstArgs<ExtArgs>>): Prisma.Prisma__SelectionRulesClient<runtime.Types.Result.GetResult<Prisma.$SelectionRulesPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends SelectionRulesFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, SelectionRulesFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__SelectionRulesClient<runtime.Types.Result.GetResult<Prisma.$SelectionRulesPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends SelectionRulesFindManyArgs>(args?: Prisma.SelectSubset<T, SelectionRulesFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SelectionRulesPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends SelectionRulesCreateArgs>(args: Prisma.SelectSubset<T, SelectionRulesCreateArgs<ExtArgs>>): Prisma.Prisma__SelectionRulesClient<runtime.Types.Result.GetResult<Prisma.$SelectionRulesPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends SelectionRulesCreateManyArgs>(args?: Prisma.SelectSubset<T, SelectionRulesCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends SelectionRulesCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, SelectionRulesCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SelectionRulesPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends SelectionRulesDeleteArgs>(args: Prisma.SelectSubset<T, SelectionRulesDeleteArgs<ExtArgs>>): Prisma.Prisma__SelectionRulesClient<runtime.Types.Result.GetResult<Prisma.$SelectionRulesPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends SelectionRulesUpdateArgs>(args: Prisma.SelectSubset<T, SelectionRulesUpdateArgs<ExtArgs>>): Prisma.Prisma__SelectionRulesClient<runtime.Types.Result.GetResult<Prisma.$SelectionRulesPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends SelectionRulesDeleteManyArgs>(args?: Prisma.SelectSubset<T, SelectionRulesDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends SelectionRulesUpdateManyArgs>(args: Prisma.SelectSubset<T, SelectionRulesUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends SelectionRulesUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, SelectionRulesUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SelectionRulesPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends SelectionRulesUpsertArgs>(args: Prisma.SelectSubset<T, SelectionRulesUpsertArgs<ExtArgs>>): Prisma.Prisma__SelectionRulesClient<runtime.Types.Result.GetResult<Prisma.$SelectionRulesPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends SelectionRulesCountArgs>(args?: Prisma.Subset<T, SelectionRulesCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], SelectionRulesCountAggregateOutputType> : number>;
    aggregate<T extends SelectionRulesAggregateArgs>(args: Prisma.Subset<T, SelectionRulesAggregateArgs>): Prisma.PrismaPromise<GetSelectionRulesAggregateType<T>>;
    groupBy<T extends SelectionRulesGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: SelectionRulesGroupByArgs['orderBy'];
    } : {
        orderBy?: SelectionRulesGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, SelectionRulesGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSelectionRulesGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: SelectionRulesFieldRefs;
}
export interface Prisma__SelectionRulesClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    subject_id_relation<T extends Prisma.SubjectsDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.SubjectsDefaultArgs<ExtArgs>>): Prisma.Prisma__SubjectsClient<runtime.Types.Result.GetResult<Prisma.$SubjectsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    proposed_by_relation<T extends Prisma.UsersDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.UsersDefaultArgs<ExtArgs>>): Prisma.Prisma__UsersClient<runtime.Types.Result.GetResult<Prisma.$UsersPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    published_by_relation<T extends Prisma.SelectionRules$published_by_relationArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.SelectionRules$published_by_relationArgs<ExtArgs>>): Prisma.Prisma__UsersClient<runtime.Types.Result.GetResult<Prisma.$UsersPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    selection_rule_items_rule_id_rel<T extends Prisma.SelectionRules$selection_rule_items_rule_id_relArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.SelectionRules$selection_rule_items_rule_id_relArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SelectionRuleItemsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    exam_papers_rule_id_rel<T extends Prisma.SelectionRules$exam_papers_rule_id_relArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.SelectionRules$exam_papers_rule_id_relArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ExamPapersPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface SelectionRulesFieldRefs {
    readonly id: Prisma.FieldRef<"SelectionRules", 'String'>;
    readonly subject_id: Prisma.FieldRef<"SelectionRules", 'String'>;
    readonly name: Prisma.FieldRef<"SelectionRules", 'String'>;
    readonly status: Prisma.FieldRef<"SelectionRules", 'SelectionRuleStatus'>;
    readonly proposed_by: Prisma.FieldRef<"SelectionRules", 'String'>;
    readonly published_by: Prisma.FieldRef<"SelectionRules", 'String'>;
}
export type SelectionRulesFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SelectionRulesSelect<ExtArgs> | null;
    omit?: Prisma.SelectionRulesOmit<ExtArgs> | null;
    include?: Prisma.SelectionRulesInclude<ExtArgs> | null;
    where: Prisma.SelectionRulesWhereUniqueInput;
};
export type SelectionRulesFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SelectionRulesSelect<ExtArgs> | null;
    omit?: Prisma.SelectionRulesOmit<ExtArgs> | null;
    include?: Prisma.SelectionRulesInclude<ExtArgs> | null;
    where: Prisma.SelectionRulesWhereUniqueInput;
};
export type SelectionRulesFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SelectionRulesSelect<ExtArgs> | null;
    omit?: Prisma.SelectionRulesOmit<ExtArgs> | null;
    include?: Prisma.SelectionRulesInclude<ExtArgs> | null;
    where?: Prisma.SelectionRulesWhereInput;
    orderBy?: Prisma.SelectionRulesOrderByWithRelationInput | Prisma.SelectionRulesOrderByWithRelationInput[];
    cursor?: Prisma.SelectionRulesWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.SelectionRulesScalarFieldEnum | Prisma.SelectionRulesScalarFieldEnum[];
};
export type SelectionRulesFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SelectionRulesSelect<ExtArgs> | null;
    omit?: Prisma.SelectionRulesOmit<ExtArgs> | null;
    include?: Prisma.SelectionRulesInclude<ExtArgs> | null;
    where?: Prisma.SelectionRulesWhereInput;
    orderBy?: Prisma.SelectionRulesOrderByWithRelationInput | Prisma.SelectionRulesOrderByWithRelationInput[];
    cursor?: Prisma.SelectionRulesWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.SelectionRulesScalarFieldEnum | Prisma.SelectionRulesScalarFieldEnum[];
};
export type SelectionRulesFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SelectionRulesSelect<ExtArgs> | null;
    omit?: Prisma.SelectionRulesOmit<ExtArgs> | null;
    include?: Prisma.SelectionRulesInclude<ExtArgs> | null;
    where?: Prisma.SelectionRulesWhereInput;
    orderBy?: Prisma.SelectionRulesOrderByWithRelationInput | Prisma.SelectionRulesOrderByWithRelationInput[];
    cursor?: Prisma.SelectionRulesWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.SelectionRulesScalarFieldEnum | Prisma.SelectionRulesScalarFieldEnum[];
};
export type SelectionRulesCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SelectionRulesSelect<ExtArgs> | null;
    omit?: Prisma.SelectionRulesOmit<ExtArgs> | null;
    include?: Prisma.SelectionRulesInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.SelectionRulesCreateInput, Prisma.SelectionRulesUncheckedCreateInput>;
};
export type SelectionRulesCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.SelectionRulesCreateManyInput | Prisma.SelectionRulesCreateManyInput[];
    skipDuplicates?: boolean;
};
export type SelectionRulesCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SelectionRulesSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.SelectionRulesOmit<ExtArgs> | null;
    data: Prisma.SelectionRulesCreateManyInput | Prisma.SelectionRulesCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.SelectionRulesIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type SelectionRulesUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SelectionRulesSelect<ExtArgs> | null;
    omit?: Prisma.SelectionRulesOmit<ExtArgs> | null;
    include?: Prisma.SelectionRulesInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.SelectionRulesUpdateInput, Prisma.SelectionRulesUncheckedUpdateInput>;
    where: Prisma.SelectionRulesWhereUniqueInput;
};
export type SelectionRulesUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.SelectionRulesUpdateManyMutationInput, Prisma.SelectionRulesUncheckedUpdateManyInput>;
    where?: Prisma.SelectionRulesWhereInput;
    limit?: number;
};
export type SelectionRulesUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SelectionRulesSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.SelectionRulesOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.SelectionRulesUpdateManyMutationInput, Prisma.SelectionRulesUncheckedUpdateManyInput>;
    where?: Prisma.SelectionRulesWhereInput;
    limit?: number;
    include?: Prisma.SelectionRulesIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type SelectionRulesUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SelectionRulesSelect<ExtArgs> | null;
    omit?: Prisma.SelectionRulesOmit<ExtArgs> | null;
    include?: Prisma.SelectionRulesInclude<ExtArgs> | null;
    where: Prisma.SelectionRulesWhereUniqueInput;
    create: Prisma.XOR<Prisma.SelectionRulesCreateInput, Prisma.SelectionRulesUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.SelectionRulesUpdateInput, Prisma.SelectionRulesUncheckedUpdateInput>;
};
export type SelectionRulesDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SelectionRulesSelect<ExtArgs> | null;
    omit?: Prisma.SelectionRulesOmit<ExtArgs> | null;
    include?: Prisma.SelectionRulesInclude<ExtArgs> | null;
    where: Prisma.SelectionRulesWhereUniqueInput;
};
export type SelectionRulesDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SelectionRulesWhereInput;
    limit?: number;
};
export type SelectionRules$published_by_relationArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UsersSelect<ExtArgs> | null;
    omit?: Prisma.UsersOmit<ExtArgs> | null;
    include?: Prisma.UsersInclude<ExtArgs> | null;
    where?: Prisma.UsersWhereInput;
};
export type SelectionRules$selection_rule_items_rule_id_relArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type SelectionRules$exam_papers_rule_id_relArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ExamPapersSelect<ExtArgs> | null;
    omit?: Prisma.ExamPapersOmit<ExtArgs> | null;
    include?: Prisma.ExamPapersInclude<ExtArgs> | null;
    where?: Prisma.ExamPapersWhereInput;
    orderBy?: Prisma.ExamPapersOrderByWithRelationInput | Prisma.ExamPapersOrderByWithRelationInput[];
    cursor?: Prisma.ExamPapersWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ExamPapersScalarFieldEnum | Prisma.ExamPapersScalarFieldEnum[];
};
export type SelectionRulesDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SelectionRulesSelect<ExtArgs> | null;
    omit?: Prisma.SelectionRulesOmit<ExtArgs> | null;
    include?: Prisma.SelectionRulesInclude<ExtArgs> | null;
};
