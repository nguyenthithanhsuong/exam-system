import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type SessionSubjectsModel = runtime.Types.Result.DefaultSelection<Prisma.$SessionSubjectsPayload>;
export type AggregateSessionSubjects = {
    _count: SessionSubjectsCountAggregateOutputType | null;
    _min: SessionSubjectsMinAggregateOutputType | null;
    _max: SessionSubjectsMaxAggregateOutputType | null;
};
export type SessionSubjectsMinAggregateOutputType = {
    id: string | null;
    session_id: string | null;
    campaign_subject_id: string | null;
    end_time: Date | null;
    status: string | null;
};
export type SessionSubjectsMaxAggregateOutputType = {
    id: string | null;
    session_id: string | null;
    campaign_subject_id: string | null;
    end_time: Date | null;
    status: string | null;
};
export type SessionSubjectsCountAggregateOutputType = {
    id: number;
    session_id: number;
    campaign_subject_id: number;
    end_time: number;
    status: number;
    _all: number;
};
export type SessionSubjectsMinAggregateInputType = {
    id?: true;
    session_id?: true;
    campaign_subject_id?: true;
    end_time?: true;
    status?: true;
};
export type SessionSubjectsMaxAggregateInputType = {
    id?: true;
    session_id?: true;
    campaign_subject_id?: true;
    end_time?: true;
    status?: true;
};
export type SessionSubjectsCountAggregateInputType = {
    id?: true;
    session_id?: true;
    campaign_subject_id?: true;
    end_time?: true;
    status?: true;
    _all?: true;
};
export type SessionSubjectsAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SessionSubjectsWhereInput;
    orderBy?: Prisma.SessionSubjectsOrderByWithRelationInput | Prisma.SessionSubjectsOrderByWithRelationInput[];
    cursor?: Prisma.SessionSubjectsWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | SessionSubjectsCountAggregateInputType;
    _min?: SessionSubjectsMinAggregateInputType;
    _max?: SessionSubjectsMaxAggregateInputType;
};
export type GetSessionSubjectsAggregateType<T extends SessionSubjectsAggregateArgs> = {
    [P in keyof T & keyof AggregateSessionSubjects]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateSessionSubjects[P]> : Prisma.GetScalarType<T[P], AggregateSessionSubjects[P]>;
};
export type SessionSubjectsGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SessionSubjectsWhereInput;
    orderBy?: Prisma.SessionSubjectsOrderByWithAggregationInput | Prisma.SessionSubjectsOrderByWithAggregationInput[];
    by: Prisma.SessionSubjectsScalarFieldEnum[] | Prisma.SessionSubjectsScalarFieldEnum;
    having?: Prisma.SessionSubjectsScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: SessionSubjectsCountAggregateInputType | true;
    _min?: SessionSubjectsMinAggregateInputType;
    _max?: SessionSubjectsMaxAggregateInputType;
};
export type SessionSubjectsGroupByOutputType = {
    id: string;
    session_id: string;
    campaign_subject_id: string;
    end_time: Date;
    status: string;
    _count: SessionSubjectsCountAggregateOutputType | null;
    _min: SessionSubjectsMinAggregateOutputType | null;
    _max: SessionSubjectsMaxAggregateOutputType | null;
};
export type GetSessionSubjectsGroupByPayload<T extends SessionSubjectsGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<SessionSubjectsGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof SessionSubjectsGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], SessionSubjectsGroupByOutputType[P]> : Prisma.GetScalarType<T[P], SessionSubjectsGroupByOutputType[P]>;
}>>;
export type SessionSubjectsWhereInput = {
    AND?: Prisma.SessionSubjectsWhereInput | Prisma.SessionSubjectsWhereInput[];
    OR?: Prisma.SessionSubjectsWhereInput[];
    NOT?: Prisma.SessionSubjectsWhereInput | Prisma.SessionSubjectsWhereInput[];
    id?: Prisma.UuidFilter<"SessionSubjects"> | string;
    session_id?: Prisma.UuidFilter<"SessionSubjects"> | string;
    campaign_subject_id?: Prisma.UuidFilter<"SessionSubjects"> | string;
    end_time?: Prisma.DateTimeFilter<"SessionSubjects"> | Date | string;
    status?: Prisma.StringFilter<"SessionSubjects"> | string;
    session_id_relation?: Prisma.XOR<Prisma.ExamSessionsScalarRelationFilter, Prisma.ExamSessionsWhereInput>;
    campaign_subject_id_relation?: Prisma.XOR<Prisma.CampaignSubjectsScalarRelationFilter, Prisma.CampaignSubjectsWhereInput>;
    session_rooms_session_subject_id_rel?: Prisma.SessionRoomsListRelationFilter;
};
export type SessionSubjectsOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    session_id?: Prisma.SortOrder;
    campaign_subject_id?: Prisma.SortOrder;
    end_time?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    session_id_relation?: Prisma.ExamSessionsOrderByWithRelationInput;
    campaign_subject_id_relation?: Prisma.CampaignSubjectsOrderByWithRelationInput;
    session_rooms_session_subject_id_rel?: Prisma.SessionRoomsOrderByRelationAggregateInput;
};
export type SessionSubjectsWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    session_id_campaign_subject_id?: Prisma.SessionSubjectsSession_idCampaign_subject_idCompoundUniqueInput;
    AND?: Prisma.SessionSubjectsWhereInput | Prisma.SessionSubjectsWhereInput[];
    OR?: Prisma.SessionSubjectsWhereInput[];
    NOT?: Prisma.SessionSubjectsWhereInput | Prisma.SessionSubjectsWhereInput[];
    session_id?: Prisma.UuidFilter<"SessionSubjects"> | string;
    campaign_subject_id?: Prisma.UuidFilter<"SessionSubjects"> | string;
    end_time?: Prisma.DateTimeFilter<"SessionSubjects"> | Date | string;
    status?: Prisma.StringFilter<"SessionSubjects"> | string;
    session_id_relation?: Prisma.XOR<Prisma.ExamSessionsScalarRelationFilter, Prisma.ExamSessionsWhereInput>;
    campaign_subject_id_relation?: Prisma.XOR<Prisma.CampaignSubjectsScalarRelationFilter, Prisma.CampaignSubjectsWhereInput>;
    session_rooms_session_subject_id_rel?: Prisma.SessionRoomsListRelationFilter;
}, "id" | "session_id_campaign_subject_id">;
export type SessionSubjectsOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    session_id?: Prisma.SortOrder;
    campaign_subject_id?: Prisma.SortOrder;
    end_time?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    _count?: Prisma.SessionSubjectsCountOrderByAggregateInput;
    _max?: Prisma.SessionSubjectsMaxOrderByAggregateInput;
    _min?: Prisma.SessionSubjectsMinOrderByAggregateInput;
};
export type SessionSubjectsScalarWhereWithAggregatesInput = {
    AND?: Prisma.SessionSubjectsScalarWhereWithAggregatesInput | Prisma.SessionSubjectsScalarWhereWithAggregatesInput[];
    OR?: Prisma.SessionSubjectsScalarWhereWithAggregatesInput[];
    NOT?: Prisma.SessionSubjectsScalarWhereWithAggregatesInput | Prisma.SessionSubjectsScalarWhereWithAggregatesInput[];
    id?: Prisma.UuidWithAggregatesFilter<"SessionSubjects"> | string;
    session_id?: Prisma.UuidWithAggregatesFilter<"SessionSubjects"> | string;
    campaign_subject_id?: Prisma.UuidWithAggregatesFilter<"SessionSubjects"> | string;
    end_time?: Prisma.DateTimeWithAggregatesFilter<"SessionSubjects"> | Date | string;
    status?: Prisma.StringWithAggregatesFilter<"SessionSubjects"> | string;
};
export type SessionSubjectsCreateInput = {
    id?: string;
    end_time: Date | string;
    status: string;
    session_id_relation: Prisma.ExamSessionsCreateNestedOneWithoutSession_subjects_session_id_relInput;
    campaign_subject_id_relation: Prisma.CampaignSubjectsCreateNestedOneWithoutSession_subjects_campaign_subject_id_relInput;
    session_rooms_session_subject_id_rel?: Prisma.SessionRoomsCreateNestedManyWithoutSession_subject_id_relationInput;
};
export type SessionSubjectsUncheckedCreateInput = {
    id?: string;
    session_id: string;
    campaign_subject_id: string;
    end_time: Date | string;
    status: string;
    session_rooms_session_subject_id_rel?: Prisma.SessionRoomsUncheckedCreateNestedManyWithoutSession_subject_id_relationInput;
};
export type SessionSubjectsUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    end_time?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    session_id_relation?: Prisma.ExamSessionsUpdateOneRequiredWithoutSession_subjects_session_id_relNestedInput;
    campaign_subject_id_relation?: Prisma.CampaignSubjectsUpdateOneRequiredWithoutSession_subjects_campaign_subject_id_relNestedInput;
    session_rooms_session_subject_id_rel?: Prisma.SessionRoomsUpdateManyWithoutSession_subject_id_relationNestedInput;
};
export type SessionSubjectsUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    session_id?: Prisma.StringFieldUpdateOperationsInput | string;
    campaign_subject_id?: Prisma.StringFieldUpdateOperationsInput | string;
    end_time?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    session_rooms_session_subject_id_rel?: Prisma.SessionRoomsUncheckedUpdateManyWithoutSession_subject_id_relationNestedInput;
};
export type SessionSubjectsCreateManyInput = {
    id?: string;
    session_id: string;
    campaign_subject_id: string;
    end_time: Date | string;
    status: string;
};
export type SessionSubjectsUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    end_time?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type SessionSubjectsUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    session_id?: Prisma.StringFieldUpdateOperationsInput | string;
    campaign_subject_id?: Prisma.StringFieldUpdateOperationsInput | string;
    end_time?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type SessionSubjectsListRelationFilter = {
    every?: Prisma.SessionSubjectsWhereInput;
    some?: Prisma.SessionSubjectsWhereInput;
    none?: Prisma.SessionSubjectsWhereInput;
};
export type SessionSubjectsOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type SessionSubjectsSession_idCampaign_subject_idCompoundUniqueInput = {
    session_id: string;
    campaign_subject_id: string;
};
export type SessionSubjectsCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    session_id?: Prisma.SortOrder;
    campaign_subject_id?: Prisma.SortOrder;
    end_time?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
};
export type SessionSubjectsMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    session_id?: Prisma.SortOrder;
    campaign_subject_id?: Prisma.SortOrder;
    end_time?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
};
export type SessionSubjectsMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    session_id?: Prisma.SortOrder;
    campaign_subject_id?: Prisma.SortOrder;
    end_time?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
};
export type SessionSubjectsScalarRelationFilter = {
    is?: Prisma.SessionSubjectsWhereInput;
    isNot?: Prisma.SessionSubjectsWhereInput;
};
export type SessionSubjectsCreateNestedManyWithoutCampaign_subject_id_relationInput = {
    create?: Prisma.XOR<Prisma.SessionSubjectsCreateWithoutCampaign_subject_id_relationInput, Prisma.SessionSubjectsUncheckedCreateWithoutCampaign_subject_id_relationInput> | Prisma.SessionSubjectsCreateWithoutCampaign_subject_id_relationInput[] | Prisma.SessionSubjectsUncheckedCreateWithoutCampaign_subject_id_relationInput[];
    connectOrCreate?: Prisma.SessionSubjectsCreateOrConnectWithoutCampaign_subject_id_relationInput | Prisma.SessionSubjectsCreateOrConnectWithoutCampaign_subject_id_relationInput[];
    createMany?: Prisma.SessionSubjectsCreateManyCampaign_subject_id_relationInputEnvelope;
    connect?: Prisma.SessionSubjectsWhereUniqueInput | Prisma.SessionSubjectsWhereUniqueInput[];
};
export type SessionSubjectsUncheckedCreateNestedManyWithoutCampaign_subject_id_relationInput = {
    create?: Prisma.XOR<Prisma.SessionSubjectsCreateWithoutCampaign_subject_id_relationInput, Prisma.SessionSubjectsUncheckedCreateWithoutCampaign_subject_id_relationInput> | Prisma.SessionSubjectsCreateWithoutCampaign_subject_id_relationInput[] | Prisma.SessionSubjectsUncheckedCreateWithoutCampaign_subject_id_relationInput[];
    connectOrCreate?: Prisma.SessionSubjectsCreateOrConnectWithoutCampaign_subject_id_relationInput | Prisma.SessionSubjectsCreateOrConnectWithoutCampaign_subject_id_relationInput[];
    createMany?: Prisma.SessionSubjectsCreateManyCampaign_subject_id_relationInputEnvelope;
    connect?: Prisma.SessionSubjectsWhereUniqueInput | Prisma.SessionSubjectsWhereUniqueInput[];
};
export type SessionSubjectsUpdateManyWithoutCampaign_subject_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.SessionSubjectsCreateWithoutCampaign_subject_id_relationInput, Prisma.SessionSubjectsUncheckedCreateWithoutCampaign_subject_id_relationInput> | Prisma.SessionSubjectsCreateWithoutCampaign_subject_id_relationInput[] | Prisma.SessionSubjectsUncheckedCreateWithoutCampaign_subject_id_relationInput[];
    connectOrCreate?: Prisma.SessionSubjectsCreateOrConnectWithoutCampaign_subject_id_relationInput | Prisma.SessionSubjectsCreateOrConnectWithoutCampaign_subject_id_relationInput[];
    upsert?: Prisma.SessionSubjectsUpsertWithWhereUniqueWithoutCampaign_subject_id_relationInput | Prisma.SessionSubjectsUpsertWithWhereUniqueWithoutCampaign_subject_id_relationInput[];
    createMany?: Prisma.SessionSubjectsCreateManyCampaign_subject_id_relationInputEnvelope;
    set?: Prisma.SessionSubjectsWhereUniqueInput | Prisma.SessionSubjectsWhereUniqueInput[];
    disconnect?: Prisma.SessionSubjectsWhereUniqueInput | Prisma.SessionSubjectsWhereUniqueInput[];
    delete?: Prisma.SessionSubjectsWhereUniqueInput | Prisma.SessionSubjectsWhereUniqueInput[];
    connect?: Prisma.SessionSubjectsWhereUniqueInput | Prisma.SessionSubjectsWhereUniqueInput[];
    update?: Prisma.SessionSubjectsUpdateWithWhereUniqueWithoutCampaign_subject_id_relationInput | Prisma.SessionSubjectsUpdateWithWhereUniqueWithoutCampaign_subject_id_relationInput[];
    updateMany?: Prisma.SessionSubjectsUpdateManyWithWhereWithoutCampaign_subject_id_relationInput | Prisma.SessionSubjectsUpdateManyWithWhereWithoutCampaign_subject_id_relationInput[];
    deleteMany?: Prisma.SessionSubjectsScalarWhereInput | Prisma.SessionSubjectsScalarWhereInput[];
};
export type SessionSubjectsUncheckedUpdateManyWithoutCampaign_subject_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.SessionSubjectsCreateWithoutCampaign_subject_id_relationInput, Prisma.SessionSubjectsUncheckedCreateWithoutCampaign_subject_id_relationInput> | Prisma.SessionSubjectsCreateWithoutCampaign_subject_id_relationInput[] | Prisma.SessionSubjectsUncheckedCreateWithoutCampaign_subject_id_relationInput[];
    connectOrCreate?: Prisma.SessionSubjectsCreateOrConnectWithoutCampaign_subject_id_relationInput | Prisma.SessionSubjectsCreateOrConnectWithoutCampaign_subject_id_relationInput[];
    upsert?: Prisma.SessionSubjectsUpsertWithWhereUniqueWithoutCampaign_subject_id_relationInput | Prisma.SessionSubjectsUpsertWithWhereUniqueWithoutCampaign_subject_id_relationInput[];
    createMany?: Prisma.SessionSubjectsCreateManyCampaign_subject_id_relationInputEnvelope;
    set?: Prisma.SessionSubjectsWhereUniqueInput | Prisma.SessionSubjectsWhereUniqueInput[];
    disconnect?: Prisma.SessionSubjectsWhereUniqueInput | Prisma.SessionSubjectsWhereUniqueInput[];
    delete?: Prisma.SessionSubjectsWhereUniqueInput | Prisma.SessionSubjectsWhereUniqueInput[];
    connect?: Prisma.SessionSubjectsWhereUniqueInput | Prisma.SessionSubjectsWhereUniqueInput[];
    update?: Prisma.SessionSubjectsUpdateWithWhereUniqueWithoutCampaign_subject_id_relationInput | Prisma.SessionSubjectsUpdateWithWhereUniqueWithoutCampaign_subject_id_relationInput[];
    updateMany?: Prisma.SessionSubjectsUpdateManyWithWhereWithoutCampaign_subject_id_relationInput | Prisma.SessionSubjectsUpdateManyWithWhereWithoutCampaign_subject_id_relationInput[];
    deleteMany?: Prisma.SessionSubjectsScalarWhereInput | Prisma.SessionSubjectsScalarWhereInput[];
};
export type SessionSubjectsCreateNestedManyWithoutSession_id_relationInput = {
    create?: Prisma.XOR<Prisma.SessionSubjectsCreateWithoutSession_id_relationInput, Prisma.SessionSubjectsUncheckedCreateWithoutSession_id_relationInput> | Prisma.SessionSubjectsCreateWithoutSession_id_relationInput[] | Prisma.SessionSubjectsUncheckedCreateWithoutSession_id_relationInput[];
    connectOrCreate?: Prisma.SessionSubjectsCreateOrConnectWithoutSession_id_relationInput | Prisma.SessionSubjectsCreateOrConnectWithoutSession_id_relationInput[];
    createMany?: Prisma.SessionSubjectsCreateManySession_id_relationInputEnvelope;
    connect?: Prisma.SessionSubjectsWhereUniqueInput | Prisma.SessionSubjectsWhereUniqueInput[];
};
export type SessionSubjectsUncheckedCreateNestedManyWithoutSession_id_relationInput = {
    create?: Prisma.XOR<Prisma.SessionSubjectsCreateWithoutSession_id_relationInput, Prisma.SessionSubjectsUncheckedCreateWithoutSession_id_relationInput> | Prisma.SessionSubjectsCreateWithoutSession_id_relationInput[] | Prisma.SessionSubjectsUncheckedCreateWithoutSession_id_relationInput[];
    connectOrCreate?: Prisma.SessionSubjectsCreateOrConnectWithoutSession_id_relationInput | Prisma.SessionSubjectsCreateOrConnectWithoutSession_id_relationInput[];
    createMany?: Prisma.SessionSubjectsCreateManySession_id_relationInputEnvelope;
    connect?: Prisma.SessionSubjectsWhereUniqueInput | Prisma.SessionSubjectsWhereUniqueInput[];
};
export type SessionSubjectsUpdateManyWithoutSession_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.SessionSubjectsCreateWithoutSession_id_relationInput, Prisma.SessionSubjectsUncheckedCreateWithoutSession_id_relationInput> | Prisma.SessionSubjectsCreateWithoutSession_id_relationInput[] | Prisma.SessionSubjectsUncheckedCreateWithoutSession_id_relationInput[];
    connectOrCreate?: Prisma.SessionSubjectsCreateOrConnectWithoutSession_id_relationInput | Prisma.SessionSubjectsCreateOrConnectWithoutSession_id_relationInput[];
    upsert?: Prisma.SessionSubjectsUpsertWithWhereUniqueWithoutSession_id_relationInput | Prisma.SessionSubjectsUpsertWithWhereUniqueWithoutSession_id_relationInput[];
    createMany?: Prisma.SessionSubjectsCreateManySession_id_relationInputEnvelope;
    set?: Prisma.SessionSubjectsWhereUniqueInput | Prisma.SessionSubjectsWhereUniqueInput[];
    disconnect?: Prisma.SessionSubjectsWhereUniqueInput | Prisma.SessionSubjectsWhereUniqueInput[];
    delete?: Prisma.SessionSubjectsWhereUniqueInput | Prisma.SessionSubjectsWhereUniqueInput[];
    connect?: Prisma.SessionSubjectsWhereUniqueInput | Prisma.SessionSubjectsWhereUniqueInput[];
    update?: Prisma.SessionSubjectsUpdateWithWhereUniqueWithoutSession_id_relationInput | Prisma.SessionSubjectsUpdateWithWhereUniqueWithoutSession_id_relationInput[];
    updateMany?: Prisma.SessionSubjectsUpdateManyWithWhereWithoutSession_id_relationInput | Prisma.SessionSubjectsUpdateManyWithWhereWithoutSession_id_relationInput[];
    deleteMany?: Prisma.SessionSubjectsScalarWhereInput | Prisma.SessionSubjectsScalarWhereInput[];
};
export type SessionSubjectsUncheckedUpdateManyWithoutSession_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.SessionSubjectsCreateWithoutSession_id_relationInput, Prisma.SessionSubjectsUncheckedCreateWithoutSession_id_relationInput> | Prisma.SessionSubjectsCreateWithoutSession_id_relationInput[] | Prisma.SessionSubjectsUncheckedCreateWithoutSession_id_relationInput[];
    connectOrCreate?: Prisma.SessionSubjectsCreateOrConnectWithoutSession_id_relationInput | Prisma.SessionSubjectsCreateOrConnectWithoutSession_id_relationInput[];
    upsert?: Prisma.SessionSubjectsUpsertWithWhereUniqueWithoutSession_id_relationInput | Prisma.SessionSubjectsUpsertWithWhereUniqueWithoutSession_id_relationInput[];
    createMany?: Prisma.SessionSubjectsCreateManySession_id_relationInputEnvelope;
    set?: Prisma.SessionSubjectsWhereUniqueInput | Prisma.SessionSubjectsWhereUniqueInput[];
    disconnect?: Prisma.SessionSubjectsWhereUniqueInput | Prisma.SessionSubjectsWhereUniqueInput[];
    delete?: Prisma.SessionSubjectsWhereUniqueInput | Prisma.SessionSubjectsWhereUniqueInput[];
    connect?: Prisma.SessionSubjectsWhereUniqueInput | Prisma.SessionSubjectsWhereUniqueInput[];
    update?: Prisma.SessionSubjectsUpdateWithWhereUniqueWithoutSession_id_relationInput | Prisma.SessionSubjectsUpdateWithWhereUniqueWithoutSession_id_relationInput[];
    updateMany?: Prisma.SessionSubjectsUpdateManyWithWhereWithoutSession_id_relationInput | Prisma.SessionSubjectsUpdateManyWithWhereWithoutSession_id_relationInput[];
    deleteMany?: Prisma.SessionSubjectsScalarWhereInput | Prisma.SessionSubjectsScalarWhereInput[];
};
export type SessionSubjectsCreateNestedOneWithoutSession_rooms_session_subject_id_relInput = {
    create?: Prisma.XOR<Prisma.SessionSubjectsCreateWithoutSession_rooms_session_subject_id_relInput, Prisma.SessionSubjectsUncheckedCreateWithoutSession_rooms_session_subject_id_relInput>;
    connectOrCreate?: Prisma.SessionSubjectsCreateOrConnectWithoutSession_rooms_session_subject_id_relInput;
    connect?: Prisma.SessionSubjectsWhereUniqueInput;
};
export type SessionSubjectsUpdateOneRequiredWithoutSession_rooms_session_subject_id_relNestedInput = {
    create?: Prisma.XOR<Prisma.SessionSubjectsCreateWithoutSession_rooms_session_subject_id_relInput, Prisma.SessionSubjectsUncheckedCreateWithoutSession_rooms_session_subject_id_relInput>;
    connectOrCreate?: Prisma.SessionSubjectsCreateOrConnectWithoutSession_rooms_session_subject_id_relInput;
    upsert?: Prisma.SessionSubjectsUpsertWithoutSession_rooms_session_subject_id_relInput;
    connect?: Prisma.SessionSubjectsWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.SessionSubjectsUpdateToOneWithWhereWithoutSession_rooms_session_subject_id_relInput, Prisma.SessionSubjectsUpdateWithoutSession_rooms_session_subject_id_relInput>, Prisma.SessionSubjectsUncheckedUpdateWithoutSession_rooms_session_subject_id_relInput>;
};
export type SessionSubjectsCreateWithoutCampaign_subject_id_relationInput = {
    id?: string;
    end_time: Date | string;
    status: string;
    session_id_relation: Prisma.ExamSessionsCreateNestedOneWithoutSession_subjects_session_id_relInput;
    session_rooms_session_subject_id_rel?: Prisma.SessionRoomsCreateNestedManyWithoutSession_subject_id_relationInput;
};
export type SessionSubjectsUncheckedCreateWithoutCampaign_subject_id_relationInput = {
    id?: string;
    session_id: string;
    end_time: Date | string;
    status: string;
    session_rooms_session_subject_id_rel?: Prisma.SessionRoomsUncheckedCreateNestedManyWithoutSession_subject_id_relationInput;
};
export type SessionSubjectsCreateOrConnectWithoutCampaign_subject_id_relationInput = {
    where: Prisma.SessionSubjectsWhereUniqueInput;
    create: Prisma.XOR<Prisma.SessionSubjectsCreateWithoutCampaign_subject_id_relationInput, Prisma.SessionSubjectsUncheckedCreateWithoutCampaign_subject_id_relationInput>;
};
export type SessionSubjectsCreateManyCampaign_subject_id_relationInputEnvelope = {
    data: Prisma.SessionSubjectsCreateManyCampaign_subject_id_relationInput | Prisma.SessionSubjectsCreateManyCampaign_subject_id_relationInput[];
    skipDuplicates?: boolean;
};
export type SessionSubjectsUpsertWithWhereUniqueWithoutCampaign_subject_id_relationInput = {
    where: Prisma.SessionSubjectsWhereUniqueInput;
    update: Prisma.XOR<Prisma.SessionSubjectsUpdateWithoutCampaign_subject_id_relationInput, Prisma.SessionSubjectsUncheckedUpdateWithoutCampaign_subject_id_relationInput>;
    create: Prisma.XOR<Prisma.SessionSubjectsCreateWithoutCampaign_subject_id_relationInput, Prisma.SessionSubjectsUncheckedCreateWithoutCampaign_subject_id_relationInput>;
};
export type SessionSubjectsUpdateWithWhereUniqueWithoutCampaign_subject_id_relationInput = {
    where: Prisma.SessionSubjectsWhereUniqueInput;
    data: Prisma.XOR<Prisma.SessionSubjectsUpdateWithoutCampaign_subject_id_relationInput, Prisma.SessionSubjectsUncheckedUpdateWithoutCampaign_subject_id_relationInput>;
};
export type SessionSubjectsUpdateManyWithWhereWithoutCampaign_subject_id_relationInput = {
    where: Prisma.SessionSubjectsScalarWhereInput;
    data: Prisma.XOR<Prisma.SessionSubjectsUpdateManyMutationInput, Prisma.SessionSubjectsUncheckedUpdateManyWithoutCampaign_subject_id_relationInput>;
};
export type SessionSubjectsScalarWhereInput = {
    AND?: Prisma.SessionSubjectsScalarWhereInput | Prisma.SessionSubjectsScalarWhereInput[];
    OR?: Prisma.SessionSubjectsScalarWhereInput[];
    NOT?: Prisma.SessionSubjectsScalarWhereInput | Prisma.SessionSubjectsScalarWhereInput[];
    id?: Prisma.UuidFilter<"SessionSubjects"> | string;
    session_id?: Prisma.UuidFilter<"SessionSubjects"> | string;
    campaign_subject_id?: Prisma.UuidFilter<"SessionSubjects"> | string;
    end_time?: Prisma.DateTimeFilter<"SessionSubjects"> | Date | string;
    status?: Prisma.StringFilter<"SessionSubjects"> | string;
};
export type SessionSubjectsCreateWithoutSession_id_relationInput = {
    id?: string;
    end_time: Date | string;
    status: string;
    campaign_subject_id_relation: Prisma.CampaignSubjectsCreateNestedOneWithoutSession_subjects_campaign_subject_id_relInput;
    session_rooms_session_subject_id_rel?: Prisma.SessionRoomsCreateNestedManyWithoutSession_subject_id_relationInput;
};
export type SessionSubjectsUncheckedCreateWithoutSession_id_relationInput = {
    id?: string;
    campaign_subject_id: string;
    end_time: Date | string;
    status: string;
    session_rooms_session_subject_id_rel?: Prisma.SessionRoomsUncheckedCreateNestedManyWithoutSession_subject_id_relationInput;
};
export type SessionSubjectsCreateOrConnectWithoutSession_id_relationInput = {
    where: Prisma.SessionSubjectsWhereUniqueInput;
    create: Prisma.XOR<Prisma.SessionSubjectsCreateWithoutSession_id_relationInput, Prisma.SessionSubjectsUncheckedCreateWithoutSession_id_relationInput>;
};
export type SessionSubjectsCreateManySession_id_relationInputEnvelope = {
    data: Prisma.SessionSubjectsCreateManySession_id_relationInput | Prisma.SessionSubjectsCreateManySession_id_relationInput[];
    skipDuplicates?: boolean;
};
export type SessionSubjectsUpsertWithWhereUniqueWithoutSession_id_relationInput = {
    where: Prisma.SessionSubjectsWhereUniqueInput;
    update: Prisma.XOR<Prisma.SessionSubjectsUpdateWithoutSession_id_relationInput, Prisma.SessionSubjectsUncheckedUpdateWithoutSession_id_relationInput>;
    create: Prisma.XOR<Prisma.SessionSubjectsCreateWithoutSession_id_relationInput, Prisma.SessionSubjectsUncheckedCreateWithoutSession_id_relationInput>;
};
export type SessionSubjectsUpdateWithWhereUniqueWithoutSession_id_relationInput = {
    where: Prisma.SessionSubjectsWhereUniqueInput;
    data: Prisma.XOR<Prisma.SessionSubjectsUpdateWithoutSession_id_relationInput, Prisma.SessionSubjectsUncheckedUpdateWithoutSession_id_relationInput>;
};
export type SessionSubjectsUpdateManyWithWhereWithoutSession_id_relationInput = {
    where: Prisma.SessionSubjectsScalarWhereInput;
    data: Prisma.XOR<Prisma.SessionSubjectsUpdateManyMutationInput, Prisma.SessionSubjectsUncheckedUpdateManyWithoutSession_id_relationInput>;
};
export type SessionSubjectsCreateWithoutSession_rooms_session_subject_id_relInput = {
    id?: string;
    end_time: Date | string;
    status: string;
    session_id_relation: Prisma.ExamSessionsCreateNestedOneWithoutSession_subjects_session_id_relInput;
    campaign_subject_id_relation: Prisma.CampaignSubjectsCreateNestedOneWithoutSession_subjects_campaign_subject_id_relInput;
};
export type SessionSubjectsUncheckedCreateWithoutSession_rooms_session_subject_id_relInput = {
    id?: string;
    session_id: string;
    campaign_subject_id: string;
    end_time: Date | string;
    status: string;
};
export type SessionSubjectsCreateOrConnectWithoutSession_rooms_session_subject_id_relInput = {
    where: Prisma.SessionSubjectsWhereUniqueInput;
    create: Prisma.XOR<Prisma.SessionSubjectsCreateWithoutSession_rooms_session_subject_id_relInput, Prisma.SessionSubjectsUncheckedCreateWithoutSession_rooms_session_subject_id_relInput>;
};
export type SessionSubjectsUpsertWithoutSession_rooms_session_subject_id_relInput = {
    update: Prisma.XOR<Prisma.SessionSubjectsUpdateWithoutSession_rooms_session_subject_id_relInput, Prisma.SessionSubjectsUncheckedUpdateWithoutSession_rooms_session_subject_id_relInput>;
    create: Prisma.XOR<Prisma.SessionSubjectsCreateWithoutSession_rooms_session_subject_id_relInput, Prisma.SessionSubjectsUncheckedCreateWithoutSession_rooms_session_subject_id_relInput>;
    where?: Prisma.SessionSubjectsWhereInput;
};
export type SessionSubjectsUpdateToOneWithWhereWithoutSession_rooms_session_subject_id_relInput = {
    where?: Prisma.SessionSubjectsWhereInput;
    data: Prisma.XOR<Prisma.SessionSubjectsUpdateWithoutSession_rooms_session_subject_id_relInput, Prisma.SessionSubjectsUncheckedUpdateWithoutSession_rooms_session_subject_id_relInput>;
};
export type SessionSubjectsUpdateWithoutSession_rooms_session_subject_id_relInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    end_time?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    session_id_relation?: Prisma.ExamSessionsUpdateOneRequiredWithoutSession_subjects_session_id_relNestedInput;
    campaign_subject_id_relation?: Prisma.CampaignSubjectsUpdateOneRequiredWithoutSession_subjects_campaign_subject_id_relNestedInput;
};
export type SessionSubjectsUncheckedUpdateWithoutSession_rooms_session_subject_id_relInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    session_id?: Prisma.StringFieldUpdateOperationsInput | string;
    campaign_subject_id?: Prisma.StringFieldUpdateOperationsInput | string;
    end_time?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type SessionSubjectsCreateManyCampaign_subject_id_relationInput = {
    id?: string;
    session_id: string;
    end_time: Date | string;
    status: string;
};
export type SessionSubjectsUpdateWithoutCampaign_subject_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    end_time?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    session_id_relation?: Prisma.ExamSessionsUpdateOneRequiredWithoutSession_subjects_session_id_relNestedInput;
    session_rooms_session_subject_id_rel?: Prisma.SessionRoomsUpdateManyWithoutSession_subject_id_relationNestedInput;
};
export type SessionSubjectsUncheckedUpdateWithoutCampaign_subject_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    session_id?: Prisma.StringFieldUpdateOperationsInput | string;
    end_time?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    session_rooms_session_subject_id_rel?: Prisma.SessionRoomsUncheckedUpdateManyWithoutSession_subject_id_relationNestedInput;
};
export type SessionSubjectsUncheckedUpdateManyWithoutCampaign_subject_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    session_id?: Prisma.StringFieldUpdateOperationsInput | string;
    end_time?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type SessionSubjectsCreateManySession_id_relationInput = {
    id?: string;
    campaign_subject_id: string;
    end_time: Date | string;
    status: string;
};
export type SessionSubjectsUpdateWithoutSession_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    end_time?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    campaign_subject_id_relation?: Prisma.CampaignSubjectsUpdateOneRequiredWithoutSession_subjects_campaign_subject_id_relNestedInput;
    session_rooms_session_subject_id_rel?: Prisma.SessionRoomsUpdateManyWithoutSession_subject_id_relationNestedInput;
};
export type SessionSubjectsUncheckedUpdateWithoutSession_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    campaign_subject_id?: Prisma.StringFieldUpdateOperationsInput | string;
    end_time?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    session_rooms_session_subject_id_rel?: Prisma.SessionRoomsUncheckedUpdateManyWithoutSession_subject_id_relationNestedInput;
};
export type SessionSubjectsUncheckedUpdateManyWithoutSession_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    campaign_subject_id?: Prisma.StringFieldUpdateOperationsInput | string;
    end_time?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type SessionSubjectsCountOutputType = {
    session_rooms_session_subject_id_rel: number;
};
export type SessionSubjectsCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    session_rooms_session_subject_id_rel?: boolean | SessionSubjectsCountOutputTypeCountSession_rooms_session_subject_id_relArgs;
};
export type SessionSubjectsCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SessionSubjectsCountOutputTypeSelect<ExtArgs> | null;
};
export type SessionSubjectsCountOutputTypeCountSession_rooms_session_subject_id_relArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SessionRoomsWhereInput;
};
export type SessionSubjectsSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    session_id?: boolean;
    campaign_subject_id?: boolean;
    end_time?: boolean;
    status?: boolean;
    session_id_relation?: boolean | Prisma.ExamSessionsDefaultArgs<ExtArgs>;
    campaign_subject_id_relation?: boolean | Prisma.CampaignSubjectsDefaultArgs<ExtArgs>;
    session_rooms_session_subject_id_rel?: boolean | Prisma.SessionSubjects$session_rooms_session_subject_id_relArgs<ExtArgs>;
    _count?: boolean | Prisma.SessionSubjectsCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["sessionSubjects"]>;
