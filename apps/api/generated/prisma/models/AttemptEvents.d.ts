import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type AttemptEventsModel = runtime.Types.Result.DefaultSelection<Prisma.$AttemptEventsPayload>;
export type AggregateAttemptEvents = {
    _count: AttemptEventsCountAggregateOutputType | null;
    _min: AttemptEventsMinAggregateOutputType | null;
    _max: AttemptEventsMaxAggregateOutputType | null;
};
export type AttemptEventsMinAggregateOutputType = {
    id: string | null;
    attempt_id: string | null;
    event_type: string | null;
    created_at: Date | null;
};
export type AttemptEventsMaxAggregateOutputType = {
    id: string | null;
    attempt_id: string | null;
    event_type: string | null;
    created_at: Date | null;
};
export type AttemptEventsCountAggregateOutputType = {
    id: number;
    attempt_id: number;
    event_type: number;
    data: number;
    created_at: number;
    _all: number;
};
export type AttemptEventsMinAggregateInputType = {
    id?: true;
    attempt_id?: true;
    event_type?: true;
    created_at?: true;
};
export type AttemptEventsMaxAggregateInputType = {
    id?: true;
    attempt_id?: true;
    event_type?: true;
    created_at?: true;
};
export type AttemptEventsCountAggregateInputType = {
    id?: true;
    attempt_id?: true;
    event_type?: true;
    data?: true;
    created_at?: true;
    _all?: true;
};
export type AttemptEventsAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AttemptEventsWhereInput;
    orderBy?: Prisma.AttemptEventsOrderByWithRelationInput | Prisma.AttemptEventsOrderByWithRelationInput[];
    cursor?: Prisma.AttemptEventsWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | AttemptEventsCountAggregateInputType;
    _min?: AttemptEventsMinAggregateInputType;
    _max?: AttemptEventsMaxAggregateInputType;
};
export type GetAttemptEventsAggregateType<T extends AttemptEventsAggregateArgs> = {
    [P in keyof T & keyof AggregateAttemptEvents]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateAttemptEvents[P]> : Prisma.GetScalarType<T[P], AggregateAttemptEvents[P]>;
};
export type AttemptEventsGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AttemptEventsWhereInput;
    orderBy?: Prisma.AttemptEventsOrderByWithAggregationInput | Prisma.AttemptEventsOrderByWithAggregationInput[];
    by: Prisma.AttemptEventsScalarFieldEnum[] | Prisma.AttemptEventsScalarFieldEnum;
    having?: Prisma.AttemptEventsScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: AttemptEventsCountAggregateInputType | true;
    _min?: AttemptEventsMinAggregateInputType;
    _max?: AttemptEventsMaxAggregateInputType;
};
export type AttemptEventsGroupByOutputType = {
    id: string;
    attempt_id: string;
    event_type: string;
    data: runtime.JsonValue | null;
    created_at: Date;
    _count: AttemptEventsCountAggregateOutputType | null;
    _min: AttemptEventsMinAggregateOutputType | null;
    _max: AttemptEventsMaxAggregateOutputType | null;
};
export type GetAttemptEventsGroupByPayload<T extends AttemptEventsGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<AttemptEventsGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof AttemptEventsGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], AttemptEventsGroupByOutputType[P]> : Prisma.GetScalarType<T[P], AttemptEventsGroupByOutputType[P]>;
}>>;
export type AttemptEventsWhereInput = {
    AND?: Prisma.AttemptEventsWhereInput | Prisma.AttemptEventsWhereInput[];
    OR?: Prisma.AttemptEventsWhereInput[];
    NOT?: Prisma.AttemptEventsWhereInput | Prisma.AttemptEventsWhereInput[];
    id?: Prisma.UuidFilter<"AttemptEvents"> | string;
    attempt_id?: Prisma.UuidFilter<"AttemptEvents"> | string;
    event_type?: Prisma.StringFilter<"AttemptEvents"> | string;
    data?: Prisma.JsonNullableFilter<"AttemptEvents">;
    created_at?: Prisma.DateTimeFilter<"AttemptEvents"> | Date | string;
    attempt_id_relation?: Prisma.XOR<Prisma.ExamAttemptsScalarRelationFilter, Prisma.ExamAttemptsWhereInput>;
};
export type AttemptEventsOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    attempt_id?: Prisma.SortOrder;
    event_type?: Prisma.SortOrder;
    data?: Prisma.SortOrderInput | Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
    attempt_id_relation?: Prisma.ExamAttemptsOrderByWithRelationInput;
};
export type AttemptEventsWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.AttemptEventsWhereInput | Prisma.AttemptEventsWhereInput[];
    OR?: Prisma.AttemptEventsWhereInput[];
    NOT?: Prisma.AttemptEventsWhereInput | Prisma.AttemptEventsWhereInput[];
    attempt_id?: Prisma.UuidFilter<"AttemptEvents"> | string;
    event_type?: Prisma.StringFilter<"AttemptEvents"> | string;
    data?: Prisma.JsonNullableFilter<"AttemptEvents">;
    created_at?: Prisma.DateTimeFilter<"AttemptEvents"> | Date | string;
    attempt_id_relation?: Prisma.XOR<Prisma.ExamAttemptsScalarRelationFilter, Prisma.ExamAttemptsWhereInput>;
}, "id">;
export type AttemptEventsOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    attempt_id?: Prisma.SortOrder;
    event_type?: Prisma.SortOrder;
    data?: Prisma.SortOrderInput | Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
    _count?: Prisma.AttemptEventsCountOrderByAggregateInput;
    _max?: Prisma.AttemptEventsMaxOrderByAggregateInput;
    _min?: Prisma.AttemptEventsMinOrderByAggregateInput;
};
export type AttemptEventsScalarWhereWithAggregatesInput = {
    AND?: Prisma.AttemptEventsScalarWhereWithAggregatesInput | Prisma.AttemptEventsScalarWhereWithAggregatesInput[];
    OR?: Prisma.AttemptEventsScalarWhereWithAggregatesInput[];
    NOT?: Prisma.AttemptEventsScalarWhereWithAggregatesInput | Prisma.AttemptEventsScalarWhereWithAggregatesInput[];
    id?: Prisma.UuidWithAggregatesFilter<"AttemptEvents"> | string;
    attempt_id?: Prisma.UuidWithAggregatesFilter<"AttemptEvents"> | string;
    event_type?: Prisma.StringWithAggregatesFilter<"AttemptEvents"> | string;
    data?: Prisma.JsonNullableWithAggregatesFilter<"AttemptEvents">;
    created_at?: Prisma.DateTimeWithAggregatesFilter<"AttemptEvents"> | Date | string;
};
export type AttemptEventsCreateInput = {
    id?: string;
    event_type: string;
    data?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    created_at?: Date | string;
    attempt_id_relation: Prisma.ExamAttemptsCreateNestedOneWithoutAttempt_events_attempt_id_relInput;
};
export type AttemptEventsUncheckedCreateInput = {
    id?: string;
    attempt_id: string;
    event_type: string;
    data?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    created_at?: Date | string;
};
export type AttemptEventsUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    event_type?: Prisma.StringFieldUpdateOperationsInput | string;
    data?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    attempt_id_relation?: Prisma.ExamAttemptsUpdateOneRequiredWithoutAttempt_events_attempt_id_relNestedInput;
};
export type AttemptEventsUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    attempt_id?: Prisma.StringFieldUpdateOperationsInput | string;
    event_type?: Prisma.StringFieldUpdateOperationsInput | string;
    data?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AttemptEventsCreateManyInput = {
    id?: string;
    attempt_id: string;
    event_type: string;
    data?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    created_at?: Date | string;
};
export type AttemptEventsUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    event_type?: Prisma.StringFieldUpdateOperationsInput | string;
    data?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AttemptEventsUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    attempt_id?: Prisma.StringFieldUpdateOperationsInput | string;
    event_type?: Prisma.StringFieldUpdateOperationsInput | string;
    data?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AttemptEventsListRelationFilter = {
    every?: Prisma.AttemptEventsWhereInput;
    some?: Prisma.AttemptEventsWhereInput;
    none?: Prisma.AttemptEventsWhereInput;
};
export type AttemptEventsOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type AttemptEventsCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    attempt_id?: Prisma.SortOrder;
    event_type?: Prisma.SortOrder;
    data?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
};
export type AttemptEventsMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    attempt_id?: Prisma.SortOrder;
    event_type?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
};
export type AttemptEventsMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    attempt_id?: Prisma.SortOrder;
    event_type?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
};
export type AttemptEventsCreateNestedManyWithoutAttempt_id_relationInput = {
    create?: Prisma.XOR<Prisma.AttemptEventsCreateWithoutAttempt_id_relationInput, Prisma.AttemptEventsUncheckedCreateWithoutAttempt_id_relationInput> | Prisma.AttemptEventsCreateWithoutAttempt_id_relationInput[] | Prisma.AttemptEventsUncheckedCreateWithoutAttempt_id_relationInput[];
    connectOrCreate?: Prisma.AttemptEventsCreateOrConnectWithoutAttempt_id_relationInput | Prisma.AttemptEventsCreateOrConnectWithoutAttempt_id_relationInput[];
    createMany?: Prisma.AttemptEventsCreateManyAttempt_id_relationInputEnvelope;
    connect?: Prisma.AttemptEventsWhereUniqueInput | Prisma.AttemptEventsWhereUniqueInput[];
};
export type AttemptEventsUncheckedCreateNestedManyWithoutAttempt_id_relationInput = {
    create?: Prisma.XOR<Prisma.AttemptEventsCreateWithoutAttempt_id_relationInput, Prisma.AttemptEventsUncheckedCreateWithoutAttempt_id_relationInput> | Prisma.AttemptEventsCreateWithoutAttempt_id_relationInput[] | Prisma.AttemptEventsUncheckedCreateWithoutAttempt_id_relationInput[];
    connectOrCreate?: Prisma.AttemptEventsCreateOrConnectWithoutAttempt_id_relationInput | Prisma.AttemptEventsCreateOrConnectWithoutAttempt_id_relationInput[];
    createMany?: Prisma.AttemptEventsCreateManyAttempt_id_relationInputEnvelope;
    connect?: Prisma.AttemptEventsWhereUniqueInput | Prisma.AttemptEventsWhereUniqueInput[];
};
export type AttemptEventsUpdateManyWithoutAttempt_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.AttemptEventsCreateWithoutAttempt_id_relationInput, Prisma.AttemptEventsUncheckedCreateWithoutAttempt_id_relationInput> | Prisma.AttemptEventsCreateWithoutAttempt_id_relationInput[] | Prisma.AttemptEventsUncheckedCreateWithoutAttempt_id_relationInput[];
    connectOrCreate?: Prisma.AttemptEventsCreateOrConnectWithoutAttempt_id_relationInput | Prisma.AttemptEventsCreateOrConnectWithoutAttempt_id_relationInput[];
    upsert?: Prisma.AttemptEventsUpsertWithWhereUniqueWithoutAttempt_id_relationInput | Prisma.AttemptEventsUpsertWithWhereUniqueWithoutAttempt_id_relationInput[];
    createMany?: Prisma.AttemptEventsCreateManyAttempt_id_relationInputEnvelope;
    set?: Prisma.AttemptEventsWhereUniqueInput | Prisma.AttemptEventsWhereUniqueInput[];
    disconnect?: Prisma.AttemptEventsWhereUniqueInput | Prisma.AttemptEventsWhereUniqueInput[];
    delete?: Prisma.AttemptEventsWhereUniqueInput | Prisma.AttemptEventsWhereUniqueInput[];
    connect?: Prisma.AttemptEventsWhereUniqueInput | Prisma.AttemptEventsWhereUniqueInput[];
    update?: Prisma.AttemptEventsUpdateWithWhereUniqueWithoutAttempt_id_relationInput | Prisma.AttemptEventsUpdateWithWhereUniqueWithoutAttempt_id_relationInput[];
    updateMany?: Prisma.AttemptEventsUpdateManyWithWhereWithoutAttempt_id_relationInput | Prisma.AttemptEventsUpdateManyWithWhereWithoutAttempt_id_relationInput[];
    deleteMany?: Prisma.AttemptEventsScalarWhereInput | Prisma.AttemptEventsScalarWhereInput[];
};
export type AttemptEventsUncheckedUpdateManyWithoutAttempt_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.AttemptEventsCreateWithoutAttempt_id_relationInput, Prisma.AttemptEventsUncheckedCreateWithoutAttempt_id_relationInput> | Prisma.AttemptEventsCreateWithoutAttempt_id_relationInput[] | Prisma.AttemptEventsUncheckedCreateWithoutAttempt_id_relationInput[];
    connectOrCreate?: Prisma.AttemptEventsCreateOrConnectWithoutAttempt_id_relationInput | Prisma.AttemptEventsCreateOrConnectWithoutAttempt_id_relationInput[];
    upsert?: Prisma.AttemptEventsUpsertWithWhereUniqueWithoutAttempt_id_relationInput | Prisma.AttemptEventsUpsertWithWhereUniqueWithoutAttempt_id_relationInput[];
    createMany?: Prisma.AttemptEventsCreateManyAttempt_id_relationInputEnvelope;
    set?: Prisma.AttemptEventsWhereUniqueInput | Prisma.AttemptEventsWhereUniqueInput[];
    disconnect?: Prisma.AttemptEventsWhereUniqueInput | Prisma.AttemptEventsWhereUniqueInput[];
    delete?: Prisma.AttemptEventsWhereUniqueInput | Prisma.AttemptEventsWhereUniqueInput[];
    connect?: Prisma.AttemptEventsWhereUniqueInput | Prisma.AttemptEventsWhereUniqueInput[];
    update?: Prisma.AttemptEventsUpdateWithWhereUniqueWithoutAttempt_id_relationInput | Prisma.AttemptEventsUpdateWithWhereUniqueWithoutAttempt_id_relationInput[];
    updateMany?: Prisma.AttemptEventsUpdateManyWithWhereWithoutAttempt_id_relationInput | Prisma.AttemptEventsUpdateManyWithWhereWithoutAttempt_id_relationInput[];
    deleteMany?: Prisma.AttemptEventsScalarWhereInput | Prisma.AttemptEventsScalarWhereInput[];
};
export type AttemptEventsCreateWithoutAttempt_id_relationInput = {
    id?: string;
    event_type: string;
    data?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    created_at?: Date | string;
};
export type AttemptEventsUncheckedCreateWithoutAttempt_id_relationInput = {
    id?: string;
    event_type: string;
    data?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    created_at?: Date | string;
};
export type AttemptEventsCreateOrConnectWithoutAttempt_id_relationInput = {
    where: Prisma.AttemptEventsWhereUniqueInput;
    create: Prisma.XOR<Prisma.AttemptEventsCreateWithoutAttempt_id_relationInput, Prisma.AttemptEventsUncheckedCreateWithoutAttempt_id_relationInput>;
};
export type AttemptEventsCreateManyAttempt_id_relationInputEnvelope = {
    data: Prisma.AttemptEventsCreateManyAttempt_id_relationInput | Prisma.AttemptEventsCreateManyAttempt_id_relationInput[];
    skipDuplicates?: boolean;
};
export type AttemptEventsUpsertWithWhereUniqueWithoutAttempt_id_relationInput = {
    where: Prisma.AttemptEventsWhereUniqueInput;
    update: Prisma.XOR<Prisma.AttemptEventsUpdateWithoutAttempt_id_relationInput, Prisma.AttemptEventsUncheckedUpdateWithoutAttempt_id_relationInput>;
    create: Prisma.XOR<Prisma.AttemptEventsCreateWithoutAttempt_id_relationInput, Prisma.AttemptEventsUncheckedCreateWithoutAttempt_id_relationInput>;
};
export type AttemptEventsUpdateWithWhereUniqueWithoutAttempt_id_relationInput = {
    where: Prisma.AttemptEventsWhereUniqueInput;
    data: Prisma.XOR<Prisma.AttemptEventsUpdateWithoutAttempt_id_relationInput, Prisma.AttemptEventsUncheckedUpdateWithoutAttempt_id_relationInput>;
};
export type AttemptEventsUpdateManyWithWhereWithoutAttempt_id_relationInput = {
    where: Prisma.AttemptEventsScalarWhereInput;
    data: Prisma.XOR<Prisma.AttemptEventsUpdateManyMutationInput, Prisma.AttemptEventsUncheckedUpdateManyWithoutAttempt_id_relationInput>;
};
export type AttemptEventsScalarWhereInput = {
    AND?: Prisma.AttemptEventsScalarWhereInput | Prisma.AttemptEventsScalarWhereInput[];
    OR?: Prisma.AttemptEventsScalarWhereInput[];
    NOT?: Prisma.AttemptEventsScalarWhereInput | Prisma.AttemptEventsScalarWhereInput[];
    id?: Prisma.UuidFilter<"AttemptEvents"> | string;
    attempt_id?: Prisma.UuidFilter<"AttemptEvents"> | string;
    event_type?: Prisma.StringFilter<"AttemptEvents"> | string;
    data?: Prisma.JsonNullableFilter<"AttemptEvents">;
    created_at?: Prisma.DateTimeFilter<"AttemptEvents"> | Date | string;
};
export type AttemptEventsCreateManyAttempt_id_relationInput = {
    id?: string;
    event_type: string;
    data?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    created_at?: Date | string;
};
export type AttemptEventsUpdateWithoutAttempt_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    event_type?: Prisma.StringFieldUpdateOperationsInput | string;
    data?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AttemptEventsUncheckedUpdateWithoutAttempt_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    event_type?: Prisma.StringFieldUpdateOperationsInput | string;
    data?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AttemptEventsUncheckedUpdateManyWithoutAttempt_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    event_type?: Prisma.StringFieldUpdateOperationsInput | string;
    data?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AttemptEventsSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    attempt_id?: boolean;
    event_type?: boolean;
    data?: boolean;
    created_at?: boolean;
    attempt_id_relation?: boolean | Prisma.ExamAttemptsDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["attemptEvents"]>;
