import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type SessionRoomsModel = runtime.Types.Result.DefaultSelection<Prisma.$SessionRoomsPayload>;
export type AggregateSessionRooms = {
    _count: SessionRoomsCountAggregateOutputType | null;
    _min: SessionRoomsMinAggregateOutputType | null;
    _max: SessionRoomsMaxAggregateOutputType | null;
};
export type SessionRoomsMinAggregateOutputType = {
    id: string | null;
    session_subject_id: string | null;
    room_id: string | null;
    status: string | null;
    opened_at: Date | null;
    released_at: Date | null;
    closed_at: Date | null;
};
export type SessionRoomsMaxAggregateOutputType = {
    id: string | null;
    session_subject_id: string | null;
    room_id: string | null;
    status: string | null;
    opened_at: Date | null;
    released_at: Date | null;
    closed_at: Date | null;
};
export type SessionRoomsCountAggregateOutputType = {
    id: number;
    session_subject_id: number;
    room_id: number;
    status: number;
    opened_at: number;
    released_at: number;
    closed_at: number;
    _all: number;
};
export type SessionRoomsMinAggregateInputType = {
    id?: true;
    session_subject_id?: true;
    room_id?: true;
    status?: true;
    opened_at?: true;
    released_at?: true;
    closed_at?: true;
};
export type SessionRoomsMaxAggregateInputType = {
    id?: true;
    session_subject_id?: true;
    room_id?: true;
    status?: true;
    opened_at?: true;
    released_at?: true;
    closed_at?: true;
};
export type SessionRoomsCountAggregateInputType = {
    id?: true;
    session_subject_id?: true;
    room_id?: true;
    status?: true;
    opened_at?: true;
    released_at?: true;
    closed_at?: true;
    _all?: true;
};
export type SessionRoomsAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SessionRoomsWhereInput;
    orderBy?: Prisma.SessionRoomsOrderByWithRelationInput | Prisma.SessionRoomsOrderByWithRelationInput[];
    cursor?: Prisma.SessionRoomsWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | SessionRoomsCountAggregateInputType;
    _min?: SessionRoomsMinAggregateInputType;
    _max?: SessionRoomsMaxAggregateInputType;
};
export type GetSessionRoomsAggregateType<T extends SessionRoomsAggregateArgs> = {
    [P in keyof T & keyof AggregateSessionRooms]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateSessionRooms[P]> : Prisma.GetScalarType<T[P], AggregateSessionRooms[P]>;
};
export type SessionRoomsGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SessionRoomsWhereInput;
    orderBy?: Prisma.SessionRoomsOrderByWithAggregationInput | Prisma.SessionRoomsOrderByWithAggregationInput[];
    by: Prisma.SessionRoomsScalarFieldEnum[] | Prisma.SessionRoomsScalarFieldEnum;
    having?: Prisma.SessionRoomsScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: SessionRoomsCountAggregateInputType | true;
    _min?: SessionRoomsMinAggregateInputType;
    _max?: SessionRoomsMaxAggregateInputType;
};
export type SessionRoomsGroupByOutputType = {
    id: string;
    session_subject_id: string;
    room_id: string;
    status: string;
    opened_at: Date | null;
    released_at: Date | null;
    closed_at: Date | null;
    _count: SessionRoomsCountAggregateOutputType | null;
    _min: SessionRoomsMinAggregateOutputType | null;
    _max: SessionRoomsMaxAggregateOutputType | null;
};
export type GetSessionRoomsGroupByPayload<T extends SessionRoomsGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<SessionRoomsGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof SessionRoomsGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], SessionRoomsGroupByOutputType[P]> : Prisma.GetScalarType<T[P], SessionRoomsGroupByOutputType[P]>;
}>>;
export type SessionRoomsWhereInput = {
    AND?: Prisma.SessionRoomsWhereInput | Prisma.SessionRoomsWhereInput[];
    OR?: Prisma.SessionRoomsWhereInput[];
    NOT?: Prisma.SessionRoomsWhereInput | Prisma.SessionRoomsWhereInput[];
    id?: Prisma.UuidFilter<"SessionRooms"> | string;
    session_subject_id?: Prisma.UuidFilter<"SessionRooms"> | string;
    room_id?: Prisma.UuidFilter<"SessionRooms"> | string;
    status?: Prisma.StringFilter<"SessionRooms"> | string;
    opened_at?: Prisma.DateTimeNullableFilter<"SessionRooms"> | Date | string | null;
    released_at?: Prisma.DateTimeNullableFilter<"SessionRooms"> | Date | string | null;
    closed_at?: Prisma.DateTimeNullableFilter<"SessionRooms"> | Date | string | null;
    session_subject_id_relation?: Prisma.XOR<Prisma.SessionSubjectsScalarRelationFilter, Prisma.SessionSubjectsWhereInput>;
    room_id_relation?: Prisma.XOR<Prisma.ExamRoomsScalarRelationFilter, Prisma.ExamRoomsWhereInput>;
    room_proctors_session_room_id_rel?: Prisma.RoomProctorsListRelationFilter;
    exam_registrations_session_room_id_rel?: Prisma.ExamRegistrationsListRelationFilter;
    room_events_session_room_id_rel?: Prisma.RoomEventsListRelationFilter;
    time_adjustment_requests_session_room_id_rel?: Prisma.TimeAdjustmentRequestsListRelationFilter;
};
export type SessionRoomsOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    session_subject_id?: Prisma.SortOrder;
    room_id?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    opened_at?: Prisma.SortOrderInput | Prisma.SortOrder;
    released_at?: Prisma.SortOrderInput | Prisma.SortOrder;
    closed_at?: Prisma.SortOrderInput | Prisma.SortOrder;
    session_subject_id_relation?: Prisma.SessionSubjectsOrderByWithRelationInput;
    room_id_relation?: Prisma.ExamRoomsOrderByWithRelationInput;
    room_proctors_session_room_id_rel?: Prisma.RoomProctorsOrderByRelationAggregateInput;
    exam_registrations_session_room_id_rel?: Prisma.ExamRegistrationsOrderByRelationAggregateInput;
    room_events_session_room_id_rel?: Prisma.RoomEventsOrderByRelationAggregateInput;
    time_adjustment_requests_session_room_id_rel?: Prisma.TimeAdjustmentRequestsOrderByRelationAggregateInput;
};
export type SessionRoomsWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    session_subject_id_room_id?: Prisma.SessionRoomsSession_subject_idRoom_idCompoundUniqueInput;
    AND?: Prisma.SessionRoomsWhereInput | Prisma.SessionRoomsWhereInput[];
    OR?: Prisma.SessionRoomsWhereInput[];
    NOT?: Prisma.SessionRoomsWhereInput | Prisma.SessionRoomsWhereInput[];
    session_subject_id?: Prisma.UuidFilter<"SessionRooms"> | string;
    room_id?: Prisma.UuidFilter<"SessionRooms"> | string;
    status?: Prisma.StringFilter<"SessionRooms"> | string;
    opened_at?: Prisma.DateTimeNullableFilter<"SessionRooms"> | Date | string | null;
    released_at?: Prisma.DateTimeNullableFilter<"SessionRooms"> | Date | string | null;
    closed_at?: Prisma.DateTimeNullableFilter<"SessionRooms"> | Date | string | null;
    session_subject_id_relation?: Prisma.XOR<Prisma.SessionSubjectsScalarRelationFilter, Prisma.SessionSubjectsWhereInput>;
    room_id_relation?: Prisma.XOR<Prisma.ExamRoomsScalarRelationFilter, Prisma.ExamRoomsWhereInput>;
    room_proctors_session_room_id_rel?: Prisma.RoomProctorsListRelationFilter;
    exam_registrations_session_room_id_rel?: Prisma.ExamRegistrationsListRelationFilter;
    room_events_session_room_id_rel?: Prisma.RoomEventsListRelationFilter;
    time_adjustment_requests_session_room_id_rel?: Prisma.TimeAdjustmentRequestsListRelationFilter;
}, "id" | "session_subject_id_room_id">;
export type SessionRoomsOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    session_subject_id?: Prisma.SortOrder;
    room_id?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    opened_at?: Prisma.SortOrderInput | Prisma.SortOrder;
    released_at?: Prisma.SortOrderInput | Prisma.SortOrder;
    closed_at?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.SessionRoomsCountOrderByAggregateInput;
    _max?: Prisma.SessionRoomsMaxOrderByAggregateInput;
    _min?: Prisma.SessionRoomsMinOrderByAggregateInput;
};
export type SessionRoomsScalarWhereWithAggregatesInput = {
    AND?: Prisma.SessionRoomsScalarWhereWithAggregatesInput | Prisma.SessionRoomsScalarWhereWithAggregatesInput[];
    OR?: Prisma.SessionRoomsScalarWhereWithAggregatesInput[];
    NOT?: Prisma.SessionRoomsScalarWhereWithAggregatesInput | Prisma.SessionRoomsScalarWhereWithAggregatesInput[];
    id?: Prisma.UuidWithAggregatesFilter<"SessionRooms"> | string;
    session_subject_id?: Prisma.UuidWithAggregatesFilter<"SessionRooms"> | string;
    room_id?: Prisma.UuidWithAggregatesFilter<"SessionRooms"> | string;
    status?: Prisma.StringWithAggregatesFilter<"SessionRooms"> | string;
    opened_at?: Prisma.DateTimeNullableWithAggregatesFilter<"SessionRooms"> | Date | string | null;
    released_at?: Prisma.DateTimeNullableWithAggregatesFilter<"SessionRooms"> | Date | string | null;
    closed_at?: Prisma.DateTimeNullableWithAggregatesFilter<"SessionRooms"> | Date | string | null;
};
export type SessionRoomsCreateInput = {
    id?: string;
    status: string;
    opened_at?: Date | string | null;
    released_at?: Date | string | null;
    closed_at?: Date | string | null;
    session_subject_id_relation: Prisma.SessionSubjectsCreateNestedOneWithoutSession_rooms_session_subject_id_relInput;
    room_id_relation: Prisma.ExamRoomsCreateNestedOneWithoutSession_rooms_room_id_relInput;
    room_proctors_session_room_id_rel?: Prisma.RoomProctorsCreateNestedManyWithoutSession_room_id_relationInput;
    exam_registrations_session_room_id_rel?: Prisma.ExamRegistrationsCreateNestedManyWithoutSession_room_id_relationInput;
    room_events_session_room_id_rel?: Prisma.RoomEventsCreateNestedManyWithoutSession_room_id_relationInput;
    time_adjustment_requests_session_room_id_rel?: Prisma.TimeAdjustmentRequestsCreateNestedManyWithoutSession_room_id_relationInput;
};
export type SessionRoomsUncheckedCreateInput = {
    id?: string;
    session_subject_id: string;
    room_id: string;
    status: string;
    opened_at?: Date | string | null;
    released_at?: Date | string | null;
    closed_at?: Date | string | null;
    room_proctors_session_room_id_rel?: Prisma.RoomProctorsUncheckedCreateNestedManyWithoutSession_room_id_relationInput;
    exam_registrations_session_room_id_rel?: Prisma.ExamRegistrationsUncheckedCreateNestedManyWithoutSession_room_id_relationInput;
    room_events_session_room_id_rel?: Prisma.RoomEventsUncheckedCreateNestedManyWithoutSession_room_id_relationInput;
    time_adjustment_requests_session_room_id_rel?: Prisma.TimeAdjustmentRequestsUncheckedCreateNestedManyWithoutSession_room_id_relationInput;
};
export type SessionRoomsUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    opened_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    released_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    closed_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    session_subject_id_relation?: Prisma.SessionSubjectsUpdateOneRequiredWithoutSession_rooms_session_subject_id_relNestedInput;
    room_id_relation?: Prisma.ExamRoomsUpdateOneRequiredWithoutSession_rooms_room_id_relNestedInput;
    room_proctors_session_room_id_rel?: Prisma.RoomProctorsUpdateManyWithoutSession_room_id_relationNestedInput;
    exam_registrations_session_room_id_rel?: Prisma.ExamRegistrationsUpdateManyWithoutSession_room_id_relationNestedInput;
    room_events_session_room_id_rel?: Prisma.RoomEventsUpdateManyWithoutSession_room_id_relationNestedInput;
    time_adjustment_requests_session_room_id_rel?: Prisma.TimeAdjustmentRequestsUpdateManyWithoutSession_room_id_relationNestedInput;
};
export type SessionRoomsUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    session_subject_id?: Prisma.StringFieldUpdateOperationsInput | string;
    room_id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    opened_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    released_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    closed_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    room_proctors_session_room_id_rel?: Prisma.RoomProctorsUncheckedUpdateManyWithoutSession_room_id_relationNestedInput;
    exam_registrations_session_room_id_rel?: Prisma.ExamRegistrationsUncheckedUpdateManyWithoutSession_room_id_relationNestedInput;
    room_events_session_room_id_rel?: Prisma.RoomEventsUncheckedUpdateManyWithoutSession_room_id_relationNestedInput;
    time_adjustment_requests_session_room_id_rel?: Prisma.TimeAdjustmentRequestsUncheckedUpdateManyWithoutSession_room_id_relationNestedInput;
};
export type SessionRoomsCreateManyInput = {
    id?: string;
    session_subject_id: string;
    room_id: string;
    status: string;
    opened_at?: Date | string | null;
    released_at?: Date | string | null;
    closed_at?: Date | string | null;
};
export type SessionRoomsUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    opened_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    released_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    closed_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type SessionRoomsUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    session_subject_id?: Prisma.StringFieldUpdateOperationsInput | string;
    room_id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    opened_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    released_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    closed_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type SessionRoomsListRelationFilter = {
    every?: Prisma.SessionRoomsWhereInput;
    some?: Prisma.SessionRoomsWhereInput;
    none?: Prisma.SessionRoomsWhereInput;
};
export type SessionRoomsOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type SessionRoomsSession_subject_idRoom_idCompoundUniqueInput = {
    session_subject_id: string;
    room_id: string;
};
export type SessionRoomsCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    session_subject_id?: Prisma.SortOrder;
    room_id?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    opened_at?: Prisma.SortOrder;
    released_at?: Prisma.SortOrder;
    closed_at?: Prisma.SortOrder;
};
export type SessionRoomsMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    session_subject_id?: Prisma.SortOrder;
    room_id?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    opened_at?: Prisma.SortOrder;
    released_at?: Prisma.SortOrder;
    closed_at?: Prisma.SortOrder;
};
export type SessionRoomsMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    session_subject_id?: Prisma.SortOrder;
    room_id?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    opened_at?: Prisma.SortOrder;
    released_at?: Prisma.SortOrder;
    closed_at?: Prisma.SortOrder;
};
export type SessionRoomsScalarRelationFilter = {
    is?: Prisma.SessionRoomsWhereInput;
    isNot?: Prisma.SessionRoomsWhereInput;
};
export type SessionRoomsCreateNestedManyWithoutSession_subject_id_relationInput = {
    create?: Prisma.XOR<Prisma.SessionRoomsCreateWithoutSession_subject_id_relationInput, Prisma.SessionRoomsUncheckedCreateWithoutSession_subject_id_relationInput> | Prisma.SessionRoomsCreateWithoutSession_subject_id_relationInput[] | Prisma.SessionRoomsUncheckedCreateWithoutSession_subject_id_relationInput[];
    connectOrCreate?: Prisma.SessionRoomsCreateOrConnectWithoutSession_subject_id_relationInput | Prisma.SessionRoomsCreateOrConnectWithoutSession_subject_id_relationInput[];
    createMany?: Prisma.SessionRoomsCreateManySession_subject_id_relationInputEnvelope;
    connect?: Prisma.SessionRoomsWhereUniqueInput | Prisma.SessionRoomsWhereUniqueInput[];
};
export type SessionRoomsUncheckedCreateNestedManyWithoutSession_subject_id_relationInput = {
    create?: Prisma.XOR<Prisma.SessionRoomsCreateWithoutSession_subject_id_relationInput, Prisma.SessionRoomsUncheckedCreateWithoutSession_subject_id_relationInput> | Prisma.SessionRoomsCreateWithoutSession_subject_id_relationInput[] | Prisma.SessionRoomsUncheckedCreateWithoutSession_subject_id_relationInput[];
    connectOrCreate?: Prisma.SessionRoomsCreateOrConnectWithoutSession_subject_id_relationInput | Prisma.SessionRoomsCreateOrConnectWithoutSession_subject_id_relationInput[];
    createMany?: Prisma.SessionRoomsCreateManySession_subject_id_relationInputEnvelope;
    connect?: Prisma.SessionRoomsWhereUniqueInput | Prisma.SessionRoomsWhereUniqueInput[];
};
export type SessionRoomsUpdateManyWithoutSession_subject_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.SessionRoomsCreateWithoutSession_subject_id_relationInput, Prisma.SessionRoomsUncheckedCreateWithoutSession_subject_id_relationInput> | Prisma.SessionRoomsCreateWithoutSession_subject_id_relationInput[] | Prisma.SessionRoomsUncheckedCreateWithoutSession_subject_id_relationInput[];
    connectOrCreate?: Prisma.SessionRoomsCreateOrConnectWithoutSession_subject_id_relationInput | Prisma.SessionRoomsCreateOrConnectWithoutSession_subject_id_relationInput[];
    upsert?: Prisma.SessionRoomsUpsertWithWhereUniqueWithoutSession_subject_id_relationInput | Prisma.SessionRoomsUpsertWithWhereUniqueWithoutSession_subject_id_relationInput[];
    createMany?: Prisma.SessionRoomsCreateManySession_subject_id_relationInputEnvelope;
    set?: Prisma.SessionRoomsWhereUniqueInput | Prisma.SessionRoomsWhereUniqueInput[];
    disconnect?: Prisma.SessionRoomsWhereUniqueInput | Prisma.SessionRoomsWhereUniqueInput[];
    delete?: Prisma.SessionRoomsWhereUniqueInput | Prisma.SessionRoomsWhereUniqueInput[];
    connect?: Prisma.SessionRoomsWhereUniqueInput | Prisma.SessionRoomsWhereUniqueInput[];
    update?: Prisma.SessionRoomsUpdateWithWhereUniqueWithoutSession_subject_id_relationInput | Prisma.SessionRoomsUpdateWithWhereUniqueWithoutSession_subject_id_relationInput[];
    updateMany?: Prisma.SessionRoomsUpdateManyWithWhereWithoutSession_subject_id_relationInput | Prisma.SessionRoomsUpdateManyWithWhereWithoutSession_subject_id_relationInput[];
    deleteMany?: Prisma.SessionRoomsScalarWhereInput | Prisma.SessionRoomsScalarWhereInput[];
};
export type SessionRoomsUncheckedUpdateManyWithoutSession_subject_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.SessionRoomsCreateWithoutSession_subject_id_relationInput, Prisma.SessionRoomsUncheckedCreateWithoutSession_subject_id_relationInput> | Prisma.SessionRoomsCreateWithoutSession_subject_id_relationInput[] | Prisma.SessionRoomsUncheckedCreateWithoutSession_subject_id_relationInput[];
    connectOrCreate?: Prisma.SessionRoomsCreateOrConnectWithoutSession_subject_id_relationInput | Prisma.SessionRoomsCreateOrConnectWithoutSession_subject_id_relationInput[];
    upsert?: Prisma.SessionRoomsUpsertWithWhereUniqueWithoutSession_subject_id_relationInput | Prisma.SessionRoomsUpsertWithWhereUniqueWithoutSession_subject_id_relationInput[];
    createMany?: Prisma.SessionRoomsCreateManySession_subject_id_relationInputEnvelope;
    set?: Prisma.SessionRoomsWhereUniqueInput | Prisma.SessionRoomsWhereUniqueInput[];
    disconnect?: Prisma.SessionRoomsWhereUniqueInput | Prisma.SessionRoomsWhereUniqueInput[];
    delete?: Prisma.SessionRoomsWhereUniqueInput | Prisma.SessionRoomsWhereUniqueInput[];
    connect?: Prisma.SessionRoomsWhereUniqueInput | Prisma.SessionRoomsWhereUniqueInput[];
    update?: Prisma.SessionRoomsUpdateWithWhereUniqueWithoutSession_subject_id_relationInput | Prisma.SessionRoomsUpdateWithWhereUniqueWithoutSession_subject_id_relationInput[];
    updateMany?: Prisma.SessionRoomsUpdateManyWithWhereWithoutSession_subject_id_relationInput | Prisma.SessionRoomsUpdateManyWithWhereWithoutSession_subject_id_relationInput[];
    deleteMany?: Prisma.SessionRoomsScalarWhereInput | Prisma.SessionRoomsScalarWhereInput[];
};
export type SessionRoomsCreateNestedManyWithoutRoom_id_relationInput = {
    create?: Prisma.XOR<Prisma.SessionRoomsCreateWithoutRoom_id_relationInput, Prisma.SessionRoomsUncheckedCreateWithoutRoom_id_relationInput> | Prisma.SessionRoomsCreateWithoutRoom_id_relationInput[] | Prisma.SessionRoomsUncheckedCreateWithoutRoom_id_relationInput[];
    connectOrCreate?: Prisma.SessionRoomsCreateOrConnectWithoutRoom_id_relationInput | Prisma.SessionRoomsCreateOrConnectWithoutRoom_id_relationInput[];
    createMany?: Prisma.SessionRoomsCreateManyRoom_id_relationInputEnvelope;
    connect?: Prisma.SessionRoomsWhereUniqueInput | Prisma.SessionRoomsWhereUniqueInput[];
};
export type SessionRoomsUncheckedCreateNestedManyWithoutRoom_id_relationInput = {
    create?: Prisma.XOR<Prisma.SessionRoomsCreateWithoutRoom_id_relationInput, Prisma.SessionRoomsUncheckedCreateWithoutRoom_id_relationInput> | Prisma.SessionRoomsCreateWithoutRoom_id_relationInput[] | Prisma.SessionRoomsUncheckedCreateWithoutRoom_id_relationInput[];
    connectOrCreate?: Prisma.SessionRoomsCreateOrConnectWithoutRoom_id_relationInput | Prisma.SessionRoomsCreateOrConnectWithoutRoom_id_relationInput[];
    createMany?: Prisma.SessionRoomsCreateManyRoom_id_relationInputEnvelope;
    connect?: Prisma.SessionRoomsWhereUniqueInput | Prisma.SessionRoomsWhereUniqueInput[];
};
export type SessionRoomsUpdateManyWithoutRoom_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.SessionRoomsCreateWithoutRoom_id_relationInput, Prisma.SessionRoomsUncheckedCreateWithoutRoom_id_relationInput> | Prisma.SessionRoomsCreateWithoutRoom_id_relationInput[] | Prisma.SessionRoomsUncheckedCreateWithoutRoom_id_relationInput[];
    connectOrCreate?: Prisma.SessionRoomsCreateOrConnectWithoutRoom_id_relationInput | Prisma.SessionRoomsCreateOrConnectWithoutRoom_id_relationInput[];
    upsert?: Prisma.SessionRoomsUpsertWithWhereUniqueWithoutRoom_id_relationInput | Prisma.SessionRoomsUpsertWithWhereUniqueWithoutRoom_id_relationInput[];
    createMany?: Prisma.SessionRoomsCreateManyRoom_id_relationInputEnvelope;
    set?: Prisma.SessionRoomsWhereUniqueInput | Prisma.SessionRoomsWhereUniqueInput[];
    disconnect?: Prisma.SessionRoomsWhereUniqueInput | Prisma.SessionRoomsWhereUniqueInput[];
    delete?: Prisma.SessionRoomsWhereUniqueInput | Prisma.SessionRoomsWhereUniqueInput[];
    connect?: Prisma.SessionRoomsWhereUniqueInput | Prisma.SessionRoomsWhereUniqueInput[];
    update?: Prisma.SessionRoomsUpdateWithWhereUniqueWithoutRoom_id_relationInput | Prisma.SessionRoomsUpdateWithWhereUniqueWithoutRoom_id_relationInput[];
    updateMany?: Prisma.SessionRoomsUpdateManyWithWhereWithoutRoom_id_relationInput | Prisma.SessionRoomsUpdateManyWithWhereWithoutRoom_id_relationInput[];
    deleteMany?: Prisma.SessionRoomsScalarWhereInput | Prisma.SessionRoomsScalarWhereInput[];
};
export type SessionRoomsUncheckedUpdateManyWithoutRoom_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.SessionRoomsCreateWithoutRoom_id_relationInput, Prisma.SessionRoomsUncheckedCreateWithoutRoom_id_relationInput> | Prisma.SessionRoomsCreateWithoutRoom_id_relationInput[] | Prisma.SessionRoomsUncheckedCreateWithoutRoom_id_relationInput[];
    connectOrCreate?: Prisma.SessionRoomsCreateOrConnectWithoutRoom_id_relationInput | Prisma.SessionRoomsCreateOrConnectWithoutRoom_id_relationInput[];
    upsert?: Prisma.SessionRoomsUpsertWithWhereUniqueWithoutRoom_id_relationInput | Prisma.SessionRoomsUpsertWithWhereUniqueWithoutRoom_id_relationInput[];
    createMany?: Prisma.SessionRoomsCreateManyRoom_id_relationInputEnvelope;
    set?: Prisma.SessionRoomsWhereUniqueInput | Prisma.SessionRoomsWhereUniqueInput[];
    disconnect?: Prisma.SessionRoomsWhereUniqueInput | Prisma.SessionRoomsWhereUniqueInput[];
    delete?: Prisma.SessionRoomsWhereUniqueInput | Prisma.SessionRoomsWhereUniqueInput[];
    connect?: Prisma.SessionRoomsWhereUniqueInput | Prisma.SessionRoomsWhereUniqueInput[];
    update?: Prisma.SessionRoomsUpdateWithWhereUniqueWithoutRoom_id_relationInput | Prisma.SessionRoomsUpdateWithWhereUniqueWithoutRoom_id_relationInput[];
    updateMany?: Prisma.SessionRoomsUpdateManyWithWhereWithoutRoom_id_relationInput | Prisma.SessionRoomsUpdateManyWithWhereWithoutRoom_id_relationInput[];
    deleteMany?: Prisma.SessionRoomsScalarWhereInput | Prisma.SessionRoomsScalarWhereInput[];
};
export type SessionRoomsCreateNestedOneWithoutRoom_proctors_session_room_id_relInput = {
    create?: Prisma.XOR<Prisma.SessionRoomsCreateWithoutRoom_proctors_session_room_id_relInput, Prisma.SessionRoomsUncheckedCreateWithoutRoom_proctors_session_room_id_relInput>;
    connectOrCreate?: Prisma.SessionRoomsCreateOrConnectWithoutRoom_proctors_session_room_id_relInput;
    connect?: Prisma.SessionRoomsWhereUniqueInput;
};
export type SessionRoomsUpdateOneRequiredWithoutRoom_proctors_session_room_id_relNestedInput = {
    create?: Prisma.XOR<Prisma.SessionRoomsCreateWithoutRoom_proctors_session_room_id_relInput, Prisma.SessionRoomsUncheckedCreateWithoutRoom_proctors_session_room_id_relInput>;
    connectOrCreate?: Prisma.SessionRoomsCreateOrConnectWithoutRoom_proctors_session_room_id_relInput;
    upsert?: Prisma.SessionRoomsUpsertWithoutRoom_proctors_session_room_id_relInput;
    connect?: Prisma.SessionRoomsWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.SessionRoomsUpdateToOneWithWhereWithoutRoom_proctors_session_room_id_relInput, Prisma.SessionRoomsUpdateWithoutRoom_proctors_session_room_id_relInput>, Prisma.SessionRoomsUncheckedUpdateWithoutRoom_proctors_session_room_id_relInput>;
};
export type SessionRoomsCreateNestedOneWithoutExam_registrations_session_room_id_relInput = {
    create?: Prisma.XOR<Prisma.SessionRoomsCreateWithoutExam_registrations_session_room_id_relInput, Prisma.SessionRoomsUncheckedCreateWithoutExam_registrations_session_room_id_relInput>;
    connectOrCreate?: Prisma.SessionRoomsCreateOrConnectWithoutExam_registrations_session_room_id_relInput;
    connect?: Prisma.SessionRoomsWhereUniqueInput;
};
export type SessionRoomsUpdateOneRequiredWithoutExam_registrations_session_room_id_relNestedInput = {
    create?: Prisma.XOR<Prisma.SessionRoomsCreateWithoutExam_registrations_session_room_id_relInput, Prisma.SessionRoomsUncheckedCreateWithoutExam_registrations_session_room_id_relInput>;
    connectOrCreate?: Prisma.SessionRoomsCreateOrConnectWithoutExam_registrations_session_room_id_relInput;
    upsert?: Prisma.SessionRoomsUpsertWithoutExam_registrations_session_room_id_relInput;
    connect?: Prisma.SessionRoomsWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.SessionRoomsUpdateToOneWithWhereWithoutExam_registrations_session_room_id_relInput, Prisma.SessionRoomsUpdateWithoutExam_registrations_session_room_id_relInput>, Prisma.SessionRoomsUncheckedUpdateWithoutExam_registrations_session_room_id_relInput>;
};
export type SessionRoomsCreateNestedOneWithoutRoom_events_session_room_id_relInput = {
    create?: Prisma.XOR<Prisma.SessionRoomsCreateWithoutRoom_events_session_room_id_relInput, Prisma.SessionRoomsUncheckedCreateWithoutRoom_events_session_room_id_relInput>;
    connectOrCreate?: Prisma.SessionRoomsCreateOrConnectWithoutRoom_events_session_room_id_relInput;
    connect?: Prisma.SessionRoomsWhereUniqueInput;
};
export type SessionRoomsUpdateOneRequiredWithoutRoom_events_session_room_id_relNestedInput = {
    create?: Prisma.XOR<Prisma.SessionRoomsCreateWithoutRoom_events_session_room_id_relInput, Prisma.SessionRoomsUncheckedCreateWithoutRoom_events_session_room_id_relInput>;
    connectOrCreate?: Prisma.SessionRoomsCreateOrConnectWithoutRoom_events_session_room_id_relInput;
    upsert?: Prisma.SessionRoomsUpsertWithoutRoom_events_session_room_id_relInput;
    connect?: Prisma.SessionRoomsWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.SessionRoomsUpdateToOneWithWhereWithoutRoom_events_session_room_id_relInput, Prisma.SessionRoomsUpdateWithoutRoom_events_session_room_id_relInput>, Prisma.SessionRoomsUncheckedUpdateWithoutRoom_events_session_room_id_relInput>;
};
export type SessionRoomsCreateNestedOneWithoutTime_adjustment_requests_session_room_id_relInput = {
    create?: Prisma.XOR<Prisma.SessionRoomsCreateWithoutTime_adjustment_requests_session_room_id_relInput, Prisma.SessionRoomsUncheckedCreateWithoutTime_adjustment_requests_session_room_id_relInput>;
    connectOrCreate?: Prisma.SessionRoomsCreateOrConnectWithoutTime_adjustment_requests_session_room_id_relInput;
    connect?: Prisma.SessionRoomsWhereUniqueInput;
};
export type SessionRoomsUpdateOneRequiredWithoutTime_adjustment_requests_session_room_id_relNestedInput = {
    create?: Prisma.XOR<Prisma.SessionRoomsCreateWithoutTime_adjustment_requests_session_room_id_relInput, Prisma.SessionRoomsUncheckedCreateWithoutTime_adjustment_requests_session_room_id_relInput>;
    connectOrCreate?: Prisma.SessionRoomsCreateOrConnectWithoutTime_adjustment_requests_session_room_id_relInput;
    upsert?: Prisma.SessionRoomsUpsertWithoutTime_adjustment_requests_session_room_id_relInput;
    connect?: Prisma.SessionRoomsWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.SessionRoomsUpdateToOneWithWhereWithoutTime_adjustment_requests_session_room_id_relInput, Prisma.SessionRoomsUpdateWithoutTime_adjustment_requests_session_room_id_relInput>, Prisma.SessionRoomsUncheckedUpdateWithoutTime_adjustment_requests_session_room_id_relInput>;
};
export type SessionRoomsCreateWithoutSession_subject_id_relationInput = {
    id?: string;
    status: string;
    opened_at?: Date | string | null;
    released_at?: Date | string | null;
    closed_at?: Date | string | null;
    room_id_relation: Prisma.ExamRoomsCreateNestedOneWithoutSession_rooms_room_id_relInput;
    room_proctors_session_room_id_rel?: Prisma.RoomProctorsCreateNestedManyWithoutSession_room_id_relationInput;
    exam_registrations_session_room_id_rel?: Prisma.ExamRegistrationsCreateNestedManyWithoutSession_room_id_relationInput;
    room_events_session_room_id_rel?: Prisma.RoomEventsCreateNestedManyWithoutSession_room_id_relationInput;
    time_adjustment_requests_session_room_id_rel?: Prisma.TimeAdjustmentRequestsCreateNestedManyWithoutSession_room_id_relationInput;
};
export type SessionRoomsUncheckedCreateWithoutSession_subject_id_relationInput = {
    id?: string;
    room_id: string;
    status: string;
    opened_at?: Date | string | null;
    released_at?: Date | string | null;
    closed_at?: Date | string | null;
    room_proctors_session_room_id_rel?: Prisma.RoomProctorsUncheckedCreateNestedManyWithoutSession_room_id_relationInput;
    exam_registrations_session_room_id_rel?: Prisma.ExamRegistrationsUncheckedCreateNestedManyWithoutSession_room_id_relationInput;
    room_events_session_room_id_rel?: Prisma.RoomEventsUncheckedCreateNestedManyWithoutSession_room_id_relationInput;
    time_adjustment_requests_session_room_id_rel?: Prisma.TimeAdjustmentRequestsUncheckedCreateNestedManyWithoutSession_room_id_relationInput;
};
export type SessionRoomsCreateOrConnectWithoutSession_subject_id_relationInput = {
    where: Prisma.SessionRoomsWhereUniqueInput;
    create: Prisma.XOR<Prisma.SessionRoomsCreateWithoutSession_subject_id_relationInput, Prisma.SessionRoomsUncheckedCreateWithoutSession_subject_id_relationInput>;
};
export type SessionRoomsCreateManySession_subject_id_relationInputEnvelope = {
    data: Prisma.SessionRoomsCreateManySession_subject_id_relationInput | Prisma.SessionRoomsCreateManySession_subject_id_relationInput[];
    skipDuplicates?: boolean;
};
export type SessionRoomsUpsertWithWhereUniqueWithoutSession_subject_id_relationInput = {
    where: Prisma.SessionRoomsWhereUniqueInput;
    update: Prisma.XOR<Prisma.SessionRoomsUpdateWithoutSession_subject_id_relationInput, Prisma.SessionRoomsUncheckedUpdateWithoutSession_subject_id_relationInput>;
    create: Prisma.XOR<Prisma.SessionRoomsCreateWithoutSession_subject_id_relationInput, Prisma.SessionRoomsUncheckedCreateWithoutSession_subject_id_relationInput>;
};
export type SessionRoomsUpdateWithWhereUniqueWithoutSession_subject_id_relationInput = {
    where: Prisma.SessionRoomsWhereUniqueInput;
    data: Prisma.XOR<Prisma.SessionRoomsUpdateWithoutSession_subject_id_relationInput, Prisma.SessionRoomsUncheckedUpdateWithoutSession_subject_id_relationInput>;
};
export type SessionRoomsUpdateManyWithWhereWithoutSession_subject_id_relationInput = {
    where: Prisma.SessionRoomsScalarWhereInput;
    data: Prisma.XOR<Prisma.SessionRoomsUpdateManyMutationInput, Prisma.SessionRoomsUncheckedUpdateManyWithoutSession_subject_id_relationInput>;
};
export type SessionRoomsScalarWhereInput = {
    AND?: Prisma.SessionRoomsScalarWhereInput | Prisma.SessionRoomsScalarWhereInput[];
    OR?: Prisma.SessionRoomsScalarWhereInput[];
    NOT?: Prisma.SessionRoomsScalarWhereInput | Prisma.SessionRoomsScalarWhereInput[];
    id?: Prisma.UuidFilter<"SessionRooms"> | string;
    session_subject_id?: Prisma.UuidFilter<"SessionRooms"> | string;
    room_id?: Prisma.UuidFilter<"SessionRooms"> | string;
    status?: Prisma.StringFilter<"SessionRooms"> | string;
    opened_at?: Prisma.DateTimeNullableFilter<"SessionRooms"> | Date | string | null;
    released_at?: Prisma.DateTimeNullableFilter<"SessionRooms"> | Date | string | null;
    closed_at?: Prisma.DateTimeNullableFilter<"SessionRooms"> | Date | string | null;
};
export type SessionRoomsCreateWithoutRoom_id_relationInput = {
    id?: string;
    status: string;
    opened_at?: Date | string | null;
    released_at?: Date | string | null;
    closed_at?: Date | string | null;
    session_subject_id_relation: Prisma.SessionSubjectsCreateNestedOneWithoutSession_rooms_session_subject_id_relInput;
    room_proctors_session_room_id_rel?: Prisma.RoomProctorsCreateNestedManyWithoutSession_room_id_relationInput;
    exam_registrations_session_room_id_rel?: Prisma.ExamRegistrationsCreateNestedManyWithoutSession_room_id_relationInput;
    room_events_session_room_id_rel?: Prisma.RoomEventsCreateNestedManyWithoutSession_room_id_relationInput;
    time_adjustment_requests_session_room_id_rel?: Prisma.TimeAdjustmentRequestsCreateNestedManyWithoutSession_room_id_relationInput;
};
export type SessionRoomsUncheckedCreateWithoutRoom_id_relationInput = {
    id?: string;
    session_subject_id: string;
    status: string;
    opened_at?: Date | string | null;
    released_at?: Date | string | null;
    closed_at?: Date | string | null;
    room_proctors_session_room_id_rel?: Prisma.RoomProctorsUncheckedCreateNestedManyWithoutSession_room_id_relationInput;
    exam_registrations_session_room_id_rel?: Prisma.ExamRegistrationsUncheckedCreateNestedManyWithoutSession_room_id_relationInput;
    room_events_session_room_id_rel?: Prisma.RoomEventsUncheckedCreateNestedManyWithoutSession_room_id_relationInput;
    time_adjustment_requests_session_room_id_rel?: Prisma.TimeAdjustmentRequestsUncheckedCreateNestedManyWithoutSession_room_id_relationInput;
};
export type SessionRoomsCreateOrConnectWithoutRoom_id_relationInput = {
    where: Prisma.SessionRoomsWhereUniqueInput;
    create: Prisma.XOR<Prisma.SessionRoomsCreateWithoutRoom_id_relationInput, Prisma.SessionRoomsUncheckedCreateWithoutRoom_id_relationInput>;
};
export type SessionRoomsCreateManyRoom_id_relationInputEnvelope = {
    data: Prisma.SessionRoomsCreateManyRoom_id_relationInput | Prisma.SessionRoomsCreateManyRoom_id_relationInput[];
    skipDuplicates?: boolean;
};
export type SessionRoomsUpsertWithWhereUniqueWithoutRoom_id_relationInput = {
    where: Prisma.SessionRoomsWhereUniqueInput;
    update: Prisma.XOR<Prisma.SessionRoomsUpdateWithoutRoom_id_relationInput, Prisma.SessionRoomsUncheckedUpdateWithoutRoom_id_relationInput>;
    create: Prisma.XOR<Prisma.SessionRoomsCreateWithoutRoom_id_relationInput, Prisma.SessionRoomsUncheckedCreateWithoutRoom_id_relationInput>;
};
export type SessionRoomsUpdateWithWhereUniqueWithoutRoom_id_relationInput = {
    where: Prisma.SessionRoomsWhereUniqueInput;
    data: Prisma.XOR<Prisma.SessionRoomsUpdateWithoutRoom_id_relationInput, Prisma.SessionRoomsUncheckedUpdateWithoutRoom_id_relationInput>;
};
export type SessionRoomsUpdateManyWithWhereWithoutRoom_id_relationInput = {
    where: Prisma.SessionRoomsScalarWhereInput;
    data: Prisma.XOR<Prisma.SessionRoomsUpdateManyMutationInput, Prisma.SessionRoomsUncheckedUpdateManyWithoutRoom_id_relationInput>;
};
export type SessionRoomsCreateWithoutRoom_proctors_session_room_id_relInput = {
    id?: string;
    status: string;
    opened_at?: Date | string | null;
    released_at?: Date | string | null;
    closed_at?: Date | string | null;
    session_subject_id_relation: Prisma.SessionSubjectsCreateNestedOneWithoutSession_rooms_session_subject_id_relInput;
    room_id_relation: Prisma.ExamRoomsCreateNestedOneWithoutSession_rooms_room_id_relInput;
    exam_registrations_session_room_id_rel?: Prisma.ExamRegistrationsCreateNestedManyWithoutSession_room_id_relationInput;
    room_events_session_room_id_rel?: Prisma.RoomEventsCreateNestedManyWithoutSession_room_id_relationInput;
    time_adjustment_requests_session_room_id_rel?: Prisma.TimeAdjustmentRequestsCreateNestedManyWithoutSession_room_id_relationInput;
};
export type SessionRoomsUncheckedCreateWithoutRoom_proctors_session_room_id_relInput = {
    id?: string;
    session_subject_id: string;
    room_id: string;
    status: string;
    opened_at?: Date | string | null;
    released_at?: Date | string | null;
    closed_at?: Date | string | null;
    exam_registrations_session_room_id_rel?: Prisma.ExamRegistrationsUncheckedCreateNestedManyWithoutSession_room_id_relationInput;
    room_events_session_room_id_rel?: Prisma.RoomEventsUncheckedCreateNestedManyWithoutSession_room_id_relationInput;
    time_adjustment_requests_session_room_id_rel?: Prisma.TimeAdjustmentRequestsUncheckedCreateNestedManyWithoutSession_room_id_relationInput;
};
export type SessionRoomsCreateOrConnectWithoutRoom_proctors_session_room_id_relInput = {
    where: Prisma.SessionRoomsWhereUniqueInput;
    create: Prisma.XOR<Prisma.SessionRoomsCreateWithoutRoom_proctors_session_room_id_relInput, Prisma.SessionRoomsUncheckedCreateWithoutRoom_proctors_session_room_id_relInput>;
};
export type SessionRoomsUpsertWithoutRoom_proctors_session_room_id_relInput = {
    update: Prisma.XOR<Prisma.SessionRoomsUpdateWithoutRoom_proctors_session_room_id_relInput, Prisma.SessionRoomsUncheckedUpdateWithoutRoom_proctors_session_room_id_relInput>;
    create: Prisma.XOR<Prisma.SessionRoomsCreateWithoutRoom_proctors_session_room_id_relInput, Prisma.SessionRoomsUncheckedCreateWithoutRoom_proctors_session_room_id_relInput>;
    where?: Prisma.SessionRoomsWhereInput;
};
export type SessionRoomsUpdateToOneWithWhereWithoutRoom_proctors_session_room_id_relInput = {
    where?: Prisma.SessionRoomsWhereInput;
    data: Prisma.XOR<Prisma.SessionRoomsUpdateWithoutRoom_proctors_session_room_id_relInput, Prisma.SessionRoomsUncheckedUpdateWithoutRoom_proctors_session_room_id_relInput>;
};
export type SessionRoomsUpdateWithoutRoom_proctors_session_room_id_relInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    opened_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    released_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    closed_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    session_subject_id_relation?: Prisma.SessionSubjectsUpdateOneRequiredWithoutSession_rooms_session_subject_id_relNestedInput;
    room_id_relation?: Prisma.ExamRoomsUpdateOneRequiredWithoutSession_rooms_room_id_relNestedInput;
    exam_registrations_session_room_id_rel?: Prisma.ExamRegistrationsUpdateManyWithoutSession_room_id_relationNestedInput;
    room_events_session_room_id_rel?: Prisma.RoomEventsUpdateManyWithoutSession_room_id_relationNestedInput;
    time_adjustment_requests_session_room_id_rel?: Prisma.TimeAdjustmentRequestsUpdateManyWithoutSession_room_id_relationNestedInput;
};
export type SessionRoomsUncheckedUpdateWithoutRoom_proctors_session_room_id_relInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    session_subject_id?: Prisma.StringFieldUpdateOperationsInput | string;
    room_id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    opened_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    released_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    closed_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    exam_registrations_session_room_id_rel?: Prisma.ExamRegistrationsUncheckedUpdateManyWithoutSession_room_id_relationNestedInput;
    room_events_session_room_id_rel?: Prisma.RoomEventsUncheckedUpdateManyWithoutSession_room_id_relationNestedInput;
    time_adjustment_requests_session_room_id_rel?: Prisma.TimeAdjustmentRequestsUncheckedUpdateManyWithoutSession_room_id_relationNestedInput;
};
export type SessionRoomsCreateWithoutExam_registrations_session_room_id_relInput = {
    id?: string;
    status: string;
    opened_at?: Date | string | null;
    released_at?: Date | string | null;
    closed_at?: Date | string | null;
    session_subject_id_relation: Prisma.SessionSubjectsCreateNestedOneWithoutSession_rooms_session_subject_id_relInput;
    room_id_relation: Prisma.ExamRoomsCreateNestedOneWithoutSession_rooms_room_id_relInput;
    room_proctors_session_room_id_rel?: Prisma.RoomProctorsCreateNestedManyWithoutSession_room_id_relationInput;
    room_events_session_room_id_rel?: Prisma.RoomEventsCreateNestedManyWithoutSession_room_id_relationInput;
    time_adjustment_requests_session_room_id_rel?: Prisma.TimeAdjustmentRequestsCreateNestedManyWithoutSession_room_id_relationInput;
};
export type SessionRoomsUncheckedCreateWithoutExam_registrations_session_room_id_relInput = {
    id?: string;
    session_subject_id: string;
    room_id: string;
    status: string;
    opened_at?: Date | string | null;
    released_at?: Date | string | null;
    closed_at?: Date | string | null;
    room_proctors_session_room_id_rel?: Prisma.RoomProctorsUncheckedCreateNestedManyWithoutSession_room_id_relationInput;
    room_events_session_room_id_rel?: Prisma.RoomEventsUncheckedCreateNestedManyWithoutSession_room_id_relationInput;
    time_adjustment_requests_session_room_id_rel?: Prisma.TimeAdjustmentRequestsUncheckedCreateNestedManyWithoutSession_room_id_relationInput;
};
export type SessionRoomsCreateOrConnectWithoutExam_registrations_session_room_id_relInput = {
    where: Prisma.SessionRoomsWhereUniqueInput;
    create: Prisma.XOR<Prisma.SessionRoomsCreateWithoutExam_registrations_session_room_id_relInput, Prisma.SessionRoomsUncheckedCreateWithoutExam_registrations_session_room_id_relInput>;
};
export type SessionRoomsUpsertWithoutExam_registrations_session_room_id_relInput = {
    update: Prisma.XOR<Prisma.SessionRoomsUpdateWithoutExam_registrations_session_room_id_relInput, Prisma.SessionRoomsUncheckedUpdateWithoutExam_registrations_session_room_id_relInput>;
    create: Prisma.XOR<Prisma.SessionRoomsCreateWithoutExam_registrations_session_room_id_relInput, Prisma.SessionRoomsUncheckedCreateWithoutExam_registrations_session_room_id_relInput>;
    where?: Prisma.SessionRoomsWhereInput;
};
export type SessionRoomsUpdateToOneWithWhereWithoutExam_registrations_session_room_id_relInput = {
    where?: Prisma.SessionRoomsWhereInput;
    data: Prisma.XOR<Prisma.SessionRoomsUpdateWithoutExam_registrations_session_room_id_relInput, Prisma.SessionRoomsUncheckedUpdateWithoutExam_registrations_session_room_id_relInput>;
};
export type SessionRoomsUpdateWithoutExam_registrations_session_room_id_relInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    opened_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    released_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    closed_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    session_subject_id_relation?: Prisma.SessionSubjectsUpdateOneRequiredWithoutSession_rooms_session_subject_id_relNestedInput;
    room_id_relation?: Prisma.ExamRoomsUpdateOneRequiredWithoutSession_rooms_room_id_relNestedInput;
    room_proctors_session_room_id_rel?: Prisma.RoomProctorsUpdateManyWithoutSession_room_id_relationNestedInput;
    room_events_session_room_id_rel?: Prisma.RoomEventsUpdateManyWithoutSession_room_id_relationNestedInput;
    time_adjustment_requests_session_room_id_rel?: Prisma.TimeAdjustmentRequestsUpdateManyWithoutSession_room_id_relationNestedInput;
};
export type SessionRoomsUncheckedUpdateWithoutExam_registrations_session_room_id_relInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    session_subject_id?: Prisma.StringFieldUpdateOperationsInput | string;
    room_id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    opened_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    released_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    closed_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    room_proctors_session_room_id_rel?: Prisma.RoomProctorsUncheckedUpdateManyWithoutSession_room_id_relationNestedInput;
    room_events_session_room_id_rel?: Prisma.RoomEventsUncheckedUpdateManyWithoutSession_room_id_relationNestedInput;
    time_adjustment_requests_session_room_id_rel?: Prisma.TimeAdjustmentRequestsUncheckedUpdateManyWithoutSession_room_id_relationNestedInput;
};
export type SessionRoomsCreateWithoutRoom_events_session_room_id_relInput = {
    id?: string;
    status: string;
    opened_at?: Date | string | null;
    released_at?: Date | string | null;
    closed_at?: Date | string | null;
    session_subject_id_relation: Prisma.SessionSubjectsCreateNestedOneWithoutSession_rooms_session_subject_id_relInput;
    room_id_relation: Prisma.ExamRoomsCreateNestedOneWithoutSession_rooms_room_id_relInput;
    room_proctors_session_room_id_rel?: Prisma.RoomProctorsCreateNestedManyWithoutSession_room_id_relationInput;
    exam_registrations_session_room_id_rel?: Prisma.ExamRegistrationsCreateNestedManyWithoutSession_room_id_relationInput;
    time_adjustment_requests_session_room_id_rel?: Prisma.TimeAdjustmentRequestsCreateNestedManyWithoutSession_room_id_relationInput;
};
export type SessionRoomsUncheckedCreateWithoutRoom_events_session_room_id_relInput = {
    id?: string;
    session_subject_id: string;
    room_id: string;
    status: string;
    opened_at?: Date | string | null;
    released_at?: Date | string | null;
    closed_at?: Date | string | null;
    room_proctors_session_room_id_rel?: Prisma.RoomProctorsUncheckedCreateNestedManyWithoutSession_room_id_relationInput;
    exam_registrations_session_room_id_rel?: Prisma.ExamRegistrationsUncheckedCreateNestedManyWithoutSession_room_id_relationInput;
    time_adjustment_requests_session_room_id_rel?: Prisma.TimeAdjustmentRequestsUncheckedCreateNestedManyWithoutSession_room_id_relationInput;
};
export type SessionRoomsCreateOrConnectWithoutRoom_events_session_room_id_relInput = {
    where: Prisma.SessionRoomsWhereUniqueInput;
    create: Prisma.XOR<Prisma.SessionRoomsCreateWithoutRoom_events_session_room_id_relInput, Prisma.SessionRoomsUncheckedCreateWithoutRoom_events_session_room_id_relInput>;
};
export type SessionRoomsUpsertWithoutRoom_events_session_room_id_relInput = {
    update: Prisma.XOR<Prisma.SessionRoomsUpdateWithoutRoom_events_session_room_id_relInput, Prisma.SessionRoomsUncheckedUpdateWithoutRoom_events_session_room_id_relInput>;
    create: Prisma.XOR<Prisma.SessionRoomsCreateWithoutRoom_events_session_room_id_relInput, Prisma.SessionRoomsUncheckedCreateWithoutRoom_events_session_room_id_relInput>;
    where?: Prisma.SessionRoomsWhereInput;
};
export type SessionRoomsUpdateToOneWithWhereWithoutRoom_events_session_room_id_relInput = {
    where?: Prisma.SessionRoomsWhereInput;
    data: Prisma.XOR<Prisma.SessionRoomsUpdateWithoutRoom_events_session_room_id_relInput, Prisma.SessionRoomsUncheckedUpdateWithoutRoom_events_session_room_id_relInput>;
};
export type SessionRoomsUpdateWithoutRoom_events_session_room_id_relInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    opened_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    released_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    closed_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    session_subject_id_relation?: Prisma.SessionSubjectsUpdateOneRequiredWithoutSession_rooms_session_subject_id_relNestedInput;
    room_id_relation?: Prisma.ExamRoomsUpdateOneRequiredWithoutSession_rooms_room_id_relNestedInput;
    room_proctors_session_room_id_rel?: Prisma.RoomProctorsUpdateManyWithoutSession_room_id_relationNestedInput;
    exam_registrations_session_room_id_rel?: Prisma.ExamRegistrationsUpdateManyWithoutSession_room_id_relationNestedInput;
    time_adjustment_requests_session_room_id_rel?: Prisma.TimeAdjustmentRequestsUpdateManyWithoutSession_room_id_relationNestedInput;
};
export type SessionRoomsUncheckedUpdateWithoutRoom_events_session_room_id_relInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    session_subject_id?: Prisma.StringFieldUpdateOperationsInput | string;
    room_id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    opened_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    released_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    closed_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    room_proctors_session_room_id_rel?: Prisma.RoomProctorsUncheckedUpdateManyWithoutSession_room_id_relationNestedInput;
    exam_registrations_session_room_id_rel?: Prisma.ExamRegistrationsUncheckedUpdateManyWithoutSession_room_id_relationNestedInput;
    time_adjustment_requests_session_room_id_rel?: Prisma.TimeAdjustmentRequestsUncheckedUpdateManyWithoutSession_room_id_relationNestedInput;
};
export type SessionRoomsCreateWithoutTime_adjustment_requests_session_room_id_relInput = {
    id?: string;
    status: string;
    opened_at?: Date | string | null;
    released_at?: Date | string | null;
    closed_at?: Date | string | null;
    session_subject_id_relation: Prisma.SessionSubjectsCreateNestedOneWithoutSession_rooms_session_subject_id_relInput;
    room_id_relation: Prisma.ExamRoomsCreateNestedOneWithoutSession_rooms_room_id_relInput;
    room_proctors_session_room_id_rel?: Prisma.RoomProctorsCreateNestedManyWithoutSession_room_id_relationInput;
    exam_registrations_session_room_id_rel?: Prisma.ExamRegistrationsCreateNestedManyWithoutSession_room_id_relationInput;
    room_events_session_room_id_rel?: Prisma.RoomEventsCreateNestedManyWithoutSession_room_id_relationInput;
};
export type SessionRoomsUncheckedCreateWithoutTime_adjustment_requests_session_room_id_relInput = {
    id?: string;
    session_subject_id: string;
    room_id: string;
    status: string;
    opened_at?: Date | string | null;
    released_at?: Date | string | null;
    closed_at?: Date | string | null;
    room_proctors_session_room_id_rel?: Prisma.RoomProctorsUncheckedCreateNestedManyWithoutSession_room_id_relationInput;
    exam_registrations_session_room_id_rel?: Prisma.ExamRegistrationsUncheckedCreateNestedManyWithoutSession_room_id_relationInput;
    room_events_session_room_id_rel?: Prisma.RoomEventsUncheckedCreateNestedManyWithoutSession_room_id_relationInput;
};
export type SessionRoomsCreateOrConnectWithoutTime_adjustment_requests_session_room_id_relInput = {
    where: Prisma.SessionRoomsWhereUniqueInput;
    create: Prisma.XOR<Prisma.SessionRoomsCreateWithoutTime_adjustment_requests_session_room_id_relInput, Prisma.SessionRoomsUncheckedCreateWithoutTime_adjustment_requests_session_room_id_relInput>;
};
export type SessionRoomsUpsertWithoutTime_adjustment_requests_session_room_id_relInput = {
    update: Prisma.XOR<Prisma.SessionRoomsUpdateWithoutTime_adjustment_requests_session_room_id_relInput, Prisma.SessionRoomsUncheckedUpdateWithoutTime_adjustment_requests_session_room_id_relInput>;
    create: Prisma.XOR<Prisma.SessionRoomsCreateWithoutTime_adjustment_requests_session_room_id_relInput, Prisma.SessionRoomsUncheckedCreateWithoutTime_adjustment_requests_session_room_id_relInput>;
    where?: Prisma.SessionRoomsWhereInput;
};
export type SessionRoomsUpdateToOneWithWhereWithoutTime_adjustment_requests_session_room_id_relInput = {
    where?: Prisma.SessionRoomsWhereInput;
    data: Prisma.XOR<Prisma.SessionRoomsUpdateWithoutTime_adjustment_requests_session_room_id_relInput, Prisma.SessionRoomsUncheckedUpdateWithoutTime_adjustment_requests_session_room_id_relInput>;
};
export type SessionRoomsUpdateWithoutTime_adjustment_requests_session_room_id_relInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    opened_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    released_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    closed_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    session_subject_id_relation?: Prisma.SessionSubjectsUpdateOneRequiredWithoutSession_rooms_session_subject_id_relNestedInput;
    room_id_relation?: Prisma.ExamRoomsUpdateOneRequiredWithoutSession_rooms_room_id_relNestedInput;
    room_proctors_session_room_id_rel?: Prisma.RoomProctorsUpdateManyWithoutSession_room_id_relationNestedInput;
    exam_registrations_session_room_id_rel?: Prisma.ExamRegistrationsUpdateManyWithoutSession_room_id_relationNestedInput;
    room_events_session_room_id_rel?: Prisma.RoomEventsUpdateManyWithoutSession_room_id_relationNestedInput;
};
export type SessionRoomsUncheckedUpdateWithoutTime_adjustment_requests_session_room_id_relInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    session_subject_id?: Prisma.StringFieldUpdateOperationsInput | string;
    room_id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    opened_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    released_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    closed_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    room_proctors_session_room_id_rel?: Prisma.RoomProctorsUncheckedUpdateManyWithoutSession_room_id_relationNestedInput;
    exam_registrations_session_room_id_rel?: Prisma.ExamRegistrationsUncheckedUpdateManyWithoutSession_room_id_relationNestedInput;
    room_events_session_room_id_rel?: Prisma.RoomEventsUncheckedUpdateManyWithoutSession_room_id_relationNestedInput;
};
export type SessionRoomsCreateManySession_subject_id_relationInput = {
    id?: string;
    room_id: string;
    status: string;
    opened_at?: Date | string | null;
    released_at?: Date | string | null;
    closed_at?: Date | string | null;
};
export type SessionRoomsUpdateWithoutSession_subject_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    opened_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    released_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    closed_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    room_id_relation?: Prisma.ExamRoomsUpdateOneRequiredWithoutSession_rooms_room_id_relNestedInput;
    room_proctors_session_room_id_rel?: Prisma.RoomProctorsUpdateManyWithoutSession_room_id_relationNestedInput;
    exam_registrations_session_room_id_rel?: Prisma.ExamRegistrationsUpdateManyWithoutSession_room_id_relationNestedInput;
    room_events_session_room_id_rel?: Prisma.RoomEventsUpdateManyWithoutSession_room_id_relationNestedInput;
    time_adjustment_requests_session_room_id_rel?: Prisma.TimeAdjustmentRequestsUpdateManyWithoutSession_room_id_relationNestedInput;
};
export type SessionRoomsUncheckedUpdateWithoutSession_subject_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    room_id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    opened_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    released_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    closed_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    room_proctors_session_room_id_rel?: Prisma.RoomProctorsUncheckedUpdateManyWithoutSession_room_id_relationNestedInput;
    exam_registrations_session_room_id_rel?: Prisma.ExamRegistrationsUncheckedUpdateManyWithoutSession_room_id_relationNestedInput;
    room_events_session_room_id_rel?: Prisma.RoomEventsUncheckedUpdateManyWithoutSession_room_id_relationNestedInput;
    time_adjustment_requests_session_room_id_rel?: Prisma.TimeAdjustmentRequestsUncheckedUpdateManyWithoutSession_room_id_relationNestedInput;
};
export type SessionRoomsUncheckedUpdateManyWithoutSession_subject_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    room_id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    opened_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    released_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    closed_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type SessionRoomsCreateManyRoom_id_relationInput = {
    id?: string;
    session_subject_id: string;
    status: string;
    opened_at?: Date | string | null;
    released_at?: Date | string | null;
    closed_at?: Date | string | null;
};
export type SessionRoomsUpdateWithoutRoom_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    opened_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    released_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    closed_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    session_subject_id_relation?: Prisma.SessionSubjectsUpdateOneRequiredWithoutSession_rooms_session_subject_id_relNestedInput;
    room_proctors_session_room_id_rel?: Prisma.RoomProctorsUpdateManyWithoutSession_room_id_relationNestedInput;
    exam_registrations_session_room_id_rel?: Prisma.ExamRegistrationsUpdateManyWithoutSession_room_id_relationNestedInput;
    room_events_session_room_id_rel?: Prisma.RoomEventsUpdateManyWithoutSession_room_id_relationNestedInput;
    time_adjustment_requests_session_room_id_rel?: Prisma.TimeAdjustmentRequestsUpdateManyWithoutSession_room_id_relationNestedInput;
};
export type SessionRoomsUncheckedUpdateWithoutRoom_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    session_subject_id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    opened_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    released_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    closed_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    room_proctors_session_room_id_rel?: Prisma.RoomProctorsUncheckedUpdateManyWithoutSession_room_id_relationNestedInput;
    exam_registrations_session_room_id_rel?: Prisma.ExamRegistrationsUncheckedUpdateManyWithoutSession_room_id_relationNestedInput;
    room_events_session_room_id_rel?: Prisma.RoomEventsUncheckedUpdateManyWithoutSession_room_id_relationNestedInput;
    time_adjustment_requests_session_room_id_rel?: Prisma.TimeAdjustmentRequestsUncheckedUpdateManyWithoutSession_room_id_relationNestedInput;
};
export type SessionRoomsUncheckedUpdateManyWithoutRoom_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    session_subject_id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    opened_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    released_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    closed_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type SessionRoomsCountOutputType = {
    room_proctors_session_room_id_rel: number;
    exam_registrations_session_room_id_rel: number;
    room_events_session_room_id_rel: number;
    time_adjustment_requests_session_room_id_rel: number;
};
export type SessionRoomsCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    room_proctors_session_room_id_rel?: boolean | SessionRoomsCountOutputTypeCountRoom_proctors_session_room_id_relArgs;
    exam_registrations_session_room_id_rel?: boolean | SessionRoomsCountOutputTypeCountExam_registrations_session_room_id_relArgs;
    room_events_session_room_id_rel?: boolean | SessionRoomsCountOutputTypeCountRoom_events_session_room_id_relArgs;
    time_adjustment_requests_session_room_id_rel?: boolean | SessionRoomsCountOutputTypeCountTime_adjustment_requests_session_room_id_relArgs;
};
export type SessionRoomsCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SessionRoomsCountOutputTypeSelect<ExtArgs> | null;
};
export type SessionRoomsCountOutputTypeCountRoom_proctors_session_room_id_relArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.RoomProctorsWhereInput;
};
export type SessionRoomsCountOutputTypeCountExam_registrations_session_room_id_relArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ExamRegistrationsWhereInput;
};
export type SessionRoomsCountOutputTypeCountRoom_events_session_room_id_relArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.RoomEventsWhereInput;
};
export type SessionRoomsCountOutputTypeCountTime_adjustment_requests_session_room_id_relArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.TimeAdjustmentRequestsWhereInput;
};
export type SessionRoomsSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    session_subject_id?: boolean;
    room_id?: boolean;
    status?: boolean;
    opened_at?: boolean;
    released_at?: boolean;
    closed_at?: boolean;
    session_subject_id_relation?: boolean | Prisma.SessionSubjectsDefaultArgs<ExtArgs>;
    room_id_relation?: boolean | Prisma.ExamRoomsDefaultArgs<ExtArgs>;
    room_proctors_session_room_id_rel?: boolean | Prisma.SessionRooms$room_proctors_session_room_id_relArgs<ExtArgs>;
    exam_registrations_session_room_id_rel?: boolean | Prisma.SessionRooms$exam_registrations_session_room_id_relArgs<ExtArgs>;
    room_events_session_room_id_rel?: boolean | Prisma.SessionRooms$room_events_session_room_id_relArgs<ExtArgs>;
    time_adjustment_requests_session_room_id_rel?: boolean | Prisma.SessionRooms$time_adjustment_requests_session_room_id_relArgs<ExtArgs>;
    _count?: boolean | Prisma.SessionRoomsCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["sessionRooms"]>;
