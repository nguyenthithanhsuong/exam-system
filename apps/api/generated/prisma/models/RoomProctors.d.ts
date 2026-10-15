import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type RoomProctorsModel = runtime.Types.Result.DefaultSelection<Prisma.$RoomProctorsPayload>;
export type AggregateRoomProctors = {
    _count: RoomProctorsCountAggregateOutputType | null;
    _min: RoomProctorsMinAggregateOutputType | null;
    _max: RoomProctorsMaxAggregateOutputType | null;
};
export type RoomProctorsMinAggregateOutputType = {
    id: string | null;
    session_room_id: string | null;
    lecturer_id: string | null;
    assigned_by: string | null;
    status: string | null;
};
export type RoomProctorsMaxAggregateOutputType = {
    id: string | null;
    session_room_id: string | null;
    lecturer_id: string | null;
    assigned_by: string | null;
    status: string | null;
};
export type RoomProctorsCountAggregateOutputType = {
    id: number;
    session_room_id: number;
    lecturer_id: number;
    assigned_by: number;
    status: number;
    _all: number;
};
export type RoomProctorsMinAggregateInputType = {
    id?: true;
    session_room_id?: true;
    lecturer_id?: true;
    assigned_by?: true;
    status?: true;
};
export type RoomProctorsMaxAggregateInputType = {
    id?: true;
    session_room_id?: true;
    lecturer_id?: true;
    assigned_by?: true;
    status?: true;
};
export type RoomProctorsCountAggregateInputType = {
    id?: true;
    session_room_id?: true;
    lecturer_id?: true;
    assigned_by?: true;
    status?: true;
    _all?: true;
};
export type RoomProctorsAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.RoomProctorsWhereInput;
    orderBy?: Prisma.RoomProctorsOrderByWithRelationInput | Prisma.RoomProctorsOrderByWithRelationInput[];
    cursor?: Prisma.RoomProctorsWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | RoomProctorsCountAggregateInputType;
    _min?: RoomProctorsMinAggregateInputType;
    _max?: RoomProctorsMaxAggregateInputType;
};
export type GetRoomProctorsAggregateType<T extends RoomProctorsAggregateArgs> = {
    [P in keyof T & keyof AggregateRoomProctors]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateRoomProctors[P]> : Prisma.GetScalarType<T[P], AggregateRoomProctors[P]>;
};
export type RoomProctorsGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.RoomProctorsWhereInput;
    orderBy?: Prisma.RoomProctorsOrderByWithAggregationInput | Prisma.RoomProctorsOrderByWithAggregationInput[];
    by: Prisma.RoomProctorsScalarFieldEnum[] | Prisma.RoomProctorsScalarFieldEnum;
    having?: Prisma.RoomProctorsScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: RoomProctorsCountAggregateInputType | true;
    _min?: RoomProctorsMinAggregateInputType;
    _max?: RoomProctorsMaxAggregateInputType;
};
export type RoomProctorsGroupByOutputType = {
    id: string;
    session_room_id: string;
    lecturer_id: string;
    assigned_by: string;
    status: string;
    _count: RoomProctorsCountAggregateOutputType | null;
    _min: RoomProctorsMinAggregateOutputType | null;
    _max: RoomProctorsMaxAggregateOutputType | null;
};
export type GetRoomProctorsGroupByPayload<T extends RoomProctorsGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<RoomProctorsGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof RoomProctorsGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], RoomProctorsGroupByOutputType[P]> : Prisma.GetScalarType<T[P], RoomProctorsGroupByOutputType[P]>;
}>>;
export type RoomProctorsWhereInput = {
    AND?: Prisma.RoomProctorsWhereInput | Prisma.RoomProctorsWhereInput[];
    OR?: Prisma.RoomProctorsWhereInput[];
    NOT?: Prisma.RoomProctorsWhereInput | Prisma.RoomProctorsWhereInput[];
    id?: Prisma.UuidFilter<"RoomProctors"> | string;
    session_room_id?: Prisma.UuidFilter<"RoomProctors"> | string;
    lecturer_id?: Prisma.UuidFilter<"RoomProctors"> | string;
    assigned_by?: Prisma.UuidFilter<"RoomProctors"> | string;
    status?: Prisma.StringFilter<"RoomProctors"> | string;
    session_room_id_relation?: Prisma.XOR<Prisma.SessionRoomsScalarRelationFilter, Prisma.SessionRoomsWhereInput>;
    lecturer_id_relation?: Prisma.XOR<Prisma.LecturersScalarRelationFilter, Prisma.LecturersWhereInput>;
    assigned_by_relation?: Prisma.XOR<Prisma.UsersScalarRelationFilter, Prisma.UsersWhereInput>;
};
export type RoomProctorsOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    session_room_id?: Prisma.SortOrder;
    lecturer_id?: Prisma.SortOrder;
    assigned_by?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    session_room_id_relation?: Prisma.SessionRoomsOrderByWithRelationInput;
    lecturer_id_relation?: Prisma.LecturersOrderByWithRelationInput;
    assigned_by_relation?: Prisma.UsersOrderByWithRelationInput;
};
export type RoomProctorsWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    session_room_id_lecturer_id?: Prisma.RoomProctorsSession_room_idLecturer_idCompoundUniqueInput;
    AND?: Prisma.RoomProctorsWhereInput | Prisma.RoomProctorsWhereInput[];
    OR?: Prisma.RoomProctorsWhereInput[];
    NOT?: Prisma.RoomProctorsWhereInput | Prisma.RoomProctorsWhereInput[];
    session_room_id?: Prisma.UuidFilter<"RoomProctors"> | string;
    lecturer_id?: Prisma.UuidFilter<"RoomProctors"> | string;
    assigned_by?: Prisma.UuidFilter<"RoomProctors"> | string;
    status?: Prisma.StringFilter<"RoomProctors"> | string;
    session_room_id_relation?: Prisma.XOR<Prisma.SessionRoomsScalarRelationFilter, Prisma.SessionRoomsWhereInput>;
    lecturer_id_relation?: Prisma.XOR<Prisma.LecturersScalarRelationFilter, Prisma.LecturersWhereInput>;
    assigned_by_relation?: Prisma.XOR<Prisma.UsersScalarRelationFilter, Prisma.UsersWhereInput>;
}, "id" | "session_room_id_lecturer_id">;
export type RoomProctorsOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    session_room_id?: Prisma.SortOrder;
    lecturer_id?: Prisma.SortOrder;
    assigned_by?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    _count?: Prisma.RoomProctorsCountOrderByAggregateInput;
    _max?: Prisma.RoomProctorsMaxOrderByAggregateInput;
    _min?: Prisma.RoomProctorsMinOrderByAggregateInput;
};
export type RoomProctorsScalarWhereWithAggregatesInput = {
    AND?: Prisma.RoomProctorsScalarWhereWithAggregatesInput | Prisma.RoomProctorsScalarWhereWithAggregatesInput[];
    OR?: Prisma.RoomProctorsScalarWhereWithAggregatesInput[];
    NOT?: Prisma.RoomProctorsScalarWhereWithAggregatesInput | Prisma.RoomProctorsScalarWhereWithAggregatesInput[];
    id?: Prisma.UuidWithAggregatesFilter<"RoomProctors"> | string;
    session_room_id?: Prisma.UuidWithAggregatesFilter<"RoomProctors"> | string;
    lecturer_id?: Prisma.UuidWithAggregatesFilter<"RoomProctors"> | string;
    assigned_by?: Prisma.UuidWithAggregatesFilter<"RoomProctors"> | string;
    status?: Prisma.StringWithAggregatesFilter<"RoomProctors"> | string;
};
export type RoomProctorsCreateInput = {
    id?: string;
    status: string;
    session_room_id_relation: Prisma.SessionRoomsCreateNestedOneWithoutRoom_proctors_session_room_id_relInput;
    lecturer_id_relation: Prisma.LecturersCreateNestedOneWithoutRoom_proctors_lecturer_id_relInput;
    assigned_by_relation: Prisma.UsersCreateNestedOneWithoutRoom_proctors_assigned_by_relInput;
};
export type RoomProctorsUncheckedCreateInput = {
    id?: string;
    session_room_id: string;
    lecturer_id: string;
    assigned_by: string;
    status: string;
};
export type RoomProctorsUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    session_room_id_relation?: Prisma.SessionRoomsUpdateOneRequiredWithoutRoom_proctors_session_room_id_relNestedInput;
    lecturer_id_relation?: Prisma.LecturersUpdateOneRequiredWithoutRoom_proctors_lecturer_id_relNestedInput;
    assigned_by_relation?: Prisma.UsersUpdateOneRequiredWithoutRoom_proctors_assigned_by_relNestedInput;
};
export type RoomProctorsUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    session_room_id?: Prisma.StringFieldUpdateOperationsInput | string;
    lecturer_id?: Prisma.StringFieldUpdateOperationsInput | string;
    assigned_by?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type RoomProctorsCreateManyInput = {
    id?: string;
    session_room_id: string;
    lecturer_id: string;
    assigned_by: string;
    status: string;
};
export type RoomProctorsUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type RoomProctorsUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    session_room_id?: Prisma.StringFieldUpdateOperationsInput | string;
    lecturer_id?: Prisma.StringFieldUpdateOperationsInput | string;
    assigned_by?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type RoomProctorsListRelationFilter = {
    every?: Prisma.RoomProctorsWhereInput;
    some?: Prisma.RoomProctorsWhereInput;
    none?: Prisma.RoomProctorsWhereInput;
};
export type RoomProctorsOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type RoomProctorsSession_room_idLecturer_idCompoundUniqueInput = {
    session_room_id: string;
    lecturer_id: string;
};
export type RoomProctorsCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    session_room_id?: Prisma.SortOrder;
    lecturer_id?: Prisma.SortOrder;
    assigned_by?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
};
export type RoomProctorsMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    session_room_id?: Prisma.SortOrder;
    lecturer_id?: Prisma.SortOrder;
    assigned_by?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
};
export type RoomProctorsMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    session_room_id?: Prisma.SortOrder;
    lecturer_id?: Prisma.SortOrder;
    assigned_by?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
};
export type RoomProctorsCreateNestedManyWithoutAssigned_by_relationInput = {
    create?: Prisma.XOR<Prisma.RoomProctorsCreateWithoutAssigned_by_relationInput, Prisma.RoomProctorsUncheckedCreateWithoutAssigned_by_relationInput> | Prisma.RoomProctorsCreateWithoutAssigned_by_relationInput[] | Prisma.RoomProctorsUncheckedCreateWithoutAssigned_by_relationInput[];
    connectOrCreate?: Prisma.RoomProctorsCreateOrConnectWithoutAssigned_by_relationInput | Prisma.RoomProctorsCreateOrConnectWithoutAssigned_by_relationInput[];
    createMany?: Prisma.RoomProctorsCreateManyAssigned_by_relationInputEnvelope;
    connect?: Prisma.RoomProctorsWhereUniqueInput | Prisma.RoomProctorsWhereUniqueInput[];
};
export type RoomProctorsUncheckedCreateNestedManyWithoutAssigned_by_relationInput = {
    create?: Prisma.XOR<Prisma.RoomProctorsCreateWithoutAssigned_by_relationInput, Prisma.RoomProctorsUncheckedCreateWithoutAssigned_by_relationInput> | Prisma.RoomProctorsCreateWithoutAssigned_by_relationInput[] | Prisma.RoomProctorsUncheckedCreateWithoutAssigned_by_relationInput[];
    connectOrCreate?: Prisma.RoomProctorsCreateOrConnectWithoutAssigned_by_relationInput | Prisma.RoomProctorsCreateOrConnectWithoutAssigned_by_relationInput[];
    createMany?: Prisma.RoomProctorsCreateManyAssigned_by_relationInputEnvelope;
    connect?: Prisma.RoomProctorsWhereUniqueInput | Prisma.RoomProctorsWhereUniqueInput[];
};
export type RoomProctorsUpdateManyWithoutAssigned_by_relationNestedInput = {
    create?: Prisma.XOR<Prisma.RoomProctorsCreateWithoutAssigned_by_relationInput, Prisma.RoomProctorsUncheckedCreateWithoutAssigned_by_relationInput> | Prisma.RoomProctorsCreateWithoutAssigned_by_relationInput[] | Prisma.RoomProctorsUncheckedCreateWithoutAssigned_by_relationInput[];
    connectOrCreate?: Prisma.RoomProctorsCreateOrConnectWithoutAssigned_by_relationInput | Prisma.RoomProctorsCreateOrConnectWithoutAssigned_by_relationInput[];
    upsert?: Prisma.RoomProctorsUpsertWithWhereUniqueWithoutAssigned_by_relationInput | Prisma.RoomProctorsUpsertWithWhereUniqueWithoutAssigned_by_relationInput[];
    createMany?: Prisma.RoomProctorsCreateManyAssigned_by_relationInputEnvelope;
    set?: Prisma.RoomProctorsWhereUniqueInput | Prisma.RoomProctorsWhereUniqueInput[];
    disconnect?: Prisma.RoomProctorsWhereUniqueInput | Prisma.RoomProctorsWhereUniqueInput[];
    delete?: Prisma.RoomProctorsWhereUniqueInput | Prisma.RoomProctorsWhereUniqueInput[];
    connect?: Prisma.RoomProctorsWhereUniqueInput | Prisma.RoomProctorsWhereUniqueInput[];
    update?: Prisma.RoomProctorsUpdateWithWhereUniqueWithoutAssigned_by_relationInput | Prisma.RoomProctorsUpdateWithWhereUniqueWithoutAssigned_by_relationInput[];
    updateMany?: Prisma.RoomProctorsUpdateManyWithWhereWithoutAssigned_by_relationInput | Prisma.RoomProctorsUpdateManyWithWhereWithoutAssigned_by_relationInput[];
    deleteMany?: Prisma.RoomProctorsScalarWhereInput | Prisma.RoomProctorsScalarWhereInput[];
};
export type RoomProctorsUncheckedUpdateManyWithoutAssigned_by_relationNestedInput = {
    create?: Prisma.XOR<Prisma.RoomProctorsCreateWithoutAssigned_by_relationInput, Prisma.RoomProctorsUncheckedCreateWithoutAssigned_by_relationInput> | Prisma.RoomProctorsCreateWithoutAssigned_by_relationInput[] | Prisma.RoomProctorsUncheckedCreateWithoutAssigned_by_relationInput[];
    connectOrCreate?: Prisma.RoomProctorsCreateOrConnectWithoutAssigned_by_relationInput | Prisma.RoomProctorsCreateOrConnectWithoutAssigned_by_relationInput[];
    upsert?: Prisma.RoomProctorsUpsertWithWhereUniqueWithoutAssigned_by_relationInput | Prisma.RoomProctorsUpsertWithWhereUniqueWithoutAssigned_by_relationInput[];
    createMany?: Prisma.RoomProctorsCreateManyAssigned_by_relationInputEnvelope;
    set?: Prisma.RoomProctorsWhereUniqueInput | Prisma.RoomProctorsWhereUniqueInput[];
    disconnect?: Prisma.RoomProctorsWhereUniqueInput | Prisma.RoomProctorsWhereUniqueInput[];
    delete?: Prisma.RoomProctorsWhereUniqueInput | Prisma.RoomProctorsWhereUniqueInput[];
    connect?: Prisma.RoomProctorsWhereUniqueInput | Prisma.RoomProctorsWhereUniqueInput[];
    update?: Prisma.RoomProctorsUpdateWithWhereUniqueWithoutAssigned_by_relationInput | Prisma.RoomProctorsUpdateWithWhereUniqueWithoutAssigned_by_relationInput[];
    updateMany?: Prisma.RoomProctorsUpdateManyWithWhereWithoutAssigned_by_relationInput | Prisma.RoomProctorsUpdateManyWithWhereWithoutAssigned_by_relationInput[];
    deleteMany?: Prisma.RoomProctorsScalarWhereInput | Prisma.RoomProctorsScalarWhereInput[];
};
export type RoomProctorsCreateNestedManyWithoutLecturer_id_relationInput = {
    create?: Prisma.XOR<Prisma.RoomProctorsCreateWithoutLecturer_id_relationInput, Prisma.RoomProctorsUncheckedCreateWithoutLecturer_id_relationInput> | Prisma.RoomProctorsCreateWithoutLecturer_id_relationInput[] | Prisma.RoomProctorsUncheckedCreateWithoutLecturer_id_relationInput[];
    connectOrCreate?: Prisma.RoomProctorsCreateOrConnectWithoutLecturer_id_relationInput | Prisma.RoomProctorsCreateOrConnectWithoutLecturer_id_relationInput[];
    createMany?: Prisma.RoomProctorsCreateManyLecturer_id_relationInputEnvelope;
    connect?: Prisma.RoomProctorsWhereUniqueInput | Prisma.RoomProctorsWhereUniqueInput[];
};
export type RoomProctorsUncheckedCreateNestedManyWithoutLecturer_id_relationInput = {
    create?: Prisma.XOR<Prisma.RoomProctorsCreateWithoutLecturer_id_relationInput, Prisma.RoomProctorsUncheckedCreateWithoutLecturer_id_relationInput> | Prisma.RoomProctorsCreateWithoutLecturer_id_relationInput[] | Prisma.RoomProctorsUncheckedCreateWithoutLecturer_id_relationInput[];
    connectOrCreate?: Prisma.RoomProctorsCreateOrConnectWithoutLecturer_id_relationInput | Prisma.RoomProctorsCreateOrConnectWithoutLecturer_id_relationInput[];
    createMany?: Prisma.RoomProctorsCreateManyLecturer_id_relationInputEnvelope;
    connect?: Prisma.RoomProctorsWhereUniqueInput | Prisma.RoomProctorsWhereUniqueInput[];
};
export type RoomProctorsUpdateManyWithoutLecturer_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.RoomProctorsCreateWithoutLecturer_id_relationInput, Prisma.RoomProctorsUncheckedCreateWithoutLecturer_id_relationInput> | Prisma.RoomProctorsCreateWithoutLecturer_id_relationInput[] | Prisma.RoomProctorsUncheckedCreateWithoutLecturer_id_relationInput[];
    connectOrCreate?: Prisma.RoomProctorsCreateOrConnectWithoutLecturer_id_relationInput | Prisma.RoomProctorsCreateOrConnectWithoutLecturer_id_relationInput[];
    upsert?: Prisma.RoomProctorsUpsertWithWhereUniqueWithoutLecturer_id_relationInput | Prisma.RoomProctorsUpsertWithWhereUniqueWithoutLecturer_id_relationInput[];
    createMany?: Prisma.RoomProctorsCreateManyLecturer_id_relationInputEnvelope;
    set?: Prisma.RoomProctorsWhereUniqueInput | Prisma.RoomProctorsWhereUniqueInput[];
    disconnect?: Prisma.RoomProctorsWhereUniqueInput | Prisma.RoomProctorsWhereUniqueInput[];
    delete?: Prisma.RoomProctorsWhereUniqueInput | Prisma.RoomProctorsWhereUniqueInput[];
    connect?: Prisma.RoomProctorsWhereUniqueInput | Prisma.RoomProctorsWhereUniqueInput[];
    update?: Prisma.RoomProctorsUpdateWithWhereUniqueWithoutLecturer_id_relationInput | Prisma.RoomProctorsUpdateWithWhereUniqueWithoutLecturer_id_relationInput[];
    updateMany?: Prisma.RoomProctorsUpdateManyWithWhereWithoutLecturer_id_relationInput | Prisma.RoomProctorsUpdateManyWithWhereWithoutLecturer_id_relationInput[];
    deleteMany?: Prisma.RoomProctorsScalarWhereInput | Prisma.RoomProctorsScalarWhereInput[];
};
export type RoomProctorsUncheckedUpdateManyWithoutLecturer_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.RoomProctorsCreateWithoutLecturer_id_relationInput, Prisma.RoomProctorsUncheckedCreateWithoutLecturer_id_relationInput> | Prisma.RoomProctorsCreateWithoutLecturer_id_relationInput[] | Prisma.RoomProctorsUncheckedCreateWithoutLecturer_id_relationInput[];
    connectOrCreate?: Prisma.RoomProctorsCreateOrConnectWithoutLecturer_id_relationInput | Prisma.RoomProctorsCreateOrConnectWithoutLecturer_id_relationInput[];
    upsert?: Prisma.RoomProctorsUpsertWithWhereUniqueWithoutLecturer_id_relationInput | Prisma.RoomProctorsUpsertWithWhereUniqueWithoutLecturer_id_relationInput[];
    createMany?: Prisma.RoomProctorsCreateManyLecturer_id_relationInputEnvelope;
    set?: Prisma.RoomProctorsWhereUniqueInput | Prisma.RoomProctorsWhereUniqueInput[];
    disconnect?: Prisma.RoomProctorsWhereUniqueInput | Prisma.RoomProctorsWhereUniqueInput[];
    delete?: Prisma.RoomProctorsWhereUniqueInput | Prisma.RoomProctorsWhereUniqueInput[];
    connect?: Prisma.RoomProctorsWhereUniqueInput | Prisma.RoomProctorsWhereUniqueInput[];
    update?: Prisma.RoomProctorsUpdateWithWhereUniqueWithoutLecturer_id_relationInput | Prisma.RoomProctorsUpdateWithWhereUniqueWithoutLecturer_id_relationInput[];
    updateMany?: Prisma.RoomProctorsUpdateManyWithWhereWithoutLecturer_id_relationInput | Prisma.RoomProctorsUpdateManyWithWhereWithoutLecturer_id_relationInput[];
    deleteMany?: Prisma.RoomProctorsScalarWhereInput | Prisma.RoomProctorsScalarWhereInput[];
};
export type RoomProctorsCreateNestedManyWithoutSession_room_id_relationInput = {
    create?: Prisma.XOR<Prisma.RoomProctorsCreateWithoutSession_room_id_relationInput, Prisma.RoomProctorsUncheckedCreateWithoutSession_room_id_relationInput> | Prisma.RoomProctorsCreateWithoutSession_room_id_relationInput[] | Prisma.RoomProctorsUncheckedCreateWithoutSession_room_id_relationInput[];
    connectOrCreate?: Prisma.RoomProctorsCreateOrConnectWithoutSession_room_id_relationInput | Prisma.RoomProctorsCreateOrConnectWithoutSession_room_id_relationInput[];
    createMany?: Prisma.RoomProctorsCreateManySession_room_id_relationInputEnvelope;
    connect?: Prisma.RoomProctorsWhereUniqueInput | Prisma.RoomProctorsWhereUniqueInput[];
};
export type RoomProctorsUncheckedCreateNestedManyWithoutSession_room_id_relationInput = {
    create?: Prisma.XOR<Prisma.RoomProctorsCreateWithoutSession_room_id_relationInput, Prisma.RoomProctorsUncheckedCreateWithoutSession_room_id_relationInput> | Prisma.RoomProctorsCreateWithoutSession_room_id_relationInput[] | Prisma.RoomProctorsUncheckedCreateWithoutSession_room_id_relationInput[];
    connectOrCreate?: Prisma.RoomProctorsCreateOrConnectWithoutSession_room_id_relationInput | Prisma.RoomProctorsCreateOrConnectWithoutSession_room_id_relationInput[];
    createMany?: Prisma.RoomProctorsCreateManySession_room_id_relationInputEnvelope;
    connect?: Prisma.RoomProctorsWhereUniqueInput | Prisma.RoomProctorsWhereUniqueInput[];
};
export type RoomProctorsUpdateManyWithoutSession_room_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.RoomProctorsCreateWithoutSession_room_id_relationInput, Prisma.RoomProctorsUncheckedCreateWithoutSession_room_id_relationInput> | Prisma.RoomProctorsCreateWithoutSession_room_id_relationInput[] | Prisma.RoomProctorsUncheckedCreateWithoutSession_room_id_relationInput[];
    connectOrCreate?: Prisma.RoomProctorsCreateOrConnectWithoutSession_room_id_relationInput | Prisma.RoomProctorsCreateOrConnectWithoutSession_room_id_relationInput[];
    upsert?: Prisma.RoomProctorsUpsertWithWhereUniqueWithoutSession_room_id_relationInput | Prisma.RoomProctorsUpsertWithWhereUniqueWithoutSession_room_id_relationInput[];
    createMany?: Prisma.RoomProctorsCreateManySession_room_id_relationInputEnvelope;
    set?: Prisma.RoomProctorsWhereUniqueInput | Prisma.RoomProctorsWhereUniqueInput[];
    disconnect?: Prisma.RoomProctorsWhereUniqueInput | Prisma.RoomProctorsWhereUniqueInput[];
    delete?: Prisma.RoomProctorsWhereUniqueInput | Prisma.RoomProctorsWhereUniqueInput[];
    connect?: Prisma.RoomProctorsWhereUniqueInput | Prisma.RoomProctorsWhereUniqueInput[];
    update?: Prisma.RoomProctorsUpdateWithWhereUniqueWithoutSession_room_id_relationInput | Prisma.RoomProctorsUpdateWithWhereUniqueWithoutSession_room_id_relationInput[];
    updateMany?: Prisma.RoomProctorsUpdateManyWithWhereWithoutSession_room_id_relationInput | Prisma.RoomProctorsUpdateManyWithWhereWithoutSession_room_id_relationInput[];
    deleteMany?: Prisma.RoomProctorsScalarWhereInput | Prisma.RoomProctorsScalarWhereInput[];
};
export type RoomProctorsUncheckedUpdateManyWithoutSession_room_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.RoomProctorsCreateWithoutSession_room_id_relationInput, Prisma.RoomProctorsUncheckedCreateWithoutSession_room_id_relationInput> | Prisma.RoomProctorsCreateWithoutSession_room_id_relationInput[] | Prisma.RoomProctorsUncheckedCreateWithoutSession_room_id_relationInput[];
    connectOrCreate?: Prisma.RoomProctorsCreateOrConnectWithoutSession_room_id_relationInput | Prisma.RoomProctorsCreateOrConnectWithoutSession_room_id_relationInput[];
    upsert?: Prisma.RoomProctorsUpsertWithWhereUniqueWithoutSession_room_id_relationInput | Prisma.RoomProctorsUpsertWithWhereUniqueWithoutSession_room_id_relationInput[];
    createMany?: Prisma.RoomProctorsCreateManySession_room_id_relationInputEnvelope;
    set?: Prisma.RoomProctorsWhereUniqueInput | Prisma.RoomProctorsWhereUniqueInput[];
    disconnect?: Prisma.RoomProctorsWhereUniqueInput | Prisma.RoomProctorsWhereUniqueInput[];
    delete?: Prisma.RoomProctorsWhereUniqueInput | Prisma.RoomProctorsWhereUniqueInput[];
    connect?: Prisma.RoomProctorsWhereUniqueInput | Prisma.RoomProctorsWhereUniqueInput[];
    update?: Prisma.RoomProctorsUpdateWithWhereUniqueWithoutSession_room_id_relationInput | Prisma.RoomProctorsUpdateWithWhereUniqueWithoutSession_room_id_relationInput[];
    updateMany?: Prisma.RoomProctorsUpdateManyWithWhereWithoutSession_room_id_relationInput | Prisma.RoomProctorsUpdateManyWithWhereWithoutSession_room_id_relationInput[];
    deleteMany?: Prisma.RoomProctorsScalarWhereInput | Prisma.RoomProctorsScalarWhereInput[];
};
export type RoomProctorsCreateWithoutAssigned_by_relationInput = {
    id?: string;
    status: string;
    session_room_id_relation: Prisma.SessionRoomsCreateNestedOneWithoutRoom_proctors_session_room_id_relInput;
    lecturer_id_relation: Prisma.LecturersCreateNestedOneWithoutRoom_proctors_lecturer_id_relInput;
};
export type RoomProctorsUncheckedCreateWithoutAssigned_by_relationInput = {
    id?: string;
    session_room_id: string;
    lecturer_id: string;
    status: string;
};
export type RoomProctorsCreateOrConnectWithoutAssigned_by_relationInput = {
    where: Prisma.RoomProctorsWhereUniqueInput;
    create: Prisma.XOR<Prisma.RoomProctorsCreateWithoutAssigned_by_relationInput, Prisma.RoomProctorsUncheckedCreateWithoutAssigned_by_relationInput>;
};
export type RoomProctorsCreateManyAssigned_by_relationInputEnvelope = {
    data: Prisma.RoomProctorsCreateManyAssigned_by_relationInput | Prisma.RoomProctorsCreateManyAssigned_by_relationInput[];
    skipDuplicates?: boolean;
};
export type RoomProctorsUpsertWithWhereUniqueWithoutAssigned_by_relationInput = {
    where: Prisma.RoomProctorsWhereUniqueInput;
    update: Prisma.XOR<Prisma.RoomProctorsUpdateWithoutAssigned_by_relationInput, Prisma.RoomProctorsUncheckedUpdateWithoutAssigned_by_relationInput>;
    create: Prisma.XOR<Prisma.RoomProctorsCreateWithoutAssigned_by_relationInput, Prisma.RoomProctorsUncheckedCreateWithoutAssigned_by_relationInput>;
};
export type RoomProctorsUpdateWithWhereUniqueWithoutAssigned_by_relationInput = {
    where: Prisma.RoomProctorsWhereUniqueInput;
    data: Prisma.XOR<Prisma.RoomProctorsUpdateWithoutAssigned_by_relationInput, Prisma.RoomProctorsUncheckedUpdateWithoutAssigned_by_relationInput>;
};
export type RoomProctorsUpdateManyWithWhereWithoutAssigned_by_relationInput = {
    where: Prisma.RoomProctorsScalarWhereInput;
    data: Prisma.XOR<Prisma.RoomProctorsUpdateManyMutationInput, Prisma.RoomProctorsUncheckedUpdateManyWithoutAssigned_by_relationInput>;
};
export type RoomProctorsScalarWhereInput = {
    AND?: Prisma.RoomProctorsScalarWhereInput | Prisma.RoomProctorsScalarWhereInput[];
    OR?: Prisma.RoomProctorsScalarWhereInput[];
    NOT?: Prisma.RoomProctorsScalarWhereInput | Prisma.RoomProctorsScalarWhereInput[];
    id?: Prisma.UuidFilter<"RoomProctors"> | string;
    session_room_id?: Prisma.UuidFilter<"RoomProctors"> | string;
    lecturer_id?: Prisma.UuidFilter<"RoomProctors"> | string;
    assigned_by?: Prisma.UuidFilter<"RoomProctors"> | string;
    status?: Prisma.StringFilter<"RoomProctors"> | string;
};
export type RoomProctorsCreateWithoutLecturer_id_relationInput = {
    id?: string;
    status: string;
    session_room_id_relation: Prisma.SessionRoomsCreateNestedOneWithoutRoom_proctors_session_room_id_relInput;
    assigned_by_relation: Prisma.UsersCreateNestedOneWithoutRoom_proctors_assigned_by_relInput;
};
export type RoomProctorsUncheckedCreateWithoutLecturer_id_relationInput = {
    id?: string;
    session_room_id: string;
    assigned_by: string;
    status: string;
};
export type RoomProctorsCreateOrConnectWithoutLecturer_id_relationInput = {
    where: Prisma.RoomProctorsWhereUniqueInput;
    create: Prisma.XOR<Prisma.RoomProctorsCreateWithoutLecturer_id_relationInput, Prisma.RoomProctorsUncheckedCreateWithoutLecturer_id_relationInput>;
};
export type RoomProctorsCreateManyLecturer_id_relationInputEnvelope = {
    data: Prisma.RoomProctorsCreateManyLecturer_id_relationInput | Prisma.RoomProctorsCreateManyLecturer_id_relationInput[];
    skipDuplicates?: boolean;
};
export type RoomProctorsUpsertWithWhereUniqueWithoutLecturer_id_relationInput = {
    where: Prisma.RoomProctorsWhereUniqueInput;
    update: Prisma.XOR<Prisma.RoomProctorsUpdateWithoutLecturer_id_relationInput, Prisma.RoomProctorsUncheckedUpdateWithoutLecturer_id_relationInput>;
    create: Prisma.XOR<Prisma.RoomProctorsCreateWithoutLecturer_id_relationInput, Prisma.RoomProctorsUncheckedCreateWithoutLecturer_id_relationInput>;
};
export type RoomProctorsUpdateWithWhereUniqueWithoutLecturer_id_relationInput = {
    where: Prisma.RoomProctorsWhereUniqueInput;
    data: Prisma.XOR<Prisma.RoomProctorsUpdateWithoutLecturer_id_relationInput, Prisma.RoomProctorsUncheckedUpdateWithoutLecturer_id_relationInput>;
};
export type RoomProctorsUpdateManyWithWhereWithoutLecturer_id_relationInput = {
    where: Prisma.RoomProctorsScalarWhereInput;
    data: Prisma.XOR<Prisma.RoomProctorsUpdateManyMutationInput, Prisma.RoomProctorsUncheckedUpdateManyWithoutLecturer_id_relationInput>;
};
export type RoomProctorsCreateWithoutSession_room_id_relationInput = {
    id?: string;
    status: string;
    lecturer_id_relation: Prisma.LecturersCreateNestedOneWithoutRoom_proctors_lecturer_id_relInput;
    assigned_by_relation: Prisma.UsersCreateNestedOneWithoutRoom_proctors_assigned_by_relInput;
};
export type RoomProctorsUncheckedCreateWithoutSession_room_id_relationInput = {
    id?: string;
    lecturer_id: string;
    assigned_by: string;
    status: string;
};
export type RoomProctorsCreateOrConnectWithoutSession_room_id_relationInput = {
    where: Prisma.RoomProctorsWhereUniqueInput;
    create: Prisma.XOR<Prisma.RoomProctorsCreateWithoutSession_room_id_relationInput, Prisma.RoomProctorsUncheckedCreateWithoutSession_room_id_relationInput>;
};
export type RoomProctorsCreateManySession_room_id_relationInputEnvelope = {
    data: Prisma.RoomProctorsCreateManySession_room_id_relationInput | Prisma.RoomProctorsCreateManySession_room_id_relationInput[];
    skipDuplicates?: boolean;
};
export type RoomProctorsUpsertWithWhereUniqueWithoutSession_room_id_relationInput = {
    where: Prisma.RoomProctorsWhereUniqueInput;
    update: Prisma.XOR<Prisma.RoomProctorsUpdateWithoutSession_room_id_relationInput, Prisma.RoomProctorsUncheckedUpdateWithoutSession_room_id_relationInput>;
    create: Prisma.XOR<Prisma.RoomProctorsCreateWithoutSession_room_id_relationInput, Prisma.RoomProctorsUncheckedCreateWithoutSession_room_id_relationInput>;
};
export type RoomProctorsUpdateWithWhereUniqueWithoutSession_room_id_relationInput = {
    where: Prisma.RoomProctorsWhereUniqueInput;
    data: Prisma.XOR<Prisma.RoomProctorsUpdateWithoutSession_room_id_relationInput, Prisma.RoomProctorsUncheckedUpdateWithoutSession_room_id_relationInput>;
};
export type RoomProctorsUpdateManyWithWhereWithoutSession_room_id_relationInput = {
    where: Prisma.RoomProctorsScalarWhereInput;
    data: Prisma.XOR<Prisma.RoomProctorsUpdateManyMutationInput, Prisma.RoomProctorsUncheckedUpdateManyWithoutSession_room_id_relationInput>;
};
export type RoomProctorsCreateManyAssigned_by_relationInput = {
    id?: string;
    session_room_id: string;
    lecturer_id: string;
    status: string;
};
export type RoomProctorsUpdateWithoutAssigned_by_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    session_room_id_relation?: Prisma.SessionRoomsUpdateOneRequiredWithoutRoom_proctors_session_room_id_relNestedInput;
    lecturer_id_relation?: Prisma.LecturersUpdateOneRequiredWithoutRoom_proctors_lecturer_id_relNestedInput;
};
export type RoomProctorsUncheckedUpdateWithoutAssigned_by_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    session_room_id?: Prisma.StringFieldUpdateOperationsInput | string;
    lecturer_id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type RoomProctorsUncheckedUpdateManyWithoutAssigned_by_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    session_room_id?: Prisma.StringFieldUpdateOperationsInput | string;
    lecturer_id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type RoomProctorsCreateManyLecturer_id_relationInput = {
    id?: string;
    session_room_id: string;
    assigned_by: string;
    status: string;
};
export type RoomProctorsUpdateWithoutLecturer_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    session_room_id_relation?: Prisma.SessionRoomsUpdateOneRequiredWithoutRoom_proctors_session_room_id_relNestedInput;
    assigned_by_relation?: Prisma.UsersUpdateOneRequiredWithoutRoom_proctors_assigned_by_relNestedInput;
};
export type RoomProctorsUncheckedUpdateWithoutLecturer_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    session_room_id?: Prisma.StringFieldUpdateOperationsInput | string;
    assigned_by?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type RoomProctorsUncheckedUpdateManyWithoutLecturer_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    session_room_id?: Prisma.StringFieldUpdateOperationsInput | string;
    assigned_by?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type RoomProctorsCreateManySession_room_id_relationInput = {
    id?: string;
    lecturer_id: string;
    assigned_by: string;
    status: string;
};
export type RoomProctorsUpdateWithoutSession_room_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    lecturer_id_relation?: Prisma.LecturersUpdateOneRequiredWithoutRoom_proctors_lecturer_id_relNestedInput;
    assigned_by_relation?: Prisma.UsersUpdateOneRequiredWithoutRoom_proctors_assigned_by_relNestedInput;
};
export type RoomProctorsUncheckedUpdateWithoutSession_room_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    lecturer_id?: Prisma.StringFieldUpdateOperationsInput | string;
    assigned_by?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type RoomProctorsUncheckedUpdateManyWithoutSession_room_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    lecturer_id?: Prisma.StringFieldUpdateOperationsInput | string;
    assigned_by?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type RoomProctorsSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    session_room_id?: boolean;
    lecturer_id?: boolean;
    assigned_by?: boolean;
    status?: boolean;
    session_room_id_relation?: boolean | Prisma.SessionRoomsDefaultArgs<ExtArgs>;
    lecturer_id_relation?: boolean | Prisma.LecturersDefaultArgs<ExtArgs>;
    assigned_by_relation?: boolean | Prisma.UsersDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["roomProctors"]>;
