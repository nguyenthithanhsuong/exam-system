import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type AuthSessionsModel = runtime.Types.Result.DefaultSelection<Prisma.$AuthSessionsPayload>;
export type AggregateAuthSessions = {
    _count: AuthSessionsCountAggregateOutputType | null;
    _min: AuthSessionsMinAggregateOutputType | null;
    _max: AuthSessionsMaxAggregateOutputType | null;
};
export type AuthSessionsMinAggregateOutputType = {
    id: string | null;
    user_id: string | null;
    token_hash: string | null;
    device_identifier: string | null;
    ip_address: string | null;
    is_active: boolean | null;
    expires_at: Date | null;
    revoked_at: Date | null;
    last_seen_at: Date | null;
};
export type AuthSessionsMaxAggregateOutputType = {
    id: string | null;
    user_id: string | null;
    token_hash: string | null;
    device_identifier: string | null;
    ip_address: string | null;
    is_active: boolean | null;
    expires_at: Date | null;
    revoked_at: Date | null;
    last_seen_at: Date | null;
};
export type AuthSessionsCountAggregateOutputType = {
    id: number;
    user_id: number;
    token_hash: number;
    device_identifier: number;
    ip_address: number;
    device_info: number;
    is_active: number;
    expires_at: number;
    revoked_at: number;
    last_seen_at: number;
    _all: number;
};
export type AuthSessionsMinAggregateInputType = {
    id?: true;
    user_id?: true;
    token_hash?: true;
    device_identifier?: true;
    ip_address?: true;
    is_active?: true;
    expires_at?: true;
    revoked_at?: true;
    last_seen_at?: true;
};
export type AuthSessionsMaxAggregateInputType = {
    id?: true;
    user_id?: true;
    token_hash?: true;
    device_identifier?: true;
    ip_address?: true;
    is_active?: true;
    expires_at?: true;
    revoked_at?: true;
    last_seen_at?: true;
};
export type AuthSessionsCountAggregateInputType = {
    id?: true;
    user_id?: true;
    token_hash?: true;
    device_identifier?: true;
    ip_address?: true;
    device_info?: true;
    is_active?: true;
    expires_at?: true;
    revoked_at?: true;
    last_seen_at?: true;
    _all?: true;
};
export type AuthSessionsAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AuthSessionsWhereInput;
    orderBy?: Prisma.AuthSessionsOrderByWithRelationInput | Prisma.AuthSessionsOrderByWithRelationInput[];
    cursor?: Prisma.AuthSessionsWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | AuthSessionsCountAggregateInputType;
    _min?: AuthSessionsMinAggregateInputType;
    _max?: AuthSessionsMaxAggregateInputType;
};
export type GetAuthSessionsAggregateType<T extends AuthSessionsAggregateArgs> = {
    [P in keyof T & keyof AggregateAuthSessions]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateAuthSessions[P]> : Prisma.GetScalarType<T[P], AggregateAuthSessions[P]>;
};
export type AuthSessionsGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AuthSessionsWhereInput;
    orderBy?: Prisma.AuthSessionsOrderByWithAggregationInput | Prisma.AuthSessionsOrderByWithAggregationInput[];
    by: Prisma.AuthSessionsScalarFieldEnum[] | Prisma.AuthSessionsScalarFieldEnum;
    having?: Prisma.AuthSessionsScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: AuthSessionsCountAggregateInputType | true;
    _min?: AuthSessionsMinAggregateInputType;
    _max?: AuthSessionsMaxAggregateInputType;
};
export type AuthSessionsGroupByOutputType = {
    id: string;
    user_id: string;
    token_hash: string;
    device_identifier: string | null;
    ip_address: string;
    device_info: runtime.JsonValue | null;
    is_active: boolean;
    expires_at: Date;
    revoked_at: Date | null;
    last_seen_at: Date;
    _count: AuthSessionsCountAggregateOutputType | null;
    _min: AuthSessionsMinAggregateOutputType | null;
    _max: AuthSessionsMaxAggregateOutputType | null;
};
export type GetAuthSessionsGroupByPayload<T extends AuthSessionsGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<AuthSessionsGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof AuthSessionsGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], AuthSessionsGroupByOutputType[P]> : Prisma.GetScalarType<T[P], AuthSessionsGroupByOutputType[P]>;
}>>;
export type AuthSessionsWhereInput = {
    AND?: Prisma.AuthSessionsWhereInput | Prisma.AuthSessionsWhereInput[];
    OR?: Prisma.AuthSessionsWhereInput[];
    NOT?: Prisma.AuthSessionsWhereInput | Prisma.AuthSessionsWhereInput[];
    id?: Prisma.UuidFilter<"AuthSessions"> | string;
    user_id?: Prisma.UuidFilter<"AuthSessions"> | string;
    token_hash?: Prisma.StringFilter<"AuthSessions"> | string;
    device_identifier?: Prisma.StringNullableFilter<"AuthSessions"> | string | null;
    ip_address?: Prisma.StringFilter<"AuthSessions"> | string;
    device_info?: Prisma.JsonNullableFilter<"AuthSessions">;
    is_active?: Prisma.BoolFilter<"AuthSessions"> | boolean;
    expires_at?: Prisma.DateTimeFilter<"AuthSessions"> | Date | string;
    revoked_at?: Prisma.DateTimeNullableFilter<"AuthSessions"> | Date | string | null;
    last_seen_at?: Prisma.DateTimeFilter<"AuthSessions"> | Date | string;
    user_id_relation?: Prisma.XOR<Prisma.UsersScalarRelationFilter, Prisma.UsersWhereInput>;
    exam_attempts_active_session_id_rel?: Prisma.ExamAttemptsListRelationFilter;
};
export type AuthSessionsOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    user_id?: Prisma.SortOrder;
    token_hash?: Prisma.SortOrder;
    device_identifier?: Prisma.SortOrderInput | Prisma.SortOrder;
    ip_address?: Prisma.SortOrder;
    device_info?: Prisma.SortOrderInput | Prisma.SortOrder;
    is_active?: Prisma.SortOrder;
    expires_at?: Prisma.SortOrder;
    revoked_at?: Prisma.SortOrderInput | Prisma.SortOrder;
    last_seen_at?: Prisma.SortOrder;
    user_id_relation?: Prisma.UsersOrderByWithRelationInput;
    exam_attempts_active_session_id_rel?: Prisma.ExamAttemptsOrderByRelationAggregateInput;
};
export type AuthSessionsWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.AuthSessionsWhereInput | Prisma.AuthSessionsWhereInput[];
    OR?: Prisma.AuthSessionsWhereInput[];
    NOT?: Prisma.AuthSessionsWhereInput | Prisma.AuthSessionsWhereInput[];
    user_id?: Prisma.UuidFilter<"AuthSessions"> | string;
    token_hash?: Prisma.StringFilter<"AuthSessions"> | string;
    device_identifier?: Prisma.StringNullableFilter<"AuthSessions"> | string | null;
    ip_address?: Prisma.StringFilter<"AuthSessions"> | string;
    device_info?: Prisma.JsonNullableFilter<"AuthSessions">;
    is_active?: Prisma.BoolFilter<"AuthSessions"> | boolean;
    expires_at?: Prisma.DateTimeFilter<"AuthSessions"> | Date | string;
    revoked_at?: Prisma.DateTimeNullableFilter<"AuthSessions"> | Date | string | null;
    last_seen_at?: Prisma.DateTimeFilter<"AuthSessions"> | Date | string;
    user_id_relation?: Prisma.XOR<Prisma.UsersScalarRelationFilter, Prisma.UsersWhereInput>;
    exam_attempts_active_session_id_rel?: Prisma.ExamAttemptsListRelationFilter;
}, "id">;
export type AuthSessionsOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    user_id?: Prisma.SortOrder;
    token_hash?: Prisma.SortOrder;
    device_identifier?: Prisma.SortOrderInput | Prisma.SortOrder;
    ip_address?: Prisma.SortOrder;
    device_info?: Prisma.SortOrderInput | Prisma.SortOrder;
    is_active?: Prisma.SortOrder;
    expires_at?: Prisma.SortOrder;
    revoked_at?: Prisma.SortOrderInput | Prisma.SortOrder;
    last_seen_at?: Prisma.SortOrder;
    _count?: Prisma.AuthSessionsCountOrderByAggregateInput;
    _max?: Prisma.AuthSessionsMaxOrderByAggregateInput;
    _min?: Prisma.AuthSessionsMinOrderByAggregateInput;
};
export type AuthSessionsScalarWhereWithAggregatesInput = {
    AND?: Prisma.AuthSessionsScalarWhereWithAggregatesInput | Prisma.AuthSessionsScalarWhereWithAggregatesInput[];
    OR?: Prisma.AuthSessionsScalarWhereWithAggregatesInput[];
    NOT?: Prisma.AuthSessionsScalarWhereWithAggregatesInput | Prisma.AuthSessionsScalarWhereWithAggregatesInput[];
    id?: Prisma.UuidWithAggregatesFilter<"AuthSessions"> | string;
    user_id?: Prisma.UuidWithAggregatesFilter<"AuthSessions"> | string;
    token_hash?: Prisma.StringWithAggregatesFilter<"AuthSessions"> | string;
    device_identifier?: Prisma.StringNullableWithAggregatesFilter<"AuthSessions"> | string | null;
    ip_address?: Prisma.StringWithAggregatesFilter<"AuthSessions"> | string;
    device_info?: Prisma.JsonNullableWithAggregatesFilter<"AuthSessions">;
    is_active?: Prisma.BoolWithAggregatesFilter<"AuthSessions"> | boolean;
    expires_at?: Prisma.DateTimeWithAggregatesFilter<"AuthSessions"> | Date | string;
    revoked_at?: Prisma.DateTimeNullableWithAggregatesFilter<"AuthSessions"> | Date | string | null;
    last_seen_at?: Prisma.DateTimeWithAggregatesFilter<"AuthSessions"> | Date | string;
};
export type AuthSessionsCreateInput = {
    id?: string;
    token_hash: string;
    device_identifier?: string | null;
    ip_address: string;
    device_info?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    is_active?: boolean;
    expires_at: Date | string;
    revoked_at?: Date | string | null;
    last_seen_at?: Date | string;
    user_id_relation: Prisma.UsersCreateNestedOneWithoutAuth_sessions_user_id_relInput;
    exam_attempts_active_session_id_rel?: Prisma.ExamAttemptsCreateNestedManyWithoutActive_session_id_relationInput;
};
export type AuthSessionsUncheckedCreateInput = {
    id?: string;
    user_id: string;
    token_hash: string;
    device_identifier?: string | null;
    ip_address: string;
    device_info?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    is_active?: boolean;
    expires_at: Date | string;
    revoked_at?: Date | string | null;
    last_seen_at?: Date | string;
    exam_attempts_active_session_id_rel?: Prisma.ExamAttemptsUncheckedCreateNestedManyWithoutActive_session_id_relationInput;
};
export type AuthSessionsUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    token_hash?: Prisma.StringFieldUpdateOperationsInput | string;
    device_identifier?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ip_address?: Prisma.StringFieldUpdateOperationsInput | string;
    device_info?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    is_active?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    expires_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    revoked_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    last_seen_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    user_id_relation?: Prisma.UsersUpdateOneRequiredWithoutAuth_sessions_user_id_relNestedInput;
    exam_attempts_active_session_id_rel?: Prisma.ExamAttemptsUpdateManyWithoutActive_session_id_relationNestedInput;
};
export type AuthSessionsUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    user_id?: Prisma.StringFieldUpdateOperationsInput | string;
    token_hash?: Prisma.StringFieldUpdateOperationsInput | string;
    device_identifier?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ip_address?: Prisma.StringFieldUpdateOperationsInput | string;
    device_info?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    is_active?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    expires_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    revoked_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    last_seen_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    exam_attempts_active_session_id_rel?: Prisma.ExamAttemptsUncheckedUpdateManyWithoutActive_session_id_relationNestedInput;
};
export type AuthSessionsCreateManyInput = {
    id?: string;
    user_id: string;
    token_hash: string;
    device_identifier?: string | null;
    ip_address: string;
    device_info?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    is_active?: boolean;
    expires_at: Date | string;
    revoked_at?: Date | string | null;
    last_seen_at?: Date | string;
};
export type AuthSessionsUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    token_hash?: Prisma.StringFieldUpdateOperationsInput | string;
    device_identifier?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ip_address?: Prisma.StringFieldUpdateOperationsInput | string;
    device_info?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    is_active?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    expires_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    revoked_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    last_seen_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AuthSessionsUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    user_id?: Prisma.StringFieldUpdateOperationsInput | string;
    token_hash?: Prisma.StringFieldUpdateOperationsInput | string;
    device_identifier?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ip_address?: Prisma.StringFieldUpdateOperationsInput | string;
    device_info?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    is_active?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    expires_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    revoked_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    last_seen_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AuthSessionsListRelationFilter = {
    every?: Prisma.AuthSessionsWhereInput;
    some?: Prisma.AuthSessionsWhereInput;
    none?: Prisma.AuthSessionsWhereInput;
};
export type AuthSessionsOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type AuthSessionsCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    user_id?: Prisma.SortOrder;
    token_hash?: Prisma.SortOrder;
    device_identifier?: Prisma.SortOrder;
    ip_address?: Prisma.SortOrder;
    device_info?: Prisma.SortOrder;
    is_active?: Prisma.SortOrder;
    expires_at?: Prisma.SortOrder;
    revoked_at?: Prisma.SortOrder;
    last_seen_at?: Prisma.SortOrder;
};
export type AuthSessionsMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    user_id?: Prisma.SortOrder;
    token_hash?: Prisma.SortOrder;
    device_identifier?: Prisma.SortOrder;
    ip_address?: Prisma.SortOrder;
    is_active?: Prisma.SortOrder;
    expires_at?: Prisma.SortOrder;
    revoked_at?: Prisma.SortOrder;
    last_seen_at?: Prisma.SortOrder;
};
export type AuthSessionsMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    user_id?: Prisma.SortOrder;
    token_hash?: Prisma.SortOrder;
    device_identifier?: Prisma.SortOrder;
    ip_address?: Prisma.SortOrder;
    is_active?: Prisma.SortOrder;
    expires_at?: Prisma.SortOrder;
    revoked_at?: Prisma.SortOrder;
    last_seen_at?: Prisma.SortOrder;
};
export type AuthSessionsNullableScalarRelationFilter = {
    is?: Prisma.AuthSessionsWhereInput | null;
    isNot?: Prisma.AuthSessionsWhereInput | null;
};
export type AuthSessionsCreateNestedManyWithoutUser_id_relationInput = {
    create?: Prisma.XOR<Prisma.AuthSessionsCreateWithoutUser_id_relationInput, Prisma.AuthSessionsUncheckedCreateWithoutUser_id_relationInput> | Prisma.AuthSessionsCreateWithoutUser_id_relationInput[] | Prisma.AuthSessionsUncheckedCreateWithoutUser_id_relationInput[];
    connectOrCreate?: Prisma.AuthSessionsCreateOrConnectWithoutUser_id_relationInput | Prisma.AuthSessionsCreateOrConnectWithoutUser_id_relationInput[];
    createMany?: Prisma.AuthSessionsCreateManyUser_id_relationInputEnvelope;
    connect?: Prisma.AuthSessionsWhereUniqueInput | Prisma.AuthSessionsWhereUniqueInput[];
};
export type AuthSessionsUncheckedCreateNestedManyWithoutUser_id_relationInput = {
    create?: Prisma.XOR<Prisma.AuthSessionsCreateWithoutUser_id_relationInput, Prisma.AuthSessionsUncheckedCreateWithoutUser_id_relationInput> | Prisma.AuthSessionsCreateWithoutUser_id_relationInput[] | Prisma.AuthSessionsUncheckedCreateWithoutUser_id_relationInput[];
    connectOrCreate?: Prisma.AuthSessionsCreateOrConnectWithoutUser_id_relationInput | Prisma.AuthSessionsCreateOrConnectWithoutUser_id_relationInput[];
    createMany?: Prisma.AuthSessionsCreateManyUser_id_relationInputEnvelope;
    connect?: Prisma.AuthSessionsWhereUniqueInput | Prisma.AuthSessionsWhereUniqueInput[];
};
export type AuthSessionsUpdateManyWithoutUser_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.AuthSessionsCreateWithoutUser_id_relationInput, Prisma.AuthSessionsUncheckedCreateWithoutUser_id_relationInput> | Prisma.AuthSessionsCreateWithoutUser_id_relationInput[] | Prisma.AuthSessionsUncheckedCreateWithoutUser_id_relationInput[];
    connectOrCreate?: Prisma.AuthSessionsCreateOrConnectWithoutUser_id_relationInput | Prisma.AuthSessionsCreateOrConnectWithoutUser_id_relationInput[];
    upsert?: Prisma.AuthSessionsUpsertWithWhereUniqueWithoutUser_id_relationInput | Prisma.AuthSessionsUpsertWithWhereUniqueWithoutUser_id_relationInput[];
    createMany?: Prisma.AuthSessionsCreateManyUser_id_relationInputEnvelope;
    set?: Prisma.AuthSessionsWhereUniqueInput | Prisma.AuthSessionsWhereUniqueInput[];
    disconnect?: Prisma.AuthSessionsWhereUniqueInput | Prisma.AuthSessionsWhereUniqueInput[];
    delete?: Prisma.AuthSessionsWhereUniqueInput | Prisma.AuthSessionsWhereUniqueInput[];
    connect?: Prisma.AuthSessionsWhereUniqueInput | Prisma.AuthSessionsWhereUniqueInput[];
    update?: Prisma.AuthSessionsUpdateWithWhereUniqueWithoutUser_id_relationInput | Prisma.AuthSessionsUpdateWithWhereUniqueWithoutUser_id_relationInput[];
    updateMany?: Prisma.AuthSessionsUpdateManyWithWhereWithoutUser_id_relationInput | Prisma.AuthSessionsUpdateManyWithWhereWithoutUser_id_relationInput[];
    deleteMany?: Prisma.AuthSessionsScalarWhereInput | Prisma.AuthSessionsScalarWhereInput[];
};
export type AuthSessionsUncheckedUpdateManyWithoutUser_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.AuthSessionsCreateWithoutUser_id_relationInput, Prisma.AuthSessionsUncheckedCreateWithoutUser_id_relationInput> | Prisma.AuthSessionsCreateWithoutUser_id_relationInput[] | Prisma.AuthSessionsUncheckedCreateWithoutUser_id_relationInput[];
    connectOrCreate?: Prisma.AuthSessionsCreateOrConnectWithoutUser_id_relationInput | Prisma.AuthSessionsCreateOrConnectWithoutUser_id_relationInput[];
    upsert?: Prisma.AuthSessionsUpsertWithWhereUniqueWithoutUser_id_relationInput | Prisma.AuthSessionsUpsertWithWhereUniqueWithoutUser_id_relationInput[];
    createMany?: Prisma.AuthSessionsCreateManyUser_id_relationInputEnvelope;
    set?: Prisma.AuthSessionsWhereUniqueInput | Prisma.AuthSessionsWhereUniqueInput[];
    disconnect?: Prisma.AuthSessionsWhereUniqueInput | Prisma.AuthSessionsWhereUniqueInput[];
    delete?: Prisma.AuthSessionsWhereUniqueInput | Prisma.AuthSessionsWhereUniqueInput[];
    connect?: Prisma.AuthSessionsWhereUniqueInput | Prisma.AuthSessionsWhereUniqueInput[];
    update?: Prisma.AuthSessionsUpdateWithWhereUniqueWithoutUser_id_relationInput | Prisma.AuthSessionsUpdateWithWhereUniqueWithoutUser_id_relationInput[];
    updateMany?: Prisma.AuthSessionsUpdateManyWithWhereWithoutUser_id_relationInput | Prisma.AuthSessionsUpdateManyWithWhereWithoutUser_id_relationInput[];
    deleteMany?: Prisma.AuthSessionsScalarWhereInput | Prisma.AuthSessionsScalarWhereInput[];
};
export type BoolFieldUpdateOperationsInput = {
    set?: boolean;
};
export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null;
};
export type AuthSessionsCreateNestedOneWithoutExam_attempts_active_session_id_relInput = {
    create?: Prisma.XOR<Prisma.AuthSessionsCreateWithoutExam_attempts_active_session_id_relInput, Prisma.AuthSessionsUncheckedCreateWithoutExam_attempts_active_session_id_relInput>;
    connectOrCreate?: Prisma.AuthSessionsCreateOrConnectWithoutExam_attempts_active_session_id_relInput;
    connect?: Prisma.AuthSessionsWhereUniqueInput;
};
export type AuthSessionsUpdateOneWithoutExam_attempts_active_session_id_relNestedInput = {
    create?: Prisma.XOR<Prisma.AuthSessionsCreateWithoutExam_attempts_active_session_id_relInput, Prisma.AuthSessionsUncheckedCreateWithoutExam_attempts_active_session_id_relInput>;
    connectOrCreate?: Prisma.AuthSessionsCreateOrConnectWithoutExam_attempts_active_session_id_relInput;
    upsert?: Prisma.AuthSessionsUpsertWithoutExam_attempts_active_session_id_relInput;
    disconnect?: Prisma.AuthSessionsWhereInput | boolean;
    delete?: Prisma.AuthSessionsWhereInput | boolean;
    connect?: Prisma.AuthSessionsWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.AuthSessionsUpdateToOneWithWhereWithoutExam_attempts_active_session_id_relInput, Prisma.AuthSessionsUpdateWithoutExam_attempts_active_session_id_relInput>, Prisma.AuthSessionsUncheckedUpdateWithoutExam_attempts_active_session_id_relInput>;
};
export type AuthSessionsCreateWithoutUser_id_relationInput = {
    id?: string;
    token_hash: string;
    device_identifier?: string | null;
    ip_address: string;
    device_info?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    is_active?: boolean;
    expires_at: Date | string;
    revoked_at?: Date | string | null;
    last_seen_at?: Date | string;
    exam_attempts_active_session_id_rel?: Prisma.ExamAttemptsCreateNestedManyWithoutActive_session_id_relationInput;
};
export type AuthSessionsUncheckedCreateWithoutUser_id_relationInput = {
    id?: string;
    token_hash: string;
    device_identifier?: string | null;
    ip_address: string;
    device_info?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    is_active?: boolean;
    expires_at: Date | string;
    revoked_at?: Date | string | null;
    last_seen_at?: Date | string;
    exam_attempts_active_session_id_rel?: Prisma.ExamAttemptsUncheckedCreateNestedManyWithoutActive_session_id_relationInput;
};
export type AuthSessionsCreateOrConnectWithoutUser_id_relationInput = {
    where: Prisma.AuthSessionsWhereUniqueInput;
    create: Prisma.XOR<Prisma.AuthSessionsCreateWithoutUser_id_relationInput, Prisma.AuthSessionsUncheckedCreateWithoutUser_id_relationInput>;
};
export type AuthSessionsCreateManyUser_id_relationInputEnvelope = {
    data: Prisma.AuthSessionsCreateManyUser_id_relationInput | Prisma.AuthSessionsCreateManyUser_id_relationInput[];
    skipDuplicates?: boolean;
};
export type AuthSessionsUpsertWithWhereUniqueWithoutUser_id_relationInput = {
    where: Prisma.AuthSessionsWhereUniqueInput;
    update: Prisma.XOR<Prisma.AuthSessionsUpdateWithoutUser_id_relationInput, Prisma.AuthSessionsUncheckedUpdateWithoutUser_id_relationInput>;
    create: Prisma.XOR<Prisma.AuthSessionsCreateWithoutUser_id_relationInput, Prisma.AuthSessionsUncheckedCreateWithoutUser_id_relationInput>;
};
export type AuthSessionsUpdateWithWhereUniqueWithoutUser_id_relationInput = {
    where: Prisma.AuthSessionsWhereUniqueInput;
    data: Prisma.XOR<Prisma.AuthSessionsUpdateWithoutUser_id_relationInput, Prisma.AuthSessionsUncheckedUpdateWithoutUser_id_relationInput>;
};
export type AuthSessionsUpdateManyWithWhereWithoutUser_id_relationInput = {
    where: Prisma.AuthSessionsScalarWhereInput;
    data: Prisma.XOR<Prisma.AuthSessionsUpdateManyMutationInput, Prisma.AuthSessionsUncheckedUpdateManyWithoutUser_id_relationInput>;
};
export type AuthSessionsScalarWhereInput = {
    AND?: Prisma.AuthSessionsScalarWhereInput | Prisma.AuthSessionsScalarWhereInput[];
    OR?: Prisma.AuthSessionsScalarWhereInput[];
    NOT?: Prisma.AuthSessionsScalarWhereInput | Prisma.AuthSessionsScalarWhereInput[];
    id?: Prisma.UuidFilter<"AuthSessions"> | string;
    user_id?: Prisma.UuidFilter<"AuthSessions"> | string;
    token_hash?: Prisma.StringFilter<"AuthSessions"> | string;
    device_identifier?: Prisma.StringNullableFilter<"AuthSessions"> | string | null;
    ip_address?: Prisma.StringFilter<"AuthSessions"> | string;
    device_info?: Prisma.JsonNullableFilter<"AuthSessions">;
    is_active?: Prisma.BoolFilter<"AuthSessions"> | boolean;
    expires_at?: Prisma.DateTimeFilter<"AuthSessions"> | Date | string;
    revoked_at?: Prisma.DateTimeNullableFilter<"AuthSessions"> | Date | string | null;
    last_seen_at?: Prisma.DateTimeFilter<"AuthSessions"> | Date | string;
};
export type AuthSessionsCreateWithoutExam_attempts_active_session_id_relInput = {
    id?: string;
    token_hash: string;
    device_identifier?: string | null;
    ip_address: string;
    device_info?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    is_active?: boolean;
    expires_at: Date | string;
    revoked_at?: Date | string | null;
    last_seen_at?: Date | string;
    user_id_relation: Prisma.UsersCreateNestedOneWithoutAuth_sessions_user_id_relInput;
};
export type AuthSessionsUncheckedCreateWithoutExam_attempts_active_session_id_relInput = {
    id?: string;
    user_id: string;
    token_hash: string;
    device_identifier?: string | null;
    ip_address: string;
    device_info?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    is_active?: boolean;
    expires_at: Date | string;
    revoked_at?: Date | string | null;
    last_seen_at?: Date | string;
};
export type AuthSessionsCreateOrConnectWithoutExam_attempts_active_session_id_relInput = {
    where: Prisma.AuthSessionsWhereUniqueInput;
    create: Prisma.XOR<Prisma.AuthSessionsCreateWithoutExam_attempts_active_session_id_relInput, Prisma.AuthSessionsUncheckedCreateWithoutExam_attempts_active_session_id_relInput>;
};
export type AuthSessionsUpsertWithoutExam_attempts_active_session_id_relInput = {
    update: Prisma.XOR<Prisma.AuthSessionsUpdateWithoutExam_attempts_active_session_id_relInput, Prisma.AuthSessionsUncheckedUpdateWithoutExam_attempts_active_session_id_relInput>;
    create: Prisma.XOR<Prisma.AuthSessionsCreateWithoutExam_attempts_active_session_id_relInput, Prisma.AuthSessionsUncheckedCreateWithoutExam_attempts_active_session_id_relInput>;
    where?: Prisma.AuthSessionsWhereInput;
};
export type AuthSessionsUpdateToOneWithWhereWithoutExam_attempts_active_session_id_relInput = {
    where?: Prisma.AuthSessionsWhereInput;
    data: Prisma.XOR<Prisma.AuthSessionsUpdateWithoutExam_attempts_active_session_id_relInput, Prisma.AuthSessionsUncheckedUpdateWithoutExam_attempts_active_session_id_relInput>;
};
export type AuthSessionsUpdateWithoutExam_attempts_active_session_id_relInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    token_hash?: Prisma.StringFieldUpdateOperationsInput | string;
    device_identifier?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ip_address?: Prisma.StringFieldUpdateOperationsInput | string;
    device_info?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    is_active?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    expires_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    revoked_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    last_seen_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    user_id_relation?: Prisma.UsersUpdateOneRequiredWithoutAuth_sessions_user_id_relNestedInput;
};
export type AuthSessionsUncheckedUpdateWithoutExam_attempts_active_session_id_relInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    user_id?: Prisma.StringFieldUpdateOperationsInput | string;
    token_hash?: Prisma.StringFieldUpdateOperationsInput | string;
    device_identifier?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ip_address?: Prisma.StringFieldUpdateOperationsInput | string;
    device_info?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    is_active?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    expires_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    revoked_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    last_seen_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AuthSessionsCreateManyUser_id_relationInput = {
    id?: string;
    token_hash: string;
    device_identifier?: string | null;
    ip_address: string;
    device_info?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    is_active?: boolean;
    expires_at: Date | string;
    revoked_at?: Date | string | null;
    last_seen_at?: Date | string;
};
export type AuthSessionsUpdateWithoutUser_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    token_hash?: Prisma.StringFieldUpdateOperationsInput | string;
    device_identifier?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ip_address?: Prisma.StringFieldUpdateOperationsInput | string;
    device_info?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    is_active?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    expires_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    revoked_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    last_seen_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    exam_attempts_active_session_id_rel?: Prisma.ExamAttemptsUpdateManyWithoutActive_session_id_relationNestedInput;
};
export type AuthSessionsUncheckedUpdateWithoutUser_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    token_hash?: Prisma.StringFieldUpdateOperationsInput | string;
    device_identifier?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ip_address?: Prisma.StringFieldUpdateOperationsInput | string;
    device_info?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    is_active?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    expires_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    revoked_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    last_seen_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    exam_attempts_active_session_id_rel?: Prisma.ExamAttemptsUncheckedUpdateManyWithoutActive_session_id_relationNestedInput;
};
export type AuthSessionsUncheckedUpdateManyWithoutUser_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    token_hash?: Prisma.StringFieldUpdateOperationsInput | string;
    device_identifier?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ip_address?: Prisma.StringFieldUpdateOperationsInput | string;
    device_info?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    is_active?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    expires_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    revoked_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    last_seen_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AuthSessionsCountOutputType = {
    exam_attempts_active_session_id_rel: number;
};
export type AuthSessionsCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    exam_attempts_active_session_id_rel?: boolean | AuthSessionsCountOutputTypeCountExam_attempts_active_session_id_relArgs;
};
export type AuthSessionsCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AuthSessionsCountOutputTypeSelect<ExtArgs> | null;
};
export type AuthSessionsCountOutputTypeCountExam_attempts_active_session_id_relArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ExamAttemptsWhereInput;
};
export type AuthSessionsSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    user_id?: boolean;
    token_hash?: boolean;
    device_identifier?: boolean;
    ip_address?: boolean;
    device_info?: boolean;
    is_active?: boolean;
    expires_at?: boolean;
    revoked_at?: boolean;
    last_seen_at?: boolean;
    user_id_relation?: boolean | Prisma.UsersDefaultArgs<ExtArgs>;
    exam_attempts_active_session_id_rel?: boolean | Prisma.AuthSessions$exam_attempts_active_session_id_relArgs<ExtArgs>;
    _count?: boolean | Prisma.AuthSessionsCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["authSessions"]>;