export type SessionRoomsSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    session_subject_id?: boolean;
    room_id?: boolean;
    status?: boolean;
    opened_at?: boolean;
    released_at?: boolean;
    closed_at?: boolean;
    session_subject_id_relation?: boolean | Prisma.SessionSubjectsDefaultArgs<ExtArgs>;
    room_id_relation?: boolean | Prisma.ExamRoomsDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["sessionRooms"]>;
export type SessionRoomsSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    session_subject_id?: boolean;
    room_id?: boolean;
    status?: boolean;
    opened_at?: boolean;
    released_at?: boolean;
    closed_at?: boolean;
    session_subject_id_relation?: boolean | Prisma.SessionSubjectsDefaultArgs<ExtArgs>;
    room_id_relation?: boolean | Prisma.ExamRoomsDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["sessionRooms"]>;
export type SessionRoomsSelectScalar = {
    id?: boolean;
    session_subject_id?: boolean;
    room_id?: boolean;
    status?: boolean;
    opened_at?: boolean;
    released_at?: boolean;
    closed_at?: boolean;
};
export type SessionRoomsOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "session_subject_id" | "room_id" | "status" | "opened_at" | "released_at" | "closed_at", ExtArgs["result"]["sessionRooms"]>;
export type SessionRoomsInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    session_subject_id_relation?: boolean | Prisma.SessionSubjectsDefaultArgs<ExtArgs>;
    room_id_relation?: boolean | Prisma.ExamRoomsDefaultArgs<ExtArgs>;
    room_proctors_session_room_id_rel?: boolean | Prisma.SessionRooms$room_proctors_session_room_id_relArgs<ExtArgs>;
    exam_registrations_session_room_id_rel?: boolean | Prisma.SessionRooms$exam_registrations_session_room_id_relArgs<ExtArgs>;
    room_events_session_room_id_rel?: boolean | Prisma.SessionRooms$room_events_session_room_id_relArgs<ExtArgs>;
    time_adjustment_requests_session_room_id_rel?: boolean | Prisma.SessionRooms$time_adjustment_requests_session_room_id_relArgs<ExtArgs>;
    _count?: boolean | Prisma.SessionRoomsCountOutputTypeDefaultArgs<ExtArgs>;
};
export type SessionRoomsIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    session_subject_id_relation?: boolean | Prisma.SessionSubjectsDefaultArgs<ExtArgs>;
    room_id_relation?: boolean | Prisma.ExamRoomsDefaultArgs<ExtArgs>;
};
export type SessionRoomsIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    session_subject_id_relation?: boolean | Prisma.SessionSubjectsDefaultArgs<ExtArgs>;
    room_id_relation?: boolean | Prisma.ExamRoomsDefaultArgs<ExtArgs>;
};
export type $SessionRoomsPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "SessionRooms";
    objects: {
        session_subject_id_relation: Prisma.$SessionSubjectsPayload<ExtArgs>;
        room_id_relation: Prisma.$ExamRoomsPayload<ExtArgs>;
        room_proctors_session_room_id_rel: Prisma.$RoomProctorsPayload<ExtArgs>[];
        exam_registrations_session_room_id_rel: Prisma.$ExamRegistrationsPayload<ExtArgs>[];
        room_events_session_room_id_rel: Prisma.$RoomEventsPayload<ExtArgs>[];
        time_adjustment_requests_session_room_id_rel: Prisma.$TimeAdjustmentRequestsPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        session_subject_id: string;
        room_id: string;
        status: string;
        opened_at: Date | null;
        released_at: Date | null;
        closed_at: Date | null;
    }, ExtArgs["result"]["sessionRooms"]>;
    composites: {};
};
export type SessionRoomsGetPayload<S extends boolean | null | undefined | SessionRoomsDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$SessionRoomsPayload, S>;
export type SessionRoomsCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<SessionRoomsFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: SessionRoomsCountAggregateInputType | true;
};
export interface SessionRoomsDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['SessionRooms'];
        meta: {
            name: 'SessionRooms';
        };
    };
    findUnique<T extends SessionRoomsFindUniqueArgs>(args: Prisma.SelectSubset<T, SessionRoomsFindUniqueArgs<ExtArgs>>): Prisma.Prisma__SessionRoomsClient<runtime.Types.Result.GetResult<Prisma.$SessionRoomsPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends SessionRoomsFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, SessionRoomsFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__SessionRoomsClient<runtime.Types.Result.GetResult<Prisma.$SessionRoomsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends SessionRoomsFindFirstArgs>(args?: Prisma.SelectSubset<T, SessionRoomsFindFirstArgs<ExtArgs>>): Prisma.Prisma__SessionRoomsClient<runtime.Types.Result.GetResult<Prisma.$SessionRoomsPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends SessionRoomsFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, SessionRoomsFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__SessionRoomsClient<runtime.Types.Result.GetResult<Prisma.$SessionRoomsPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends SessionRoomsFindManyArgs>(args?: Prisma.SelectSubset<T, SessionRoomsFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SessionRoomsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends SessionRoomsCreateArgs>(args: Prisma.SelectSubset<T, SessionRoomsCreateArgs<ExtArgs>>): Prisma.Prisma__SessionRoomsClient<runtime.Types.Result.GetResult<Prisma.$SessionRoomsPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends SessionRoomsCreateManyArgs>(args?: Prisma.SelectSubset<T, SessionRoomsCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends SessionRoomsCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, SessionRoomsCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SessionRoomsPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends SessionRoomsDeleteArgs>(args: Prisma.SelectSubset<T, SessionRoomsDeleteArgs<ExtArgs>>): Prisma.Prisma__SessionRoomsClient<runtime.Types.Result.GetResult<Prisma.$SessionRoomsPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends SessionRoomsUpdateArgs>(args: Prisma.SelectSubset<T, SessionRoomsUpdateArgs<ExtArgs>>): Prisma.Prisma__SessionRoomsClient<runtime.Types.Result.GetResult<Prisma.$SessionRoomsPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends SessionRoomsDeleteManyArgs>(args?: Prisma.SelectSubset<T, SessionRoomsDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends SessionRoomsUpdateManyArgs>(args: Prisma.SelectSubset<T, SessionRoomsUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends SessionRoomsUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, SessionRoomsUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SessionRoomsPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends SessionRoomsUpsertArgs>(args: Prisma.SelectSubset<T, SessionRoomsUpsertArgs<ExtArgs>>): Prisma.Prisma__SessionRoomsClient<runtime.Types.Result.GetResult<Prisma.$SessionRoomsPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends SessionRoomsCountArgs>(args?: Prisma.Subset<T, SessionRoomsCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], SessionRoomsCountAggregateOutputType> : number>;
    aggregate<T extends SessionRoomsAggregateArgs>(args: Prisma.Subset<T, SessionRoomsAggregateArgs>): Prisma.PrismaPromise<GetSessionRoomsAggregateType<T>>;
    groupBy<T extends SessionRoomsGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: SessionRoomsGroupByArgs['orderBy'];
    } : {
        orderBy?: SessionRoomsGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, SessionRoomsGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSessionRoomsGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: SessionRoomsFieldRefs;
}
export interface Prisma__SessionRoomsClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    session_subject_id_relation<T extends Prisma.SessionSubjectsDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.SessionSubjectsDefaultArgs<ExtArgs>>): Prisma.Prisma__SessionSubjectsClient<runtime.Types.Result.GetResult<Prisma.$SessionSubjectsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    room_id_relation<T extends Prisma.ExamRoomsDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.ExamRoomsDefaultArgs<ExtArgs>>): Prisma.Prisma__ExamRoomsClient<runtime.Types.Result.GetResult<Prisma.$ExamRoomsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    room_proctors_session_room_id_rel<T extends Prisma.SessionRooms$room_proctors_session_room_id_relArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.SessionRooms$room_proctors_session_room_id_relArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$RoomProctorsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    exam_registrations_session_room_id_rel<T extends Prisma.SessionRooms$exam_registrations_session_room_id_relArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.SessionRooms$exam_registrations_session_room_id_relArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ExamRegistrationsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    room_events_session_room_id_rel<T extends Prisma.SessionRooms$room_events_session_room_id_relArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.SessionRooms$room_events_session_room_id_relArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$RoomEventsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    time_adjustment_requests_session_room_id_rel<T extends Prisma.SessionRooms$time_adjustment_requests_session_room_id_relArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.SessionRooms$time_adjustment_requests_session_room_id_relArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$TimeAdjustmentRequestsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface SessionRoomsFieldRefs {
    readonly id: Prisma.FieldRef<"SessionRooms", 'String'>;
    readonly session_subject_id: Prisma.FieldRef<"SessionRooms", 'String'>;
    readonly room_id: Prisma.FieldRef<"SessionRooms", 'String'>;
    readonly status: Prisma.FieldRef<"SessionRooms", 'String'>;
    readonly opened_at: Prisma.FieldRef<"SessionRooms", 'DateTime'>;
    readonly released_at: Prisma.FieldRef<"SessionRooms", 'DateTime'>;
    readonly closed_at: Prisma.FieldRef<"SessionRooms", 'DateTime'>;
}
export type SessionRoomsFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SessionRoomsSelect<ExtArgs> | null;
    omit?: Prisma.SessionRoomsOmit<ExtArgs> | null;
    include?: Prisma.SessionRoomsInclude<ExtArgs> | null;
    where: Prisma.SessionRoomsWhereUniqueInput;
};
export type SessionRoomsFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SessionRoomsSelect<ExtArgs> | null;
    omit?: Prisma.SessionRoomsOmit<ExtArgs> | null;
    include?: Prisma.SessionRoomsInclude<ExtArgs> | null;
    where: Prisma.SessionRoomsWhereUniqueInput;
};
export type SessionRoomsFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type SessionRoomsFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type SessionRoomsFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type SessionRoomsCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SessionRoomsSelect<ExtArgs> | null;
    omit?: Prisma.SessionRoomsOmit<ExtArgs> | null;
    include?: Prisma.SessionRoomsInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.SessionRoomsCreateInput, Prisma.SessionRoomsUncheckedCreateInput>;
};
export type SessionRoomsCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.SessionRoomsCreateManyInput | Prisma.SessionRoomsCreateManyInput[];
    skipDuplicates?: boolean;
};
export type SessionRoomsCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SessionRoomsSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.SessionRoomsOmit<ExtArgs> | null;
    data: Prisma.SessionRoomsCreateManyInput | Prisma.SessionRoomsCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.SessionRoomsIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type SessionRoomsUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SessionRoomsSelect<ExtArgs> | null;
    omit?: Prisma.SessionRoomsOmit<ExtArgs> | null;
    include?: Prisma.SessionRoomsInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.SessionRoomsUpdateInput, Prisma.SessionRoomsUncheckedUpdateInput>;
    where: Prisma.SessionRoomsWhereUniqueInput;
};
export type SessionRoomsUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.SessionRoomsUpdateManyMutationInput, Prisma.SessionRoomsUncheckedUpdateManyInput>;
    where?: Prisma.SessionRoomsWhereInput;
    limit?: number;
};
export type SessionRoomsUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SessionRoomsSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.SessionRoomsOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.SessionRoomsUpdateManyMutationInput, Prisma.SessionRoomsUncheckedUpdateManyInput>;
    where?: Prisma.SessionRoomsWhereInput;
    limit?: number;
    include?: Prisma.SessionRoomsIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type SessionRoomsUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SessionRoomsSelect<ExtArgs> | null;
    omit?: Prisma.SessionRoomsOmit<ExtArgs> | null;
    include?: Prisma.SessionRoomsInclude<ExtArgs> | null;
    where: Prisma.SessionRoomsWhereUniqueInput;
    create: Prisma.XOR<Prisma.SessionRoomsCreateInput, Prisma.SessionRoomsUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.SessionRoomsUpdateInput, Prisma.SessionRoomsUncheckedUpdateInput>;
};
export type SessionRoomsDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SessionRoomsSelect<ExtArgs> | null;
    omit?: Prisma.SessionRoomsOmit<ExtArgs> | null;
    include?: Prisma.SessionRoomsInclude<ExtArgs> | null;
    where: Prisma.SessionRoomsWhereUniqueInput;
};
export type SessionRoomsDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SessionRoomsWhereInput;
    limit?: number;
};
export type SessionRooms$room_proctors_session_room_id_relArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.RoomProctorsSelect<ExtArgs> | null;
    omit?: Prisma.RoomProctorsOmit<ExtArgs> | null;
    include?: Prisma.RoomProctorsInclude<ExtArgs> | null;
    where?: Prisma.RoomProctorsWhereInput;
    orderBy?: Prisma.RoomProctorsOrderByWithRelationInput | Prisma.RoomProctorsOrderByWithRelationInput[];
    cursor?: Prisma.RoomProctorsWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.RoomProctorsScalarFieldEnum | Prisma.RoomProctorsScalarFieldEnum[];
};
export type SessionRooms$exam_registrations_session_room_id_relArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ExamRegistrationsSelect<ExtArgs> | null;
    omit?: Prisma.ExamRegistrationsOmit<ExtArgs> | null;
    include?: Prisma.ExamRegistrationsInclude<ExtArgs> | null;
    where?: Prisma.ExamRegistrationsWhereInput;
    orderBy?: Prisma.ExamRegistrationsOrderByWithRelationInput | Prisma.ExamRegistrationsOrderByWithRelationInput[];
    cursor?: Prisma.ExamRegistrationsWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ExamRegistrationsScalarFieldEnum | Prisma.ExamRegistrationsScalarFieldEnum[];
};
export type SessionRooms$room_events_session_room_id_relArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.RoomEventsSelect<ExtArgs> | null;
    omit?: Prisma.RoomEventsOmit<ExtArgs> | null;
    include?: Prisma.RoomEventsInclude<ExtArgs> | null;
    where?: Prisma.RoomEventsWhereInput;
    orderBy?: Prisma.RoomEventsOrderByWithRelationInput | Prisma.RoomEventsOrderByWithRelationInput[];
    cursor?: Prisma.RoomEventsWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.RoomEventsScalarFieldEnum | Prisma.RoomEventsScalarFieldEnum[];
};
export type SessionRooms$time_adjustment_requests_session_room_id_relArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.TimeAdjustmentRequestsSelect<ExtArgs> | null;
    omit?: Prisma.TimeAdjustmentRequestsOmit<ExtArgs> | null;
    include?: Prisma.TimeAdjustmentRequestsInclude<ExtArgs> | null;
    where?: Prisma.TimeAdjustmentRequestsWhereInput;
    orderBy?: Prisma.TimeAdjustmentRequestsOrderByWithRelationInput | Prisma.TimeAdjustmentRequestsOrderByWithRelationInput[];
    cursor?: Prisma.TimeAdjustmentRequestsWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.TimeAdjustmentRequestsScalarFieldEnum | Prisma.TimeAdjustmentRequestsScalarFieldEnum[];
};
export type SessionRoomsDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SessionRoomsSelect<ExtArgs> | null;
    omit?: Prisma.SessionRoomsOmit<ExtArgs> | null;
    include?: Prisma.SessionRoomsInclude<ExtArgs> | null;
};