export type SessionSubjectsSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    session_id?: boolean;
    campaign_subject_id?: boolean;
    end_time?: boolean;
    status?: boolean;
    session_id_relation?: boolean | Prisma.ExamSessionsDefaultArgs<ExtArgs>;
    campaign_subject_id_relation?: boolean | Prisma.CampaignSubjectsDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["sessionSubjects"]>;
export type SessionSubjectsSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    session_id?: boolean;
    campaign_subject_id?: boolean;
    end_time?: boolean;
    status?: boolean;
    session_id_relation?: boolean | Prisma.ExamSessionsDefaultArgs<ExtArgs>;
    campaign_subject_id_relation?: boolean | Prisma.CampaignSubjectsDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["sessionSubjects"]>;
export type SessionSubjectsSelectScalar = {
    id?: boolean;
    session_id?: boolean;
    campaign_subject_id?: boolean;
    end_time?: boolean;
    status?: boolean;
};
export type SessionSubjectsOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "session_id" | "campaign_subject_id" | "end_time" | "status", ExtArgs["result"]["sessionSubjects"]>;
export type SessionSubjectsInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    session_id_relation?: boolean | Prisma.ExamSessionsDefaultArgs<ExtArgs>;
    campaign_subject_id_relation?: boolean | Prisma.CampaignSubjectsDefaultArgs<ExtArgs>;
    session_rooms_session_subject_id_rel?: boolean | Prisma.SessionSubjects$session_rooms_session_subject_id_relArgs<ExtArgs>;
    _count?: boolean | Prisma.SessionSubjectsCountOutputTypeDefaultArgs<ExtArgs>;
};
export type SessionSubjectsIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    session_id_relation?: boolean | Prisma.ExamSessionsDefaultArgs<ExtArgs>;
    campaign_subject_id_relation?: boolean | Prisma.CampaignSubjectsDefaultArgs<ExtArgs>;
};
export type SessionSubjectsIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    session_id_relation?: boolean | Prisma.ExamSessionsDefaultArgs<ExtArgs>;
    campaign_subject_id_relation?: boolean | Prisma.CampaignSubjectsDefaultArgs<ExtArgs>;
};
export type $SessionSubjectsPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "SessionSubjects";
    objects: {
        session_id_relation: Prisma.$ExamSessionsPayload<ExtArgs>;
        campaign_subject_id_relation: Prisma.$CampaignSubjectsPayload<ExtArgs>;
        session_rooms_session_subject_id_rel: Prisma.$SessionRoomsPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        session_id: string;
        campaign_subject_id: string;
        end_time: Date;
        status: string;
    }, ExtArgs["result"]["sessionSubjects"]>;
    composites: {};
};
export type SessionSubjectsGetPayload<S extends boolean | null | undefined | SessionSubjectsDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$SessionSubjectsPayload, S>;
export type SessionSubjectsCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<SessionSubjectsFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: SessionSubjectsCountAggregateInputType | true;
};
export interface SessionSubjectsDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['SessionSubjects'];
        meta: {
            name: 'SessionSubjects';
        };
    };
    findUnique<T extends SessionSubjectsFindUniqueArgs>(args: Prisma.SelectSubset<T, SessionSubjectsFindUniqueArgs<ExtArgs>>): Prisma.Prisma__SessionSubjectsClient<runtime.Types.Result.GetResult<Prisma.$SessionSubjectsPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends SessionSubjectsFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, SessionSubjectsFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__SessionSubjectsClient<runtime.Types.Result.GetResult<Prisma.$SessionSubjectsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends SessionSubjectsFindFirstArgs>(args?: Prisma.SelectSubset<T, SessionSubjectsFindFirstArgs<ExtArgs>>): Prisma.Prisma__SessionSubjectsClient<runtime.Types.Result.GetResult<Prisma.$SessionSubjectsPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends SessionSubjectsFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, SessionSubjectsFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__SessionSubjectsClient<runtime.Types.Result.GetResult<Prisma.$SessionSubjectsPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends SessionSubjectsFindManyArgs>(args?: Prisma.SelectSubset<T, SessionSubjectsFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SessionSubjectsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends SessionSubjectsCreateArgs>(args: Prisma.SelectSubset<T, SessionSubjectsCreateArgs<ExtArgs>>): Prisma.Prisma__SessionSubjectsClient<runtime.Types.Result.GetResult<Prisma.$SessionSubjectsPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends SessionSubjectsCreateManyArgs>(args?: Prisma.SelectSubset<T, SessionSubjectsCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends SessionSubjectsCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, SessionSubjectsCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SessionSubjectsPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends SessionSubjectsDeleteArgs>(args: Prisma.SelectSubset<T, SessionSubjectsDeleteArgs<ExtArgs>>): Prisma.Prisma__SessionSubjectsClient<runtime.Types.Result.GetResult<Prisma.$SessionSubjectsPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends SessionSubjectsUpdateArgs>(args: Prisma.SelectSubset<T, SessionSubjectsUpdateArgs<ExtArgs>>): Prisma.Prisma__SessionSubjectsClient<runtime.Types.Result.GetResult<Prisma.$SessionSubjectsPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends SessionSubjectsDeleteManyArgs>(args?: Prisma.SelectSubset<T, SessionSubjectsDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends SessionSubjectsUpdateManyArgs>(args: Prisma.SelectSubset<T, SessionSubjectsUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends SessionSubjectsUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, SessionSubjectsUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SessionSubjectsPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends SessionSubjectsUpsertArgs>(args: Prisma.SelectSubset<T, SessionSubjectsUpsertArgs<ExtArgs>>): Prisma.Prisma__SessionSubjectsClient<runtime.Types.Result.GetResult<Prisma.$SessionSubjectsPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends SessionSubjectsCountArgs>(args?: Prisma.Subset<T, SessionSubjectsCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], SessionSubjectsCountAggregateOutputType> : number>;
    aggregate<T extends SessionSubjectsAggregateArgs>(args: Prisma.Subset<T, SessionSubjectsAggregateArgs>): Prisma.PrismaPromise<GetSessionSubjectsAggregateType<T>>;
    groupBy<T extends SessionSubjectsGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: SessionSubjectsGroupByArgs['orderBy'];
    } : {
        orderBy?: SessionSubjectsGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, SessionSubjectsGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSessionSubjectsGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: SessionSubjectsFieldRefs;
}
export interface Prisma__SessionSubjectsClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    session_id_relation<T extends Prisma.ExamSessionsDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.ExamSessionsDefaultArgs<ExtArgs>>): Prisma.Prisma__ExamSessionsClient<runtime.Types.Result.GetResult<Prisma.$ExamSessionsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    campaign_subject_id_relation<T extends Prisma.CampaignSubjectsDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.CampaignSubjectsDefaultArgs<ExtArgs>>): Prisma.Prisma__CampaignSubjectsClient<runtime.Types.Result.GetResult<Prisma.$CampaignSubjectsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    session_rooms_session_subject_id_rel<T extends Prisma.SessionSubjects$session_rooms_session_subject_id_relArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.SessionSubjects$session_rooms_session_subject_id_relArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SessionRoomsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface SessionSubjectsFieldRefs {
    readonly id: Prisma.FieldRef<"SessionSubjects", 'String'>;
    readonly session_id: Prisma.FieldRef<"SessionSubjects", 'String'>;
    readonly campaign_subject_id: Prisma.FieldRef<"SessionSubjects", 'String'>;
    readonly end_time: Prisma.FieldRef<"SessionSubjects", 'DateTime'>;
    readonly status: Prisma.FieldRef<"SessionSubjects", 'String'>;
}
export type SessionSubjectsFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SessionSubjectsSelect<ExtArgs> | null;
    omit?: Prisma.SessionSubjectsOmit<ExtArgs> | null;
    include?: Prisma.SessionSubjectsInclude<ExtArgs> | null;
    where: Prisma.SessionSubjectsWhereUniqueInput;
};
export type SessionSubjectsFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SessionSubjectsSelect<ExtArgs> | null;
    omit?: Prisma.SessionSubjectsOmit<ExtArgs> | null;
    include?: Prisma.SessionSubjectsInclude<ExtArgs> | null;
    where: Prisma.SessionSubjectsWhereUniqueInput;
};
export type SessionSubjectsFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type SessionSubjectsFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type SessionSubjectsFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type SessionSubjectsCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SessionSubjectsSelect<ExtArgs> | null;
    omit?: Prisma.SessionSubjectsOmit<ExtArgs> | null;
    include?: Prisma.SessionSubjectsInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.SessionSubjectsCreateInput, Prisma.SessionSubjectsUncheckedCreateInput>;
};
export type SessionSubjectsCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.SessionSubjectsCreateManyInput | Prisma.SessionSubjectsCreateManyInput[];
    skipDuplicates?: boolean;
};
export type SessionSubjectsCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SessionSubjectsSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.SessionSubjectsOmit<ExtArgs> | null;
    data: Prisma.SessionSubjectsCreateManyInput | Prisma.SessionSubjectsCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.SessionSubjectsIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type SessionSubjectsUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SessionSubjectsSelect<ExtArgs> | null;
    omit?: Prisma.SessionSubjectsOmit<ExtArgs> | null;
    include?: Prisma.SessionSubjectsInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.SessionSubjectsUpdateInput, Prisma.SessionSubjectsUncheckedUpdateInput>;
    where: Prisma.SessionSubjectsWhereUniqueInput;
};
export type SessionSubjectsUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.SessionSubjectsUpdateManyMutationInput, Prisma.SessionSubjectsUncheckedUpdateManyInput>;
    where?: Prisma.SessionSubjectsWhereInput;
    limit?: number;
};
export type SessionSubjectsUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SessionSubjectsSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.SessionSubjectsOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.SessionSubjectsUpdateManyMutationInput, Prisma.SessionSubjectsUncheckedUpdateManyInput>;
    where?: Prisma.SessionSubjectsWhereInput;
    limit?: number;
    include?: Prisma.SessionSubjectsIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type SessionSubjectsUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SessionSubjectsSelect<ExtArgs> | null;
    omit?: Prisma.SessionSubjectsOmit<ExtArgs> | null;
    include?: Prisma.SessionSubjectsInclude<ExtArgs> | null;
    where: Prisma.SessionSubjectsWhereUniqueInput;
    create: Prisma.XOR<Prisma.SessionSubjectsCreateInput, Prisma.SessionSubjectsUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.SessionSubjectsUpdateInput, Prisma.SessionSubjectsUncheckedUpdateInput>;
};
export type SessionSubjectsDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SessionSubjectsSelect<ExtArgs> | null;
    omit?: Prisma.SessionSubjectsOmit<ExtArgs> | null;
    include?: Prisma.SessionSubjectsInclude<ExtArgs> | null;
    where: Prisma.SessionSubjectsWhereUniqueInput;
};
export type SessionSubjectsDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SessionSubjectsWhereInput;
    limit?: number;
};
export type SessionSubjects$session_rooms_session_subject_id_relArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SessionRoomsSelect<ExtArgs> | null;
    omit?: Prisma.SessionRoomsOmit<ExtArgs> | null;
    include?: Prisma.SessionRoomsInclude<ExtArgs> | null;
    where?: Prisma.SessionRoomsWhereInput;
    orderBy?: Prisma.SessionRoomsOrderByWithRelationInput | Prisma.SessionRoomsOrderByWithRelationInput[];
    cursor?: Prisma.SessionRoomsWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.SessionRoomsScalarFieldEnum | Prisma.SessionRoomsScalarFieldEnum[];
};
export type SessionSubjectsDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SessionSubjectsSelect<ExtArgs> | null;
    omit?: Prisma.SessionSubjectsOmit<ExtArgs> | null;
    include?: Prisma.SessionSubjectsInclude<ExtArgs> | null;
};
