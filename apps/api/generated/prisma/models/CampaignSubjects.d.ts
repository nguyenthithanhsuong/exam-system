import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type CampaignSubjectsModel = runtime.Types.Result.DefaultSelection<Prisma.$CampaignSubjectsPayload>;
export type AggregateCampaignSubjects = {
    _count: CampaignSubjectsCountAggregateOutputType | null;
    _avg: CampaignSubjectsAvgAggregateOutputType | null;
    _sum: CampaignSubjectsSumAggregateOutputType | null;
    _min: CampaignSubjectsMinAggregateOutputType | null;
    _max: CampaignSubjectsMaxAggregateOutputType | null;
};
export type CampaignSubjectsAvgAggregateOutputType = {
    pass_score: runtime.Decimal | null;
};
export type CampaignSubjectsSumAggregateOutputType = {
    pass_score: runtime.Decimal | null;
};
export type CampaignSubjectsMinAggregateOutputType = {
    id: string | null;
    campaign_id: string | null;
    subject_id: string | null;
    pass_score: runtime.Decimal | null;
    has_essay: boolean | null;
    status: string | null;
};
export type CampaignSubjectsMaxAggregateOutputType = {
    id: string | null;
    campaign_id: string | null;
    subject_id: string | null;
    pass_score: runtime.Decimal | null;
    has_essay: boolean | null;
    status: string | null;
};
export type CampaignSubjectsCountAggregateOutputType = {
    id: number;
    campaign_id: number;
    subject_id: number;
    pass_score: number;
    has_essay: number;
    status: number;
    _all: number;
};
export type CampaignSubjectsAvgAggregateInputType = {
    pass_score?: true;
};
export type CampaignSubjectsSumAggregateInputType = {
    pass_score?: true;
};
export type CampaignSubjectsMinAggregateInputType = {
    id?: true;
    campaign_id?: true;
    subject_id?: true;
    pass_score?: true;
    has_essay?: true;
    status?: true;
};
export type CampaignSubjectsMaxAggregateInputType = {
    id?: true;
    campaign_id?: true;
    subject_id?: true;
    pass_score?: true;
    has_essay?: true;
    status?: true;
};
export type CampaignSubjectsCountAggregateInputType = {
    id?: true;
    campaign_id?: true;
    subject_id?: true;
    pass_score?: true;
    has_essay?: true;
    status?: true;
    _all?: true;
};
export type CampaignSubjectsAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.CampaignSubjectsWhereInput;
    orderBy?: Prisma.CampaignSubjectsOrderByWithRelationInput | Prisma.CampaignSubjectsOrderByWithRelationInput[];
    cursor?: Prisma.CampaignSubjectsWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | CampaignSubjectsCountAggregateInputType;
    _avg?: CampaignSubjectsAvgAggregateInputType;
    _sum?: CampaignSubjectsSumAggregateInputType;
    _min?: CampaignSubjectsMinAggregateInputType;
    _max?: CampaignSubjectsMaxAggregateInputType;
};
export type GetCampaignSubjectsAggregateType<T extends CampaignSubjectsAggregateArgs> = {
    [P in keyof T & keyof AggregateCampaignSubjects]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateCampaignSubjects[P]> : Prisma.GetScalarType<T[P], AggregateCampaignSubjects[P]>;
};
export type CampaignSubjectsGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.CampaignSubjectsWhereInput;
    orderBy?: Prisma.CampaignSubjectsOrderByWithAggregationInput | Prisma.CampaignSubjectsOrderByWithAggregationInput[];
    by: Prisma.CampaignSubjectsScalarFieldEnum[] | Prisma.CampaignSubjectsScalarFieldEnum;
    having?: Prisma.CampaignSubjectsScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: CampaignSubjectsCountAggregateInputType | true;
    _avg?: CampaignSubjectsAvgAggregateInputType;
    _sum?: CampaignSubjectsSumAggregateInputType;
    _min?: CampaignSubjectsMinAggregateInputType;
    _max?: CampaignSubjectsMaxAggregateInputType;
};
export type CampaignSubjectsGroupByOutputType = {
    id: string;
    campaign_id: string;
    subject_id: string;
    pass_score: runtime.Decimal | null;
    has_essay: boolean;
    status: string;
    _count: CampaignSubjectsCountAggregateOutputType | null;
    _avg: CampaignSubjectsAvgAggregateOutputType | null;
    _sum: CampaignSubjectsSumAggregateOutputType | null;
    _min: CampaignSubjectsMinAggregateOutputType | null;
    _max: CampaignSubjectsMaxAggregateOutputType | null;
};
export type GetCampaignSubjectsGroupByPayload<T extends CampaignSubjectsGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<CampaignSubjectsGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof CampaignSubjectsGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], CampaignSubjectsGroupByOutputType[P]> : Prisma.GetScalarType<T[P], CampaignSubjectsGroupByOutputType[P]>;
}>>;
export type CampaignSubjectsWhereInput = {
    AND?: Prisma.CampaignSubjectsWhereInput | Prisma.CampaignSubjectsWhereInput[];
    OR?: Prisma.CampaignSubjectsWhereInput[];
    NOT?: Prisma.CampaignSubjectsWhereInput | Prisma.CampaignSubjectsWhereInput[];
    id?: Prisma.UuidFilter<"CampaignSubjects"> | string;
    campaign_id?: Prisma.UuidFilter<"CampaignSubjects"> | string;
    subject_id?: Prisma.UuidFilter<"CampaignSubjects"> | string;
    pass_score?: Prisma.DecimalNullableFilter<"CampaignSubjects"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    has_essay?: Prisma.BoolFilter<"CampaignSubjects"> | boolean;
    status?: Prisma.StringFilter<"CampaignSubjects"> | string;
    campaign_id_relation?: Prisma.XOR<Prisma.ExamCampaignsScalarRelationFilter, Prisma.ExamCampaignsWhereInput>;
    subject_id_relation?: Prisma.XOR<Prisma.SubjectsScalarRelationFilter, Prisma.SubjectsWhereInput>;
    session_subjects_campaign_subject_id_rel?: Prisma.SessionSubjectsListRelationFilter;
    exam_papers_campaign_subject_id_rel?: Prisma.XOR<Prisma.ExamPapersNullableScalarRelationFilter, Prisma.ExamPapersWhereInput> | null;
};
export type CampaignSubjectsOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    campaign_id?: Prisma.SortOrder;
    subject_id?: Prisma.SortOrder;
    pass_score?: Prisma.SortOrderInput | Prisma.SortOrder;
    has_essay?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    campaign_id_relation?: Prisma.ExamCampaignsOrderByWithRelationInput;
    subject_id_relation?: Prisma.SubjectsOrderByWithRelationInput;
    session_subjects_campaign_subject_id_rel?: Prisma.SessionSubjectsOrderByRelationAggregateInput;
    exam_papers_campaign_subject_id_rel?: Prisma.ExamPapersOrderByWithRelationInput;
};
export type CampaignSubjectsWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    campaign_id_subject_id?: Prisma.CampaignSubjectsCampaign_idSubject_idCompoundUniqueInput;
    AND?: Prisma.CampaignSubjectsWhereInput | Prisma.CampaignSubjectsWhereInput[];
    OR?: Prisma.CampaignSubjectsWhereInput[];
    NOT?: Prisma.CampaignSubjectsWhereInput | Prisma.CampaignSubjectsWhereInput[];
    campaign_id?: Prisma.UuidFilter<"CampaignSubjects"> | string;
    subject_id?: Prisma.UuidFilter<"CampaignSubjects"> | string;
    pass_score?: Prisma.DecimalNullableFilter<"CampaignSubjects"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    has_essay?: Prisma.BoolFilter<"CampaignSubjects"> | boolean;
    status?: Prisma.StringFilter<"CampaignSubjects"> | string;
    campaign_id_relation?: Prisma.XOR<Prisma.ExamCampaignsScalarRelationFilter, Prisma.ExamCampaignsWhereInput>;
    subject_id_relation?: Prisma.XOR<Prisma.SubjectsScalarRelationFilter, Prisma.SubjectsWhereInput>;
    session_subjects_campaign_subject_id_rel?: Prisma.SessionSubjectsListRelationFilter;
    exam_papers_campaign_subject_id_rel?: Prisma.XOR<Prisma.ExamPapersNullableScalarRelationFilter, Prisma.ExamPapersWhereInput> | null;
}, "id" | "campaign_id_subject_id">;
export type CampaignSubjectsOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    campaign_id?: Prisma.SortOrder;
    subject_id?: Prisma.SortOrder;
    pass_score?: Prisma.SortOrderInput | Prisma.SortOrder;
    has_essay?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    _count?: Prisma.CampaignSubjectsCountOrderByAggregateInput;
    _avg?: Prisma.CampaignSubjectsAvgOrderByAggregateInput;
    _max?: Prisma.CampaignSubjectsMaxOrderByAggregateInput;
    _min?: Prisma.CampaignSubjectsMinOrderByAggregateInput;
    _sum?: Prisma.CampaignSubjectsSumOrderByAggregateInput;
};
export type CampaignSubjectsScalarWhereWithAggregatesInput = {
    AND?: Prisma.CampaignSubjectsScalarWhereWithAggregatesInput | Prisma.CampaignSubjectsScalarWhereWithAggregatesInput[];
    OR?: Prisma.CampaignSubjectsScalarWhereWithAggregatesInput[];
    NOT?: Prisma.CampaignSubjectsScalarWhereWithAggregatesInput | Prisma.CampaignSubjectsScalarWhereWithAggregatesInput[];
    id?: Prisma.UuidWithAggregatesFilter<"CampaignSubjects"> | string;
    campaign_id?: Prisma.UuidWithAggregatesFilter<"CampaignSubjects"> | string;
    subject_id?: Prisma.UuidWithAggregatesFilter<"CampaignSubjects"> | string;
    pass_score?: Prisma.DecimalNullableWithAggregatesFilter<"CampaignSubjects"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    has_essay?: Prisma.BoolWithAggregatesFilter<"CampaignSubjects"> | boolean;
    status?: Prisma.StringWithAggregatesFilter<"CampaignSubjects"> | string;
};
export type CampaignSubjectsCreateInput = {
    id?: string;
    pass_score?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    has_essay?: boolean;
    status: string;
    campaign_id_relation: Prisma.ExamCampaignsCreateNestedOneWithoutCampaign_subjects_campaign_id_relInput;
    subject_id_relation: Prisma.SubjectsCreateNestedOneWithoutCampaign_subjects_subject_id_relInput;
    session_subjects_campaign_subject_id_rel?: Prisma.SessionSubjectsCreateNestedManyWithoutCampaign_subject_id_relationInput;
    exam_papers_campaign_subject_id_rel?: Prisma.ExamPapersCreateNestedOneWithoutCampaign_subject_id_relationInput;
};
export type CampaignSubjectsUncheckedCreateInput = {
    id?: string;
    campaign_id: string;
    subject_id: string;
    pass_score?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    has_essay?: boolean;
    status: string;
    session_subjects_campaign_subject_id_rel?: Prisma.SessionSubjectsUncheckedCreateNestedManyWithoutCampaign_subject_id_relationInput;
    exam_papers_campaign_subject_id_rel?: Prisma.ExamPapersUncheckedCreateNestedOneWithoutCampaign_subject_id_relationInput;
};
export type CampaignSubjectsUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    pass_score?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    has_essay?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    campaign_id_relation?: Prisma.ExamCampaignsUpdateOneRequiredWithoutCampaign_subjects_campaign_id_relNestedInput;
    subject_id_relation?: Prisma.SubjectsUpdateOneRequiredWithoutCampaign_subjects_subject_id_relNestedInput;
    session_subjects_campaign_subject_id_rel?: Prisma.SessionSubjectsUpdateManyWithoutCampaign_subject_id_relationNestedInput;
    exam_papers_campaign_subject_id_rel?: Prisma.ExamPapersUpdateOneWithoutCampaign_subject_id_relationNestedInput;
};
export type CampaignSubjectsUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    campaign_id?: Prisma.StringFieldUpdateOperationsInput | string;
    subject_id?: Prisma.StringFieldUpdateOperationsInput | string;
    pass_score?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    has_essay?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    session_subjects_campaign_subject_id_rel?: Prisma.SessionSubjectsUncheckedUpdateManyWithoutCampaign_subject_id_relationNestedInput;
    exam_papers_campaign_subject_id_rel?: Prisma.ExamPapersUncheckedUpdateOneWithoutCampaign_subject_id_relationNestedInput;
};
export type CampaignSubjectsCreateManyInput = {
    id?: string;
    campaign_id: string;
    subject_id: string;
    pass_score?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    has_essay?: boolean;
    status: string;
};
export type CampaignSubjectsUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    pass_score?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    has_essay?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type CampaignSubjectsUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    campaign_id?: Prisma.StringFieldUpdateOperationsInput | string;
    subject_id?: Prisma.StringFieldUpdateOperationsInput | string;
    pass_score?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    has_essay?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type CampaignSubjectsListRelationFilter = {
    every?: Prisma.CampaignSubjectsWhereInput;
    some?: Prisma.CampaignSubjectsWhereInput;
    none?: Prisma.CampaignSubjectsWhereInput;
};
export type CampaignSubjectsOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type CampaignSubjectsCampaign_idSubject_idCompoundUniqueInput = {
    campaign_id: string;
    subject_id: string;
};
export type CampaignSubjectsCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    campaign_id?: Prisma.SortOrder;
    subject_id?: Prisma.SortOrder;
    pass_score?: Prisma.SortOrder;
    has_essay?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
};
export type CampaignSubjectsAvgOrderByAggregateInput = {
    pass_score?: Prisma.SortOrder;
};
export type CampaignSubjectsMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    campaign_id?: Prisma.SortOrder;
    subject_id?: Prisma.SortOrder;
    pass_score?: Prisma.SortOrder;
    has_essay?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
};
export type CampaignSubjectsMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    campaign_id?: Prisma.SortOrder;
    subject_id?: Prisma.SortOrder;
    pass_score?: Prisma.SortOrder;
    has_essay?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
};
export type CampaignSubjectsSumOrderByAggregateInput = {
    pass_score?: Prisma.SortOrder;
};
export type CampaignSubjectsScalarRelationFilter = {
    is?: Prisma.CampaignSubjectsWhereInput;
    isNot?: Prisma.CampaignSubjectsWhereInput;
};
export type CampaignSubjectsCreateNestedManyWithoutSubject_id_relationInput = {
    create?: Prisma.XOR<Prisma.CampaignSubjectsCreateWithoutSubject_id_relationInput, Prisma.CampaignSubjectsUncheckedCreateWithoutSubject_id_relationInput> | Prisma.CampaignSubjectsCreateWithoutSubject_id_relationInput[] | Prisma.CampaignSubjectsUncheckedCreateWithoutSubject_id_relationInput[];
    connectOrCreate?: Prisma.CampaignSubjectsCreateOrConnectWithoutSubject_id_relationInput | Prisma.CampaignSubjectsCreateOrConnectWithoutSubject_id_relationInput[];
    createMany?: Prisma.CampaignSubjectsCreateManySubject_id_relationInputEnvelope;
    connect?: Prisma.CampaignSubjectsWhereUniqueInput | Prisma.CampaignSubjectsWhereUniqueInput[];
};
export type CampaignSubjectsUncheckedCreateNestedManyWithoutSubject_id_relationInput = {
    create?: Prisma.XOR<Prisma.CampaignSubjectsCreateWithoutSubject_id_relationInput, Prisma.CampaignSubjectsUncheckedCreateWithoutSubject_id_relationInput> | Prisma.CampaignSubjectsCreateWithoutSubject_id_relationInput[] | Prisma.CampaignSubjectsUncheckedCreateWithoutSubject_id_relationInput[];
    connectOrCreate?: Prisma.CampaignSubjectsCreateOrConnectWithoutSubject_id_relationInput | Prisma.CampaignSubjectsCreateOrConnectWithoutSubject_id_relationInput[];
    createMany?: Prisma.CampaignSubjectsCreateManySubject_id_relationInputEnvelope;
    connect?: Prisma.CampaignSubjectsWhereUniqueInput | Prisma.CampaignSubjectsWhereUniqueInput[];
};
export type CampaignSubjectsUpdateManyWithoutSubject_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.CampaignSubjectsCreateWithoutSubject_id_relationInput, Prisma.CampaignSubjectsUncheckedCreateWithoutSubject_id_relationInput> | Prisma.CampaignSubjectsCreateWithoutSubject_id_relationInput[] | Prisma.CampaignSubjectsUncheckedCreateWithoutSubject_id_relationInput[];
    connectOrCreate?: Prisma.CampaignSubjectsCreateOrConnectWithoutSubject_id_relationInput | Prisma.CampaignSubjectsCreateOrConnectWithoutSubject_id_relationInput[];
    upsert?: Prisma.CampaignSubjectsUpsertWithWhereUniqueWithoutSubject_id_relationInput | Prisma.CampaignSubjectsUpsertWithWhereUniqueWithoutSubject_id_relationInput[];
    createMany?: Prisma.CampaignSubjectsCreateManySubject_id_relationInputEnvelope;
    set?: Prisma.CampaignSubjectsWhereUniqueInput | Prisma.CampaignSubjectsWhereUniqueInput[];
    disconnect?: Prisma.CampaignSubjectsWhereUniqueInput | Prisma.CampaignSubjectsWhereUniqueInput[];
    delete?: Prisma.CampaignSubjectsWhereUniqueInput | Prisma.CampaignSubjectsWhereUniqueInput[];
    connect?: Prisma.CampaignSubjectsWhereUniqueInput | Prisma.CampaignSubjectsWhereUniqueInput[];
    update?: Prisma.CampaignSubjectsUpdateWithWhereUniqueWithoutSubject_id_relationInput | Prisma.CampaignSubjectsUpdateWithWhereUniqueWithoutSubject_id_relationInput[];
    updateMany?: Prisma.CampaignSubjectsUpdateManyWithWhereWithoutSubject_id_relationInput | Prisma.CampaignSubjectsUpdateManyWithWhereWithoutSubject_id_relationInput[];
    deleteMany?: Prisma.CampaignSubjectsScalarWhereInput | Prisma.CampaignSubjectsScalarWhereInput[];
};
export type CampaignSubjectsUncheckedUpdateManyWithoutSubject_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.CampaignSubjectsCreateWithoutSubject_id_relationInput, Prisma.CampaignSubjectsUncheckedCreateWithoutSubject_id_relationInput> | Prisma.CampaignSubjectsCreateWithoutSubject_id_relationInput[] | Prisma.CampaignSubjectsUncheckedCreateWithoutSubject_id_relationInput[];
    connectOrCreate?: Prisma.CampaignSubjectsCreateOrConnectWithoutSubject_id_relationInput | Prisma.CampaignSubjectsCreateOrConnectWithoutSubject_id_relationInput[];
    upsert?: Prisma.CampaignSubjectsUpsertWithWhereUniqueWithoutSubject_id_relationInput | Prisma.CampaignSubjectsUpsertWithWhereUniqueWithoutSubject_id_relationInput[];
    createMany?: Prisma.CampaignSubjectsCreateManySubject_id_relationInputEnvelope;
    set?: Prisma.CampaignSubjectsWhereUniqueInput | Prisma.CampaignSubjectsWhereUniqueInput[];
    disconnect?: Prisma.CampaignSubjectsWhereUniqueInput | Prisma.CampaignSubjectsWhereUniqueInput[];
    delete?: Prisma.CampaignSubjectsWhereUniqueInput | Prisma.CampaignSubjectsWhereUniqueInput[];
    connect?: Prisma.CampaignSubjectsWhereUniqueInput | Prisma.CampaignSubjectsWhereUniqueInput[];
    update?: Prisma.CampaignSubjectsUpdateWithWhereUniqueWithoutSubject_id_relationInput | Prisma.CampaignSubjectsUpdateWithWhereUniqueWithoutSubject_id_relationInput[];
    updateMany?: Prisma.CampaignSubjectsUpdateManyWithWhereWithoutSubject_id_relationInput | Prisma.CampaignSubjectsUpdateManyWithWhereWithoutSubject_id_relationInput[];
    deleteMany?: Prisma.CampaignSubjectsScalarWhereInput | Prisma.CampaignSubjectsScalarWhereInput[];
};
export type CampaignSubjectsCreateNestedManyWithoutCampaign_id_relationInput = {
    create?: Prisma.XOR<Prisma.CampaignSubjectsCreateWithoutCampaign_id_relationInput, Prisma.CampaignSubjectsUncheckedCreateWithoutCampaign_id_relationInput> | Prisma.CampaignSubjectsCreateWithoutCampaign_id_relationInput[] | Prisma.CampaignSubjectsUncheckedCreateWithoutCampaign_id_relationInput[];
    connectOrCreate?: Prisma.CampaignSubjectsCreateOrConnectWithoutCampaign_id_relationInput | Prisma.CampaignSubjectsCreateOrConnectWithoutCampaign_id_relationInput[];
    createMany?: Prisma.CampaignSubjectsCreateManyCampaign_id_relationInputEnvelope;
    connect?: Prisma.CampaignSubjectsWhereUniqueInput | Prisma.CampaignSubjectsWhereUniqueInput[];
};
export type CampaignSubjectsUncheckedCreateNestedManyWithoutCampaign_id_relationInput = {
    create?: Prisma.XOR<Prisma.CampaignSubjectsCreateWithoutCampaign_id_relationInput, Prisma.CampaignSubjectsUncheckedCreateWithoutCampaign_id_relationInput> | Prisma.CampaignSubjectsCreateWithoutCampaign_id_relationInput[] | Prisma.CampaignSubjectsUncheckedCreateWithoutCampaign_id_relationInput[];
    connectOrCreate?: Prisma.CampaignSubjectsCreateOrConnectWithoutCampaign_id_relationInput | Prisma.CampaignSubjectsCreateOrConnectWithoutCampaign_id_relationInput[];
    createMany?: Prisma.CampaignSubjectsCreateManyCampaign_id_relationInputEnvelope;
    connect?: Prisma.CampaignSubjectsWhereUniqueInput | Prisma.CampaignSubjectsWhereUniqueInput[];
};
export type CampaignSubjectsUpdateManyWithoutCampaign_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.CampaignSubjectsCreateWithoutCampaign_id_relationInput, Prisma.CampaignSubjectsUncheckedCreateWithoutCampaign_id_relationInput> | Prisma.CampaignSubjectsCreateWithoutCampaign_id_relationInput[] | Prisma.CampaignSubjectsUncheckedCreateWithoutCampaign_id_relationInput[];
    connectOrCreate?: Prisma.CampaignSubjectsCreateOrConnectWithoutCampaign_id_relationInput | Prisma.CampaignSubjectsCreateOrConnectWithoutCampaign_id_relationInput[];
    upsert?: Prisma.CampaignSubjectsUpsertWithWhereUniqueWithoutCampaign_id_relationInput | Prisma.CampaignSubjectsUpsertWithWhereUniqueWithoutCampaign_id_relationInput[];
    createMany?: Prisma.CampaignSubjectsCreateManyCampaign_id_relationInputEnvelope;
    set?: Prisma.CampaignSubjectsWhereUniqueInput | Prisma.CampaignSubjectsWhereUniqueInput[];
    disconnect?: Prisma.CampaignSubjectsWhereUniqueInput | Prisma.CampaignSubjectsWhereUniqueInput[];
    delete?: Prisma.CampaignSubjectsWhereUniqueInput | Prisma.CampaignSubjectsWhereUniqueInput[];
    connect?: Prisma.CampaignSubjectsWhereUniqueInput | Prisma.CampaignSubjectsWhereUniqueInput[];
    update?: Prisma.CampaignSubjectsUpdateWithWhereUniqueWithoutCampaign_id_relationInput | Prisma.CampaignSubjectsUpdateWithWhereUniqueWithoutCampaign_id_relationInput[];
    updateMany?: Prisma.CampaignSubjectsUpdateManyWithWhereWithoutCampaign_id_relationInput | Prisma.CampaignSubjectsUpdateManyWithWhereWithoutCampaign_id_relationInput[];
    deleteMany?: Prisma.CampaignSubjectsScalarWhereInput | Prisma.CampaignSubjectsScalarWhereInput[];
};
export type CampaignSubjectsUncheckedUpdateManyWithoutCampaign_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.CampaignSubjectsCreateWithoutCampaign_id_relationInput, Prisma.CampaignSubjectsUncheckedCreateWithoutCampaign_id_relationInput> | Prisma.CampaignSubjectsCreateWithoutCampaign_id_relationInput[] | Prisma.CampaignSubjectsUncheckedCreateWithoutCampaign_id_relationInput[];
    connectOrCreate?: Prisma.CampaignSubjectsCreateOrConnectWithoutCampaign_id_relationInput | Prisma.CampaignSubjectsCreateOrConnectWithoutCampaign_id_relationInput[];
    upsert?: Prisma.CampaignSubjectsUpsertWithWhereUniqueWithoutCampaign_id_relationInput | Prisma.CampaignSubjectsUpsertWithWhereUniqueWithoutCampaign_id_relationInput[];
    createMany?: Prisma.CampaignSubjectsCreateManyCampaign_id_relationInputEnvelope;
    set?: Prisma.CampaignSubjectsWhereUniqueInput | Prisma.CampaignSubjectsWhereUniqueInput[];
    disconnect?: Prisma.CampaignSubjectsWhereUniqueInput | Prisma.CampaignSubjectsWhereUniqueInput[];
    delete?: Prisma.CampaignSubjectsWhereUniqueInput | Prisma.CampaignSubjectsWhereUniqueInput[];
    connect?: Prisma.CampaignSubjectsWhereUniqueInput | Prisma.CampaignSubjectsWhereUniqueInput[];
    update?: Prisma.CampaignSubjectsUpdateWithWhereUniqueWithoutCampaign_id_relationInput | Prisma.CampaignSubjectsUpdateWithWhereUniqueWithoutCampaign_id_relationInput[];
    updateMany?: Prisma.CampaignSubjectsUpdateManyWithWhereWithoutCampaign_id_relationInput | Prisma.CampaignSubjectsUpdateManyWithWhereWithoutCampaign_id_relationInput[];
    deleteMany?: Prisma.CampaignSubjectsScalarWhereInput | Prisma.CampaignSubjectsScalarWhereInput[];
};
export type CampaignSubjectsCreateNestedOneWithoutSession_subjects_campaign_subject_id_relInput = {
    create?: Prisma.XOR<Prisma.CampaignSubjectsCreateWithoutSession_subjects_campaign_subject_id_relInput, Prisma.CampaignSubjectsUncheckedCreateWithoutSession_subjects_campaign_subject_id_relInput>;
    connectOrCreate?: Prisma.CampaignSubjectsCreateOrConnectWithoutSession_subjects_campaign_subject_id_relInput;
    connect?: Prisma.CampaignSubjectsWhereUniqueInput;
};
export type CampaignSubjectsUpdateOneRequiredWithoutSession_subjects_campaign_subject_id_relNestedInput = {
    create?: Prisma.XOR<Prisma.CampaignSubjectsCreateWithoutSession_subjects_campaign_subject_id_relInput, Prisma.CampaignSubjectsUncheckedCreateWithoutSession_subjects_campaign_subject_id_relInput>;
    connectOrCreate?: Prisma.CampaignSubjectsCreateOrConnectWithoutSession_subjects_campaign_subject_id_relInput;
    upsert?: Prisma.CampaignSubjectsUpsertWithoutSession_subjects_campaign_subject_id_relInput;
    connect?: Prisma.CampaignSubjectsWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.CampaignSubjectsUpdateToOneWithWhereWithoutSession_subjects_campaign_subject_id_relInput, Prisma.CampaignSubjectsUpdateWithoutSession_subjects_campaign_subject_id_relInput>, Prisma.CampaignSubjectsUncheckedUpdateWithoutSession_subjects_campaign_subject_id_relInput>;
};
export type CampaignSubjectsCreateNestedOneWithoutExam_papers_campaign_subject_id_relInput = {
    create?: Prisma.XOR<Prisma.CampaignSubjectsCreateWithoutExam_papers_campaign_subject_id_relInput, Prisma.CampaignSubjectsUncheckedCreateWithoutExam_papers_campaign_subject_id_relInput>;
    connectOrCreate?: Prisma.CampaignSubjectsCreateOrConnectWithoutExam_papers_campaign_subject_id_relInput;
    connect?: Prisma.CampaignSubjectsWhereUniqueInput;
};
export type CampaignSubjectsUpdateOneRequiredWithoutExam_papers_campaign_subject_id_relNestedInput = {
    create?: Prisma.XOR<Prisma.CampaignSubjectsCreateWithoutExam_papers_campaign_subject_id_relInput, Prisma.CampaignSubjectsUncheckedCreateWithoutExam_papers_campaign_subject_id_relInput>;
    connectOrCreate?: Prisma.CampaignSubjectsCreateOrConnectWithoutExam_papers_campaign_subject_id_relInput;
    upsert?: Prisma.CampaignSubjectsUpsertWithoutExam_papers_campaign_subject_id_relInput;
    connect?: Prisma.CampaignSubjectsWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.CampaignSubjectsUpdateToOneWithWhereWithoutExam_papers_campaign_subject_id_relInput, Prisma.CampaignSubjectsUpdateWithoutExam_papers_campaign_subject_id_relInput>, Prisma.CampaignSubjectsUncheckedUpdateWithoutExam_papers_campaign_subject_id_relInput>;
};
export type CampaignSubjectsCreateWithoutSubject_id_relationInput = {
    id?: string;
    pass_score?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    has_essay?: boolean;
    status: string;
    campaign_id_relation: Prisma.ExamCampaignsCreateNestedOneWithoutCampaign_subjects_campaign_id_relInput;
    session_subjects_campaign_subject_id_rel?: Prisma.SessionSubjectsCreateNestedManyWithoutCampaign_subject_id_relationInput;
    exam_papers_campaign_subject_id_rel?: Prisma.ExamPapersCreateNestedOneWithoutCampaign_subject_id_relationInput;
};
export type CampaignSubjectsUncheckedCreateWithoutSubject_id_relationInput = {
    id?: string;
    campaign_id: string;
    pass_score?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    has_essay?: boolean;
    status: string;
    session_subjects_campaign_subject_id_rel?: Prisma.SessionSubjectsUncheckedCreateNestedManyWithoutCampaign_subject_id_relationInput;
    exam_papers_campaign_subject_id_rel?: Prisma.ExamPapersUncheckedCreateNestedOneWithoutCampaign_subject_id_relationInput;
};
export type CampaignSubjectsCreateOrConnectWithoutSubject_id_relationInput = {
    where: Prisma.CampaignSubjectsWhereUniqueInput;
    create: Prisma.XOR<Prisma.CampaignSubjectsCreateWithoutSubject_id_relationInput, Prisma.CampaignSubjectsUncheckedCreateWithoutSubject_id_relationInput>;
};
export type CampaignSubjectsCreateManySubject_id_relationInputEnvelope = {
    data: Prisma.CampaignSubjectsCreateManySubject_id_relationInput | Prisma.CampaignSubjectsCreateManySubject_id_relationInput[];
    skipDuplicates?: boolean;
};
export type CampaignSubjectsUpsertWithWhereUniqueWithoutSubject_id_relationInput = {
    where: Prisma.CampaignSubjectsWhereUniqueInput;
    update: Prisma.XOR<Prisma.CampaignSubjectsUpdateWithoutSubject_id_relationInput, Prisma.CampaignSubjectsUncheckedUpdateWithoutSubject_id_relationInput>;
    create: Prisma.XOR<Prisma.CampaignSubjectsCreateWithoutSubject_id_relationInput, Prisma.CampaignSubjectsUncheckedCreateWithoutSubject_id_relationInput>;
};
export type CampaignSubjectsUpdateWithWhereUniqueWithoutSubject_id_relationInput = {
    where: Prisma.CampaignSubjectsWhereUniqueInput;
    data: Prisma.XOR<Prisma.CampaignSubjectsUpdateWithoutSubject_id_relationInput, Prisma.CampaignSubjectsUncheckedUpdateWithoutSubject_id_relationInput>;
};
export type CampaignSubjectsUpdateManyWithWhereWithoutSubject_id_relationInput = {
    where: Prisma.CampaignSubjectsScalarWhereInput;
    data: Prisma.XOR<Prisma.CampaignSubjectsUpdateManyMutationInput, Prisma.CampaignSubjectsUncheckedUpdateManyWithoutSubject_id_relationInput>;
};
export type CampaignSubjectsScalarWhereInput = {
    AND?: Prisma.CampaignSubjectsScalarWhereInput | Prisma.CampaignSubjectsScalarWhereInput[];
    OR?: Prisma.CampaignSubjectsScalarWhereInput[];
    NOT?: Prisma.CampaignSubjectsScalarWhereInput | Prisma.CampaignSubjectsScalarWhereInput[];
    id?: Prisma.UuidFilter<"CampaignSubjects"> | string;
    campaign_id?: Prisma.UuidFilter<"CampaignSubjects"> | string;
    subject_id?: Prisma.UuidFilter<"CampaignSubjects"> | string;
    pass_score?: Prisma.DecimalNullableFilter<"CampaignSubjects"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    has_essay?: Prisma.BoolFilter<"CampaignSubjects"> | boolean;
    status?: Prisma.StringFilter<"CampaignSubjects"> | string;
};
export type CampaignSubjectsCreateWithoutCampaign_id_relationInput = {
    id?: string;
    pass_score?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    has_essay?: boolean;
    status: string;
    subject_id_relation: Prisma.SubjectsCreateNestedOneWithoutCampaign_subjects_subject_id_relInput;
    session_subjects_campaign_subject_id_rel?: Prisma.SessionSubjectsCreateNestedManyWithoutCampaign_subject_id_relationInput;
    exam_papers_campaign_subject_id_rel?: Prisma.ExamPapersCreateNestedOneWithoutCampaign_subject_id_relationInput;
};
export type CampaignSubjectsUncheckedCreateWithoutCampaign_id_relationInput = {
    id?: string;
    subject_id: string;
    pass_score?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    has_essay?: boolean;
    status: string;
    session_subjects_campaign_subject_id_rel?: Prisma.SessionSubjectsUncheckedCreateNestedManyWithoutCampaign_subject_id_relationInput;
    exam_papers_campaign_subject_id_rel?: Prisma.ExamPapersUncheckedCreateNestedOneWithoutCampaign_subject_id_relationInput;
};
export type CampaignSubjectsCreateOrConnectWithoutCampaign_id_relationInput = {
    where: Prisma.CampaignSubjectsWhereUniqueInput;
    create: Prisma.XOR<Prisma.CampaignSubjectsCreateWithoutCampaign_id_relationInput, Prisma.CampaignSubjectsUncheckedCreateWithoutCampaign_id_relationInput>;
};
export type CampaignSubjectsCreateManyCampaign_id_relationInputEnvelope = {
    data: Prisma.CampaignSubjectsCreateManyCampaign_id_relationInput | Prisma.CampaignSubjectsCreateManyCampaign_id_relationInput[];
    skipDuplicates?: boolean;
};
export type CampaignSubjectsUpsertWithWhereUniqueWithoutCampaign_id_relationInput = {
    where: Prisma.CampaignSubjectsWhereUniqueInput;
    update: Prisma.XOR<Prisma.CampaignSubjectsUpdateWithoutCampaign_id_relationInput, Prisma.CampaignSubjectsUncheckedUpdateWithoutCampaign_id_relationInput>;
    create: Prisma.XOR<Prisma.CampaignSubjectsCreateWithoutCampaign_id_relationInput, Prisma.CampaignSubjectsUncheckedCreateWithoutCampaign_id_relationInput>;
};
export type CampaignSubjectsUpdateWithWhereUniqueWithoutCampaign_id_relationInput = {
    where: Prisma.CampaignSubjectsWhereUniqueInput;
    data: Prisma.XOR<Prisma.CampaignSubjectsUpdateWithoutCampaign_id_relationInput, Prisma.CampaignSubjectsUncheckedUpdateWithoutCampaign_id_relationInput>;
};
export type CampaignSubjectsUpdateManyWithWhereWithoutCampaign_id_relationInput = {
    where: Prisma.CampaignSubjectsScalarWhereInput;
    data: Prisma.XOR<Prisma.CampaignSubjectsUpdateManyMutationInput, Prisma.CampaignSubjectsUncheckedUpdateManyWithoutCampaign_id_relationInput>;
};
export type CampaignSubjectsCreateWithoutSession_subjects_campaign_subject_id_relInput = {
    id?: string;
    pass_score?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    has_essay?: boolean;
    status: string;
    campaign_id_relation: Prisma.ExamCampaignsCreateNestedOneWithoutCampaign_subjects_campaign_id_relInput;
    subject_id_relation: Prisma.SubjectsCreateNestedOneWithoutCampaign_subjects_subject_id_relInput;
    exam_papers_campaign_subject_id_rel?: Prisma.ExamPapersCreateNestedOneWithoutCampaign_subject_id_relationInput;
};
export type CampaignSubjectsUncheckedCreateWithoutSession_subjects_campaign_subject_id_relInput = {
    id?: string;
    campaign_id: string;
    subject_id: string;
    pass_score?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    has_essay?: boolean;
    status: string;
    exam_papers_campaign_subject_id_rel?: Prisma.ExamPapersUncheckedCreateNestedOneWithoutCampaign_subject_id_relationInput;
};
export type CampaignSubjectsCreateOrConnectWithoutSession_subjects_campaign_subject_id_relInput = {
    where: Prisma.CampaignSubjectsWhereUniqueInput;
    create: Prisma.XOR<Prisma.CampaignSubjectsCreateWithoutSession_subjects_campaign_subject_id_relInput, Prisma.CampaignSubjectsUncheckedCreateWithoutSession_subjects_campaign_subject_id_relInput>;
};
export type CampaignSubjectsUpsertWithoutSession_subjects_campaign_subject_id_relInput = {
    update: Prisma.XOR<Prisma.CampaignSubjectsUpdateWithoutSession_subjects_campaign_subject_id_relInput, Prisma.CampaignSubjectsUncheckedUpdateWithoutSession_subjects_campaign_subject_id_relInput>;
    create: Prisma.XOR<Prisma.CampaignSubjectsCreateWithoutSession_subjects_campaign_subject_id_relInput, Prisma.CampaignSubjectsUncheckedCreateWithoutSession_subjects_campaign_subject_id_relInput>;
    where?: Prisma.CampaignSubjectsWhereInput;
};
export type CampaignSubjectsUpdateToOneWithWhereWithoutSession_subjects_campaign_subject_id_relInput = {
    where?: Prisma.CampaignSubjectsWhereInput;
    data: Prisma.XOR<Prisma.CampaignSubjectsUpdateWithoutSession_subjects_campaign_subject_id_relInput, Prisma.CampaignSubjectsUncheckedUpdateWithoutSession_subjects_campaign_subject_id_relInput>;
};
export type CampaignSubjectsUpdateWithoutSession_subjects_campaign_subject_id_relInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    pass_score?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    has_essay?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    campaign_id_relation?: Prisma.ExamCampaignsUpdateOneRequiredWithoutCampaign_subjects_campaign_id_relNestedInput;
    subject_id_relation?: Prisma.SubjectsUpdateOneRequiredWithoutCampaign_subjects_subject_id_relNestedInput;
    exam_papers_campaign_subject_id_rel?: Prisma.ExamPapersUpdateOneWithoutCampaign_subject_id_relationNestedInput;
};
export type CampaignSubjectsUncheckedUpdateWithoutSession_subjects_campaign_subject_id_relInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    campaign_id?: Prisma.StringFieldUpdateOperationsInput | string;
    subject_id?: Prisma.StringFieldUpdateOperationsInput | string;
    pass_score?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    has_essay?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    exam_papers_campaign_subject_id_rel?: Prisma.ExamPapersUncheckedUpdateOneWithoutCampaign_subject_id_relationNestedInput;
};
export type CampaignSubjectsCreateWithoutExam_papers_campaign_subject_id_relInput = {
    id?: string;
    pass_score?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    has_essay?: boolean;
    status: string;
    campaign_id_relation: Prisma.ExamCampaignsCreateNestedOneWithoutCampaign_subjects_campaign_id_relInput;
    subject_id_relation: Prisma.SubjectsCreateNestedOneWithoutCampaign_subjects_subject_id_relInput;
    session_subjects_campaign_subject_id_rel?: Prisma.SessionSubjectsCreateNestedManyWithoutCampaign_subject_id_relationInput;
};
export type CampaignSubjectsUncheckedCreateWithoutExam_papers_campaign_subject_id_relInput = {
    id?: string;
    campaign_id: string;
    subject_id: string;
    pass_score?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    has_essay?: boolean;
    status: string;
    session_subjects_campaign_subject_id_rel?: Prisma.SessionSubjectsUncheckedCreateNestedManyWithoutCampaign_subject_id_relationInput;
};
export type CampaignSubjectsCreateOrConnectWithoutExam_papers_campaign_subject_id_relInput = {
    where: Prisma.CampaignSubjectsWhereUniqueInput;
    create: Prisma.XOR<Prisma.CampaignSubjectsCreateWithoutExam_papers_campaign_subject_id_relInput, Prisma.CampaignSubjectsUncheckedCreateWithoutExam_papers_campaign_subject_id_relInput>;
};
export type CampaignSubjectsUpsertWithoutExam_papers_campaign_subject_id_relInput = {
    update: Prisma.XOR<Prisma.CampaignSubjectsUpdateWithoutExam_papers_campaign_subject_id_relInput, Prisma.CampaignSubjectsUncheckedUpdateWithoutExam_papers_campaign_subject_id_relInput>;
    create: Prisma.XOR<Prisma.CampaignSubjectsCreateWithoutExam_papers_campaign_subject_id_relInput, Prisma.CampaignSubjectsUncheckedCreateWithoutExam_papers_campaign_subject_id_relInput>;
    where?: Prisma.CampaignSubjectsWhereInput;
};
export type CampaignSubjectsUpdateToOneWithWhereWithoutExam_papers_campaign_subject_id_relInput = {
    where?: Prisma.CampaignSubjectsWhereInput;
    data: Prisma.XOR<Prisma.CampaignSubjectsUpdateWithoutExam_papers_campaign_subject_id_relInput, Prisma.CampaignSubjectsUncheckedUpdateWithoutExam_papers_campaign_subject_id_relInput>;
};
export type CampaignSubjectsUpdateWithoutExam_papers_campaign_subject_id_relInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    pass_score?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    has_essay?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    campaign_id_relation?: Prisma.ExamCampaignsUpdateOneRequiredWithoutCampaign_subjects_campaign_id_relNestedInput;
    subject_id_relation?: Prisma.SubjectsUpdateOneRequiredWithoutCampaign_subjects_subject_id_relNestedInput;
    session_subjects_campaign_subject_id_rel?: Prisma.SessionSubjectsUpdateManyWithoutCampaign_subject_id_relationNestedInput;
};
export type CampaignSubjectsUncheckedUpdateWithoutExam_papers_campaign_subject_id_relInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    campaign_id?: Prisma.StringFieldUpdateOperationsInput | string;
    subject_id?: Prisma.StringFieldUpdateOperationsInput | string;
    pass_score?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    has_essay?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    session_subjects_campaign_subject_id_rel?: Prisma.SessionSubjectsUncheckedUpdateManyWithoutCampaign_subject_id_relationNestedInput;
};
export type CampaignSubjectsCreateManySubject_id_relationInput = {
    id?: string;
    campaign_id: string;
    pass_score?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    has_essay?: boolean;
    status: string;
};
export type CampaignSubjectsUpdateWithoutSubject_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    pass_score?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    has_essay?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    campaign_id_relation?: Prisma.ExamCampaignsUpdateOneRequiredWithoutCampaign_subjects_campaign_id_relNestedInput;
    session_subjects_campaign_subject_id_rel?: Prisma.SessionSubjectsUpdateManyWithoutCampaign_subject_id_relationNestedInput;
    exam_papers_campaign_subject_id_rel?: Prisma.ExamPapersUpdateOneWithoutCampaign_subject_id_relationNestedInput;
};
export type CampaignSubjectsUncheckedUpdateWithoutSubject_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    campaign_id?: Prisma.StringFieldUpdateOperationsInput | string;
    pass_score?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    has_essay?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    session_subjects_campaign_subject_id_rel?: Prisma.SessionSubjectsUncheckedUpdateManyWithoutCampaign_subject_id_relationNestedInput;
    exam_papers_campaign_subject_id_rel?: Prisma.ExamPapersUncheckedUpdateOneWithoutCampaign_subject_id_relationNestedInput;
};
export type CampaignSubjectsUncheckedUpdateManyWithoutSubject_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    campaign_id?: Prisma.StringFieldUpdateOperationsInput | string;
    pass_score?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    has_essay?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type CampaignSubjectsCreateManyCampaign_id_relationInput = {
    id?: string;
    subject_id: string;
    pass_score?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    has_essay?: boolean;
    status: string;
};
export type CampaignSubjectsUpdateWithoutCampaign_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    pass_score?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    has_essay?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    subject_id_relation?: Prisma.SubjectsUpdateOneRequiredWithoutCampaign_subjects_subject_id_relNestedInput;
    session_subjects_campaign_subject_id_rel?: Prisma.SessionSubjectsUpdateManyWithoutCampaign_subject_id_relationNestedInput;
    exam_papers_campaign_subject_id_rel?: Prisma.ExamPapersUpdateOneWithoutCampaign_subject_id_relationNestedInput;
};
export type CampaignSubjectsUncheckedUpdateWithoutCampaign_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    subject_id?: Prisma.StringFieldUpdateOperationsInput | string;
    pass_score?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    has_essay?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    session_subjects_campaign_subject_id_rel?: Prisma.SessionSubjectsUncheckedUpdateManyWithoutCampaign_subject_id_relationNestedInput;
    exam_papers_campaign_subject_id_rel?: Prisma.ExamPapersUncheckedUpdateOneWithoutCampaign_subject_id_relationNestedInput;
};
export type CampaignSubjectsUncheckedUpdateManyWithoutCampaign_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    subject_id?: Prisma.StringFieldUpdateOperationsInput | string;
    pass_score?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    has_essay?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type CampaignSubjectsCountOutputType = {
    session_subjects_campaign_subject_id_rel: number;
};
export type CampaignSubjectsCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    session_subjects_campaign_subject_id_rel?: boolean | CampaignSubjectsCountOutputTypeCountSession_subjects_campaign_subject_id_relArgs;
};
export type CampaignSubjectsCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CampaignSubjectsCountOutputTypeSelect<ExtArgs> | null;
};
export type CampaignSubjectsCountOutputTypeCountSession_subjects_campaign_subject_id_relArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SessionSubjectsWhereInput;
};
export type CampaignSubjectsSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    campaign_id?: boolean;
    subject_id?: boolean;
    pass_score?: boolean;
    has_essay?: boolean;
    status?: boolean;
    campaign_id_relation?: boolean | Prisma.ExamCampaignsDefaultArgs<ExtArgs>;
    subject_id_relation?: boolean | Prisma.SubjectsDefaultArgs<ExtArgs>;
    session_subjects_campaign_subject_id_rel?: boolean | Prisma.CampaignSubjects$session_subjects_campaign_subject_id_relArgs<ExtArgs>;
    exam_papers_campaign_subject_id_rel?: boolean | Prisma.CampaignSubjects$exam_papers_campaign_subject_id_relArgs<ExtArgs>;
    _count?: boolean | Prisma.CampaignSubjectsCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["campaignSubjects"]>;
