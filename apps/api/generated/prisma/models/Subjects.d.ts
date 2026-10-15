import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type SubjectsModel = runtime.Types.Result.DefaultSelection<Prisma.$SubjectsPayload>;
export type AggregateSubjects = {
    _count: SubjectsCountAggregateOutputType | null;
    _min: SubjectsMinAggregateOutputType | null;
    _max: SubjectsMaxAggregateOutputType | null;
};
export type SubjectsMinAggregateOutputType = {
    id: string | null;
    code: string | null;
    name: string | null;
    faculty_id: string | null;
    status: string | null;
};
export type SubjectsMaxAggregateOutputType = {
    id: string | null;
    code: string | null;
    name: string | null;
    faculty_id: string | null;
    status: string | null;
};
export type SubjectsCountAggregateOutputType = {
    id: number;
    code: number;
    name: number;
    faculty_id: number;
    status: number;
    _all: number;
};
export type SubjectsMinAggregateInputType = {
    id?: true;
    code?: true;
    name?: true;
    faculty_id?: true;
    status?: true;
};
export type SubjectsMaxAggregateInputType = {
    id?: true;
    code?: true;
    name?: true;
    faculty_id?: true;
    status?: true;
};
export type SubjectsCountAggregateInputType = {
    id?: true;
    code?: true;
    name?: true;
    faculty_id?: true;
    status?: true;
    _all?: true;
};
export type SubjectsAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SubjectsWhereInput;
    orderBy?: Prisma.SubjectsOrderByWithRelationInput | Prisma.SubjectsOrderByWithRelationInput[];
    cursor?: Prisma.SubjectsWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | SubjectsCountAggregateInputType;
    _min?: SubjectsMinAggregateInputType;
    _max?: SubjectsMaxAggregateInputType;
};
export type GetSubjectsAggregateType<T extends SubjectsAggregateArgs> = {
    [P in keyof T & keyof AggregateSubjects]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateSubjects[P]> : Prisma.GetScalarType<T[P], AggregateSubjects[P]>;
};
export type SubjectsGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SubjectsWhereInput;
    orderBy?: Prisma.SubjectsOrderByWithAggregationInput | Prisma.SubjectsOrderByWithAggregationInput[];
    by: Prisma.SubjectsScalarFieldEnum[] | Prisma.SubjectsScalarFieldEnum;
    having?: Prisma.SubjectsScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: SubjectsCountAggregateInputType | true;
    _min?: SubjectsMinAggregateInputType;
    _max?: SubjectsMaxAggregateInputType;
};
export type SubjectsGroupByOutputType = {
    id: string;
    code: string;
    name: string;
    faculty_id: string | null;
    status: string;
    _count: SubjectsCountAggregateOutputType | null;
    _min: SubjectsMinAggregateOutputType | null;
    _max: SubjectsMaxAggregateOutputType | null;
};
export type GetSubjectsGroupByPayload<T extends SubjectsGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<SubjectsGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof SubjectsGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], SubjectsGroupByOutputType[P]> : Prisma.GetScalarType<T[P], SubjectsGroupByOutputType[P]>;
}>>;
export type SubjectsWhereInput = {
    AND?: Prisma.SubjectsWhereInput | Prisma.SubjectsWhereInput[];
    OR?: Prisma.SubjectsWhereInput[];
    NOT?: Prisma.SubjectsWhereInput | Prisma.SubjectsWhereInput[];
    id?: Prisma.UuidFilter<"Subjects"> | string;
    code?: Prisma.StringFilter<"Subjects"> | string;
    name?: Prisma.StringFilter<"Subjects"> | string;
    faculty_id?: Prisma.UuidNullableFilter<"Subjects"> | string | null;
    status?: Prisma.StringFilter<"Subjects"> | string;
    faculty_id_relation?: Prisma.XOR<Prisma.FacultiesNullableScalarRelationFilter, Prisma.FacultiesWhereInput> | null;
    knowledge_units_subject_id_rel?: Prisma.KnowledgeUnitsListRelationFilter;
    question_pools_subject_id_rel?: Prisma.QuestionPoolsListRelationFilter;
    selection_rules_subject_id_rel?: Prisma.SelectionRulesListRelationFilter;
    campaign_subjects_subject_id_rel?: Prisma.CampaignSubjectsListRelationFilter;
};
export type SubjectsOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    faculty_id?: Prisma.SortOrderInput | Prisma.SortOrder;
    status?: Prisma.SortOrder;
    faculty_id_relation?: Prisma.FacultiesOrderByWithRelationInput;
    knowledge_units_subject_id_rel?: Prisma.KnowledgeUnitsOrderByRelationAggregateInput;
    question_pools_subject_id_rel?: Prisma.QuestionPoolsOrderByRelationAggregateInput;
    selection_rules_subject_id_rel?: Prisma.SelectionRulesOrderByRelationAggregateInput;
    campaign_subjects_subject_id_rel?: Prisma.CampaignSubjectsOrderByRelationAggregateInput;
};
export type SubjectsWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    code?: string;
    AND?: Prisma.SubjectsWhereInput | Prisma.SubjectsWhereInput[];
    OR?: Prisma.SubjectsWhereInput[];
    NOT?: Prisma.SubjectsWhereInput | Prisma.SubjectsWhereInput[];
    name?: Prisma.StringFilter<"Subjects"> | string;
    faculty_id?: Prisma.UuidNullableFilter<"Subjects"> | string | null;
    status?: Prisma.StringFilter<"Subjects"> | string;
    faculty_id_relation?: Prisma.XOR<Prisma.FacultiesNullableScalarRelationFilter, Prisma.FacultiesWhereInput> | null;
    knowledge_units_subject_id_rel?: Prisma.KnowledgeUnitsListRelationFilter;
    question_pools_subject_id_rel?: Prisma.QuestionPoolsListRelationFilter;
    selection_rules_subject_id_rel?: Prisma.SelectionRulesListRelationFilter;
    campaign_subjects_subject_id_rel?: Prisma.CampaignSubjectsListRelationFilter;
}, "id" | "code">;
export type SubjectsOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    faculty_id?: Prisma.SortOrderInput | Prisma.SortOrder;
    status?: Prisma.SortOrder;
    _count?: Prisma.SubjectsCountOrderByAggregateInput;
    _max?: Prisma.SubjectsMaxOrderByAggregateInput;
    _min?: Prisma.SubjectsMinOrderByAggregateInput;
};
export type SubjectsScalarWhereWithAggregatesInput = {
    AND?: Prisma.SubjectsScalarWhereWithAggregatesInput | Prisma.SubjectsScalarWhereWithAggregatesInput[];
    OR?: Prisma.SubjectsScalarWhereWithAggregatesInput[];
    NOT?: Prisma.SubjectsScalarWhereWithAggregatesInput | Prisma.SubjectsScalarWhereWithAggregatesInput[];
    id?: Prisma.UuidWithAggregatesFilter<"Subjects"> | string;
    code?: Prisma.StringWithAggregatesFilter<"Subjects"> | string;
    name?: Prisma.StringWithAggregatesFilter<"Subjects"> | string;
    faculty_id?: Prisma.UuidNullableWithAggregatesFilter<"Subjects"> | string | null;
    status?: Prisma.StringWithAggregatesFilter<"Subjects"> | string;
};
export type SubjectsCreateInput = {
    id?: string;
    code: string;
    name: string;
    status: string;
    faculty_id_relation?: Prisma.FacultiesCreateNestedOneWithoutSubjects_faculty_id_relInput;
    knowledge_units_subject_id_rel?: Prisma.KnowledgeUnitsCreateNestedManyWithoutSubject_id_relationInput;
    question_pools_subject_id_rel?: Prisma.QuestionPoolsCreateNestedManyWithoutSubject_id_relationInput;
    selection_rules_subject_id_rel?: Prisma.SelectionRulesCreateNestedManyWithoutSubject_id_relationInput;
    campaign_subjects_subject_id_rel?: Prisma.CampaignSubjectsCreateNestedManyWithoutSubject_id_relationInput;
};
export type SubjectsUncheckedCreateInput = {
    id?: string;
    code: string;
    name: string;
    faculty_id?: string | null;
    status: string;
    knowledge_units_subject_id_rel?: Prisma.KnowledgeUnitsUncheckedCreateNestedManyWithoutSubject_id_relationInput;
    question_pools_subject_id_rel?: Prisma.QuestionPoolsUncheckedCreateNestedManyWithoutSubject_id_relationInput;
    selection_rules_subject_id_rel?: Prisma.SelectionRulesUncheckedCreateNestedManyWithoutSubject_id_relationInput;
    campaign_subjects_subject_id_rel?: Prisma.CampaignSubjectsUncheckedCreateNestedManyWithoutSubject_id_relationInput;
};
export type SubjectsUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    faculty_id_relation?: Prisma.FacultiesUpdateOneWithoutSubjects_faculty_id_relNestedInput;
    knowledge_units_subject_id_rel?: Prisma.KnowledgeUnitsUpdateManyWithoutSubject_id_relationNestedInput;
    question_pools_subject_id_rel?: Prisma.QuestionPoolsUpdateManyWithoutSubject_id_relationNestedInput;
    selection_rules_subject_id_rel?: Prisma.SelectionRulesUpdateManyWithoutSubject_id_relationNestedInput;
    campaign_subjects_subject_id_rel?: Prisma.CampaignSubjectsUpdateManyWithoutSubject_id_relationNestedInput;
};
export type SubjectsUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    faculty_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    knowledge_units_subject_id_rel?: Prisma.KnowledgeUnitsUncheckedUpdateManyWithoutSubject_id_relationNestedInput;
    question_pools_subject_id_rel?: Prisma.QuestionPoolsUncheckedUpdateManyWithoutSubject_id_relationNestedInput;
    selection_rules_subject_id_rel?: Prisma.SelectionRulesUncheckedUpdateManyWithoutSubject_id_relationNestedInput;
    campaign_subjects_subject_id_rel?: Prisma.CampaignSubjectsUncheckedUpdateManyWithoutSubject_id_relationNestedInput;
};
export type SubjectsCreateManyInput = {
    id?: string;
    code: string;
    name: string;
    faculty_id?: string | null;
    status: string;
};
export type SubjectsUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type SubjectsUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    faculty_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type SubjectsListRelationFilter = {
    every?: Prisma.SubjectsWhereInput;
    some?: Prisma.SubjectsWhereInput;
    none?: Prisma.SubjectsWhereInput;
};
export type SubjectsOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type SubjectsCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    faculty_id?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
};
export type SubjectsMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    faculty_id?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
};
export type SubjectsMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    faculty_id?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
};
export type SubjectsScalarRelationFilter = {
    is?: Prisma.SubjectsWhereInput;
    isNot?: Prisma.SubjectsWhereInput;
};
export type SubjectsCreateNestedManyWithoutFaculty_id_relationInput = {
    create?: Prisma.XOR<Prisma.SubjectsCreateWithoutFaculty_id_relationInput, Prisma.SubjectsUncheckedCreateWithoutFaculty_id_relationInput> | Prisma.SubjectsCreateWithoutFaculty_id_relationInput[] | Prisma.SubjectsUncheckedCreateWithoutFaculty_id_relationInput[];
    connectOrCreate?: Prisma.SubjectsCreateOrConnectWithoutFaculty_id_relationInput | Prisma.SubjectsCreateOrConnectWithoutFaculty_id_relationInput[];
    createMany?: Prisma.SubjectsCreateManyFaculty_id_relationInputEnvelope;
    connect?: Prisma.SubjectsWhereUniqueInput | Prisma.SubjectsWhereUniqueInput[];
};
export type SubjectsUncheckedCreateNestedManyWithoutFaculty_id_relationInput = {
    create?: Prisma.XOR<Prisma.SubjectsCreateWithoutFaculty_id_relationInput, Prisma.SubjectsUncheckedCreateWithoutFaculty_id_relationInput> | Prisma.SubjectsCreateWithoutFaculty_id_relationInput[] | Prisma.SubjectsUncheckedCreateWithoutFaculty_id_relationInput[];
    connectOrCreate?: Prisma.SubjectsCreateOrConnectWithoutFaculty_id_relationInput | Prisma.SubjectsCreateOrConnectWithoutFaculty_id_relationInput[];
    createMany?: Prisma.SubjectsCreateManyFaculty_id_relationInputEnvelope;
    connect?: Prisma.SubjectsWhereUniqueInput | Prisma.SubjectsWhereUniqueInput[];
};
export type SubjectsUpdateManyWithoutFaculty_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.SubjectsCreateWithoutFaculty_id_relationInput, Prisma.SubjectsUncheckedCreateWithoutFaculty_id_relationInput> | Prisma.SubjectsCreateWithoutFaculty_id_relationInput[] | Prisma.SubjectsUncheckedCreateWithoutFaculty_id_relationInput[];
    connectOrCreate?: Prisma.SubjectsCreateOrConnectWithoutFaculty_id_relationInput | Prisma.SubjectsCreateOrConnectWithoutFaculty_id_relationInput[];
    upsert?: Prisma.SubjectsUpsertWithWhereUniqueWithoutFaculty_id_relationInput | Prisma.SubjectsUpsertWithWhereUniqueWithoutFaculty_id_relationInput[];
    createMany?: Prisma.SubjectsCreateManyFaculty_id_relationInputEnvelope;
    set?: Prisma.SubjectsWhereUniqueInput | Prisma.SubjectsWhereUniqueInput[];
    disconnect?: Prisma.SubjectsWhereUniqueInput | Prisma.SubjectsWhereUniqueInput[];
    delete?: Prisma.SubjectsWhereUniqueInput | Prisma.SubjectsWhereUniqueInput[];
    connect?: Prisma.SubjectsWhereUniqueInput | Prisma.SubjectsWhereUniqueInput[];
    update?: Prisma.SubjectsUpdateWithWhereUniqueWithoutFaculty_id_relationInput | Prisma.SubjectsUpdateWithWhereUniqueWithoutFaculty_id_relationInput[];
    updateMany?: Prisma.SubjectsUpdateManyWithWhereWithoutFaculty_id_relationInput | Prisma.SubjectsUpdateManyWithWhereWithoutFaculty_id_relationInput[];
    deleteMany?: Prisma.SubjectsScalarWhereInput | Prisma.SubjectsScalarWhereInput[];
};
export type SubjectsUncheckedUpdateManyWithoutFaculty_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.SubjectsCreateWithoutFaculty_id_relationInput, Prisma.SubjectsUncheckedCreateWithoutFaculty_id_relationInput> | Prisma.SubjectsCreateWithoutFaculty_id_relationInput[] | Prisma.SubjectsUncheckedCreateWithoutFaculty_id_relationInput[];
    connectOrCreate?: Prisma.SubjectsCreateOrConnectWithoutFaculty_id_relationInput | Prisma.SubjectsCreateOrConnectWithoutFaculty_id_relationInput[];
    upsert?: Prisma.SubjectsUpsertWithWhereUniqueWithoutFaculty_id_relationInput | Prisma.SubjectsUpsertWithWhereUniqueWithoutFaculty_id_relationInput[];
    createMany?: Prisma.SubjectsCreateManyFaculty_id_relationInputEnvelope;
    set?: Prisma.SubjectsWhereUniqueInput | Prisma.SubjectsWhereUniqueInput[];
    disconnect?: Prisma.SubjectsWhereUniqueInput | Prisma.SubjectsWhereUniqueInput[];
    delete?: Prisma.SubjectsWhereUniqueInput | Prisma.SubjectsWhereUniqueInput[];
    connect?: Prisma.SubjectsWhereUniqueInput | Prisma.SubjectsWhereUniqueInput[];
    update?: Prisma.SubjectsUpdateWithWhereUniqueWithoutFaculty_id_relationInput | Prisma.SubjectsUpdateWithWhereUniqueWithoutFaculty_id_relationInput[];
    updateMany?: Prisma.SubjectsUpdateManyWithWhereWithoutFaculty_id_relationInput | Prisma.SubjectsUpdateManyWithWhereWithoutFaculty_id_relationInput[];
    deleteMany?: Prisma.SubjectsScalarWhereInput | Prisma.SubjectsScalarWhereInput[];
};
export type SubjectsCreateNestedOneWithoutKnowledge_units_subject_id_relInput = {
    create?: Prisma.XOR<Prisma.SubjectsCreateWithoutKnowledge_units_subject_id_relInput, Prisma.SubjectsUncheckedCreateWithoutKnowledge_units_subject_id_relInput>;
    connectOrCreate?: Prisma.SubjectsCreateOrConnectWithoutKnowledge_units_subject_id_relInput;
    connect?: Prisma.SubjectsWhereUniqueInput;
};
export type SubjectsUpdateOneRequiredWithoutKnowledge_units_subject_id_relNestedInput = {
    create?: Prisma.XOR<Prisma.SubjectsCreateWithoutKnowledge_units_subject_id_relInput, Prisma.SubjectsUncheckedCreateWithoutKnowledge_units_subject_id_relInput>;
    connectOrCreate?: Prisma.SubjectsCreateOrConnectWithoutKnowledge_units_subject_id_relInput;
    upsert?: Prisma.SubjectsUpsertWithoutKnowledge_units_subject_id_relInput;
    connect?: Prisma.SubjectsWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.SubjectsUpdateToOneWithWhereWithoutKnowledge_units_subject_id_relInput, Prisma.SubjectsUpdateWithoutKnowledge_units_subject_id_relInput>, Prisma.SubjectsUncheckedUpdateWithoutKnowledge_units_subject_id_relInput>;
};
export type SubjectsCreateNestedOneWithoutQuestion_pools_subject_id_relInput = {
    create?: Prisma.XOR<Prisma.SubjectsCreateWithoutQuestion_pools_subject_id_relInput, Prisma.SubjectsUncheckedCreateWithoutQuestion_pools_subject_id_relInput>;
    connectOrCreate?: Prisma.SubjectsCreateOrConnectWithoutQuestion_pools_subject_id_relInput;
    connect?: Prisma.SubjectsWhereUniqueInput;
};
export type SubjectsUpdateOneRequiredWithoutQuestion_pools_subject_id_relNestedInput = {
    create?: Prisma.XOR<Prisma.SubjectsCreateWithoutQuestion_pools_subject_id_relInput, Prisma.SubjectsUncheckedCreateWithoutQuestion_pools_subject_id_relInput>;
    connectOrCreate?: Prisma.SubjectsCreateOrConnectWithoutQuestion_pools_subject_id_relInput;
    upsert?: Prisma.SubjectsUpsertWithoutQuestion_pools_subject_id_relInput;
    connect?: Prisma.SubjectsWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.SubjectsUpdateToOneWithWhereWithoutQuestion_pools_subject_id_relInput, Prisma.SubjectsUpdateWithoutQuestion_pools_subject_id_relInput>, Prisma.SubjectsUncheckedUpdateWithoutQuestion_pools_subject_id_relInput>;
};
export type SubjectsCreateNestedOneWithoutSelection_rules_subject_id_relInput = {
    create?: Prisma.XOR<Prisma.SubjectsCreateWithoutSelection_rules_subject_id_relInput, Prisma.SubjectsUncheckedCreateWithoutSelection_rules_subject_id_relInput>;
    connectOrCreate?: Prisma.SubjectsCreateOrConnectWithoutSelection_rules_subject_id_relInput;
    connect?: Prisma.SubjectsWhereUniqueInput;
};
export type SubjectsUpdateOneRequiredWithoutSelection_rules_subject_id_relNestedInput = {
    create?: Prisma.XOR<Prisma.SubjectsCreateWithoutSelection_rules_subject_id_relInput, Prisma.SubjectsUncheckedCreateWithoutSelection_rules_subject_id_relInput>;
    connectOrCreate?: Prisma.SubjectsCreateOrConnectWithoutSelection_rules_subject_id_relInput;
    upsert?: Prisma.SubjectsUpsertWithoutSelection_rules_subject_id_relInput;
    connect?: Prisma.SubjectsWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.SubjectsUpdateToOneWithWhereWithoutSelection_rules_subject_id_relInput, Prisma.SubjectsUpdateWithoutSelection_rules_subject_id_relInput>, Prisma.SubjectsUncheckedUpdateWithoutSelection_rules_subject_id_relInput>;
};
export type SubjectsCreateNestedOneWithoutCampaign_subjects_subject_id_relInput = {
    create?: Prisma.XOR<Prisma.SubjectsCreateWithoutCampaign_subjects_subject_id_relInput, Prisma.SubjectsUncheckedCreateWithoutCampaign_subjects_subject_id_relInput>;
    connectOrCreate?: Prisma.SubjectsCreateOrConnectWithoutCampaign_subjects_subject_id_relInput;
    connect?: Prisma.SubjectsWhereUniqueInput;
};
export type SubjectsUpdateOneRequiredWithoutCampaign_subjects_subject_id_relNestedInput = {
    create?: Prisma.XOR<Prisma.SubjectsCreateWithoutCampaign_subjects_subject_id_relInput, Prisma.SubjectsUncheckedCreateWithoutCampaign_subjects_subject_id_relInput>;
    connectOrCreate?: Prisma.SubjectsCreateOrConnectWithoutCampaign_subjects_subject_id_relInput;
    upsert?: Prisma.SubjectsUpsertWithoutCampaign_subjects_subject_id_relInput;
    connect?: Prisma.SubjectsWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.SubjectsUpdateToOneWithWhereWithoutCampaign_subjects_subject_id_relInput, Prisma.SubjectsUpdateWithoutCampaign_subjects_subject_id_relInput>, Prisma.SubjectsUncheckedUpdateWithoutCampaign_subjects_subject_id_relInput>;
};
export type SubjectsCreateWithoutFaculty_id_relationInput = {
    id?: string;
    code: string;
    name: string;
    status: string;
    knowledge_units_subject_id_rel?: Prisma.KnowledgeUnitsCreateNestedManyWithoutSubject_id_relationInput;
    question_pools_subject_id_rel?: Prisma.QuestionPoolsCreateNestedManyWithoutSubject_id_relationInput;
    selection_rules_subject_id_rel?: Prisma.SelectionRulesCreateNestedManyWithoutSubject_id_relationInput;
    campaign_subjects_subject_id_rel?: Prisma.CampaignSubjectsCreateNestedManyWithoutSubject_id_relationInput;
};
export type SubjectsUncheckedCreateWithoutFaculty_id_relationInput = {
    id?: string;
    code: string;
    name: string;
    status: string;
    knowledge_units_subject_id_rel?: Prisma.KnowledgeUnitsUncheckedCreateNestedManyWithoutSubject_id_relationInput;
    question_pools_subject_id_rel?: Prisma.QuestionPoolsUncheckedCreateNestedManyWithoutSubject_id_relationInput;
    selection_rules_subject_id_rel?: Prisma.SelectionRulesUncheckedCreateNestedManyWithoutSubject_id_relationInput;
    campaign_subjects_subject_id_rel?: Prisma.CampaignSubjectsUncheckedCreateNestedManyWithoutSubject_id_relationInput;
};
export type SubjectsCreateOrConnectWithoutFaculty_id_relationInput = {
    where: Prisma.SubjectsWhereUniqueInput;
    create: Prisma.XOR<Prisma.SubjectsCreateWithoutFaculty_id_relationInput, Prisma.SubjectsUncheckedCreateWithoutFaculty_id_relationInput>;
};
export type SubjectsCreateManyFaculty_id_relationInputEnvelope = {
    data: Prisma.SubjectsCreateManyFaculty_id_relationInput | Prisma.SubjectsCreateManyFaculty_id_relationInput[];
    skipDuplicates?: boolean;
};
export type SubjectsUpsertWithWhereUniqueWithoutFaculty_id_relationInput = {
    where: Prisma.SubjectsWhereUniqueInput;
    update: Prisma.XOR<Prisma.SubjectsUpdateWithoutFaculty_id_relationInput, Prisma.SubjectsUncheckedUpdateWithoutFaculty_id_relationInput>;
    create: Prisma.XOR<Prisma.SubjectsCreateWithoutFaculty_id_relationInput, Prisma.SubjectsUncheckedCreateWithoutFaculty_id_relationInput>;
};
export type SubjectsUpdateWithWhereUniqueWithoutFaculty_id_relationInput = {
    where: Prisma.SubjectsWhereUniqueInput;
    data: Prisma.XOR<Prisma.SubjectsUpdateWithoutFaculty_id_relationInput, Prisma.SubjectsUncheckedUpdateWithoutFaculty_id_relationInput>;
};
export type SubjectsUpdateManyWithWhereWithoutFaculty_id_relationInput = {
    where: Prisma.SubjectsScalarWhereInput;
    data: Prisma.XOR<Prisma.SubjectsUpdateManyMutationInput, Prisma.SubjectsUncheckedUpdateManyWithoutFaculty_id_relationInput>;
};
export type SubjectsScalarWhereInput = {
    AND?: Prisma.SubjectsScalarWhereInput | Prisma.SubjectsScalarWhereInput[];
    OR?: Prisma.SubjectsScalarWhereInput[];
    NOT?: Prisma.SubjectsScalarWhereInput | Prisma.SubjectsScalarWhereInput[];
    id?: Prisma.UuidFilter<"Subjects"> | string;
    code?: Prisma.StringFilter<"Subjects"> | string;
    name?: Prisma.StringFilter<"Subjects"> | string;
    faculty_id?: Prisma.UuidNullableFilter<"Subjects"> | string | null;
    status?: Prisma.StringFilter<"Subjects"> | string;
};
export type SubjectsCreateWithoutKnowledge_units_subject_id_relInput = {
    id?: string;
    code: string;
    name: string;
    status: string;
    faculty_id_relation?: Prisma.FacultiesCreateNestedOneWithoutSubjects_faculty_id_relInput;
    question_pools_subject_id_rel?: Prisma.QuestionPoolsCreateNestedManyWithoutSubject_id_relationInput;
    selection_rules_subject_id_rel?: Prisma.SelectionRulesCreateNestedManyWithoutSubject_id_relationInput;
    campaign_subjects_subject_id_rel?: Prisma.CampaignSubjectsCreateNestedManyWithoutSubject_id_relationInput;
};
export type SubjectsUncheckedCreateWithoutKnowledge_units_subject_id_relInput = {
    id?: string;
    code: string;
    name: string;
    faculty_id?: string | null;
    status: string;
    question_pools_subject_id_rel?: Prisma.QuestionPoolsUncheckedCreateNestedManyWithoutSubject_id_relationInput;
    selection_rules_subject_id_rel?: Prisma.SelectionRulesUncheckedCreateNestedManyWithoutSubject_id_relationInput;
    campaign_subjects_subject_id_rel?: Prisma.CampaignSubjectsUncheckedCreateNestedManyWithoutSubject_id_relationInput;
};
export type SubjectsCreateOrConnectWithoutKnowledge_units_subject_id_relInput = {
    where: Prisma.SubjectsWhereUniqueInput;
    create: Prisma.XOR<Prisma.SubjectsCreateWithoutKnowledge_units_subject_id_relInput, Prisma.SubjectsUncheckedCreateWithoutKnowledge_units_subject_id_relInput>;
};
export type SubjectsUpsertWithoutKnowledge_units_subject_id_relInput = {
    update: Prisma.XOR<Prisma.SubjectsUpdateWithoutKnowledge_units_subject_id_relInput, Prisma.SubjectsUncheckedUpdateWithoutKnowledge_units_subject_id_relInput>;
    create: Prisma.XOR<Prisma.SubjectsCreateWithoutKnowledge_units_subject_id_relInput, Prisma.SubjectsUncheckedCreateWithoutKnowledge_units_subject_id_relInput>;
    where?: Prisma.SubjectsWhereInput;
};
export type SubjectsUpdateToOneWithWhereWithoutKnowledge_units_subject_id_relInput = {
    where?: Prisma.SubjectsWhereInput;
    data: Prisma.XOR<Prisma.SubjectsUpdateWithoutKnowledge_units_subject_id_relInput, Prisma.SubjectsUncheckedUpdateWithoutKnowledge_units_subject_id_relInput>;
};
export type SubjectsUpdateWithoutKnowledge_units_subject_id_relInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    faculty_id_relation?: Prisma.FacultiesUpdateOneWithoutSubjects_faculty_id_relNestedInput;
    question_pools_subject_id_rel?: Prisma.QuestionPoolsUpdateManyWithoutSubject_id_relationNestedInput;
    selection_rules_subject_id_rel?: Prisma.SelectionRulesUpdateManyWithoutSubject_id_relationNestedInput;
    campaign_subjects_subject_id_rel?: Prisma.CampaignSubjectsUpdateManyWithoutSubject_id_relationNestedInput;
};
export type SubjectsUncheckedUpdateWithoutKnowledge_units_subject_id_relInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    faculty_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    question_pools_subject_id_rel?: Prisma.QuestionPoolsUncheckedUpdateManyWithoutSubject_id_relationNestedInput;
    selection_rules_subject_id_rel?: Prisma.SelectionRulesUncheckedUpdateManyWithoutSubject_id_relationNestedInput;
    campaign_subjects_subject_id_rel?: Prisma.CampaignSubjectsUncheckedUpdateManyWithoutSubject_id_relationNestedInput;
};
export type SubjectsCreateWithoutQuestion_pools_subject_id_relInput = {
    id?: string;
    code: string;
    name: string;
    status: string;
    faculty_id_relation?: Prisma.FacultiesCreateNestedOneWithoutSubjects_faculty_id_relInput;
    knowledge_units_subject_id_rel?: Prisma.KnowledgeUnitsCreateNestedManyWithoutSubject_id_relationInput;
    selection_rules_subject_id_rel?: Prisma.SelectionRulesCreateNestedManyWithoutSubject_id_relationInput;
    campaign_subjects_subject_id_rel?: Prisma.CampaignSubjectsCreateNestedManyWithoutSubject_id_relationInput;
};
export type SubjectsUncheckedCreateWithoutQuestion_pools_subject_id_relInput = {
    id?: string;
    code: string;
    name: string;
    faculty_id?: string | null;
    status: string;
    knowledge_units_subject_id_rel?: Prisma.KnowledgeUnitsUncheckedCreateNestedManyWithoutSubject_id_relationInput;
    selection_rules_subject_id_rel?: Prisma.SelectionRulesUncheckedCreateNestedManyWithoutSubject_id_relationInput;
    campaign_subjects_subject_id_rel?: Prisma.CampaignSubjectsUncheckedCreateNestedManyWithoutSubject_id_relationInput;
};
export type SubjectsCreateOrConnectWithoutQuestion_pools_subject_id_relInput = {
    where: Prisma.SubjectsWhereUniqueInput;
    create: Prisma.XOR<Prisma.SubjectsCreateWithoutQuestion_pools_subject_id_relInput, Prisma.SubjectsUncheckedCreateWithoutQuestion_pools_subject_id_relInput>;
};
export type SubjectsUpsertWithoutQuestion_pools_subject_id_relInput = {
    update: Prisma.XOR<Prisma.SubjectsUpdateWithoutQuestion_pools_subject_id_relInput, Prisma.SubjectsUncheckedUpdateWithoutQuestion_pools_subject_id_relInput>;
    create: Prisma.XOR<Prisma.SubjectsCreateWithoutQuestion_pools_subject_id_relInput, Prisma.SubjectsUncheckedCreateWithoutQuestion_pools_subject_id_relInput>;
    where?: Prisma.SubjectsWhereInput;
};
export type SubjectsUpdateToOneWithWhereWithoutQuestion_pools_subject_id_relInput = {
    where?: Prisma.SubjectsWhereInput;
    data: Prisma.XOR<Prisma.SubjectsUpdateWithoutQuestion_pools_subject_id_relInput, Prisma.SubjectsUncheckedUpdateWithoutQuestion_pools_subject_id_relInput>;
};
export type SubjectsUpdateWithoutQuestion_pools_subject_id_relInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    faculty_id_relation?: Prisma.FacultiesUpdateOneWithoutSubjects_faculty_id_relNestedInput;
    knowledge_units_subject_id_rel?: Prisma.KnowledgeUnitsUpdateManyWithoutSubject_id_relationNestedInput;
    selection_rules_subject_id_rel?: Prisma.SelectionRulesUpdateManyWithoutSubject_id_relationNestedInput;
    campaign_subjects_subject_id_rel?: Prisma.CampaignSubjectsUpdateManyWithoutSubject_id_relationNestedInput;
};
export type SubjectsUncheckedUpdateWithoutQuestion_pools_subject_id_relInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    faculty_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    knowledge_units_subject_id_rel?: Prisma.KnowledgeUnitsUncheckedUpdateManyWithoutSubject_id_relationNestedInput;
    selection_rules_subject_id_rel?: Prisma.SelectionRulesUncheckedUpdateManyWithoutSubject_id_relationNestedInput;
    campaign_subjects_subject_id_rel?: Prisma.CampaignSubjectsUncheckedUpdateManyWithoutSubject_id_relationNestedInput;
};
export type SubjectsCreateWithoutSelection_rules_subject_id_relInput = {
    id?: string;
    code: string;
    name: string;
    status: string;
    faculty_id_relation?: Prisma.FacultiesCreateNestedOneWithoutSubjects_faculty_id_relInput;
    knowledge_units_subject_id_rel?: Prisma.KnowledgeUnitsCreateNestedManyWithoutSubject_id_relationInput;
    question_pools_subject_id_rel?: Prisma.QuestionPoolsCreateNestedManyWithoutSubject_id_relationInput;
    campaign_subjects_subject_id_rel?: Prisma.CampaignSubjectsCreateNestedManyWithoutSubject_id_relationInput;
};
export type SubjectsUncheckedCreateWithoutSelection_rules_subject_id_relInput = {
    id?: string;
    code: string;
    name: string;
    faculty_id?: string | null;
    status: string;
    knowledge_units_subject_id_rel?: Prisma.KnowledgeUnitsUncheckedCreateNestedManyWithoutSubject_id_relationInput;
    question_pools_subject_id_rel?: Prisma.QuestionPoolsUncheckedCreateNestedManyWithoutSubject_id_relationInput;
    campaign_subjects_subject_id_rel?: Prisma.CampaignSubjectsUncheckedCreateNestedManyWithoutSubject_id_relationInput;
};
export type SubjectsCreateOrConnectWithoutSelection_rules_subject_id_relInput = {
    where: Prisma.SubjectsWhereUniqueInput;
    create: Prisma.XOR<Prisma.SubjectsCreateWithoutSelection_rules_subject_id_relInput, Prisma.SubjectsUncheckedCreateWithoutSelection_rules_subject_id_relInput>;
};
export type SubjectsUpsertWithoutSelection_rules_subject_id_relInput = {
    update: Prisma.XOR<Prisma.SubjectsUpdateWithoutSelection_rules_subject_id_relInput, Prisma.SubjectsUncheckedUpdateWithoutSelection_rules_subject_id_relInput>;
    create: Prisma.XOR<Prisma.SubjectsCreateWithoutSelection_rules_subject_id_relInput, Prisma.SubjectsUncheckedCreateWithoutSelection_rules_subject_id_relInput>;
    where?: Prisma.SubjectsWhereInput;
};
export type SubjectsUpdateToOneWithWhereWithoutSelection_rules_subject_id_relInput = {
    where?: Prisma.SubjectsWhereInput;
    data: Prisma.XOR<Prisma.SubjectsUpdateWithoutSelection_rules_subject_id_relInput, Prisma.SubjectsUncheckedUpdateWithoutSelection_rules_subject_id_relInput>;
};
export type SubjectsUpdateWithoutSelection_rules_subject_id_relInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    faculty_id_relation?: Prisma.FacultiesUpdateOneWithoutSubjects_faculty_id_relNestedInput;
    knowledge_units_subject_id_rel?: Prisma.KnowledgeUnitsUpdateManyWithoutSubject_id_relationNestedInput;
    question_pools_subject_id_rel?: Prisma.QuestionPoolsUpdateManyWithoutSubject_id_relationNestedInput;
    campaign_subjects_subject_id_rel?: Prisma.CampaignSubjectsUpdateManyWithoutSubject_id_relationNestedInput;
};
export type SubjectsUncheckedUpdateWithoutSelection_rules_subject_id_relInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    faculty_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    knowledge_units_subject_id_rel?: Prisma.KnowledgeUnitsUncheckedUpdateManyWithoutSubject_id_relationNestedInput;
    question_pools_subject_id_rel?: Prisma.QuestionPoolsUncheckedUpdateManyWithoutSubject_id_relationNestedInput;
    campaign_subjects_subject_id_rel?: Prisma.CampaignSubjectsUncheckedUpdateManyWithoutSubject_id_relationNestedInput;
};
export type SubjectsCreateWithoutCampaign_subjects_subject_id_relInput = {
    id?: string;
    code: string;
    name: string;
    status: string;
    faculty_id_relation?: Prisma.FacultiesCreateNestedOneWithoutSubjects_faculty_id_relInput;
    knowledge_units_subject_id_rel?: Prisma.KnowledgeUnitsCreateNestedManyWithoutSubject_id_relationInput;
    question_pools_subject_id_rel?: Prisma.QuestionPoolsCreateNestedManyWithoutSubject_id_relationInput;
    selection_rules_subject_id_rel?: Prisma.SelectionRulesCreateNestedManyWithoutSubject_id_relationInput;
};
export type SubjectsUncheckedCreateWithoutCampaign_subjects_subject_id_relInput = {
    id?: string;
    code: string;
    name: string;
    faculty_id?: string | null;
    status: string;
    knowledge_units_subject_id_rel?: Prisma.KnowledgeUnitsUncheckedCreateNestedManyWithoutSubject_id_relationInput;
    question_pools_subject_id_rel?: Prisma.QuestionPoolsUncheckedCreateNestedManyWithoutSubject_id_relationInput;
    selection_rules_subject_id_rel?: Prisma.SelectionRulesUncheckedCreateNestedManyWithoutSubject_id_relationInput;
};
export type SubjectsCreateOrConnectWithoutCampaign_subjects_subject_id_relInput = {
    where: Prisma.SubjectsWhereUniqueInput;
    create: Prisma.XOR<Prisma.SubjectsCreateWithoutCampaign_subjects_subject_id_relInput, Prisma.SubjectsUncheckedCreateWithoutCampaign_subjects_subject_id_relInput>;
};
export type SubjectsUpsertWithoutCampaign_subjects_subject_id_relInput = {
    update: Prisma.XOR<Prisma.SubjectsUpdateWithoutCampaign_subjects_subject_id_relInput, Prisma.SubjectsUncheckedUpdateWithoutCampaign_subjects_subject_id_relInput>;
    create: Prisma.XOR<Prisma.SubjectsCreateWithoutCampaign_subjects_subject_id_relInput, Prisma.SubjectsUncheckedCreateWithoutCampaign_subjects_subject_id_relInput>;
    where?: Prisma.SubjectsWhereInput;
};
export type SubjectsUpdateToOneWithWhereWithoutCampaign_subjects_subject_id_relInput = {
    where?: Prisma.SubjectsWhereInput;
    data: Prisma.XOR<Prisma.SubjectsUpdateWithoutCampaign_subjects_subject_id_relInput, Prisma.SubjectsUncheckedUpdateWithoutCampaign_subjects_subject_id_relInput>;
};
export type SubjectsUpdateWithoutCampaign_subjects_subject_id_relInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    faculty_id_relation?: Prisma.FacultiesUpdateOneWithoutSubjects_faculty_id_relNestedInput;
    knowledge_units_subject_id_rel?: Prisma.KnowledgeUnitsUpdateManyWithoutSubject_id_relationNestedInput;
    question_pools_subject_id_rel?: Prisma.QuestionPoolsUpdateManyWithoutSubject_id_relationNestedInput;
    selection_rules_subject_id_rel?: Prisma.SelectionRulesUpdateManyWithoutSubject_id_relationNestedInput;
};
export type SubjectsUncheckedUpdateWithoutCampaign_subjects_subject_id_relInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    faculty_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    knowledge_units_subject_id_rel?: Prisma.KnowledgeUnitsUncheckedUpdateManyWithoutSubject_id_relationNestedInput;
    question_pools_subject_id_rel?: Prisma.QuestionPoolsUncheckedUpdateManyWithoutSubject_id_relationNestedInput;
    selection_rules_subject_id_rel?: Prisma.SelectionRulesUncheckedUpdateManyWithoutSubject_id_relationNestedInput;
};
export type SubjectsCreateManyFaculty_id_relationInput = {
    id?: string;
    code: string;
    name: string;
    status: string;
};
export type SubjectsUpdateWithoutFaculty_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    knowledge_units_subject_id_rel?: Prisma.KnowledgeUnitsUpdateManyWithoutSubject_id_relationNestedInput;
    question_pools_subject_id_rel?: Prisma.QuestionPoolsUpdateManyWithoutSubject_id_relationNestedInput;
    selection_rules_subject_id_rel?: Prisma.SelectionRulesUpdateManyWithoutSubject_id_relationNestedInput;
    campaign_subjects_subject_id_rel?: Prisma.CampaignSubjectsUpdateManyWithoutSubject_id_relationNestedInput;
};
export type SubjectsUncheckedUpdateWithoutFaculty_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    knowledge_units_subject_id_rel?: Prisma.KnowledgeUnitsUncheckedUpdateManyWithoutSubject_id_relationNestedInput;
    question_pools_subject_id_rel?: Prisma.QuestionPoolsUncheckedUpdateManyWithoutSubject_id_relationNestedInput;
    selection_rules_subject_id_rel?: Prisma.SelectionRulesUncheckedUpdateManyWithoutSubject_id_relationNestedInput;
    campaign_subjects_subject_id_rel?: Prisma.CampaignSubjectsUncheckedUpdateManyWithoutSubject_id_relationNestedInput;
};
export type SubjectsUncheckedUpdateManyWithoutFaculty_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type SubjectsCountOutputType = {
    knowledge_units_subject_id_rel: number;
    question_pools_subject_id_rel: number;
    selection_rules_subject_id_rel: number;
    campaign_subjects_subject_id_rel: number;
};
export type SubjectsCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    knowledge_units_subject_id_rel?: boolean | SubjectsCountOutputTypeCountKnowledge_units_subject_id_relArgs;
    question_pools_subject_id_rel?: boolean | SubjectsCountOutputTypeCountQuestion_pools_subject_id_relArgs;
    selection_rules_subject_id_rel?: boolean | SubjectsCountOutputTypeCountSelection_rules_subject_id_relArgs;
    campaign_subjects_subject_id_rel?: boolean | SubjectsCountOutputTypeCountCampaign_subjects_subject_id_relArgs;
};
export type SubjectsCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SubjectsCountOutputTypeSelect<ExtArgs> | null;
};
export type SubjectsCountOutputTypeCountKnowledge_units_subject_id_relArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.KnowledgeUnitsWhereInput;
};
export type SubjectsCountOutputTypeCountQuestion_pools_subject_id_relArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.QuestionPoolsWhereInput;
};
export type SubjectsCountOutputTypeCountSelection_rules_subject_id_relArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SelectionRulesWhereInput;
};
export type SubjectsCountOutputTypeCountCampaign_subjects_subject_id_relArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.CampaignSubjectsWhereInput;
};
export type SubjectsSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    code?: boolean;
    name?: boolean;
    faculty_id?: boolean;
    status?: boolean;
    faculty_id_relation?: boolean | Prisma.Subjects$faculty_id_relationArgs<ExtArgs>;
    knowledge_units_subject_id_rel?: boolean | Prisma.Subjects$knowledge_units_subject_id_relArgs<ExtArgs>;
    question_pools_subject_id_rel?: boolean | Prisma.Subjects$question_pools_subject_id_relArgs<ExtArgs>;
    selection_rules_subject_id_rel?: boolean | Prisma.Subjects$selection_rules_subject_id_relArgs<ExtArgs>;
    campaign_subjects_subject_id_rel?: boolean | Prisma.Subjects$campaign_subjects_subject_id_relArgs<ExtArgs>;
    _count?: boolean | Prisma.SubjectsCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["subjects"]>;
