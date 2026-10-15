import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums.js";
import type * as Prisma from "../internal/prismaNamespace.js";
export type TimeAdjustmentRequestsModel = runtime.Types.Result.DefaultSelection<Prisma.$TimeAdjustmentRequestsPayload>;
export type AggregateTimeAdjustmentRequests = {
    _count: TimeAdjustmentRequestsCountAggregateOutputType | null;
    _avg: TimeAdjustmentRequestsAvgAggregateOutputType | null;
    _sum: TimeAdjustmentRequestsSumAggregateOutputType | null;
    _min: TimeAdjustmentRequestsMinAggregateOutputType | null;
    _max: TimeAdjustmentRequestsMaxAggregateOutputType | null;
};
export type TimeAdjustmentRequestsAvgAggregateOutputType = {
    requested_minutes: number | null;
};
export type TimeAdjustmentRequestsSumAggregateOutputType = {
    requested_minutes: number | null;
};
export type TimeAdjustmentRequestsMinAggregateOutputType = {
    id: string | null;
    session_room_id: string | null;
    attempt_id: string | null;
    requested_by: string | null;
    requested_minutes: number | null;
    reason: string | null;
    status: $Enums.TimeAdjustmentStatus | null;
    reviewed_by: string | null;
    reviewed_at: Date | null;
    applied_at: Date | null;
};
export type TimeAdjustmentRequestsMaxAggregateOutputType = {
    id: string | null;
    session_room_id: string | null;
    attempt_id: string | null;
    requested_by: string | null;
    requested_minutes: number | null;
    reason: string | null;
    status: $Enums.TimeAdjustmentStatus | null;
    reviewed_by: string | null;
    reviewed_at: Date | null;
    applied_at: Date | null;
};
export type TimeAdjustmentRequestsCountAggregateOutputType = {
    id: number;
    session_room_id: number;
    attempt_id: number;
    requested_by: number;
    requested_minutes: number;
    reason: number;
    status: number;
    reviewed_by: number;
    reviewed_at: number;
    applied_at: number;
    _all: number;
};
export type TimeAdjustmentRequestsAvgAggregateInputType = {
    requested_minutes?: true;
};
export type TimeAdjustmentRequestsSumAggregateInputType = {
    requested_minutes?: true;
};
export type TimeAdjustmentRequestsMinAggregateInputType = {
    id?: true;
    session_room_id?: true;
    attempt_id?: true;
    requested_by?: true;
    requested_minutes?: true;
    reason?: true;
    status?: true;
    reviewed_by?: true;
    reviewed_at?: true;
    applied_at?: true;
};
export type TimeAdjustmentRequestsMaxAggregateInputType = {
    id?: true;
    session_room_id?: true;
    attempt_id?: true;
    requested_by?: true;
    requested_minutes?: true;
    reason?: true;
    status?: true;
    reviewed_by?: true;
    reviewed_at?: true;
    applied_at?: true;
};
export type TimeAdjustmentRequestsCountAggregateInputType = {
    id?: true;
    session_room_id?: true;
    attempt_id?: true;
    requested_by?: true;
    requested_minutes?: true;
    reason?: true;
    status?: true;
    reviewed_by?: true;
    reviewed_at?: true;
    applied_at?: true;
    _all?: true;
};
export type TimeAdjustmentRequestsAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.TimeAdjustmentRequestsWhereInput;
    orderBy?: Prisma.TimeAdjustmentRequestsOrderByWithRelationInput | Prisma.TimeAdjustmentRequestsOrderByWithRelationInput[];
    cursor?: Prisma.TimeAdjustmentRequestsWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | TimeAdjustmentRequestsCountAggregateInputType;
    _avg?: TimeAdjustmentRequestsAvgAggregateInputType;
    _sum?: TimeAdjustmentRequestsSumAggregateInputType;
    _min?: TimeAdjustmentRequestsMinAggregateInputType;
    _max?: TimeAdjustmentRequestsMaxAggregateInputType;
};
export type GetTimeAdjustmentRequestsAggregateType<T extends TimeAdjustmentRequestsAggregateArgs> = {
    [P in keyof T & keyof AggregateTimeAdjustmentRequests]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateTimeAdjustmentRequests[P]> : Prisma.GetScalarType<T[P], AggregateTimeAdjustmentRequests[P]>;
};
export type TimeAdjustmentRequestsGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.TimeAdjustmentRequestsWhereInput;
    orderBy?: Prisma.TimeAdjustmentRequestsOrderByWithAggregationInput | Prisma.TimeAdjustmentRequestsOrderByWithAggregationInput[];
    by: Prisma.TimeAdjustmentRequestsScalarFieldEnum[] | Prisma.TimeAdjustmentRequestsScalarFieldEnum;
    having?: Prisma.TimeAdjustmentRequestsScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: TimeAdjustmentRequestsCountAggregateInputType | true;
    _avg?: TimeAdjustmentRequestsAvgAggregateInputType;
    _sum?: TimeAdjustmentRequestsSumAggregateInputType;
    _min?: TimeAdjustmentRequestsMinAggregateInputType;
    _max?: TimeAdjustmentRequestsMaxAggregateInputType;
};
export type TimeAdjustmentRequestsGroupByOutputType = {
    id: string;
    session_room_id: string;
    attempt_id: string | null;
    requested_by: string;
    requested_minutes: number;
    reason: string;
    status: $Enums.TimeAdjustmentStatus;
    reviewed_by: string | null;
    reviewed_at: Date | null;
    applied_at: Date | null;
    _count: TimeAdjustmentRequestsCountAggregateOutputType | null;
    _avg: TimeAdjustmentRequestsAvgAggregateOutputType | null;
    _sum: TimeAdjustmentRequestsSumAggregateOutputType | null;
    _min: TimeAdjustmentRequestsMinAggregateOutputType | null;
    _max: TimeAdjustmentRequestsMaxAggregateOutputType | null;
};
export type GetTimeAdjustmentRequestsGroupByPayload<T extends TimeAdjustmentRequestsGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<TimeAdjustmentRequestsGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof TimeAdjustmentRequestsGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], TimeAdjustmentRequestsGroupByOutputType[P]> : Prisma.GetScalarType<T[P], TimeAdjustmentRequestsGroupByOutputType[P]>;
}>>;
export type TimeAdjustmentRequestsWhereInput = {
    AND?: Prisma.TimeAdjustmentRequestsWhereInput | Prisma.TimeAdjustmentRequestsWhereInput[];
    OR?: Prisma.TimeAdjustmentRequestsWhereInput[];
    NOT?: Prisma.TimeAdjustmentRequestsWhereInput | Prisma.TimeAdjustmentRequestsWhereInput[];
    id?: Prisma.UuidFilter<"TimeAdjustmentRequests"> | string;
    session_room_id?: Prisma.UuidFilter<"TimeAdjustmentRequests"> | string;
    attempt_id?: Prisma.UuidNullableFilter<"TimeAdjustmentRequests"> | string | null;
    requested_by?: Prisma.UuidFilter<"TimeAdjustmentRequests"> | string;
    requested_minutes?: Prisma.IntFilter<"TimeAdjustmentRequests"> | number;
    reason?: Prisma.StringFilter<"TimeAdjustmentRequests"> | string;
    status?: Prisma.EnumTimeAdjustmentStatusFilter<"TimeAdjustmentRequests"> | $Enums.TimeAdjustmentStatus;
    reviewed_by?: Prisma.UuidNullableFilter<"TimeAdjustmentRequests"> | string | null;
    reviewed_at?: Prisma.DateTimeNullableFilter<"TimeAdjustmentRequests"> | Date | string | null;
    applied_at?: Prisma.DateTimeNullableFilter<"TimeAdjustmentRequests"> | Date | string | null;
    session_room_id_relation?: Prisma.XOR<Prisma.SessionRoomsScalarRelationFilter, Prisma.SessionRoomsWhereInput>;
    attempt_id_relation?: Prisma.XOR<Prisma.ExamAttemptsNullableScalarRelationFilter, Prisma.ExamAttemptsWhereInput> | null;
    requested_by_relation?: Prisma.XOR<Prisma.UsersScalarRelationFilter, Prisma.UsersWhereInput>;
    reviewed_by_relation?: Prisma.XOR<Prisma.UsersNullableScalarRelationFilter, Prisma.UsersWhereInput> | null;
};
export type TimeAdjustmentRequestsOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    session_room_id?: Prisma.SortOrder;
    attempt_id?: Prisma.SortOrderInput | Prisma.SortOrder;
    requested_by?: Prisma.SortOrder;
    requested_minutes?: Prisma.SortOrder;
    reason?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    reviewed_by?: Prisma.SortOrderInput | Prisma.SortOrder;
    reviewed_at?: Prisma.SortOrderInput | Prisma.SortOrder;
    applied_at?: Prisma.SortOrderInput | Prisma.SortOrder;
    session_room_id_relation?: Prisma.SessionRoomsOrderByWithRelationInput;
    attempt_id_relation?: Prisma.ExamAttemptsOrderByWithRelationInput;
    requested_by_relation?: Prisma.UsersOrderByWithRelationInput;
    reviewed_by_relation?: Prisma.UsersOrderByWithRelationInput;
};
export type TimeAdjustmentRequestsWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.TimeAdjustmentRequestsWhereInput | Prisma.TimeAdjustmentRequestsWhereInput[];
    OR?: Prisma.TimeAdjustmentRequestsWhereInput[];
    NOT?: Prisma.TimeAdjustmentRequestsWhereInput | Prisma.TimeAdjustmentRequestsWhereInput[];
    session_room_id?: Prisma.UuidFilter<"TimeAdjustmentRequests"> | string;
    attempt_id?: Prisma.UuidNullableFilter<"TimeAdjustmentRequests"> | string | null;
    requested_by?: Prisma.UuidFilter<"TimeAdjustmentRequests"> | string;
    requested_minutes?: Prisma.IntFilter<"TimeAdjustmentRequests"> | number;
    reason?: Prisma.StringFilter<"TimeAdjustmentRequests"> | string;
    status?: Prisma.EnumTimeAdjustmentStatusFilter<"TimeAdjustmentRequests"> | $Enums.TimeAdjustmentStatus;
    reviewed_by?: Prisma.UuidNullableFilter<"TimeAdjustmentRequests"> | string | null;
    reviewed_at?: Prisma.DateTimeNullableFilter<"TimeAdjustmentRequests"> | Date | string | null;
    applied_at?: Prisma.DateTimeNullableFilter<"TimeAdjustmentRequests"> | Date | string | null;
    session_room_id_relation?: Prisma.XOR<Prisma.SessionRoomsScalarRelationFilter, Prisma.SessionRoomsWhereInput>;
    attempt_id_relation?: Prisma.XOR<Prisma.ExamAttemptsNullableScalarRelationFilter, Prisma.ExamAttemptsWhereInput> | null;
    requested_by_relation?: Prisma.XOR<Prisma.UsersScalarRelationFilter, Prisma.UsersWhereInput>;
    reviewed_by_relation?: Prisma.XOR<Prisma.UsersNullableScalarRelationFilter, Prisma.UsersWhereInput> | null;
}, "id">;
export type TimeAdjustmentRequestsOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    session_room_id?: Prisma.SortOrder;
    attempt_id?: Prisma.SortOrderInput | Prisma.SortOrder;
    requested_by?: Prisma.SortOrder;
    requested_minutes?: Prisma.SortOrder;
    reason?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    reviewed_by?: Prisma.SortOrderInput | Prisma.SortOrder;
    reviewed_at?: Prisma.SortOrderInput | Prisma.SortOrder;
    applied_at?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.TimeAdjustmentRequestsCountOrderByAggregateInput;
    _avg?: Prisma.TimeAdjustmentRequestsAvgOrderByAggregateInput;
    _max?: Prisma.TimeAdjustmentRequestsMaxOrderByAggregateInput;
    _min?: Prisma.TimeAdjustmentRequestsMinOrderByAggregateInput;
    _sum?: Prisma.TimeAdjustmentRequestsSumOrderByAggregateInput;
};
export type TimeAdjustmentRequestsScalarWhereWithAggregatesInput = {
    AND?: Prisma.TimeAdjustmentRequestsScalarWhereWithAggregatesInput | Prisma.TimeAdjustmentRequestsScalarWhereWithAggregatesInput[];
    OR?: Prisma.TimeAdjustmentRequestsScalarWhereWithAggregatesInput[];
    NOT?: Prisma.TimeAdjustmentRequestsScalarWhereWithAggregatesInput | Prisma.TimeAdjustmentRequestsScalarWhereWithAggregatesInput[];
    id?: Prisma.UuidWithAggregatesFilter<"TimeAdjustmentRequests"> | string;
    session_room_id?: Prisma.UuidWithAggregatesFilter<"TimeAdjustmentRequests"> | string;
    attempt_id?: Prisma.UuidNullableWithAggregatesFilter<"TimeAdjustmentRequests"> | string | null;
    requested_by?: Prisma.UuidWithAggregatesFilter<"TimeAdjustmentRequests"> | string;
    requested_minutes?: Prisma.IntWithAggregatesFilter<"TimeAdjustmentRequests"> | number;
    reason?: Prisma.StringWithAggregatesFilter<"TimeAdjustmentRequests"> | string;
    status?: Prisma.EnumTimeAdjustmentStatusWithAggregatesFilter<"TimeAdjustmentRequests"> | $Enums.TimeAdjustmentStatus;
    reviewed_by?: Prisma.UuidNullableWithAggregatesFilter<"TimeAdjustmentRequests"> | string | null;
    reviewed_at?: Prisma.DateTimeNullableWithAggregatesFilter<"TimeAdjustmentRequests"> | Date | string | null;
    applied_at?: Prisma.DateTimeNullableWithAggregatesFilter<"TimeAdjustmentRequests"> | Date | string | null;
};
export type TimeAdjustmentRequestsCreateInput = {
    id?: string;
    requested_minutes: number;
    reason: string;
    status: $Enums.TimeAdjustmentStatus;
    reviewed_at?: Date | string | null;
    applied_at?: Date | string | null;
    session_room_id_relation: Prisma.SessionRoomsCreateNestedOneWithoutTime_adjustment_requests_session_room_id_relInput;
    attempt_id_relation?: Prisma.ExamAttemptsCreateNestedOneWithoutTime_adjustment_requests_attempt_id_relInput;
    requested_by_relation: Prisma.UsersCreateNestedOneWithoutTime_adjustment_requests_requested_by_relInput;
    reviewed_by_relation?: Prisma.UsersCreateNestedOneWithoutTime_adjustment_requests_reviewed_by_relInput;
};
export type TimeAdjustmentRequestsUncheckedCreateInput = {
    id?: string;
    session_room_id: string;
    attempt_id?: string | null;
    requested_by: string;
    requested_minutes: number;
    reason: string;
    status: $Enums.TimeAdjustmentStatus;
    reviewed_by?: string | null;
    reviewed_at?: Date | string | null;
    applied_at?: Date | string | null;
};
export type TimeAdjustmentRequestsUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    requested_minutes?: Prisma.IntFieldUpdateOperationsInput | number;
    reason?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumTimeAdjustmentStatusFieldUpdateOperationsInput | $Enums.TimeAdjustmentStatus;
    reviewed_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    applied_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    session_room_id_relation?: Prisma.SessionRoomsUpdateOneRequiredWithoutTime_adjustment_requests_session_room_id_relNestedInput;
    attempt_id_relation?: Prisma.ExamAttemptsUpdateOneWithoutTime_adjustment_requests_attempt_id_relNestedInput;
    requested_by_relation?: Prisma.UsersUpdateOneRequiredWithoutTime_adjustment_requests_requested_by_relNestedInput;
    reviewed_by_relation?: Prisma.UsersUpdateOneWithoutTime_adjustment_requests_reviewed_by_relNestedInput;
};
export type TimeAdjustmentRequestsUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    session_room_id?: Prisma.StringFieldUpdateOperationsInput | string;
    attempt_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    requested_by?: Prisma.StringFieldUpdateOperationsInput | string;
    requested_minutes?: Prisma.IntFieldUpdateOperationsInput | number;
    reason?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumTimeAdjustmentStatusFieldUpdateOperationsInput | $Enums.TimeAdjustmentStatus;
    reviewed_by?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    reviewed_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    applied_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type TimeAdjustmentRequestsCreateManyInput = {
    id?: string;
    session_room_id: string;
    attempt_id?: string | null;
    requested_by: string;
    requested_minutes: number;
    reason: string;
    status: $Enums.TimeAdjustmentStatus;
    reviewed_by?: string | null;
    reviewed_at?: Date | string | null;
    applied_at?: Date | string | null;
};
export type TimeAdjustmentRequestsUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    requested_minutes?: Prisma.IntFieldUpdateOperationsInput | number;
    reason?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumTimeAdjustmentStatusFieldUpdateOperationsInput | $Enums.TimeAdjustmentStatus;
    reviewed_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    applied_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type TimeAdjustmentRequestsUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    session_room_id?: Prisma.StringFieldUpdateOperationsInput | string;
    attempt_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    requested_by?: Prisma.StringFieldUpdateOperationsInput | string;
    requested_minutes?: Prisma.IntFieldUpdateOperationsInput | number;
    reason?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumTimeAdjustmentStatusFieldUpdateOperationsInput | $Enums.TimeAdjustmentStatus;
    reviewed_by?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    reviewed_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    applied_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type TimeAdjustmentRequestsListRelationFilter = {
    every?: Prisma.TimeAdjustmentRequestsWhereInput;
    some?: Prisma.TimeAdjustmentRequestsWhereInput;
    none?: Prisma.TimeAdjustmentRequestsWhereInput;
};
export type TimeAdjustmentRequestsOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type TimeAdjustmentRequestsCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    session_room_id?: Prisma.SortOrder;
    attempt_id?: Prisma.SortOrder;
    requested_by?: Prisma.SortOrder;
    requested_minutes?: Prisma.SortOrder;
    reason?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    reviewed_by?: Prisma.SortOrder;
    reviewed_at?: Prisma.SortOrder;
    applied_at?: Prisma.SortOrder;
};
export type TimeAdjustmentRequestsAvgOrderByAggregateInput = {
    requested_minutes?: Prisma.SortOrder;
};
export type TimeAdjustmentRequestsMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    session_room_id?: Prisma.SortOrder;
    attempt_id?: Prisma.SortOrder;
    requested_by?: Prisma.SortOrder;
    requested_minutes?: Prisma.SortOrder;
    reason?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    reviewed_by?: Prisma.SortOrder;
    reviewed_at?: Prisma.SortOrder;
    applied_at?: Prisma.SortOrder;
};
export type TimeAdjustmentRequestsMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    session_room_id?: Prisma.SortOrder;
    attempt_id?: Prisma.SortOrder;
    requested_by?: Prisma.SortOrder;
    requested_minutes?: Prisma.SortOrder;
    reason?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    reviewed_by?: Prisma.SortOrder;
    reviewed_at?: Prisma.SortOrder;
    applied_at?: Prisma.SortOrder;
};
export type TimeAdjustmentRequestsSumOrderByAggregateInput = {
    requested_minutes?: Prisma.SortOrder;
};
export type TimeAdjustmentRequestsCreateNestedManyWithoutRequested_by_relationInput = {
    create?: Prisma.XOR<Prisma.TimeAdjustmentRequestsCreateWithoutRequested_by_relationInput, Prisma.TimeAdjustmentRequestsUncheckedCreateWithoutRequested_by_relationInput> | Prisma.TimeAdjustmentRequestsCreateWithoutRequested_by_relationInput[] | Prisma.TimeAdjustmentRequestsUncheckedCreateWithoutRequested_by_relationInput[];
    connectOrCreate?: Prisma.TimeAdjustmentRequestsCreateOrConnectWithoutRequested_by_relationInput | Prisma.TimeAdjustmentRequestsCreateOrConnectWithoutRequested_by_relationInput[];
    createMany?: Prisma.TimeAdjustmentRequestsCreateManyRequested_by_relationInputEnvelope;
    connect?: Prisma.TimeAdjustmentRequestsWhereUniqueInput | Prisma.TimeAdjustmentRequestsWhereUniqueInput[];
};
export type TimeAdjustmentRequestsCreateNestedManyWithoutReviewed_by_relationInput = {
    create?: Prisma.XOR<Prisma.TimeAdjustmentRequestsCreateWithoutReviewed_by_relationInput, Prisma.TimeAdjustmentRequestsUncheckedCreateWithoutReviewed_by_relationInput> | Prisma.TimeAdjustmentRequestsCreateWithoutReviewed_by_relationInput[] | Prisma.TimeAdjustmentRequestsUncheckedCreateWithoutReviewed_by_relationInput[];
    connectOrCreate?: Prisma.TimeAdjustmentRequestsCreateOrConnectWithoutReviewed_by_relationInput | Prisma.TimeAdjustmentRequestsCreateOrConnectWithoutReviewed_by_relationInput[];
    createMany?: Prisma.TimeAdjustmentRequestsCreateManyReviewed_by_relationInputEnvelope;
    connect?: Prisma.TimeAdjustmentRequestsWhereUniqueInput | Prisma.TimeAdjustmentRequestsWhereUniqueInput[];
};
export type TimeAdjustmentRequestsUncheckedCreateNestedManyWithoutRequested_by_relationInput = {
    create?: Prisma.XOR<Prisma.TimeAdjustmentRequestsCreateWithoutRequested_by_relationInput, Prisma.TimeAdjustmentRequestsUncheckedCreateWithoutRequested_by_relationInput> | Prisma.TimeAdjustmentRequestsCreateWithoutRequested_by_relationInput[] | Prisma.TimeAdjustmentRequestsUncheckedCreateWithoutRequested_by_relationInput[];
    connectOrCreate?: Prisma.TimeAdjustmentRequestsCreateOrConnectWithoutRequested_by_relationInput | Prisma.TimeAdjustmentRequestsCreateOrConnectWithoutRequested_by_relationInput[];
    createMany?: Prisma.TimeAdjustmentRequestsCreateManyRequested_by_relationInputEnvelope;
    connect?: Prisma.TimeAdjustmentRequestsWhereUniqueInput | Prisma.TimeAdjustmentRequestsWhereUniqueInput[];
};
export type TimeAdjustmentRequestsUncheckedCreateNestedManyWithoutReviewed_by_relationInput = {
    create?: Prisma.XOR<Prisma.TimeAdjustmentRequestsCreateWithoutReviewed_by_relationInput, Prisma.TimeAdjustmentRequestsUncheckedCreateWithoutReviewed_by_relationInput> | Prisma.TimeAdjustmentRequestsCreateWithoutReviewed_by_relationInput[] | Prisma.TimeAdjustmentRequestsUncheckedCreateWithoutReviewed_by_relationInput[];
    connectOrCreate?: Prisma.TimeAdjustmentRequestsCreateOrConnectWithoutReviewed_by_relationInput | Prisma.TimeAdjustmentRequestsCreateOrConnectWithoutReviewed_by_relationInput[];
    createMany?: Prisma.TimeAdjustmentRequestsCreateManyReviewed_by_relationInputEnvelope;
    connect?: Prisma.TimeAdjustmentRequestsWhereUniqueInput | Prisma.TimeAdjustmentRequestsWhereUniqueInput[];
};
export type TimeAdjustmentRequestsUpdateManyWithoutRequested_by_relationNestedInput = {
    create?: Prisma.XOR<Prisma.TimeAdjustmentRequestsCreateWithoutRequested_by_relationInput, Prisma.TimeAdjustmentRequestsUncheckedCreateWithoutRequested_by_relationInput> | Prisma.TimeAdjustmentRequestsCreateWithoutRequested_by_relationInput[] | Prisma.TimeAdjustmentRequestsUncheckedCreateWithoutRequested_by_relationInput[];
    connectOrCreate?: Prisma.TimeAdjustmentRequestsCreateOrConnectWithoutRequested_by_relationInput | Prisma.TimeAdjustmentRequestsCreateOrConnectWithoutRequested_by_relationInput[];
    upsert?: Prisma.TimeAdjustmentRequestsUpsertWithWhereUniqueWithoutRequested_by_relationInput | Prisma.TimeAdjustmentRequestsUpsertWithWhereUniqueWithoutRequested_by_relationInput[];
    createMany?: Prisma.TimeAdjustmentRequestsCreateManyRequested_by_relationInputEnvelope;
    set?: Prisma.TimeAdjustmentRequestsWhereUniqueInput | Prisma.TimeAdjustmentRequestsWhereUniqueInput[];
    disconnect?: Prisma.TimeAdjustmentRequestsWhereUniqueInput | Prisma.TimeAdjustmentRequestsWhereUniqueInput[];
    delete?: Prisma.TimeAdjustmentRequestsWhereUniqueInput | Prisma.TimeAdjustmentRequestsWhereUniqueInput[];
    connect?: Prisma.TimeAdjustmentRequestsWhereUniqueInput | Prisma.TimeAdjustmentRequestsWhereUniqueInput[];
    update?: Prisma.TimeAdjustmentRequestsUpdateWithWhereUniqueWithoutRequested_by_relationInput | Prisma.TimeAdjustmentRequestsUpdateWithWhereUniqueWithoutRequested_by_relationInput[];
    updateMany?: Prisma.TimeAdjustmentRequestsUpdateManyWithWhereWithoutRequested_by_relationInput | Prisma.TimeAdjustmentRequestsUpdateManyWithWhereWithoutRequested_by_relationInput[];
    deleteMany?: Prisma.TimeAdjustmentRequestsScalarWhereInput | Prisma.TimeAdjustmentRequestsScalarWhereInput[];
};
export type TimeAdjustmentRequestsUpdateManyWithoutReviewed_by_relationNestedInput = {
    create?: Prisma.XOR<Prisma.TimeAdjustmentRequestsCreateWithoutReviewed_by_relationInput, Prisma.TimeAdjustmentRequestsUncheckedCreateWithoutReviewed_by_relationInput> | Prisma.TimeAdjustmentRequestsCreateWithoutReviewed_by_relationInput[] | Prisma.TimeAdjustmentRequestsUncheckedCreateWithoutReviewed_by_relationInput[];
    connectOrCreate?: Prisma.TimeAdjustmentRequestsCreateOrConnectWithoutReviewed_by_relationInput | Prisma.TimeAdjustmentRequestsCreateOrConnectWithoutReviewed_by_relationInput[];
    upsert?: Prisma.TimeAdjustmentRequestsUpsertWithWhereUniqueWithoutReviewed_by_relationInput | Prisma.TimeAdjustmentRequestsUpsertWithWhereUniqueWithoutReviewed_by_relationInput[];
    createMany?: Prisma.TimeAdjustmentRequestsCreateManyReviewed_by_relationInputEnvelope;
    set?: Prisma.TimeAdjustmentRequestsWhereUniqueInput | Prisma.TimeAdjustmentRequestsWhereUniqueInput[];
    disconnect?: Prisma.TimeAdjustmentRequestsWhereUniqueInput | Prisma.TimeAdjustmentRequestsWhereUniqueInput[];
    delete?: Prisma.TimeAdjustmentRequestsWhereUniqueInput | Prisma.TimeAdjustmentRequestsWhereUniqueInput[];
    connect?: Prisma.TimeAdjustmentRequestsWhereUniqueInput | Prisma.TimeAdjustmentRequestsWhereUniqueInput[];
    update?: Prisma.TimeAdjustmentRequestsUpdateWithWhereUniqueWithoutReviewed_by_relationInput | Prisma.TimeAdjustmentRequestsUpdateWithWhereUniqueWithoutReviewed_by_relationInput[];
    updateMany?: Prisma.TimeAdjustmentRequestsUpdateManyWithWhereWithoutReviewed_by_relationInput | Prisma.TimeAdjustmentRequestsUpdateManyWithWhereWithoutReviewed_by_relationInput[];
    deleteMany?: Prisma.TimeAdjustmentRequestsScalarWhereInput | Prisma.TimeAdjustmentRequestsScalarWhereInput[];
};
export type TimeAdjustmentRequestsUncheckedUpdateManyWithoutRequested_by_relationNestedInput = {
    create?: Prisma.XOR<Prisma.TimeAdjustmentRequestsCreateWithoutRequested_by_relationInput, Prisma.TimeAdjustmentRequestsUncheckedCreateWithoutRequested_by_relationInput> | Prisma.TimeAdjustmentRequestsCreateWithoutRequested_by_relationInput[] | Prisma.TimeAdjustmentRequestsUncheckedCreateWithoutRequested_by_relationInput[];
    connectOrCreate?: Prisma.TimeAdjustmentRequestsCreateOrConnectWithoutRequested_by_relationInput | Prisma.TimeAdjustmentRequestsCreateOrConnectWithoutRequested_by_relationInput[];
    upsert?: Prisma.TimeAdjustmentRequestsUpsertWithWhereUniqueWithoutRequested_by_relationInput | Prisma.TimeAdjustmentRequestsUpsertWithWhereUniqueWithoutRequested_by_relationInput[];
    createMany?: Prisma.TimeAdjustmentRequestsCreateManyRequested_by_relationInputEnvelope;
    set?: Prisma.TimeAdjustmentRequestsWhereUniqueInput | Prisma.TimeAdjustmentRequestsWhereUniqueInput[];
    disconnect?: Prisma.TimeAdjustmentRequestsWhereUniqueInput | Prisma.TimeAdjustmentRequestsWhereUniqueInput[];
    delete?: Prisma.TimeAdjustmentRequestsWhereUniqueInput | Prisma.TimeAdjustmentRequestsWhereUniqueInput[];
    connect?: Prisma.TimeAdjustmentRequestsWhereUniqueInput | Prisma.TimeAdjustmentRequestsWhereUniqueInput[];
    update?: Prisma.TimeAdjustmentRequestsUpdateWithWhereUniqueWithoutRequested_by_relationInput | Prisma.TimeAdjustmentRequestsUpdateWithWhereUniqueWithoutRequested_by_relationInput[];
    updateMany?: Prisma.TimeAdjustmentRequestsUpdateManyWithWhereWithoutRequested_by_relationInput | Prisma.TimeAdjustmentRequestsUpdateManyWithWhereWithoutRequested_by_relationInput[];
    deleteMany?: Prisma.TimeAdjustmentRequestsScalarWhereInput | Prisma.TimeAdjustmentRequestsScalarWhereInput[];
};
export type TimeAdjustmentRequestsUncheckedUpdateManyWithoutReviewed_by_relationNestedInput = {
    create?: Prisma.XOR<Prisma.TimeAdjustmentRequestsCreateWithoutReviewed_by_relationInput, Prisma.TimeAdjustmentRequestsUncheckedCreateWithoutReviewed_by_relationInput> | Prisma.TimeAdjustmentRequestsCreateWithoutReviewed_by_relationInput[] | Prisma.TimeAdjustmentRequestsUncheckedCreateWithoutReviewed_by_relationInput[];
    connectOrCreate?: Prisma.TimeAdjustmentRequestsCreateOrConnectWithoutReviewed_by_relationInput | Prisma.TimeAdjustmentRequestsCreateOrConnectWithoutReviewed_by_relationInput[];
    upsert?: Prisma.TimeAdjustmentRequestsUpsertWithWhereUniqueWithoutReviewed_by_relationInput | Prisma.TimeAdjustmentRequestsUpsertWithWhereUniqueWithoutReviewed_by_relationInput[];
    createMany?: Prisma.TimeAdjustmentRequestsCreateManyReviewed_by_relationInputEnvelope;
    set?: Prisma.TimeAdjustmentRequestsWhereUniqueInput | Prisma.TimeAdjustmentRequestsWhereUniqueInput[];
    disconnect?: Prisma.TimeAdjustmentRequestsWhereUniqueInput | Prisma.TimeAdjustmentRequestsWhereUniqueInput[];
    delete?: Prisma.TimeAdjustmentRequestsWhereUniqueInput | Prisma.TimeAdjustmentRequestsWhereUniqueInput[];
    connect?: Prisma.TimeAdjustmentRequestsWhereUniqueInput | Prisma.TimeAdjustmentRequestsWhereUniqueInput[];
    update?: Prisma.TimeAdjustmentRequestsUpdateWithWhereUniqueWithoutReviewed_by_relationInput | Prisma.TimeAdjustmentRequestsUpdateWithWhereUniqueWithoutReviewed_by_relationInput[];
    updateMany?: Prisma.TimeAdjustmentRequestsUpdateManyWithWhereWithoutReviewed_by_relationInput | Prisma.TimeAdjustmentRequestsUpdateManyWithWhereWithoutReviewed_by_relationInput[];
    deleteMany?: Prisma.TimeAdjustmentRequestsScalarWhereInput | Prisma.TimeAdjustmentRequestsScalarWhereInput[];
};
export type TimeAdjustmentRequestsCreateNestedManyWithoutSession_room_id_relationInput = {
    create?: Prisma.XOR<Prisma.TimeAdjustmentRequestsCreateWithoutSession_room_id_relationInput, Prisma.TimeAdjustmentRequestsUncheckedCreateWithoutSession_room_id_relationInput> | Prisma.TimeAdjustmentRequestsCreateWithoutSession_room_id_relationInput[] | Prisma.TimeAdjustmentRequestsUncheckedCreateWithoutSession_room_id_relationInput[];
    connectOrCreate?: Prisma.TimeAdjustmentRequestsCreateOrConnectWithoutSession_room_id_relationInput | Prisma.TimeAdjustmentRequestsCreateOrConnectWithoutSession_room_id_relationInput[];
    createMany?: Prisma.TimeAdjustmentRequestsCreateManySession_room_id_relationInputEnvelope;
    connect?: Prisma.TimeAdjustmentRequestsWhereUniqueInput | Prisma.TimeAdjustmentRequestsWhereUniqueInput[];
};
export type TimeAdjustmentRequestsUncheckedCreateNestedManyWithoutSession_room_id_relationInput = {
    create?: Prisma.XOR<Prisma.TimeAdjustmentRequestsCreateWithoutSession_room_id_relationInput, Prisma.TimeAdjustmentRequestsUncheckedCreateWithoutSession_room_id_relationInput> | Prisma.TimeAdjustmentRequestsCreateWithoutSession_room_id_relationInput[] | Prisma.TimeAdjustmentRequestsUncheckedCreateWithoutSession_room_id_relationInput[];
    connectOrCreate?: Prisma.TimeAdjustmentRequestsCreateOrConnectWithoutSession_room_id_relationInput | Prisma.TimeAdjustmentRequestsCreateOrConnectWithoutSession_room_id_relationInput[];
    createMany?: Prisma.TimeAdjustmentRequestsCreateManySession_room_id_relationInputEnvelope;
    connect?: Prisma.TimeAdjustmentRequestsWhereUniqueInput | Prisma.TimeAdjustmentRequestsWhereUniqueInput[];
};
export type TimeAdjustmentRequestsUpdateManyWithoutSession_room_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.TimeAdjustmentRequestsCreateWithoutSession_room_id_relationInput, Prisma.TimeAdjustmentRequestsUncheckedCreateWithoutSession_room_id_relationInput> | Prisma.TimeAdjustmentRequestsCreateWithoutSession_room_id_relationInput[] | Prisma.TimeAdjustmentRequestsUncheckedCreateWithoutSession_room_id_relationInput[];
    connectOrCreate?: Prisma.TimeAdjustmentRequestsCreateOrConnectWithoutSession_room_id_relationInput | Prisma.TimeAdjustmentRequestsCreateOrConnectWithoutSession_room_id_relationInput[];
    upsert?: Prisma.TimeAdjustmentRequestsUpsertWithWhereUniqueWithoutSession_room_id_relationInput | Prisma.TimeAdjustmentRequestsUpsertWithWhereUniqueWithoutSession_room_id_relationInput[];
    createMany?: Prisma.TimeAdjustmentRequestsCreateManySession_room_id_relationInputEnvelope;
    set?: Prisma.TimeAdjustmentRequestsWhereUniqueInput | Prisma.TimeAdjustmentRequestsWhereUniqueInput[];
    disconnect?: Prisma.TimeAdjustmentRequestsWhereUniqueInput | Prisma.TimeAdjustmentRequestsWhereUniqueInput[];
    delete?: Prisma.TimeAdjustmentRequestsWhereUniqueInput | Prisma.TimeAdjustmentRequestsWhereUniqueInput[];
    connect?: Prisma.TimeAdjustmentRequestsWhereUniqueInput | Prisma.TimeAdjustmentRequestsWhereUniqueInput[];
    update?: Prisma.TimeAdjustmentRequestsUpdateWithWhereUniqueWithoutSession_room_id_relationInput | Prisma.TimeAdjustmentRequestsUpdateWithWhereUniqueWithoutSession_room_id_relationInput[];
    updateMany?: Prisma.TimeAdjustmentRequestsUpdateManyWithWhereWithoutSession_room_id_relationInput | Prisma.TimeAdjustmentRequestsUpdateManyWithWhereWithoutSession_room_id_relationInput[];
    deleteMany?: Prisma.TimeAdjustmentRequestsScalarWhereInput | Prisma.TimeAdjustmentRequestsScalarWhereInput[];
};
export type TimeAdjustmentRequestsUncheckedUpdateManyWithoutSession_room_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.TimeAdjustmentRequestsCreateWithoutSession_room_id_relationInput, Prisma.TimeAdjustmentRequestsUncheckedCreateWithoutSession_room_id_relationInput> | Prisma.TimeAdjustmentRequestsCreateWithoutSession_room_id_relationInput[] | Prisma.TimeAdjustmentRequestsUncheckedCreateWithoutSession_room_id_relationInput[];
    connectOrCreate?: Prisma.TimeAdjustmentRequestsCreateOrConnectWithoutSession_room_id_relationInput | Prisma.TimeAdjustmentRequestsCreateOrConnectWithoutSession_room_id_relationInput[];
    upsert?: Prisma.TimeAdjustmentRequestsUpsertWithWhereUniqueWithoutSession_room_id_relationInput | Prisma.TimeAdjustmentRequestsUpsertWithWhereUniqueWithoutSession_room_id_relationInput[];
    createMany?: Prisma.TimeAdjustmentRequestsCreateManySession_room_id_relationInputEnvelope;
    set?: Prisma.TimeAdjustmentRequestsWhereUniqueInput | Prisma.TimeAdjustmentRequestsWhereUniqueInput[];
    disconnect?: Prisma.TimeAdjustmentRequestsWhereUniqueInput | Prisma.TimeAdjustmentRequestsWhereUniqueInput[];
    delete?: Prisma.TimeAdjustmentRequestsWhereUniqueInput | Prisma.TimeAdjustmentRequestsWhereUniqueInput[];
    connect?: Prisma.TimeAdjustmentRequestsWhereUniqueInput | Prisma.TimeAdjustmentRequestsWhereUniqueInput[];
    update?: Prisma.TimeAdjustmentRequestsUpdateWithWhereUniqueWithoutSession_room_id_relationInput | Prisma.TimeAdjustmentRequestsUpdateWithWhereUniqueWithoutSession_room_id_relationInput[];
    updateMany?: Prisma.TimeAdjustmentRequestsUpdateManyWithWhereWithoutSession_room_id_relationInput | Prisma.TimeAdjustmentRequestsUpdateManyWithWhereWithoutSession_room_id_relationInput[];
    deleteMany?: Prisma.TimeAdjustmentRequestsScalarWhereInput | Prisma.TimeAdjustmentRequestsScalarWhereInput[];
};
export type TimeAdjustmentRequestsCreateNestedManyWithoutAttempt_id_relationInput = {
    create?: Prisma.XOR<Prisma.TimeAdjustmentRequestsCreateWithoutAttempt_id_relationInput, Prisma.TimeAdjustmentRequestsUncheckedCreateWithoutAttempt_id_relationInput> | Prisma.TimeAdjustmentRequestsCreateWithoutAttempt_id_relationInput[] | Prisma.TimeAdjustmentRequestsUncheckedCreateWithoutAttempt_id_relationInput[];
    connectOrCreate?: Prisma.TimeAdjustmentRequestsCreateOrConnectWithoutAttempt_id_relationInput | Prisma.TimeAdjustmentRequestsCreateOrConnectWithoutAttempt_id_relationInput[];
    createMany?: Prisma.TimeAdjustmentRequestsCreateManyAttempt_id_relationInputEnvelope;
    connect?: Prisma.TimeAdjustmentRequestsWhereUniqueInput | Prisma.TimeAdjustmentRequestsWhereUniqueInput[];
};
export type TimeAdjustmentRequestsUncheckedCreateNestedManyWithoutAttempt_id_relationInput = {
    create?: Prisma.XOR<Prisma.TimeAdjustmentRequestsCreateWithoutAttempt_id_relationInput, Prisma.TimeAdjustmentRequestsUncheckedCreateWithoutAttempt_id_relationInput> | Prisma.TimeAdjustmentRequestsCreateWithoutAttempt_id_relationInput[] | Prisma.TimeAdjustmentRequestsUncheckedCreateWithoutAttempt_id_relationInput[];
    connectOrCreate?: Prisma.TimeAdjustmentRequestsCreateOrConnectWithoutAttempt_id_relationInput | Prisma.TimeAdjustmentRequestsCreateOrConnectWithoutAttempt_id_relationInput[];
    createMany?: Prisma.TimeAdjustmentRequestsCreateManyAttempt_id_relationInputEnvelope;
    connect?: Prisma.TimeAdjustmentRequestsWhereUniqueInput | Prisma.TimeAdjustmentRequestsWhereUniqueInput[];
};
export type TimeAdjustmentRequestsUpdateManyWithoutAttempt_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.TimeAdjustmentRequestsCreateWithoutAttempt_id_relationInput, Prisma.TimeAdjustmentRequestsUncheckedCreateWithoutAttempt_id_relationInput> | Prisma.TimeAdjustmentRequestsCreateWithoutAttempt_id_relationInput[] | Prisma.TimeAdjustmentRequestsUncheckedCreateWithoutAttempt_id_relationInput[];
    connectOrCreate?: Prisma.TimeAdjustmentRequestsCreateOrConnectWithoutAttempt_id_relationInput | Prisma.TimeAdjustmentRequestsCreateOrConnectWithoutAttempt_id_relationInput[];
    upsert?: Prisma.TimeAdjustmentRequestsUpsertWithWhereUniqueWithoutAttempt_id_relationInput | Prisma.TimeAdjustmentRequestsUpsertWithWhereUniqueWithoutAttempt_id_relationInput[];
    createMany?: Prisma.TimeAdjustmentRequestsCreateManyAttempt_id_relationInputEnvelope;
    set?: Prisma.TimeAdjustmentRequestsWhereUniqueInput | Prisma.TimeAdjustmentRequestsWhereUniqueInput[];
    disconnect?: Prisma.TimeAdjustmentRequestsWhereUniqueInput | Prisma.TimeAdjustmentRequestsWhereUniqueInput[];
    delete?: Prisma.TimeAdjustmentRequestsWhereUniqueInput | Prisma.TimeAdjustmentRequestsWhereUniqueInput[];
    connect?: Prisma.TimeAdjustmentRequestsWhereUniqueInput | Prisma.TimeAdjustmentRequestsWhereUniqueInput[];
    update?: Prisma.TimeAdjustmentRequestsUpdateWithWhereUniqueWithoutAttempt_id_relationInput | Prisma.TimeAdjustmentRequestsUpdateWithWhereUniqueWithoutAttempt_id_relationInput[];
    updateMany?: Prisma.TimeAdjustmentRequestsUpdateManyWithWhereWithoutAttempt_id_relationInput | Prisma.TimeAdjustmentRequestsUpdateManyWithWhereWithoutAttempt_id_relationInput[];
    deleteMany?: Prisma.TimeAdjustmentRequestsScalarWhereInput | Prisma.TimeAdjustmentRequestsScalarWhereInput[];
};
export type TimeAdjustmentRequestsUncheckedUpdateManyWithoutAttempt_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.TimeAdjustmentRequestsCreateWithoutAttempt_id_relationInput, Prisma.TimeAdjustmentRequestsUncheckedCreateWithoutAttempt_id_relationInput> | Prisma.TimeAdjustmentRequestsCreateWithoutAttempt_id_relationInput[] | Prisma.TimeAdjustmentRequestsUncheckedCreateWithoutAttempt_id_relationInput[];
    connectOrCreate?: Prisma.TimeAdjustmentRequestsCreateOrConnectWithoutAttempt_id_relationInput | Prisma.TimeAdjustmentRequestsCreateOrConnectWithoutAttempt_id_relationInput[];
    upsert?: Prisma.TimeAdjustmentRequestsUpsertWithWhereUniqueWithoutAttempt_id_relationInput | Prisma.TimeAdjustmentRequestsUpsertWithWhereUniqueWithoutAttempt_id_relationInput[];
    createMany?: Prisma.TimeAdjustmentRequestsCreateManyAttempt_id_relationInputEnvelope;
    set?: Prisma.TimeAdjustmentRequestsWhereUniqueInput | Prisma.TimeAdjustmentRequestsWhereUniqueInput[];
    disconnect?: Prisma.TimeAdjustmentRequestsWhereUniqueInput | Prisma.TimeAdjustmentRequestsWhereUniqueInput[];
    delete?: Prisma.TimeAdjustmentRequestsWhereUniqueInput | Prisma.TimeAdjustmentRequestsWhereUniqueInput[];
    connect?: Prisma.TimeAdjustmentRequestsWhereUniqueInput | Prisma.TimeAdjustmentRequestsWhereUniqueInput[];
    update?: Prisma.TimeAdjustmentRequestsUpdateWithWhereUniqueWithoutAttempt_id_relationInput | Prisma.TimeAdjustmentRequestsUpdateWithWhereUniqueWithoutAttempt_id_relationInput[];
    updateMany?: Prisma.TimeAdjustmentRequestsUpdateManyWithWhereWithoutAttempt_id_relationInput | Prisma.TimeAdjustmentRequestsUpdateManyWithWhereWithoutAttempt_id_relationInput[];
    deleteMany?: Prisma.TimeAdjustmentRequestsScalarWhereInput | Prisma.TimeAdjustmentRequestsScalarWhereInput[];
};
export type EnumTimeAdjustmentStatusFieldUpdateOperationsInput = {
    set?: $Enums.TimeAdjustmentStatus;
};
export type TimeAdjustmentRequestsCreateWithoutRequested_by_relationInput = {
    id?: string;
    requested_minutes: number;
    reason: string;
    status: $Enums.TimeAdjustmentStatus;
    reviewed_at?: Date | string | null;
    applied_at?: Date | string | null;
    session_room_id_relation: Prisma.SessionRoomsCreateNestedOneWithoutTime_adjustment_requests_session_room_id_relInput;
    attempt_id_relation?: Prisma.ExamAttemptsCreateNestedOneWithoutTime_adjustment_requests_attempt_id_relInput;
    reviewed_by_relation?: Prisma.UsersCreateNestedOneWithoutTime_adjustment_requests_reviewed_by_relInput;
};
export type TimeAdjustmentRequestsUncheckedCreateWithoutRequested_by_relationInput = {
    id?: string;
    session_room_id: string;
    attempt_id?: string | null;
    requested_minutes: number;
    reason: string;
    status: $Enums.TimeAdjustmentStatus;
    reviewed_by?: string | null;
    reviewed_at?: Date | string | null;
    applied_at?: Date | string | null;
};
export type TimeAdjustmentRequestsCreateOrConnectWithoutRequested_by_relationInput = {
    where: Prisma.TimeAdjustmentRequestsWhereUniqueInput;
    create: Prisma.XOR<Prisma.TimeAdjustmentRequestsCreateWithoutRequested_by_relationInput, Prisma.TimeAdjustmentRequestsUncheckedCreateWithoutRequested_by_relationInput>;
};
export type TimeAdjustmentRequestsCreateManyRequested_by_relationInputEnvelope = {
    data: Prisma.TimeAdjustmentRequestsCreateManyRequested_by_relationInput | Prisma.TimeAdjustmentRequestsCreateManyRequested_by_relationInput[];
    skipDuplicates?: boolean;
};
export type TimeAdjustmentRequestsCreateWithoutReviewed_by_relationInput = {
    id?: string;
    requested_minutes: number;
    reason: string;
    status: $Enums.TimeAdjustmentStatus;
    reviewed_at?: Date | string | null;
    applied_at?: Date | string | null;
    session_room_id_relation: Prisma.SessionRoomsCreateNestedOneWithoutTime_adjustment_requests_session_room_id_relInput;
    attempt_id_relation?: Prisma.ExamAttemptsCreateNestedOneWithoutTime_adjustment_requests_attempt_id_relInput;
    requested_by_relation: Prisma.UsersCreateNestedOneWithoutTime_adjustment_requests_requested_by_relInput;
};
export type TimeAdjustmentRequestsUncheckedCreateWithoutReviewed_by_relationInput = {
    id?: string;
    session_room_id: string;
    attempt_id?: string | null;
    requested_by: string;
    requested_minutes: number;
    reason: string;
    status: $Enums.TimeAdjustmentStatus;
    reviewed_at?: Date | string | null;
    applied_at?: Date | string | null;
};
export type TimeAdjustmentRequestsCreateOrConnectWithoutReviewed_by_relationInput = {
    where: Prisma.TimeAdjustmentRequestsWhereUniqueInput;
    create: Prisma.XOR<Prisma.TimeAdjustmentRequestsCreateWithoutReviewed_by_relationInput, Prisma.TimeAdjustmentRequestsUncheckedCreateWithoutReviewed_by_relationInput>;
};
export type TimeAdjustmentRequestsCreateManyReviewed_by_relationInputEnvelope = {
    data: Prisma.TimeAdjustmentRequestsCreateManyReviewed_by_relationInput | Prisma.TimeAdjustmentRequestsCreateManyReviewed_by_relationInput[];
    skipDuplicates?: boolean;
};
export type TimeAdjustmentRequestsUpsertWithWhereUniqueWithoutRequested_by_relationInput = {
    where: Prisma.TimeAdjustmentRequestsWhereUniqueInput;
    update: Prisma.XOR<Prisma.TimeAdjustmentRequestsUpdateWithoutRequested_by_relationInput, Prisma.TimeAdjustmentRequestsUncheckedUpdateWithoutRequested_by_relationInput>;
    create: Prisma.XOR<Prisma.TimeAdjustmentRequestsCreateWithoutRequested_by_relationInput, Prisma.TimeAdjustmentRequestsUncheckedCreateWithoutRequested_by_relationInput>;
};
export type TimeAdjustmentRequestsUpdateWithWhereUniqueWithoutRequested_by_relationInput = {
    where: Prisma.TimeAdjustmentRequestsWhereUniqueInput;
    data: Prisma.XOR<Prisma.TimeAdjustmentRequestsUpdateWithoutRequested_by_relationInput, Prisma.TimeAdjustmentRequestsUncheckedUpdateWithoutRequested_by_relationInput>;
};
export type TimeAdjustmentRequestsUpdateManyWithWhereWithoutRequested_by_relationInput = {
    where: Prisma.TimeAdjustmentRequestsScalarWhereInput;
    data: Prisma.XOR<Prisma.TimeAdjustmentRequestsUpdateManyMutationInput, Prisma.TimeAdjustmentRequestsUncheckedUpdateManyWithoutRequested_by_relationInput>;
};
export type TimeAdjustmentRequestsScalarWhereInput = {
    AND?: Prisma.TimeAdjustmentRequestsScalarWhereInput | Prisma.TimeAdjustmentRequestsScalarWhereInput[];
    OR?: Prisma.TimeAdjustmentRequestsScalarWhereInput[];
    NOT?: Prisma.TimeAdjustmentRequestsScalarWhereInput | Prisma.TimeAdjustmentRequestsScalarWhereInput[];
    id?: Prisma.UuidFilter<"TimeAdjustmentRequests"> | string;
    session_room_id?: Prisma.UuidFilter<"TimeAdjustmentRequests"> | string;
    attempt_id?: Prisma.UuidNullableFilter<"TimeAdjustmentRequests"> | string | null;
    requested_by?: Prisma.UuidFilter<"TimeAdjustmentRequests"> | string;
    requested_minutes?: Prisma.IntFilter<"TimeAdjustmentRequests"> | number;
    reason?: Prisma.StringFilter<"TimeAdjustmentRequests"> | string;
    status?: Prisma.EnumTimeAdjustmentStatusFilter<"TimeAdjustmentRequests"> | $Enums.TimeAdjustmentStatus;
    reviewed_by?: Prisma.UuidNullableFilter<"TimeAdjustmentRequests"> | string | null;
    reviewed_at?: Prisma.DateTimeNullableFilter<"TimeAdjustmentRequests"> | Date | string | null;
    applied_at?: Prisma.DateTimeNullableFilter<"TimeAdjustmentRequests"> | Date | string | null;
};
export type TimeAdjustmentRequestsUpsertWithWhereUniqueWithoutReviewed_by_relationInput = {
    where: Prisma.TimeAdjustmentRequestsWhereUniqueInput;
    update: Prisma.XOR<Prisma.TimeAdjustmentRequestsUpdateWithoutReviewed_by_relationInput, Prisma.TimeAdjustmentRequestsUncheckedUpdateWithoutReviewed_by_relationInput>;
    create: Prisma.XOR<Prisma.TimeAdjustmentRequestsCreateWithoutReviewed_by_relationInput, Prisma.TimeAdjustmentRequestsUncheckedCreateWithoutReviewed_by_relationInput>;
};
export type TimeAdjustmentRequestsUpdateWithWhereUniqueWithoutReviewed_by_relationInput = {
    where: Prisma.TimeAdjustmentRequestsWhereUniqueInput;
    data: Prisma.XOR<Prisma.TimeAdjustmentRequestsUpdateWithoutReviewed_by_relationInput, Prisma.TimeAdjustmentRequestsUncheckedUpdateWithoutReviewed_by_relationInput>;
};
export type TimeAdjustmentRequestsUpdateManyWithWhereWithoutReviewed_by_relationInput = {
    where: Prisma.TimeAdjustmentRequestsScalarWhereInput;
    data: Prisma.XOR<Prisma.TimeAdjustmentRequestsUpdateManyMutationInput, Prisma.TimeAdjustmentRequestsUncheckedUpdateManyWithoutReviewed_by_relationInput>;
};
export type TimeAdjustmentRequestsCreateWithoutSession_room_id_relationInput = {
    id?: string;
    requested_minutes: number;
    reason: string;
    status: $Enums.TimeAdjustmentStatus;
    reviewed_at?: Date | string | null;
    applied_at?: Date | string | null;
    attempt_id_relation?: Prisma.ExamAttemptsCreateNestedOneWithoutTime_adjustment_requests_attempt_id_relInput;
    requested_by_relation: Prisma.UsersCreateNestedOneWithoutTime_adjustment_requests_requested_by_relInput;
    reviewed_by_relation?: Prisma.UsersCreateNestedOneWithoutTime_adjustment_requests_reviewed_by_relInput;
};
export type TimeAdjustmentRequestsUncheckedCreateWithoutSession_room_id_relationInput = {
    id?: string;
    attempt_id?: string | null;
    requested_by: string;
    requested_minutes: number;
    reason: string;
    status: $Enums.TimeAdjustmentStatus;
    reviewed_by?: string | null;
    reviewed_at?: Date | string | null;
    applied_at?: Date | string | null;
};
export type TimeAdjustmentRequestsCreateOrConnectWithoutSession_room_id_relationInput = {
    where: Prisma.TimeAdjustmentRequestsWhereUniqueInput;
    create: Prisma.XOR<Prisma.TimeAdjustmentRequestsCreateWithoutSession_room_id_relationInput, Prisma.TimeAdjustmentRequestsUncheckedCreateWithoutSession_room_id_relationInput>;
};
export type TimeAdjustmentRequestsCreateManySession_room_id_relationInputEnvelope = {
    data: Prisma.TimeAdjustmentRequestsCreateManySession_room_id_relationInput | Prisma.TimeAdjustmentRequestsCreateManySession_room_id_relationInput[];
    skipDuplicates?: boolean;
};
export type TimeAdjustmentRequestsUpsertWithWhereUniqueWithoutSession_room_id_relationInput = {
    where: Prisma.TimeAdjustmentRequestsWhereUniqueInput;
    update: Prisma.XOR<Prisma.TimeAdjustmentRequestsUpdateWithoutSession_room_id_relationInput, Prisma.TimeAdjustmentRequestsUncheckedUpdateWithoutSession_room_id_relationInput>;
    create: Prisma.XOR<Prisma.TimeAdjustmentRequestsCreateWithoutSession_room_id_relationInput, Prisma.TimeAdjustmentRequestsUncheckedCreateWithoutSession_room_id_relationInput>;
};
export type TimeAdjustmentRequestsUpdateWithWhereUniqueWithoutSession_room_id_relationInput = {
    where: Prisma.TimeAdjustmentRequestsWhereUniqueInput;
    data: Prisma.XOR<Prisma.TimeAdjustmentRequestsUpdateWithoutSession_room_id_relationInput, Prisma.TimeAdjustmentRequestsUncheckedUpdateWithoutSession_room_id_relationInput>;
};
export type TimeAdjustmentRequestsUpdateManyWithWhereWithoutSession_room_id_relationInput = {
    where: Prisma.TimeAdjustmentRequestsScalarWhereInput;
    data: Prisma.XOR<Prisma.TimeAdjustmentRequestsUpdateManyMutationInput, Prisma.TimeAdjustmentRequestsUncheckedUpdateManyWithoutSession_room_id_relationInput>;
};
export type TimeAdjustmentRequestsCreateWithoutAttempt_id_relationInput = {
    id?: string;
    requested_minutes: number;
    reason: string;
    status: $Enums.TimeAdjustmentStatus;
    reviewed_at?: Date | string | null;
    applied_at?: Date | string | null;
    session_room_id_relation: Prisma.SessionRoomsCreateNestedOneWithoutTime_adjustment_requests_session_room_id_relInput;
    requested_by_relation: Prisma.UsersCreateNestedOneWithoutTime_adjustment_requests_requested_by_relInput;
    reviewed_by_relation?: Prisma.UsersCreateNestedOneWithoutTime_adjustment_requests_reviewed_by_relInput;
};
export type TimeAdjustmentRequestsUncheckedCreateWithoutAttempt_id_relationInput = {
    id?: string;
    session_room_id: string;
    requested_by: string;
    requested_minutes: number;
    reason: string;
    status: $Enums.TimeAdjustmentStatus;
    reviewed_by?: string | null;
    reviewed_at?: Date | string | null;
    applied_at?: Date | string | null;
};
export type TimeAdjustmentRequestsCreateOrConnectWithoutAttempt_id_relationInput = {
    where: Prisma.TimeAdjustmentRequestsWhereUniqueInput;
    create: Prisma.XOR<Prisma.TimeAdjustmentRequestsCreateWithoutAttempt_id_relationInput, Prisma.TimeAdjustmentRequestsUncheckedCreateWithoutAttempt_id_relationInput>;
};
export type TimeAdjustmentRequestsCreateManyAttempt_id_relationInputEnvelope = {
    data: Prisma.TimeAdjustmentRequestsCreateManyAttempt_id_relationInput | Prisma.TimeAdjustmentRequestsCreateManyAttempt_id_relationInput[];
    skipDuplicates?: boolean;
};
export type TimeAdjustmentRequestsUpsertWithWhereUniqueWithoutAttempt_id_relationInput = {
    where: Prisma.TimeAdjustmentRequestsWhereUniqueInput;
    update: Prisma.XOR<Prisma.TimeAdjustmentRequestsUpdateWithoutAttempt_id_relationInput, Prisma.TimeAdjustmentRequestsUncheckedUpdateWithoutAttempt_id_relationInput>;
    create: Prisma.XOR<Prisma.TimeAdjustmentRequestsCreateWithoutAttempt_id_relationInput, Prisma.TimeAdjustmentRequestsUncheckedCreateWithoutAttempt_id_relationInput>;
};
export type TimeAdjustmentRequestsUpdateWithWhereUniqueWithoutAttempt_id_relationInput = {
    where: Prisma.TimeAdjustmentRequestsWhereUniqueInput;
    data: Prisma.XOR<Prisma.TimeAdjustmentRequestsUpdateWithoutAttempt_id_relationInput, Prisma.TimeAdjustmentRequestsUncheckedUpdateWithoutAttempt_id_relationInput>;
};
export type TimeAdjustmentRequestsUpdateManyWithWhereWithoutAttempt_id_relationInput = {
    where: Prisma.TimeAdjustmentRequestsScalarWhereInput;
    data: Prisma.XOR<Prisma.TimeAdjustmentRequestsUpdateManyMutationInput, Prisma.TimeAdjustmentRequestsUncheckedUpdateManyWithoutAttempt_id_relationInput>;
};
export type TimeAdjustmentRequestsCreateManyRequested_by_relationInput = {
    id?: string;
    session_room_id: string;
    attempt_id?: string | null;
    requested_minutes: number;
    reason: string;
    status: $Enums.TimeAdjustmentStatus;
    reviewed_by?: string | null;
    reviewed_at?: Date | string | null;
    applied_at?: Date | string | null;
};
export type TimeAdjustmentRequestsCreateManyReviewed_by_relationInput = {
    id?: string;
    session_room_id: string;
    attempt_id?: string | null;
    requested_by: string;
    requested_minutes: number;
    reason: string;
    status: $Enums.TimeAdjustmentStatus;
    reviewed_at?: Date | string | null;
    applied_at?: Date | string | null;
};
export type TimeAdjustmentRequestsUpdateWithoutRequested_by_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    requested_minutes?: Prisma.IntFieldUpdateOperationsInput | number;
    reason?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumTimeAdjustmentStatusFieldUpdateOperationsInput | $Enums.TimeAdjustmentStatus;
    reviewed_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    applied_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    session_room_id_relation?: Prisma.SessionRoomsUpdateOneRequiredWithoutTime_adjustment_requests_session_room_id_relNestedInput;
    attempt_id_relation?: Prisma.ExamAttemptsUpdateOneWithoutTime_adjustment_requests_attempt_id_relNestedInput;
    reviewed_by_relation?: Prisma.UsersUpdateOneWithoutTime_adjustment_requests_reviewed_by_relNestedInput;
};
export type TimeAdjustmentRequestsUncheckedUpdateWithoutRequested_by_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    session_room_id?: Prisma.StringFieldUpdateOperationsInput | string;
    attempt_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    requested_minutes?: Prisma.IntFieldUpdateOperationsInput | number;
    reason?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumTimeAdjustmentStatusFieldUpdateOperationsInput | $Enums.TimeAdjustmentStatus;
    reviewed_by?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    reviewed_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    applied_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type TimeAdjustmentRequestsUncheckedUpdateManyWithoutRequested_by_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    session_room_id?: Prisma.StringFieldUpdateOperationsInput | string;
    attempt_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    requested_minutes?: Prisma.IntFieldUpdateOperationsInput | number;
    reason?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumTimeAdjustmentStatusFieldUpdateOperationsInput | $Enums.TimeAdjustmentStatus;
    reviewed_by?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    reviewed_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    applied_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type TimeAdjustmentRequestsUpdateWithoutReviewed_by_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    requested_minutes?: Prisma.IntFieldUpdateOperationsInput | number;
    reason?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumTimeAdjustmentStatusFieldUpdateOperationsInput | $Enums.TimeAdjustmentStatus;
    reviewed_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    applied_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    session_room_id_relation?: Prisma.SessionRoomsUpdateOneRequiredWithoutTime_adjustment_requests_session_room_id_relNestedInput;
    attempt_id_relation?: Prisma.ExamAttemptsUpdateOneWithoutTime_adjustment_requests_attempt_id_relNestedInput;
    requested_by_relation?: Prisma.UsersUpdateOneRequiredWithoutTime_adjustment_requests_requested_by_relNestedInput;
};
export type TimeAdjustmentRequestsUncheckedUpdateWithoutReviewed_by_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    session_room_id?: Prisma.StringFieldUpdateOperationsInput | string;
    attempt_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    requested_by?: Prisma.StringFieldUpdateOperationsInput | string;
    requested_minutes?: Prisma.IntFieldUpdateOperationsInput | number;
    reason?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumTimeAdjustmentStatusFieldUpdateOperationsInput | $Enums.TimeAdjustmentStatus;
    reviewed_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    applied_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type TimeAdjustmentRequestsUncheckedUpdateManyWithoutReviewed_by_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    session_room_id?: Prisma.StringFieldUpdateOperationsInput | string;
    attempt_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    requested_by?: Prisma.StringFieldUpdateOperationsInput | string;
    requested_minutes?: Prisma.IntFieldUpdateOperationsInput | number;
    reason?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumTimeAdjustmentStatusFieldUpdateOperationsInput | $Enums.TimeAdjustmentStatus;
    reviewed_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    applied_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type TimeAdjustmentRequestsCreateManySession_room_id_relationInput = {
    id?: string;
    attempt_id?: string | null;
    requested_by: string;
    requested_minutes: number;
    reason: string;
    status: $Enums.TimeAdjustmentStatus;
    reviewed_by?: string | null;
    reviewed_at?: Date | string | null;
    applied_at?: Date | string | null;
};
export type TimeAdjustmentRequestsUpdateWithoutSession_room_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    requested_minutes?: Prisma.IntFieldUpdateOperationsInput | number;
    reason?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumTimeAdjustmentStatusFieldUpdateOperationsInput | $Enums.TimeAdjustmentStatus;
    reviewed_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    applied_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    attempt_id_relation?: Prisma.ExamAttemptsUpdateOneWithoutTime_adjustment_requests_attempt_id_relNestedInput;
    requested_by_relation?: Prisma.UsersUpdateOneRequiredWithoutTime_adjustment_requests_requested_by_relNestedInput;
    reviewed_by_relation?: Prisma.UsersUpdateOneWithoutTime_adjustment_requests_reviewed_by_relNestedInput;
};
export type TimeAdjustmentRequestsUncheckedUpdateWithoutSession_room_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    attempt_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    requested_by?: Prisma.StringFieldUpdateOperationsInput | string;
    requested_minutes?: Prisma.IntFieldUpdateOperationsInput | number;
    reason?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumTimeAdjustmentStatusFieldUpdateOperationsInput | $Enums.TimeAdjustmentStatus;
    reviewed_by?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    reviewed_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    applied_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type TimeAdjustmentRequestsUncheckedUpdateManyWithoutSession_room_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    attempt_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    requested_by?: Prisma.StringFieldUpdateOperationsInput | string;
    requested_minutes?: Prisma.IntFieldUpdateOperationsInput | number;
    reason?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumTimeAdjustmentStatusFieldUpdateOperationsInput | $Enums.TimeAdjustmentStatus;
    reviewed_by?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    reviewed_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    applied_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type TimeAdjustmentRequestsCreateManyAttempt_id_relationInput = {
    id?: string;
    session_room_id: string;
    requested_by: string;
    requested_minutes: number;
    reason: string;
    status: $Enums.TimeAdjustmentStatus;
    reviewed_by?: string | null;
    reviewed_at?: Date | string | null;
    applied_at?: Date | string | null;
};
export type TimeAdjustmentRequestsUpdateWithoutAttempt_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    requested_minutes?: Prisma.IntFieldUpdateOperationsInput | number;
    reason?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumTimeAdjustmentStatusFieldUpdateOperationsInput | $Enums.TimeAdjustmentStatus;
    reviewed_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    applied_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    session_room_id_relation?: Prisma.SessionRoomsUpdateOneRequiredWithoutTime_adjustment_requests_session_room_id_relNestedInput;
    requested_by_relation?: Prisma.UsersUpdateOneRequiredWithoutTime_adjustment_requests_requested_by_relNestedInput;
    reviewed_by_relation?: Prisma.UsersUpdateOneWithoutTime_adjustment_requests_reviewed_by_relNestedInput;
};
export type TimeAdjustmentRequestsUncheckedUpdateWithoutAttempt_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    session_room_id?: Prisma.StringFieldUpdateOperationsInput | string;
    requested_by?: Prisma.StringFieldUpdateOperationsInput | string;
    requested_minutes?: Prisma.IntFieldUpdateOperationsInput | number;
    reason?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumTimeAdjustmentStatusFieldUpdateOperationsInput | $Enums.TimeAdjustmentStatus;
    reviewed_by?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    reviewed_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    applied_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type TimeAdjustmentRequestsUncheckedUpdateManyWithoutAttempt_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    session_room_id?: Prisma.StringFieldUpdateOperationsInput | string;
    requested_by?: Prisma.StringFieldUpdateOperationsInput | string;
    requested_minutes?: Prisma.IntFieldUpdateOperationsInput | number;
    reason?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumTimeAdjustmentStatusFieldUpdateOperationsInput | $Enums.TimeAdjustmentStatus;
    reviewed_by?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    reviewed_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    applied_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type TimeAdjustmentRequestsSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    session_room_id?: boolean;
    attempt_id?: boolean;
    requested_by?: boolean;
    requested_minutes?: boolean;
    reason?: boolean;
    status?: boolean;
    reviewed_by?: boolean;
    reviewed_at?: boolean;
    applied_at?: boolean;
    session_room_id_relation?: boolean | Prisma.SessionRoomsDefaultArgs<ExtArgs>;
    attempt_id_relation?: boolean | Prisma.TimeAdjustmentRequests$attempt_id_relationArgs<ExtArgs>;
    requested_by_relation?: boolean | Prisma.UsersDefaultArgs<ExtArgs>;
    reviewed_by_relation?: boolean | Prisma.TimeAdjustmentRequests$reviewed_by_relationArgs<ExtArgs>;
}, ExtArgs["result"]["timeAdjustmentRequests"]>;
export type TimeAdjustmentRequestsSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    session_room_id?: boolean;
    attempt_id?: boolean;
    requested_by?: boolean;
    requested_minutes?: boolean;
    reason?: boolean;
    status?: boolean;
    reviewed_by?: boolean;
    reviewed_at?: boolean;
    applied_at?: boolean;
    session_room_id_relation?: boolean | Prisma.SessionRoomsDefaultArgs<ExtArgs>;
    attempt_id_relation?: boolean | Prisma.TimeAdjustmentRequests$attempt_id_relationArgs<ExtArgs>;
    requested_by_relation?: boolean | Prisma.UsersDefaultArgs<ExtArgs>;
    reviewed_by_relation?: boolean | Prisma.TimeAdjustmentRequests$reviewed_by_relationArgs<ExtArgs>;
}, ExtArgs["result"]["timeAdjustmentRequests"]>;
export type TimeAdjustmentRequestsSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    session_room_id?: boolean;
    attempt_id?: boolean;
    requested_by?: boolean;
    requested_minutes?: boolean;
    reason?: boolean;
    status?: boolean;
    reviewed_by?: boolean;
    reviewed_at?: boolean;
    applied_at?: boolean;
    session_room_id_relation?: boolean | Prisma.SessionRoomsDefaultArgs<ExtArgs>;
    attempt_id_relation?: boolean | Prisma.TimeAdjustmentRequests$attempt_id_relationArgs<ExtArgs>;
    requested_by_relation?: boolean | Prisma.UsersDefaultArgs<ExtArgs>;
    reviewed_by_relation?: boolean | Prisma.TimeAdjustmentRequests$reviewed_by_relationArgs<ExtArgs>;
}, ExtArgs["result"]["timeAdjustmentRequests"]>;
export type TimeAdjustmentRequestsSelectScalar = {
    id?: boolean;
    session_room_id?: boolean;
    attempt_id?: boolean;
    requested_by?: boolean;
    requested_minutes?: boolean;
    reason?: boolean;
    status?: boolean;
    reviewed_by?: boolean;
    reviewed_at?: boolean;
    applied_at?: boolean;
};
export type TimeAdjustmentRequestsOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "session_room_id" | "attempt_id" | "requested_by" | "requested_minutes" | "reason" | "status" | "reviewed_by" | "reviewed_at" | "applied_at", ExtArgs["result"]["timeAdjustmentRequests"]>;
export type TimeAdjustmentRequestsInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    session_room_id_relation?: boolean | Prisma.SessionRoomsDefaultArgs<ExtArgs>;
    attempt_id_relation?: boolean | Prisma.TimeAdjustmentRequests$attempt_id_relationArgs<ExtArgs>;
    requested_by_relation?: boolean | Prisma.UsersDefaultArgs<ExtArgs>;
    reviewed_by_relation?: boolean | Prisma.TimeAdjustmentRequests$reviewed_by_relationArgs<ExtArgs>;
};
export type TimeAdjustmentRequestsIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    session_room_id_relation?: boolean | Prisma.SessionRoomsDefaultArgs<ExtArgs>;
    attempt_id_relation?: boolean | Prisma.TimeAdjustmentRequests$attempt_id_relationArgs<ExtArgs>;
    requested_by_relation?: boolean | Prisma.UsersDefaultArgs<ExtArgs>;
    reviewed_by_relation?: boolean | Prisma.TimeAdjustmentRequests$reviewed_by_relationArgs<ExtArgs>;
};
export type TimeAdjustmentRequestsIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    session_room_id_relation?: boolean | Prisma.SessionRoomsDefaultArgs<ExtArgs>;
    attempt_id_relation?: boolean | Prisma.TimeAdjustmentRequests$attempt_id_relationArgs<ExtArgs>;
    requested_by_relation?: boolean | Prisma.UsersDefaultArgs<ExtArgs>;
    reviewed_by_relation?: boolean | Prisma.TimeAdjustmentRequests$reviewed_by_relationArgs<ExtArgs>;
};
export type $TimeAdjustmentRequestsPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "TimeAdjustmentRequests";
    objects: {
        session_room_id_relation: Prisma.$SessionRoomsPayload<ExtArgs>;
        attempt_id_relation: Prisma.$ExamAttemptsPayload<ExtArgs> | null;
        requested_by_relation: Prisma.$UsersPayload<ExtArgs>;
        reviewed_by_relation: Prisma.$UsersPayload<ExtArgs> | null;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        session_room_id: string;
        attempt_id: string | null;
        requested_by: string;
        requested_minutes: number;
        reason: string;
        status: $Enums.TimeAdjustmentStatus;
        reviewed_by: string | null;
        reviewed_at: Date | null;
        applied_at: Date | null;
    }, ExtArgs["result"]["timeAdjustmentRequests"]>;
    composites: {};
};
export type TimeAdjustmentRequestsGetPayload<S extends boolean | null | undefined | TimeAdjustmentRequestsDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$TimeAdjustmentRequestsPayload, S>;
export type TimeAdjustmentRequestsCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<TimeAdjustmentRequestsFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: TimeAdjustmentRequestsCountAggregateInputType | true;
};
export interface TimeAdjustmentRequestsDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['TimeAdjustmentRequests'];
        meta: {
            name: 'TimeAdjustmentRequests';
        };
    };
    findUnique<T extends TimeAdjustmentRequestsFindUniqueArgs>(args: Prisma.SelectSubset<T, TimeAdjustmentRequestsFindUniqueArgs<ExtArgs>>): Prisma.Prisma__TimeAdjustmentRequestsClient<runtime.Types.Result.GetResult<Prisma.$TimeAdjustmentRequestsPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends TimeAdjustmentRequestsFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, TimeAdjustmentRequestsFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__TimeAdjustmentRequestsClient<runtime.Types.Result.GetResult<Prisma.$TimeAdjustmentRequestsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends TimeAdjustmentRequestsFindFirstArgs>(args?: Prisma.SelectSubset<T, TimeAdjustmentRequestsFindFirstArgs<ExtArgs>>): Prisma.Prisma__TimeAdjustmentRequestsClient<runtime.Types.Result.GetResult<Prisma.$TimeAdjustmentRequestsPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends TimeAdjustmentRequestsFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, TimeAdjustmentRequestsFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__TimeAdjustmentRequestsClient<runtime.Types.Result.GetResult<Prisma.$TimeAdjustmentRequestsPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends TimeAdjustmentRequestsFindManyArgs>(args?: Prisma.SelectSubset<T, TimeAdjustmentRequestsFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$TimeAdjustmentRequestsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends TimeAdjustmentRequestsCreateArgs>(args: Prisma.SelectSubset<T, TimeAdjustmentRequestsCreateArgs<ExtArgs>>): Prisma.Prisma__TimeAdjustmentRequestsClient<runtime.Types.Result.GetResult<Prisma.$TimeAdjustmentRequestsPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends TimeAdjustmentRequestsCreateManyArgs>(args?: Prisma.SelectSubset<T, TimeAdjustmentRequestsCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends TimeAdjustmentRequestsCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, TimeAdjustmentRequestsCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$TimeAdjustmentRequestsPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends TimeAdjustmentRequestsDeleteArgs>(args: Prisma.SelectSubset<T, TimeAdjustmentRequestsDeleteArgs<ExtArgs>>): Prisma.Prisma__TimeAdjustmentRequestsClient<runtime.Types.Result.GetResult<Prisma.$TimeAdjustmentRequestsPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends TimeAdjustmentRequestsUpdateArgs>(args: Prisma.SelectSubset<T, TimeAdjustmentRequestsUpdateArgs<ExtArgs>>): Prisma.Prisma__TimeAdjustmentRequestsClient<runtime.Types.Result.GetResult<Prisma.$TimeAdjustmentRequestsPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends TimeAdjustmentRequestsDeleteManyArgs>(args?: Prisma.SelectSubset<T, TimeAdjustmentRequestsDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends TimeAdjustmentRequestsUpdateManyArgs>(args: Prisma.SelectSubset<T, TimeAdjustmentRequestsUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends TimeAdjustmentRequestsUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, TimeAdjustmentRequestsUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$TimeAdjustmentRequestsPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends TimeAdjustmentRequestsUpsertArgs>(args: Prisma.SelectSubset<T, TimeAdjustmentRequestsUpsertArgs<ExtArgs>>): Prisma.Prisma__TimeAdjustmentRequestsClient<runtime.Types.Result.GetResult<Prisma.$TimeAdjustmentRequestsPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends TimeAdjustmentRequestsCountArgs>(args?: Prisma.Subset<T, TimeAdjustmentRequestsCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], TimeAdjustmentRequestsCountAggregateOutputType> : number>;
    aggregate<T extends TimeAdjustmentRequestsAggregateArgs>(args: Prisma.Subset<T, TimeAdjustmentRequestsAggregateArgs>): Prisma.PrismaPromise<GetTimeAdjustmentRequestsAggregateType<T>>;
    groupBy<T extends TimeAdjustmentRequestsGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: TimeAdjustmentRequestsGroupByArgs['orderBy'];
    } : {
        orderBy?: TimeAdjustmentRequestsGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, TimeAdjustmentRequestsGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetTimeAdjustmentRequestsGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: TimeAdjustmentRequestsFieldRefs;
}
export interface Prisma__TimeAdjustmentRequestsClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    session_room_id_relation<T extends Prisma.SessionRoomsDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.SessionRoomsDefaultArgs<ExtArgs>>): Prisma.Prisma__SessionRoomsClient<runtime.Types.Result.GetResult<Prisma.$SessionRoomsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    attempt_id_relation<T extends Prisma.TimeAdjustmentRequests$attempt_id_relationArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.TimeAdjustmentRequests$attempt_id_relationArgs<ExtArgs>>): Prisma.Prisma__ExamAttemptsClient<runtime.Types.Result.GetResult<Prisma.$ExamAttemptsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    requested_by_relation<T extends Prisma.UsersDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.UsersDefaultArgs<ExtArgs>>): Prisma.Prisma__UsersClient<runtime.Types.Result.GetResult<Prisma.$UsersPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    reviewed_by_relation<T extends Prisma.TimeAdjustmentRequests$reviewed_by_relationArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.TimeAdjustmentRequests$reviewed_by_relationArgs<ExtArgs>>): Prisma.Prisma__UsersClient<runtime.Types.Result.GetResult<Prisma.$UsersPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface TimeAdjustmentRequestsFieldRefs {
    readonly id: Prisma.FieldRef<"TimeAdjustmentRequests", 'String'>;
    readonly session_room_id: Prisma.FieldRef<"TimeAdjustmentRequests", 'String'>;
    readonly attempt_id: Prisma.FieldRef<"TimeAdjustmentRequests", 'String'>;
    readonly requested_by: Prisma.FieldRef<"TimeAdjustmentRequests", 'String'>;
    readonly requested_minutes: Prisma.FieldRef<"TimeAdjustmentRequests", 'Int'>;
    readonly reason: Prisma.FieldRef<"TimeAdjustmentRequests", 'String'>;
    readonly status: Prisma.FieldRef<"TimeAdjustmentRequests", 'TimeAdjustmentStatus'>;
    readonly reviewed_by: Prisma.FieldRef<"TimeAdjustmentRequests", 'String'>;
    readonly reviewed_at: Prisma.FieldRef<"TimeAdjustmentRequests", 'DateTime'>;
    readonly applied_at: Prisma.FieldRef<"TimeAdjustmentRequests", 'DateTime'>;
}
export type TimeAdjustmentRequestsFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.TimeAdjustmentRequestsSelect<ExtArgs> | null;
    omit?: Prisma.TimeAdjustmentRequestsOmit<ExtArgs> | null;
    include?: Prisma.TimeAdjustmentRequestsInclude<ExtArgs> | null;
    where: Prisma.TimeAdjustmentRequestsWhereUniqueInput;
};
export type TimeAdjustmentRequestsFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.TimeAdjustmentRequestsSelect<ExtArgs> | null;
    omit?: Prisma.TimeAdjustmentRequestsOmit<ExtArgs> | null;
    include?: Prisma.TimeAdjustmentRequestsInclude<ExtArgs> | null;
    where: Prisma.TimeAdjustmentRequestsWhereUniqueInput;
};
export type TimeAdjustmentRequestsFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type TimeAdjustmentRequestsFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type TimeAdjustmentRequestsFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type TimeAdjustmentRequestsCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.TimeAdjustmentRequestsSelect<ExtArgs> | null;
    omit?: Prisma.TimeAdjustmentRequestsOmit<ExtArgs> | null;
    include?: Prisma.TimeAdjustmentRequestsInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.TimeAdjustmentRequestsCreateInput, Prisma.TimeAdjustmentRequestsUncheckedCreateInput>;
};
export type TimeAdjustmentRequestsCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.TimeAdjustmentRequestsCreateManyInput | Prisma.TimeAdjustmentRequestsCreateManyInput[];
    skipDuplicates?: boolean;
};
export type TimeAdjustmentRequestsCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.TimeAdjustmentRequestsSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.TimeAdjustmentRequestsOmit<ExtArgs> | null;
    data: Prisma.TimeAdjustmentRequestsCreateManyInput | Prisma.TimeAdjustmentRequestsCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.TimeAdjustmentRequestsIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type TimeAdjustmentRequestsUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.TimeAdjustmentRequestsSelect<ExtArgs> | null;
    omit?: Prisma.TimeAdjustmentRequestsOmit<ExtArgs> | null;
    include?: Prisma.TimeAdjustmentRequestsInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.TimeAdjustmentRequestsUpdateInput, Prisma.TimeAdjustmentRequestsUncheckedUpdateInput>;
    where: Prisma.TimeAdjustmentRequestsWhereUniqueInput;
};
export type TimeAdjustmentRequestsUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.TimeAdjustmentRequestsUpdateManyMutationInput, Prisma.TimeAdjustmentRequestsUncheckedUpdateManyInput>;
    where?: Prisma.TimeAdjustmentRequestsWhereInput;
    limit?: number;
};
export type TimeAdjustmentRequestsUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.TimeAdjustmentRequestsSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.TimeAdjustmentRequestsOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.TimeAdjustmentRequestsUpdateManyMutationInput, Prisma.TimeAdjustmentRequestsUncheckedUpdateManyInput>;
    where?: Prisma.TimeAdjustmentRequestsWhereInput;
    limit?: number;
    include?: Prisma.TimeAdjustmentRequestsIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type TimeAdjustmentRequestsUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.TimeAdjustmentRequestsSelect<ExtArgs> | null;
    omit?: Prisma.TimeAdjustmentRequestsOmit<ExtArgs> | null;
    include?: Prisma.TimeAdjustmentRequestsInclude<ExtArgs> | null;
    where: Prisma.TimeAdjustmentRequestsWhereUniqueInput;
    create: Prisma.XOR<Prisma.TimeAdjustmentRequestsCreateInput, Prisma.TimeAdjustmentRequestsUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.TimeAdjustmentRequestsUpdateInput, Prisma.TimeAdjustmentRequestsUncheckedUpdateInput>;
};
export type TimeAdjustmentRequestsDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.TimeAdjustmentRequestsSelect<ExtArgs> | null;
    omit?: Prisma.TimeAdjustmentRequestsOmit<ExtArgs> | null;
    include?: Prisma.TimeAdjustmentRequestsInclude<ExtArgs> | null;
    where: Prisma.TimeAdjustmentRequestsWhereUniqueInput;
};
export type TimeAdjustmentRequestsDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.TimeAdjustmentRequestsWhereInput;
    limit?: number;
};
export type TimeAdjustmentRequests$attempt_id_relationArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ExamAttemptsSelect<ExtArgs> | null;
    omit?: Prisma.ExamAttemptsOmit<ExtArgs> | null;
    include?: Prisma.ExamAttemptsInclude<ExtArgs> | null;
    where?: Prisma.ExamAttemptsWhereInput;
};
export type TimeAdjustmentRequests$reviewed_by_relationArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UsersSelect<ExtArgs> | null;
    omit?: Prisma.UsersOmit<ExtArgs> | null;
    include?: Prisma.UsersInclude<ExtArgs> | null;
    where?: Prisma.UsersWhereInput;
};
export type TimeAdjustmentRequestsDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.TimeAdjustmentRequestsSelect<ExtArgs> | null;
    omit?: Prisma.TimeAdjustmentRequestsOmit<ExtArgs> | null;
    include?: Prisma.TimeAdjustmentRequestsInclude<ExtArgs> | null;
};