export type AuthSessionsSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    user_id?: boolean;
    token_hash?: boolean;
    device_identifier?: boolean;
    ip_address?: boolean;
    device_info?: boolean;
    is_active?: boolean;
    expires_at?: boolean;
    revoked_at?: boolean;
    last_seen_at?: boolean;
    user_id_relation?: boolean | Prisma.UsersDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["authSessions"]>;
export type AuthSessionsSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    user_id?: boolean;
    token_hash?: boolean;
    device_identifier?: boolean;
    ip_address?: boolean;
    device_info?: boolean;
    is_active?: boolean;
    expires_at?: boolean;
    revoked_at?: boolean;
    last_seen_at?: boolean;
    user_id_relation?: boolean | Prisma.UsersDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["authSessions"]>;
export type AuthSessionsSelectScalar = {
    id?: boolean;
    user_id?: boolean;
    token_hash?: boolean;
    device_identifier?: boolean;
    ip_address?: boolean;
    device_info?: boolean;
    is_active?: boolean;
    expires_at?: boolean;
    revoked_at?: boolean;
    last_seen_at?: boolean;
};
export type AuthSessionsOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "user_id" | "token_hash" | "device_identifier" | "ip_address" | "device_info" | "is_active" | "expires_at" | "revoked_at" | "last_seen_at", ExtArgs["result"]["authSessions"]>;
export type AuthSessionsInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    user_id_relation?: boolean | Prisma.UsersDefaultArgs<ExtArgs>;
    exam_attempts_active_session_id_rel?: boolean | Prisma.AuthSessions$exam_attempts_active_session_id_relArgs<ExtArgs>;
    _count?: boolean | Prisma.AuthSessionsCountOutputTypeDefaultArgs<ExtArgs>;
};
export type AuthSessionsIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    user_id_relation?: boolean | Prisma.UsersDefaultArgs<ExtArgs>;
};
export type AuthSessionsIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    user_id_relation?: boolean | Prisma.UsersDefaultArgs<ExtArgs>;
};
export type $AuthSessionsPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "AuthSessions";
    objects: {
        user_id_relation: Prisma.$UsersPayload<ExtArgs>;
        exam_attempts_active_session_id_rel: Prisma.$ExamAttemptsPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        user_id: string;
        token_hash: string;
        device_identifier: string | null;
        ip_address: string;
        device_info: runtime.JsonValue | null;
        is_active: boolean;
        expires_at: Date;
        revoked_at: Date | null;
        last_seen_at: Date;
    }, ExtArgs["result"]["authSessions"]>;
    composites: {};
};
export type AuthSessionsGetPayload<S extends boolean | null | undefined | AuthSessionsDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$AuthSessionsPayload, S>;
export type AuthSessionsCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<AuthSessionsFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: AuthSessionsCountAggregateInputType | true;
};
export interface AuthSessionsDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['AuthSessions'];
        meta: {
            name: 'AuthSessions';
        };
    };
    findUnique<T extends AuthSessionsFindUniqueArgs>(args: Prisma.SelectSubset<T, AuthSessionsFindUniqueArgs<ExtArgs>>): Prisma.Prisma__AuthSessionsClient<runtime.Types.Result.GetResult<Prisma.$AuthSessionsPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends AuthSessionsFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, AuthSessionsFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__AuthSessionsClient<runtime.Types.Result.GetResult<Prisma.$AuthSessionsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends AuthSessionsFindFirstArgs>(args?: Prisma.SelectSubset<T, AuthSessionsFindFirstArgs<ExtArgs>>): Prisma.Prisma__AuthSessionsClient<runtime.Types.Result.GetResult<Prisma.$AuthSessionsPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends AuthSessionsFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, AuthSessionsFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__AuthSessionsClient<runtime.Types.Result.GetResult<Prisma.$AuthSessionsPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends AuthSessionsFindManyArgs>(args?: Prisma.SelectSubset<T, AuthSessionsFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AuthSessionsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends AuthSessionsCreateArgs>(args: Prisma.SelectSubset<T, AuthSessionsCreateArgs<ExtArgs>>): Prisma.Prisma__AuthSessionsClient<runtime.Types.Result.GetResult<Prisma.$AuthSessionsPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends AuthSessionsCreateManyArgs>(args?: Prisma.SelectSubset<T, AuthSessionsCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends AuthSessionsCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, AuthSessionsCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AuthSessionsPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends AuthSessionsDeleteArgs>(args: Prisma.SelectSubset<T, AuthSessionsDeleteArgs<ExtArgs>>): Prisma.Prisma__AuthSessionsClient<runtime.Types.Result.GetResult<Prisma.$AuthSessionsPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends AuthSessionsUpdateArgs>(args: Prisma.SelectSubset<T, AuthSessionsUpdateArgs<ExtArgs>>): Prisma.Prisma__AuthSessionsClient<runtime.Types.Result.GetResult<Prisma.$AuthSessionsPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends AuthSessionsDeleteManyArgs>(args?: Prisma.SelectSubset<T, AuthSessionsDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends AuthSessionsUpdateManyArgs>(args: Prisma.SelectSubset<T, AuthSessionsUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends AuthSessionsUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, AuthSessionsUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AuthSessionsPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends AuthSessionsUpsertArgs>(args: Prisma.SelectSubset<T, AuthSessionsUpsertArgs<ExtArgs>>): Prisma.Prisma__AuthSessionsClient<runtime.Types.Result.GetResult<Prisma.$AuthSessionsPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends AuthSessionsCountArgs>(args?: Prisma.Subset<T, AuthSessionsCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], AuthSessionsCountAggregateOutputType> : number>;
    aggregate<T extends AuthSessionsAggregateArgs>(args: Prisma.Subset<T, AuthSessionsAggregateArgs>): Prisma.PrismaPromise<GetAuthSessionsAggregateType<T>>;
    groupBy<T extends AuthSessionsGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: AuthSessionsGroupByArgs['orderBy'];
    } : {
        orderBy?: AuthSessionsGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, AuthSessionsGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAuthSessionsGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: AuthSessionsFieldRefs;
}
export interface Prisma__AuthSessionsClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    user_id_relation<T extends Prisma.UsersDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.UsersDefaultArgs<ExtArgs>>): Prisma.Prisma__UsersClient<runtime.Types.Result.GetResult<Prisma.$UsersPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    exam_attempts_active_session_id_rel<T extends Prisma.AuthSessions$exam_attempts_active_session_id_relArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.AuthSessions$exam_attempts_active_session_id_relArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ExamAttemptsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface AuthSessionsFieldRefs {
    readonly id: Prisma.FieldRef<"AuthSessions", 'String'>;
    readonly user_id: Prisma.FieldRef<"AuthSessions", 'String'>;
    readonly token_hash: Prisma.FieldRef<"AuthSessions", 'String'>;
    readonly device_identifier: Prisma.FieldRef<"AuthSessions", 'String'>;
    readonly ip_address: Prisma.FieldRef<"AuthSessions", 'String'>;
    readonly device_info: Prisma.FieldRef<"AuthSessions", 'Json'>;
    readonly is_active: Prisma.FieldRef<"AuthSessions", 'Boolean'>;
    readonly expires_at: Prisma.FieldRef<"AuthSessions", 'DateTime'>;
    readonly revoked_at: Prisma.FieldRef<"AuthSessions", 'DateTime'>;
    readonly last_seen_at: Prisma.FieldRef<"AuthSessions", 'DateTime'>;
}
export type AuthSessionsFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AuthSessionsSelect<ExtArgs> | null;
    omit?: Prisma.AuthSessionsOmit<ExtArgs> | null;
    include?: Prisma.AuthSessionsInclude<ExtArgs> | null;
    where: Prisma.AuthSessionsWhereUniqueInput;
};
export type AuthSessionsFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AuthSessionsSelect<ExtArgs> | null;
    omit?: Prisma.AuthSessionsOmit<ExtArgs> | null;
    include?: Prisma.AuthSessionsInclude<ExtArgs> | null;
    where: Prisma.AuthSessionsWhereUniqueInput;
};
export type AuthSessionsFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AuthSessionsSelect<ExtArgs> | null;
    omit?: Prisma.AuthSessionsOmit<ExtArgs> | null;
    include?: Prisma.AuthSessionsInclude<ExtArgs> | null;
    where?: Prisma.AuthSessionsWhereInput;
    orderBy?: Prisma.AuthSessionsOrderByWithRelationInput | Prisma.AuthSessionsOrderByWithRelationInput[];
    cursor?: Prisma.AuthSessionsWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.AuthSessionsScalarFieldEnum | Prisma.AuthSessionsScalarFieldEnum[];
};
export type AuthSessionsFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AuthSessionsSelect<ExtArgs> | null;
    omit?: Prisma.AuthSessionsOmit<ExtArgs> | null;
    include?: Prisma.AuthSessionsInclude<ExtArgs> | null;
    where?: Prisma.AuthSessionsWhereInput;
    orderBy?: Prisma.AuthSessionsOrderByWithRelationInput | Prisma.AuthSessionsOrderByWithRelationInput[];
    cursor?: Prisma.AuthSessionsWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.AuthSessionsScalarFieldEnum | Prisma.AuthSessionsScalarFieldEnum[];
};
export type AuthSessionsFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AuthSessionsSelect<ExtArgs> | null;
    omit?: Prisma.AuthSessionsOmit<ExtArgs> | null;
    include?: Prisma.AuthSessionsInclude<ExtArgs> | null;
    where?: Prisma.AuthSessionsWhereInput;
    orderBy?: Prisma.AuthSessionsOrderByWithRelationInput | Prisma.AuthSessionsOrderByWithRelationInput[];
    cursor?: Prisma.AuthSessionsWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.AuthSessionsScalarFieldEnum | Prisma.AuthSessionsScalarFieldEnum[];
};
export type AuthSessionsCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AuthSessionsSelect<ExtArgs> | null;
    omit?: Prisma.AuthSessionsOmit<ExtArgs> | null;
    include?: Prisma.AuthSessionsInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.AuthSessionsCreateInput, Prisma.AuthSessionsUncheckedCreateInput>;
};
export type AuthSessionsCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.AuthSessionsCreateManyInput | Prisma.AuthSessionsCreateManyInput[];
    skipDuplicates?: boolean;
};
export type AuthSessionsCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AuthSessionsSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.AuthSessionsOmit<ExtArgs> | null;
    data: Prisma.AuthSessionsCreateManyInput | Prisma.AuthSessionsCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.AuthSessionsIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type AuthSessionsUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AuthSessionsSelect<ExtArgs> | null;
    omit?: Prisma.AuthSessionsOmit<ExtArgs> | null;
    include?: Prisma.AuthSessionsInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.AuthSessionsUpdateInput, Prisma.AuthSessionsUncheckedUpdateInput>;
    where: Prisma.AuthSessionsWhereUniqueInput;
};
export type AuthSessionsUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.AuthSessionsUpdateManyMutationInput, Prisma.AuthSessionsUncheckedUpdateManyInput>;
    where?: Prisma.AuthSessionsWhereInput;
    limit?: number;
};
export type AuthSessionsUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AuthSessionsSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.AuthSessionsOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.AuthSessionsUpdateManyMutationInput, Prisma.AuthSessionsUncheckedUpdateManyInput>;
    where?: Prisma.AuthSessionsWhereInput;
    limit?: number;
    include?: Prisma.AuthSessionsIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type AuthSessionsUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AuthSessionsSelect<ExtArgs> | null;
    omit?: Prisma.AuthSessionsOmit<ExtArgs> | null;
    include?: Prisma.AuthSessionsInclude<ExtArgs> | null;
    where: Prisma.AuthSessionsWhereUniqueInput;
    create: Prisma.XOR<Prisma.AuthSessionsCreateInput, Prisma.AuthSessionsUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.AuthSessionsUpdateInput, Prisma.AuthSessionsUncheckedUpdateInput>;
};
export type AuthSessionsDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AuthSessionsSelect<ExtArgs> | null;
    omit?: Prisma.AuthSessionsOmit<ExtArgs> | null;
    include?: Prisma.AuthSessionsInclude<ExtArgs> | null;
    where: Prisma.AuthSessionsWhereUniqueInput;
};
export type AuthSessionsDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AuthSessionsWhereInput;
    limit?: number;
};
export type AuthSessions$exam_attempts_active_session_id_relArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ExamAttemptsSelect<ExtArgs> | null;
    omit?: Prisma.ExamAttemptsOmit<ExtArgs> | null;
    include?: Prisma.ExamAttemptsInclude<ExtArgs> | null;
    where?: Prisma.ExamAttemptsWhereInput;
    orderBy?: Prisma.ExamAttemptsOrderByWithRelationInput | Prisma.ExamAttemptsOrderByWithRelationInput[];
    cursor?: Prisma.ExamAttemptsWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ExamAttemptsScalarFieldEnum | Prisma.ExamAttemptsScalarFieldEnum[];
};
export type AuthSessionsDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AuthSessionsSelect<ExtArgs> | null;
    omit?: Prisma.AuthSessionsOmit<ExtArgs> | null;
    include?: Prisma.AuthSessionsInclude<ExtArgs> | null;
};
