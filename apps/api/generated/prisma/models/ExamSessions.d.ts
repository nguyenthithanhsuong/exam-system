import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type ExamSessionsModel = runtime.Types.Result.DefaultSelection<Prisma.$ExamSessionsPayload>;
export type AggregateExamSessions = {
    _count: ExamSessionsCountAggregateOutputType | null;
    _min: ExamSessionsMinAggregateOutputType | null;
    _max: ExamSessionsMaxAggregateOutputType | null;
};
export type ExamSessionsMinAggregateOutputType = {
    id: string | null;
    campaign_id: string | null;
    code: string | null;
    name: string | null;
    start_time: Date | null;
    status: string | null;
};
export type ExamSessionsMaxAggregateOutputType = {
    id: string | null;
    campaign_id: string | null;
    code: string | null;
    name: string | null;
    start_time: Date | null;
    status: string | null;
};
export type ExamSessionsCountAggregateOutputType = {
    id: number;
    campaign_id: number;
    code: number;
    name: number;
    start_time: number;
    status: number;
    _all: number;
};
export type ExamSessionsMinAggregateInputType = {
    id?: true;
    campaign_id?: true;
    code?: true;
    name?: true;
    start_time?: true;
    status?: true;
};
export type ExamSessionsMaxAggregateInputType = {
    id?: true;
    campaign_id?: true;
    code?: true;
    name?: true;
    start_time?: true;
    status?: true;
};
export type ExamSessionsCountAggregateInputType = {
    id?: true;
    campaign_id?: true;
    code?: true;
    name?: true;
    start_time?: true;
    status?: true;
    _all?: true;
};
export type ExamSessionsAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ExamSessionsWhereInput;
    orderBy?: Prisma.ExamSessionsOrderByWithRelationInput | Prisma.ExamSessionsOrderByWithRelationInput[];
    cursor?: Prisma.ExamSessionsWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | ExamSessionsCountAggregateInputType;
    _min?: ExamSessionsMinAggregateInputType;
    _max?: ExamSessionsMaxAggregateInputType;
};
export type GetExamSessionsAggregateType<T extends ExamSessionsAggregateArgs> = {
    [P in keyof T & keyof AggregateExamSessions]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateExamSessions[P]> : Prisma.GetScalarType<T[P], AggregateExamSessions[P]>;
};
export type ExamSessionsGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ExamSessionsWhereInput;
    orderBy?: Prisma.ExamSessionsOrderByWithAggregationInput | Prisma.ExamSessionsOrderByWithAggregationInput[];
    by: Prisma.ExamSessionsScalarFieldEnum[] | Prisma.ExamSessionsScalarFieldEnum;
    having?: Prisma.ExamSessionsScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: ExamSessionsCountAggregateInputType | true;
    _min?: ExamSessionsMinAggregateInputType;
    _max?: ExamSessionsMaxAggregateInputType;
};
export type ExamSessionsGroupByOutputType = {
    id: string;
    campaign_id: string;
    code: string;
    name: string;
    start_time: Date;
    status: string;
    _count: ExamSessionsCountAggregateOutputType | null;
    _min: ExamSessionsMinAggregateOutputType | null;
    _max: ExamSessionsMaxAggregateOutputType | null;
};
export type GetExamSessionsGroupByPayload<T extends ExamSessionsGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<ExamSessionsGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof ExamSessionsGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], ExamSessionsGroupByOutputType[P]> : Prisma.GetScalarType<T[P], ExamSessionsGroupByOutputType[P]>;
}>>;
export type ExamSessionsWhereInput = {
    AND?: Prisma.ExamSessionsWhereInput | Prisma.ExamSessionsWhereInput[];
    OR?: Prisma.ExamSessionsWhereInput[];
    NOT?: Prisma.ExamSessionsWhereInput | Prisma.ExamSessionsWhereInput[];
    id?: Prisma.UuidFilter<"ExamSessions"> | string;
    campaign_id?: Prisma.UuidFilter<"ExamSessions"> | string;
    code?: Prisma.StringFilter<"ExamSessions"> | string;
    name?: Prisma.StringFilter<"ExamSessions"> | string;
    start_time?: Prisma.DateTimeFilter<"ExamSessions"> | Date | string;
    status?: Prisma.StringFilter<"ExamSessions"> | string;
    campaign_id_relation?: Prisma.XOR<Prisma.ExamCampaignsScalarRelationFilter, Prisma.ExamCampaignsWhereInput>;
    session_subjects_session_id_rel?: Prisma.SessionSubjectsListRelationFilter;
};
export type ExamSessionsOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    campaign_id?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    start_time?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    campaign_id_relation?: Prisma.ExamCampaignsOrderByWithRelationInput;
    session_subjects_session_id_rel?: Prisma.SessionSubjectsOrderByRelationAggregateInput;
};
export type ExamSessionsWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    campaign_id_code?: Prisma.ExamSessionsCampaign_idCodeCompoundUniqueInput;
    AND?: Prisma.ExamSessionsWhereInput | Prisma.ExamSessionsWhereInput[];
    OR?: Prisma.ExamSessionsWhereInput[];
    NOT?: Prisma.ExamSessionsWhereInput | Prisma.ExamSessionsWhereInput[];
    campaign_id?: Prisma.UuidFilter<"ExamSessions"> | string;
    code?: Prisma.StringFilter<"ExamSessions"> | string;
    name?: Prisma.StringFilter<"ExamSessions"> | string;
    start_time?: Prisma.DateTimeFilter<"ExamSessions"> | Date | string;
    status?: Prisma.StringFilter<"ExamSessions"> | string;
    campaign_id_relation?: Prisma.XOR<Prisma.ExamCampaignsScalarRelationFilter, Prisma.ExamCampaignsWhereInput>;
    session_subjects_session_id_rel?: Prisma.SessionSubjectsListRelationFilter;
}, "id" | "campaign_id_code">;
export type ExamSessionsOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    campaign_id?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    start_time?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    _count?: Prisma.ExamSessionsCountOrderByAggregateInput;
    _max?: Prisma.ExamSessionsMaxOrderByAggregateInput;
    _min?: Prisma.ExamSessionsMinOrderByAggregateInput;
};
export type ExamSessionsScalarWhereWithAggregatesInput = {
    AND?: Prisma.ExamSessionsScalarWhereWithAggregatesInput | Prisma.ExamSessionsScalarWhereWithAggregatesInput[];
    OR?: Prisma.ExamSessionsScalarWhereWithAggregatesInput[];
    NOT?: Prisma.ExamSessionsScalarWhereWithAggregatesInput | Prisma.ExamSessionsScalarWhereWithAggregatesInput[];
    id?: Prisma.UuidWithAggregatesFilter<"ExamSessions"> | string;
    campaign_id?: Prisma.UuidWithAggregatesFilter<"ExamSessions"> | string;
    code?: Prisma.StringWithAggregatesFilter<"ExamSessions"> | string;
    name?: Prisma.StringWithAggregatesFilter<"ExamSessions"> | string;
    start_time?: Prisma.DateTimeWithAggregatesFilter<"ExamSessions"> | Date | string;
    status?: Prisma.StringWithAggregatesFilter<"ExamSessions"> | string;
};
export type ExamSessionsCreateInput = {
    id?: string;
    code: string;
    name: string;
    start_time: Date | string;
    status: string;
    campaign_id_relation: Prisma.ExamCampaignsCreateNestedOneWithoutExam_sessions_campaign_id_relInput;
    session_subjects_session_id_rel?: Prisma.SessionSubjectsCreateNestedManyWithoutSession_id_relationInput;
};
export type ExamSessionsUncheckedCreateInput = {
    id?: string;
    campaign_id: string;
    code: string;
    name: string;
    start_time: Date | string;
    status: string;
    session_subjects_session_id_rel?: Prisma.SessionSubjectsUncheckedCreateNestedManyWithoutSession_id_relationInput;
};
export type ExamSessionsUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    start_time?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    campaign_id_relation?: Prisma.ExamCampaignsUpdateOneRequiredWithoutExam_sessions_campaign_id_relNestedInput;
    session_subjects_session_id_rel?: Prisma.SessionSubjectsUpdateManyWithoutSession_id_relationNestedInput;
};
export type ExamSessionsUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    campaign_id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    start_time?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    session_subjects_session_id_rel?: Prisma.SessionSubjectsUncheckedUpdateManyWithoutSession_id_relationNestedInput;
};
export type ExamSessionsCreateManyInput = {
    id?: string;
    campaign_id: string;
    code: string;
    name: string;
    start_time: Date | string;
    status: string;
};
export type ExamSessionsUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    start_time?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type ExamSessionsUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    campaign_id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    start_time?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type ExamSessionsListRelationFilter = {
    every?: Prisma.ExamSessionsWhereInput;
    some?: Prisma.ExamSessionsWhereInput;
    none?: Prisma.ExamSessionsWhereInput;
};
export type ExamSessionsOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type ExamSessionsCampaign_idCodeCompoundUniqueInput = {
    campaign_id: string;
    code: string;
};
export type ExamSessionsCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    campaign_id?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    start_time?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
};
export type ExamSessionsMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    campaign_id?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    start_time?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
};
export type ExamSessionsMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    campaign_id?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    start_time?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
};
export type ExamSessionsScalarRelationFilter = {
    is?: Prisma.ExamSessionsWhereInput;
    isNot?: Prisma.ExamSessionsWhereInput;
};
export type ExamSessionsCreateNestedManyWithoutCampaign_id_relationInput = {
    create?: Prisma.XOR<Prisma.ExamSessionsCreateWithoutCampaign_id_relationInput, Prisma.ExamSessionsUncheckedCreateWithoutCampaign_id_relationInput> | Prisma.ExamSessionsCreateWithoutCampaign_id_relationInput[] | Prisma.ExamSessionsUncheckedCreateWithoutCampaign_id_relationInput[];
    connectOrCreate?: Prisma.ExamSessionsCreateOrConnectWithoutCampaign_id_relationInput | Prisma.ExamSessionsCreateOrConnectWithoutCampaign_id_relationInput[];
    createMany?: Prisma.ExamSessionsCreateManyCampaign_id_relationInputEnvelope;
    connect?: Prisma.ExamSessionsWhereUniqueInput | Prisma.ExamSessionsWhereUniqueInput[];
};
export type ExamSessionsUncheckedCreateNestedManyWithoutCampaign_id_relationInput = {
    create?: Prisma.XOR<Prisma.ExamSessionsCreateWithoutCampaign_id_relationInput, Prisma.ExamSessionsUncheckedCreateWithoutCampaign_id_relationInput> | Prisma.ExamSessionsCreateWithoutCampaign_id_relationInput[] | Prisma.ExamSessionsUncheckedCreateWithoutCampaign_id_relationInput[];
    connectOrCreate?: Prisma.ExamSessionsCreateOrConnectWithoutCampaign_id_relationInput | Prisma.ExamSessionsCreateOrConnectWithoutCampaign_id_relationInput[];
    createMany?: Prisma.ExamSessionsCreateManyCampaign_id_relationInputEnvelope;
    connect?: Prisma.ExamSessionsWhereUniqueInput | Prisma.ExamSessionsWhereUniqueInput[];
};
export type ExamSessionsUpdateManyWithoutCampaign_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.ExamSessionsCreateWithoutCampaign_id_relationInput, Prisma.ExamSessionsUncheckedCreateWithoutCampaign_id_relationInput> | Prisma.ExamSessionsCreateWithoutCampaign_id_relationInput[] | Prisma.ExamSessionsUncheckedCreateWithoutCampaign_id_relationInput[];
    connectOrCreate?: Prisma.ExamSessionsCreateOrConnectWithoutCampaign_id_relationInput | Prisma.ExamSessionsCreateOrConnectWithoutCampaign_id_relationInput[];
    upsert?: Prisma.ExamSessionsUpsertWithWhereUniqueWithoutCampaign_id_relationInput | Prisma.ExamSessionsUpsertWithWhereUniqueWithoutCampaign_id_relationInput[];
    createMany?: Prisma.ExamSessionsCreateManyCampaign_id_relationInputEnvelope;
    set?: Prisma.ExamSessionsWhereUniqueInput | Prisma.ExamSessionsWhereUniqueInput[];
    disconnect?: Prisma.ExamSessionsWhereUniqueInput | Prisma.ExamSessionsWhereUniqueInput[];
    delete?: Prisma.ExamSessionsWhereUniqueInput | Prisma.ExamSessionsWhereUniqueInput[];
    connect?: Prisma.ExamSessionsWhereUniqueInput | Prisma.ExamSessionsWhereUniqueInput[];
    update?: Prisma.ExamSessionsUpdateWithWhereUniqueWithoutCampaign_id_relationInput | Prisma.ExamSessionsUpdateWithWhereUniqueWithoutCampaign_id_relationInput[];
    updateMany?: Prisma.ExamSessionsUpdateManyWithWhereWithoutCampaign_id_relationInput | Prisma.ExamSessionsUpdateManyWithWhereWithoutCampaign_id_relationInput[];
    deleteMany?: Prisma.ExamSessionsScalarWhereInput | Prisma.ExamSessionsScalarWhereInput[];
};
export type ExamSessionsUncheckedUpdateManyWithoutCampaign_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.ExamSessionsCreateWithoutCampaign_id_relationInput, Prisma.ExamSessionsUncheckedCreateWithoutCampaign_id_relationInput> | Prisma.ExamSessionsCreateWithoutCampaign_id_relationInput[] | Prisma.ExamSessionsUncheckedCreateWithoutCampaign_id_relationInput[];
    connectOrCreate?: Prisma.ExamSessionsCreateOrConnectWithoutCampaign_id_relationInput | Prisma.ExamSessionsCreateOrConnectWithoutCampaign_id_relationInput[];
    upsert?: Prisma.ExamSessionsUpsertWithWhereUniqueWithoutCampaign_id_relationInput | Prisma.ExamSessionsUpsertWithWhereUniqueWithoutCampaign_id_relationInput[];
    createMany?: Prisma.ExamSessionsCreateManyCampaign_id_relationInputEnvelope;
    set?: Prisma.ExamSessionsWhereUniqueInput | Prisma.ExamSessionsWhereUniqueInput[];
    disconnect?: Prisma.ExamSessionsWhereUniqueInput | Prisma.ExamSessionsWhereUniqueInput[];
    delete?: Prisma.ExamSessionsWhereUniqueInput | Prisma.ExamSessionsWhereUniqueInput[];
    connect?: Prisma.ExamSessionsWhereUniqueInput | Prisma.ExamSessionsWhereUniqueInput[];
    update?: Prisma.ExamSessionsUpdateWithWhereUniqueWithoutCampaign_id_relationInput | Prisma.ExamSessionsUpdateWithWhereUniqueWithoutCampaign_id_relationInput[];
    updateMany?: Prisma.ExamSessionsUpdateManyWithWhereWithoutCampaign_id_relationInput | Prisma.ExamSessionsUpdateManyWithWhereWithoutCampaign_id_relationInput[];
    deleteMany?: Prisma.ExamSessionsScalarWhereInput | Prisma.ExamSessionsScalarWhereInput[];
};
export type ExamSessionsCreateNestedOneWithoutSession_subjects_session_id_relInput = {
    create?: Prisma.XOR<Prisma.ExamSessionsCreateWithoutSession_subjects_session_id_relInput, Prisma.ExamSessionsUncheckedCreateWithoutSession_subjects_session_id_relInput>;
    connectOrCreate?: Prisma.ExamSessionsCreateOrConnectWithoutSession_subjects_session_id_relInput;
    connect?: Prisma.ExamSessionsWhereUniqueInput;
};
export type ExamSessionsUpdateOneRequiredWithoutSession_subjects_session_id_relNestedInput = {
    create?: Prisma.XOR<Prisma.ExamSessionsCreateWithoutSession_subjects_session_id_relInput, Prisma.ExamSessionsUncheckedCreateWithoutSession_subjects_session_id_relInput>;
    connectOrCreate?: Prisma.ExamSessionsCreateOrConnectWithoutSession_subjects_session_id_relInput;
    upsert?: Prisma.ExamSessionsUpsertWithoutSession_subjects_session_id_relInput;
    connect?: Prisma.ExamSessionsWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.ExamSessionsUpdateToOneWithWhereWithoutSession_subjects_session_id_relInput, Prisma.ExamSessionsUpdateWithoutSession_subjects_session_id_relInput>, Prisma.ExamSessionsUncheckedUpdateWithoutSession_subjects_session_id_relInput>;
};
export type ExamSessionsCreateWithoutCampaign_id_relationInput = {
    id?: string;
    code: string;
    name: string;
    start_time: Date | string;
    status: string;
    session_subjects_session_id_rel?: Prisma.SessionSubjectsCreateNestedManyWithoutSession_id_relationInput;
};
export type ExamSessionsUncheckedCreateWithoutCampaign_id_relationInput = {
    id?: string;
    code: string;
    name: string;
    start_time: Date | string;
    status: string;
    session_subjects_session_id_rel?: Prisma.SessionSubjectsUncheckedCreateNestedManyWithoutSession_id_relationInput;
};
export type ExamSessionsCreateOrConnectWithoutCampaign_id_relationInput = {
    where: Prisma.ExamSessionsWhereUniqueInput;
    create: Prisma.XOR<Prisma.ExamSessionsCreateWithoutCampaign_id_relationInput, Prisma.ExamSessionsUncheckedCreateWithoutCampaign_id_relationInput>;
};
export type ExamSessionsCreateManyCampaign_id_relationInputEnvelope = {
    data: Prisma.ExamSessionsCreateManyCampaign_id_relationInput | Prisma.ExamSessionsCreateManyCampaign_id_relationInput[];
    skipDuplicates?: boolean;
};
export type ExamSessionsUpsertWithWhereUniqueWithoutCampaign_id_relationInput = {
    where: Prisma.ExamSessionsWhereUniqueInput;
    update: Prisma.XOR<Prisma.ExamSessionsUpdateWithoutCampaign_id_relationInput, Prisma.ExamSessionsUncheckedUpdateWithoutCampaign_id_relationInput>;
    create: Prisma.XOR<Prisma.ExamSessionsCreateWithoutCampaign_id_relationInput, Prisma.ExamSessionsUncheckedCreateWithoutCampaign_id_relationInput>;
};
export type ExamSessionsUpdateWithWhereUniqueWithoutCampaign_id_relationInput = {
    where: Prisma.ExamSessionsWhereUniqueInput;
    data: Prisma.XOR<Prisma.ExamSessionsUpdateWithoutCampaign_id_relationInput, Prisma.ExamSessionsUncheckedUpdateWithoutCampaign_id_relationInput>;
};
export type ExamSessionsUpdateManyWithWhereWithoutCampaign_id_relationInput = {
    where: Prisma.ExamSessionsScalarWhereInput;
    data: Prisma.XOR<Prisma.ExamSessionsUpdateManyMutationInput, Prisma.ExamSessionsUncheckedUpdateManyWithoutCampaign_id_relationInput>;
};
export type ExamSessionsScalarWhereInput = {
    AND?: Prisma.ExamSessionsScalarWhereInput | Prisma.ExamSessionsScalarWhereInput[];
    OR?: Prisma.ExamSessionsScalarWhereInput[];
    NOT?: Prisma.ExamSessionsScalarWhereInput | Prisma.ExamSessionsScalarWhereInput[];
    id?: Prisma.UuidFilter<"ExamSessions"> | string;
    campaign_id?: Prisma.UuidFilter<"ExamSessions"> | string;
    code?: Prisma.StringFilter<"ExamSessions"> | string;
    name?: Prisma.StringFilter<"ExamSessions"> | string;
    start_time?: Prisma.DateTimeFilter<"ExamSessions"> | Date | string;
    status?: Prisma.StringFilter<"ExamSessions"> | string;
};
export type ExamSessionsCreateWithoutSession_subjects_session_id_relInput = {
    id?: string;
    code: string;
    name: string;
    start_time: Date | string;
    status: string;
    campaign_id_relation: Prisma.ExamCampaignsCreateNestedOneWithoutExam_sessions_campaign_id_relInput;
};
export type ExamSessionsUncheckedCreateWithoutSession_subjects_session_id_relInput = {
    id?: string;
    campaign_id: string;
    code: string;
    name: string;
    start_time: Date | string;
    status: string;
};
export type ExamSessionsCreateOrConnectWithoutSession_subjects_session_id_relInput = {
    where: Prisma.ExamSessionsWhereUniqueInput;
    create: Prisma.XOR<Prisma.ExamSessionsCreateWithoutSession_subjects_session_id_relInput, Prisma.ExamSessionsUncheckedCreateWithoutSession_subjects_session_id_relInput>;
};
export type ExamSessionsUpsertWithoutSession_subjects_session_id_relInput = {
    update: Prisma.XOR<Prisma.ExamSessionsUpdateWithoutSession_subjects_session_id_relInput, Prisma.ExamSessionsUncheckedUpdateWithoutSession_subjects_session_id_relInput>;
    create: Prisma.XOR<Prisma.ExamSessionsCreateWithoutSession_subjects_session_id_relInput, Prisma.ExamSessionsUncheckedCreateWithoutSession_subjects_session_id_relInput>;
    where?: Prisma.ExamSessionsWhereInput;
};
export type ExamSessionsUpdateToOneWithWhereWithoutSession_subjects_session_id_relInput = {
    where?: Prisma.ExamSessionsWhereInput;
    data: Prisma.XOR<Prisma.ExamSessionsUpdateWithoutSession_subjects_session_id_relInput, Prisma.ExamSessionsUncheckedUpdateWithoutSession_subjects_session_id_relInput>;
};
export type ExamSessionsUpdateWithoutSession_subjects_session_id_relInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    start_time?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    campaign_id_relation?: Prisma.ExamCampaignsUpdateOneRequiredWithoutExam_sessions_campaign_id_relNestedInput;
};
export type ExamSessionsUncheckedUpdateWithoutSession_subjects_session_id_relInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    campaign_id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    start_time?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type ExamSessionsCreateManyCampaign_id_relationInput = {
    id?: string;
    code: string;
    name: string;
    start_time: Date | string;
    status: string;
};
export type ExamSessionsUpdateWithoutCampaign_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    start_time?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    session_subjects_session_id_rel?: Prisma.SessionSubjectsUpdateManyWithoutSession_id_relationNestedInput;
};
export type ExamSessionsUncheckedUpdateWithoutCampaign_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    start_time?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    session_subjects_session_id_rel?: Prisma.SessionSubjectsUncheckedUpdateManyWithoutSession_id_relationNestedInput;
};
export type ExamSessionsUncheckedUpdateManyWithoutCampaign_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    start_time?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type ExamSessionsCountOutputType = {
    session_subjects_session_id_rel: number;
};
export type ExamSessionsCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    session_subjects_session_id_rel?: boolean | ExamSessionsCountOutputTypeCountSession_subjects_session_id_relArgs;
};
export type ExamSessionsCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ExamSessionsCountOutputTypeSelect<ExtArgs> | null;
};
export type ExamSessionsCountOutputTypeCountSession_subjects_session_id_relArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SessionSubjectsWhereInput;
};
export type ExamSessionsSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    campaign_id?: boolean;
    code?: boolean;
    name?: boolean;
    start_time?: boolean;
    status?: boolean;
    campaign_id_relation?: boolean | Prisma.ExamCampaignsDefaultArgs<ExtArgs>;
    session_subjects_session_id_rel?: boolean | Prisma.ExamSessions$session_subjects_session_id_relArgs<ExtArgs>;
    _count?: boolean | Prisma.ExamSessionsCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["examSessions"]>;
