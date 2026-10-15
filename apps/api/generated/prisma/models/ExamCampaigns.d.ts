import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums.js";
import type * as Prisma from "../internal/prismaNamespace.js";
export type ExamCampaignsModel = runtime.Types.Result.DefaultSelection<Prisma.$ExamCampaignsPayload>;
export type AggregateExamCampaigns = {
    _count: ExamCampaignsCountAggregateOutputType | null;
    _min: ExamCampaignsMinAggregateOutputType | null;
    _max: ExamCampaignsMaxAggregateOutputType | null;
};
export type ExamCampaignsMinAggregateOutputType = {
    id: string | null;
    code: string | null;
    name: string | null;
    status: $Enums.CampaignStatus | null;
    created_by: string | null;
    created_at: Date | null;
    closed_at: Date | null;
};
export type ExamCampaignsMaxAggregateOutputType = {
    id: string | null;
    code: string | null;
    name: string | null;
    status: $Enums.CampaignStatus | null;
    created_by: string | null;
    created_at: Date | null;
    closed_at: Date | null;
};
export type ExamCampaignsCountAggregateOutputType = {
    id: number;
    code: number;
    name: number;
    status: number;
    created_by: number;
    created_at: number;
    closed_at: number;
    _all: number;
};
export type ExamCampaignsMinAggregateInputType = {
    id?: true;
    code?: true;
    name?: true;
    status?: true;
    created_by?: true;
    created_at?: true;
    closed_at?: true;
};
export type ExamCampaignsMaxAggregateInputType = {
    id?: true;
    code?: true;
    name?: true;
    status?: true;
    created_by?: true;
    created_at?: true;
    closed_at?: true;
};
export type ExamCampaignsCountAggregateInputType = {
    id?: true;
    code?: true;
    name?: true;
    status?: true;
    created_by?: true;
    created_at?: true;
    closed_at?: true;
    _all?: true;
};
export type ExamCampaignsAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ExamCampaignsWhereInput;
    orderBy?: Prisma.ExamCampaignsOrderByWithRelationInput | Prisma.ExamCampaignsOrderByWithRelationInput[];
    cursor?: Prisma.ExamCampaignsWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | ExamCampaignsCountAggregateInputType;
    _min?: ExamCampaignsMinAggregateInputType;
    _max?: ExamCampaignsMaxAggregateInputType;
};
export type GetExamCampaignsAggregateType<T extends ExamCampaignsAggregateArgs> = {
    [P in keyof T & keyof AggregateExamCampaigns]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateExamCampaigns[P]> : Prisma.GetScalarType<T[P], AggregateExamCampaigns[P]>;
};
export type ExamCampaignsGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ExamCampaignsWhereInput;
    orderBy?: Prisma.ExamCampaignsOrderByWithAggregationInput | Prisma.ExamCampaignsOrderByWithAggregationInput[];
    by: Prisma.ExamCampaignsScalarFieldEnum[] | Prisma.ExamCampaignsScalarFieldEnum;
    having?: Prisma.ExamCampaignsScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: ExamCampaignsCountAggregateInputType | true;
    _min?: ExamCampaignsMinAggregateInputType;
    _max?: ExamCampaignsMaxAggregateInputType;
};
export type ExamCampaignsGroupByOutputType = {
    id: string;
    code: string;
    name: string;
    status: $Enums.CampaignStatus;
    created_by: string;
    created_at: Date;
    closed_at: Date | null;
    _count: ExamCampaignsCountAggregateOutputType | null;
    _min: ExamCampaignsMinAggregateOutputType | null;
    _max: ExamCampaignsMaxAggregateOutputType | null;
};
export type GetExamCampaignsGroupByPayload<T extends ExamCampaignsGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<ExamCampaignsGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof ExamCampaignsGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], ExamCampaignsGroupByOutputType[P]> : Prisma.GetScalarType<T[P], ExamCampaignsGroupByOutputType[P]>;
}>>;
export type ExamCampaignsWhereInput = {
    AND?: Prisma.ExamCampaignsWhereInput | Prisma.ExamCampaignsWhereInput[];
    OR?: Prisma.ExamCampaignsWhereInput[];
    NOT?: Prisma.ExamCampaignsWhereInput | Prisma.ExamCampaignsWhereInput[];
    id?: Prisma.UuidFilter<"ExamCampaigns"> | string;
    code?: Prisma.StringFilter<"ExamCampaigns"> | string;
    name?: Prisma.StringFilter<"ExamCampaigns"> | string;
    status?: Prisma.EnumCampaignStatusFilter<"ExamCampaigns"> | $Enums.CampaignStatus;
    created_by?: Prisma.UuidFilter<"ExamCampaigns"> | string;
    created_at?: Prisma.DateTimeFilter<"ExamCampaigns"> | Date | string;
    closed_at?: Prisma.DateTimeNullableFilter<"ExamCampaigns"> | Date | string | null;
    created_by_relation?: Prisma.XOR<Prisma.UsersScalarRelationFilter, Prisma.UsersWhereInput>;
    campaign_subjects_campaign_id_rel?: Prisma.CampaignSubjectsListRelationFilter;
    exam_sessions_campaign_id_rel?: Prisma.ExamSessionsListRelationFilter;
};
export type ExamCampaignsOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    created_by?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
    closed_at?: Prisma.SortOrderInput | Prisma.SortOrder;
    created_by_relation?: Prisma.UsersOrderByWithRelationInput;
    campaign_subjects_campaign_id_rel?: Prisma.CampaignSubjectsOrderByRelationAggregateInput;
    exam_sessions_campaign_id_rel?: Prisma.ExamSessionsOrderByRelationAggregateInput;
};
export type ExamCampaignsWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    code?: string;
    AND?: Prisma.ExamCampaignsWhereInput | Prisma.ExamCampaignsWhereInput[];
    OR?: Prisma.ExamCampaignsWhereInput[];
    NOT?: Prisma.ExamCampaignsWhereInput | Prisma.ExamCampaignsWhereInput[];
    name?: Prisma.StringFilter<"ExamCampaigns"> | string;
    status?: Prisma.EnumCampaignStatusFilter<"ExamCampaigns"> | $Enums.CampaignStatus;
    created_by?: Prisma.UuidFilter<"ExamCampaigns"> | string;
    created_at?: Prisma.DateTimeFilter<"ExamCampaigns"> | Date | string;
    closed_at?: Prisma.DateTimeNullableFilter<"ExamCampaigns"> | Date | string | null;
    created_by_relation?: Prisma.XOR<Prisma.UsersScalarRelationFilter, Prisma.UsersWhereInput>;
    campaign_subjects_campaign_id_rel?: Prisma.CampaignSubjectsListRelationFilter;
    exam_sessions_campaign_id_rel?: Prisma.ExamSessionsListRelationFilter;
}, "id" | "code">;
export type ExamCampaignsOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    created_by?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
    closed_at?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.ExamCampaignsCountOrderByAggregateInput;
    _max?: Prisma.ExamCampaignsMaxOrderByAggregateInput;
    _min?: Prisma.ExamCampaignsMinOrderByAggregateInput;
};
export type ExamCampaignsScalarWhereWithAggregatesInput = {
    AND?: Prisma.ExamCampaignsScalarWhereWithAggregatesInput | Prisma.ExamCampaignsScalarWhereWithAggregatesInput[];
    OR?: Prisma.ExamCampaignsScalarWhereWithAggregatesInput[];
    NOT?: Prisma.ExamCampaignsScalarWhereWithAggregatesInput | Prisma.ExamCampaignsScalarWhereWithAggregatesInput[];
    id?: Prisma.UuidWithAggregatesFilter<"ExamCampaigns"> | string;
    code?: Prisma.StringWithAggregatesFilter<"ExamCampaigns"> | string;
    name?: Prisma.StringWithAggregatesFilter<"ExamCampaigns"> | string;
    status?: Prisma.EnumCampaignStatusWithAggregatesFilter<"ExamCampaigns"> | $Enums.CampaignStatus;
    created_by?: Prisma.UuidWithAggregatesFilter<"ExamCampaigns"> | string;
    created_at?: Prisma.DateTimeWithAggregatesFilter<"ExamCampaigns"> | Date | string;
    closed_at?: Prisma.DateTimeNullableWithAggregatesFilter<"ExamCampaigns"> | Date | string | null;
};
export type ExamCampaignsCreateInput = {
    id?: string;
    code: string;
    name: string;
    status: $Enums.CampaignStatus;
    created_at?: Date | string;
    closed_at?: Date | string | null;
    created_by_relation: Prisma.UsersCreateNestedOneWithoutExam_campaigns_created_by_relInput;
    campaign_subjects_campaign_id_rel?: Prisma.CampaignSubjectsCreateNestedManyWithoutCampaign_id_relationInput;
    exam_sessions_campaign_id_rel?: Prisma.ExamSessionsCreateNestedManyWithoutCampaign_id_relationInput;
};
export type ExamCampaignsUncheckedCreateInput = {
    id?: string;
    code: string;
    name: string;
    status: $Enums.CampaignStatus;
    created_by: string;
    created_at?: Date | string;
    closed_at?: Date | string | null;
    campaign_subjects_campaign_id_rel?: Prisma.CampaignSubjectsUncheckedCreateNestedManyWithoutCampaign_id_relationInput;
    exam_sessions_campaign_id_rel?: Prisma.ExamSessionsUncheckedCreateNestedManyWithoutCampaign_id_relationInput;
};
export type ExamCampaignsUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumCampaignStatusFieldUpdateOperationsInput | $Enums.CampaignStatus;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    closed_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    created_by_relation?: Prisma.UsersUpdateOneRequiredWithoutExam_campaigns_created_by_relNestedInput;
    campaign_subjects_campaign_id_rel?: Prisma.CampaignSubjectsUpdateManyWithoutCampaign_id_relationNestedInput;
    exam_sessions_campaign_id_rel?: Prisma.ExamSessionsUpdateManyWithoutCampaign_id_relationNestedInput;
};
export type ExamCampaignsUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumCampaignStatusFieldUpdateOperationsInput | $Enums.CampaignStatus;
    created_by?: Prisma.StringFieldUpdateOperationsInput | string;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    closed_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    campaign_subjects_campaign_id_rel?: Prisma.CampaignSubjectsUncheckedUpdateManyWithoutCampaign_id_relationNestedInput;
    exam_sessions_campaign_id_rel?: Prisma.ExamSessionsUncheckedUpdateManyWithoutCampaign_id_relationNestedInput;
};
export type ExamCampaignsCreateManyInput = {
    id?: string;
    code: string;
    name: string;
    status: $Enums.CampaignStatus;
    created_by: string;
    created_at?: Date | string;
    closed_at?: Date | string | null;
};
export type ExamCampaignsUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumCampaignStatusFieldUpdateOperationsInput | $Enums.CampaignStatus;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    closed_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type ExamCampaignsUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumCampaignStatusFieldUpdateOperationsInput | $Enums.CampaignStatus;
    created_by?: Prisma.StringFieldUpdateOperationsInput | string;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    closed_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type ExamCampaignsListRelationFilter = {
    every?: Prisma.ExamCampaignsWhereInput;
    some?: Prisma.ExamCampaignsWhereInput;
    none?: Prisma.ExamCampaignsWhereInput;
};
export type ExamCampaignsOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type ExamCampaignsCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    created_by?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
    closed_at?: Prisma.SortOrder;
};
export type ExamCampaignsMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    created_by?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
    closed_at?: Prisma.SortOrder;
};
export type ExamCampaignsMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    created_by?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
    closed_at?: Prisma.SortOrder;
};
export type ExamCampaignsScalarRelationFilter = {
    is?: Prisma.ExamCampaignsWhereInput;
    isNot?: Prisma.ExamCampaignsWhereInput;
};
export type ExamCampaignsCreateNestedManyWithoutCreated_by_relationInput = {
    create?: Prisma.XOR<Prisma.ExamCampaignsCreateWithoutCreated_by_relationInput, Prisma.ExamCampaignsUncheckedCreateWithoutCreated_by_relationInput> | Prisma.ExamCampaignsCreateWithoutCreated_by_relationInput[] | Prisma.ExamCampaignsUncheckedCreateWithoutCreated_by_relationInput[];
    connectOrCreate?: Prisma.ExamCampaignsCreateOrConnectWithoutCreated_by_relationInput | Prisma.ExamCampaignsCreateOrConnectWithoutCreated_by_relationInput[];
    createMany?: Prisma.ExamCampaignsCreateManyCreated_by_relationInputEnvelope;
    connect?: Prisma.ExamCampaignsWhereUniqueInput | Prisma.ExamCampaignsWhereUniqueInput[];
};
export type ExamCampaignsUncheckedCreateNestedManyWithoutCreated_by_relationInput = {
    create?: Prisma.XOR<Prisma.ExamCampaignsCreateWithoutCreated_by_relationInput, Prisma.ExamCampaignsUncheckedCreateWithoutCreated_by_relationInput> | Prisma.ExamCampaignsCreateWithoutCreated_by_relationInput[] | Prisma.ExamCampaignsUncheckedCreateWithoutCreated_by_relationInput[];
    connectOrCreate?: Prisma.ExamCampaignsCreateOrConnectWithoutCreated_by_relationInput | Prisma.ExamCampaignsCreateOrConnectWithoutCreated_by_relationInput[];
    createMany?: Prisma.ExamCampaignsCreateManyCreated_by_relationInputEnvelope;
    connect?: Prisma.ExamCampaignsWhereUniqueInput | Prisma.ExamCampaignsWhereUniqueInput[];
};
export type ExamCampaignsUpdateManyWithoutCreated_by_relationNestedInput = {
    create?: Prisma.XOR<Prisma.ExamCampaignsCreateWithoutCreated_by_relationInput, Prisma.ExamCampaignsUncheckedCreateWithoutCreated_by_relationInput> | Prisma.ExamCampaignsCreateWithoutCreated_by_relationInput[] | Prisma.ExamCampaignsUncheckedCreateWithoutCreated_by_relationInput[];
    connectOrCreate?: Prisma.ExamCampaignsCreateOrConnectWithoutCreated_by_relationInput | Prisma.ExamCampaignsCreateOrConnectWithoutCreated_by_relationInput[];
    upsert?: Prisma.ExamCampaignsUpsertWithWhereUniqueWithoutCreated_by_relationInput | Prisma.ExamCampaignsUpsertWithWhereUniqueWithoutCreated_by_relationInput[];
    createMany?: Prisma.ExamCampaignsCreateManyCreated_by_relationInputEnvelope;
    set?: Prisma.ExamCampaignsWhereUniqueInput | Prisma.ExamCampaignsWhereUniqueInput[];
    disconnect?: Prisma.ExamCampaignsWhereUniqueInput | Prisma.ExamCampaignsWhereUniqueInput[];
    delete?: Prisma.ExamCampaignsWhereUniqueInput | Prisma.ExamCampaignsWhereUniqueInput[];
    connect?: Prisma.ExamCampaignsWhereUniqueInput | Prisma.ExamCampaignsWhereUniqueInput[];
    update?: Prisma.ExamCampaignsUpdateWithWhereUniqueWithoutCreated_by_relationInput | Prisma.ExamCampaignsUpdateWithWhereUniqueWithoutCreated_by_relationInput[];
    updateMany?: Prisma.ExamCampaignsUpdateManyWithWhereWithoutCreated_by_relationInput | Prisma.ExamCampaignsUpdateManyWithWhereWithoutCreated_by_relationInput[];
    deleteMany?: Prisma.ExamCampaignsScalarWhereInput | Prisma.ExamCampaignsScalarWhereInput[];
};
export type ExamCampaignsUncheckedUpdateManyWithoutCreated_by_relationNestedInput = {
    create?: Prisma.XOR<Prisma.ExamCampaignsCreateWithoutCreated_by_relationInput, Prisma.ExamCampaignsUncheckedCreateWithoutCreated_by_relationInput> | Prisma.ExamCampaignsCreateWithoutCreated_by_relationInput[] | Prisma.ExamCampaignsUncheckedCreateWithoutCreated_by_relationInput[];
    connectOrCreate?: Prisma.ExamCampaignsCreateOrConnectWithoutCreated_by_relationInput | Prisma.ExamCampaignsCreateOrConnectWithoutCreated_by_relationInput[];
    upsert?: Prisma.ExamCampaignsUpsertWithWhereUniqueWithoutCreated_by_relationInput | Prisma.ExamCampaignsUpsertWithWhereUniqueWithoutCreated_by_relationInput[];
    createMany?: Prisma.ExamCampaignsCreateManyCreated_by_relationInputEnvelope;
    set?: Prisma.ExamCampaignsWhereUniqueInput | Prisma.ExamCampaignsWhereUniqueInput[];
    disconnect?: Prisma.ExamCampaignsWhereUniqueInput | Prisma.ExamCampaignsWhereUniqueInput[];
    delete?: Prisma.ExamCampaignsWhereUniqueInput | Prisma.ExamCampaignsWhereUniqueInput[];
    connect?: Prisma.ExamCampaignsWhereUniqueInput | Prisma.ExamCampaignsWhereUniqueInput[];
    update?: Prisma.ExamCampaignsUpdateWithWhereUniqueWithoutCreated_by_relationInput | Prisma.ExamCampaignsUpdateWithWhereUniqueWithoutCreated_by_relationInput[];
    updateMany?: Prisma.ExamCampaignsUpdateManyWithWhereWithoutCreated_by_relationInput | Prisma.ExamCampaignsUpdateManyWithWhereWithoutCreated_by_relationInput[];
    deleteMany?: Prisma.ExamCampaignsScalarWhereInput | Prisma.ExamCampaignsScalarWhereInput[];
};
export type EnumCampaignStatusFieldUpdateOperationsInput = {
    set?: $Enums.CampaignStatus;
};
export type ExamCampaignsCreateNestedOneWithoutCampaign_subjects_campaign_id_relInput = {
    create?: Prisma.XOR<Prisma.ExamCampaignsCreateWithoutCampaign_subjects_campaign_id_relInput, Prisma.ExamCampaignsUncheckedCreateWithoutCampaign_subjects_campaign_id_relInput>;
    connectOrCreate?: Prisma.ExamCampaignsCreateOrConnectWithoutCampaign_subjects_campaign_id_relInput;
    connect?: Prisma.ExamCampaignsWhereUniqueInput;
};
export type ExamCampaignsUpdateOneRequiredWithoutCampaign_subjects_campaign_id_relNestedInput = {
    create?: Prisma.XOR<Prisma.ExamCampaignsCreateWithoutCampaign_subjects_campaign_id_relInput, Prisma.ExamCampaignsUncheckedCreateWithoutCampaign_subjects_campaign_id_relInput>;
    connectOrCreate?: Prisma.ExamCampaignsCreateOrConnectWithoutCampaign_subjects_campaign_id_relInput;
    upsert?: Prisma.ExamCampaignsUpsertWithoutCampaign_subjects_campaign_id_relInput;
    connect?: Prisma.ExamCampaignsWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.ExamCampaignsUpdateToOneWithWhereWithoutCampaign_subjects_campaign_id_relInput, Prisma.ExamCampaignsUpdateWithoutCampaign_subjects_campaign_id_relInput>, Prisma.ExamCampaignsUncheckedUpdateWithoutCampaign_subjects_campaign_id_relInput>;
};
export type ExamCampaignsCreateNestedOneWithoutExam_sessions_campaign_id_relInput = {
    create?: Prisma.XOR<Prisma.ExamCampaignsCreateWithoutExam_sessions_campaign_id_relInput, Prisma.ExamCampaignsUncheckedCreateWithoutExam_sessions_campaign_id_relInput>;
    connectOrCreate?: Prisma.ExamCampaignsCreateOrConnectWithoutExam_sessions_campaign_id_relInput;
    connect?: Prisma.ExamCampaignsWhereUniqueInput;
};
export type ExamCampaignsUpdateOneRequiredWithoutExam_sessions_campaign_id_relNestedInput = {
    create?: Prisma.XOR<Prisma.ExamCampaignsCreateWithoutExam_sessions_campaign_id_relInput, Prisma.ExamCampaignsUncheckedCreateWithoutExam_sessions_campaign_id_relInput>;
    connectOrCreate?: Prisma.ExamCampaignsCreateOrConnectWithoutExam_sessions_campaign_id_relInput;
    upsert?: Prisma.ExamCampaignsUpsertWithoutExam_sessions_campaign_id_relInput;
    connect?: Prisma.ExamCampaignsWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.ExamCampaignsUpdateToOneWithWhereWithoutExam_sessions_campaign_id_relInput, Prisma.ExamCampaignsUpdateWithoutExam_sessions_campaign_id_relInput>, Prisma.ExamCampaignsUncheckedUpdateWithoutExam_sessions_campaign_id_relInput>;
};
export type ExamCampaignsCreateWithoutCreated_by_relationInput = {
    id?: string;
    code: string;
    name: string;
    status: $Enums.CampaignStatus;
    created_at?: Date | string;
    closed_at?: Date | string | null;
    campaign_subjects_campaign_id_rel?: Prisma.CampaignSubjectsCreateNestedManyWithoutCampaign_id_relationInput;
    exam_sessions_campaign_id_rel?: Prisma.ExamSessionsCreateNestedManyWithoutCampaign_id_relationInput;
};
export type ExamCampaignsUncheckedCreateWithoutCreated_by_relationInput = {
    id?: string;
    code: string;
    name: string;
    status: $Enums.CampaignStatus;
    created_at?: Date | string;
    closed_at?: Date | string | null;
    campaign_subjects_campaign_id_rel?: Prisma.CampaignSubjectsUncheckedCreateNestedManyWithoutCampaign_id_relationInput;
    exam_sessions_campaign_id_rel?: Prisma.ExamSessionsUncheckedCreateNestedManyWithoutCampaign_id_relationInput;
};
export type ExamCampaignsCreateOrConnectWithoutCreated_by_relationInput = {
    where: Prisma.ExamCampaignsWhereUniqueInput;
    create: Prisma.XOR<Prisma.ExamCampaignsCreateWithoutCreated_by_relationInput, Prisma.ExamCampaignsUncheckedCreateWithoutCreated_by_relationInput>;
};
export type ExamCampaignsCreateManyCreated_by_relationInputEnvelope = {
    data: Prisma.ExamCampaignsCreateManyCreated_by_relationInput | Prisma.ExamCampaignsCreateManyCreated_by_relationInput[];
    skipDuplicates?: boolean;
};
export type ExamCampaignsUpsertWithWhereUniqueWithoutCreated_by_relationInput = {
    where: Prisma.ExamCampaignsWhereUniqueInput;
    update: Prisma.XOR<Prisma.ExamCampaignsUpdateWithoutCreated_by_relationInput, Prisma.ExamCampaignsUncheckedUpdateWithoutCreated_by_relationInput>;
    create: Prisma.XOR<Prisma.ExamCampaignsCreateWithoutCreated_by_relationInput, Prisma.ExamCampaignsUncheckedCreateWithoutCreated_by_relationInput>;
};
export type ExamCampaignsUpdateWithWhereUniqueWithoutCreated_by_relationInput = {
    where: Prisma.ExamCampaignsWhereUniqueInput;
    data: Prisma.XOR<Prisma.ExamCampaignsUpdateWithoutCreated_by_relationInput, Prisma.ExamCampaignsUncheckedUpdateWithoutCreated_by_relationInput>;
};
export type ExamCampaignsUpdateManyWithWhereWithoutCreated_by_relationInput = {
    where: Prisma.ExamCampaignsScalarWhereInput;
    data: Prisma.XOR<Prisma.ExamCampaignsUpdateManyMutationInput, Prisma.ExamCampaignsUncheckedUpdateManyWithoutCreated_by_relationInput>;
};
export type ExamCampaignsScalarWhereInput = {
    AND?: Prisma.ExamCampaignsScalarWhereInput | Prisma.ExamCampaignsScalarWhereInput[];
    OR?: Prisma.ExamCampaignsScalarWhereInput[];
    NOT?: Prisma.ExamCampaignsScalarWhereInput | Prisma.ExamCampaignsScalarWhereInput[];
    id?: Prisma.UuidFilter<"ExamCampaigns"> | string;
    code?: Prisma.StringFilter<"ExamCampaigns"> | string;
    name?: Prisma.StringFilter<"ExamCampaigns"> | string;
    status?: Prisma.EnumCampaignStatusFilter<"ExamCampaigns"> | $Enums.CampaignStatus;
    created_by?: Prisma.UuidFilter<"ExamCampaigns"> | string;
    created_at?: Prisma.DateTimeFilter<"ExamCampaigns"> | Date | string;
    closed_at?: Prisma.DateTimeNullableFilter<"ExamCampaigns"> | Date | string | null;
};
export type ExamCampaignsCreateWithoutCampaign_subjects_campaign_id_relInput = {
    id?: string;
    code: string;
    name: string;
    status: $Enums.CampaignStatus;
    created_at?: Date | string;
    closed_at?: Date | string | null;
    created_by_relation: Prisma.UsersCreateNestedOneWithoutExam_campaigns_created_by_relInput;
    exam_sessions_campaign_id_rel?: Prisma.ExamSessionsCreateNestedManyWithoutCampaign_id_relationInput;
};
export type ExamCampaignsUncheckedCreateWithoutCampaign_subjects_campaign_id_relInput = {
    id?: string;
    code: string;
    name: string;
    status: $Enums.CampaignStatus;
    created_by: string;
    created_at?: Date | string;
    closed_at?: Date | string | null;
    exam_sessions_campaign_id_rel?: Prisma.ExamSessionsUncheckedCreateNestedManyWithoutCampaign_id_relationInput;
};
export type ExamCampaignsCreateOrConnectWithoutCampaign_subjects_campaign_id_relInput = {
    where: Prisma.ExamCampaignsWhereUniqueInput;
    create: Prisma.XOR<Prisma.ExamCampaignsCreateWithoutCampaign_subjects_campaign_id_relInput, Prisma.ExamCampaignsUncheckedCreateWithoutCampaign_subjects_campaign_id_relInput>;
};
export type ExamCampaignsUpsertWithoutCampaign_subjects_campaign_id_relInput = {
    update: Prisma.XOR<Prisma.ExamCampaignsUpdateWithoutCampaign_subjects_campaign_id_relInput, Prisma.ExamCampaignsUncheckedUpdateWithoutCampaign_subjects_campaign_id_relInput>;
    create: Prisma.XOR<Prisma.ExamCampaignsCreateWithoutCampaign_subjects_campaign_id_relInput, Prisma.ExamCampaignsUncheckedCreateWithoutCampaign_subjects_campaign_id_relInput>;
    where?: Prisma.ExamCampaignsWhereInput;
};
export type ExamCampaignsUpdateToOneWithWhereWithoutCampaign_subjects_campaign_id_relInput = {
    where?: Prisma.ExamCampaignsWhereInput;
    data: Prisma.XOR<Prisma.ExamCampaignsUpdateWithoutCampaign_subjects_campaign_id_relInput, Prisma.ExamCampaignsUncheckedUpdateWithoutCampaign_subjects_campaign_id_relInput>;
};
export type ExamCampaignsUpdateWithoutCampaign_subjects_campaign_id_relInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumCampaignStatusFieldUpdateOperationsInput | $Enums.CampaignStatus;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    closed_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    created_by_relation?: Prisma.UsersUpdateOneRequiredWithoutExam_campaigns_created_by_relNestedInput;
    exam_sessions_campaign_id_rel?: Prisma.ExamSessionsUpdateManyWithoutCampaign_id_relationNestedInput;
};
export type ExamCampaignsUncheckedUpdateWithoutCampaign_subjects_campaign_id_relInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumCampaignStatusFieldUpdateOperationsInput | $Enums.CampaignStatus;
    created_by?: Prisma.StringFieldUpdateOperationsInput | string;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    closed_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    exam_sessions_campaign_id_rel?: Prisma.ExamSessionsUncheckedUpdateManyWithoutCampaign_id_relationNestedInput;
};
export type ExamCampaignsCreateWithoutExam_sessions_campaign_id_relInput = {
    id?: string;
    code: string;
    name: string;
    status: $Enums.CampaignStatus;
    created_at?: Date | string;
    closed_at?: Date | string | null;
    created_by_relation: Prisma.UsersCreateNestedOneWithoutExam_campaigns_created_by_relInput;
    campaign_subjects_campaign_id_rel?: Prisma.CampaignSubjectsCreateNestedManyWithoutCampaign_id_relationInput;
};
export type ExamCampaignsUncheckedCreateWithoutExam_sessions_campaign_id_relInput = {
    id?: string;
    code: string;
    name: string;
    status: $Enums.CampaignStatus;
    created_by: string;
    created_at?: Date | string;
    closed_at?: Date | string | null;
    campaign_subjects_campaign_id_rel?: Prisma.CampaignSubjectsUncheckedCreateNestedManyWithoutCampaign_id_relationInput;
};
export type ExamCampaignsCreateOrConnectWithoutExam_sessions_campaign_id_relInput = {
    where: Prisma.ExamCampaignsWhereUniqueInput;
    create: Prisma.XOR<Prisma.ExamCampaignsCreateWithoutExam_sessions_campaign_id_relInput, Prisma.ExamCampaignsUncheckedCreateWithoutExam_sessions_campaign_id_relInput>;
};
export type ExamCampaignsUpsertWithoutExam_sessions_campaign_id_relInput = {
    update: Prisma.XOR<Prisma.ExamCampaignsUpdateWithoutExam_sessions_campaign_id_relInput, Prisma.ExamCampaignsUncheckedUpdateWithoutExam_sessions_campaign_id_relInput>;
    create: Prisma.XOR<Prisma.ExamCampaignsCreateWithoutExam_sessions_campaign_id_relInput, Prisma.ExamCampaignsUncheckedCreateWithoutExam_sessions_campaign_id_relInput>;
    where?: Prisma.ExamCampaignsWhereInput;
};
export type ExamCampaignsUpdateToOneWithWhereWithoutExam_sessions_campaign_id_relInput = {
    where?: Prisma.ExamCampaignsWhereInput;
    data: Prisma.XOR<Prisma.ExamCampaignsUpdateWithoutExam_sessions_campaign_id_relInput, Prisma.ExamCampaignsUncheckedUpdateWithoutExam_sessions_campaign_id_relInput>;
};
export type ExamCampaignsUpdateWithoutExam_sessions_campaign_id_relInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumCampaignStatusFieldUpdateOperationsInput | $Enums.CampaignStatus;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    closed_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    created_by_relation?: Prisma.UsersUpdateOneRequiredWithoutExam_campaigns_created_by_relNestedInput;
    campaign_subjects_campaign_id_rel?: Prisma.CampaignSubjectsUpdateManyWithoutCampaign_id_relationNestedInput;
};
export type ExamCampaignsUncheckedUpdateWithoutExam_sessions_campaign_id_relInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumCampaignStatusFieldUpdateOperationsInput | $Enums.CampaignStatus;
    created_by?: Prisma.StringFieldUpdateOperationsInput | string;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    closed_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    campaign_subjects_campaign_id_rel?: Prisma.CampaignSubjectsUncheckedUpdateManyWithoutCampaign_id_relationNestedInput;
};
export type ExamCampaignsCreateManyCreated_by_relationInput = {
    id?: string;
    code: string;
    name: string;
    status: $Enums.CampaignStatus;
    created_at?: Date | string;
    closed_at?: Date | string | null;
};
export type ExamCampaignsUpdateWithoutCreated_by_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumCampaignStatusFieldUpdateOperationsInput | $Enums.CampaignStatus;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    closed_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    campaign_subjects_campaign_id_rel?: Prisma.CampaignSubjectsUpdateManyWithoutCampaign_id_relationNestedInput;
    exam_sessions_campaign_id_rel?: Prisma.ExamSessionsUpdateManyWithoutCampaign_id_relationNestedInput;
};
export type ExamCampaignsUncheckedUpdateWithoutCreated_by_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumCampaignStatusFieldUpdateOperationsInput | $Enums.CampaignStatus;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    closed_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    campaign_subjects_campaign_id_rel?: Prisma.CampaignSubjectsUncheckedUpdateManyWithoutCampaign_id_relationNestedInput;
    exam_sessions_campaign_id_rel?: Prisma.ExamSessionsUncheckedUpdateManyWithoutCampaign_id_relationNestedInput;
};
export type ExamCampaignsUncheckedUpdateManyWithoutCreated_by_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumCampaignStatusFieldUpdateOperationsInput | $Enums.CampaignStatus;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    closed_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type ExamCampaignsCountOutputType = {
    campaign_subjects_campaign_id_rel: number;
    exam_sessions_campaign_id_rel: number;
};
export type ExamCampaignsCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    campaign_subjects_campaign_id_rel?: boolean | ExamCampaignsCountOutputTypeCountCampaign_subjects_campaign_id_relArgs;
    exam_sessions_campaign_id_rel?: boolean | ExamCampaignsCountOutputTypeCountExam_sessions_campaign_id_relArgs;
};
export type ExamCampaignsCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ExamCampaignsCountOutputTypeSelect<ExtArgs> | null;
};
export type ExamCampaignsCountOutputTypeCountCampaign_subjects_campaign_id_relArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.CampaignSubjectsWhereInput;
};
export type ExamCampaignsCountOutputTypeCountExam_sessions_campaign_id_relArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ExamSessionsWhereInput;
};
export type ExamCampaignsSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    code?: boolean;
    name?: boolean;
    status?: boolean;
    created_by?: boolean;
    created_at?: boolean;
    closed_at?: boolean;
    created_by_relation?: boolean | Prisma.UsersDefaultArgs<ExtArgs>;
    campaign_subjects_campaign_id_rel?: boolean | Prisma.ExamCampaigns$campaign_subjects_campaign_id_relArgs<ExtArgs>;
    exam_sessions_campaign_id_rel?: boolean | Prisma.ExamCampaigns$exam_sessions_campaign_id_relArgs<ExtArgs>;
    _count?: boolean | Prisma.ExamCampaignsCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["examCampaigns"]>;