export type AttemptEventsSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    attempt_id?: boolean;
    event_type?: boolean;
    data?: boolean;
    created_at?: boolean;
    attempt_id_relation?: boolean | Prisma.ExamAttemptsDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["attemptEvents"]>;
export type AttemptEventsSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    attempt_id?: boolean;
    event_type?: boolean;
    data?: boolean;
    created_at?: boolean;
    attempt_id_relation?: boolean | Prisma.ExamAttemptsDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["attemptEvents"]>;
export type AttemptEventsSelectScalar = {
    id?: boolean;
    attempt_id?: boolean;
    event_type?: boolean;
    data?: boolean;
    created_at?: boolean;
};
export type AttemptEventsOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "attempt_id" | "event_type" | "data" | "created_at", ExtArgs["result"]["attemptEvents"]>;
export type AttemptEventsInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    attempt_id_relation?: boolean | Prisma.ExamAttemptsDefaultArgs<ExtArgs>;
};
export type AttemptEventsIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    attempt_id_relation?: boolean | Prisma.ExamAttemptsDefaultArgs<ExtArgs>;
};
export type AttemptEventsIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    attempt_id_relation?: boolean | Prisma.ExamAttemptsDefaultArgs<ExtArgs>;
};
export type $AttemptEventsPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "AttemptEvents";
    objects: {
        attempt_id_relation: Prisma.$ExamAttemptsPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        attempt_id: string;
        event_type: string;
        data: runtime.JsonValue | null;
        created_at: Date;
    }, ExtArgs["result"]["attemptEvents"]>;
    composites: {};
};
export type AttemptEventsGetPayload<S extends boolean | null | undefined | AttemptEventsDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$AttemptEventsPayload, S>;
export type AttemptEventsCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<AttemptEventsFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: AttemptEventsCountAggregateInputType | true;
};
export interface AttemptEventsDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['AttemptEvents'];
        meta: {
            name: 'AttemptEvents';
        };
    };
    findUnique<T extends AttemptEventsFindUniqueArgs>(args: Prisma.SelectSubset<T, AttemptEventsFindUniqueArgs<ExtArgs>>): Prisma.Prisma__AttemptEventsClient<runtime.Types.Result.GetResult<Prisma.$AttemptEventsPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends AttemptEventsFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, AttemptEventsFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__AttemptEventsClient<runtime.Types.Result.GetResult<Prisma.$AttemptEventsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends AttemptEventsFindFirstArgs>(args?: Prisma.SelectSubset<T, AttemptEventsFindFirstArgs<ExtArgs>>): Prisma.Prisma__AttemptEventsClient<runtime.Types.Result.GetResult<Prisma.$AttemptEventsPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends AttemptEventsFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, AttemptEventsFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__AttemptEventsClient<runtime.Types.Result.GetResult<Prisma.$AttemptEventsPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends AttemptEventsFindManyArgs>(args?: Prisma.SelectSubset<T, AttemptEventsFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AttemptEventsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends AttemptEventsCreateArgs>(args: Prisma.SelectSubset<T, AttemptEventsCreateArgs<ExtArgs>>): Prisma.Prisma__AttemptEventsClient<runtime.Types.Result.GetResult<Prisma.$AttemptEventsPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends AttemptEventsCreateManyArgs>(args?: Prisma.SelectSubset<T, AttemptEventsCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends AttemptEventsCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, AttemptEventsCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AttemptEventsPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends AttemptEventsDeleteArgs>(args: Prisma.SelectSubset<T, AttemptEventsDeleteArgs<ExtArgs>>): Prisma.Prisma__AttemptEventsClient<runtime.Types.Result.GetResult<Prisma.$AttemptEventsPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends AttemptEventsUpdateArgs>(args: Prisma.SelectSubset<T, AttemptEventsUpdateArgs<ExtArgs>>): Prisma.Prisma__AttemptEventsClient<runtime.Types.Result.GetResult<Prisma.$AttemptEventsPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends AttemptEventsDeleteManyArgs>(args?: Prisma.SelectSubset<T, AttemptEventsDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends AttemptEventsUpdateManyArgs>(args: Prisma.SelectSubset<T, AttemptEventsUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends AttemptEventsUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, AttemptEventsUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AttemptEventsPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends AttemptEventsUpsertArgs>(args: Prisma.SelectSubset<T, AttemptEventsUpsertArgs<ExtArgs>>): Prisma.Prisma__AttemptEventsClient<runtime.Types.Result.GetResult<Prisma.$AttemptEventsPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends AttemptEventsCountArgs>(args?: Prisma.Subset<T, AttemptEventsCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], AttemptEventsCountAggregateOutputType> : number>;
    aggregate<T extends AttemptEventsAggregateArgs>(args: Prisma.Subset<T, AttemptEventsAggregateArgs>): Prisma.PrismaPromise<GetAttemptEventsAggregateType<T>>;
    groupBy<T extends AttemptEventsGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: AttemptEventsGroupByArgs['orderBy'];
    } : {
        orderBy?: AttemptEventsGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, AttemptEventsGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAttemptEventsGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: AttemptEventsFieldRefs;
}
export interface Prisma__AttemptEventsClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    attempt_id_relation<T extends Prisma.ExamAttemptsDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.ExamAttemptsDefaultArgs<ExtArgs>>): Prisma.Prisma__ExamAttemptsClient<runtime.Types.Result.GetResult<Prisma.$ExamAttemptsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface AttemptEventsFieldRefs {
    readonly id: Prisma.FieldRef<"AttemptEvents", 'String'>;
    readonly attempt_id: Prisma.FieldRef<"AttemptEvents", 'String'>;
    readonly event_type: Prisma.FieldRef<"AttemptEvents", 'String'>;
    readonly data: Prisma.FieldRef<"AttemptEvents", 'Json'>;
    readonly created_at: Prisma.FieldRef<"AttemptEvents", 'DateTime'>;
}
export type AttemptEventsFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AttemptEventsSelect<ExtArgs> | null;
    omit?: Prisma.AttemptEventsOmit<ExtArgs> | null;
    include?: Prisma.AttemptEventsInclude<ExtArgs> | null;
    where: Prisma.AttemptEventsWhereUniqueInput;
};
export type AttemptEventsFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AttemptEventsSelect<ExtArgs> | null;
    omit?: Prisma.AttemptEventsOmit<ExtArgs> | null;
    include?: Prisma.AttemptEventsInclude<ExtArgs> | null;
    where: Prisma.AttemptEventsWhereUniqueInput;
};
export type AttemptEventsFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AttemptEventsSelect<ExtArgs> | null;
    omit?: Prisma.AttemptEventsOmit<ExtArgs> | null;
    include?: Prisma.AttemptEventsInclude<ExtArgs> | null;
    where?: Prisma.AttemptEventsWhereInput;
    orderBy?: Prisma.AttemptEventsOrderByWithRelationInput | Prisma.AttemptEventsOrderByWithRelationInput[];
    cursor?: Prisma.AttemptEventsWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.AttemptEventsScalarFieldEnum | Prisma.AttemptEventsScalarFieldEnum[];
};
export type AttemptEventsFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AttemptEventsSelect<ExtArgs> | null;
    omit?: Prisma.AttemptEventsOmit<ExtArgs> | null;
    include?: Prisma.AttemptEventsInclude<ExtArgs> | null;
    where?: Prisma.AttemptEventsWhereInput;
    orderBy?: Prisma.AttemptEventsOrderByWithRelationInput | Prisma.AttemptEventsOrderByWithRelationInput[];
    cursor?: Prisma.AttemptEventsWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.AttemptEventsScalarFieldEnum | Prisma.AttemptEventsScalarFieldEnum[];
};
export type AttemptEventsFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AttemptEventsSelect<ExtArgs> | null;
    omit?: Prisma.AttemptEventsOmit<ExtArgs> | null;
    include?: Prisma.AttemptEventsInclude<ExtArgs> | null;
    where?: Prisma.AttemptEventsWhereInput;
    orderBy?: Prisma.AttemptEventsOrderByWithRelationInput | Prisma.AttemptEventsOrderByWithRelationInput[];
    cursor?: Prisma.AttemptEventsWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.AttemptEventsScalarFieldEnum | Prisma.AttemptEventsScalarFieldEnum[];
};
export type AttemptEventsCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AttemptEventsSelect<ExtArgs> | null;
    omit?: Prisma.AttemptEventsOmit<ExtArgs> | null;
    include?: Prisma.AttemptEventsInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.AttemptEventsCreateInput, Prisma.AttemptEventsUncheckedCreateInput>;
};
export type AttemptEventsCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.AttemptEventsCreateManyInput | Prisma.AttemptEventsCreateManyInput[];
    skipDuplicates?: boolean;
};
export type AttemptEventsCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AttemptEventsSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.AttemptEventsOmit<ExtArgs> | null;
    data: Prisma.AttemptEventsCreateManyInput | Prisma.AttemptEventsCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.AttemptEventsIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type AttemptEventsUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AttemptEventsSelect<ExtArgs> | null;
    omit?: Prisma.AttemptEventsOmit<ExtArgs> | null;
    include?: Prisma.AttemptEventsInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.AttemptEventsUpdateInput, Prisma.AttemptEventsUncheckedUpdateInput>;
    where: Prisma.AttemptEventsWhereUniqueInput;
};
export type AttemptEventsUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.AttemptEventsUpdateManyMutationInput, Prisma.AttemptEventsUncheckedUpdateManyInput>;
    where?: Prisma.AttemptEventsWhereInput;
    limit?: number;
};
export type AttemptEventsUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AttemptEventsSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.AttemptEventsOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.AttemptEventsUpdateManyMutationInput, Prisma.AttemptEventsUncheckedUpdateManyInput>;
    where?: Prisma.AttemptEventsWhereInput;
    limit?: number;
    include?: Prisma.AttemptEventsIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type AttemptEventsUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AttemptEventsSelect<ExtArgs> | null;
    omit?: Prisma.AttemptEventsOmit<ExtArgs> | null;
    include?: Prisma.AttemptEventsInclude<ExtArgs> | null;
    where: Prisma.AttemptEventsWhereUniqueInput;
    create: Prisma.XOR<Prisma.AttemptEventsCreateInput, Prisma.AttemptEventsUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.AttemptEventsUpdateInput, Prisma.AttemptEventsUncheckedUpdateInput>;
};
export type AttemptEventsDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AttemptEventsSelect<ExtArgs> | null;
    omit?: Prisma.AttemptEventsOmit<ExtArgs> | null;
    include?: Prisma.AttemptEventsInclude<ExtArgs> | null;
    where: Prisma.AttemptEventsWhereUniqueInput;
};
export type AttemptEventsDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AttemptEventsWhereInput;
    limit?: number;
};
export type AttemptEventsDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AttemptEventsSelect<ExtArgs> | null;
    omit?: Prisma.AttemptEventsOmit<ExtArgs> | null;
    include?: Prisma.AttemptEventsInclude<ExtArgs> | null;
};
