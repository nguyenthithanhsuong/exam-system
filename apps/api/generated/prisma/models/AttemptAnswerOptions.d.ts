import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type AttemptAnswerOptionsModel = runtime.Types.Result.DefaultSelection<Prisma.$AttemptAnswerOptionsPayload>;
export type AggregateAttemptAnswerOptions = {
    _count: AttemptAnswerOptionsCountAggregateOutputType | null;
    _min: AttemptAnswerOptionsMinAggregateOutputType | null;
    _max: AttemptAnswerOptionsMaxAggregateOutputType | null;
};
export type AttemptAnswerOptionsMinAggregateOutputType = {
    answer_id: string | null;
    option_key: string | null;
};
export type AttemptAnswerOptionsMaxAggregateOutputType = {
    answer_id: string | null;
    option_key: string | null;
};
export type AttemptAnswerOptionsCountAggregateOutputType = {
    answer_id: number;
    option_key: number;
    _all: number;
};
export type AttemptAnswerOptionsMinAggregateInputType = {
    answer_id?: true;
    option_key?: true;
};
export type AttemptAnswerOptionsMaxAggregateInputType = {
    answer_id?: true;
    option_key?: true;
};
export type AttemptAnswerOptionsCountAggregateInputType = {
    answer_id?: true;
    option_key?: true;
    _all?: true;
};
export type AttemptAnswerOptionsAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AttemptAnswerOptionsWhereInput;
    orderBy?: Prisma.AttemptAnswerOptionsOrderByWithRelationInput | Prisma.AttemptAnswerOptionsOrderByWithRelationInput[];
    cursor?: Prisma.AttemptAnswerOptionsWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | AttemptAnswerOptionsCountAggregateInputType;
    _min?: AttemptAnswerOptionsMinAggregateInputType;
    _max?: AttemptAnswerOptionsMaxAggregateInputType;
};
export type GetAttemptAnswerOptionsAggregateType<T extends AttemptAnswerOptionsAggregateArgs> = {
    [P in keyof T & keyof AggregateAttemptAnswerOptions]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateAttemptAnswerOptions[P]> : Prisma.GetScalarType<T[P], AggregateAttemptAnswerOptions[P]>;
};
export type AttemptAnswerOptionsGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AttemptAnswerOptionsWhereInput;
    orderBy?: Prisma.AttemptAnswerOptionsOrderByWithAggregationInput | Prisma.AttemptAnswerOptionsOrderByWithAggregationInput[];
    by: Prisma.AttemptAnswerOptionsScalarFieldEnum[] | Prisma.AttemptAnswerOptionsScalarFieldEnum;
    having?: Prisma.AttemptAnswerOptionsScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: AttemptAnswerOptionsCountAggregateInputType | true;
    _min?: AttemptAnswerOptionsMinAggregateInputType;
    _max?: AttemptAnswerOptionsMaxAggregateInputType;
};
export type AttemptAnswerOptionsGroupByOutputType = {
    answer_id: string;
    option_key: string;
    _count: AttemptAnswerOptionsCountAggregateOutputType | null;
    _min: AttemptAnswerOptionsMinAggregateOutputType | null;
    _max: AttemptAnswerOptionsMaxAggregateOutputType | null;
};
export type GetAttemptAnswerOptionsGroupByPayload<T extends AttemptAnswerOptionsGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<AttemptAnswerOptionsGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof AttemptAnswerOptionsGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], AttemptAnswerOptionsGroupByOutputType[P]> : Prisma.GetScalarType<T[P], AttemptAnswerOptionsGroupByOutputType[P]>;
}>>;
export type AttemptAnswerOptionsWhereInput = {
    AND?: Prisma.AttemptAnswerOptionsWhereInput | Prisma.AttemptAnswerOptionsWhereInput[];
    OR?: Prisma.AttemptAnswerOptionsWhereInput[];
    NOT?: Prisma.AttemptAnswerOptionsWhereInput | Prisma.AttemptAnswerOptionsWhereInput[];
    answer_id?: Prisma.UuidFilter<"AttemptAnswerOptions"> | string;
    option_key?: Prisma.StringFilter<"AttemptAnswerOptions"> | string;
    answer_id_relation?: Prisma.XOR<Prisma.AttemptAnswersScalarRelationFilter, Prisma.AttemptAnswersWhereInput>;
};
export type AttemptAnswerOptionsOrderByWithRelationInput = {
    answer_id?: Prisma.SortOrder;
    option_key?: Prisma.SortOrder;
    answer_id_relation?: Prisma.AttemptAnswersOrderByWithRelationInput;
};
export type AttemptAnswerOptionsWhereUniqueInput = Prisma.AtLeast<{
    answer_id_option_key?: Prisma.AttemptAnswerOptionsAnswer_idOption_keyCompoundUniqueInput;
    AND?: Prisma.AttemptAnswerOptionsWhereInput | Prisma.AttemptAnswerOptionsWhereInput[];
    OR?: Prisma.AttemptAnswerOptionsWhereInput[];
    NOT?: Prisma.AttemptAnswerOptionsWhereInput | Prisma.AttemptAnswerOptionsWhereInput[];
    answer_id?: Prisma.UuidFilter<"AttemptAnswerOptions"> | string;
    option_key?: Prisma.StringFilter<"AttemptAnswerOptions"> | string;
    answer_id_relation?: Prisma.XOR<Prisma.AttemptAnswersScalarRelationFilter, Prisma.AttemptAnswersWhereInput>;
}, "answer_id_option_key">;
export type AttemptAnswerOptionsOrderByWithAggregationInput = {
    answer_id?: Prisma.SortOrder;
    option_key?: Prisma.SortOrder;
    _count?: Prisma.AttemptAnswerOptionsCountOrderByAggregateInput;
    _max?: Prisma.AttemptAnswerOptionsMaxOrderByAggregateInput;
    _min?: Prisma.AttemptAnswerOptionsMinOrderByAggregateInput;
};
export type AttemptAnswerOptionsScalarWhereWithAggregatesInput = {
    AND?: Prisma.AttemptAnswerOptionsScalarWhereWithAggregatesInput | Prisma.AttemptAnswerOptionsScalarWhereWithAggregatesInput[];
    OR?: Prisma.AttemptAnswerOptionsScalarWhereWithAggregatesInput[];
    NOT?: Prisma.AttemptAnswerOptionsScalarWhereWithAggregatesInput | Prisma.AttemptAnswerOptionsScalarWhereWithAggregatesInput[];
    answer_id?: Prisma.UuidWithAggregatesFilter<"AttemptAnswerOptions"> | string;
    option_key?: Prisma.StringWithAggregatesFilter<"AttemptAnswerOptions"> | string;
};
export type AttemptAnswerOptionsCreateInput = {
    option_key: string;
    answer_id_relation: Prisma.AttemptAnswersCreateNestedOneWithoutAttempt_answer_options_answer_id_relInput;
};
export type AttemptAnswerOptionsUncheckedCreateInput = {
    answer_id: string;
    option_key: string;
};
export type AttemptAnswerOptionsUpdateInput = {
    option_key?: Prisma.StringFieldUpdateOperationsInput | string;
    answer_id_relation?: Prisma.AttemptAnswersUpdateOneRequiredWithoutAttempt_answer_options_answer_id_relNestedInput;
};
export type AttemptAnswerOptionsUncheckedUpdateInput = {
    answer_id?: Prisma.StringFieldUpdateOperationsInput | string;
    option_key?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type AttemptAnswerOptionsCreateManyInput = {
    answer_id: string;
    option_key: string;
};
export type AttemptAnswerOptionsUpdateManyMutationInput = {
    option_key?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type AttemptAnswerOptionsUncheckedUpdateManyInput = {
    answer_id?: Prisma.StringFieldUpdateOperationsInput | string;
    option_key?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type AttemptAnswerOptionsListRelationFilter = {
    every?: Prisma.AttemptAnswerOptionsWhereInput;
    some?: Prisma.AttemptAnswerOptionsWhereInput;
    none?: Prisma.AttemptAnswerOptionsWhereInput;
};
export type AttemptAnswerOptionsOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type AttemptAnswerOptionsAnswer_idOption_keyCompoundUniqueInput = {
    answer_id: string;
    option_key: string;
};
export type AttemptAnswerOptionsCountOrderByAggregateInput = {
    answer_id?: Prisma.SortOrder;
    option_key?: Prisma.SortOrder;
};
export type AttemptAnswerOptionsMaxOrderByAggregateInput = {
    answer_id?: Prisma.SortOrder;
    option_key?: Prisma.SortOrder;
};
export type AttemptAnswerOptionsMinOrderByAggregateInput = {
    answer_id?: Prisma.SortOrder;
    option_key?: Prisma.SortOrder;
};
export type AttemptAnswerOptionsCreateNestedManyWithoutAnswer_id_relationInput = {
    create?: Prisma.XOR<Prisma.AttemptAnswerOptionsCreateWithoutAnswer_id_relationInput, Prisma.AttemptAnswerOptionsUncheckedCreateWithoutAnswer_id_relationInput> | Prisma.AttemptAnswerOptionsCreateWithoutAnswer_id_relationInput[] | Prisma.AttemptAnswerOptionsUncheckedCreateWithoutAnswer_id_relationInput[];
    connectOrCreate?: Prisma.AttemptAnswerOptionsCreateOrConnectWithoutAnswer_id_relationInput | Prisma.AttemptAnswerOptionsCreateOrConnectWithoutAnswer_id_relationInput[];
    createMany?: Prisma.AttemptAnswerOptionsCreateManyAnswer_id_relationInputEnvelope;
    connect?: Prisma.AttemptAnswerOptionsWhereUniqueInput | Prisma.AttemptAnswerOptionsWhereUniqueInput[];
};
export type AttemptAnswerOptionsUncheckedCreateNestedManyWithoutAnswer_id_relationInput = {
    create?: Prisma.XOR<Prisma.AttemptAnswerOptionsCreateWithoutAnswer_id_relationInput, Prisma.AttemptAnswerOptionsUncheckedCreateWithoutAnswer_id_relationInput> | Prisma.AttemptAnswerOptionsCreateWithoutAnswer_id_relationInput[] | Prisma.AttemptAnswerOptionsUncheckedCreateWithoutAnswer_id_relationInput[];
    connectOrCreate?: Prisma.AttemptAnswerOptionsCreateOrConnectWithoutAnswer_id_relationInput | Prisma.AttemptAnswerOptionsCreateOrConnectWithoutAnswer_id_relationInput[];
    createMany?: Prisma.AttemptAnswerOptionsCreateManyAnswer_id_relationInputEnvelope;
    connect?: Prisma.AttemptAnswerOptionsWhereUniqueInput | Prisma.AttemptAnswerOptionsWhereUniqueInput[];
};
export type AttemptAnswerOptionsUpdateManyWithoutAnswer_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.AttemptAnswerOptionsCreateWithoutAnswer_id_relationInput, Prisma.AttemptAnswerOptionsUncheckedCreateWithoutAnswer_id_relationInput> | Prisma.AttemptAnswerOptionsCreateWithoutAnswer_id_relationInput[] | Prisma.AttemptAnswerOptionsUncheckedCreateWithoutAnswer_id_relationInput[];
    connectOrCreate?: Prisma.AttemptAnswerOptionsCreateOrConnectWithoutAnswer_id_relationInput | Prisma.AttemptAnswerOptionsCreateOrConnectWithoutAnswer_id_relationInput[];
    upsert?: Prisma.AttemptAnswerOptionsUpsertWithWhereUniqueWithoutAnswer_id_relationInput | Prisma.AttemptAnswerOptionsUpsertWithWhereUniqueWithoutAnswer_id_relationInput[];
    createMany?: Prisma.AttemptAnswerOptionsCreateManyAnswer_id_relationInputEnvelope;
    set?: Prisma.AttemptAnswerOptionsWhereUniqueInput | Prisma.AttemptAnswerOptionsWhereUniqueInput[];
    disconnect?: Prisma.AttemptAnswerOptionsWhereUniqueInput | Prisma.AttemptAnswerOptionsWhereUniqueInput[];
    delete?: Prisma.AttemptAnswerOptionsWhereUniqueInput | Prisma.AttemptAnswerOptionsWhereUniqueInput[];
    connect?: Prisma.AttemptAnswerOptionsWhereUniqueInput | Prisma.AttemptAnswerOptionsWhereUniqueInput[];
    update?: Prisma.AttemptAnswerOptionsUpdateWithWhereUniqueWithoutAnswer_id_relationInput | Prisma.AttemptAnswerOptionsUpdateWithWhereUniqueWithoutAnswer_id_relationInput[];
    updateMany?: Prisma.AttemptAnswerOptionsUpdateManyWithWhereWithoutAnswer_id_relationInput | Prisma.AttemptAnswerOptionsUpdateManyWithWhereWithoutAnswer_id_relationInput[];
    deleteMany?: Prisma.AttemptAnswerOptionsScalarWhereInput | Prisma.AttemptAnswerOptionsScalarWhereInput[];
};
export type AttemptAnswerOptionsUncheckedUpdateManyWithoutAnswer_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.AttemptAnswerOptionsCreateWithoutAnswer_id_relationInput, Prisma.AttemptAnswerOptionsUncheckedCreateWithoutAnswer_id_relationInput> | Prisma.AttemptAnswerOptionsCreateWithoutAnswer_id_relationInput[] | Prisma.AttemptAnswerOptionsUncheckedCreateWithoutAnswer_id_relationInput[];
    connectOrCreate?: Prisma.AttemptAnswerOptionsCreateOrConnectWithoutAnswer_id_relationInput | Prisma.AttemptAnswerOptionsCreateOrConnectWithoutAnswer_id_relationInput[];
    upsert?: Prisma.AttemptAnswerOptionsUpsertWithWhereUniqueWithoutAnswer_id_relationInput | Prisma.AttemptAnswerOptionsUpsertWithWhereUniqueWithoutAnswer_id_relationInput[];
    createMany?: Prisma.AttemptAnswerOptionsCreateManyAnswer_id_relationInputEnvelope;
    set?: Prisma.AttemptAnswerOptionsWhereUniqueInput | Prisma.AttemptAnswerOptionsWhereUniqueInput[];
    disconnect?: Prisma.AttemptAnswerOptionsWhereUniqueInput | Prisma.AttemptAnswerOptionsWhereUniqueInput[];
    delete?: Prisma.AttemptAnswerOptionsWhereUniqueInput | Prisma.AttemptAnswerOptionsWhereUniqueInput[];
    connect?: Prisma.AttemptAnswerOptionsWhereUniqueInput | Prisma.AttemptAnswerOptionsWhereUniqueInput[];
    update?: Prisma.AttemptAnswerOptionsUpdateWithWhereUniqueWithoutAnswer_id_relationInput | Prisma.AttemptAnswerOptionsUpdateWithWhereUniqueWithoutAnswer_id_relationInput[];
    updateMany?: Prisma.AttemptAnswerOptionsUpdateManyWithWhereWithoutAnswer_id_relationInput | Prisma.AttemptAnswerOptionsUpdateManyWithWhereWithoutAnswer_id_relationInput[];
    deleteMany?: Prisma.AttemptAnswerOptionsScalarWhereInput | Prisma.AttemptAnswerOptionsScalarWhereInput[];
};
export type AttemptAnswerOptionsCreateWithoutAnswer_id_relationInput = {
    option_key: string;
};
export type AttemptAnswerOptionsUncheckedCreateWithoutAnswer_id_relationInput = {
    option_key: string;
};
export type AttemptAnswerOptionsCreateOrConnectWithoutAnswer_id_relationInput = {
    where: Prisma.AttemptAnswerOptionsWhereUniqueInput;
    create: Prisma.XOR<Prisma.AttemptAnswerOptionsCreateWithoutAnswer_id_relationInput, Prisma.AttemptAnswerOptionsUncheckedCreateWithoutAnswer_id_relationInput>;
};
export type AttemptAnswerOptionsCreateManyAnswer_id_relationInputEnvelope = {
    data: Prisma.AttemptAnswerOptionsCreateManyAnswer_id_relationInput | Prisma.AttemptAnswerOptionsCreateManyAnswer_id_relationInput[];
    skipDuplicates?: boolean;
};
export type AttemptAnswerOptionsUpsertWithWhereUniqueWithoutAnswer_id_relationInput = {
    where: Prisma.AttemptAnswerOptionsWhereUniqueInput;
    update: Prisma.XOR<Prisma.AttemptAnswerOptionsUpdateWithoutAnswer_id_relationInput, Prisma.AttemptAnswerOptionsUncheckedUpdateWithoutAnswer_id_relationInput>;
    create: Prisma.XOR<Prisma.AttemptAnswerOptionsCreateWithoutAnswer_id_relationInput, Prisma.AttemptAnswerOptionsUncheckedCreateWithoutAnswer_id_relationInput>;
};
export type AttemptAnswerOptionsUpdateWithWhereUniqueWithoutAnswer_id_relationInput = {
    where: Prisma.AttemptAnswerOptionsWhereUniqueInput;
    data: Prisma.XOR<Prisma.AttemptAnswerOptionsUpdateWithoutAnswer_id_relationInput, Prisma.AttemptAnswerOptionsUncheckedUpdateWithoutAnswer_id_relationInput>;
};
export type AttemptAnswerOptionsUpdateManyWithWhereWithoutAnswer_id_relationInput = {
    where: Prisma.AttemptAnswerOptionsScalarWhereInput;
    data: Prisma.XOR<Prisma.AttemptAnswerOptionsUpdateManyMutationInput, Prisma.AttemptAnswerOptionsUncheckedUpdateManyWithoutAnswer_id_relationInput>;
};
export type AttemptAnswerOptionsScalarWhereInput = {
    AND?: Prisma.AttemptAnswerOptionsScalarWhereInput | Prisma.AttemptAnswerOptionsScalarWhereInput[];
    OR?: Prisma.AttemptAnswerOptionsScalarWhereInput[];
    NOT?: Prisma.AttemptAnswerOptionsScalarWhereInput | Prisma.AttemptAnswerOptionsScalarWhereInput[];
    answer_id?: Prisma.UuidFilter<"AttemptAnswerOptions"> | string;
    option_key?: Prisma.StringFilter<"AttemptAnswerOptions"> | string;
};
export type AttemptAnswerOptionsCreateManyAnswer_id_relationInput = {
    option_key: string;
};
export type AttemptAnswerOptionsUpdateWithoutAnswer_id_relationInput = {
    option_key?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type AttemptAnswerOptionsUncheckedUpdateWithoutAnswer_id_relationInput = {
    option_key?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type AttemptAnswerOptionsUncheckedUpdateManyWithoutAnswer_id_relationInput = {
    option_key?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type AttemptAnswerOptionsSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    answer_id?: boolean;
    option_key?: boolean;
    answer_id_relation?: boolean | Prisma.AttemptAnswersDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["attemptAnswerOptions"]>;
export type AttemptAnswerOptionsSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    answer_id?: boolean;
    option_key?: boolean;
    answer_id_relation?: boolean | Prisma.AttemptAnswersDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["attemptAnswerOptions"]>;
export type AttemptAnswerOptionsSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    answer_id?: boolean;
    option_key?: boolean;
    answer_id_relation?: boolean | Prisma.AttemptAnswersDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["attemptAnswerOptions"]>;
export type AttemptAnswerOptionsSelectScalar = {
    answer_id?: boolean;
    option_key?: boolean;
};
export type AttemptAnswerOptionsOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"answer_id" | "option_key", ExtArgs["result"]["attemptAnswerOptions"]>;
export type AttemptAnswerOptionsInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    answer_id_relation?: boolean | Prisma.AttemptAnswersDefaultArgs<ExtArgs>;
};
export type AttemptAnswerOptionsIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    answer_id_relation?: boolean | Prisma.AttemptAnswersDefaultArgs<ExtArgs>;
};
export type AttemptAnswerOptionsIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    answer_id_relation?: boolean | Prisma.AttemptAnswersDefaultArgs<ExtArgs>;
};
export type $AttemptAnswerOptionsPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "AttemptAnswerOptions";
    objects: {
        answer_id_relation: Prisma.$AttemptAnswersPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        answer_id: string;
        option_key: string;
    }, ExtArgs["result"]["attemptAnswerOptions"]>;
    composites: {};
};
export type AttemptAnswerOptionsGetPayload<S extends boolean | null | undefined | AttemptAnswerOptionsDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$AttemptAnswerOptionsPayload, S>;
export type AttemptAnswerOptionsCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<AttemptAnswerOptionsFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: AttemptAnswerOptionsCountAggregateInputType | true;
};
export interface AttemptAnswerOptionsDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['AttemptAnswerOptions'];
        meta: {
            name: 'AttemptAnswerOptions';
        };
    };
    findUnique<T extends AttemptAnswerOptionsFindUniqueArgs>(args: Prisma.SelectSubset<T, AttemptAnswerOptionsFindUniqueArgs<ExtArgs>>): Prisma.Prisma__AttemptAnswerOptionsClient<runtime.Types.Result.GetResult<Prisma.$AttemptAnswerOptionsPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends AttemptAnswerOptionsFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, AttemptAnswerOptionsFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__AttemptAnswerOptionsClient<runtime.Types.Result.GetResult<Prisma.$AttemptAnswerOptionsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends AttemptAnswerOptionsFindFirstArgs>(args?: Prisma.SelectSubset<T, AttemptAnswerOptionsFindFirstArgs<ExtArgs>>): Prisma.Prisma__AttemptAnswerOptionsClient<runtime.Types.Result.GetResult<Prisma.$AttemptAnswerOptionsPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends AttemptAnswerOptionsFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, AttemptAnswerOptionsFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__AttemptAnswerOptionsClient<runtime.Types.Result.GetResult<Prisma.$AttemptAnswerOptionsPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends AttemptAnswerOptionsFindManyArgs>(args?: Prisma.SelectSubset<T, AttemptAnswerOptionsFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AttemptAnswerOptionsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends AttemptAnswerOptionsCreateArgs>(args: Prisma.SelectSubset<T, AttemptAnswerOptionsCreateArgs<ExtArgs>>): Prisma.Prisma__AttemptAnswerOptionsClient<runtime.Types.Result.GetResult<Prisma.$AttemptAnswerOptionsPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends AttemptAnswerOptionsCreateManyArgs>(args?: Prisma.SelectSubset<T, AttemptAnswerOptionsCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends AttemptAnswerOptionsCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, AttemptAnswerOptionsCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AttemptAnswerOptionsPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends AttemptAnswerOptionsDeleteArgs>(args: Prisma.SelectSubset<T, AttemptAnswerOptionsDeleteArgs<ExtArgs>>): Prisma.Prisma__AttemptAnswerOptionsClient<runtime.Types.Result.GetResult<Prisma.$AttemptAnswerOptionsPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends AttemptAnswerOptionsUpdateArgs>(args: Prisma.SelectSubset<T, AttemptAnswerOptionsUpdateArgs<ExtArgs>>): Prisma.Prisma__AttemptAnswerOptionsClient<runtime.Types.Result.GetResult<Prisma.$AttemptAnswerOptionsPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends AttemptAnswerOptionsDeleteManyArgs>(args?: Prisma.SelectSubset<T, AttemptAnswerOptionsDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends AttemptAnswerOptionsUpdateManyArgs>(args: Prisma.SelectSubset<T, AttemptAnswerOptionsUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends AttemptAnswerOptionsUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, AttemptAnswerOptionsUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AttemptAnswerOptionsPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends AttemptAnswerOptionsUpsertArgs>(args: Prisma.SelectSubset<T, AttemptAnswerOptionsUpsertArgs<ExtArgs>>): Prisma.Prisma__AttemptAnswerOptionsClient<runtime.Types.Result.GetResult<Prisma.$AttemptAnswerOptionsPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends AttemptAnswerOptionsCountArgs>(args?: Prisma.Subset<T, AttemptAnswerOptionsCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], AttemptAnswerOptionsCountAggregateOutputType> : number>;
    aggregate<T extends AttemptAnswerOptionsAggregateArgs>(args: Prisma.Subset<T, AttemptAnswerOptionsAggregateArgs>): Prisma.PrismaPromise<GetAttemptAnswerOptionsAggregateType<T>>;
    groupBy<T extends AttemptAnswerOptionsGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: AttemptAnswerOptionsGroupByArgs['orderBy'];
    } : {
        orderBy?: AttemptAnswerOptionsGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, AttemptAnswerOptionsGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAttemptAnswerOptionsGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: AttemptAnswerOptionsFieldRefs;
}
export interface Prisma__AttemptAnswerOptionsClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    answer_id_relation<T extends Prisma.AttemptAnswersDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.AttemptAnswersDefaultArgs<ExtArgs>>): Prisma.Prisma__AttemptAnswersClient<runtime.Types.Result.GetResult<Prisma.$AttemptAnswersPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface AttemptAnswerOptionsFieldRefs {
    readonly answer_id: Prisma.FieldRef<"AttemptAnswerOptions", 'String'>;
    readonly option_key: Prisma.FieldRef<"AttemptAnswerOptions", 'String'>;
}
export type AttemptAnswerOptionsFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AttemptAnswerOptionsSelect<ExtArgs> | null;
    omit?: Prisma.AttemptAnswerOptionsOmit<ExtArgs> | null;
    include?: Prisma.AttemptAnswerOptionsInclude<ExtArgs> | null;
    where: Prisma.AttemptAnswerOptionsWhereUniqueInput;
};
export type AttemptAnswerOptionsFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AttemptAnswerOptionsSelect<ExtArgs> | null;
    omit?: Prisma.AttemptAnswerOptionsOmit<ExtArgs> | null;
    include?: Prisma.AttemptAnswerOptionsInclude<ExtArgs> | null;
    where: Prisma.AttemptAnswerOptionsWhereUniqueInput;
};
export type AttemptAnswerOptionsFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AttemptAnswerOptionsSelect<ExtArgs> | null;
    omit?: Prisma.AttemptAnswerOptionsOmit<ExtArgs> | null;
    include?: Prisma.AttemptAnswerOptionsInclude<ExtArgs> | null;
    where?: Prisma.AttemptAnswerOptionsWhereInput;
    orderBy?: Prisma.AttemptAnswerOptionsOrderByWithRelationInput | Prisma.AttemptAnswerOptionsOrderByWithRelationInput[];
    cursor?: Prisma.AttemptAnswerOptionsWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.AttemptAnswerOptionsScalarFieldEnum | Prisma.AttemptAnswerOptionsScalarFieldEnum[];
};
export type AttemptAnswerOptionsFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AttemptAnswerOptionsSelect<ExtArgs> | null;
    omit?: Prisma.AttemptAnswerOptionsOmit<ExtArgs> | null;
    include?: Prisma.AttemptAnswerOptionsInclude<ExtArgs> | null;
    where?: Prisma.AttemptAnswerOptionsWhereInput;
    orderBy?: Prisma.AttemptAnswerOptionsOrderByWithRelationInput | Prisma.AttemptAnswerOptionsOrderByWithRelationInput[];
    cursor?: Prisma.AttemptAnswerOptionsWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.AttemptAnswerOptionsScalarFieldEnum | Prisma.AttemptAnswerOptionsScalarFieldEnum[];
};
export type AttemptAnswerOptionsFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AttemptAnswerOptionsSelect<ExtArgs> | null;
    omit?: Prisma.AttemptAnswerOptionsOmit<ExtArgs> | null;
    include?: Prisma.AttemptAnswerOptionsInclude<ExtArgs> | null;
    where?: Prisma.AttemptAnswerOptionsWhereInput;
    orderBy?: Prisma.AttemptAnswerOptionsOrderByWithRelationInput | Prisma.AttemptAnswerOptionsOrderByWithRelationInput[];
    cursor?: Prisma.AttemptAnswerOptionsWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.AttemptAnswerOptionsScalarFieldEnum | Prisma.AttemptAnswerOptionsScalarFieldEnum[];
};
export type AttemptAnswerOptionsCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AttemptAnswerOptionsSelect<ExtArgs> | null;
    omit?: Prisma.AttemptAnswerOptionsOmit<ExtArgs> | null;
    include?: Prisma.AttemptAnswerOptionsInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.AttemptAnswerOptionsCreateInput, Prisma.AttemptAnswerOptionsUncheckedCreateInput>;
};
export type AttemptAnswerOptionsCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.AttemptAnswerOptionsCreateManyInput | Prisma.AttemptAnswerOptionsCreateManyInput[];
    skipDuplicates?: boolean;
};
export type AttemptAnswerOptionsCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AttemptAnswerOptionsSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.AttemptAnswerOptionsOmit<ExtArgs> | null;
    data: Prisma.AttemptAnswerOptionsCreateManyInput | Prisma.AttemptAnswerOptionsCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.AttemptAnswerOptionsIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type AttemptAnswerOptionsUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AttemptAnswerOptionsSelect<ExtArgs> | null;
    omit?: Prisma.AttemptAnswerOptionsOmit<ExtArgs> | null;
    include?: Prisma.AttemptAnswerOptionsInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.AttemptAnswerOptionsUpdateInput, Prisma.AttemptAnswerOptionsUncheckedUpdateInput>;
    where: Prisma.AttemptAnswerOptionsWhereUniqueInput;
};
export type AttemptAnswerOptionsUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.AttemptAnswerOptionsUpdateManyMutationInput, Prisma.AttemptAnswerOptionsUncheckedUpdateManyInput>;
    where?: Prisma.AttemptAnswerOptionsWhereInput;
    limit?: number;
};
export type AttemptAnswerOptionsUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AttemptAnswerOptionsSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.AttemptAnswerOptionsOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.AttemptAnswerOptionsUpdateManyMutationInput, Prisma.AttemptAnswerOptionsUncheckedUpdateManyInput>;
    where?: Prisma.AttemptAnswerOptionsWhereInput;
    limit?: number;
    include?: Prisma.AttemptAnswerOptionsIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type AttemptAnswerOptionsUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AttemptAnswerOptionsSelect<ExtArgs> | null;
    omit?: Prisma.AttemptAnswerOptionsOmit<ExtArgs> | null;
    include?: Prisma.AttemptAnswerOptionsInclude<ExtArgs> | null;
    where: Prisma.AttemptAnswerOptionsWhereUniqueInput;
    create: Prisma.XOR<Prisma.AttemptAnswerOptionsCreateInput, Prisma.AttemptAnswerOptionsUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.AttemptAnswerOptionsUpdateInput, Prisma.AttemptAnswerOptionsUncheckedUpdateInput>;
};
export type AttemptAnswerOptionsDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AttemptAnswerOptionsSelect<ExtArgs> | null;
    omit?: Prisma.AttemptAnswerOptionsOmit<ExtArgs> | null;
    include?: Prisma.AttemptAnswerOptionsInclude<ExtArgs> | null;
    where: Prisma.AttemptAnswerOptionsWhereUniqueInput;
};
export type AttemptAnswerOptionsDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AttemptAnswerOptionsWhereInput;
    limit?: number;
};
export type AttemptAnswerOptionsDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AttemptAnswerOptionsSelect<ExtArgs> | null;
    omit?: Prisma.AttemptAnswerOptionsOmit<ExtArgs> | null;
    include?: Prisma.AttemptAnswerOptionsInclude<ExtArgs> | null;
};