export type ExamSessionsSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    campaign_id?: boolean;
    code?: boolean;
    name?: boolean;
    start_time?: boolean;
    status?: boolean;
    campaign_id_relation?: boolean | Prisma.ExamCampaignsDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["examSessions"]>;
export type ExamSessionsSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    campaign_id?: boolean;
    code?: boolean;
    name?: boolean;
    start_time?: boolean;
    status?: boolean;
    campaign_id_relation?: boolean | Prisma.ExamCampaignsDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["examSessions"]>;
export type ExamSessionsSelectScalar = {
    id?: boolean;
    campaign_id?: boolean;
    code?: boolean;
    name?: boolean;
    start_time?: boolean;
    status?: boolean;
};
export type ExamSessionsOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "campaign_id" | "code" | "name" | "start_time" | "status", ExtArgs["result"]["examSessions"]>;
export type ExamSessionsInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    campaign_id_relation?: boolean | Prisma.ExamCampaignsDefaultArgs<ExtArgs>;
    session_subjects_session_id_rel?: boolean | Prisma.ExamSessions$session_subjects_session_id_relArgs<ExtArgs>;
    _count?: boolean | Prisma.ExamSessionsCountOutputTypeDefaultArgs<ExtArgs>;
};
export type ExamSessionsIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    campaign_id_relation?: boolean | Prisma.ExamCampaignsDefaultArgs<ExtArgs>;
};
export type ExamSessionsIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    campaign_id_relation?: boolean | Prisma.ExamCampaignsDefaultArgs<ExtArgs>;
};
export type $ExamSessionsPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "ExamSessions";
    objects: {
        campaign_id_relation: Prisma.$ExamCampaignsPayload<ExtArgs>;
        session_subjects_session_id_rel: Prisma.$SessionSubjectsPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        campaign_id: string;
        code: string;
        name: string;
        start_time: Date;
        status: string;
    }, ExtArgs["result"]["examSessions"]>;
    composites: {};
};
export type ExamSessionsGetPayload<S extends boolean | null | undefined | ExamSessionsDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$ExamSessionsPayload, S>;
export type ExamSessionsCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<ExamSessionsFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: ExamSessionsCountAggregateInputType | true;
};
export interface ExamSessionsDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['ExamSessions'];
        meta: {
            name: 'ExamSessions';
        };
    };
    findUnique<T extends ExamSessionsFindUniqueArgs>(args: Prisma.SelectSubset<T, ExamSessionsFindUniqueArgs<ExtArgs>>): Prisma.Prisma__ExamSessionsClient<runtime.Types.Result.GetResult<Prisma.$ExamSessionsPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends ExamSessionsFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, ExamSessionsFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__ExamSessionsClient<runtime.Types.Result.GetResult<Prisma.$ExamSessionsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends ExamSessionsFindFirstArgs>(args?: Prisma.SelectSubset<T, ExamSessionsFindFirstArgs<ExtArgs>>): Prisma.Prisma__ExamSessionsClient<runtime.Types.Result.GetResult<Prisma.$ExamSessionsPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends ExamSessionsFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, ExamSessionsFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__ExamSessionsClient<runtime.Types.Result.GetResult<Prisma.$ExamSessionsPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends ExamSessionsFindManyArgs>(args?: Prisma.SelectSubset<T, ExamSessionsFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ExamSessionsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends ExamSessionsCreateArgs>(args: Prisma.SelectSubset<T, ExamSessionsCreateArgs<ExtArgs>>): Prisma.Prisma__ExamSessionsClient<runtime.Types.Result.GetResult<Prisma.$ExamSessionsPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends ExamSessionsCreateManyArgs>(args?: Prisma.SelectSubset<T, ExamSessionsCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends ExamSessionsCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, ExamSessionsCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ExamSessionsPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends ExamSessionsDeleteArgs>(args: Prisma.SelectSubset<T, ExamSessionsDeleteArgs<ExtArgs>>): Prisma.Prisma__ExamSessionsClient<runtime.Types.Result.GetResult<Prisma.$ExamSessionsPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends ExamSessionsUpdateArgs>(args: Prisma.SelectSubset<T, ExamSessionsUpdateArgs<ExtArgs>>): Prisma.Prisma__ExamSessionsClient<runtime.Types.Result.GetResult<Prisma.$ExamSessionsPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends ExamSessionsDeleteManyArgs>(args?: Prisma.SelectSubset<T, ExamSessionsDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends ExamSessionsUpdateManyArgs>(args: Prisma.SelectSubset<T, ExamSessionsUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends ExamSessionsUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, ExamSessionsUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ExamSessionsPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends ExamSessionsUpsertArgs>(args: Prisma.SelectSubset<T, ExamSessionsUpsertArgs<ExtArgs>>): Prisma.Prisma__ExamSessionsClient<runtime.Types.Result.GetResult<Prisma.$ExamSessionsPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends ExamSessionsCountArgs>(args?: Prisma.Subset<T, ExamSessionsCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], ExamSessionsCountAggregateOutputType> : number>;
    aggregate<T extends ExamSessionsAggregateArgs>(args: Prisma.Subset<T, ExamSessionsAggregateArgs>): Prisma.PrismaPromise<GetExamSessionsAggregateType<T>>;
    groupBy<T extends ExamSessionsGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: ExamSessionsGroupByArgs['orderBy'];
    } : {
        orderBy?: ExamSessionsGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, ExamSessionsGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetExamSessionsGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: ExamSessionsFieldRefs;
}
export interface Prisma__ExamSessionsClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    campaign_id_relation<T extends Prisma.ExamCampaignsDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.ExamCampaignsDefaultArgs<ExtArgs>>): Prisma.Prisma__ExamCampaignsClient<runtime.Types.Result.GetResult<Prisma.$ExamCampaignsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    session_subjects_session_id_rel<T extends Prisma.ExamSessions$session_subjects_session_id_relArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.ExamSessions$session_subjects_session_id_relArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SessionSubjectsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface ExamSessionsFieldRefs {
    readonly id: Prisma.FieldRef<"ExamSessions", 'String'>;
    readonly campaign_id: Prisma.FieldRef<"ExamSessions", 'String'>;
    readonly code: Prisma.FieldRef<"ExamSessions", 'String'>;
    readonly name: Prisma.FieldRef<"ExamSessions", 'String'>;
    readonly start_time: Prisma.FieldRef<"ExamSessions", 'DateTime'>;
    readonly status: Prisma.FieldRef<"ExamSessions", 'String'>;
}
export type ExamSessionsFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ExamSessionsSelect<ExtArgs> | null;
    omit?: Prisma.ExamSessionsOmit<ExtArgs> | null;
    include?: Prisma.ExamSessionsInclude<ExtArgs> | null;
    where: Prisma.ExamSessionsWhereUniqueInput;
};
export type ExamSessionsFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ExamSessionsSelect<ExtArgs> | null;
    omit?: Prisma.ExamSessionsOmit<ExtArgs> | null;
    include?: Prisma.ExamSessionsInclude<ExtArgs> | null;
    where: Prisma.ExamSessionsWhereUniqueInput;
};
export type ExamSessionsFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type ExamSessionsFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type ExamSessionsFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type ExamSessionsCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ExamSessionsSelect<ExtArgs> | null;
    omit?: Prisma.ExamSessionsOmit<ExtArgs> | null;
    include?: Prisma.ExamSessionsInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ExamSessionsCreateInput, Prisma.ExamSessionsUncheckedCreateInput>;
};
export type ExamSessionsCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.ExamSessionsCreateManyInput | Prisma.ExamSessionsCreateManyInput[];
    skipDuplicates?: boolean;
};
export type ExamSessionsCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ExamSessionsSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.ExamSessionsOmit<ExtArgs> | null;
    data: Prisma.ExamSessionsCreateManyInput | Prisma.ExamSessionsCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.ExamSessionsIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type ExamSessionsUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ExamSessionsSelect<ExtArgs> | null;
    omit?: Prisma.ExamSessionsOmit<ExtArgs> | null;
    include?: Prisma.ExamSessionsInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ExamSessionsUpdateInput, Prisma.ExamSessionsUncheckedUpdateInput>;
    where: Prisma.ExamSessionsWhereUniqueInput;
};
export type ExamSessionsUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.ExamSessionsUpdateManyMutationInput, Prisma.ExamSessionsUncheckedUpdateManyInput>;
    where?: Prisma.ExamSessionsWhereInput;
    limit?: number;
};
export type ExamSessionsUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ExamSessionsSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.ExamSessionsOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ExamSessionsUpdateManyMutationInput, Prisma.ExamSessionsUncheckedUpdateManyInput>;
    where?: Prisma.ExamSessionsWhereInput;
    limit?: number;
    include?: Prisma.ExamSessionsIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type ExamSessionsUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ExamSessionsSelect<ExtArgs> | null;
    omit?: Prisma.ExamSessionsOmit<ExtArgs> | null;
    include?: Prisma.ExamSessionsInclude<ExtArgs> | null;
    where: Prisma.ExamSessionsWhereUniqueInput;
    create: Prisma.XOR<Prisma.ExamSessionsCreateInput, Prisma.ExamSessionsUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.ExamSessionsUpdateInput, Prisma.ExamSessionsUncheckedUpdateInput>;
};
export type ExamSessionsDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ExamSessionsSelect<ExtArgs> | null;
    omit?: Prisma.ExamSessionsOmit<ExtArgs> | null;
    include?: Prisma.ExamSessionsInclude<ExtArgs> | null;
    where: Prisma.ExamSessionsWhereUniqueInput;
};
export type ExamSessionsDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ExamSessionsWhereInput;
    limit?: number;
};
export type ExamSessions$session_subjects_session_id_relArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type ExamSessionsDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ExamSessionsSelect<ExtArgs> | null;
    omit?: Prisma.ExamSessionsOmit<ExtArgs> | null;
    include?: Prisma.ExamSessionsInclude<ExtArgs> | null;
};
