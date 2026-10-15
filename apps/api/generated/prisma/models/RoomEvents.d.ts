import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type RoomEventsModel = runtime.Types.Result.DefaultSelection<Prisma.$RoomEventsPayload>;
export type AggregateRoomEvents = {
    _count: RoomEventsCountAggregateOutputType | null;
    _min: RoomEventsMinAggregateOutputType | null;
    _max: RoomEventsMaxAggregateOutputType | null;
};
export type RoomEventsMinAggregateOutputType = {
    id: string | null;
    session_room_id: string | null;
    registration_id: string | null;
    proctor_id: string | null;
    type: string | null;
    created_at: Date | null;
};
export type RoomEventsMaxAggregateOutputType = {
    id: string | null;
    session_room_id: string | null;
    registration_id: string | null;
    proctor_id: string | null;
    type: string | null;
    created_at: Date | null;
};
export type RoomEventsCountAggregateOutputType = {
    id: number;
    session_room_id: number;
    registration_id: number;
    proctor_id: number;
    type: number;
    detail: number;
    created_at: number;
    _all: number;
};
export type RoomEventsMinAggregateInputType = {
    id?: true;
    session_room_id?: true;
    registration_id?: true;
    proctor_id?: true;
    type?: true;
    created_at?: true;
};
export type RoomEventsMaxAggregateInputType = {
    id?: true;
    session_room_id?: true;
    registration_id?: true;
    proctor_id?: true;
    type?: true;
    created_at?: true;
};
export type RoomEventsCountAggregateInputType = {
    id?: true;
    session_room_id?: true;
    registration_id?: true;
    proctor_id?: true;
    type?: true;
    detail?: true;
    created_at?: true;
    _all?: true;
};
export type RoomEventsAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.RoomEventsWhereInput;
    orderBy?: Prisma.RoomEventsOrderByWithRelationInput | Prisma.RoomEventsOrderByWithRelationInput[];
    cursor?: Prisma.RoomEventsWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | RoomEventsCountAggregateInputType;
    _min?: RoomEventsMinAggregateInputType;
    _max?: RoomEventsMaxAggregateInputType;
};
export type GetRoomEventsAggregateType<T extends RoomEventsAggregateArgs> = {
    [P in keyof T & keyof AggregateRoomEvents]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateRoomEvents[P]> : Prisma.GetScalarType<T[P], AggregateRoomEvents[P]>;
};
export type RoomEventsGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.RoomEventsWhereInput;
    orderBy?: Prisma.RoomEventsOrderByWithAggregationInput | Prisma.RoomEventsOrderByWithAggregationInput[];
    by: Prisma.RoomEventsScalarFieldEnum[] | Prisma.RoomEventsScalarFieldEnum;
    having?: Prisma.RoomEventsScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: RoomEventsCountAggregateInputType | true;
    _min?: RoomEventsMinAggregateInputType;
    _max?: RoomEventsMaxAggregateInputType;
};
export type RoomEventsGroupByOutputType = {
    id: string;
    session_room_id: string;
    registration_id: string | null;
    proctor_id: string | null;
    type: string;
    detail: runtime.JsonValue;
    created_at: Date;
    _count: RoomEventsCountAggregateOutputType | null;
    _min: RoomEventsMinAggregateOutputType | null;
    _max: RoomEventsMaxAggregateOutputType | null;
};
export type GetRoomEventsGroupByPayload<T extends RoomEventsGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<RoomEventsGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof RoomEventsGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], RoomEventsGroupByOutputType[P]> : Prisma.GetScalarType<T[P], RoomEventsGroupByOutputType[P]>;
}>>;
export type RoomEventsWhereInput = {
    AND?: Prisma.RoomEventsWhereInput | Prisma.RoomEventsWhereInput[];
    OR?: Prisma.RoomEventsWhereInput[];
    NOT?: Prisma.RoomEventsWhereInput | Prisma.RoomEventsWhereInput[];
    id?: Prisma.UuidFilter<"RoomEvents"> | string;
    session_room_id?: Prisma.UuidFilter<"RoomEvents"> | string;
    registration_id?: Prisma.UuidNullableFilter<"RoomEvents"> | string | null;
    proctor_id?: Prisma.UuidNullableFilter<"RoomEvents"> | string | null;
    type?: Prisma.StringFilter<"RoomEvents"> | string;
    detail?: Prisma.JsonFilter<"RoomEvents">;
    created_at?: Prisma.DateTimeFilter<"RoomEvents"> | Date | string;
    session_room_id_relation?: Prisma.XOR<Prisma.SessionRoomsScalarRelationFilter, Prisma.SessionRoomsWhereInput>;
    registration_id_relation?: Prisma.XOR<Prisma.ExamRegistrationsNullableScalarRelationFilter, Prisma.ExamRegistrationsWhereInput> | null;
    proctor_id_relation?: Prisma.XOR<Prisma.LecturersNullableScalarRelationFilter, Prisma.LecturersWhereInput> | null;
};
export type RoomEventsOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    session_room_id?: Prisma.SortOrder;
    registration_id?: Prisma.SortOrderInput | Prisma.SortOrder;
    proctor_id?: Prisma.SortOrderInput | Prisma.SortOrder;
    type?: Prisma.SortOrder;
    detail?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
    session_room_id_relation?: Prisma.SessionRoomsOrderByWithRelationInput;
    registration_id_relation?: Prisma.ExamRegistrationsOrderByWithRelationInput;
    proctor_id_relation?: Prisma.LecturersOrderByWithRelationInput;
};
export type RoomEventsWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.RoomEventsWhereInput | Prisma.RoomEventsWhereInput[];
    OR?: Prisma.RoomEventsWhereInput[];
    NOT?: Prisma.RoomEventsWhereInput | Prisma.RoomEventsWhereInput[];
    session_room_id?: Prisma.UuidFilter<"RoomEvents"> | string;
    registration_id?: Prisma.UuidNullableFilter<"RoomEvents"> | string | null;
    proctor_id?: Prisma.UuidNullableFilter<"RoomEvents"> | string | null;
    type?: Prisma.StringFilter<"RoomEvents"> | string;
    detail?: Prisma.JsonFilter<"RoomEvents">;
    created_at?: Prisma.DateTimeFilter<"RoomEvents"> | Date | string;
    session_room_id_relation?: Prisma.XOR<Prisma.SessionRoomsScalarRelationFilter, Prisma.SessionRoomsWhereInput>;
    registration_id_relation?: Prisma.XOR<Prisma.ExamRegistrationsNullableScalarRelationFilter, Prisma.ExamRegistrationsWhereInput> | null;
    proctor_id_relation?: Prisma.XOR<Prisma.LecturersNullableScalarRelationFilter, Prisma.LecturersWhereInput> | null;
}, "id">;
export type RoomEventsOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    session_room_id?: Prisma.SortOrder;
    registration_id?: Prisma.SortOrderInput | Prisma.SortOrder;
    proctor_id?: Prisma.SortOrderInput | Prisma.SortOrder;
    type?: Prisma.SortOrder;
    detail?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
    _count?: Prisma.RoomEventsCountOrderByAggregateInput;
    _max?: Prisma.RoomEventsMaxOrderByAggregateInput;
    _min?: Prisma.RoomEventsMinOrderByAggregateInput;
};
export type RoomEventsScalarWhereWithAggregatesInput = {
    AND?: Prisma.RoomEventsScalarWhereWithAggregatesInput | Prisma.RoomEventsScalarWhereWithAggregatesInput[];
    OR?: Prisma.RoomEventsScalarWhereWithAggregatesInput[];
    NOT?: Prisma.RoomEventsScalarWhereWithAggregatesInput | Prisma.RoomEventsScalarWhereWithAggregatesInput[];
    id?: Prisma.UuidWithAggregatesFilter<"RoomEvents"> | string;
    session_room_id?: Prisma.UuidWithAggregatesFilter<"RoomEvents"> | string;
    registration_id?: Prisma.UuidNullableWithAggregatesFilter<"RoomEvents"> | string | null;
    proctor_id?: Prisma.UuidNullableWithAggregatesFilter<"RoomEvents"> | string | null;
    type?: Prisma.StringWithAggregatesFilter<"RoomEvents"> | string;
    detail?: Prisma.JsonWithAggregatesFilter<"RoomEvents">;
    created_at?: Prisma.DateTimeWithAggregatesFilter<"RoomEvents"> | Date | string;
};
export type RoomEventsCreateInput = {
    id?: string;
    type: string;
    detail: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    created_at?: Date | string;
    session_room_id_relation: Prisma.SessionRoomsCreateNestedOneWithoutRoom_events_session_room_id_relInput;
    registration_id_relation?: Prisma.ExamRegistrationsCreateNestedOneWithoutRoom_events_registration_id_relInput;
    proctor_id_relation?: Prisma.LecturersCreateNestedOneWithoutRoom_events_proctor_id_relInput;
};
export type RoomEventsUncheckedCreateInput = {
    id?: string;
    session_room_id: string;
    registration_id?: string | null;
    proctor_id?: string | null;
    type: string;
    detail: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    created_at?: Date | string;
};
export type RoomEventsUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.StringFieldUpdateOperationsInput | string;
    detail?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    session_room_id_relation?: Prisma.SessionRoomsUpdateOneRequiredWithoutRoom_events_session_room_id_relNestedInput;
    registration_id_relation?: Prisma.ExamRegistrationsUpdateOneWithoutRoom_events_registration_id_relNestedInput;
    proctor_id_relation?: Prisma.LecturersUpdateOneWithoutRoom_events_proctor_id_relNestedInput;
};
export type RoomEventsUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    session_room_id?: Prisma.StringFieldUpdateOperationsInput | string;
    registration_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    proctor_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    type?: Prisma.StringFieldUpdateOperationsInput | string;
    detail?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type RoomEventsCreateManyInput = {
    id?: string;
    session_room_id: string;
    registration_id?: string | null;
    proctor_id?: string | null;
    type: string;
    detail: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    created_at?: Date | string;
};
export type RoomEventsUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.StringFieldUpdateOperationsInput | string;
    detail?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type RoomEventsUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    session_room_id?: Prisma.StringFieldUpdateOperationsInput | string;
    registration_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    proctor_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    type?: Prisma.StringFieldUpdateOperationsInput | string;
    detail?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type RoomEventsListRelationFilter = {
    every?: Prisma.RoomEventsWhereInput;
    some?: Prisma.RoomEventsWhereInput;
    none?: Prisma.RoomEventsWhereInput;
};
export type RoomEventsOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type RoomEventsCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    session_room_id?: Prisma.SortOrder;
    registration_id?: Prisma.SortOrder;
    proctor_id?: Prisma.SortOrder;
    type?: Prisma.SortOrder;
    detail?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
};
export type RoomEventsMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    session_room_id?: Prisma.SortOrder;
    registration_id?: Prisma.SortOrder;
    proctor_id?: Prisma.SortOrder;
    type?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
};
export type RoomEventsMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    session_room_id?: Prisma.SortOrder;
    registration_id?: Prisma.SortOrder;
    proctor_id?: Prisma.SortOrder;
    type?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
};
export type RoomEventsCreateNestedManyWithoutProctor_id_relationInput = {
    create?: Prisma.XOR<Prisma.RoomEventsCreateWithoutProctor_id_relationInput, Prisma.RoomEventsUncheckedCreateWithoutProctor_id_relationInput> | Prisma.RoomEventsCreateWithoutProctor_id_relationInput[] | Prisma.RoomEventsUncheckedCreateWithoutProctor_id_relationInput[];
    connectOrCreate?: Prisma.RoomEventsCreateOrConnectWithoutProctor_id_relationInput | Prisma.RoomEventsCreateOrConnectWithoutProctor_id_relationInput[];
    createMany?: Prisma.RoomEventsCreateManyProctor_id_relationInputEnvelope;
    connect?: Prisma.RoomEventsWhereUniqueInput | Prisma.RoomEventsWhereUniqueInput[];
};
export type RoomEventsUncheckedCreateNestedManyWithoutProctor_id_relationInput = {
    create?: Prisma.XOR<Prisma.RoomEventsCreateWithoutProctor_id_relationInput, Prisma.RoomEventsUncheckedCreateWithoutProctor_id_relationInput> | Prisma.RoomEventsCreateWithoutProctor_id_relationInput[] | Prisma.RoomEventsUncheckedCreateWithoutProctor_id_relationInput[];
    connectOrCreate?: Prisma.RoomEventsCreateOrConnectWithoutProctor_id_relationInput | Prisma.RoomEventsCreateOrConnectWithoutProctor_id_relationInput[];
    createMany?: Prisma.RoomEventsCreateManyProctor_id_relationInputEnvelope;
    connect?: Prisma.RoomEventsWhereUniqueInput | Prisma.RoomEventsWhereUniqueInput[];
};
export type RoomEventsUpdateManyWithoutProctor_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.RoomEventsCreateWithoutProctor_id_relationInput, Prisma.RoomEventsUncheckedCreateWithoutProctor_id_relationInput> | Prisma.RoomEventsCreateWithoutProctor_id_relationInput[] | Prisma.RoomEventsUncheckedCreateWithoutProctor_id_relationInput[];
    connectOrCreate?: Prisma.RoomEventsCreateOrConnectWithoutProctor_id_relationInput | Prisma.RoomEventsCreateOrConnectWithoutProctor_id_relationInput[];
    upsert?: Prisma.RoomEventsUpsertWithWhereUniqueWithoutProctor_id_relationInput | Prisma.RoomEventsUpsertWithWhereUniqueWithoutProctor_id_relationInput[];
    createMany?: Prisma.RoomEventsCreateManyProctor_id_relationInputEnvelope;
    set?: Prisma.RoomEventsWhereUniqueInput | Prisma.RoomEventsWhereUniqueInput[];
    disconnect?: Prisma.RoomEventsWhereUniqueInput | Prisma.RoomEventsWhereUniqueInput[];
    delete?: Prisma.RoomEventsWhereUniqueInput | Prisma.RoomEventsWhereUniqueInput[];
    connect?: Prisma.RoomEventsWhereUniqueInput | Prisma.RoomEventsWhereUniqueInput[];
    update?: Prisma.RoomEventsUpdateWithWhereUniqueWithoutProctor_id_relationInput | Prisma.RoomEventsUpdateWithWhereUniqueWithoutProctor_id_relationInput[];
    updateMany?: Prisma.RoomEventsUpdateManyWithWhereWithoutProctor_id_relationInput | Prisma.RoomEventsUpdateManyWithWhereWithoutProctor_id_relationInput[];
    deleteMany?: Prisma.RoomEventsScalarWhereInput | Prisma.RoomEventsScalarWhereInput[];
};
export type RoomEventsUncheckedUpdateManyWithoutProctor_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.RoomEventsCreateWithoutProctor_id_relationInput, Prisma.RoomEventsUncheckedCreateWithoutProctor_id_relationInput> | Prisma.RoomEventsCreateWithoutProctor_id_relationInput[] | Prisma.RoomEventsUncheckedCreateWithoutProctor_id_relationInput[];
    connectOrCreate?: Prisma.RoomEventsCreateOrConnectWithoutProctor_id_relationInput | Prisma.RoomEventsCreateOrConnectWithoutProctor_id_relationInput[];
    upsert?: Prisma.RoomEventsUpsertWithWhereUniqueWithoutProctor_id_relationInput | Prisma.RoomEventsUpsertWithWhereUniqueWithoutProctor_id_relationInput[];
    createMany?: Prisma.RoomEventsCreateManyProctor_id_relationInputEnvelope;
    set?: Prisma.RoomEventsWhereUniqueInput | Prisma.RoomEventsWhereUniqueInput[];
    disconnect?: Prisma.RoomEventsWhereUniqueInput | Prisma.RoomEventsWhereUniqueInput[];
    delete?: Prisma.RoomEventsWhereUniqueInput | Prisma.RoomEventsWhereUniqueInput[];
    connect?: Prisma.RoomEventsWhereUniqueInput | Prisma.RoomEventsWhereUniqueInput[];
    update?: Prisma.RoomEventsUpdateWithWhereUniqueWithoutProctor_id_relationInput | Prisma.RoomEventsUpdateWithWhereUniqueWithoutProctor_id_relationInput[];
    updateMany?: Prisma.RoomEventsUpdateManyWithWhereWithoutProctor_id_relationInput | Prisma.RoomEventsUpdateManyWithWhereWithoutProctor_id_relationInput[];
    deleteMany?: Prisma.RoomEventsScalarWhereInput | Prisma.RoomEventsScalarWhereInput[];
};
export type RoomEventsCreateNestedManyWithoutSession_room_id_relationInput = {
    create?: Prisma.XOR<Prisma.RoomEventsCreateWithoutSession_room_id_relationInput, Prisma.RoomEventsUncheckedCreateWithoutSession_room_id_relationInput> | Prisma.RoomEventsCreateWithoutSession_room_id_relationInput[] | Prisma.RoomEventsUncheckedCreateWithoutSession_room_id_relationInput[];
    connectOrCreate?: Prisma.RoomEventsCreateOrConnectWithoutSession_room_id_relationInput | Prisma.RoomEventsCreateOrConnectWithoutSession_room_id_relationInput[];
    createMany?: Prisma.RoomEventsCreateManySession_room_id_relationInputEnvelope;
    connect?: Prisma.RoomEventsWhereUniqueInput | Prisma.RoomEventsWhereUniqueInput[];
};
export type RoomEventsUncheckedCreateNestedManyWithoutSession_room_id_relationInput = {
    create?: Prisma.XOR<Prisma.RoomEventsCreateWithoutSession_room_id_relationInput, Prisma.RoomEventsUncheckedCreateWithoutSession_room_id_relationInput> | Prisma.RoomEventsCreateWithoutSession_room_id_relationInput[] | Prisma.RoomEventsUncheckedCreateWithoutSession_room_id_relationInput[];
    connectOrCreate?: Prisma.RoomEventsCreateOrConnectWithoutSession_room_id_relationInput | Prisma.RoomEventsCreateOrConnectWithoutSession_room_id_relationInput[];
    createMany?: Prisma.RoomEventsCreateManySession_room_id_relationInputEnvelope;
    connect?: Prisma.RoomEventsWhereUniqueInput | Prisma.RoomEventsWhereUniqueInput[];
};
export type RoomEventsUpdateManyWithoutSession_room_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.RoomEventsCreateWithoutSession_room_id_relationInput, Prisma.RoomEventsUncheckedCreateWithoutSession_room_id_relationInput> | Prisma.RoomEventsCreateWithoutSession_room_id_relationInput[] | Prisma.RoomEventsUncheckedCreateWithoutSession_room_id_relationInput[];
    connectOrCreate?: Prisma.RoomEventsCreateOrConnectWithoutSession_room_id_relationInput | Prisma.RoomEventsCreateOrConnectWithoutSession_room_id_relationInput[];
    upsert?: Prisma.RoomEventsUpsertWithWhereUniqueWithoutSession_room_id_relationInput | Prisma.RoomEventsUpsertWithWhereUniqueWithoutSession_room_id_relationInput[];
    createMany?: Prisma.RoomEventsCreateManySession_room_id_relationInputEnvelope;
    set?: Prisma.RoomEventsWhereUniqueInput | Prisma.RoomEventsWhereUniqueInput[];
    disconnect?: Prisma.RoomEventsWhereUniqueInput | Prisma.RoomEventsWhereUniqueInput[];
    delete?: Prisma.RoomEventsWhereUniqueInput | Prisma.RoomEventsWhereUniqueInput[];
    connect?: Prisma.RoomEventsWhereUniqueInput | Prisma.RoomEventsWhereUniqueInput[];
    update?: Prisma.RoomEventsUpdateWithWhereUniqueWithoutSession_room_id_relationInput | Prisma.RoomEventsUpdateWithWhereUniqueWithoutSession_room_id_relationInput[];
    updateMany?: Prisma.RoomEventsUpdateManyWithWhereWithoutSession_room_id_relationInput | Prisma.RoomEventsUpdateManyWithWhereWithoutSession_room_id_relationInput[];
    deleteMany?: Prisma.RoomEventsScalarWhereInput | Prisma.RoomEventsScalarWhereInput[];
};
export type RoomEventsUncheckedUpdateManyWithoutSession_room_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.RoomEventsCreateWithoutSession_room_id_relationInput, Prisma.RoomEventsUncheckedCreateWithoutSession_room_id_relationInput> | Prisma.RoomEventsCreateWithoutSession_room_id_relationInput[] | Prisma.RoomEventsUncheckedCreateWithoutSession_room_id_relationInput[];
    connectOrCreate?: Prisma.RoomEventsCreateOrConnectWithoutSession_room_id_relationInput | Prisma.RoomEventsCreateOrConnectWithoutSession_room_id_relationInput[];
    upsert?: Prisma.RoomEventsUpsertWithWhereUniqueWithoutSession_room_id_relationInput | Prisma.RoomEventsUpsertWithWhereUniqueWithoutSession_room_id_relationInput[];
    createMany?: Prisma.RoomEventsCreateManySession_room_id_relationInputEnvelope;
    set?: Prisma.RoomEventsWhereUniqueInput | Prisma.RoomEventsWhereUniqueInput[];
    disconnect?: Prisma.RoomEventsWhereUniqueInput | Prisma.RoomEventsWhereUniqueInput[];
    delete?: Prisma.RoomEventsWhereUniqueInput | Prisma.RoomEventsWhereUniqueInput[];
    connect?: Prisma.RoomEventsWhereUniqueInput | Prisma.RoomEventsWhereUniqueInput[];
    update?: Prisma.RoomEventsUpdateWithWhereUniqueWithoutSession_room_id_relationInput | Prisma.RoomEventsUpdateWithWhereUniqueWithoutSession_room_id_relationInput[];
    updateMany?: Prisma.RoomEventsUpdateManyWithWhereWithoutSession_room_id_relationInput | Prisma.RoomEventsUpdateManyWithWhereWithoutSession_room_id_relationInput[];
    deleteMany?: Prisma.RoomEventsScalarWhereInput | Prisma.RoomEventsScalarWhereInput[];
};
export type RoomEventsCreateNestedManyWithoutRegistration_id_relationInput = {
    create?: Prisma.XOR<Prisma.RoomEventsCreateWithoutRegistration_id_relationInput, Prisma.RoomEventsUncheckedCreateWithoutRegistration_id_relationInput> | Prisma.RoomEventsCreateWithoutRegistration_id_relationInput[] | Prisma.RoomEventsUncheckedCreateWithoutRegistration_id_relationInput[];
    connectOrCreate?: Prisma.RoomEventsCreateOrConnectWithoutRegistration_id_relationInput | Prisma.RoomEventsCreateOrConnectWithoutRegistration_id_relationInput[];
    createMany?: Prisma.RoomEventsCreateManyRegistration_id_relationInputEnvelope;
    connect?: Prisma.RoomEventsWhereUniqueInput | Prisma.RoomEventsWhereUniqueInput[];
};
export type RoomEventsUncheckedCreateNestedManyWithoutRegistration_id_relationInput = {
    create?: Prisma.XOR<Prisma.RoomEventsCreateWithoutRegistration_id_relationInput, Prisma.RoomEventsUncheckedCreateWithoutRegistration_id_relationInput> | Prisma.RoomEventsCreateWithoutRegistration_id_relationInput[] | Prisma.RoomEventsUncheckedCreateWithoutRegistration_id_relationInput[];
    connectOrCreate?: Prisma.RoomEventsCreateOrConnectWithoutRegistration_id_relationInput | Prisma.RoomEventsCreateOrConnectWithoutRegistration_id_relationInput[];
    createMany?: Prisma.RoomEventsCreateManyRegistration_id_relationInputEnvelope;
    connect?: Prisma.RoomEventsWhereUniqueInput | Prisma.RoomEventsWhereUniqueInput[];
};
export type RoomEventsUpdateManyWithoutRegistration_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.RoomEventsCreateWithoutRegistration_id_relationInput, Prisma.RoomEventsUncheckedCreateWithoutRegistration_id_relationInput> | Prisma.RoomEventsCreateWithoutRegistration_id_relationInput[] | Prisma.RoomEventsUncheckedCreateWithoutRegistration_id_relationInput[];
    connectOrCreate?: Prisma.RoomEventsCreateOrConnectWithoutRegistration_id_relationInput | Prisma.RoomEventsCreateOrConnectWithoutRegistration_id_relationInput[];
    upsert?: Prisma.RoomEventsUpsertWithWhereUniqueWithoutRegistration_id_relationInput | Prisma.RoomEventsUpsertWithWhereUniqueWithoutRegistration_id_relationInput[];
    createMany?: Prisma.RoomEventsCreateManyRegistration_id_relationInputEnvelope;
    set?: Prisma.RoomEventsWhereUniqueInput | Prisma.RoomEventsWhereUniqueInput[];
    disconnect?: Prisma.RoomEventsWhereUniqueInput | Prisma.RoomEventsWhereUniqueInput[];
    delete?: Prisma.RoomEventsWhereUniqueInput | Prisma.RoomEventsWhereUniqueInput[];
    connect?: Prisma.RoomEventsWhereUniqueInput | Prisma.RoomEventsWhereUniqueInput[];
    update?: Prisma.RoomEventsUpdateWithWhereUniqueWithoutRegistration_id_relationInput | Prisma.RoomEventsUpdateWithWhereUniqueWithoutRegistration_id_relationInput[];
    updateMany?: Prisma.RoomEventsUpdateManyWithWhereWithoutRegistration_id_relationInput | Prisma.RoomEventsUpdateManyWithWhereWithoutRegistration_id_relationInput[];
    deleteMany?: Prisma.RoomEventsScalarWhereInput | Prisma.RoomEventsScalarWhereInput[];
};
export type RoomEventsUncheckedUpdateManyWithoutRegistration_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.RoomEventsCreateWithoutRegistration_id_relationInput, Prisma.RoomEventsUncheckedCreateWithoutRegistration_id_relationInput> | Prisma.RoomEventsCreateWithoutRegistration_id_relationInput[] | Prisma.RoomEventsUncheckedCreateWithoutRegistration_id_relationInput[];
    connectOrCreate?: Prisma.RoomEventsCreateOrConnectWithoutRegistration_id_relationInput | Prisma.RoomEventsCreateOrConnectWithoutRegistration_id_relationInput[];
    upsert?: Prisma.RoomEventsUpsertWithWhereUniqueWithoutRegistration_id_relationInput | Prisma.RoomEventsUpsertWithWhereUniqueWithoutRegistration_id_relationInput[];
    createMany?: Prisma.RoomEventsCreateManyRegistration_id_relationInputEnvelope;
    set?: Prisma.RoomEventsWhereUniqueInput | Prisma.RoomEventsWhereUniqueInput[];
    disconnect?: Prisma.RoomEventsWhereUniqueInput | Prisma.RoomEventsWhereUniqueInput[];
    delete?: Prisma.RoomEventsWhereUniqueInput | Prisma.RoomEventsWhereUniqueInput[];
    connect?: Prisma.RoomEventsWhereUniqueInput | Prisma.RoomEventsWhereUniqueInput[];
    update?: Prisma.RoomEventsUpdateWithWhereUniqueWithoutRegistration_id_relationInput | Prisma.RoomEventsUpdateWithWhereUniqueWithoutRegistration_id_relationInput[];
    updateMany?: Prisma.RoomEventsUpdateManyWithWhereWithoutRegistration_id_relationInput | Prisma.RoomEventsUpdateManyWithWhereWithoutRegistration_id_relationInput[];
    deleteMany?: Prisma.RoomEventsScalarWhereInput | Prisma.RoomEventsScalarWhereInput[];
};
export type RoomEventsCreateWithoutProctor_id_relationInput = {
    id?: string;
    type: string;
    detail: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    created_at?: Date | string;
    session_room_id_relation: Prisma.SessionRoomsCreateNestedOneWithoutRoom_events_session_room_id_relInput;
    registration_id_relation?: Prisma.ExamRegistrationsCreateNestedOneWithoutRoom_events_registration_id_relInput;
};
export type RoomEventsUncheckedCreateWithoutProctor_id_relationInput = {
    id?: string;
    session_room_id: string;
    registration_id?: string | null;
    type: string;
    detail: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    created_at?: Date | string;
};
export type RoomEventsCreateOrConnectWithoutProctor_id_relationInput = {
    where: Prisma.RoomEventsWhereUniqueInput;
    create: Prisma.XOR<Prisma.RoomEventsCreateWithoutProctor_id_relationInput, Prisma.RoomEventsUncheckedCreateWithoutProctor_id_relationInput>;
};
export type RoomEventsCreateManyProctor_id_relationInputEnvelope = {
    data: Prisma.RoomEventsCreateManyProctor_id_relationInput | Prisma.RoomEventsCreateManyProctor_id_relationInput[];
    skipDuplicates?: boolean;
};
export type RoomEventsUpsertWithWhereUniqueWithoutProctor_id_relationInput = {
    where: Prisma.RoomEventsWhereUniqueInput;
    update: Prisma.XOR<Prisma.RoomEventsUpdateWithoutProctor_id_relationInput, Prisma.RoomEventsUncheckedUpdateWithoutProctor_id_relationInput>;
    create: Prisma.XOR<Prisma.RoomEventsCreateWithoutProctor_id_relationInput, Prisma.RoomEventsUncheckedCreateWithoutProctor_id_relationInput>;
};
export type RoomEventsUpdateWithWhereUniqueWithoutProctor_id_relationInput = {
    where: Prisma.RoomEventsWhereUniqueInput;
    data: Prisma.XOR<Prisma.RoomEventsUpdateWithoutProctor_id_relationInput, Prisma.RoomEventsUncheckedUpdateWithoutProctor_id_relationInput>;
};
export type RoomEventsUpdateManyWithWhereWithoutProctor_id_relationInput = {
    where: Prisma.RoomEventsScalarWhereInput;
    data: Prisma.XOR<Prisma.RoomEventsUpdateManyMutationInput, Prisma.RoomEventsUncheckedUpdateManyWithoutProctor_id_relationInput>;
};
export type RoomEventsScalarWhereInput = {
    AND?: Prisma.RoomEventsScalarWhereInput | Prisma.RoomEventsScalarWhereInput[];
    OR?: Prisma.RoomEventsScalarWhereInput[];
    NOT?: Prisma.RoomEventsScalarWhereInput | Prisma.RoomEventsScalarWhereInput[];
    id?: Prisma.UuidFilter<"RoomEvents"> | string;
    session_room_id?: Prisma.UuidFilter<"RoomEvents"> | string;
    registration_id?: Prisma.UuidNullableFilter<"RoomEvents"> | string | null;
    proctor_id?: Prisma.UuidNullableFilter<"RoomEvents"> | string | null;
    type?: Prisma.StringFilter<"RoomEvents"> | string;
    detail?: Prisma.JsonFilter<"RoomEvents">;
    created_at?: Prisma.DateTimeFilter<"RoomEvents"> | Date | string;
};
export type RoomEventsCreateWithoutSession_room_id_relationInput = {
    id?: string;
    type: string;
    detail: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    created_at?: Date | string;
    registration_id_relation?: Prisma.ExamRegistrationsCreateNestedOneWithoutRoom_events_registration_id_relInput;
    proctor_id_relation?: Prisma.LecturersCreateNestedOneWithoutRoom_events_proctor_id_relInput;
};
export type RoomEventsUncheckedCreateWithoutSession_room_id_relationInput = {
    id?: string;
    registration_id?: string | null;
    proctor_id?: string | null;
    type: string;
    detail: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    created_at?: Date | string;
};
export type RoomEventsCreateOrConnectWithoutSession_room_id_relationInput = {
    where: Prisma.RoomEventsWhereUniqueInput;
    create: Prisma.XOR<Prisma.RoomEventsCreateWithoutSession_room_id_relationInput, Prisma.RoomEventsUncheckedCreateWithoutSession_room_id_relationInput>;
};
export type RoomEventsCreateManySession_room_id_relationInputEnvelope = {
    data: Prisma.RoomEventsCreateManySession_room_id_relationInput | Prisma.RoomEventsCreateManySession_room_id_relationInput[];
    skipDuplicates?: boolean;
};
export type RoomEventsUpsertWithWhereUniqueWithoutSession_room_id_relationInput = {
    where: Prisma.RoomEventsWhereUniqueInput;
    update: Prisma.XOR<Prisma.RoomEventsUpdateWithoutSession_room_id_relationInput, Prisma.RoomEventsUncheckedUpdateWithoutSession_room_id_relationInput>;
    create: Prisma.XOR<Prisma.RoomEventsCreateWithoutSession_room_id_relationInput, Prisma.RoomEventsUncheckedCreateWithoutSession_room_id_relationInput>;
};
export type RoomEventsUpdateWithWhereUniqueWithoutSession_room_id_relationInput = {
    where: Prisma.RoomEventsWhereUniqueInput;
    data: Prisma.XOR<Prisma.RoomEventsUpdateWithoutSession_room_id_relationInput, Prisma.RoomEventsUncheckedUpdateWithoutSession_room_id_relationInput>;
};
export type RoomEventsUpdateManyWithWhereWithoutSession_room_id_relationInput = {
    where: Prisma.RoomEventsScalarWhereInput;
    data: Prisma.XOR<Prisma.RoomEventsUpdateManyMutationInput, Prisma.RoomEventsUncheckedUpdateManyWithoutSession_room_id_relationInput>;
};
export type RoomEventsCreateWithoutRegistration_id_relationInput = {
    id?: string;
    type: string;
    detail: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    created_at?: Date | string;
    session_room_id_relation: Prisma.SessionRoomsCreateNestedOneWithoutRoom_events_session_room_id_relInput;
    proctor_id_relation?: Prisma.LecturersCreateNestedOneWithoutRoom_events_proctor_id_relInput;
};
export type RoomEventsUncheckedCreateWithoutRegistration_id_relationInput = {
    id?: string;
    session_room_id: string;
    proctor_id?: string | null;
    type: string;
    detail: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    created_at?: Date | string;
};
export type RoomEventsCreateOrConnectWithoutRegistration_id_relationInput = {
    where: Prisma.RoomEventsWhereUniqueInput;
    create: Prisma.XOR<Prisma.RoomEventsCreateWithoutRegistration_id_relationInput, Prisma.RoomEventsUncheckedCreateWithoutRegistration_id_relationInput>;
};
export type RoomEventsCreateManyRegistration_id_relationInputEnvelope = {
    data: Prisma.RoomEventsCreateManyRegistration_id_relationInput | Prisma.RoomEventsCreateManyRegistration_id_relationInput[];
    skipDuplicates?: boolean;
};
export type RoomEventsUpsertWithWhereUniqueWithoutRegistration_id_relationInput = {
    where: Prisma.RoomEventsWhereUniqueInput;
    update: Prisma.XOR<Prisma.RoomEventsUpdateWithoutRegistration_id_relationInput, Prisma.RoomEventsUncheckedUpdateWithoutRegistration_id_relationInput>;
    create: Prisma.XOR<Prisma.RoomEventsCreateWithoutRegistration_id_relationInput, Prisma.RoomEventsUncheckedCreateWithoutRegistration_id_relationInput>;
};
export type RoomEventsUpdateWithWhereUniqueWithoutRegistration_id_relationInput = {
    where: Prisma.RoomEventsWhereUniqueInput;
    data: Prisma.XOR<Prisma.RoomEventsUpdateWithoutRegistration_id_relationInput, Prisma.RoomEventsUncheckedUpdateWithoutRegistration_id_relationInput>;
};
export type RoomEventsUpdateManyWithWhereWithoutRegistration_id_relationInput = {
    where: Prisma.RoomEventsScalarWhereInput;
    data: Prisma.XOR<Prisma.RoomEventsUpdateManyMutationInput, Prisma.RoomEventsUncheckedUpdateManyWithoutRegistration_id_relationInput>;
};
export type RoomEventsCreateManyProctor_id_relationInput = {
    id?: string;
    session_room_id: string;
    registration_id?: string | null;
    type: string;
    detail: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    created_at?: Date | string;
};
export type RoomEventsUpdateWithoutProctor_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.StringFieldUpdateOperationsInput | string;
    detail?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    session_room_id_relation?: Prisma.SessionRoomsUpdateOneRequiredWithoutRoom_events_session_room_id_relNestedInput;
    registration_id_relation?: Prisma.ExamRegistrationsUpdateOneWithoutRoom_events_registration_id_relNestedInput;
};
export type RoomEventsUncheckedUpdateWithoutProctor_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    session_room_id?: Prisma.StringFieldUpdateOperationsInput | string;
    registration_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    type?: Prisma.StringFieldUpdateOperationsInput | string;
    detail?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type RoomEventsUncheckedUpdateManyWithoutProctor_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    session_room_id?: Prisma.StringFieldUpdateOperationsInput | string;
    registration_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    type?: Prisma.StringFieldUpdateOperationsInput | string;
    detail?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type RoomEventsCreateManySession_room_id_relationInput = {
    id?: string;
    registration_id?: string | null;
    proctor_id?: string | null;
    type: string;
    detail: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    created_at?: Date | string;
};
export type RoomEventsUpdateWithoutSession_room_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.StringFieldUpdateOperationsInput | string;
    detail?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    registration_id_relation?: Prisma.ExamRegistrationsUpdateOneWithoutRoom_events_registration_id_relNestedInput;
    proctor_id_relation?: Prisma.LecturersUpdateOneWithoutRoom_events_proctor_id_relNestedInput;
};
export type RoomEventsUncheckedUpdateWithoutSession_room_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    registration_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    proctor_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    type?: Prisma.StringFieldUpdateOperationsInput | string;
    detail?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type RoomEventsUncheckedUpdateManyWithoutSession_room_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    registration_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    proctor_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    type?: Prisma.StringFieldUpdateOperationsInput | string;
    detail?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type RoomEventsCreateManyRegistration_id_relationInput = {
    id?: string;
    session_room_id: string;
    proctor_id?: string | null;
    type: string;
    detail: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    created_at?: Date | string;
};
export type RoomEventsUpdateWithoutRegistration_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.StringFieldUpdateOperationsInput | string;
    detail?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    session_room_id_relation?: Prisma.SessionRoomsUpdateOneRequiredWithoutRoom_events_session_room_id_relNestedInput;
    proctor_id_relation?: Prisma.LecturersUpdateOneWithoutRoom_events_proctor_id_relNestedInput;
};
export type RoomEventsUncheckedUpdateWithoutRegistration_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    session_room_id?: Prisma.StringFieldUpdateOperationsInput | string;
    proctor_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    type?: Prisma.StringFieldUpdateOperationsInput | string;
    detail?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type RoomEventsUncheckedUpdateManyWithoutRegistration_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    session_room_id?: Prisma.StringFieldUpdateOperationsInput | string;
    proctor_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    type?: Prisma.StringFieldUpdateOperationsInput | string;
    detail?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type RoomEventsSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    session_room_id?: boolean;
    registration_id?: boolean;
    proctor_id?: boolean;
    type?: boolean;
    detail?: boolean;
    created_at?: boolean;
    session_room_id_relation?: boolean | Prisma.SessionRoomsDefaultArgs<ExtArgs>;
    registration_id_relation?: boolean | Prisma.RoomEvents$registration_id_relationArgs<ExtArgs>;
    proctor_id_relation?: boolean | Prisma.RoomEvents$proctor_id_relationArgs<ExtArgs>;
}, ExtArgs["result"]["roomEvents"]>;
export type RoomEventsSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    session_room_id?: boolean;
    registration_id?: boolean;
    proctor_id?: boolean;
    type?: boolean;
    detail?: boolean;
    created_at?: boolean;
    session_room_id_relation?: boolean | Prisma.SessionRoomsDefaultArgs<ExtArgs>;
    registration_id_relation?: boolean | Prisma.RoomEvents$registration_id_relationArgs<ExtArgs>;
    proctor_id_relation?: boolean | Prisma.RoomEvents$proctor_id_relationArgs<ExtArgs>;
}, ExtArgs["result"]["roomEvents"]>;
export type RoomEventsSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    session_room_id?: boolean;
    registration_id?: boolean;
    proctor_id?: boolean;
    type?: boolean;
    detail?: boolean;
    created_at?: boolean;
    session_room_id_relation?: boolean | Prisma.SessionRoomsDefaultArgs<ExtArgs>;
    registration_id_relation?: boolean | Prisma.RoomEvents$registration_id_relationArgs<ExtArgs>;
    proctor_id_relation?: boolean | Prisma.RoomEvents$proctor_id_relationArgs<ExtArgs>;
}, ExtArgs["result"]["roomEvents"]>;
export type RoomEventsSelectScalar = {
    id?: boolean;
    session_room_id?: boolean;
    registration_id?: boolean;
    proctor_id?: boolean;
    type?: boolean;
    detail?: boolean;
    created_at?: boolean;
};
export type RoomEventsOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "session_room_id" | "registration_id" | "proctor_id" | "type" | "detail" | "created_at", ExtArgs["result"]["roomEvents"]>;
export type RoomEventsInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    session_room_id_relation?: boolean | Prisma.SessionRoomsDefaultArgs<ExtArgs>;
    registration_id_relation?: boolean | Prisma.RoomEvents$registration_id_relationArgs<ExtArgs>;
    proctor_id_relation?: boolean | Prisma.RoomEvents$proctor_id_relationArgs<ExtArgs>;
};
export type RoomEventsIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    session_room_id_relation?: boolean | Prisma.SessionRoomsDefaultArgs<ExtArgs>;
    registration_id_relation?: boolean | Prisma.RoomEvents$registration_id_relationArgs<ExtArgs>;
    proctor_id_relation?: boolean | Prisma.RoomEvents$proctor_id_relationArgs<ExtArgs>;
};
export type RoomEventsIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    session_room_id_relation?: boolean | Prisma.SessionRoomsDefaultArgs<ExtArgs>;
    registration_id_relation?: boolean | Prisma.RoomEvents$registration_id_relationArgs<ExtArgs>;
    proctor_id_relation?: boolean | Prisma.RoomEvents$proctor_id_relationArgs<ExtArgs>;
};
export type $RoomEventsPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "RoomEvents";
    objects: {
        session_room_id_relation: Prisma.$SessionRoomsPayload<ExtArgs>;
        registration_id_relation: Prisma.$ExamRegistrationsPayload<ExtArgs> | null;
        proctor_id_relation: Prisma.$LecturersPayload<ExtArgs> | null;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        session_room_id: string;
        registration_id: string | null;
        proctor_id: string | null;
        type: string;
        detail: runtime.JsonValue;
        created_at: Date;
    }, ExtArgs["result"]["roomEvents"]>;
    composites: {};
};
export type RoomEventsGetPayload<S extends boolean | null | undefined | RoomEventsDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$RoomEventsPayload, S>;
export type RoomEventsCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<RoomEventsFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: RoomEventsCountAggregateInputType | true;
};
export interface RoomEventsDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['RoomEvents'];
        meta: {
            name: 'RoomEvents';
        };
    };
    findUnique<T extends RoomEventsFindUniqueArgs>(args: Prisma.SelectSubset<T, RoomEventsFindUniqueArgs<ExtArgs>>): Prisma.Prisma__RoomEventsClient<runtime.Types.Result.GetResult<Prisma.$RoomEventsPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends RoomEventsFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, RoomEventsFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__RoomEventsClient<runtime.Types.Result.GetResult<Prisma.$RoomEventsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends RoomEventsFindFirstArgs>(args?: Prisma.SelectSubset<T, RoomEventsFindFirstArgs<ExtArgs>>): Prisma.Prisma__RoomEventsClient<runtime.Types.Result.GetResult<Prisma.$RoomEventsPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends RoomEventsFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, RoomEventsFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__RoomEventsClient<runtime.Types.Result.GetResult<Prisma.$RoomEventsPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends RoomEventsFindManyArgs>(args?: Prisma.SelectSubset<T, RoomEventsFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$RoomEventsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends RoomEventsCreateArgs>(args: Prisma.SelectSubset<T, RoomEventsCreateArgs<ExtArgs>>): Prisma.Prisma__RoomEventsClient<runtime.Types.Result.GetResult<Prisma.$RoomEventsPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends RoomEventsCreateManyArgs>(args?: Prisma.SelectSubset<T, RoomEventsCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends RoomEventsCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, RoomEventsCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$RoomEventsPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends RoomEventsDeleteArgs>(args: Prisma.SelectSubset<T, RoomEventsDeleteArgs<ExtArgs>>): Prisma.Prisma__RoomEventsClient<runtime.Types.Result.GetResult<Prisma.$RoomEventsPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends RoomEventsUpdateArgs>(args: Prisma.SelectSubset<T, RoomEventsUpdateArgs<ExtArgs>>): Prisma.Prisma__RoomEventsClient<runtime.Types.Result.GetResult<Prisma.$RoomEventsPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends RoomEventsDeleteManyArgs>(args?: Prisma.SelectSubset<T, RoomEventsDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends RoomEventsUpdateManyArgs>(args: Prisma.SelectSubset<T, RoomEventsUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends RoomEventsUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, RoomEventsUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$RoomEventsPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends RoomEventsUpsertArgs>(args: Prisma.SelectSubset<T, RoomEventsUpsertArgs<ExtArgs>>): Prisma.Prisma__RoomEventsClient<runtime.Types.Result.GetResult<Prisma.$RoomEventsPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends RoomEventsCountArgs>(args?: Prisma.Subset<T, RoomEventsCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], RoomEventsCountAggregateOutputType> : number>;
    aggregate<T extends RoomEventsAggregateArgs>(args: Prisma.Subset<T, RoomEventsAggregateArgs>): Prisma.PrismaPromise<GetRoomEventsAggregateType<T>>;
    groupBy<T extends RoomEventsGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: RoomEventsGroupByArgs['orderBy'];
    } : {
        orderBy?: RoomEventsGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, RoomEventsGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetRoomEventsGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: RoomEventsFieldRefs;
}
export interface Prisma__RoomEventsClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    session_room_id_relation<T extends Prisma.SessionRoomsDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.SessionRoomsDefaultArgs<ExtArgs>>): Prisma.Prisma__SessionRoomsClient<runtime.Types.Result.GetResult<Prisma.$SessionRoomsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    registration_id_relation<T extends Prisma.RoomEvents$registration_id_relationArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.RoomEvents$registration_id_relationArgs<ExtArgs>>): Prisma.Prisma__ExamRegistrationsClient<runtime.Types.Result.GetResult<Prisma.$ExamRegistrationsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    proctor_id_relation<T extends Prisma.RoomEvents$proctor_id_relationArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.RoomEvents$proctor_id_relationArgs<ExtArgs>>): Prisma.Prisma__LecturersClient<runtime.Types.Result.GetResult<Prisma.$LecturersPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface RoomEventsFieldRefs {
    readonly id: Prisma.FieldRef<"RoomEvents", 'String'>;
    readonly session_room_id: Prisma.FieldRef<"RoomEvents", 'String'>;
    readonly registration_id: Prisma.FieldRef<"RoomEvents", 'String'>;
    readonly proctor_id: Prisma.FieldRef<"RoomEvents", 'String'>;
    readonly type: Prisma.FieldRef<"RoomEvents", 'String'>;
    readonly detail: Prisma.FieldRef<"RoomEvents", 'Json'>;
    readonly created_at: Prisma.FieldRef<"RoomEvents", 'DateTime'>;
}
export type RoomEventsFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.RoomEventsSelect<ExtArgs> | null;
    omit?: Prisma.RoomEventsOmit<ExtArgs> | null;
    include?: Prisma.RoomEventsInclude<ExtArgs> | null;
    where: Prisma.RoomEventsWhereUniqueInput;
};
export type RoomEventsFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.RoomEventsSelect<ExtArgs> | null;
    omit?: Prisma.RoomEventsOmit<ExtArgs> | null;
    include?: Prisma.RoomEventsInclude<ExtArgs> | null;
    where: Prisma.RoomEventsWhereUniqueInput;
};
export type RoomEventsFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type RoomEventsFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type RoomEventsFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type RoomEventsCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.RoomEventsSelect<ExtArgs> | null;
    omit?: Prisma.RoomEventsOmit<ExtArgs> | null;
    include?: Prisma.RoomEventsInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.RoomEventsCreateInput, Prisma.RoomEventsUncheckedCreateInput>;
};
export type RoomEventsCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.RoomEventsCreateManyInput | Prisma.RoomEventsCreateManyInput[];
    skipDuplicates?: boolean;
};
export type RoomEventsCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.RoomEventsSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.RoomEventsOmit<ExtArgs> | null;
    data: Prisma.RoomEventsCreateManyInput | Prisma.RoomEventsCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.RoomEventsIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type RoomEventsUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.RoomEventsSelect<ExtArgs> | null;
    omit?: Prisma.RoomEventsOmit<ExtArgs> | null;
    include?: Prisma.RoomEventsInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.RoomEventsUpdateInput, Prisma.RoomEventsUncheckedUpdateInput>;
    where: Prisma.RoomEventsWhereUniqueInput;
};
export type RoomEventsUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.RoomEventsUpdateManyMutationInput, Prisma.RoomEventsUncheckedUpdateManyInput>;
    where?: Prisma.RoomEventsWhereInput;
    limit?: number;
};
export type RoomEventsUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.RoomEventsSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.RoomEventsOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.RoomEventsUpdateManyMutationInput, Prisma.RoomEventsUncheckedUpdateManyInput>;
    where?: Prisma.RoomEventsWhereInput;
    limit?: number;
    include?: Prisma.RoomEventsIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type RoomEventsUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.RoomEventsSelect<ExtArgs> | null;
    omit?: Prisma.RoomEventsOmit<ExtArgs> | null;
    include?: Prisma.RoomEventsInclude<ExtArgs> | null;
    where: Prisma.RoomEventsWhereUniqueInput;
    create: Prisma.XOR<Prisma.RoomEventsCreateInput, Prisma.RoomEventsUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.RoomEventsUpdateInput, Prisma.RoomEventsUncheckedUpdateInput>;
};
export type RoomEventsDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.RoomEventsSelect<ExtArgs> | null;
    omit?: Prisma.RoomEventsOmit<ExtArgs> | null;
    include?: Prisma.RoomEventsInclude<ExtArgs> | null;
    where: Prisma.RoomEventsWhereUniqueInput;
};
export type RoomEventsDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.RoomEventsWhereInput;
    limit?: number;
};
export type RoomEvents$registration_id_relationArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ExamRegistrationsSelect<ExtArgs> | null;
    omit?: Prisma.ExamRegistrationsOmit<ExtArgs> | null;
    include?: Prisma.ExamRegistrationsInclude<ExtArgs> | null;
    where?: Prisma.ExamRegistrationsWhereInput;
};
export type RoomEvents$proctor_id_relationArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LecturersSelect<ExtArgs> | null;
    omit?: Prisma.LecturersOmit<ExtArgs> | null;
    include?: Prisma.LecturersInclude<ExtArgs> | null;
    where?: Prisma.LecturersWhereInput;
};
export type RoomEventsDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.RoomEventsSelect<ExtArgs> | null;
    omit?: Prisma.RoomEventsOmit<ExtArgs> | null;
    include?: Prisma.RoomEventsInclude<ExtArgs> | null;
};