export type SubjectsSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    code?: boolean;
    name?: boolean;
    faculty_id?: boolean;
    status?: boolean;
    faculty_id_relation?: boolean | Prisma.Subjects$faculty_id_relationArgs<ExtArgs>;
}, ExtArgs["result"]["subjects"]>;
export type SubjectsSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    code?: boolean;
    name?: boolean;
    faculty_id?: boolean;
    status?: boolean;
    faculty_id_relation?: boolean | Prisma.Subjects$faculty_id_relationArgs<ExtArgs>;
}, ExtArgs["result"]["subjects"]>;
export type SubjectsSelectScalar = {
    id?: boolean;
    code?: boolean;
    name?: boolean;
    faculty_id?: boolean;
    status?: boolean;
};
export type SubjectsOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "code" | "name" | "faculty_id" | "status", ExtArgs["result"]["subjects"]>;
export type SubjectsInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    faculty_id_relation?: boolean | Prisma.Subjects$faculty_id_relationArgs<ExtArgs>;
    knowledge_units_subject_id_rel?: boolean | Prisma.Subjects$knowledge_units_subject_id_relArgs<ExtArgs>;
    question_pools_subject_id_rel?: boolean | Prisma.Subjects$question_pools_subject_id_relArgs<ExtArgs>;
    selection_rules_subject_id_rel?: boolean | Prisma.Subjects$selection_rules_subject_id_relArgs<ExtArgs>;
    campaign_subjects_subject_id_rel?: boolean | Prisma.Subjects$campaign_subjects_subject_id_relArgs<ExtArgs>;
    _count?: boolean | Prisma.SubjectsCountOutputTypeDefaultArgs<ExtArgs>;
};
export type SubjectsIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    faculty_id_relation?: boolean | Prisma.Subjects$faculty_id_relationArgs<ExtArgs>;
};
export type SubjectsIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    faculty_id_relation?: boolean | Prisma.Subjects$faculty_id_relationArgs<ExtArgs>;
};
export type $SubjectsPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Subjects";
    objects: {
        faculty_id_relation: Prisma.$FacultiesPayload<ExtArgs> | null;
        knowledge_units_subject_id_rel: Prisma.$KnowledgeUnitsPayload<ExtArgs>[];
        question_pools_subject_id_rel: Prisma.$QuestionPoolsPayload<ExtArgs>[];
        selection_rules_subject_id_rel: Prisma.$SelectionRulesPayload<ExtArgs>[];
        campaign_subjects_subject_id_rel: Prisma.$CampaignSubjectsPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        code: string;
        name: string;
        faculty_id: string | null;
        status: string;
    }, ExtArgs["result"]["subjects"]>;
    composites: {};
};
export type SubjectsGetPayload<S extends boolean | null | undefined | SubjectsDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$SubjectsPayload, S>;
export type SubjectsCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<SubjectsFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: SubjectsCountAggregateInputType | true;
};
export interface SubjectsDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Subjects'];
        meta: {
            name: 'Subjects';
        };
    };
    findUnique<T extends SubjectsFindUniqueArgs>(args: Prisma.SelectSubset<T, SubjectsFindUniqueArgs<ExtArgs>>): Prisma.Prisma__SubjectsClient<runtime.Types.Result.GetResult<Prisma.$SubjectsPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends SubjectsFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, SubjectsFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__SubjectsClient<runtime.Types.Result.GetResult<Prisma.$SubjectsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends SubjectsFindFirstArgs>(args?: Prisma.SelectSubset<T, SubjectsFindFirstArgs<ExtArgs>>): Prisma.Prisma__SubjectsClient<runtime.Types.Result.GetResult<Prisma.$SubjectsPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends SubjectsFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, SubjectsFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__SubjectsClient<runtime.Types.Result.GetResult<Prisma.$SubjectsPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends SubjectsFindManyArgs>(args?: Prisma.SelectSubset<T, SubjectsFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SubjectsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends SubjectsCreateArgs>(args: Prisma.SelectSubset<T, SubjectsCreateArgs<ExtArgs>>): Prisma.Prisma__SubjectsClient<runtime.Types.Result.GetResult<Prisma.$SubjectsPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends SubjectsCreateManyArgs>(args?: Prisma.SelectSubset<T, SubjectsCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends SubjectsCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, SubjectsCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SubjectsPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends SubjectsDeleteArgs>(args: Prisma.SelectSubset<T, SubjectsDeleteArgs<ExtArgs>>): Prisma.Prisma__SubjectsClient<runtime.Types.Result.GetResult<Prisma.$SubjectsPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends SubjectsUpdateArgs>(args: Prisma.SelectSubset<T, SubjectsUpdateArgs<ExtArgs>>): Prisma.Prisma__SubjectsClient<runtime.Types.Result.GetResult<Prisma.$SubjectsPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends SubjectsDeleteManyArgs>(args?: Prisma.SelectSubset<T, SubjectsDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends SubjectsUpdateManyArgs>(args: Prisma.SelectSubset<T, SubjectsUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends SubjectsUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, SubjectsUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SubjectsPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends SubjectsUpsertArgs>(args: Prisma.SelectSubset<T, SubjectsUpsertArgs<ExtArgs>>): Prisma.Prisma__SubjectsClient<runtime.Types.Result.GetResult<Prisma.$SubjectsPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends SubjectsCountArgs>(args?: Prisma.Subset<T, SubjectsCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], SubjectsCountAggregateOutputType> : number>;
    aggregate<T extends SubjectsAggregateArgs>(args: Prisma.Subset<T, SubjectsAggregateArgs>): Prisma.PrismaPromise<GetSubjectsAggregateType<T>>;
    groupBy<T extends SubjectsGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: SubjectsGroupByArgs['orderBy'];
    } : {
        orderBy?: SubjectsGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, SubjectsGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSubjectsGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: SubjectsFieldRefs;
}
export interface Prisma__SubjectsClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    faculty_id_relation<T extends Prisma.Subjects$faculty_id_relationArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Subjects$faculty_id_relationArgs<ExtArgs>>): Prisma.Prisma__FacultiesClient<runtime.Types.Result.GetResult<Prisma.$FacultiesPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    knowledge_units_subject_id_rel<T extends Prisma.Subjects$knowledge_units_subject_id_relArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Subjects$knowledge_units_subject_id_relArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$KnowledgeUnitsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    question_pools_subject_id_rel<T extends Prisma.Subjects$question_pools_subject_id_relArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Subjects$question_pools_subject_id_relArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$QuestionPoolsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    selection_rules_subject_id_rel<T extends Prisma.Subjects$selection_rules_subject_id_relArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Subjects$selection_rules_subject_id_relArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SelectionRulesPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    campaign_subjects_subject_id_rel<T extends Prisma.Subjects$campaign_subjects_subject_id_relArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Subjects$campaign_subjects_subject_id_relArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$CampaignSubjectsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface SubjectsFieldRefs {
    readonly id: Prisma.FieldRef<"Subjects", 'String'>;
    readonly code: Prisma.FieldRef<"Subjects", 'String'>;
    readonly name: Prisma.FieldRef<"Subjects", 'String'>;
    readonly faculty_id: Prisma.FieldRef<"Subjects", 'String'>;
    readonly status: Prisma.FieldRef<"Subjects", 'String'>;
}
export type SubjectsFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SubjectsSelect<ExtArgs> | null;
    omit?: Prisma.SubjectsOmit<ExtArgs> | null;
    include?: Prisma.SubjectsInclude<ExtArgs> | null;
    where: Prisma.SubjectsWhereUniqueInput;
};
export type SubjectsFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SubjectsSelect<ExtArgs> | null;
    omit?: Prisma.SubjectsOmit<ExtArgs> | null;
    include?: Prisma.SubjectsInclude<ExtArgs> | null;
    where: Prisma.SubjectsWhereUniqueInput;
};
export type SubjectsFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SubjectsSelect<ExtArgs> | null;
    omit?: Prisma.SubjectsOmit<ExtArgs> | null;
    include?: Prisma.SubjectsInclude<ExtArgs> | null;
    where?: Prisma.SubjectsWhereInput;
    orderBy?: Prisma.SubjectsOrderByWithRelationInput | Prisma.SubjectsOrderByWithRelationInput[];
    cursor?: Prisma.SubjectsWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.SubjectsScalarFieldEnum | Prisma.SubjectsScalarFieldEnum[];
};
export type SubjectsFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SubjectsSelect<ExtArgs> | null;
    omit?: Prisma.SubjectsOmit<ExtArgs> | null;
    include?: Prisma.SubjectsInclude<ExtArgs> | null;
    where?: Prisma.SubjectsWhereInput;
    orderBy?: Prisma.SubjectsOrderByWithRelationInput | Prisma.SubjectsOrderByWithRelationInput[];
    cursor?: Prisma.SubjectsWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.SubjectsScalarFieldEnum | Prisma.SubjectsScalarFieldEnum[];
};
export type SubjectsFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SubjectsSelect<ExtArgs> | null;
    omit?: Prisma.SubjectsOmit<ExtArgs> | null;
    include?: Prisma.SubjectsInclude<ExtArgs> | null;
    where?: Prisma.SubjectsWhereInput;
    orderBy?: Prisma.SubjectsOrderByWithRelationInput | Prisma.SubjectsOrderByWithRelationInput[];
    cursor?: Prisma.SubjectsWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.SubjectsScalarFieldEnum | Prisma.SubjectsScalarFieldEnum[];
};
export type SubjectsCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SubjectsSelect<ExtArgs> | null;
    omit?: Prisma.SubjectsOmit<ExtArgs> | null;
    include?: Prisma.SubjectsInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.SubjectsCreateInput, Prisma.SubjectsUncheckedCreateInput>;
};
export type SubjectsCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.SubjectsCreateManyInput | Prisma.SubjectsCreateManyInput[];
    skipDuplicates?: boolean;
};
export type SubjectsCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SubjectsSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.SubjectsOmit<ExtArgs> | null;
    data: Prisma.SubjectsCreateManyInput | Prisma.SubjectsCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.SubjectsIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type SubjectsUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SubjectsSelect<ExtArgs> | null;
    omit?: Prisma.SubjectsOmit<ExtArgs> | null;
    include?: Prisma.SubjectsInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.SubjectsUpdateInput, Prisma.SubjectsUncheckedUpdateInput>;
    where: Prisma.SubjectsWhereUniqueInput;
};
export type SubjectsUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.SubjectsUpdateManyMutationInput, Prisma.SubjectsUncheckedUpdateManyInput>;
    where?: Prisma.SubjectsWhereInput;
    limit?: number;
};
export type SubjectsUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SubjectsSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.SubjectsOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.SubjectsUpdateManyMutationInput, Prisma.SubjectsUncheckedUpdateManyInput>;
    where?: Prisma.SubjectsWhereInput;
    limit?: number;
    include?: Prisma.SubjectsIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type SubjectsUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SubjectsSelect<ExtArgs> | null;
    omit?: Prisma.SubjectsOmit<ExtArgs> | null;
    include?: Prisma.SubjectsInclude<ExtArgs> | null;
    where: Prisma.SubjectsWhereUniqueInput;
    create: Prisma.XOR<Prisma.SubjectsCreateInput, Prisma.SubjectsUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.SubjectsUpdateInput, Prisma.SubjectsUncheckedUpdateInput>;
};
export type SubjectsDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SubjectsSelect<ExtArgs> | null;
    omit?: Prisma.SubjectsOmit<ExtArgs> | null;
    include?: Prisma.SubjectsInclude<ExtArgs> | null;
    where: Prisma.SubjectsWhereUniqueInput;
};
export type SubjectsDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SubjectsWhereInput;
    limit?: number;
};
export type Subjects$faculty_id_relationArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FacultiesSelect<ExtArgs> | null;
    omit?: Prisma.FacultiesOmit<ExtArgs> | null;
    include?: Prisma.FacultiesInclude<ExtArgs> | null;
    where?: Prisma.FacultiesWhereInput;
};
export type Subjects$knowledge_units_subject_id_relArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type Subjects$question_pools_subject_id_relArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type Subjects$selection_rules_subject_id_relArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type Subjects$campaign_subjects_subject_id_relArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CampaignSubjectsSelect<ExtArgs> | null;
    omit?: Prisma.CampaignSubjectsOmit<ExtArgs> | null;
    include?: Prisma.CampaignSubjectsInclude<ExtArgs> | null;
    where?: Prisma.CampaignSubjectsWhereInput;
    orderBy?: Prisma.CampaignSubjectsOrderByWithRelationInput | Prisma.CampaignSubjectsOrderByWithRelationInput[];
    cursor?: Prisma.CampaignSubjectsWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.CampaignSubjectsScalarFieldEnum | Prisma.CampaignSubjectsScalarFieldEnum[];
};
export type SubjectsDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SubjectsSelect<ExtArgs> | null;
    omit?: Prisma.SubjectsOmit<ExtArgs> | null;
    include?: Prisma.SubjectsInclude<ExtArgs> | null;
};
