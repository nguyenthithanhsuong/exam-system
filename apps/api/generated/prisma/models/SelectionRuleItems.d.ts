import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums.js";
import type * as Prisma from "../internal/prismaNamespace.js";
export type SelectionRuleItemsModel = runtime.Types.Result.DefaultSelection<Prisma.$SelectionRuleItemsPayload>;
export type AggregateSelectionRuleItems = {
    _count: SelectionRuleItemsCountAggregateOutputType | null;
    _avg: SelectionRuleItemsAvgAggregateOutputType | null;
    _sum: SelectionRuleItemsSumAggregateOutputType | null;
    _min: SelectionRuleItemsMinAggregateOutputType | null;
    _max: SelectionRuleItemsMaxAggregateOutputType | null;
};
export type SelectionRuleItemsAvgAggregateOutputType = {
    difficulty_level: number | null;
    quantity: number | null;
    score_each: runtime.Decimal | null;
};
export type SelectionRuleItemsSumAggregateOutputType = {
    difficulty_level: number | null;
    quantity: number | null;
    score_each: runtime.Decimal | null;
};
export type SelectionRuleItemsMinAggregateOutputType = {
    id: string | null;
    rule_id: string | null;
    pool_id: string | null;
    knowledge_unit_id: string | null;
    difficulty_level: number | null;
    question_type: $Enums.QuestionType | null;
    quantity: number | null;
    score_each: runtime.Decimal | null;
};
export type SelectionRuleItemsMaxAggregateOutputType = {
    id: string | null;
    rule_id: string | null;
    pool_id: string | null;
    knowledge_unit_id: string | null;
    difficulty_level: number | null;
    question_type: $Enums.QuestionType | null;
    quantity: number | null;
    score_each: runtime.Decimal | null;
};
export type SelectionRuleItemsCountAggregateOutputType = {
    id: number;
    rule_id: number;
    pool_id: number;
    knowledge_unit_id: number;
    difficulty_level: number;
    question_type: number;
    quantity: number;
    score_each: number;
    _all: number;
};
export type SelectionRuleItemsAvgAggregateInputType = {
    difficulty_level?: true;
    quantity?: true;
    score_each?: true;
};
export type SelectionRuleItemsSumAggregateInputType = {
    difficulty_level?: true;
    quantity?: true;
    score_each?: true;
};
export type SelectionRuleItemsMinAggregateInputType = {
    id?: true;
    rule_id?: true;
    pool_id?: true;
    knowledge_unit_id?: true;
    difficulty_level?: true;
    question_type?: true;
    quantity?: true;
    score_each?: true;
};
export type SelectionRuleItemsMaxAggregateInputType = {
    id?: true;
    rule_id?: true;
    pool_id?: true;
    knowledge_unit_id?: true;
    difficulty_level?: true;
    question_type?: true;
    quantity?: true;
    score_each?: true;
};
export type SelectionRuleItemsCountAggregateInputType = {
    id?: true;
    rule_id?: true;
    pool_id?: true;
    knowledge_unit_id?: true;
    difficulty_level?: true;
    question_type?: true;
    quantity?: true;
    score_each?: true;
    _all?: true;
};
export type SelectionRuleItemsAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SelectionRuleItemsWhereInput;
    orderBy?: Prisma.SelectionRuleItemsOrderByWithRelationInput | Prisma.SelectionRuleItemsOrderByWithRelationInput[];
    cursor?: Prisma.SelectionRuleItemsWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | SelectionRuleItemsCountAggregateInputType;
    _avg?: SelectionRuleItemsAvgAggregateInputType;
    _sum?: SelectionRuleItemsSumAggregateInputType;
    _min?: SelectionRuleItemsMinAggregateInputType;
    _max?: SelectionRuleItemsMaxAggregateInputType;
};
export type GetSelectionRuleItemsAggregateType<T extends SelectionRuleItemsAggregateArgs> = {
    [P in keyof T & keyof AggregateSelectionRuleItems]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateSelectionRuleItems[P]> : Prisma.GetScalarType<T[P], AggregateSelectionRuleItems[P]>;
};
export type SelectionRuleItemsGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SelectionRuleItemsWhereInput;
    orderBy?: Prisma.SelectionRuleItemsOrderByWithAggregationInput | Prisma.SelectionRuleItemsOrderByWithAggregationInput[];
    by: Prisma.SelectionRuleItemsScalarFieldEnum[] | Prisma.SelectionRuleItemsScalarFieldEnum;
    having?: Prisma.SelectionRuleItemsScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: SelectionRuleItemsCountAggregateInputType | true;
    _avg?: SelectionRuleItemsAvgAggregateInputType;
    _sum?: SelectionRuleItemsSumAggregateInputType;
    _min?: SelectionRuleItemsMinAggregateInputType;
    _max?: SelectionRuleItemsMaxAggregateInputType;
};
export type SelectionRuleItemsGroupByOutputType = {
    id: string;
    rule_id: string;
    pool_id: string | null;
    knowledge_unit_id: string | null;
    difficulty_level: number | null;
    question_type: $Enums.QuestionType | null;
    quantity: number;
    score_each: runtime.Decimal | null;
    _count: SelectionRuleItemsCountAggregateOutputType | null;
    _avg: SelectionRuleItemsAvgAggregateOutputType | null;
    _sum: SelectionRuleItemsSumAggregateOutputType | null;
    _min: SelectionRuleItemsMinAggregateOutputType | null;
    _max: SelectionRuleItemsMaxAggregateOutputType | null;
};
export type GetSelectionRuleItemsGroupByPayload<T extends SelectionRuleItemsGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<SelectionRuleItemsGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof SelectionRuleItemsGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], SelectionRuleItemsGroupByOutputType[P]> : Prisma.GetScalarType<T[P], SelectionRuleItemsGroupByOutputType[P]>;
}>>;
export type SelectionRuleItemsWhereInput = {
    AND?: Prisma.SelectionRuleItemsWhereInput | Prisma.SelectionRuleItemsWhereInput[];
    OR?: Prisma.SelectionRuleItemsWhereInput[];
    NOT?: Prisma.SelectionRuleItemsWhereInput | Prisma.SelectionRuleItemsWhereInput[];
    id?: Prisma.UuidFilter<"SelectionRuleItems"> | string;
    rule_id?: Prisma.UuidFilter<"SelectionRuleItems"> | string;
    pool_id?: Prisma.UuidNullableFilter<"SelectionRuleItems"> | string | null;
    knowledge_unit_id?: Prisma.UuidNullableFilter<"SelectionRuleItems"> | string | null;
    difficulty_level?: Prisma.IntNullableFilter<"SelectionRuleItems"> | number | null;
    question_type?: Prisma.EnumQuestionTypeNullableFilter<"SelectionRuleItems"> | $Enums.QuestionType | null;
    quantity?: Prisma.IntFilter<"SelectionRuleItems"> | number;
    score_each?: Prisma.DecimalNullableFilter<"SelectionRuleItems"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    rule_id_relation?: Prisma.XOR<Prisma.SelectionRulesScalarRelationFilter, Prisma.SelectionRulesWhereInput>;
    pool_id_relation?: Prisma.XOR<Prisma.QuestionPoolsNullableScalarRelationFilter, Prisma.QuestionPoolsWhereInput> | null;
    knowledge_unit_id_relation?: Prisma.XOR<Prisma.KnowledgeUnitsNullableScalarRelationFilter, Prisma.KnowledgeUnitsWhereInput> | null;
};
export type SelectionRuleItemsOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    rule_id?: Prisma.SortOrder;
    pool_id?: Prisma.SortOrderInput | Prisma.SortOrder;
    knowledge_unit_id?: Prisma.SortOrderInput | Prisma.SortOrder;
    difficulty_level?: Prisma.SortOrderInput | Prisma.SortOrder;
    question_type?: Prisma.SortOrderInput | Prisma.SortOrder;
    quantity?: Prisma.SortOrder;
    score_each?: Prisma.SortOrderInput | Prisma.SortOrder;
    rule_id_relation?: Prisma.SelectionRulesOrderByWithRelationInput;
    pool_id_relation?: Prisma.QuestionPoolsOrderByWithRelationInput;
    knowledge_unit_id_relation?: Prisma.KnowledgeUnitsOrderByWithRelationInput;
};
export type SelectionRuleItemsWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.SelectionRuleItemsWhereInput | Prisma.SelectionRuleItemsWhereInput[];
    OR?: Prisma.SelectionRuleItemsWhereInput[];
    NOT?: Prisma.SelectionRuleItemsWhereInput | Prisma.SelectionRuleItemsWhereInput[];
    rule_id?: Prisma.UuidFilter<"SelectionRuleItems"> | string;
    pool_id?: Prisma.UuidNullableFilter<"SelectionRuleItems"> | string | null;
    knowledge_unit_id?: Prisma.UuidNullableFilter<"SelectionRuleItems"> | string | null;
    difficulty_level?: Prisma.IntNullableFilter<"SelectionRuleItems"> | number | null;
    question_type?: Prisma.EnumQuestionTypeNullableFilter<"SelectionRuleItems"> | $Enums.QuestionType | null;
    quantity?: Prisma.IntFilter<"SelectionRuleItems"> | number;
    score_each?: Prisma.DecimalNullableFilter<"SelectionRuleItems"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    rule_id_relation?: Prisma.XOR<Prisma.SelectionRulesScalarRelationFilter, Prisma.SelectionRulesWhereInput>;
    pool_id_relation?: Prisma.XOR<Prisma.QuestionPoolsNullableScalarRelationFilter, Prisma.QuestionPoolsWhereInput> | null;
    knowledge_unit_id_relation?: Prisma.XOR<Prisma.KnowledgeUnitsNullableScalarRelationFilter, Prisma.KnowledgeUnitsWhereInput> | null;
}, "id">;
export type SelectionRuleItemsOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    rule_id?: Prisma.SortOrder;
    pool_id?: Prisma.SortOrderInput | Prisma.SortOrder;
    knowledge_unit_id?: Prisma.SortOrderInput | Prisma.SortOrder;
    difficulty_level?: Prisma.SortOrderInput | Prisma.SortOrder;
    question_type?: Prisma.SortOrderInput | Prisma.SortOrder;
    quantity?: Prisma.SortOrder;
    score_each?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.SelectionRuleItemsCountOrderByAggregateInput;
    _avg?: Prisma.SelectionRuleItemsAvgOrderByAggregateInput;
    _max?: Prisma.SelectionRuleItemsMaxOrderByAggregateInput;
    _min?: Prisma.SelectionRuleItemsMinOrderByAggregateInput;
    _sum?: Prisma.SelectionRuleItemsSumOrderByAggregateInput;
};
export type SelectionRuleItemsScalarWhereWithAggregatesInput = {
    AND?: Prisma.SelectionRuleItemsScalarWhereWithAggregatesInput | Prisma.SelectionRuleItemsScalarWhereWithAggregatesInput[];
    OR?: Prisma.SelectionRuleItemsScalarWhereWithAggregatesInput[];
    NOT?: Prisma.SelectionRuleItemsScalarWhereWithAggregatesInput | Prisma.SelectionRuleItemsScalarWhereWithAggregatesInput[];
    id?: Prisma.UuidWithAggregatesFilter<"SelectionRuleItems"> | string;
    rule_id?: Prisma.UuidWithAggregatesFilter<"SelectionRuleItems"> | string;
    pool_id?: Prisma.UuidNullableWithAggregatesFilter<"SelectionRuleItems"> | string | null;
    knowledge_unit_id?: Prisma.UuidNullableWithAggregatesFilter<"SelectionRuleItems"> | string | null;
    difficulty_level?: Prisma.IntNullableWithAggregatesFilter<"SelectionRuleItems"> | number | null;
    question_type?: Prisma.EnumQuestionTypeNullableWithAggregatesFilter<"SelectionRuleItems"> | $Enums.QuestionType | null;
    quantity?: Prisma.IntWithAggregatesFilter<"SelectionRuleItems"> | number;
    score_each?: Prisma.DecimalNullableWithAggregatesFilter<"SelectionRuleItems"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
};
export type SelectionRuleItemsCreateInput = {
    id?: string;
    difficulty_level?: number | null;
    question_type?: $Enums.QuestionType | null;
    quantity: number;
    score_each?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    rule_id_relation: Prisma.SelectionRulesCreateNestedOneWithoutSelection_rule_items_rule_id_relInput;
    pool_id_relation?: Prisma.QuestionPoolsCreateNestedOneWithoutSelection_rule_items_pool_id_relInput;
    knowledge_unit_id_relation?: Prisma.KnowledgeUnitsCreateNestedOneWithoutSelection_rule_items_knowledge_unit_id_relInput;
};
export type SelectionRuleItemsUncheckedCreateInput = {
    id?: string;
    rule_id: string;
    pool_id?: string | null;
    knowledge_unit_id?: string | null;
    difficulty_level?: number | null;
    question_type?: $Enums.QuestionType | null;
    quantity: number;
    score_each?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
};
export type SelectionRuleItemsUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    difficulty_level?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    question_type?: Prisma.NullableEnumQuestionTypeFieldUpdateOperationsInput | $Enums.QuestionType | null;
    quantity?: Prisma.IntFieldUpdateOperationsInput | number;
    score_each?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    rule_id_relation?: Prisma.SelectionRulesUpdateOneRequiredWithoutSelection_rule_items_rule_id_relNestedInput;
    pool_id_relation?: Prisma.QuestionPoolsUpdateOneWithoutSelection_rule_items_pool_id_relNestedInput;
    knowledge_unit_id_relation?: Prisma.KnowledgeUnitsUpdateOneWithoutSelection_rule_items_knowledge_unit_id_relNestedInput;
};
export type SelectionRuleItemsUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    rule_id?: Prisma.StringFieldUpdateOperationsInput | string;
    pool_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    knowledge_unit_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    difficulty_level?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    question_type?: Prisma.NullableEnumQuestionTypeFieldUpdateOperationsInput | $Enums.QuestionType | null;
    quantity?: Prisma.IntFieldUpdateOperationsInput | number;
    score_each?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
};
export type SelectionRuleItemsCreateManyInput = {
    id?: string;
    rule_id: string;
    pool_id?: string | null;
    knowledge_unit_id?: string | null;
    difficulty_level?: number | null;
    question_type?: $Enums.QuestionType | null;
    quantity: number;
    score_each?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
};
export type SelectionRuleItemsUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    difficulty_level?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    question_type?: Prisma.NullableEnumQuestionTypeFieldUpdateOperationsInput | $Enums.QuestionType | null;
    quantity?: Prisma.IntFieldUpdateOperationsInput | number;
    score_each?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
};
export type SelectionRuleItemsUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    rule_id?: Prisma.StringFieldUpdateOperationsInput | string;
    pool_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    knowledge_unit_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    difficulty_level?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    question_type?: Prisma.NullableEnumQuestionTypeFieldUpdateOperationsInput | $Enums.QuestionType | null;
    quantity?: Prisma.IntFieldUpdateOperationsInput | number;
    score_each?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
};
export type SelectionRuleItemsListRelationFilter = {
    every?: Prisma.SelectionRuleItemsWhereInput;
    some?: Prisma.SelectionRuleItemsWhereInput;
    none?: Prisma.SelectionRuleItemsWhereInput;
};
export type SelectionRuleItemsOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type SelectionRuleItemsCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    rule_id?: Prisma.SortOrder;
    pool_id?: Prisma.SortOrder;
    knowledge_unit_id?: Prisma.SortOrder;
    difficulty_level?: Prisma.SortOrder;
    question_type?: Prisma.SortOrder;
    quantity?: Prisma.SortOrder;
    score_each?: Prisma.SortOrder;
};
export type SelectionRuleItemsAvgOrderByAggregateInput = {
    difficulty_level?: Prisma.SortOrder;
    quantity?: Prisma.SortOrder;
    score_each?: Prisma.SortOrder;
};
export type SelectionRuleItemsMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    rule_id?: Prisma.SortOrder;
    pool_id?: Prisma.SortOrder;
    knowledge_unit_id?: Prisma.SortOrder;
    difficulty_level?: Prisma.SortOrder;
    question_type?: Prisma.SortOrder;
    quantity?: Prisma.SortOrder;
    score_each?: Prisma.SortOrder;
};
export type SelectionRuleItemsMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    rule_id?: Prisma.SortOrder;
    pool_id?: Prisma.SortOrder;
    knowledge_unit_id?: Prisma.SortOrder;
    difficulty_level?: Prisma.SortOrder;
    question_type?: Prisma.SortOrder;
    quantity?: Prisma.SortOrder;
    score_each?: Prisma.SortOrder;
};
export type SelectionRuleItemsSumOrderByAggregateInput = {
    difficulty_level?: Prisma.SortOrder;
    quantity?: Prisma.SortOrder;
    score_each?: Prisma.SortOrder;
};
export type SelectionRuleItemsCreateNestedManyWithoutKnowledge_unit_id_relationInput = {
    create?: Prisma.XOR<Prisma.SelectionRuleItemsCreateWithoutKnowledge_unit_id_relationInput, Prisma.SelectionRuleItemsUncheckedCreateWithoutKnowledge_unit_id_relationInput> | Prisma.SelectionRuleItemsCreateWithoutKnowledge_unit_id_relationInput[] | Prisma.SelectionRuleItemsUncheckedCreateWithoutKnowledge_unit_id_relationInput[];
    connectOrCreate?: Prisma.SelectionRuleItemsCreateOrConnectWithoutKnowledge_unit_id_relationInput | Prisma.SelectionRuleItemsCreateOrConnectWithoutKnowledge_unit_id_relationInput[];
    createMany?: Prisma.SelectionRuleItemsCreateManyKnowledge_unit_id_relationInputEnvelope;
    connect?: Prisma.SelectionRuleItemsWhereUniqueInput | Prisma.SelectionRuleItemsWhereUniqueInput[];
};
export type SelectionRuleItemsUncheckedCreateNestedManyWithoutKnowledge_unit_id_relationInput = {
    create?: Prisma.XOR<Prisma.SelectionRuleItemsCreateWithoutKnowledge_unit_id_relationInput, Prisma.SelectionRuleItemsUncheckedCreateWithoutKnowledge_unit_id_relationInput> | Prisma.SelectionRuleItemsCreateWithoutKnowledge_unit_id_relationInput[] | Prisma.SelectionRuleItemsUncheckedCreateWithoutKnowledge_unit_id_relationInput[];
    connectOrCreate?: Prisma.SelectionRuleItemsCreateOrConnectWithoutKnowledge_unit_id_relationInput | Prisma.SelectionRuleItemsCreateOrConnectWithoutKnowledge_unit_id_relationInput[];
    createMany?: Prisma.SelectionRuleItemsCreateManyKnowledge_unit_id_relationInputEnvelope;
    connect?: Prisma.SelectionRuleItemsWhereUniqueInput | Prisma.SelectionRuleItemsWhereUniqueInput[];
};
export type SelectionRuleItemsUpdateManyWithoutKnowledge_unit_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.SelectionRuleItemsCreateWithoutKnowledge_unit_id_relationInput, Prisma.SelectionRuleItemsUncheckedCreateWithoutKnowledge_unit_id_relationInput> | Prisma.SelectionRuleItemsCreateWithoutKnowledge_unit_id_relationInput[] | Prisma.SelectionRuleItemsUncheckedCreateWithoutKnowledge_unit_id_relationInput[];
    connectOrCreate?: Prisma.SelectionRuleItemsCreateOrConnectWithoutKnowledge_unit_id_relationInput | Prisma.SelectionRuleItemsCreateOrConnectWithoutKnowledge_unit_id_relationInput[];
    upsert?: Prisma.SelectionRuleItemsUpsertWithWhereUniqueWithoutKnowledge_unit_id_relationInput | Prisma.SelectionRuleItemsUpsertWithWhereUniqueWithoutKnowledge_unit_id_relationInput[];
    createMany?: Prisma.SelectionRuleItemsCreateManyKnowledge_unit_id_relationInputEnvelope;
    set?: Prisma.SelectionRuleItemsWhereUniqueInput | Prisma.SelectionRuleItemsWhereUniqueInput[];
    disconnect?: Prisma.SelectionRuleItemsWhereUniqueInput | Prisma.SelectionRuleItemsWhereUniqueInput[];
    delete?: Prisma.SelectionRuleItemsWhereUniqueInput | Prisma.SelectionRuleItemsWhereUniqueInput[];
    connect?: Prisma.SelectionRuleItemsWhereUniqueInput | Prisma.SelectionRuleItemsWhereUniqueInput[];
    update?: Prisma.SelectionRuleItemsUpdateWithWhereUniqueWithoutKnowledge_unit_id_relationInput | Prisma.SelectionRuleItemsUpdateWithWhereUniqueWithoutKnowledge_unit_id_relationInput[];
    updateMany?: Prisma.SelectionRuleItemsUpdateManyWithWhereWithoutKnowledge_unit_id_relationInput | Prisma.SelectionRuleItemsUpdateManyWithWhereWithoutKnowledge_unit_id_relationInput[];
    deleteMany?: Prisma.SelectionRuleItemsScalarWhereInput | Prisma.SelectionRuleItemsScalarWhereInput[];
};
export type SelectionRuleItemsUncheckedUpdateManyWithoutKnowledge_unit_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.SelectionRuleItemsCreateWithoutKnowledge_unit_id_relationInput, Prisma.SelectionRuleItemsUncheckedCreateWithoutKnowledge_unit_id_relationInput> | Prisma.SelectionRuleItemsCreateWithoutKnowledge_unit_id_relationInput[] | Prisma.SelectionRuleItemsUncheckedCreateWithoutKnowledge_unit_id_relationInput[];
    connectOrCreate?: Prisma.SelectionRuleItemsCreateOrConnectWithoutKnowledge_unit_id_relationInput | Prisma.SelectionRuleItemsCreateOrConnectWithoutKnowledge_unit_id_relationInput[];
    upsert?: Prisma.SelectionRuleItemsUpsertWithWhereUniqueWithoutKnowledge_unit_id_relationInput | Prisma.SelectionRuleItemsUpsertWithWhereUniqueWithoutKnowledge_unit_id_relationInput[];
    createMany?: Prisma.SelectionRuleItemsCreateManyKnowledge_unit_id_relationInputEnvelope;
    set?: Prisma.SelectionRuleItemsWhereUniqueInput | Prisma.SelectionRuleItemsWhereUniqueInput[];
    disconnect?: Prisma.SelectionRuleItemsWhereUniqueInput | Prisma.SelectionRuleItemsWhereUniqueInput[];
    delete?: Prisma.SelectionRuleItemsWhereUniqueInput | Prisma.SelectionRuleItemsWhereUniqueInput[];
    connect?: Prisma.SelectionRuleItemsWhereUniqueInput | Prisma.SelectionRuleItemsWhereUniqueInput[];
    update?: Prisma.SelectionRuleItemsUpdateWithWhereUniqueWithoutKnowledge_unit_id_relationInput | Prisma.SelectionRuleItemsUpdateWithWhereUniqueWithoutKnowledge_unit_id_relationInput[];
    updateMany?: Prisma.SelectionRuleItemsUpdateManyWithWhereWithoutKnowledge_unit_id_relationInput | Prisma.SelectionRuleItemsUpdateManyWithWhereWithoutKnowledge_unit_id_relationInput[];
    deleteMany?: Prisma.SelectionRuleItemsScalarWhereInput | Prisma.SelectionRuleItemsScalarWhereInput[];
};
export type SelectionRuleItemsCreateNestedManyWithoutPool_id_relationInput = {
    create?: Prisma.XOR<Prisma.SelectionRuleItemsCreateWithoutPool_id_relationInput, Prisma.SelectionRuleItemsUncheckedCreateWithoutPool_id_relationInput> | Prisma.SelectionRuleItemsCreateWithoutPool_id_relationInput[] | Prisma.SelectionRuleItemsUncheckedCreateWithoutPool_id_relationInput[];
    connectOrCreate?: Prisma.SelectionRuleItemsCreateOrConnectWithoutPool_id_relationInput | Prisma.SelectionRuleItemsCreateOrConnectWithoutPool_id_relationInput[];
    createMany?: Prisma.SelectionRuleItemsCreateManyPool_id_relationInputEnvelope;
    connect?: Prisma.SelectionRuleItemsWhereUniqueInput | Prisma.SelectionRuleItemsWhereUniqueInput[];
};
export type SelectionRuleItemsUncheckedCreateNestedManyWithoutPool_id_relationInput = {
    create?: Prisma.XOR<Prisma.SelectionRuleItemsCreateWithoutPool_id_relationInput, Prisma.SelectionRuleItemsUncheckedCreateWithoutPool_id_relationInput> | Prisma.SelectionRuleItemsCreateWithoutPool_id_relationInput[] | Prisma.SelectionRuleItemsUncheckedCreateWithoutPool_id_relationInput[];
    connectOrCreate?: Prisma.SelectionRuleItemsCreateOrConnectWithoutPool_id_relationInput | Prisma.SelectionRuleItemsCreateOrConnectWithoutPool_id_relationInput[];
    createMany?: Prisma.SelectionRuleItemsCreateManyPool_id_relationInputEnvelope;
    connect?: Prisma.SelectionRuleItemsWhereUniqueInput | Prisma.SelectionRuleItemsWhereUniqueInput[];
};
export type SelectionRuleItemsUpdateManyWithoutPool_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.SelectionRuleItemsCreateWithoutPool_id_relationInput, Prisma.SelectionRuleItemsUncheckedCreateWithoutPool_id_relationInput> | Prisma.SelectionRuleItemsCreateWithoutPool_id_relationInput[] | Prisma.SelectionRuleItemsUncheckedCreateWithoutPool_id_relationInput[];
    connectOrCreate?: Prisma.SelectionRuleItemsCreateOrConnectWithoutPool_id_relationInput | Prisma.SelectionRuleItemsCreateOrConnectWithoutPool_id_relationInput[];
    upsert?: Prisma.SelectionRuleItemsUpsertWithWhereUniqueWithoutPool_id_relationInput | Prisma.SelectionRuleItemsUpsertWithWhereUniqueWithoutPool_id_relationInput[];
    createMany?: Prisma.SelectionRuleItemsCreateManyPool_id_relationInputEnvelope;
    set?: Prisma.SelectionRuleItemsWhereUniqueInput | Prisma.SelectionRuleItemsWhereUniqueInput[];
    disconnect?: Prisma.SelectionRuleItemsWhereUniqueInput | Prisma.SelectionRuleItemsWhereUniqueInput[];
    delete?: Prisma.SelectionRuleItemsWhereUniqueInput | Prisma.SelectionRuleItemsWhereUniqueInput[];
    connect?: Prisma.SelectionRuleItemsWhereUniqueInput | Prisma.SelectionRuleItemsWhereUniqueInput[];
    update?: Prisma.SelectionRuleItemsUpdateWithWhereUniqueWithoutPool_id_relationInput | Prisma.SelectionRuleItemsUpdateWithWhereUniqueWithoutPool_id_relationInput[];
    updateMany?: Prisma.SelectionRuleItemsUpdateManyWithWhereWithoutPool_id_relationInput | Prisma.SelectionRuleItemsUpdateManyWithWhereWithoutPool_id_relationInput[];
    deleteMany?: Prisma.SelectionRuleItemsScalarWhereInput | Prisma.SelectionRuleItemsScalarWhereInput[];
};
export type SelectionRuleItemsUncheckedUpdateManyWithoutPool_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.SelectionRuleItemsCreateWithoutPool_id_relationInput, Prisma.SelectionRuleItemsUncheckedCreateWithoutPool_id_relationInput> | Prisma.SelectionRuleItemsCreateWithoutPool_id_relationInput[] | Prisma.SelectionRuleItemsUncheckedCreateWithoutPool_id_relationInput[];
    connectOrCreate?: Prisma.SelectionRuleItemsCreateOrConnectWithoutPool_id_relationInput | Prisma.SelectionRuleItemsCreateOrConnectWithoutPool_id_relationInput[];
    upsert?: Prisma.SelectionRuleItemsUpsertWithWhereUniqueWithoutPool_id_relationInput | Prisma.SelectionRuleItemsUpsertWithWhereUniqueWithoutPool_id_relationInput[];
    createMany?: Prisma.SelectionRuleItemsCreateManyPool_id_relationInputEnvelope;
    set?: Prisma.SelectionRuleItemsWhereUniqueInput | Prisma.SelectionRuleItemsWhereUniqueInput[];
    disconnect?: Prisma.SelectionRuleItemsWhereUniqueInput | Prisma.SelectionRuleItemsWhereUniqueInput[];
    delete?: Prisma.SelectionRuleItemsWhereUniqueInput | Prisma.SelectionRuleItemsWhereUniqueInput[];
    connect?: Prisma.SelectionRuleItemsWhereUniqueInput | Prisma.SelectionRuleItemsWhereUniqueInput[];
    update?: Prisma.SelectionRuleItemsUpdateWithWhereUniqueWithoutPool_id_relationInput | Prisma.SelectionRuleItemsUpdateWithWhereUniqueWithoutPool_id_relationInput[];
    updateMany?: Prisma.SelectionRuleItemsUpdateManyWithWhereWithoutPool_id_relationInput | Prisma.SelectionRuleItemsUpdateManyWithWhereWithoutPool_id_relationInput[];
    deleteMany?: Prisma.SelectionRuleItemsScalarWhereInput | Prisma.SelectionRuleItemsScalarWhereInput[];
};
export type SelectionRuleItemsCreateNestedManyWithoutRule_id_relationInput = {
    create?: Prisma.XOR<Prisma.SelectionRuleItemsCreateWithoutRule_id_relationInput, Prisma.SelectionRuleItemsUncheckedCreateWithoutRule_id_relationInput> | Prisma.SelectionRuleItemsCreateWithoutRule_id_relationInput[] | Prisma.SelectionRuleItemsUncheckedCreateWithoutRule_id_relationInput[];
    connectOrCreate?: Prisma.SelectionRuleItemsCreateOrConnectWithoutRule_id_relationInput | Prisma.SelectionRuleItemsCreateOrConnectWithoutRule_id_relationInput[];
    createMany?: Prisma.SelectionRuleItemsCreateManyRule_id_relationInputEnvelope;
    connect?: Prisma.SelectionRuleItemsWhereUniqueInput | Prisma.SelectionRuleItemsWhereUniqueInput[];
};
export type SelectionRuleItemsUncheckedCreateNestedManyWithoutRule_id_relationInput = {
    create?: Prisma.XOR<Prisma.SelectionRuleItemsCreateWithoutRule_id_relationInput, Prisma.SelectionRuleItemsUncheckedCreateWithoutRule_id_relationInput> | Prisma.SelectionRuleItemsCreateWithoutRule_id_relationInput[] | Prisma.SelectionRuleItemsUncheckedCreateWithoutRule_id_relationInput[];
    connectOrCreate?: Prisma.SelectionRuleItemsCreateOrConnectWithoutRule_id_relationInput | Prisma.SelectionRuleItemsCreateOrConnectWithoutRule_id_relationInput[];
    createMany?: Prisma.SelectionRuleItemsCreateManyRule_id_relationInputEnvelope;
    connect?: Prisma.SelectionRuleItemsWhereUniqueInput | Prisma.SelectionRuleItemsWhereUniqueInput[];
};
export type SelectionRuleItemsUpdateManyWithoutRule_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.SelectionRuleItemsCreateWithoutRule_id_relationInput, Prisma.SelectionRuleItemsUncheckedCreateWithoutRule_id_relationInput> | Prisma.SelectionRuleItemsCreateWithoutRule_id_relationInput[] | Prisma.SelectionRuleItemsUncheckedCreateWithoutRule_id_relationInput[];
    connectOrCreate?: Prisma.SelectionRuleItemsCreateOrConnectWithoutRule_id_relationInput | Prisma.SelectionRuleItemsCreateOrConnectWithoutRule_id_relationInput[];
    upsert?: Prisma.SelectionRuleItemsUpsertWithWhereUniqueWithoutRule_id_relationInput | Prisma.SelectionRuleItemsUpsertWithWhereUniqueWithoutRule_id_relationInput[];
    createMany?: Prisma.SelectionRuleItemsCreateManyRule_id_relationInputEnvelope;
    set?: Prisma.SelectionRuleItemsWhereUniqueInput | Prisma.SelectionRuleItemsWhereUniqueInput[];
    disconnect?: Prisma.SelectionRuleItemsWhereUniqueInput | Prisma.SelectionRuleItemsWhereUniqueInput[];
    delete?: Prisma.SelectionRuleItemsWhereUniqueInput | Prisma.SelectionRuleItemsWhereUniqueInput[];
    connect?: Prisma.SelectionRuleItemsWhereUniqueInput | Prisma.SelectionRuleItemsWhereUniqueInput[];
    update?: Prisma.SelectionRuleItemsUpdateWithWhereUniqueWithoutRule_id_relationInput | Prisma.SelectionRuleItemsUpdateWithWhereUniqueWithoutRule_id_relationInput[];
    updateMany?: Prisma.SelectionRuleItemsUpdateManyWithWhereWithoutRule_id_relationInput | Prisma.SelectionRuleItemsUpdateManyWithWhereWithoutRule_id_relationInput[];
    deleteMany?: Prisma.SelectionRuleItemsScalarWhereInput | Prisma.SelectionRuleItemsScalarWhereInput[];
};
export type SelectionRuleItemsUncheckedUpdateManyWithoutRule_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.SelectionRuleItemsCreateWithoutRule_id_relationInput, Prisma.SelectionRuleItemsUncheckedCreateWithoutRule_id_relationInput> | Prisma.SelectionRuleItemsCreateWithoutRule_id_relationInput[] | Prisma.SelectionRuleItemsUncheckedCreateWithoutRule_id_relationInput[];
    connectOrCreate?: Prisma.SelectionRuleItemsCreateOrConnectWithoutRule_id_relationInput | Prisma.SelectionRuleItemsCreateOrConnectWithoutRule_id_relationInput[];
    upsert?: Prisma.SelectionRuleItemsUpsertWithWhereUniqueWithoutRule_id_relationInput | Prisma.SelectionRuleItemsUpsertWithWhereUniqueWithoutRule_id_relationInput[];
    createMany?: Prisma.SelectionRuleItemsCreateManyRule_id_relationInputEnvelope;
    set?: Prisma.SelectionRuleItemsWhereUniqueInput | Prisma.SelectionRuleItemsWhereUniqueInput[];
    disconnect?: Prisma.SelectionRuleItemsWhereUniqueInput | Prisma.SelectionRuleItemsWhereUniqueInput[];
    delete?: Prisma.SelectionRuleItemsWhereUniqueInput | Prisma.SelectionRuleItemsWhereUniqueInput[];
    connect?: Prisma.SelectionRuleItemsWhereUniqueInput | Prisma.SelectionRuleItemsWhereUniqueInput[];
    update?: Prisma.SelectionRuleItemsUpdateWithWhereUniqueWithoutRule_id_relationInput | Prisma.SelectionRuleItemsUpdateWithWhereUniqueWithoutRule_id_relationInput[];
    updateMany?: Prisma.SelectionRuleItemsUpdateManyWithWhereWithoutRule_id_relationInput | Prisma.SelectionRuleItemsUpdateManyWithWhereWithoutRule_id_relationInput[];
    deleteMany?: Prisma.SelectionRuleItemsScalarWhereInput | Prisma.SelectionRuleItemsScalarWhereInput[];
};
export type NullableIntFieldUpdateOperationsInput = {
    set?: number | null;
    increment?: number;
    decrement?: number;
    multiply?: number;
    divide?: number;
};
export type NullableEnumQuestionTypeFieldUpdateOperationsInput = {
    set?: $Enums.QuestionType | null;
};
export type NullableDecimalFieldUpdateOperationsInput = {
    set?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    increment?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    decrement?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    multiply?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    divide?: runtime.Decimal | runtime.DecimalJsLike | number | string;
};
export type SelectionRuleItemsCreateWithoutKnowledge_unit_id_relationInput = {
    id?: string;
    difficulty_level?: number | null;
    question_type?: $Enums.QuestionType | null;
    quantity: number;
    score_each?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    rule_id_relation: Prisma.SelectionRulesCreateNestedOneWithoutSelection_rule_items_rule_id_relInput;
    pool_id_relation?: Prisma.QuestionPoolsCreateNestedOneWithoutSelection_rule_items_pool_id_relInput;
};
export type SelectionRuleItemsUncheckedCreateWithoutKnowledge_unit_id_relationInput = {
    id?: string;
    rule_id: string;
    pool_id?: string | null;
    difficulty_level?: number | null;
    question_type?: $Enums.QuestionType | null;
    quantity: number;
    score_each?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
};
export type SelectionRuleItemsCreateOrConnectWithoutKnowledge_unit_id_relationInput = {
    where: Prisma.SelectionRuleItemsWhereUniqueInput;
    create: Prisma.XOR<Prisma.SelectionRuleItemsCreateWithoutKnowledge_unit_id_relationInput, Prisma.SelectionRuleItemsUncheckedCreateWithoutKnowledge_unit_id_relationInput>;
};
export type SelectionRuleItemsCreateManyKnowledge_unit_id_relationInputEnvelope = {
    data: Prisma.SelectionRuleItemsCreateManyKnowledge_unit_id_relationInput | Prisma.SelectionRuleItemsCreateManyKnowledge_unit_id_relationInput[];
    skipDuplicates?: boolean;
};
export type SelectionRuleItemsUpsertWithWhereUniqueWithoutKnowledge_unit_id_relationInput = {
    where: Prisma.SelectionRuleItemsWhereUniqueInput;
    update: Prisma.XOR<Prisma.SelectionRuleItemsUpdateWithoutKnowledge_unit_id_relationInput, Prisma.SelectionRuleItemsUncheckedUpdateWithoutKnowledge_unit_id_relationInput>;
    create: Prisma.XOR<Prisma.SelectionRuleItemsCreateWithoutKnowledge_unit_id_relationInput, Prisma.SelectionRuleItemsUncheckedCreateWithoutKnowledge_unit_id_relationInput>;
};
export type SelectionRuleItemsUpdateWithWhereUniqueWithoutKnowledge_unit_id_relationInput = {
    where: Prisma.SelectionRuleItemsWhereUniqueInput;
    data: Prisma.XOR<Prisma.SelectionRuleItemsUpdateWithoutKnowledge_unit_id_relationInput, Prisma.SelectionRuleItemsUncheckedUpdateWithoutKnowledge_unit_id_relationInput>;
};
export type SelectionRuleItemsUpdateManyWithWhereWithoutKnowledge_unit_id_relationInput = {
    where: Prisma.SelectionRuleItemsScalarWhereInput;
    data: Prisma.XOR<Prisma.SelectionRuleItemsUpdateManyMutationInput, Prisma.SelectionRuleItemsUncheckedUpdateManyWithoutKnowledge_unit_id_relationInput>;
};
export type SelectionRuleItemsScalarWhereInput = {
    AND?: Prisma.SelectionRuleItemsScalarWhereInput | Prisma.SelectionRuleItemsScalarWhereInput[];
    OR?: Prisma.SelectionRuleItemsScalarWhereInput[];
    NOT?: Prisma.SelectionRuleItemsScalarWhereInput | Prisma.SelectionRuleItemsScalarWhereInput[];
    id?: Prisma.UuidFilter<"SelectionRuleItems"> | string;
    rule_id?: Prisma.UuidFilter<"SelectionRuleItems"> | string;
    pool_id?: Prisma.UuidNullableFilter<"SelectionRuleItems"> | string | null;
    knowledge_unit_id?: Prisma.UuidNullableFilter<"SelectionRuleItems"> | string | null;
    difficulty_level?: Prisma.IntNullableFilter<"SelectionRuleItems"> | number | null;
    question_type?: Prisma.EnumQuestionTypeNullableFilter<"SelectionRuleItems"> | $Enums.QuestionType | null;
    quantity?: Prisma.IntFilter<"SelectionRuleItems"> | number;
    score_each?: Prisma.DecimalNullableFilter<"SelectionRuleItems"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
};
export type SelectionRuleItemsCreateWithoutPool_id_relationInput = {
    id?: string;
    difficulty_level?: number | null;
    question_type?: $Enums.QuestionType | null;
    quantity: number;
    score_each?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    rule_id_relation: Prisma.SelectionRulesCreateNestedOneWithoutSelection_rule_items_rule_id_relInput;
    knowledge_unit_id_relation?: Prisma.KnowledgeUnitsCreateNestedOneWithoutSelection_rule_items_knowledge_unit_id_relInput;
};
export type SelectionRuleItemsUncheckedCreateWithoutPool_id_relationInput = {
    id?: string;
    rule_id: string;
    knowledge_unit_id?: string | null;
    difficulty_level?: number | null;
    question_type?: $Enums.QuestionType | null;
    quantity: number;
    score_each?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
};
export type SelectionRuleItemsCreateOrConnectWithoutPool_id_relationInput = {
    where: Prisma.SelectionRuleItemsWhereUniqueInput;
    create: Prisma.XOR<Prisma.SelectionRuleItemsCreateWithoutPool_id_relationInput, Prisma.SelectionRuleItemsUncheckedCreateWithoutPool_id_relationInput>;
};
export type SelectionRuleItemsCreateManyPool_id_relationInputEnvelope = {
    data: Prisma.SelectionRuleItemsCreateManyPool_id_relationInput | Prisma.SelectionRuleItemsCreateManyPool_id_relationInput[];
    skipDuplicates?: boolean;
};
export type SelectionRuleItemsUpsertWithWhereUniqueWithoutPool_id_relationInput = {
    where: Prisma.SelectionRuleItemsWhereUniqueInput;
    update: Prisma.XOR<Prisma.SelectionRuleItemsUpdateWithoutPool_id_relationInput, Prisma.SelectionRuleItemsUncheckedUpdateWithoutPool_id_relationInput>;
    create: Prisma.XOR<Prisma.SelectionRuleItemsCreateWithoutPool_id_relationInput, Prisma.SelectionRuleItemsUncheckedCreateWithoutPool_id_relationInput>;
};
export type SelectionRuleItemsUpdateWithWhereUniqueWithoutPool_id_relationInput = {
    where: Prisma.SelectionRuleItemsWhereUniqueInput;
    data: Prisma.XOR<Prisma.SelectionRuleItemsUpdateWithoutPool_id_relationInput, Prisma.SelectionRuleItemsUncheckedUpdateWithoutPool_id_relationInput>;
};
export type SelectionRuleItemsUpdateManyWithWhereWithoutPool_id_relationInput = {
    where: Prisma.SelectionRuleItemsScalarWhereInput;
    data: Prisma.XOR<Prisma.SelectionRuleItemsUpdateManyMutationInput, Prisma.SelectionRuleItemsUncheckedUpdateManyWithoutPool_id_relationInput>;
};
export type SelectionRuleItemsCreateWithoutRule_id_relationInput = {
    id?: string;
    difficulty_level?: number | null;
    question_type?: $Enums.QuestionType | null;
    quantity: number;
    score_each?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    pool_id_relation?: Prisma.QuestionPoolsCreateNestedOneWithoutSelection_rule_items_pool_id_relInput;
    knowledge_unit_id_relation?: Prisma.KnowledgeUnitsCreateNestedOneWithoutSelection_rule_items_knowledge_unit_id_relInput;
};
export type SelectionRuleItemsUncheckedCreateWithoutRule_id_relationInput = {
    id?: string;
    pool_id?: string | null;
    knowledge_unit_id?: string | null;
    difficulty_level?: number | null;
    question_type?: $Enums.QuestionType | null;
    quantity: number;
    score_each?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
};
export type SelectionRuleItemsCreateOrConnectWithoutRule_id_relationInput = {
    where: Prisma.SelectionRuleItemsWhereUniqueInput;
    create: Prisma.XOR<Prisma.SelectionRuleItemsCreateWithoutRule_id_relationInput, Prisma.SelectionRuleItemsUncheckedCreateWithoutRule_id_relationInput>;
};
export type SelectionRuleItemsCreateManyRule_id_relationInputEnvelope = {
    data: Prisma.SelectionRuleItemsCreateManyRule_id_relationInput | Prisma.SelectionRuleItemsCreateManyRule_id_relationInput[];
    skipDuplicates?: boolean;
};
export type SelectionRuleItemsUpsertWithWhereUniqueWithoutRule_id_relationInput = {
    where: Prisma.SelectionRuleItemsWhereUniqueInput;
    update: Prisma.XOR<Prisma.SelectionRuleItemsUpdateWithoutRule_id_relationInput, Prisma.SelectionRuleItemsUncheckedUpdateWithoutRule_id_relationInput>;
    create: Prisma.XOR<Prisma.SelectionRuleItemsCreateWithoutRule_id_relationInput, Prisma.SelectionRuleItemsUncheckedCreateWithoutRule_id_relationInput>;
};
export type SelectionRuleItemsUpdateWithWhereUniqueWithoutRule_id_relationInput = {
    where: Prisma.SelectionRuleItemsWhereUniqueInput;
    data: Prisma.XOR<Prisma.SelectionRuleItemsUpdateWithoutRule_id_relationInput, Prisma.SelectionRuleItemsUncheckedUpdateWithoutRule_id_relationInput>;
};
export type SelectionRuleItemsUpdateManyWithWhereWithoutRule_id_relationInput = {
    where: Prisma.SelectionRuleItemsScalarWhereInput;
    data: Prisma.XOR<Prisma.SelectionRuleItemsUpdateManyMutationInput, Prisma.SelectionRuleItemsUncheckedUpdateManyWithoutRule_id_relationInput>;
};
export type SelectionRuleItemsCreateManyKnowledge_unit_id_relationInput = {
    id?: string;
    rule_id: string;
    pool_id?: string | null;
    difficulty_level?: number | null;
    question_type?: $Enums.QuestionType | null;
    quantity: number;
    score_each?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
};
export type SelectionRuleItemsUpdateWithoutKnowledge_unit_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    difficulty_level?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    question_type?: Prisma.NullableEnumQuestionTypeFieldUpdateOperationsInput | $Enums.QuestionType | null;
    quantity?: Prisma.IntFieldUpdateOperationsInput | number;
    score_each?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    rule_id_relation?: Prisma.SelectionRulesUpdateOneRequiredWithoutSelection_rule_items_rule_id_relNestedInput;
    pool_id_relation?: Prisma.QuestionPoolsUpdateOneWithoutSelection_rule_items_pool_id_relNestedInput;
};
export type SelectionRuleItemsUncheckedUpdateWithoutKnowledge_unit_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    rule_id?: Prisma.StringFieldUpdateOperationsInput | string;
    pool_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    difficulty_level?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    question_type?: Prisma.NullableEnumQuestionTypeFieldUpdateOperationsInput | $Enums.QuestionType | null;
    quantity?: Prisma.IntFieldUpdateOperationsInput | number;
    score_each?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
};
export type SelectionRuleItemsUncheckedUpdateManyWithoutKnowledge_unit_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    rule_id?: Prisma.StringFieldUpdateOperationsInput | string;
    pool_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    difficulty_level?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    question_type?: Prisma.NullableEnumQuestionTypeFieldUpdateOperationsInput | $Enums.QuestionType | null;
    quantity?: Prisma.IntFieldUpdateOperationsInput | number;
    score_each?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
};
export type SelectionRuleItemsCreateManyPool_id_relationInput = {
    id?: string;
    rule_id: string;
    knowledge_unit_id?: string | null;
    difficulty_level?: number | null;
    question_type?: $Enums.QuestionType | null;
    quantity: number;
    score_each?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
};
export type SelectionRuleItemsUpdateWithoutPool_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    difficulty_level?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    question_type?: Prisma.NullableEnumQuestionTypeFieldUpdateOperationsInput | $Enums.QuestionType | null;
    quantity?: Prisma.IntFieldUpdateOperationsInput | number;
    score_each?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    rule_id_relation?: Prisma.SelectionRulesUpdateOneRequiredWithoutSelection_rule_items_rule_id_relNestedInput;
    knowledge_unit_id_relation?: Prisma.KnowledgeUnitsUpdateOneWithoutSelection_rule_items_knowledge_unit_id_relNestedInput;
};
export type SelectionRuleItemsUncheckedUpdateWithoutPool_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    rule_id?: Prisma.StringFieldUpdateOperationsInput | string;
    knowledge_unit_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    difficulty_level?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    question_type?: Prisma.NullableEnumQuestionTypeFieldUpdateOperationsInput | $Enums.QuestionType | null;
    quantity?: Prisma.IntFieldUpdateOperationsInput | number;
    score_each?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
};
export type SelectionRuleItemsUncheckedUpdateManyWithoutPool_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    rule_id?: Prisma.StringFieldUpdateOperationsInput | string;
    knowledge_unit_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    difficulty_level?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    question_type?: Prisma.NullableEnumQuestionTypeFieldUpdateOperationsInput | $Enums.QuestionType | null;
    quantity?: Prisma.IntFieldUpdateOperationsInput | number;
    score_each?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
};
export type SelectionRuleItemsCreateManyRule_id_relationInput = {
    id?: string;
    pool_id?: string | null;
    knowledge_unit_id?: string | null;
    difficulty_level?: number | null;
    question_type?: $Enums.QuestionType | null;
    quantity: number;
    score_each?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
};
export type SelectionRuleItemsUpdateWithoutRule_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    difficulty_level?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    question_type?: Prisma.NullableEnumQuestionTypeFieldUpdateOperationsInput | $Enums.QuestionType | null;
    quantity?: Prisma.IntFieldUpdateOperationsInput | number;
    score_each?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    pool_id_relation?: Prisma.QuestionPoolsUpdateOneWithoutSelection_rule_items_pool_id_relNestedInput;
    knowledge_unit_id_relation?: Prisma.KnowledgeUnitsUpdateOneWithoutSelection_rule_items_knowledge_unit_id_relNestedInput;
};
export type SelectionRuleItemsUncheckedUpdateWithoutRule_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    pool_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    knowledge_unit_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    difficulty_level?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    question_type?: Prisma.NullableEnumQuestionTypeFieldUpdateOperationsInput | $Enums.QuestionType | null;
    quantity?: Prisma.IntFieldUpdateOperationsInput | number;
    score_each?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
};
export type SelectionRuleItemsUncheckedUpdateManyWithoutRule_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    pool_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    knowledge_unit_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    difficulty_level?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    question_type?: Prisma.NullableEnumQuestionTypeFieldUpdateOperationsInput | $Enums.QuestionType | null;
    quantity?: Prisma.IntFieldUpdateOperationsInput | number;
    score_each?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
};
export type SelectionRuleItemsSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    rule_id?: boolean;
    pool_id?: boolean;
    knowledge_unit_id?: boolean;
    difficulty_level?: boolean;
    question_type?: boolean;
    quantity?: boolean;
    score_each?: boolean;
    rule_id_relation?: boolean | Prisma.SelectionRulesDefaultArgs<ExtArgs>;
    pool_id_relation?: boolean | Prisma.SelectionRuleItems$pool_id_relationArgs<ExtArgs>;
    knowledge_unit_id_relation?: boolean | Prisma.SelectionRuleItems$knowledge_unit_id_relationArgs<ExtArgs>;
}, ExtArgs["result"]["selectionRuleItems"]>;
export type SelectionRuleItemsSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    rule_id?: boolean;
    pool_id?: boolean;
    knowledge_unit_id?: boolean;
    difficulty_level?: boolean;
    question_type?: boolean;
    quantity?: boolean;
    score_each?: boolean;
    rule_id_relation?: boolean | Prisma.SelectionRulesDefaultArgs<ExtArgs>;
    pool_id_relation?: boolean | Prisma.SelectionRuleItems$pool_id_relationArgs<ExtArgs>;
    knowledge_unit_id_relation?: boolean | Prisma.SelectionRuleItems$knowledge_unit_id_relationArgs<ExtArgs>;
}, ExtArgs["result"]["selectionRuleItems"]>;
export type SelectionRuleItemsSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    rule_id?: boolean;
    pool_id?: boolean;
    knowledge_unit_id?: boolean;
    difficulty_level?: boolean;
    question_type?: boolean;
    quantity?: boolean;
    score_each?: boolean;
    rule_id_relation?: boolean | Prisma.SelectionRulesDefaultArgs<ExtArgs>;
    pool_id_relation?: boolean | Prisma.SelectionRuleItems$pool_id_relationArgs<ExtArgs>;
    knowledge_unit_id_relation?: boolean | Prisma.SelectionRuleItems$knowledge_unit_id_relationArgs<ExtArgs>;
}, ExtArgs["result"]["selectionRuleItems"]>;
export type SelectionRuleItemsSelectScalar = {
    id?: boolean;
    rule_id?: boolean;
    pool_id?: boolean;
    knowledge_unit_id?: boolean;
    difficulty_level?: boolean;
    question_type?: boolean;
    quantity?: boolean;
    score_each?: boolean;
};
export type SelectionRuleItemsOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "rule_id" | "pool_id" | "knowledge_unit_id" | "difficulty_level" | "question_type" | "quantity" | "score_each", ExtArgs["result"]["selectionRuleItems"]>;
export type SelectionRuleItemsInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    rule_id_relation?: boolean | Prisma.SelectionRulesDefaultArgs<ExtArgs>;
    pool_id_relation?: boolean | Prisma.SelectionRuleItems$pool_id_relationArgs<ExtArgs>;
    knowledge_unit_id_relation?: boolean | Prisma.SelectionRuleItems$knowledge_unit_id_relationArgs<ExtArgs>;
};
export type SelectionRuleItemsIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    rule_id_relation?: boolean | Prisma.SelectionRulesDefaultArgs<ExtArgs>;
    pool_id_relation?: boolean | Prisma.SelectionRuleItems$pool_id_relationArgs<ExtArgs>;
    knowledge_unit_id_relation?: boolean | Prisma.SelectionRuleItems$knowledge_unit_id_relationArgs<ExtArgs>;
};
export type SelectionRuleItemsIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    rule_id_relation?: boolean | Prisma.SelectionRulesDefaultArgs<ExtArgs>;
    pool_id_relation?: boolean | Prisma.SelectionRuleItems$pool_id_relationArgs<ExtArgs>;
    knowledge_unit_id_relation?: boolean | Prisma.SelectionRuleItems$knowledge_unit_id_relationArgs<ExtArgs>;
};
export type $SelectionRuleItemsPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "SelectionRuleItems";
    objects: {
        rule_id_relation: Prisma.$SelectionRulesPayload<ExtArgs>;
        pool_id_relation: Prisma.$QuestionPoolsPayload<ExtArgs> | null;
        knowledge_unit_id_relation: Prisma.$KnowledgeUnitsPayload<ExtArgs> | null;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        rule_id: string;
        pool_id: string | null;
        knowledge_unit_id: string | null;
        difficulty_level: number | null;
        question_type: $Enums.QuestionType | null;
        quantity: number;
        score_each: runtime.Decimal | null;
    }, ExtArgs["result"]["selectionRuleItems"]>;
    composites: {};
};
export type SelectionRuleItemsGetPayload<S extends boolean | null | undefined | SelectionRuleItemsDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$SelectionRuleItemsPayload, S>;
export type SelectionRuleItemsCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<SelectionRuleItemsFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: SelectionRuleItemsCountAggregateInputType | true;
};
export interface SelectionRuleItemsDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['SelectionRuleItems'];
        meta: {
            name: 'SelectionRuleItems';
        };
    };
    findUnique<T extends SelectionRuleItemsFindUniqueArgs>(args: Prisma.SelectSubset<T, SelectionRuleItemsFindUniqueArgs<ExtArgs>>): Prisma.Prisma__SelectionRuleItemsClient<runtime.Types.Result.GetResult<Prisma.$SelectionRuleItemsPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends SelectionRuleItemsFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, SelectionRuleItemsFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__SelectionRuleItemsClient<runtime.Types.Result.GetResult<Prisma.$SelectionRuleItemsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends SelectionRuleItemsFindFirstArgs>(args?: Prisma.SelectSubset<T, SelectionRuleItemsFindFirstArgs<ExtArgs>>): Prisma.Prisma__SelectionRuleItemsClient<runtime.Types.Result.GetResult<Prisma.$SelectionRuleItemsPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends SelectionRuleItemsFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, SelectionRuleItemsFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__SelectionRuleItemsClient<runtime.Types.Result.GetResult<Prisma.$SelectionRuleItemsPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends SelectionRuleItemsFindManyArgs>(args?: Prisma.SelectSubset<T, SelectionRuleItemsFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SelectionRuleItemsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends SelectionRuleItemsCreateArgs>(args: Prisma.SelectSubset<T, SelectionRuleItemsCreateArgs<ExtArgs>>): Prisma.Prisma__SelectionRuleItemsClient<runtime.Types.Result.GetResult<Prisma.$SelectionRuleItemsPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends SelectionRuleItemsCreateManyArgs>(args?: Prisma.SelectSubset<T, SelectionRuleItemsCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends SelectionRuleItemsCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, SelectionRuleItemsCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SelectionRuleItemsPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends SelectionRuleItemsDeleteArgs>(args: Prisma.SelectSubset<T, SelectionRuleItemsDeleteArgs<ExtArgs>>): Prisma.Prisma__SelectionRuleItemsClient<runtime.Types.Result.GetResult<Prisma.$SelectionRuleItemsPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends SelectionRuleItemsUpdateArgs>(args: Prisma.SelectSubset<T, SelectionRuleItemsUpdateArgs<ExtArgs>>): Prisma.Prisma__SelectionRuleItemsClient<runtime.Types.Result.GetResult<Prisma.$SelectionRuleItemsPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends SelectionRuleItemsDeleteManyArgs>(args?: Prisma.SelectSubset<T, SelectionRuleItemsDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends SelectionRuleItemsUpdateManyArgs>(args: Prisma.SelectSubset<T, SelectionRuleItemsUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends SelectionRuleItemsUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, SelectionRuleItemsUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SelectionRuleItemsPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends SelectionRuleItemsUpsertArgs>(args: Prisma.SelectSubset<T, SelectionRuleItemsUpsertArgs<ExtArgs>>): Prisma.Prisma__SelectionRuleItemsClient<runtime.Types.Result.GetResult<Prisma.$SelectionRuleItemsPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends SelectionRuleItemsCountArgs>(args?: Prisma.Subset<T, SelectionRuleItemsCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], SelectionRuleItemsCountAggregateOutputType> : number>;
    aggregate<T extends SelectionRuleItemsAggregateArgs>(args: Prisma.Subset<T, SelectionRuleItemsAggregateArgs>): Prisma.PrismaPromise<GetSelectionRuleItemsAggregateType<T>>;
    groupBy<T extends SelectionRuleItemsGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: SelectionRuleItemsGroupByArgs['orderBy'];
    } : {
        orderBy?: SelectionRuleItemsGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, SelectionRuleItemsGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSelectionRuleItemsGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: SelectionRuleItemsFieldRefs;
}
export interface Prisma__SelectionRuleItemsClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    rule_id_relation<T extends Prisma.SelectionRulesDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.SelectionRulesDefaultArgs<ExtArgs>>): Prisma.Prisma__SelectionRulesClient<runtime.Types.Result.GetResult<Prisma.$SelectionRulesPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    pool_id_relation<T extends Prisma.SelectionRuleItems$pool_id_relationArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.SelectionRuleItems$pool_id_relationArgs<ExtArgs>>): Prisma.Prisma__QuestionPoolsClient<runtime.Types.Result.GetResult<Prisma.$QuestionPoolsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    knowledge_unit_id_relation<T extends Prisma.SelectionRuleItems$knowledge_unit_id_relationArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.SelectionRuleItems$knowledge_unit_id_relationArgs<ExtArgs>>): Prisma.Prisma__KnowledgeUnitsClient<runtime.Types.Result.GetResult<Prisma.$KnowledgeUnitsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface SelectionRuleItemsFieldRefs {
    readonly id: Prisma.FieldRef<"SelectionRuleItems", 'String'>;
    readonly rule_id: Prisma.FieldRef<"SelectionRuleItems", 'String'>;
    readonly pool_id: Prisma.FieldRef<"SelectionRuleItems", 'String'>;
    readonly knowledge_unit_id: Prisma.FieldRef<"SelectionRuleItems", 'String'>;
    readonly difficulty_level: Prisma.FieldRef<"SelectionRuleItems", 'Int'>;
    readonly question_type: Prisma.FieldRef<"SelectionRuleItems", 'QuestionType'>;
    readonly quantity: Prisma.FieldRef<"SelectionRuleItems", 'Int'>;
    readonly score_each: Prisma.FieldRef<"SelectionRuleItems", 'Decimal'>;
}
export type SelectionRuleItemsFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SelectionRuleItemsSelect<ExtArgs> | null;
    omit?: Prisma.SelectionRuleItemsOmit<ExtArgs> | null;
    include?: Prisma.SelectionRuleItemsInclude<ExtArgs> | null;
    where: Prisma.SelectionRuleItemsWhereUniqueInput;
};
export type SelectionRuleItemsFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SelectionRuleItemsSelect<ExtArgs> | null;
    omit?: Prisma.SelectionRuleItemsOmit<ExtArgs> | null;
    include?: Prisma.SelectionRuleItemsInclude<ExtArgs> | null;
    where: Prisma.SelectionRuleItemsWhereUniqueInput;
};
export type SelectionRuleItemsFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type SelectionRuleItemsFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type SelectionRuleItemsFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type SelectionRuleItemsCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SelectionRuleItemsSelect<ExtArgs> | null;
    omit?: Prisma.SelectionRuleItemsOmit<ExtArgs> | null;
    include?: Prisma.SelectionRuleItemsInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.SelectionRuleItemsCreateInput, Prisma.SelectionRuleItemsUncheckedCreateInput>;
};
export type SelectionRuleItemsCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.SelectionRuleItemsCreateManyInput | Prisma.SelectionRuleItemsCreateManyInput[];
    skipDuplicates?: boolean;
};
export type SelectionRuleItemsCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SelectionRuleItemsSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.SelectionRuleItemsOmit<ExtArgs> | null;
    data: Prisma.SelectionRuleItemsCreateManyInput | Prisma.SelectionRuleItemsCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.SelectionRuleItemsIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type SelectionRuleItemsUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SelectionRuleItemsSelect<ExtArgs> | null;
    omit?: Prisma.SelectionRuleItemsOmit<ExtArgs> | null;
    include?: Prisma.SelectionRuleItemsInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.SelectionRuleItemsUpdateInput, Prisma.SelectionRuleItemsUncheckedUpdateInput>;
    where: Prisma.SelectionRuleItemsWhereUniqueInput;
};
export type SelectionRuleItemsUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.SelectionRuleItemsUpdateManyMutationInput, Prisma.SelectionRuleItemsUncheckedUpdateManyInput>;
    where?: Prisma.SelectionRuleItemsWhereInput;
    limit?: number;
};
export type SelectionRuleItemsUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SelectionRuleItemsSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.SelectionRuleItemsOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.SelectionRuleItemsUpdateManyMutationInput, Prisma.SelectionRuleItemsUncheckedUpdateManyInput>;
    where?: Prisma.SelectionRuleItemsWhereInput;
    limit?: number;
    include?: Prisma.SelectionRuleItemsIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type SelectionRuleItemsUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SelectionRuleItemsSelect<ExtArgs> | null;
    omit?: Prisma.SelectionRuleItemsOmit<ExtArgs> | null;
    include?: Prisma.SelectionRuleItemsInclude<ExtArgs> | null;
    where: Prisma.SelectionRuleItemsWhereUniqueInput;
    create: Prisma.XOR<Prisma.SelectionRuleItemsCreateInput, Prisma.SelectionRuleItemsUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.SelectionRuleItemsUpdateInput, Prisma.SelectionRuleItemsUncheckedUpdateInput>;
};
export type SelectionRuleItemsDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SelectionRuleItemsSelect<ExtArgs> | null;
    omit?: Prisma.SelectionRuleItemsOmit<ExtArgs> | null;
    include?: Prisma.SelectionRuleItemsInclude<ExtArgs> | null;
    where: Prisma.SelectionRuleItemsWhereUniqueInput;
};
export type SelectionRuleItemsDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SelectionRuleItemsWhereInput;
    limit?: number;
};
export type SelectionRuleItems$pool_id_relationArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.QuestionPoolsSelect<ExtArgs> | null;
    omit?: Prisma.QuestionPoolsOmit<ExtArgs> | null;
    include?: Prisma.QuestionPoolsInclude<ExtArgs> | null;
    where?: Prisma.QuestionPoolsWhereInput;
};
export type SelectionRuleItems$knowledge_unit_id_relationArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.KnowledgeUnitsSelect<ExtArgs> | null;
    omit?: Prisma.KnowledgeUnitsOmit<ExtArgs> | null;
    include?: Prisma.KnowledgeUnitsInclude<ExtArgs> | null;
    where?: Prisma.KnowledgeUnitsWhereInput;
};
export type SelectionRuleItemsDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SelectionRuleItemsSelect<ExtArgs> | null;
    omit?: Prisma.SelectionRuleItemsOmit<ExtArgs> | null;
    include?: Prisma.SelectionRuleItemsInclude<ExtArgs> | null;
};
