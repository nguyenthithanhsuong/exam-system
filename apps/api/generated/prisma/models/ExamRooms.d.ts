import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type ExamRoomsModel = runtime.Types.Result.DefaultSelection<Prisma.$ExamRoomsPayload>;
export type AggregateExamRooms = {
    _count: ExamRoomsCountAggregateOutputType | null;
    _avg: ExamRoomsAvgAggregateOutputType | null;
    _sum: ExamRoomsSumAggregateOutputType | null;
    _min: ExamRoomsMinAggregateOutputType | null;
    _max: ExamRoomsMaxAggregateOutputType | null;
};
export type ExamRoomsAvgAggregateOutputType = {
    capacity: number | null;
};
export type ExamRoomsSumAggregateOutputType = {
    capacity: number | null;
};
export type ExamRoomsMinAggregateOutputType = {
    id: string | null;
    code: string | null;
    name: string | null;
    location: string | null;
    capacity: number | null;
    status: string | null;
};
export type ExamRoomsMaxAggregateOutputType = {
    id: string | null;
    code: string | null;
    name: string | null;
    location: string | null;
    capacity: number | null;
    status: string | null;
};
export type ExamRoomsCountAggregateOutputType = {
    id: number;
    code: number;
    name: number;
    location: number;
    capacity: number;
    status: number;
    _all: number;
};
export type ExamRoomsAvgAggregateInputType = {
    capacity?: true;
};
export type ExamRoomsSumAggregateInputType = {
    capacity?: true;
};
export type ExamRoomsMinAggregateInputType = {
    id?: true;
    code?: true;
    name?: true;
    location?: true;
    capacity?: true;
    status?: true;
};
export type ExamRoomsMaxAggregateInputType = {
    id?: true;
    code?: true;
    name?: true;
    location?: true;
    capacity?: true;
    status?: true;
};
export type ExamRoomsCountAggregateInputType = {
    id?: true;
    code?: true;
    name?: true;
    location?: true;
    capacity?: true;
    status?: true;
    _all?: true;
};
export type ExamRoomsAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ExamRoomsWhereInput;
    orderBy?: Prisma.ExamRoomsOrderByWithRelationInput | Prisma.ExamRoomsOrderByWithRelationInput[];
    cursor?: Prisma.ExamRoomsWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | ExamRoomsCountAggregateInputType;
    _avg?: ExamRoomsAvgAggregateInputType;
    _sum?: ExamRoomsSumAggregateInputType;
    _min?: ExamRoomsMinAggregateInputType;
    _max?: ExamRoomsMaxAggregateInputType;
};
export type GetExamRoomsAggregateType<T extends ExamRoomsAggregateArgs> = {
    [P in keyof T & keyof AggregateExamRooms]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateExamRooms[P]> : Prisma.GetScalarType<T[P], AggregateExamRooms[P]>;
};
export type ExamRoomsGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ExamRoomsWhereInput;
    orderBy?: Prisma.ExamRoomsOrderByWithAggregationInput | Prisma.ExamRoomsOrderByWithAggregationInput[];
    by: Prisma.ExamRoomsScalarFieldEnum[] | Prisma.ExamRoomsScalarFieldEnum;
    having?: Prisma.ExamRoomsScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: ExamRoomsCountAggregateInputType | true;
    _avg?: ExamRoomsAvgAggregateInputType;
    _sum?: ExamRoomsSumAggregateInputType;
    _min?: ExamRoomsMinAggregateInputType;
    _max?: ExamRoomsMaxAggregateInputType;
};
export type ExamRoomsGroupByOutputType = {
    id: string;
    code: string;
    name: string;
    location: string | null;
    capacity: number | null;
    status: string;
    _count: ExamRoomsCountAggregateOutputType | null;
    _avg: ExamRoomsAvgAggregateOutputType | null;
    _sum: ExamRoomsSumAggregateOutputType | null;
    _min: ExamRoomsMinAggregateOutputType | null;
    _max: ExamRoomsMaxAggregateOutputType | null;
};
export type GetExamRoomsGroupByPayload<T extends ExamRoomsGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<ExamRoomsGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof ExamRoomsGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], ExamRoomsGroupByOutputType[P]> : Prisma.GetScalarType<T[P], ExamRoomsGroupByOutputType[P]>;
}>>;
export type ExamRoomsWhereInput = {
    AND?: Prisma.ExamRoomsWhereInput | Prisma.ExamRoomsWhereInput[];
    OR?: Prisma.ExamRoomsWhereInput[];
    NOT?: Prisma.ExamRoomsWhereInput | Prisma.ExamRoomsWhereInput[];
    id?: Prisma.UuidFilter<"ExamRooms"> | string;
    code?: Prisma.StringFilter<"ExamRooms"> | string;
    name?: Prisma.StringFilter<"ExamRooms"> | string;
    location?: Prisma.StringNullableFilter<"ExamRooms"> | string | null;
    capacity?: Prisma.IntNullableFilter<"ExamRooms"> | number | null;
    status?: Prisma.StringFilter<"ExamRooms"> | string;
    session_rooms_room_id_rel?: Prisma.SessionRoomsListRelationFilter;
};
export type ExamRoomsOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    location?: Prisma.SortOrderInput | Prisma.SortOrder;
    capacity?: Prisma.SortOrderInput | Prisma.SortOrder;
    status?: Prisma.SortOrder;
    session_rooms_room_id_rel?: Prisma.SessionRoomsOrderByRelationAggregateInput;
};
export type ExamRoomsWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    code?: string;
    AND?: Prisma.ExamRoomsWhereInput | Prisma.ExamRoomsWhereInput[];
    OR?: Prisma.ExamRoomsWhereInput[];
    NOT?: Prisma.ExamRoomsWhereInput | Prisma.ExamRoomsWhereInput[];
    name?: Prisma.StringFilter<"ExamRooms"> | string;
    location?: Prisma.StringNullableFilter<"ExamRooms"> | string | null;
    capacity?: Prisma.IntNullableFilter<"ExamRooms"> | number | null;
    status?: Prisma.StringFilter<"ExamRooms"> | string;
    session_rooms_room_id_rel?: Prisma.SessionRoomsListRelationFilter;
}, "id" | "code">;
export type ExamRoomsOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    location?: Prisma.SortOrderInput | Prisma.SortOrder;
    capacity?: Prisma.SortOrderInput | Prisma.SortOrder;
    status?: Prisma.SortOrder;
    _count?: Prisma.ExamRoomsCountOrderByAggregateInput;
    _avg?: Prisma.ExamRoomsAvgOrderByAggregateInput;
    _max?: Prisma.ExamRoomsMaxOrderByAggregateInput;
    _min?: Prisma.ExamRoomsMinOrderByAggregateInput;
    _sum?: Prisma.ExamRoomsSumOrderByAggregateInput;
};
export type ExamRoomsScalarWhereWithAggregatesInput = {
    AND?: Prisma.ExamRoomsScalarWhereWithAggregatesInput | Prisma.ExamRoomsScalarWhereWithAggregatesInput[];
    OR?: Prisma.ExamRoomsScalarWhereWithAggregatesInput[];
    NOT?: Prisma.ExamRoomsScalarWhereWithAggregatesInput | Prisma.ExamRoomsScalarWhereWithAggregatesInput[];
    id?: Prisma.UuidWithAggregatesFilter<"ExamRooms"> | string;
    code?: Prisma.StringWithAggregatesFilter<"ExamRooms"> | string;
    name?: Prisma.StringWithAggregatesFilter<"ExamRooms"> | string;
    location?: Prisma.StringNullableWithAggregatesFilter<"ExamRooms"> | string | null;
    capacity?: Prisma.IntNullableWithAggregatesFilter<"ExamRooms"> | number | null;
    status?: Prisma.StringWithAggregatesFilter<"ExamRooms"> | string;
};
export type ExamRoomsCreateInput = {
    id?: string;
    code: string;
    name: string;
    location?: string | null;
    capacity?: number | null;
    status: string;
    session_rooms_room_id_rel?: Prisma.SessionRoomsCreateNestedManyWithoutRoom_id_relationInput;
};
export type ExamRoomsUncheckedCreateInput = {
    id?: string;
    code: string;
    name: string;
    location?: string | null;
    capacity?: number | null;
    status: string;
    session_rooms_room_id_rel?: Prisma.SessionRoomsUncheckedCreateNestedManyWithoutRoom_id_relationInput;
};
export type ExamRoomsUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    location?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    capacity?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    session_rooms_room_id_rel?: Prisma.SessionRoomsUpdateManyWithoutRoom_id_relationNestedInput;
};
export type ExamRoomsUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    location?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    capacity?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    session_rooms_room_id_rel?: Prisma.SessionRoomsUncheckedUpdateManyWithoutRoom_id_relationNestedInput;
};
export type ExamRoomsCreateManyInput = {
    id?: string;
    code: string;
    name: string;
    location?: string | null;
    capacity?: number | null;
    status: string;
};
export type ExamRoomsUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    location?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    capacity?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type ExamRoomsUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    location?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    capacity?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type ExamRoomsCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    location?: Prisma.SortOrder;
    capacity?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
};
export type ExamRoomsAvgOrderByAggregateInput = {
    capacity?: Prisma.SortOrder;
};
export type ExamRoomsMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    location?: Prisma.SortOrder;
    capacity?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
};
export type ExamRoomsMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    location?: Prisma.SortOrder;
    capacity?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
};
export type ExamRoomsSumOrderByAggregateInput = {
    capacity?: Prisma.SortOrder;
};
export type ExamRoomsScalarRelationFilter = {
    is?: Prisma.ExamRoomsWhereInput;
    isNot?: Prisma.ExamRoomsWhereInput;
};
export type ExamRoomsCreateNestedOneWithoutSession_rooms_room_id_relInput = {
    create?: Prisma.XOR<Prisma.ExamRoomsCreateWithoutSession_rooms_room_id_relInput, Prisma.ExamRoomsUncheckedCreateWithoutSession_rooms_room_id_relInput>;
    connectOrCreate?: Prisma.ExamRoomsCreateOrConnectWithoutSession_rooms_room_id_relInput;
    connect?: Prisma.ExamRoomsWhereUniqueInput;
};
export type ExamRoomsUpdateOneRequiredWithoutSession_rooms_room_id_relNestedInput = {
    create?: Prisma.XOR<Prisma.ExamRoomsCreateWithoutSession_rooms_room_id_relInput, Prisma.ExamRoomsUncheckedCreateWithoutSession_rooms_room_id_relInput>;
    connectOrCreate?: Prisma.ExamRoomsCreateOrConnectWithoutSession_rooms_room_id_relInput;
    upsert?: Prisma.ExamRoomsUpsertWithoutSession_rooms_room_id_relInput;
    connect?: Prisma.ExamRoomsWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.ExamRoomsUpdateToOneWithWhereWithoutSession_rooms_room_id_relInput, Prisma.ExamRoomsUpdateWithoutSession_rooms_room_id_relInput>, Prisma.ExamRoomsUncheckedUpdateWithoutSession_rooms_room_id_relInput>;
};
export type ExamRoomsCreateWithoutSession_rooms_room_id_relInput = {
    id?: string;
    code: string;
    name: string;
    location?: string | null;
    capacity?: number | null;
    status: string;
};
export type ExamRoomsUncheckedCreateWithoutSession_rooms_room_id_relInput = {
    id?: string;
    code: string;
    name: string;
    location?: string | null;
    capacity?: number | null;
    status: string;
};
export type ExamRoomsCreateOrConnectWithoutSession_rooms_room_id_relInput = {
    where: Prisma.ExamRoomsWhereUniqueInput;
    create: Prisma.XOR<Prisma.ExamRoomsCreateWithoutSession_rooms_room_id_relInput, Prisma.ExamRoomsUncheckedCreateWithoutSession_rooms_room_id_relInput>;
};
export type ExamRoomsUpsertWithoutSession_rooms_room_id_relInput = {
    update: Prisma.XOR<Prisma.ExamRoomsUpdateWithoutSession_rooms_room_id_relInput, Prisma.ExamRoomsUncheckedUpdateWithoutSession_rooms_room_id_relInput>;
    create: Prisma.XOR<Prisma.ExamRoomsCreateWithoutSession_rooms_room_id_relInput, Prisma.ExamRoomsUncheckedCreateWithoutSession_rooms_room_id_relInput>;
    where?: Prisma.ExamRoomsWhereInput;
};
export type ExamRoomsUpdateToOneWithWhereWithoutSession_rooms_room_id_relInput = {
    where?: Prisma.ExamRoomsWhereInput;
    data: Prisma.XOR<Prisma.ExamRoomsUpdateWithoutSession_rooms_room_id_relInput, Prisma.ExamRoomsUncheckedUpdateWithoutSession_rooms_room_id_relInput>;
};
export type ExamRoomsUpdateWithoutSession_rooms_room_id_relInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    location?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    capacity?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type ExamRoomsUncheckedUpdateWithoutSession_rooms_room_id_relInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    location?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    capacity?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type ExamRoomsCountOutputType = {
    session_rooms_room_id_rel: number;
};
export type ExamRoomsCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    session_rooms_room_id_rel?: boolean | ExamRoomsCountOutputTypeCountSession_rooms_room_id_relArgs;
};
export type ExamRoomsCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ExamRoomsCountOutputTypeSelect<ExtArgs> | null;
};
export type ExamRoomsCountOutputTypeCountSession_rooms_room_id_relArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SessionRoomsWhereInput;
};
export type ExamRoomsSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    code?: boolean;
    name?: boolean;
    location?: boolean;
    capacity?: boolean;
    status?: boolean;
    session_rooms_room_id_rel?: boolean | Prisma.ExamRooms$session_rooms_room_id_relArgs<ExtArgs>;
    _count?: boolean | Prisma.ExamRoomsCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["examRooms"]>;