export type CampaignSubjectsSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    campaign_id?: boolean;
    subject_id?: boolean;
    pass_score?: boolean;
    has_essay?: boolean;
    status?: boolean;
    campaign_id_relation?: boolean | Prisma.ExamCampaignsDefaultArgs<ExtArgs>;
    subject_id_relation?: boolean | Prisma.SubjectsDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["campaignSubjects"]>;
export type CampaignSubjectsSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    campaign_id?: boolean;
    subject_id?: boolean;
    pass_score?: boolean;
    has_essay?: boolean;
    status?: boolean;
    campaign_id_relation?: boolean | Prisma.ExamCampaignsDefaultArgs<ExtArgs>;
    subject_id_relation?: boolean | Prisma.SubjectsDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["campaignSubjects"]>;
export type CampaignSubjectsSelectScalar = {
    id?: boolean;
    campaign_id?: boolean;
    subject_id?: boolean;
    pass_score?: boolean;
    has_essay?: boolean;
    status?: boolean;
};
export type CampaignSubjectsOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "campaign_id" | "subject_id" | "pass_score" | "has_essay" | "status", ExtArgs["result"]["campaignSubjects"]>;
export type CampaignSubjectsInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    campaign_id_relation?: boolean | Prisma.ExamCampaignsDefaultArgs<ExtArgs>;
    subject_id_relation?: boolean | Prisma.SubjectsDefaultArgs<ExtArgs>;
    session_subjects_campaign_subject_id_rel?: boolean | Prisma.CampaignSubjects$session_subjects_campaign_subject_id_relArgs<ExtArgs>;
    exam_papers_campaign_subject_id_rel?: boolean | Prisma.CampaignSubjects$exam_papers_campaign_subject_id_relArgs<ExtArgs>;
    _count?: boolean | Prisma.CampaignSubjectsCountOutputTypeDefaultArgs<ExtArgs>;
};
export type CampaignSubjectsIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    campaign_id_relation?: boolean | Prisma.ExamCampaignsDefaultArgs<ExtArgs>;
    subject_id_relation?: boolean | Prisma.SubjectsDefaultArgs<ExtArgs>;
};
export type CampaignSubjectsIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    campaign_id_relation?: boolean | Prisma.ExamCampaignsDefaultArgs<ExtArgs>;
    subject_id_relation?: boolean | Prisma.SubjectsDefaultArgs<ExtArgs>;
};
export type $CampaignSubjectsPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "CampaignSubjects";
    objects: {
        campaign_id_relation: Prisma.$ExamCampaignsPayload<ExtArgs>;
        subject_id_relation: Prisma.$SubjectsPayload<ExtArgs>;
        session_subjects_campaign_subject_id_rel: Prisma.$SessionSubjectsPayload<ExtArgs>[];
        exam_papers_campaign_subject_id_rel: Prisma.$ExamPapersPayload<ExtArgs> | null;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        campaign_id: string;
        subject_id: string;
        pass_score: runtime.Decimal | null;
        has_essay: boolean;
        status: string;
    }, ExtArgs["result"]["campaignSubjects"]>;
    composites: {};
};
export type CampaignSubjectsGetPayload<S extends boolean | null | undefined | CampaignSubjectsDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$CampaignSubjectsPayload, S>;
export type CampaignSubjectsCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<CampaignSubjectsFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: CampaignSubjectsCountAggregateInputType | true;
};
export interface CampaignSubjectsDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['CampaignSubjects'];
        meta: {
            name: 'CampaignSubjects';
        };
    };
    findUnique<T extends CampaignSubjectsFindUniqueArgs>(args: Prisma.SelectSubset<T, CampaignSubjectsFindUniqueArgs<ExtArgs>>): Prisma.Prisma__CampaignSubjectsClient<runtime.Types.Result.GetResult<Prisma.$CampaignSubjectsPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends CampaignSubjectsFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, CampaignSubjectsFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__CampaignSubjectsClient<runtime.Types.Result.GetResult<Prisma.$CampaignSubjectsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends CampaignSubjectsFindFirstArgs>(args?: Prisma.SelectSubset<T, CampaignSubjectsFindFirstArgs<ExtArgs>>): Prisma.Prisma__CampaignSubjectsClient<runtime.Types.Result.GetResult<Prisma.$CampaignSubjectsPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends CampaignSubjectsFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, CampaignSubjectsFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__CampaignSubjectsClient<runtime.Types.Result.GetResult<Prisma.$CampaignSubjectsPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends CampaignSubjectsFindManyArgs>(args?: Prisma.SelectSubset<T, CampaignSubjectsFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$CampaignSubjectsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends CampaignSubjectsCreateArgs>(args: Prisma.SelectSubset<T, CampaignSubjectsCreateArgs<ExtArgs>>): Prisma.Prisma__CampaignSubjectsClient<runtime.Types.Result.GetResult<Prisma.$CampaignSubjectsPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends CampaignSubjectsCreateManyArgs>(args?: Prisma.SelectSubset<T, CampaignSubjectsCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends CampaignSubjectsCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, CampaignSubjectsCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$CampaignSubjectsPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends CampaignSubjectsDeleteArgs>(args: Prisma.SelectSubset<T, CampaignSubjectsDeleteArgs<ExtArgs>>): Prisma.Prisma__CampaignSubjectsClient<runtime.Types.Result.GetResult<Prisma.$CampaignSubjectsPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends CampaignSubjectsUpdateArgs>(args: Prisma.SelectSubset<T, CampaignSubjectsUpdateArgs<ExtArgs>>): Prisma.Prisma__CampaignSubjectsClient<runtime.Types.Result.GetResult<Prisma.$CampaignSubjectsPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends CampaignSubjectsDeleteManyArgs>(args?: Prisma.SelectSubset<T, CampaignSubjectsDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends CampaignSubjectsUpdateManyArgs>(args: Prisma.SelectSubset<T, CampaignSubjectsUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends CampaignSubjectsUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, CampaignSubjectsUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$CampaignSubjectsPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends CampaignSubjectsUpsertArgs>(args: Prisma.SelectSubset<T, CampaignSubjectsUpsertArgs<ExtArgs>>): Prisma.Prisma__CampaignSubjectsClient<runtime.Types.Result.GetResult<Prisma.$CampaignSubjectsPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends CampaignSubjectsCountArgs>(args?: Prisma.Subset<T, CampaignSubjectsCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], CampaignSubjectsCountAggregateOutputType> : number>;
    aggregate<T extends CampaignSubjectsAggregateArgs>(args: Prisma.Subset<T, CampaignSubjectsAggregateArgs>): Prisma.PrismaPromise<GetCampaignSubjectsAggregateType<T>>;
    groupBy<T extends CampaignSubjectsGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: CampaignSubjectsGroupByArgs['orderBy'];
    } : {
        orderBy?: CampaignSubjectsGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, CampaignSubjectsGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCampaignSubjectsGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: CampaignSubjectsFieldRefs;
}
export interface Prisma__CampaignSubjectsClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    campaign_id_relation<T extends Prisma.ExamCampaignsDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.ExamCampaignsDefaultArgs<ExtArgs>>): Prisma.Prisma__ExamCampaignsClient<runtime.Types.Result.GetResult<Prisma.$ExamCampaignsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    subject_id_relation<T extends Prisma.SubjectsDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.SubjectsDefaultArgs<ExtArgs>>): Prisma.Prisma__SubjectsClient<runtime.Types.Result.GetResult<Prisma.$SubjectsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    session_subjects_campaign_subject_id_rel<T extends Prisma.CampaignSubjects$session_subjects_campaign_subject_id_relArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.CampaignSubjects$session_subjects_campaign_subject_id_relArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SessionSubjectsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    exam_papers_campaign_subject_id_rel<T extends Prisma.CampaignSubjects$exam_papers_campaign_subject_id_relArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.CampaignSubjects$exam_papers_campaign_subject_id_relArgs<ExtArgs>>): Prisma.Prisma__ExamPapersClient<runtime.Types.Result.GetResult<Prisma.$ExamPapersPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface CampaignSubjectsFieldRefs {
    readonly id: Prisma.FieldRef<"CampaignSubjects", 'String'>;
    readonly campaign_id: Prisma.FieldRef<"CampaignSubjects", 'String'>;
    readonly subject_id: Prisma.FieldRef<"CampaignSubjects", 'String'>;
    readonly pass_score: Prisma.FieldRef<"CampaignSubjects", 'Decimal'>;
    readonly has_essay: Prisma.FieldRef<"CampaignSubjects", 'Boolean'>;
    readonly status: Prisma.FieldRef<"CampaignSubjects", 'String'>;
}
export type CampaignSubjectsFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CampaignSubjectsSelect<ExtArgs> | null;
    omit?: Prisma.CampaignSubjectsOmit<ExtArgs> | null;
    include?: Prisma.CampaignSubjectsInclude<ExtArgs> | null;
    where: Prisma.CampaignSubjectsWhereUniqueInput;
};
export type CampaignSubjectsFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CampaignSubjectsSelect<ExtArgs> | null;
    omit?: Prisma.CampaignSubjectsOmit<ExtArgs> | null;
    include?: Prisma.CampaignSubjectsInclude<ExtArgs> | null;
    where: Prisma.CampaignSubjectsWhereUniqueInput;
};
export type CampaignSubjectsFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type CampaignSubjectsFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type CampaignSubjectsFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type CampaignSubjectsCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CampaignSubjectsSelect<ExtArgs> | null;
    omit?: Prisma.CampaignSubjectsOmit<ExtArgs> | null;
    include?: Prisma.CampaignSubjectsInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.CampaignSubjectsCreateInput, Prisma.CampaignSubjectsUncheckedCreateInput>;
};
export type CampaignSubjectsCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.CampaignSubjectsCreateManyInput | Prisma.CampaignSubjectsCreateManyInput[];
    skipDuplicates?: boolean;
};
export type CampaignSubjectsCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CampaignSubjectsSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.CampaignSubjectsOmit<ExtArgs> | null;
    data: Prisma.CampaignSubjectsCreateManyInput | Prisma.CampaignSubjectsCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.CampaignSubjectsIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type CampaignSubjectsUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CampaignSubjectsSelect<ExtArgs> | null;
    omit?: Prisma.CampaignSubjectsOmit<ExtArgs> | null;
    include?: Prisma.CampaignSubjectsInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.CampaignSubjectsUpdateInput, Prisma.CampaignSubjectsUncheckedUpdateInput>;
    where: Prisma.CampaignSubjectsWhereUniqueInput;
};
export type CampaignSubjectsUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.CampaignSubjectsUpdateManyMutationInput, Prisma.CampaignSubjectsUncheckedUpdateManyInput>;
    where?: Prisma.CampaignSubjectsWhereInput;
    limit?: number;
};
export type CampaignSubjectsUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CampaignSubjectsSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.CampaignSubjectsOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.CampaignSubjectsUpdateManyMutationInput, Prisma.CampaignSubjectsUncheckedUpdateManyInput>;
    where?: Prisma.CampaignSubjectsWhereInput;
    limit?: number;
    include?: Prisma.CampaignSubjectsIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type CampaignSubjectsUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CampaignSubjectsSelect<ExtArgs> | null;
    omit?: Prisma.CampaignSubjectsOmit<ExtArgs> | null;
    include?: Prisma.CampaignSubjectsInclude<ExtArgs> | null;
    where: Prisma.CampaignSubjectsWhereUniqueInput;
    create: Prisma.XOR<Prisma.CampaignSubjectsCreateInput, Prisma.CampaignSubjectsUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.CampaignSubjectsUpdateInput, Prisma.CampaignSubjectsUncheckedUpdateInput>;
};
export type CampaignSubjectsDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CampaignSubjectsSelect<ExtArgs> | null;
    omit?: Prisma.CampaignSubjectsOmit<ExtArgs> | null;
    include?: Prisma.CampaignSubjectsInclude<ExtArgs> | null;
    where: Prisma.CampaignSubjectsWhereUniqueInput;
};
export type CampaignSubjectsDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.CampaignSubjectsWhereInput;
    limit?: number;
};
export type CampaignSubjects$session_subjects_campaign_subject_id_relArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SessionSubjectsSelect<ExtArgs> | null;
    omit?: Prisma.SessionSubjectsOmit<ExtArgs> | null;
    include?: Prisma.SessionSubjectsInclude<ExtArgs> | null;
    where?: Prisma.SessionSubjectsWhereInput;
    orderBy?: Prisma.SessionSubjectsOrderByWithRelationInput | Prisma.SessionSubjectsOrderByWithRelationInput[];
    cursor?: Prisma.SessionSubjectsWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.SessionSubjectsScalarFieldEnum | Prisma.SessionSubjectsScalarFieldEnum[];
};
export type CampaignSubjects$exam_papers_campaign_subject_id_relArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ExamPapersSelect<ExtArgs> | null;
    omit?: Prisma.ExamPapersOmit<ExtArgs> | null;
    include?: Prisma.ExamPapersInclude<ExtArgs> | null;
    where?: Prisma.ExamPapersWhereInput;
};
export type CampaignSubjectsDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CampaignSubjectsSelect<ExtArgs> | null;
    omit?: Prisma.CampaignSubjectsOmit<ExtArgs> | null;
    include?: Prisma.CampaignSubjectsInclude<ExtArgs> | null;
};
