import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type AuditLogsModel = runtime.Types.Result.DefaultSelection<Prisma.$AuditLogsPayload>;
export type AggregateAuditLogs = {
    _count: AuditLogsCountAggregateOutputType | null;
    _min: AuditLogsMinAggregateOutputType | null;
    _max: AuditLogsMaxAggregateOutputType | null;
};
export type AuditLogsMinAggregateOutputType = {
    id: string | null;
    actor_user_id: string | null;
    action: string | null;
    entity_type: string | null;
    entity_id: string | null;
    reason: string | null;
    created_at: Date | null;
};
export type AuditLogsMaxAggregateOutputType = {
    id: string | null;
    actor_user_id: string | null;
    action: string | null;
    entity_type: string | null;
    entity_id: string | null;
    reason: string | null;
    created_at: Date | null;
};
export type AuditLogsCountAggregateOutputType = {
    id: number;
    actor_user_id: number;
    action: number;
    entity_type: number;
    entity_id: number;
    before_data: number;
    after_data: number;
    reason: number;
    created_at: number;
    _all: number;
};
export type AuditLogsMinAggregateInputType = {
    id?: true;
    actor_user_id?: true;
    action?: true;
    entity_type?: true;
    entity_id?: true;
    reason?: true;
    created_at?: true;
};
export type AuditLogsMaxAggregateInputType = {
    id?: true;
    actor_user_id?: true;
    action?: true;
    entity_type?: true;
    entity_id?: true;
    reason?: true;
    created_at?: true;
};
export type AuditLogsCountAggregateInputType = {
    id?: true;
    actor_user_id?: true;
    action?: true;
    entity_type?: true;
    entity_id?: true;
    before_data?: true;
    after_data?: true;
    reason?: true;
    created_at?: true;
    _all?: true;
};
export type AuditLogsAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AuditLogsWhereInput;
    orderBy?: Prisma.AuditLogsOrderByWithRelationInput | Prisma.AuditLogsOrderByWithRelationInput[];
    cursor?: Prisma.AuditLogsWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | AuditLogsCountAggregateInputType;
    _min?: AuditLogsMinAggregateInputType;
    _max?: AuditLogsMaxAggregateInputType;
};
export type GetAuditLogsAggregateType<T extends AuditLogsAggregateArgs> = {
    [P in keyof T & keyof AggregateAuditLogs]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateAuditLogs[P]> : Prisma.GetScalarType<T[P], AggregateAuditLogs[P]>;
};
export type AuditLogsGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AuditLogsWhereInput;
    orderBy?: Prisma.AuditLogsOrderByWithAggregationInput | Prisma.AuditLogsOrderByWithAggregationInput[];
    by: Prisma.AuditLogsScalarFieldEnum[] | Prisma.AuditLogsScalarFieldEnum;
    having?: Prisma.AuditLogsScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: AuditLogsCountAggregateInputType | true;
    _min?: AuditLogsMinAggregateInputType;
    _max?: AuditLogsMaxAggregateInputType;
};
export type AuditLogsGroupByOutputType = {
    id: string;
    actor_user_id: string | null;
    action: string;
    entity_type: string;
    entity_id: string;
    before_data: runtime.JsonValue | null;
    after_data: runtime.JsonValue | null;
    reason: string | null;
    created_at: Date;
    _count: AuditLogsCountAggregateOutputType | null;
    _min: AuditLogsMinAggregateOutputType | null;
    _max: AuditLogsMaxAggregateOutputType | null;
};
export type GetAuditLogsGroupByPayload<T extends AuditLogsGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<AuditLogsGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof AuditLogsGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], AuditLogsGroupByOutputType[P]> : Prisma.GetScalarType<T[P], AuditLogsGroupByOutputType[P]>;
}>>;
export type AuditLogsWhereInput = {
    AND?: Prisma.AuditLogsWhereInput | Prisma.AuditLogsWhereInput[];
    OR?: Prisma.AuditLogsWhereInput[];
    NOT?: Prisma.AuditLogsWhereInput | Prisma.AuditLogsWhereInput[];
    id?: Prisma.UuidFilter<"AuditLogs"> | string;
    actor_user_id?: Prisma.UuidNullableFilter<"AuditLogs"> | string | null;
    action?: Prisma.StringFilter<"AuditLogs"> | string;
    entity_type?: Prisma.StringFilter<"AuditLogs"> | string;
    entity_id?: Prisma.StringFilter<"AuditLogs"> | string;
    before_data?: Prisma.JsonNullableFilter<"AuditLogs">;
    after_data?: Prisma.JsonNullableFilter<"AuditLogs">;
    reason?: Prisma.StringNullableFilter<"AuditLogs"> | string | null;
    created_at?: Prisma.DateTimeFilter<"AuditLogs"> | Date | string;
    actor_user_id_relation?: Prisma.XOR<Prisma.UsersNullableScalarRelationFilter, Prisma.UsersWhereInput> | null;
};
export type AuditLogsOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    actor_user_id?: Prisma.SortOrderInput | Prisma.SortOrder;
    action?: Prisma.SortOrder;
    entity_type?: Prisma.SortOrder;
    entity_id?: Prisma.SortOrder;
    before_data?: Prisma.SortOrderInput | Prisma.SortOrder;
    after_data?: Prisma.SortOrderInput | Prisma.SortOrder;
    reason?: Prisma.SortOrderInput | Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
    actor_user_id_relation?: Prisma.UsersOrderByWithRelationInput;
};
export type AuditLogsWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.AuditLogsWhereInput | Prisma.AuditLogsWhereInput[];
    OR?: Prisma.AuditLogsWhereInput[];
    NOT?: Prisma.AuditLogsWhereInput | Prisma.AuditLogsWhereInput[];
    actor_user_id?: Prisma.UuidNullableFilter<"AuditLogs"> | string | null;
    action?: Prisma.StringFilter<"AuditLogs"> | string;
    entity_type?: Prisma.StringFilter<"AuditLogs"> | string;
    entity_id?: Prisma.StringFilter<"AuditLogs"> | string;
    before_data?: Prisma.JsonNullableFilter<"AuditLogs">;
    after_data?: Prisma.JsonNullableFilter<"AuditLogs">;
    reason?: Prisma.StringNullableFilter<"AuditLogs"> | string | null;
    created_at?: Prisma.DateTimeFilter<"AuditLogs"> | Date | string;
    actor_user_id_relation?: Prisma.XOR<Prisma.UsersNullableScalarRelationFilter, Prisma.UsersWhereInput> | null;
}, "id">;
export type AuditLogsOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    actor_user_id?: Prisma.SortOrderInput | Prisma.SortOrder;
    action?: Prisma.SortOrder;
    entity_type?: Prisma.SortOrder;
    entity_id?: Prisma.SortOrder;
    before_data?: Prisma.SortOrderInput | Prisma.SortOrder;
    after_data?: Prisma.SortOrderInput | Prisma.SortOrder;
    reason?: Prisma.SortOrderInput | Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
    _count?: Prisma.AuditLogsCountOrderByAggregateInput;
    _max?: Prisma.AuditLogsMaxOrderByAggregateInput;
    _min?: Prisma.AuditLogsMinOrderByAggregateInput;
};
export type AuditLogsScalarWhereWithAggregatesInput = {
    AND?: Prisma.AuditLogsScalarWhereWithAggregatesInput | Prisma.AuditLogsScalarWhereWithAggregatesInput[];
    OR?: Prisma.AuditLogsScalarWhereWithAggregatesInput[];
    NOT?: Prisma.AuditLogsScalarWhereWithAggregatesInput | Prisma.AuditLogsScalarWhereWithAggregatesInput[];
    id?: Prisma.UuidWithAggregatesFilter<"AuditLogs"> | string;
    actor_user_id?: Prisma.UuidNullableWithAggregatesFilter<"AuditLogs"> | string | null;
    action?: Prisma.StringWithAggregatesFilter<"AuditLogs"> | string;
    entity_type?: Prisma.StringWithAggregatesFilter<"AuditLogs"> | string;
    entity_id?: Prisma.StringWithAggregatesFilter<"AuditLogs"> | string;
    before_data?: Prisma.JsonNullableWithAggregatesFilter<"AuditLogs">;
    after_data?: Prisma.JsonNullableWithAggregatesFilter<"AuditLogs">;
    reason?: Prisma.StringNullableWithAggregatesFilter<"AuditLogs"> | string | null;
    created_at?: Prisma.DateTimeWithAggregatesFilter<"AuditLogs"> | Date | string;
};
export type AuditLogsCreateInput = {
    id?: string;
    action: string;
    entity_type: string;
    entity_id: string;
    before_data?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    after_data?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    reason?: string | null;
    created_at?: Date | string;
    actor_user_id_relation?: Prisma.UsersCreateNestedOneWithoutAudit_logs_actor_user_id_relInput;
};
export type AuditLogsUncheckedCreateInput = {
    id?: string;
    actor_user_id?: string | null;
    action: string;
    entity_type: string;
    entity_id: string;
    before_data?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    after_data?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    reason?: string | null;
    created_at?: Date | string;
};
export type AuditLogsUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    action?: Prisma.StringFieldUpdateOperationsInput | string;
    entity_type?: Prisma.StringFieldUpdateOperationsInput | string;
    entity_id?: Prisma.StringFieldUpdateOperationsInput | string;
    before_data?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    after_data?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    reason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    actor_user_id_relation?: Prisma.UsersUpdateOneWithoutAudit_logs_actor_user_id_relNestedInput;
};
export type AuditLogsUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    actor_user_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    action?: Prisma.StringFieldUpdateOperationsInput | string;
    entity_type?: Prisma.StringFieldUpdateOperationsInput | string;
    entity_id?: Prisma.StringFieldUpdateOperationsInput | string;
    before_data?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    after_data?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    reason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AuditLogsCreateManyInput = {
    id?: string;
    actor_user_id?: string | null;
    action: string;
    entity_type: string;
    entity_id: string;
    before_data?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    after_data?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    reason?: string | null;
    created_at?: Date | string;
};
export type AuditLogsUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    action?: Prisma.StringFieldUpdateOperationsInput | string;
    entity_type?: Prisma.StringFieldUpdateOperationsInput | string;
    entity_id?: Prisma.StringFieldUpdateOperationsInput | string;
    before_data?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    after_data?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    reason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AuditLogsUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    actor_user_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    action?: Prisma.StringFieldUpdateOperationsInput | string;
    entity_type?: Prisma.StringFieldUpdateOperationsInput | string;
    entity_id?: Prisma.StringFieldUpdateOperationsInput | string;
    before_data?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    after_data?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    reason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AuditLogsListRelationFilter = {
    every?: Prisma.AuditLogsWhereInput;
    some?: Prisma.AuditLogsWhereInput;
    none?: Prisma.AuditLogsWhereInput;
};
export type AuditLogsOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type AuditLogsCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    actor_user_id?: Prisma.SortOrder;
    action?: Prisma.SortOrder;
    entity_type?: Prisma.SortOrder;
    entity_id?: Prisma.SortOrder;
    before_data?: Prisma.SortOrder;
    after_data?: Prisma.SortOrder;
    reason?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
};
export type AuditLogsMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    actor_user_id?: Prisma.SortOrder;
    action?: Prisma.SortOrder;
    entity_type?: Prisma.SortOrder;
    entity_id?: Prisma.SortOrder;
    reason?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
};
export type AuditLogsMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    actor_user_id?: Prisma.SortOrder;
    action?: Prisma.SortOrder;
    entity_type?: Prisma.SortOrder;
    entity_id?: Prisma.SortOrder;
    reason?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
};
export type AuditLogsCreateNestedManyWithoutActor_user_id_relationInput = {
    create?: Prisma.XOR<Prisma.AuditLogsCreateWithoutActor_user_id_relationInput, Prisma.AuditLogsUncheckedCreateWithoutActor_user_id_relationInput> | Prisma.AuditLogsCreateWithoutActor_user_id_relationInput[] | Prisma.AuditLogsUncheckedCreateWithoutActor_user_id_relationInput[];
    connectOrCreate?: Prisma.AuditLogsCreateOrConnectWithoutActor_user_id_relationInput | Prisma.AuditLogsCreateOrConnectWithoutActor_user_id_relationInput[];
    createMany?: Prisma.AuditLogsCreateManyActor_user_id_relationInputEnvelope;
    connect?: Prisma.AuditLogsWhereUniqueInput | Prisma.AuditLogsWhereUniqueInput[];
};
export type AuditLogsUncheckedCreateNestedManyWithoutActor_user_id_relationInput = {
    create?: Prisma.XOR<Prisma.AuditLogsCreateWithoutActor_user_id_relationInput, Prisma.AuditLogsUncheckedCreateWithoutActor_user_id_relationInput> | Prisma.AuditLogsCreateWithoutActor_user_id_relationInput[] | Prisma.AuditLogsUncheckedCreateWithoutActor_user_id_relationInput[];
    connectOrCreate?: Prisma.AuditLogsCreateOrConnectWithoutActor_user_id_relationInput | Prisma.AuditLogsCreateOrConnectWithoutActor_user_id_relationInput[];
    createMany?: Prisma.AuditLogsCreateManyActor_user_id_relationInputEnvelope;
    connect?: Prisma.AuditLogsWhereUniqueInput | Prisma.AuditLogsWhereUniqueInput[];
};
export type AuditLogsUpdateManyWithoutActor_user_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.AuditLogsCreateWithoutActor_user_id_relationInput, Prisma.AuditLogsUncheckedCreateWithoutActor_user_id_relationInput> | Prisma.AuditLogsCreateWithoutActor_user_id_relationInput[] | Prisma.AuditLogsUncheckedCreateWithoutActor_user_id_relationInput[];
    connectOrCreate?: Prisma.AuditLogsCreateOrConnectWithoutActor_user_id_relationInput | Prisma.AuditLogsCreateOrConnectWithoutActor_user_id_relationInput[];
    upsert?: Prisma.AuditLogsUpsertWithWhereUniqueWithoutActor_user_id_relationInput | Prisma.AuditLogsUpsertWithWhereUniqueWithoutActor_user_id_relationInput[];
    createMany?: Prisma.AuditLogsCreateManyActor_user_id_relationInputEnvelope;
    set?: Prisma.AuditLogsWhereUniqueInput | Prisma.AuditLogsWhereUniqueInput[];
    disconnect?: Prisma.AuditLogsWhereUniqueInput | Prisma.AuditLogsWhereUniqueInput[];
    delete?: Prisma.AuditLogsWhereUniqueInput | Prisma.AuditLogsWhereUniqueInput[];
    connect?: Prisma.AuditLogsWhereUniqueInput | Prisma.AuditLogsWhereUniqueInput[];
    update?: Prisma.AuditLogsUpdateWithWhereUniqueWithoutActor_user_id_relationInput | Prisma.AuditLogsUpdateWithWhereUniqueWithoutActor_user_id_relationInput[];
    updateMany?: Prisma.AuditLogsUpdateManyWithWhereWithoutActor_user_id_relationInput | Prisma.AuditLogsUpdateManyWithWhereWithoutActor_user_id_relationInput[];
    deleteMany?: Prisma.AuditLogsScalarWhereInput | Prisma.AuditLogsScalarWhereInput[];
};
export type AuditLogsUncheckedUpdateManyWithoutActor_user_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.AuditLogsCreateWithoutActor_user_id_relationInput, Prisma.AuditLogsUncheckedCreateWithoutActor_user_id_relationInput> | Prisma.AuditLogsCreateWithoutActor_user_id_relationInput[] | Prisma.AuditLogsUncheckedCreateWithoutActor_user_id_relationInput[];
    connectOrCreate?: Prisma.AuditLogsCreateOrConnectWithoutActor_user_id_relationInput | Prisma.AuditLogsCreateOrConnectWithoutActor_user_id_relationInput[];
    upsert?: Prisma.AuditLogsUpsertWithWhereUniqueWithoutActor_user_id_relationInput | Prisma.AuditLogsUpsertWithWhereUniqueWithoutActor_user_id_relationInput[];
    createMany?: Prisma.AuditLogsCreateManyActor_user_id_relationInputEnvelope;
    set?: Prisma.AuditLogsWhereUniqueInput | Prisma.AuditLogsWhereUniqueInput[];
    disconnect?: Prisma.AuditLogsWhereUniqueInput | Prisma.AuditLogsWhereUniqueInput[];
    delete?: Prisma.AuditLogsWhereUniqueInput | Prisma.AuditLogsWhereUniqueInput[];
    connect?: Prisma.AuditLogsWhereUniqueInput | Prisma.AuditLogsWhereUniqueInput[];
    update?: Prisma.AuditLogsUpdateWithWhereUniqueWithoutActor_user_id_relationInput | Prisma.AuditLogsUpdateWithWhereUniqueWithoutActor_user_id_relationInput[];
    updateMany?: Prisma.AuditLogsUpdateManyWithWhereWithoutActor_user_id_relationInput | Prisma.AuditLogsUpdateManyWithWhereWithoutActor_user_id_relationInput[];
    deleteMany?: Prisma.AuditLogsScalarWhereInput | Prisma.AuditLogsScalarWhereInput[];
};
export type AuditLogsCreateWithoutActor_user_id_relationInput = {
    id?: string;
    action: string;
    entity_type: string;
    entity_id: string;
    before_data?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    after_data?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    reason?: string | null;
    created_at?: Date | string;
};
export type AuditLogsUncheckedCreateWithoutActor_user_id_relationInput = {
    id?: string;
    action: string;
    entity_type: string;
    entity_id: string;
    before_data?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    after_data?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    reason?: string | null;
    created_at?: Date | string;
};
export type AuditLogsCreateOrConnectWithoutActor_user_id_relationInput = {
    where: Prisma.AuditLogsWhereUniqueInput;
    create: Prisma.XOR<Prisma.AuditLogsCreateWithoutActor_user_id_relationInput, Prisma.AuditLogsUncheckedCreateWithoutActor_user_id_relationInput>;
};
export type AuditLogsCreateManyActor_user_id_relationInputEnvelope = {
    data: Prisma.AuditLogsCreateManyActor_user_id_relationInput | Prisma.AuditLogsCreateManyActor_user_id_relationInput[];
    skipDuplicates?: boolean;
};
export type AuditLogsUpsertWithWhereUniqueWithoutActor_user_id_relationInput = {
    where: Prisma.AuditLogsWhereUniqueInput;
    update: Prisma.XOR<Prisma.AuditLogsUpdateWithoutActor_user_id_relationInput, Prisma.AuditLogsUncheckedUpdateWithoutActor_user_id_relationInput>;
    create: Prisma.XOR<Prisma.AuditLogsCreateWithoutActor_user_id_relationInput, Prisma.AuditLogsUncheckedCreateWithoutActor_user_id_relationInput>;
};
export type AuditLogsUpdateWithWhereUniqueWithoutActor_user_id_relationInput = {
    where: Prisma.AuditLogsWhereUniqueInput;
    data: Prisma.XOR<Prisma.AuditLogsUpdateWithoutActor_user_id_relationInput, Prisma.AuditLogsUncheckedUpdateWithoutActor_user_id_relationInput>;
};
export type AuditLogsUpdateManyWithWhereWithoutActor_user_id_relationInput = {
    where: Prisma.AuditLogsScalarWhereInput;
    data: Prisma.XOR<Prisma.AuditLogsUpdateManyMutationInput, Prisma.AuditLogsUncheckedUpdateManyWithoutActor_user_id_relationInput>;
};
export type AuditLogsScalarWhereInput = {
    AND?: Prisma.AuditLogsScalarWhereInput | Prisma.AuditLogsScalarWhereInput[];
    OR?: Prisma.AuditLogsScalarWhereInput[];
    NOT?: Prisma.AuditLogsScalarWhereInput | Prisma.AuditLogsScalarWhereInput[];
    id?: Prisma.UuidFilter<"AuditLogs"> | string;
    actor_user_id?: Prisma.UuidNullableFilter<"AuditLogs"> | string | null;
    action?: Prisma.StringFilter<"AuditLogs"> | string;
    entity_type?: Prisma.StringFilter<"AuditLogs"> | string;
    entity_id?: Prisma.StringFilter<"AuditLogs"> | string;
    before_data?: Prisma.JsonNullableFilter<"AuditLogs">;
    after_data?: Prisma.JsonNullableFilter<"AuditLogs">;
    reason?: Prisma.StringNullableFilter<"AuditLogs"> | string | null;
    created_at?: Prisma.DateTimeFilter<"AuditLogs"> | Date | string;
};
export type AuditLogsCreateManyActor_user_id_relationInput = {
    id?: string;
    action: string;
    entity_type: string;
    entity_id: string;
    before_data?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    after_data?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    reason?: string | null;
    created_at?: Date | string;
};
export type AuditLogsUpdateWithoutActor_user_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    action?: Prisma.StringFieldUpdateOperationsInput | string;
    entity_type?: Prisma.StringFieldUpdateOperationsInput | string;
    entity_id?: Prisma.StringFieldUpdateOperationsInput | string;
    before_data?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    after_data?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    reason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AuditLogsUncheckedUpdateWithoutActor_user_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    action?: Prisma.StringFieldUpdateOperationsInput | string;
    entity_type?: Prisma.StringFieldUpdateOperationsInput | string;
    entity_id?: Prisma.StringFieldUpdateOperationsInput | string;
    before_data?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    after_data?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    reason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AuditLogsUncheckedUpdateManyWithoutActor_user_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    action?: Prisma.StringFieldUpdateOperationsInput | string;
    entity_type?: Prisma.StringFieldUpdateOperationsInput | string;
    entity_id?: Prisma.StringFieldUpdateOperationsInput | string;
    before_data?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    after_data?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    reason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AuditLogsSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    actor_user_id?: boolean;
    action?: boolean;
    entity_type?: boolean;
    entity_id?: boolean;
    before_data?: boolean;
    after_data?: boolean;
    reason?: boolean;
    created_at?: boolean;
    actor_user_id_relation?: boolean | Prisma.AuditLogs$actor_user_id_relationArgs<ExtArgs>;
}, ExtArgs["result"]["auditLogs"]>;
export type AuditLogsSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    actor_user_id?: boolean;
    action?: boolean;
    entity_type?: boolean;
    entity_id?: boolean;
    before_data?: boolean;
    after_data?: boolean;
    reason?: boolean;
    created_at?: boolean;
    actor_user_id_relation?: boolean | Prisma.AuditLogs$actor_user_id_relationArgs<ExtArgs>;
}, ExtArgs["result"]["auditLogs"]>;
export type AuditLogsSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    actor_user_id?: boolean;
    action?: boolean;
    entity_type?: boolean;
    entity_id?: boolean;
    before_data?: boolean;
    after_data?: boolean;
    reason?: boolean;
    created_at?: boolean;
    actor_user_id_relation?: boolean | Prisma.AuditLogs$actor_user_id_relationArgs<ExtArgs>;
}, ExtArgs["result"]["auditLogs"]>;
export type AuditLogsSelectScalar = {
    id?: boolean;
    actor_user_id?: boolean;
    action?: boolean;
    entity_type?: boolean;
    entity_id?: boolean;
    before_data?: boolean;
    after_data?: boolean;
    reason?: boolean;
    created_at?: boolean;
};
export type AuditLogsOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "actor_user_id" | "action" | "entity_type" | "entity_id" | "before_data" | "after_data" | "reason" | "created_at", ExtArgs["result"]["auditLogs"]>;
export type AuditLogsInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    actor_user_id_relation?: boolean | Prisma.AuditLogs$actor_user_id_relationArgs<ExtArgs>;
};
export type AuditLogsIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    actor_user_id_relation?: boolean | Prisma.AuditLogs$actor_user_id_relationArgs<ExtArgs>;
};
export type AuditLogsIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    actor_user_id_relation?: boolean | Prisma.AuditLogs$actor_user_id_relationArgs<ExtArgs>;
};
export type $AuditLogsPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "AuditLogs";
    objects: {
        actor_user_id_relation: Prisma.$UsersPayload<ExtArgs> | null;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        actor_user_id: string | null;
        action: string;
        entity_type: string;
        entity_id: string;
        before_data: runtime.JsonValue | null;
        after_data: runtime.JsonValue | null;
        reason: string | null;
        created_at: Date;
    }, ExtArgs["result"]["auditLogs"]>;
    composites: {};
};
export type AuditLogsGetPayload<S extends boolean | null | undefined | AuditLogsDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$AuditLogsPayload, S>;
export type AuditLogsCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<AuditLogsFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: AuditLogsCountAggregateInputType | true;
};
export interface AuditLogsDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['AuditLogs'];
        meta: {
            name: 'AuditLogs';
        };
    };
    findUnique<T extends AuditLogsFindUniqueArgs>(args: Prisma.SelectSubset<T, AuditLogsFindUniqueArgs<ExtArgs>>): Prisma.Prisma__AuditLogsClient<runtime.Types.Result.GetResult<Prisma.$AuditLogsPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends AuditLogsFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, AuditLogsFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__AuditLogsClient<runtime.Types.Result.GetResult<Prisma.$AuditLogsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends AuditLogsFindFirstArgs>(args?: Prisma.SelectSubset<T, AuditLogsFindFirstArgs<ExtArgs>>): Prisma.Prisma__AuditLogsClient<runtime.Types.Result.GetResult<Prisma.$AuditLogsPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends AuditLogsFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, AuditLogsFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__AuditLogsClient<runtime.Types.Result.GetResult<Prisma.$AuditLogsPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends AuditLogsFindManyArgs>(args?: Prisma.SelectSubset<T, AuditLogsFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AuditLogsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends AuditLogsCreateArgs>(args: Prisma.SelectSubset<T, AuditLogsCreateArgs<ExtArgs>>): Prisma.Prisma__AuditLogsClient<runtime.Types.Result.GetResult<Prisma.$AuditLogsPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends AuditLogsCreateManyArgs>(args?: Prisma.SelectSubset<T, AuditLogsCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends AuditLogsCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, AuditLogsCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AuditLogsPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends AuditLogsDeleteArgs>(args: Prisma.SelectSubset<T, AuditLogsDeleteArgs<ExtArgs>>): Prisma.Prisma__AuditLogsClient<runtime.Types.Result.GetResult<Prisma.$AuditLogsPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends AuditLogsUpdateArgs>(args: Prisma.SelectSubset<T, AuditLogsUpdateArgs<ExtArgs>>): Prisma.Prisma__AuditLogsClient<runtime.Types.Result.GetResult<Prisma.$AuditLogsPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends AuditLogsDeleteManyArgs>(args?: Prisma.SelectSubset<T, AuditLogsDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends AuditLogsUpdateManyArgs>(args: Prisma.SelectSubset<T, AuditLogsUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends AuditLogsUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, AuditLogsUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AuditLogsPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends AuditLogsUpsertArgs>(args: Prisma.SelectSubset<T, AuditLogsUpsertArgs<ExtArgs>>): Prisma.Prisma__AuditLogsClient<runtime.Types.Result.GetResult<Prisma.$AuditLogsPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends AuditLogsCountArgs>(args?: Prisma.Subset<T, AuditLogsCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], AuditLogsCountAggregateOutputType> : number>;
    aggregate<T extends AuditLogsAggregateArgs>(args: Prisma.Subset<T, AuditLogsAggregateArgs>): Prisma.PrismaPromise<GetAuditLogsAggregateType<T>>;
    groupBy<T extends AuditLogsGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: AuditLogsGroupByArgs['orderBy'];
    } : {
        orderBy?: AuditLogsGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, AuditLogsGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAuditLogsGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: AuditLogsFieldRefs;
}
export interface Prisma__AuditLogsClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    actor_user_id_relation<T extends Prisma.AuditLogs$actor_user_id_relationArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.AuditLogs$actor_user_id_relationArgs<ExtArgs>>): Prisma.Prisma__UsersClient<runtime.Types.Result.GetResult<Prisma.$UsersPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface AuditLogsFieldRefs {
    readonly id: Prisma.FieldRef<"AuditLogs", 'String'>;
    readonly actor_user_id: Prisma.FieldRef<"AuditLogs", 'String'>;
    readonly action: Prisma.FieldRef<"AuditLogs", 'String'>;
    readonly entity_type: Prisma.FieldRef<"AuditLogs", 'String'>;
    readonly entity_id: Prisma.FieldRef<"AuditLogs", 'String'>;
    readonly before_data: Prisma.FieldRef<"AuditLogs", 'Json'>;
    readonly after_data: Prisma.FieldRef<"AuditLogs", 'Json'>;
    readonly reason: Prisma.FieldRef<"AuditLogs", 'String'>;
    readonly created_at: Prisma.FieldRef<"AuditLogs", 'DateTime'>;
}
export type AuditLogsFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AuditLogsSelect<ExtArgs> | null;
    omit?: Prisma.AuditLogsOmit<ExtArgs> | null;
    include?: Prisma.AuditLogsInclude<ExtArgs> | null;
    where: Prisma.AuditLogsWhereUniqueInput;
};
export type AuditLogsFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AuditLogsSelect<ExtArgs> | null;
    omit?: Prisma.AuditLogsOmit<ExtArgs> | null;
    include?: Prisma.AuditLogsInclude<ExtArgs> | null;
    where: Prisma.AuditLogsWhereUniqueInput;
};
export type AuditLogsFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AuditLogsSelect<ExtArgs> | null;
    omit?: Prisma.AuditLogsOmit<ExtArgs> | null;
    include?: Prisma.AuditLogsInclude<ExtArgs> | null;
    where?: Prisma.AuditLogsWhereInput;
    orderBy?: Prisma.AuditLogsOrderByWithRelationInput | Prisma.AuditLogsOrderByWithRelationInput[];
    cursor?: Prisma.AuditLogsWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.AuditLogsScalarFieldEnum | Prisma.AuditLogsScalarFieldEnum[];
};
export type AuditLogsFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AuditLogsSelect<ExtArgs> | null;
    omit?: Prisma.AuditLogsOmit<ExtArgs> | null;
    include?: Prisma.AuditLogsInclude<ExtArgs> | null;
    where?: Prisma.AuditLogsWhereInput;
    orderBy?: Prisma.AuditLogsOrderByWithRelationInput | Prisma.AuditLogsOrderByWithRelationInput[];
    cursor?: Prisma.AuditLogsWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.AuditLogsScalarFieldEnum | Prisma.AuditLogsScalarFieldEnum[];
};
export type AuditLogsFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AuditLogsSelect<ExtArgs> | null;
    omit?: Prisma.AuditLogsOmit<ExtArgs> | null;
    include?: Prisma.AuditLogsInclude<ExtArgs> | null;
    where?: Prisma.AuditLogsWhereInput;
    orderBy?: Prisma.AuditLogsOrderByWithRelationInput | Prisma.AuditLogsOrderByWithRelationInput[];
    cursor?: Prisma.AuditLogsWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.AuditLogsScalarFieldEnum | Prisma.AuditLogsScalarFieldEnum[];
};
export type AuditLogsCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AuditLogsSelect<ExtArgs> | null;
    omit?: Prisma.AuditLogsOmit<ExtArgs> | null;
    include?: Prisma.AuditLogsInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.AuditLogsCreateInput, Prisma.AuditLogsUncheckedCreateInput>;
};
export type AuditLogsCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.AuditLogsCreateManyInput | Prisma.AuditLogsCreateManyInput[];
    skipDuplicates?: boolean;
};
export type AuditLogsCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AuditLogsSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.AuditLogsOmit<ExtArgs> | null;
    data: Prisma.AuditLogsCreateManyInput | Prisma.AuditLogsCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.AuditLogsIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type AuditLogsUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AuditLogsSelect<ExtArgs> | null;
    omit?: Prisma.AuditLogsOmit<ExtArgs> | null;
    include?: Prisma.AuditLogsInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.AuditLogsUpdateInput, Prisma.AuditLogsUncheckedUpdateInput>;
    where: Prisma.AuditLogsWhereUniqueInput;
};
export type AuditLogsUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.AuditLogsUpdateManyMutationInput, Prisma.AuditLogsUncheckedUpdateManyInput>;
    where?: Prisma.AuditLogsWhereInput;
    limit?: number;
};
export type AuditLogsUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AuditLogsSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.AuditLogsOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.AuditLogsUpdateManyMutationInput, Prisma.AuditLogsUncheckedUpdateManyInput>;
    where?: Prisma.AuditLogsWhereInput;
    limit?: number;
    include?: Prisma.AuditLogsIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type AuditLogsUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AuditLogsSelect<ExtArgs> | null;
    omit?: Prisma.AuditLogsOmit<ExtArgs> | null;
    include?: Prisma.AuditLogsInclude<ExtArgs> | null;
    where: Prisma.AuditLogsWhereUniqueInput;
    create: Prisma.XOR<Prisma.AuditLogsCreateInput, Prisma.AuditLogsUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.AuditLogsUpdateInput, Prisma.AuditLogsUncheckedUpdateInput>;
};
export type AuditLogsDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AuditLogsSelect<ExtArgs> | null;
    omit?: Prisma.AuditLogsOmit<ExtArgs> | null;
    include?: Prisma.AuditLogsInclude<ExtArgs> | null;
    where: Prisma.AuditLogsWhereUniqueInput;
};
export type AuditLogsDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AuditLogsWhereInput;
    limit?: number;
};
export type AuditLogs$actor_user_id_relationArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UsersSelect<ExtArgs> | null;
    omit?: Prisma.UsersOmit<ExtArgs> | null;
    include?: Prisma.UsersInclude<ExtArgs> | null;
    where?: Prisma.UsersWhereInput;
};
export type AuditLogsDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AuditLogsSelect<ExtArgs> | null;
    omit?: Prisma.AuditLogsOmit<ExtArgs> | null;
    include?: Prisma.AuditLogsInclude<ExtArgs> | null;
};