export type RoomProctorsSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    session_room_id?: boolean;
    lecturer_id?: boolean;
    assigned_by?: boolean;
    status?: boolean;
    session_room_id_relation?: boolean | Prisma.SessionRoomsDefaultArgs<ExtArgs>;
    lecturer_id_relation?: boolean | Prisma.LecturersDefaultArgs<ExtArgs>;
    assigned_by_relation?: boolean | Prisma.UsersDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["roomProctors"]>;
export type RoomProctorsSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    session_room_id?: boolean;
    lecturer_id?: boolean;
    assigned_by?: boolean;
    status?: boolean;
    session_room_id_relation?: boolean | Prisma.SessionRoomsDefaultArgs<ExtArgs>;
    lecturer_id_relation?: boolean | Prisma.LecturersDefaultArgs<ExtArgs>;
    assigned_by_relation?: boolean | Prisma.UsersDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["roomProctors"]>;
export type RoomProctorsSelectScalar = {
    id?: boolean;
    session_room_id?: boolean;
    lecturer_id?: boolean;
    assigned_by?: boolean;
    status?: boolean;
};
export type RoomProctorsOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "session_room_id" | "lecturer_id" | "assigned_by" | "status", ExtArgs["result"]["roomProctors"]>;
export type RoomProctorsInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    session_room_id_relation?: boolean | Prisma.SessionRoomsDefaultArgs<ExtArgs>;
    lecturer_id_relation?: boolean | Prisma.LecturersDefaultArgs<ExtArgs>;
    assigned_by_relation?: boolean | Prisma.UsersDefaultArgs<ExtArgs>;
};
export type RoomProctorsIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    session_room_id_relation?: boolean | Prisma.SessionRoomsDefaultArgs<ExtArgs>;
    lecturer_id_relation?: boolean | Prisma.LecturersDefaultArgs<ExtArgs>;
    assigned_by_relation?: boolean | Prisma.UsersDefaultArgs<ExtArgs>;
};
export type RoomProctorsIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    session_room_id_relation?: boolean | Prisma.SessionRoomsDefaultArgs<ExtArgs>;
    lecturer_id_relation?: boolean | Prisma.LecturersDefaultArgs<ExtArgs>;
    assigned_by_relation?: boolean | Prisma.UsersDefaultArgs<ExtArgs>;
};
export type $RoomProctorsPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "RoomProctors";
    objects: {
        session_room_id_relation: Prisma.$SessionRoomsPayload<ExtArgs>;
        lecturer_id_relation: Prisma.$LecturersPayload<ExtArgs>;
        assigned_by_relation: Prisma.$UsersPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        session_room_id: string;
        lecturer_id: string;
        assigned_by: string;
        status: string;
    }, ExtArgs["result"]["roomProctors"]>;
    composites: {};
};
export type RoomProctorsGetPayload<S extends boolean | null | undefined | RoomProctorsDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$RoomProctorsPayload, S>;
export type RoomProctorsCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<RoomProctorsFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: RoomProctorsCountAggregateInputType | true;
};
export interface RoomProctorsDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['RoomProctors'];
        meta: {
            name: 'RoomProctors';
        };
    };
    findUnique<T extends RoomProctorsFindUniqueArgs>(args: Prisma.SelectSubset<T, RoomProctorsFindUniqueArgs<ExtArgs>>): Prisma.Prisma__RoomProctorsClient<runtime.Types.Result.GetResult<Prisma.$RoomProctorsPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends RoomProctorsFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, RoomProctorsFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__RoomProctorsClient<runtime.Types.Result.GetResult<Prisma.$RoomProctorsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends RoomProctorsFindFirstArgs>(args?: Prisma.SelectSubset<T, RoomProctorsFindFirstArgs<ExtArgs>>): Prisma.Prisma__RoomProctorsClient<runtime.Types.Result.GetResult<Prisma.$RoomProctorsPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends RoomProctorsFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, RoomProctorsFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__RoomProctorsClient<runtime.Types.Result.GetResult<Prisma.$RoomProctorsPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends RoomProctorsFindManyArgs>(args?: Prisma.SelectSubset<T, RoomProctorsFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$RoomProctorsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends RoomProctorsCreateArgs>(args: Prisma.SelectSubset<T, RoomProctorsCreateArgs<ExtArgs>>): Prisma.Prisma__RoomProctorsClient<runtime.Types.Result.GetResult<Prisma.$RoomProctorsPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends RoomProctorsCreateManyArgs>(args?: Prisma.SelectSubset<T, RoomProctorsCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends RoomProctorsCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, RoomProctorsCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$RoomProctorsPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends RoomProctorsDeleteArgs>(args: Prisma.SelectSubset<T, RoomProctorsDeleteArgs<ExtArgs>>): Prisma.Prisma__RoomProctorsClient<runtime.Types.Result.GetResult<Prisma.$RoomProctorsPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends RoomProctorsUpdateArgs>(args: Prisma.SelectSubset<T, RoomProctorsUpdateArgs<ExtArgs>>): Prisma.Prisma__RoomProctorsClient<runtime.Types.Result.GetResult<Prisma.$RoomProctorsPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends RoomProctorsDeleteManyArgs>(args?: Prisma.SelectSubset<T, RoomProctorsDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends RoomProctorsUpdateManyArgs>(args: Prisma.SelectSubset<T, RoomProctorsUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends RoomProctorsUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, RoomProctorsUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$RoomProctorsPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends RoomProctorsUpsertArgs>(args: Prisma.SelectSubset<T, RoomProctorsUpsertArgs<ExtArgs>>): Prisma.Prisma__RoomProctorsClient<runtime.Types.Result.GetResult<Prisma.$RoomProctorsPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends RoomProctorsCountArgs>(args?: Prisma.Subset<T, RoomProctorsCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], RoomProctorsCountAggregateOutputType> : number>;
    aggregate<T extends RoomProctorsAggregateArgs>(args: Prisma.Subset<T, RoomProctorsAggregateArgs>): Prisma.PrismaPromise<GetRoomProctorsAggregateType<T>>;
    groupBy<T extends RoomProctorsGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: RoomProctorsGroupByArgs['orderBy'];
    } : {
        orderBy?: RoomProctorsGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, RoomProctorsGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetRoomProctorsGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: RoomProctorsFieldRefs;
}
export interface Prisma__RoomProctorsClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    session_room_id_relation<T extends Prisma.SessionRoomsDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.SessionRoomsDefaultArgs<ExtArgs>>): Prisma.Prisma__SessionRoomsClient<runtime.Types.Result.GetResult<Prisma.$SessionRoomsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    lecturer_id_relation<T extends Prisma.LecturersDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.LecturersDefaultArgs<ExtArgs>>): Prisma.Prisma__LecturersClient<runtime.Types.Result.GetResult<Prisma.$LecturersPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    assigned_by_relation<T extends Prisma.UsersDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.UsersDefaultArgs<ExtArgs>>): Prisma.Prisma__UsersClient<runtime.Types.Result.GetResult<Prisma.$UsersPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface RoomProctorsFieldRefs {
    readonly id: Prisma.FieldRef<"RoomProctors", 'String'>;
    readonly session_room_id: Prisma.FieldRef<"RoomProctors", 'String'>;
    readonly lecturer_id: Prisma.FieldRef<"RoomProctors", 'String'>;
    readonly assigned_by: Prisma.FieldRef<"RoomProctors", 'String'>;
    readonly status: Prisma.FieldRef<"RoomProctors", 'String'>;
}
export type RoomProctorsFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.RoomProctorsSelect<ExtArgs> | null;
    omit?: Prisma.RoomProctorsOmit<ExtArgs> | null;
    include?: Prisma.RoomProctorsInclude<ExtArgs> | null;
    where: Prisma.RoomProctorsWhereUniqueInput;
};
export type RoomProctorsFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.RoomProctorsSelect<ExtArgs> | null;
    omit?: Prisma.RoomProctorsOmit<ExtArgs> | null;
    include?: Prisma.RoomProctorsInclude<ExtArgs> | null;
    where: Prisma.RoomProctorsWhereUniqueInput;
};
export type RoomProctorsFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type RoomProctorsFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type RoomProctorsFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type RoomProctorsCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.RoomProctorsSelect<ExtArgs> | null;
    omit?: Prisma.RoomProctorsOmit<ExtArgs> | null;
    include?: Prisma.RoomProctorsInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.RoomProctorsCreateInput, Prisma.RoomProctorsUncheckedCreateInput>;
};
export type RoomProctorsCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.RoomProctorsCreateManyInput | Prisma.RoomProctorsCreateManyInput[];
    skipDuplicates?: boolean;
};
export type RoomProctorsCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.RoomProctorsSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.RoomProctorsOmit<ExtArgs> | null;
    data: Prisma.RoomProctorsCreateManyInput | Prisma.RoomProctorsCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.RoomProctorsIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type RoomProctorsUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.RoomProctorsSelect<ExtArgs> | null;
    omit?: Prisma.RoomProctorsOmit<ExtArgs> | null;
    include?: Prisma.RoomProctorsInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.RoomProctorsUpdateInput, Prisma.RoomProctorsUncheckedUpdateInput>;
    where: Prisma.RoomProctorsWhereUniqueInput;
};
export type RoomProctorsUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.RoomProctorsUpdateManyMutationInput, Prisma.RoomProctorsUncheckedUpdateManyInput>;
    where?: Prisma.RoomProctorsWhereInput;
    limit?: number;
};
export type RoomProctorsUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.RoomProctorsSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.RoomProctorsOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.RoomProctorsUpdateManyMutationInput, Prisma.RoomProctorsUncheckedUpdateManyInput>;
    where?: Prisma.RoomProctorsWhereInput;
    limit?: number;
    include?: Prisma.RoomProctorsIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type RoomProctorsUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.RoomProctorsSelect<ExtArgs> | null;
    omit?: Prisma.RoomProctorsOmit<ExtArgs> | null;
    include?: Prisma.RoomProctorsInclude<ExtArgs> | null;
    where: Prisma.RoomProctorsWhereUniqueInput;
    create: Prisma.XOR<Prisma.RoomProctorsCreateInput, Prisma.RoomProctorsUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.RoomProctorsUpdateInput, Prisma.RoomProctorsUncheckedUpdateInput>;
};
export type RoomProctorsDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.RoomProctorsSelect<ExtArgs> | null;
    omit?: Prisma.RoomProctorsOmit<ExtArgs> | null;
    include?: Prisma.RoomProctorsInclude<ExtArgs> | null;
    where: Prisma.RoomProctorsWhereUniqueInput;
};
export type RoomProctorsDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.RoomProctorsWhereInput;
    limit?: number;
};
export type RoomProctorsDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.RoomProctorsSelect<ExtArgs> | null;
    omit?: Prisma.RoomProctorsOmit<ExtArgs> | null;
    include?: Prisma.RoomProctorsInclude<ExtArgs> | null;
};
