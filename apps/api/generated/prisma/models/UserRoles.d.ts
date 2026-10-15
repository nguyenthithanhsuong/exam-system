import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type UserRolesModel = runtime.Types.Result.DefaultSelection<Prisma.$UserRolesPayload>;
export type AggregateUserRoles = {
    _count: UserRolesCountAggregateOutputType | null;
    _min: UserRolesMinAggregateOutputType | null;
    _max: UserRolesMaxAggregateOutputType | null;
};
export type UserRolesMinAggregateOutputType = {
    user_id: string | null;
    role_id: string | null;
};
export type UserRolesMaxAggregateOutputType = {
    user_id: string | null;
    role_id: string | null;
};
export type UserRolesCountAggregateOutputType = {
    user_id: number;
    role_id: number;
    _all: number;
};
export type UserRolesMinAggregateInputType = {
    user_id?: true;
    role_id?: true;
};
export type UserRolesMaxAggregateInputType = {
    user_id?: true;
    role_id?: true;
};
export type UserRolesCountAggregateInputType = {
    user_id?: true;
    role_id?: true;
    _all?: true;
};
export type UserRolesAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.UserRolesWhereInput;
    orderBy?: Prisma.UserRolesOrderByWithRelationInput | Prisma.UserRolesOrderByWithRelationInput[];
    cursor?: Prisma.UserRolesWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | UserRolesCountAggregateInputType;
    _min?: UserRolesMinAggregateInputType;
    _max?: UserRolesMaxAggregateInputType;
};
export type GetUserRolesAggregateType<T extends UserRolesAggregateArgs> = {
    [P in keyof T & keyof AggregateUserRoles]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateUserRoles[P]> : Prisma.GetScalarType<T[P], AggregateUserRoles[P]>;
};
export type UserRolesGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.UserRolesWhereInput;
    orderBy?: Prisma.UserRolesOrderByWithAggregationInput | Prisma.UserRolesOrderByWithAggregationInput[];
    by: Prisma.UserRolesScalarFieldEnum[] | Prisma.UserRolesScalarFieldEnum;
    having?: Prisma.UserRolesScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: UserRolesCountAggregateInputType | true;
    _min?: UserRolesMinAggregateInputType;
    _max?: UserRolesMaxAggregateInputType;
};
export type UserRolesGroupByOutputType = {
    user_id: string;
    role_id: string;
    _count: UserRolesCountAggregateOutputType | null;
    _min: UserRolesMinAggregateOutputType | null;
    _max: UserRolesMaxAggregateOutputType | null;
};
export type GetUserRolesGroupByPayload<T extends UserRolesGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<UserRolesGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof UserRolesGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], UserRolesGroupByOutputType[P]> : Prisma.GetScalarType<T[P], UserRolesGroupByOutputType[P]>;
}>>;
export type UserRolesWhereInput = {
    AND?: Prisma.UserRolesWhereInput | Prisma.UserRolesWhereInput[];
    OR?: Prisma.UserRolesWhereInput[];
    NOT?: Prisma.UserRolesWhereInput | Prisma.UserRolesWhereInput[];
    user_id?: Prisma.UuidFilter<"UserRoles"> | string;
    role_id?: Prisma.UuidFilter<"UserRoles"> | string;
    user_id_relation?: Prisma.XOR<Prisma.UsersScalarRelationFilter, Prisma.UsersWhereInput>;
    role_id_relation?: Prisma.XOR<Prisma.RolesScalarRelationFilter, Prisma.RolesWhereInput>;
};
export type UserRolesOrderByWithRelationInput = {
    user_id?: Prisma.SortOrder;
    role_id?: Prisma.SortOrder;
    user_id_relation?: Prisma.UsersOrderByWithRelationInput;
    role_id_relation?: Prisma.RolesOrderByWithRelationInput;
};
export type UserRolesWhereUniqueInput = Prisma.AtLeast<{
    user_id_role_id?: Prisma.UserRolesUser_idRole_idCompoundUniqueInput;
    AND?: Prisma.UserRolesWhereInput | Prisma.UserRolesWhereInput[];
    OR?: Prisma.UserRolesWhereInput[];
    NOT?: Prisma.UserRolesWhereInput | Prisma.UserRolesWhereInput[];
    user_id?: Prisma.UuidFilter<"UserRoles"> | string;
    role_id?: Prisma.UuidFilter<"UserRoles"> | string;
    user_id_relation?: Prisma.XOR<Prisma.UsersScalarRelationFilter, Prisma.UsersWhereInput>;
    role_id_relation?: Prisma.XOR<Prisma.RolesScalarRelationFilter, Prisma.RolesWhereInput>;
}, "user_id_role_id">;
export type UserRolesOrderByWithAggregationInput = {
    user_id?: Prisma.SortOrder;
    role_id?: Prisma.SortOrder;
    _count?: Prisma.UserRolesCountOrderByAggregateInput;
    _max?: Prisma.UserRolesMaxOrderByAggregateInput;
    _min?: Prisma.UserRolesMinOrderByAggregateInput;
};
export type UserRolesScalarWhereWithAggregatesInput = {
    AND?: Prisma.UserRolesScalarWhereWithAggregatesInput | Prisma.UserRolesScalarWhereWithAggregatesInput[];
    OR?: Prisma.UserRolesScalarWhereWithAggregatesInput[];
    NOT?: Prisma.UserRolesScalarWhereWithAggregatesInput | Prisma.UserRolesScalarWhereWithAggregatesInput[];
    user_id?: Prisma.UuidWithAggregatesFilter<"UserRoles"> | string;
    role_id?: Prisma.UuidWithAggregatesFilter<"UserRoles"> | string;
};
export type UserRolesCreateInput = {
    user_id_relation: Prisma.UsersCreateNestedOneWithoutUser_roles_user_id_relInput;
    role_id_relation: Prisma.RolesCreateNestedOneWithoutUser_roles_role_id_relInput;
};
export type UserRolesUncheckedCreateInput = {
    user_id: string;
    role_id: string;
};
export type UserRolesUpdateInput = {
    user_id_relation?: Prisma.UsersUpdateOneRequiredWithoutUser_roles_user_id_relNestedInput;
    role_id_relation?: Prisma.RolesUpdateOneRequiredWithoutUser_roles_role_id_relNestedInput;
};
export type UserRolesUncheckedUpdateInput = {
    user_id?: Prisma.StringFieldUpdateOperationsInput | string;
    role_id?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type UserRolesCreateManyInput = {
    user_id: string;
    role_id: string;
};
export type UserRolesUpdateManyMutationInput = {};
export type UserRolesUncheckedUpdateManyInput = {
    user_id?: Prisma.StringFieldUpdateOperationsInput | string;
    role_id?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type UserRolesListRelationFilter = {
    every?: Prisma.UserRolesWhereInput;
    some?: Prisma.UserRolesWhereInput;
    none?: Prisma.UserRolesWhereInput;
};
export type UserRolesOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type UserRolesUser_idRole_idCompoundUniqueInput = {
    user_id: string;
    role_id: string;
};
export type UserRolesCountOrderByAggregateInput = {
    user_id?: Prisma.SortOrder;
    role_id?: Prisma.SortOrder;
};
export type UserRolesMaxOrderByAggregateInput = {
    user_id?: Prisma.SortOrder;
    role_id?: Prisma.SortOrder;
};
export type UserRolesMinOrderByAggregateInput = {
    user_id?: Prisma.SortOrder;
    role_id?: Prisma.SortOrder;
};
export type UserRolesCreateNestedManyWithoutUser_id_relationInput = {
    create?: Prisma.XOR<Prisma.UserRolesCreateWithoutUser_id_relationInput, Prisma.UserRolesUncheckedCreateWithoutUser_id_relationInput> | Prisma.UserRolesCreateWithoutUser_id_relationInput[] | Prisma.UserRolesUncheckedCreateWithoutUser_id_relationInput[];
    connectOrCreate?: Prisma.UserRolesCreateOrConnectWithoutUser_id_relationInput | Prisma.UserRolesCreateOrConnectWithoutUser_id_relationInput[];
    createMany?: Prisma.UserRolesCreateManyUser_id_relationInputEnvelope;
    connect?: Prisma.UserRolesWhereUniqueInput | Prisma.UserRolesWhereUniqueInput[];
};
export type UserRolesUncheckedCreateNestedManyWithoutUser_id_relationInput = {
    create?: Prisma.XOR<Prisma.UserRolesCreateWithoutUser_id_relationInput, Prisma.UserRolesUncheckedCreateWithoutUser_id_relationInput> | Prisma.UserRolesCreateWithoutUser_id_relationInput[] | Prisma.UserRolesUncheckedCreateWithoutUser_id_relationInput[];
    connectOrCreate?: Prisma.UserRolesCreateOrConnectWithoutUser_id_relationInput | Prisma.UserRolesCreateOrConnectWithoutUser_id_relationInput[];
    createMany?: Prisma.UserRolesCreateManyUser_id_relationInputEnvelope;
    connect?: Prisma.UserRolesWhereUniqueInput | Prisma.UserRolesWhereUniqueInput[];
};
export type UserRolesUpdateManyWithoutUser_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.UserRolesCreateWithoutUser_id_relationInput, Prisma.UserRolesUncheckedCreateWithoutUser_id_relationInput> | Prisma.UserRolesCreateWithoutUser_id_relationInput[] | Prisma.UserRolesUncheckedCreateWithoutUser_id_relationInput[];
    connectOrCreate?: Prisma.UserRolesCreateOrConnectWithoutUser_id_relationInput | Prisma.UserRolesCreateOrConnectWithoutUser_id_relationInput[];
    upsert?: Prisma.UserRolesUpsertWithWhereUniqueWithoutUser_id_relationInput | Prisma.UserRolesUpsertWithWhereUniqueWithoutUser_id_relationInput[];
    createMany?: Prisma.UserRolesCreateManyUser_id_relationInputEnvelope;
    set?: Prisma.UserRolesWhereUniqueInput | Prisma.UserRolesWhereUniqueInput[];
    disconnect?: Prisma.UserRolesWhereUniqueInput | Prisma.UserRolesWhereUniqueInput[];
    delete?: Prisma.UserRolesWhereUniqueInput | Prisma.UserRolesWhereUniqueInput[];
    connect?: Prisma.UserRolesWhereUniqueInput | Prisma.UserRolesWhereUniqueInput[];
    update?: Prisma.UserRolesUpdateWithWhereUniqueWithoutUser_id_relationInput | Prisma.UserRolesUpdateWithWhereUniqueWithoutUser_id_relationInput[];
    updateMany?: Prisma.UserRolesUpdateManyWithWhereWithoutUser_id_relationInput | Prisma.UserRolesUpdateManyWithWhereWithoutUser_id_relationInput[];
    deleteMany?: Prisma.UserRolesScalarWhereInput | Prisma.UserRolesScalarWhereInput[];
};
export type UserRolesUncheckedUpdateManyWithoutUser_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.UserRolesCreateWithoutUser_id_relationInput, Prisma.UserRolesUncheckedCreateWithoutUser_id_relationInput> | Prisma.UserRolesCreateWithoutUser_id_relationInput[] | Prisma.UserRolesUncheckedCreateWithoutUser_id_relationInput[];
    connectOrCreate?: Prisma.UserRolesCreateOrConnectWithoutUser_id_relationInput | Prisma.UserRolesCreateOrConnectWithoutUser_id_relationInput[];
    upsert?: Prisma.UserRolesUpsertWithWhereUniqueWithoutUser_id_relationInput | Prisma.UserRolesUpsertWithWhereUniqueWithoutUser_id_relationInput[];
    createMany?: Prisma.UserRolesCreateManyUser_id_relationInputEnvelope;
    set?: Prisma.UserRolesWhereUniqueInput | Prisma.UserRolesWhereUniqueInput[];
    disconnect?: Prisma.UserRolesWhereUniqueInput | Prisma.UserRolesWhereUniqueInput[];
    delete?: Prisma.UserRolesWhereUniqueInput | Prisma.UserRolesWhereUniqueInput[];
    connect?: Prisma.UserRolesWhereUniqueInput | Prisma.UserRolesWhereUniqueInput[];
    update?: Prisma.UserRolesUpdateWithWhereUniqueWithoutUser_id_relationInput | Prisma.UserRolesUpdateWithWhereUniqueWithoutUser_id_relationInput[];
    updateMany?: Prisma.UserRolesUpdateManyWithWhereWithoutUser_id_relationInput | Prisma.UserRolesUpdateManyWithWhereWithoutUser_id_relationInput[];
    deleteMany?: Prisma.UserRolesScalarWhereInput | Prisma.UserRolesScalarWhereInput[];
};
export type UserRolesCreateNestedManyWithoutRole_id_relationInput = {
    create?: Prisma.XOR<Prisma.UserRolesCreateWithoutRole_id_relationInput, Prisma.UserRolesUncheckedCreateWithoutRole_id_relationInput> | Prisma.UserRolesCreateWithoutRole_id_relationInput[] | Prisma.UserRolesUncheckedCreateWithoutRole_id_relationInput[];
    connectOrCreate?: Prisma.UserRolesCreateOrConnectWithoutRole_id_relationInput | Prisma.UserRolesCreateOrConnectWithoutRole_id_relationInput[];
    createMany?: Prisma.UserRolesCreateManyRole_id_relationInputEnvelope;
    connect?: Prisma.UserRolesWhereUniqueInput | Prisma.UserRolesWhereUniqueInput[];
};
export type UserRolesUncheckedCreateNestedManyWithoutRole_id_relationInput = {
    create?: Prisma.XOR<Prisma.UserRolesCreateWithoutRole_id_relationInput, Prisma.UserRolesUncheckedCreateWithoutRole_id_relationInput> | Prisma.UserRolesCreateWithoutRole_id_relationInput[] | Prisma.UserRolesUncheckedCreateWithoutRole_id_relationInput[];
    connectOrCreate?: Prisma.UserRolesCreateOrConnectWithoutRole_id_relationInput | Prisma.UserRolesCreateOrConnectWithoutRole_id_relationInput[];
    createMany?: Prisma.UserRolesCreateManyRole_id_relationInputEnvelope;
    connect?: Prisma.UserRolesWhereUniqueInput | Prisma.UserRolesWhereUniqueInput[];
};
export type UserRolesUpdateManyWithoutRole_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.UserRolesCreateWithoutRole_id_relationInput, Prisma.UserRolesUncheckedCreateWithoutRole_id_relationInput> | Prisma.UserRolesCreateWithoutRole_id_relationInput[] | Prisma.UserRolesUncheckedCreateWithoutRole_id_relationInput[];
    connectOrCreate?: Prisma.UserRolesCreateOrConnectWithoutRole_id_relationInput | Prisma.UserRolesCreateOrConnectWithoutRole_id_relationInput[];
    upsert?: Prisma.UserRolesUpsertWithWhereUniqueWithoutRole_id_relationInput | Prisma.UserRolesUpsertWithWhereUniqueWithoutRole_id_relationInput[];
    createMany?: Prisma.UserRolesCreateManyRole_id_relationInputEnvelope;
    set?: Prisma.UserRolesWhereUniqueInput | Prisma.UserRolesWhereUniqueInput[];
    disconnect?: Prisma.UserRolesWhereUniqueInput | Prisma.UserRolesWhereUniqueInput[];
    delete?: Prisma.UserRolesWhereUniqueInput | Prisma.UserRolesWhereUniqueInput[];
    connect?: Prisma.UserRolesWhereUniqueInput | Prisma.UserRolesWhereUniqueInput[];
    update?: Prisma.UserRolesUpdateWithWhereUniqueWithoutRole_id_relationInput | Prisma.UserRolesUpdateWithWhereUniqueWithoutRole_id_relationInput[];
    updateMany?: Prisma.UserRolesUpdateManyWithWhereWithoutRole_id_relationInput | Prisma.UserRolesUpdateManyWithWhereWithoutRole_id_relationInput[];
    deleteMany?: Prisma.UserRolesScalarWhereInput | Prisma.UserRolesScalarWhereInput[];
};
export type UserRolesUncheckedUpdateManyWithoutRole_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.UserRolesCreateWithoutRole_id_relationInput, Prisma.UserRolesUncheckedCreateWithoutRole_id_relationInput> | Prisma.UserRolesCreateWithoutRole_id_relationInput[] | Prisma.UserRolesUncheckedCreateWithoutRole_id_relationInput[];
    connectOrCreate?: Prisma.UserRolesCreateOrConnectWithoutRole_id_relationInput | Prisma.UserRolesCreateOrConnectWithoutRole_id_relationInput[];
    upsert?: Prisma.UserRolesUpsertWithWhereUniqueWithoutRole_id_relationInput | Prisma.UserRolesUpsertWithWhereUniqueWithoutRole_id_relationInput[];
    createMany?: Prisma.UserRolesCreateManyRole_id_relationInputEnvelope;
    set?: Prisma.UserRolesWhereUniqueInput | Prisma.UserRolesWhereUniqueInput[];
    disconnect?: Prisma.UserRolesWhereUniqueInput | Prisma.UserRolesWhereUniqueInput[];
    delete?: Prisma.UserRolesWhereUniqueInput | Prisma.UserRolesWhereUniqueInput[];
    connect?: Prisma.UserRolesWhereUniqueInput | Prisma.UserRolesWhereUniqueInput[];
    update?: Prisma.UserRolesUpdateWithWhereUniqueWithoutRole_id_relationInput | Prisma.UserRolesUpdateWithWhereUniqueWithoutRole_id_relationInput[];
    updateMany?: Prisma.UserRolesUpdateManyWithWhereWithoutRole_id_relationInput | Prisma.UserRolesUpdateManyWithWhereWithoutRole_id_relationInput[];
    deleteMany?: Prisma.UserRolesScalarWhereInput | Prisma.UserRolesScalarWhereInput[];
};
export type UserRolesCreateWithoutUser_id_relationInput = {
    role_id_relation: Prisma.RolesCreateNestedOneWithoutUser_roles_role_id_relInput;
};
export type UserRolesUncheckedCreateWithoutUser_id_relationInput = {
    role_id: string;
};
export type UserRolesCreateOrConnectWithoutUser_id_relationInput = {
    where: Prisma.UserRolesWhereUniqueInput;
    create: Prisma.XOR<Prisma.UserRolesCreateWithoutUser_id_relationInput, Prisma.UserRolesUncheckedCreateWithoutUser_id_relationInput>;
};
export type UserRolesCreateManyUser_id_relationInputEnvelope = {
    data: Prisma.UserRolesCreateManyUser_id_relationInput | Prisma.UserRolesCreateManyUser_id_relationInput[];
    skipDuplicates?: boolean;
};
export type UserRolesUpsertWithWhereUniqueWithoutUser_id_relationInput = {
    where: Prisma.UserRolesWhereUniqueInput;
    update: Prisma.XOR<Prisma.UserRolesUpdateWithoutUser_id_relationInput, Prisma.UserRolesUncheckedUpdateWithoutUser_id_relationInput>;
    create: Prisma.XOR<Prisma.UserRolesCreateWithoutUser_id_relationInput, Prisma.UserRolesUncheckedCreateWithoutUser_id_relationInput>;
};
export type UserRolesUpdateWithWhereUniqueWithoutUser_id_relationInput = {
    where: Prisma.UserRolesWhereUniqueInput;
    data: Prisma.XOR<Prisma.UserRolesUpdateWithoutUser_id_relationInput, Prisma.UserRolesUncheckedUpdateWithoutUser_id_relationInput>;
};
export type UserRolesUpdateManyWithWhereWithoutUser_id_relationInput = {
    where: Prisma.UserRolesScalarWhereInput;
    data: Prisma.XOR<Prisma.UserRolesUpdateManyMutationInput, Prisma.UserRolesUncheckedUpdateManyWithoutUser_id_relationInput>;
};
export type UserRolesScalarWhereInput = {
    AND?: Prisma.UserRolesScalarWhereInput | Prisma.UserRolesScalarWhereInput[];
    OR?: Prisma.UserRolesScalarWhereInput[];
    NOT?: Prisma.UserRolesScalarWhereInput | Prisma.UserRolesScalarWhereInput[];
    user_id?: Prisma.UuidFilter<"UserRoles"> | string;
    role_id?: Prisma.UuidFilter<"UserRoles"> | string;
};
export type UserRolesCreateWithoutRole_id_relationInput = {
    user_id_relation: Prisma.UsersCreateNestedOneWithoutUser_roles_user_id_relInput;
};
export type UserRolesUncheckedCreateWithoutRole_id_relationInput = {
    user_id: string;
};
export type UserRolesCreateOrConnectWithoutRole_id_relationInput = {
    where: Prisma.UserRolesWhereUniqueInput;
    create: Prisma.XOR<Prisma.UserRolesCreateWithoutRole_id_relationInput, Prisma.UserRolesUncheckedCreateWithoutRole_id_relationInput>;
};
export type UserRolesCreateManyRole_id_relationInputEnvelope = {
    data: Prisma.UserRolesCreateManyRole_id_relationInput | Prisma.UserRolesCreateManyRole_id_relationInput[];
    skipDuplicates?: boolean;
};
export type UserRolesUpsertWithWhereUniqueWithoutRole_id_relationInput = {
    where: Prisma.UserRolesWhereUniqueInput;
    update: Prisma.XOR<Prisma.UserRolesUpdateWithoutRole_id_relationInput, Prisma.UserRolesUncheckedUpdateWithoutRole_id_relationInput>;
    create: Prisma.XOR<Prisma.UserRolesCreateWithoutRole_id_relationInput, Prisma.UserRolesUncheckedCreateWithoutRole_id_relationInput>;
};
export type UserRolesUpdateWithWhereUniqueWithoutRole_id_relationInput = {
    where: Prisma.UserRolesWhereUniqueInput;
    data: Prisma.XOR<Prisma.UserRolesUpdateWithoutRole_id_relationInput, Prisma.UserRolesUncheckedUpdateWithoutRole_id_relationInput>;
};
export type UserRolesUpdateManyWithWhereWithoutRole_id_relationInput = {
    where: Prisma.UserRolesScalarWhereInput;
    data: Prisma.XOR<Prisma.UserRolesUpdateManyMutationInput, Prisma.UserRolesUncheckedUpdateManyWithoutRole_id_relationInput>;
};
export type UserRolesCreateManyUser_id_relationInput = {
    role_id: string;
};
export type UserRolesUpdateWithoutUser_id_relationInput = {
    role_id_relation?: Prisma.RolesUpdateOneRequiredWithoutUser_roles_role_id_relNestedInput;
};
export type UserRolesUncheckedUpdateWithoutUser_id_relationInput = {
    role_id?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type UserRolesUncheckedUpdateManyWithoutUser_id_relationInput = {
    role_id?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type UserRolesCreateManyRole_id_relationInput = {
    user_id: string;
};
export type UserRolesUpdateWithoutRole_id_relationInput = {
    user_id_relation?: Prisma.UsersUpdateOneRequiredWithoutUser_roles_user_id_relNestedInput;
};
export type UserRolesUncheckedUpdateWithoutRole_id_relationInput = {
    user_id?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type UserRolesUncheckedUpdateManyWithoutRole_id_relationInput = {
    user_id?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type UserRolesSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    user_id?: boolean;
    role_id?: boolean;
    user_id_relation?: boolean | Prisma.UsersDefaultArgs<ExtArgs>;
    role_id_relation?: boolean | Prisma.RolesDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["userRoles"]>;
export type UserRolesSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    user_id?: boolean;
    role_id?: boolean;
    user_id_relation?: boolean | Prisma.UsersDefaultArgs<ExtArgs>;
    role_id_relation?: boolean | Prisma.RolesDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["userRoles"]>;
export type UserRolesSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    user_id?: boolean;
    role_id?: boolean;
    user_id_relation?: boolean | Prisma.UsersDefaultArgs<ExtArgs>;
    role_id_relation?: boolean | Prisma.RolesDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["userRoles"]>;
export type UserRolesSelectScalar = {
    user_id?: boolean;
    role_id?: boolean;
};
export type UserRolesOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"user_id" | "role_id", ExtArgs["result"]["userRoles"]>;
export type UserRolesInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    user_id_relation?: boolean | Prisma.UsersDefaultArgs<ExtArgs>;
    role_id_relation?: boolean | Prisma.RolesDefaultArgs<ExtArgs>;
};
export type UserRolesIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    user_id_relation?: boolean | Prisma.UsersDefaultArgs<ExtArgs>;
    role_id_relation?: boolean | Prisma.RolesDefaultArgs<ExtArgs>;
};
export type UserRolesIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    user_id_relation?: boolean | Prisma.UsersDefaultArgs<ExtArgs>;
    role_id_relation?: boolean | Prisma.RolesDefaultArgs<ExtArgs>;
};
export type $UserRolesPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "UserRoles";
    objects: {
        user_id_relation: Prisma.$UsersPayload<ExtArgs>;
        role_id_relation: Prisma.$RolesPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        user_id: string;
        role_id: string;
    }, ExtArgs["result"]["userRoles"]>;
    composites: {};
};
export type UserRolesGetPayload<S extends boolean | null | undefined | UserRolesDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$UserRolesPayload, S>;
export type UserRolesCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<UserRolesFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: UserRolesCountAggregateInputType | true;
};
export interface UserRolesDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['UserRoles'];
        meta: {
            name: 'UserRoles';
        };
    };
    findUnique<T extends UserRolesFindUniqueArgs>(args: Prisma.SelectSubset<T, UserRolesFindUniqueArgs<ExtArgs>>): Prisma.Prisma__UserRolesClient<runtime.Types.Result.GetResult<Prisma.$UserRolesPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends UserRolesFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, UserRolesFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__UserRolesClient<runtime.Types.Result.GetResult<Prisma.$UserRolesPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends UserRolesFindFirstArgs>(args?: Prisma.SelectSubset<T, UserRolesFindFirstArgs<ExtArgs>>): Prisma.Prisma__UserRolesClient<runtime.Types.Result.GetResult<Prisma.$UserRolesPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends UserRolesFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, UserRolesFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__UserRolesClient<runtime.Types.Result.GetResult<Prisma.$UserRolesPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends UserRolesFindManyArgs>(args?: Prisma.SelectSubset<T, UserRolesFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$UserRolesPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends UserRolesCreateArgs>(args: Prisma.SelectSubset<T, UserRolesCreateArgs<ExtArgs>>): Prisma.Prisma__UserRolesClient<runtime.Types.Result.GetResult<Prisma.$UserRolesPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends UserRolesCreateManyArgs>(args?: Prisma.SelectSubset<T, UserRolesCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends UserRolesCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, UserRolesCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$UserRolesPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends UserRolesDeleteArgs>(args: Prisma.SelectSubset<T, UserRolesDeleteArgs<ExtArgs>>): Prisma.Prisma__UserRolesClient<runtime.Types.Result.GetResult<Prisma.$UserRolesPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends UserRolesUpdateArgs>(args: Prisma.SelectSubset<T, UserRolesUpdateArgs<ExtArgs>>): Prisma.Prisma__UserRolesClient<runtime.Types.Result.GetResult<Prisma.$UserRolesPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends UserRolesDeleteManyArgs>(args?: Prisma.SelectSubset<T, UserRolesDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends UserRolesUpdateManyArgs>(args: Prisma.SelectSubset<T, UserRolesUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends UserRolesUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, UserRolesUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$UserRolesPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends UserRolesUpsertArgs>(args: Prisma.SelectSubset<T, UserRolesUpsertArgs<ExtArgs>>): Prisma.Prisma__UserRolesClient<runtime.Types.Result.GetResult<Prisma.$UserRolesPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends UserRolesCountArgs>(args?: Prisma.Subset<T, UserRolesCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], UserRolesCountAggregateOutputType> : number>;
    aggregate<T extends UserRolesAggregateArgs>(args: Prisma.Subset<T, UserRolesAggregateArgs>): Prisma.PrismaPromise<GetUserRolesAggregateType<T>>;
    groupBy<T extends UserRolesGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: UserRolesGroupByArgs['orderBy'];
    } : {
        orderBy?: UserRolesGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, UserRolesGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUserRolesGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: UserRolesFieldRefs;
}
export interface Prisma__UserRolesClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    user_id_relation<T extends Prisma.UsersDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.UsersDefaultArgs<ExtArgs>>): Prisma.Prisma__UsersClient<runtime.Types.Result.GetResult<Prisma.$UsersPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    role_id_relation<T extends Prisma.RolesDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.RolesDefaultArgs<ExtArgs>>): Prisma.Prisma__RolesClient<runtime.Types.Result.GetResult<Prisma.$RolesPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface UserRolesFieldRefs {
    readonly user_id: Prisma.FieldRef<"UserRoles", 'String'>;
    readonly role_id: Prisma.FieldRef<"UserRoles", 'String'>;
}
export type UserRolesFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UserRolesSelect<ExtArgs> | null;
    omit?: Prisma.UserRolesOmit<ExtArgs> | null;
    include?: Prisma.UserRolesInclude<ExtArgs> | null;
    where: Prisma.UserRolesWhereUniqueInput;
};
export type UserRolesFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UserRolesSelect<ExtArgs> | null;
    omit?: Prisma.UserRolesOmit<ExtArgs> | null;
    include?: Prisma.UserRolesInclude<ExtArgs> | null;
    where: Prisma.UserRolesWhereUniqueInput;
};
export type UserRolesFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UserRolesSelect<ExtArgs> | null;
    omit?: Prisma.UserRolesOmit<ExtArgs> | null;
    include?: Prisma.UserRolesInclude<ExtArgs> | null;
    where?: Prisma.UserRolesWhereInput;
    orderBy?: Prisma.UserRolesOrderByWithRelationInput | Prisma.UserRolesOrderByWithRelationInput[];
    cursor?: Prisma.UserRolesWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.UserRolesScalarFieldEnum | Prisma.UserRolesScalarFieldEnum[];
};
export type UserRolesFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UserRolesSelect<ExtArgs> | null;
    omit?: Prisma.UserRolesOmit<ExtArgs> | null;
    include?: Prisma.UserRolesInclude<ExtArgs> | null;
    where?: Prisma.UserRolesWhereInput;
    orderBy?: Prisma.UserRolesOrderByWithRelationInput | Prisma.UserRolesOrderByWithRelationInput[];
    cursor?: Prisma.UserRolesWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.UserRolesScalarFieldEnum | Prisma.UserRolesScalarFieldEnum[];
};
export type UserRolesFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UserRolesSelect<ExtArgs> | null;
    omit?: Prisma.UserRolesOmit<ExtArgs> | null;
    include?: Prisma.UserRolesInclude<ExtArgs> | null;
    where?: Prisma.UserRolesWhereInput;
    orderBy?: Prisma.UserRolesOrderByWithRelationInput | Prisma.UserRolesOrderByWithRelationInput[];
    cursor?: Prisma.UserRolesWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.UserRolesScalarFieldEnum | Prisma.UserRolesScalarFieldEnum[];
};
export type UserRolesCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UserRolesSelect<ExtArgs> | null;
    omit?: Prisma.UserRolesOmit<ExtArgs> | null;
    include?: Prisma.UserRolesInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.UserRolesCreateInput, Prisma.UserRolesUncheckedCreateInput>;
};
export type UserRolesCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.UserRolesCreateManyInput | Prisma.UserRolesCreateManyInput[];
    skipDuplicates?: boolean;
};
export type UserRolesCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UserRolesSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.UserRolesOmit<ExtArgs> | null;
    data: Prisma.UserRolesCreateManyInput | Prisma.UserRolesCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.UserRolesIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type UserRolesUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UserRolesSelect<ExtArgs> | null;
    omit?: Prisma.UserRolesOmit<ExtArgs> | null;
    include?: Prisma.UserRolesInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.UserRolesUpdateInput, Prisma.UserRolesUncheckedUpdateInput>;
    where: Prisma.UserRolesWhereUniqueInput;
};
export type UserRolesUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.UserRolesUpdateManyMutationInput, Prisma.UserRolesUncheckedUpdateManyInput>;
    where?: Prisma.UserRolesWhereInput;
    limit?: number;
};
export type UserRolesUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UserRolesSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.UserRolesOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.UserRolesUpdateManyMutationInput, Prisma.UserRolesUncheckedUpdateManyInput>;
    where?: Prisma.UserRolesWhereInput;
    limit?: number;
    include?: Prisma.UserRolesIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type UserRolesUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UserRolesSelect<ExtArgs> | null;
    omit?: Prisma.UserRolesOmit<ExtArgs> | null;
    include?: Prisma.UserRolesInclude<ExtArgs> | null;
    where: Prisma.UserRolesWhereUniqueInput;
    create: Prisma.XOR<Prisma.UserRolesCreateInput, Prisma.UserRolesUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.UserRolesUpdateInput, Prisma.UserRolesUncheckedUpdateInput>;
};
export type UserRolesDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UserRolesSelect<ExtArgs> | null;
    omit?: Prisma.UserRolesOmit<ExtArgs> | null;
    include?: Prisma.UserRolesInclude<ExtArgs> | null;
    where: Prisma.UserRolesWhereUniqueInput;
};
export type UserRolesDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.UserRolesWhereInput;
    limit?: number;
};
export type UserRolesDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UserRolesSelect<ExtArgs> | null;
    omit?: Prisma.UserRolesOmit<ExtArgs> | null;
    include?: Prisma.UserRolesInclude<ExtArgs> | null;
};