export type ExamCampaignsSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    code?: boolean;
    name?: boolean;
    status?: boolean;
    created_by?: boolean;
    created_at?: boolean;
    closed_at?: boolean;
    created_by_relation?: boolean | Prisma.UsersDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["examCampaigns"]>;
export type ExamCampaignsSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    code?: boolean;
    name?: boolean;
    status?: boolean;
    created_by?: boolean;
    created_at?: boolean;
    closed_at?: boolean;
    created_by_relation?: boolean | Prisma.UsersDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["examCampaigns"]>;
export type ExamCampaignsSelectScalar = {
    id?: boolean;
    code?: boolean;
    name?: boolean;
    status?: boolean;
    created_by?: boolean;
    created_at?: boolean;
    closed_at?: boolean;
};
export type ExamCampaignsOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "code" | "name" | "status" | "created_by" | "created_at" | "closed_at", ExtArgs["result"]["examCampaigns"]>;
export type ExamCampaignsInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    created_by_relation?: boolean | Prisma.UsersDefaultArgs<ExtArgs>;
    campaign_subjects_campaign_id_rel?: boolean | Prisma.ExamCampaigns$campaign_subjects_campaign_id_relArgs<ExtArgs>;
    exam_sessions_campaign_id_rel?: boolean | Prisma.ExamCampaigns$exam_sessions_campaign_id_relArgs<ExtArgs>;
    _count?: boolean | Prisma.ExamCampaignsCountOutputTypeDefaultArgs<ExtArgs>;
};
export type ExamCampaignsIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    created_by_relation?: boolean | Prisma.UsersDefaultArgs<ExtArgs>;
};
export type ExamCampaignsIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    created_by_relation?: boolean | Prisma.UsersDefaultArgs<ExtArgs>;
};
export type $ExamCampaignsPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "ExamCampaigns";
    objects: {
        created_by_relation: Prisma.$UsersPayload<ExtArgs>;
        campaign_subjects_campaign_id_rel: Prisma.$CampaignSubjectsPayload<ExtArgs>[];
        exam_sessions_campaign_id_rel: Prisma.$ExamSessionsPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        code: string;
        name: string;
        status: $Enums.CampaignStatus;
        created_by: string;
        created_at: Date;
        closed_at: Date | null;
    }, ExtArgs["result"]["examCampaigns"]>;
    composites: {};
};
export type ExamCampaignsGetPayload<S extends boolean | null | undefined | ExamCampaignsDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$ExamCampaignsPayload, S>;
export type ExamCampaignsCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<ExamCampaignsFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: ExamCampaignsCountAggregateInputType | true;
};
export interface ExamCampaignsDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['ExamCampaigns'];
        meta: {
            name: 'ExamCampaigns';
        };
    };
    findUnique<T extends ExamCampaignsFindUniqueArgs>(args: Prisma.SelectSubset<T, ExamCampaignsFindUniqueArgs<ExtArgs>>): Prisma.Prisma__ExamCampaignsClient<runtime.Types.Result.GetResult<Prisma.$ExamCampaignsPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends ExamCampaignsFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, ExamCampaignsFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__ExamCampaignsClient<runtime.Types.Result.GetResult<Prisma.$ExamCampaignsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends ExamCampaignsFindFirstArgs>(args?: Prisma.SelectSubset<T, ExamCampaignsFindFirstArgs<ExtArgs>>): Prisma.Prisma__ExamCampaignsClient<runtime.Types.Result.GetResult<Prisma.$ExamCampaignsPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends ExamCampaignsFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, ExamCampaignsFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__ExamCampaignsClient<runtime.Types.Result.GetResult<Prisma.$ExamCampaignsPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends ExamCampaignsFindManyArgs>(args?: Prisma.SelectSubset<T, ExamCampaignsFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ExamCampaignsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends ExamCampaignsCreateArgs>(args: Prisma.SelectSubset<T, ExamCampaignsCreateArgs<ExtArgs>>): Prisma.Prisma__ExamCampaignsClient<runtime.Types.Result.GetResult<Prisma.$ExamCampaignsPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends ExamCampaignsCreateManyArgs>(args?: Prisma.SelectSubset<T, ExamCampaignsCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends ExamCampaignsCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, ExamCampaignsCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ExamCampaignsPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends ExamCampaignsDeleteArgs>(args: Prisma.SelectSubset<T, ExamCampaignsDeleteArgs<ExtArgs>>): Prisma.Prisma__ExamCampaignsClient<runtime.Types.Result.GetResult<Prisma.$ExamCampaignsPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends ExamCampaignsUpdateArgs>(args: Prisma.SelectSubset<T, ExamCampaignsUpdateArgs<ExtArgs>>): Prisma.Prisma__ExamCampaignsClient<runtime.Types.Result.GetResult<Prisma.$ExamCampaignsPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends ExamCampaignsDeleteManyArgs>(args?: Prisma.SelectSubset<T, ExamCampaignsDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends ExamCampaignsUpdateManyArgs>(args: Prisma.SelectSubset<T, ExamCampaignsUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends ExamCampaignsUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, ExamCampaignsUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ExamCampaignsPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends ExamCampaignsUpsertArgs>(args: Prisma.SelectSubset<T, ExamCampaignsUpsertArgs<ExtArgs>>): Prisma.Prisma__ExamCampaignsClient<runtime.Types.Result.GetResult<Prisma.$ExamCampaignsPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends ExamCampaignsCountArgs>(args?: Prisma.Subset<T, ExamCampaignsCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], ExamCampaignsCountAggregateOutputType> : number>;
    aggregate<T extends ExamCampaignsAggregateArgs>(args: Prisma.Subset<T, ExamCampaignsAggregateArgs>): Prisma.PrismaPromise<GetExamCampaignsAggregateType<T>>;
    groupBy<T extends ExamCampaignsGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: ExamCampaignsGroupByArgs['orderBy'];
    } : {
        orderBy?: ExamCampaignsGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, ExamCampaignsGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetExamCampaignsGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: ExamCampaignsFieldRefs;
}
export interface Prisma__ExamCampaignsClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    created_by_relation<T extends Prisma.UsersDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.UsersDefaultArgs<ExtArgs>>): Prisma.Prisma__UsersClient<runtime.Types.Result.GetResult<Prisma.$UsersPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    campaign_subjects_campaign_id_rel<T extends Prisma.ExamCampaigns$campaign_subjects_campaign_id_relArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.ExamCampaigns$campaign_subjects_campaign_id_relArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$CampaignSubjectsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    exam_sessions_campaign_id_rel<T extends Prisma.ExamCampaigns$exam_sessions_campaign_id_relArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.ExamCampaigns$exam_sessions_campaign_id_relArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ExamSessionsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface ExamCampaignsFieldRefs {
    readonly id: Prisma.FieldRef<"ExamCampaigns", 'String'>;
    readonly code: Prisma.FieldRef<"ExamCampaigns", 'String'>;
    readonly name: Prisma.FieldRef<"ExamCampaigns", 'String'>;
    readonly status: Prisma.FieldRef<"ExamCampaigns", 'CampaignStatus'>;
    readonly created_by: Prisma.FieldRef<"ExamCampaigns", 'String'>;
    readonly created_at: Prisma.FieldRef<"ExamCampaigns", 'DateTime'>;
    readonly closed_at: Prisma.FieldRef<"ExamCampaigns", 'DateTime'>;
}
export type ExamCampaignsFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ExamCampaignsSelect<ExtArgs> | null;
    omit?: Prisma.ExamCampaignsOmit<ExtArgs> | null;
    include?: Prisma.ExamCampaignsInclude<ExtArgs> | null;
    where: Prisma.ExamCampaignsWhereUniqueInput;
};
export type ExamCampaignsFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ExamCampaignsSelect<ExtArgs> | null;
    omit?: Prisma.ExamCampaignsOmit<ExtArgs> | null;
    include?: Prisma.ExamCampaignsInclude<ExtArgs> | null;
    where: Prisma.ExamCampaignsWhereUniqueInput;
};
export type ExamCampaignsFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ExamCampaignsSelect<ExtArgs> | null;
    omit?: Prisma.ExamCampaignsOmit<ExtArgs> | null;
    include?: Prisma.ExamCampaignsInclude<ExtArgs> | null;
    where?: Prisma.ExamCampaignsWhereInput;
    orderBy?: Prisma.ExamCampaignsOrderByWithRelationInput | Prisma.ExamCampaignsOrderByWithRelationInput[];
    cursor?: Prisma.ExamCampaignsWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ExamCampaignsScalarFieldEnum | Prisma.ExamCampaignsScalarFieldEnum[];
};
export type ExamCampaignsFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ExamCampaignsSelect<ExtArgs> | null;
    omit?: Prisma.ExamCampaignsOmit<ExtArgs> | null;
    include?: Prisma.ExamCampaignsInclude<ExtArgs> | null;
    where?: Prisma.ExamCampaignsWhereInput;
    orderBy?: Prisma.ExamCampaignsOrderByWithRelationInput | Prisma.ExamCampaignsOrderByWithRelationInput[];
    cursor?: Prisma.ExamCampaignsWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ExamCampaignsScalarFieldEnum | Prisma.ExamCampaignsScalarFieldEnum[];
};
export type ExamCampaignsFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ExamCampaignsSelect<ExtArgs> | null;
    omit?: Prisma.ExamCampaignsOmit<ExtArgs> | null;
    include?: Prisma.ExamCampaignsInclude<ExtArgs> | null;
    where?: Prisma.ExamCampaignsWhereInput;
    orderBy?: Prisma.ExamCampaignsOrderByWithRelationInput | Prisma.ExamCampaignsOrderByWithRelationInput[];
    cursor?: Prisma.ExamCampaignsWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ExamCampaignsScalarFieldEnum | Prisma.ExamCampaignsScalarFieldEnum[];
};
export type ExamCampaignsCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ExamCampaignsSelect<ExtArgs> | null;
    omit?: Prisma.ExamCampaignsOmit<ExtArgs> | null;
    include?: Prisma.ExamCampaignsInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ExamCampaignsCreateInput, Prisma.ExamCampaignsUncheckedCreateInput>;
};
export type ExamCampaignsCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.ExamCampaignsCreateManyInput | Prisma.ExamCampaignsCreateManyInput[];
    skipDuplicates?: boolean;
};
export type ExamCampaignsCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ExamCampaignsSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.ExamCampaignsOmit<ExtArgs> | null;
    data: Prisma.ExamCampaignsCreateManyInput | Prisma.ExamCampaignsCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.ExamCampaignsIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type ExamCampaignsUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ExamCampaignsSelect<ExtArgs> | null;
    omit?: Prisma.ExamCampaignsOmit<ExtArgs> | null;
    include?: Prisma.ExamCampaignsInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ExamCampaignsUpdateInput, Prisma.ExamCampaignsUncheckedUpdateInput>;
    where: Prisma.ExamCampaignsWhereUniqueInput;
};
export type ExamCampaignsUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.ExamCampaignsUpdateManyMutationInput, Prisma.ExamCampaignsUncheckedUpdateManyInput>;
    where?: Prisma.ExamCampaignsWhereInput;
    limit?: number;
};
export type ExamCampaignsUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ExamCampaignsSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.ExamCampaignsOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ExamCampaignsUpdateManyMutationInput, Prisma.ExamCampaignsUncheckedUpdateManyInput>;
    where?: Prisma.ExamCampaignsWhereInput;
    limit?: number;
    include?: Prisma.ExamCampaignsIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type ExamCampaignsUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ExamCampaignsSelect<ExtArgs> | null;
    omit?: Prisma.ExamCampaignsOmit<ExtArgs> | null;
    include?: Prisma.ExamCampaignsInclude<ExtArgs> | null;
    where: Prisma.ExamCampaignsWhereUniqueInput;
    create: Prisma.XOR<Prisma.ExamCampaignsCreateInput, Prisma.ExamCampaignsUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.ExamCampaignsUpdateInput, Prisma.ExamCampaignsUncheckedUpdateInput>;
};
export type ExamCampaignsDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ExamCampaignsSelect<ExtArgs> | null;
    omit?: Prisma.ExamCampaignsOmit<ExtArgs> | null;
    include?: Prisma.ExamCampaignsInclude<ExtArgs> | null;
    where: Prisma.ExamCampaignsWhereUniqueInput;
};
export type ExamCampaignsDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ExamCampaignsWhereInput;
    limit?: number;
};
export type ExamCampaigns$campaign_subjects_campaign_id_relArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type ExamCampaigns$exam_sessions_campaign_id_relArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ExamSessionsSelect<ExtArgs> | null;
    omit?: Prisma.ExamSessionsOmit<ExtArgs> | null;
    include?: Prisma.ExamSessionsInclude<ExtArgs> | null;
    where?: Prisma.ExamSessionsWhereInput;
    orderBy?: Prisma.ExamSessionsOrderByWithRelationInput | Prisma.ExamSessionsOrderByWithRelationInput[];
    cursor?: Prisma.ExamSessionsWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ExamSessionsScalarFieldEnum | Prisma.ExamSessionsScalarFieldEnum[];
};
export type ExamCampaignsDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ExamCampaignsSelect<ExtArgs> | null;
    omit?: Prisma.ExamCampaignsOmit<ExtArgs> | null;
    include?: Prisma.ExamCampaignsInclude<ExtArgs> | null;
};