export type ExamRoomsSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    code?: boolean;
    name?: boolean;
    location?: boolean;
    capacity?: boolean;
    status?: boolean;
}, ExtArgs["result"]["examRooms"]>;
export type ExamRoomsSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    code?: boolean;
    name?: boolean;
    location?: boolean;
    capacity?: boolean;
    status?: boolean;
}, ExtArgs["result"]["examRooms"]>;
export type ExamRoomsSelectScalar = {
    id?: boolean;
    code?: boolean;
    name?: boolean;
    location?: boolean;
    capacity?: boolean;
    status?: boolean;
};
export type ExamRoomsOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "code" | "name" | "location" | "capacity" | "status", ExtArgs["result"]["examRooms"]>;
export type ExamRoomsInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    session_rooms_room_id_rel?: boolean | Prisma.ExamRooms$session_rooms_room_id_relArgs<ExtArgs>;
    _count?: boolean | Prisma.ExamRoomsCountOutputTypeDefaultArgs<ExtArgs>;
};
export type ExamRoomsIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type ExamRoomsIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type $ExamRoomsPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "ExamRooms";
    objects: {
        session_rooms_room_id_rel: Prisma.$SessionRoomsPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        code: string;
        name: string;
        location: string | null;
        capacity: number | null;
        status: string;
    }, ExtArgs["result"]["examRooms"]>;
    composites: {};
};
export type ExamRoomsGetPayload<S extends boolean | null | undefined | ExamRoomsDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$ExamRoomsPayload, S>;
export type ExamRoomsCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<ExamRoomsFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: ExamRoomsCountAggregateInputType | true;
};
export interface ExamRoomsDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['ExamRooms'];
        meta: {
            name: 'ExamRooms';
        };
    };
    findUnique<T extends ExamRoomsFindUniqueArgs>(args: Prisma.SelectSubset<T, ExamRoomsFindUniqueArgs<ExtArgs>>): Prisma.Prisma__ExamRoomsClient<runtime.Types.Result.GetResult<Prisma.$ExamRoomsPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends ExamRoomsFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, ExamRoomsFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__ExamRoomsClient<runtime.Types.Result.GetResult<Prisma.$ExamRoomsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends ExamRoomsFindFirstArgs>(args?: Prisma.SelectSubset<T, ExamRoomsFindFirstArgs<ExtArgs>>): Prisma.Prisma__ExamRoomsClient<runtime.Types.Result.GetResult<Prisma.$ExamRoomsPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends ExamRoomsFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, ExamRoomsFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__ExamRoomsClient<runtime.Types.Result.GetResult<Prisma.$ExamRoomsPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends ExamRoomsFindManyArgs>(args?: Prisma.SelectSubset<T, ExamRoomsFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ExamRoomsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends ExamRoomsCreateArgs>(args: Prisma.SelectSubset<T, ExamRoomsCreateArgs<ExtArgs>>): Prisma.Prisma__ExamRoomsClient<runtime.Types.Result.GetResult<Prisma.$ExamRoomsPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends ExamRoomsCreateManyArgs>(args?: Prisma.SelectSubset<T, ExamRoomsCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends ExamRoomsCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, ExamRoomsCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ExamRoomsPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends ExamRoomsDeleteArgs>(args: Prisma.SelectSubset<T, ExamRoomsDeleteArgs<ExtArgs>>): Prisma.Prisma__ExamRoomsClient<runtime.Types.Result.GetResult<Prisma.$ExamRoomsPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends ExamRoomsUpdateArgs>(args: Prisma.SelectSubset<T, ExamRoomsUpdateArgs<ExtArgs>>): Prisma.Prisma__ExamRoomsClient<runtime.Types.Result.GetResult<Prisma.$ExamRoomsPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends ExamRoomsDeleteManyArgs>(args?: Prisma.SelectSubset<T, ExamRoomsDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends ExamRoomsUpdateManyArgs>(args: Prisma.SelectSubset<T, ExamRoomsUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends ExamRoomsUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, ExamRoomsUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ExamRoomsPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends ExamRoomsUpsertArgs>(args: Prisma.SelectSubset<T, ExamRoomsUpsertArgs<ExtArgs>>): Prisma.Prisma__ExamRoomsClient<runtime.Types.Result.GetResult<Prisma.$ExamRoomsPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends ExamRoomsCountArgs>(args?: Prisma.Subset<T, ExamRoomsCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], ExamRoomsCountAggregateOutputType> : number>;
    aggregate<T extends ExamRoomsAggregateArgs>(args: Prisma.Subset<T, ExamRoomsAggregateArgs>): Prisma.PrismaPromise<GetExamRoomsAggregateType<T>>;
    groupBy<T extends ExamRoomsGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: ExamRoomsGroupByArgs['orderBy'];
    } : {
        orderBy?: ExamRoomsGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, ExamRoomsGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetExamRoomsGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: ExamRoomsFieldRefs;
}
export interface Prisma__ExamRoomsClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    session_rooms_room_id_rel<T extends Prisma.ExamRooms$session_rooms_room_id_relArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.ExamRooms$session_rooms_room_id_relArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SessionRoomsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface ExamRoomsFieldRefs {
    readonly id: Prisma.FieldRef<"ExamRooms", 'String'>;
    readonly code: Prisma.FieldRef<"ExamRooms", 'String'>;
    readonly name: Prisma.FieldRef<"ExamRooms", 'String'>;
    readonly location: Prisma.FieldRef<"ExamRooms", 'String'>;
    readonly capacity: Prisma.FieldRef<"ExamRooms", 'Int'>;
    readonly status: Prisma.FieldRef<"ExamRooms", 'String'>;
}
export type ExamRoomsFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ExamRoomsSelect<ExtArgs> | null;
    omit?: Prisma.ExamRoomsOmit<ExtArgs> | null;
    include?: Prisma.ExamRoomsInclude<ExtArgs> | null;
    where: Prisma.ExamRoomsWhereUniqueInput;
};
export type ExamRoomsFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ExamRoomsSelect<ExtArgs> | null;
    omit?: Prisma.ExamRoomsOmit<ExtArgs> | null;
    include?: Prisma.ExamRoomsInclude<ExtArgs> | null;
    where: Prisma.ExamRoomsWhereUniqueInput;
};
export type ExamRoomsFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ExamRoomsSelect<ExtArgs> | null;
    omit?: Prisma.ExamRoomsOmit<ExtArgs> | null;
    include?: Prisma.ExamRoomsInclude<ExtArgs> | null;
    where?: Prisma.ExamRoomsWhereInput;
    orderBy?: Prisma.ExamRoomsOrderByWithRelationInput | Prisma.ExamRoomsOrderByWithRelationInput[];
    cursor?: Prisma.ExamRoomsWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ExamRoomsScalarFieldEnum | Prisma.ExamRoomsScalarFieldEnum[];
};
export type ExamRoomsFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ExamRoomsSelect<ExtArgs> | null;
    omit?: Prisma.ExamRoomsOmit<ExtArgs> | null;
    include?: Prisma.ExamRoomsInclude<ExtArgs> | null;
    where?: Prisma.ExamRoomsWhereInput;
    orderBy?: Prisma.ExamRoomsOrderByWithRelationInput | Prisma.ExamRoomsOrderByWithRelationInput[];
    cursor?: Prisma.ExamRoomsWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ExamRoomsScalarFieldEnum | Prisma.ExamRoomsScalarFieldEnum[];
};
export type ExamRoomsFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ExamRoomsSelect<ExtArgs> | null;
    omit?: Prisma.ExamRoomsOmit<ExtArgs> | null;
    include?: Prisma.ExamRoomsInclude<ExtArgs> | null;
    where?: Prisma.ExamRoomsWhereInput;
    orderBy?: Prisma.ExamRoomsOrderByWithRelationInput | Prisma.ExamRoomsOrderByWithRelationInput[];
    cursor?: Prisma.ExamRoomsWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ExamRoomsScalarFieldEnum | Prisma.ExamRoomsScalarFieldEnum[];
};
export type ExamRoomsCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ExamRoomsSelect<ExtArgs> | null;
    omit?: Prisma.ExamRoomsOmit<ExtArgs> | null;
    include?: Prisma.ExamRoomsInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ExamRoomsCreateInput, Prisma.ExamRoomsUncheckedCreateInput>;
};
export type ExamRoomsCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.ExamRoomsCreateManyInput | Prisma.ExamRoomsCreateManyInput[];
    skipDuplicates?: boolean;
};
export type ExamRoomsCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ExamRoomsSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.ExamRoomsOmit<ExtArgs> | null;
    data: Prisma.ExamRoomsCreateManyInput | Prisma.ExamRoomsCreateManyInput[];
    skipDuplicates?: boolean;
};
export type ExamRoomsUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ExamRoomsSelect<ExtArgs> | null;
    omit?: Prisma.ExamRoomsOmit<ExtArgs> | null;
    include?: Prisma.ExamRoomsInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ExamRoomsUpdateInput, Prisma.ExamRoomsUncheckedUpdateInput>;
    where: Prisma.ExamRoomsWhereUniqueInput;
};
export type ExamRoomsUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.ExamRoomsUpdateManyMutationInput, Prisma.ExamRoomsUncheckedUpdateManyInput>;
    where?: Prisma.ExamRoomsWhereInput;
    limit?: number;
};
export type ExamRoomsUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ExamRoomsSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.ExamRoomsOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ExamRoomsUpdateManyMutationInput, Prisma.ExamRoomsUncheckedUpdateManyInput>;
    where?: Prisma.ExamRoomsWhereInput;
    limit?: number;
};
export type ExamRoomsUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ExamRoomsSelect<ExtArgs> | null;
    omit?: Prisma.ExamRoomsOmit<ExtArgs> | null;
    include?: Prisma.ExamRoomsInclude<ExtArgs> | null;
    where: Prisma.ExamRoomsWhereUniqueInput;
    create: Prisma.XOR<Prisma.ExamRoomsCreateInput, Prisma.ExamRoomsUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.ExamRoomsUpdateInput, Prisma.ExamRoomsUncheckedUpdateInput>;
};
export type ExamRoomsDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ExamRoomsSelect<ExtArgs> | null;
    omit?: Prisma.ExamRoomsOmit<ExtArgs> | null;
    include?: Prisma.ExamRoomsInclude<ExtArgs> | null;
    where: Prisma.ExamRoomsWhereUniqueInput;
};
export type ExamRoomsDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ExamRoomsWhereInput;
    limit?: number;
};
export type ExamRooms$session_rooms_room_id_relArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type ExamRoomsDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ExamRoomsSelect<ExtArgs> | null;
    omit?: Prisma.ExamRoomsOmit<ExtArgs> | null;
    include?: Prisma.ExamRoomsInclude<ExtArgs> | null;
};
