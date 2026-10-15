import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type LecturerClassesModel = runtime.Types.Result.DefaultSelection<Prisma.$LecturerClassesPayload>;
export type AggregateLecturerClasses = {
    _count: LecturerClassesCountAggregateOutputType | null;
    _min: LecturerClassesMinAggregateOutputType | null;
    _max: LecturerClassesMaxAggregateOutputType | null;
};
export type LecturerClassesMinAggregateOutputType = {
    lecturer_id: string | null;
    class_id: string | null;
};
export type LecturerClassesMaxAggregateOutputType = {
    lecturer_id: string | null;
    class_id: string | null;
};
export type LecturerClassesCountAggregateOutputType = {
    lecturer_id: number;
    class_id: number;
    _all: number;
};
export type LecturerClassesMinAggregateInputType = {
    lecturer_id?: true;
    class_id?: true;
};
export type LecturerClassesMaxAggregateInputType = {
    lecturer_id?: true;
    class_id?: true;
};
export type LecturerClassesCountAggregateInputType = {
    lecturer_id?: true;
    class_id?: true;
    _all?: true;
};
export type LecturerClassesAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.LecturerClassesWhereInput;
    orderBy?: Prisma.LecturerClassesOrderByWithRelationInput | Prisma.LecturerClassesOrderByWithRelationInput[];
    cursor?: Prisma.LecturerClassesWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | LecturerClassesCountAggregateInputType;
    _min?: LecturerClassesMinAggregateInputType;
    _max?: LecturerClassesMaxAggregateInputType;
};
export type GetLecturerClassesAggregateType<T extends LecturerClassesAggregateArgs> = {
    [P in keyof T & keyof AggregateLecturerClasses]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateLecturerClasses[P]> : Prisma.GetScalarType<T[P], AggregateLecturerClasses[P]>;
};
export type LecturerClassesGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.LecturerClassesWhereInput;
    orderBy?: Prisma.LecturerClassesOrderByWithAggregationInput | Prisma.LecturerClassesOrderByWithAggregationInput[];
    by: Prisma.LecturerClassesScalarFieldEnum[] | Prisma.LecturerClassesScalarFieldEnum;
    having?: Prisma.LecturerClassesScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: LecturerClassesCountAggregateInputType | true;
    _min?: LecturerClassesMinAggregateInputType;
    _max?: LecturerClassesMaxAggregateInputType;
};
export type LecturerClassesGroupByOutputType = {
    lecturer_id: string;
    class_id: string;
    _count: LecturerClassesCountAggregateOutputType | null;
    _min: LecturerClassesMinAggregateOutputType | null;
    _max: LecturerClassesMaxAggregateOutputType | null;
};
export type GetLecturerClassesGroupByPayload<T extends LecturerClassesGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<LecturerClassesGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof LecturerClassesGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], LecturerClassesGroupByOutputType[P]> : Prisma.GetScalarType<T[P], LecturerClassesGroupByOutputType[P]>;
}>>;
export type LecturerClassesWhereInput = {
    AND?: Prisma.LecturerClassesWhereInput | Prisma.LecturerClassesWhereInput[];
    OR?: Prisma.LecturerClassesWhereInput[];
    NOT?: Prisma.LecturerClassesWhereInput | Prisma.LecturerClassesWhereInput[];
    lecturer_id?: Prisma.UuidFilter<"LecturerClasses"> | string;
    class_id?: Prisma.UuidFilter<"LecturerClasses"> | string;
    lecturer_id_relation?: Prisma.XOR<Prisma.LecturersScalarRelationFilter, Prisma.LecturersWhereInput>;
    class_id_relation?: Prisma.XOR<Prisma.ClassesScalarRelationFilter, Prisma.ClassesWhereInput>;
};
export type LecturerClassesOrderByWithRelationInput = {
    lecturer_id?: Prisma.SortOrder;
    class_id?: Prisma.SortOrder;
    lecturer_id_relation?: Prisma.LecturersOrderByWithRelationInput;
    class_id_relation?: Prisma.ClassesOrderByWithRelationInput;
};
export type LecturerClassesWhereUniqueInput = Prisma.AtLeast<{
    lecturer_id_class_id?: Prisma.LecturerClassesLecturer_idClass_idCompoundUniqueInput;
    AND?: Prisma.LecturerClassesWhereInput | Prisma.LecturerClassesWhereInput[];
    OR?: Prisma.LecturerClassesWhereInput[];
    NOT?: Prisma.LecturerClassesWhereInput | Prisma.LecturerClassesWhereInput[];
    lecturer_id?: Prisma.UuidFilter<"LecturerClasses"> | string;
    class_id?: Prisma.UuidFilter<"LecturerClasses"> | string;
    lecturer_id_relation?: Prisma.XOR<Prisma.LecturersScalarRelationFilter, Prisma.LecturersWhereInput>;
    class_id_relation?: Prisma.XOR<Prisma.ClassesScalarRelationFilter, Prisma.ClassesWhereInput>;
}, "lecturer_id_class_id">;
export type LecturerClassesOrderByWithAggregationInput = {
    lecturer_id?: Prisma.SortOrder;
    class_id?: Prisma.SortOrder;
    _count?: Prisma.LecturerClassesCountOrderByAggregateInput;
    _max?: Prisma.LecturerClassesMaxOrderByAggregateInput;
    _min?: Prisma.LecturerClassesMinOrderByAggregateInput;
};
export type LecturerClassesScalarWhereWithAggregatesInput = {
    AND?: Prisma.LecturerClassesScalarWhereWithAggregatesInput | Prisma.LecturerClassesScalarWhereWithAggregatesInput[];
    OR?: Prisma.LecturerClassesScalarWhereWithAggregatesInput[];
    NOT?: Prisma.LecturerClassesScalarWhereWithAggregatesInput | Prisma.LecturerClassesScalarWhereWithAggregatesInput[];
    lecturer_id?: Prisma.UuidWithAggregatesFilter<"LecturerClasses"> | string;
    class_id?: Prisma.UuidWithAggregatesFilter<"LecturerClasses"> | string;
};
export type LecturerClassesCreateInput = {
    lecturer_id_relation: Prisma.LecturersCreateNestedOneWithoutLecturer_classes_lecturer_id_relInput;
    class_id_relation: Prisma.ClassesCreateNestedOneWithoutLecturer_classes_class_id_relInput;
};
export type LecturerClassesUncheckedCreateInput = {
    lecturer_id: string;
    class_id: string;
};
export type LecturerClassesUpdateInput = {
    lecturer_id_relation?: Prisma.LecturersUpdateOneRequiredWithoutLecturer_classes_lecturer_id_relNestedInput;
    class_id_relation?: Prisma.ClassesUpdateOneRequiredWithoutLecturer_classes_class_id_relNestedInput;
};
export type LecturerClassesUncheckedUpdateInput = {
    lecturer_id?: Prisma.StringFieldUpdateOperationsInput | string;
    class_id?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type LecturerClassesCreateManyInput = {
    lecturer_id: string;
    class_id: string;
};
export type LecturerClassesUpdateManyMutationInput = {};
export type LecturerClassesUncheckedUpdateManyInput = {
    lecturer_id?: Prisma.StringFieldUpdateOperationsInput | string;
    class_id?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type LecturerClassesListRelationFilter = {
    every?: Prisma.LecturerClassesWhereInput;
    some?: Prisma.LecturerClassesWhereInput;
    none?: Prisma.LecturerClassesWhereInput;
};
export type LecturerClassesOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type LecturerClassesLecturer_idClass_idCompoundUniqueInput = {
    lecturer_id: string;
    class_id: string;
};
export type LecturerClassesCountOrderByAggregateInput = {
    lecturer_id?: Prisma.SortOrder;
    class_id?: Prisma.SortOrder;
};
export type LecturerClassesMaxOrderByAggregateInput = {
    lecturer_id?: Prisma.SortOrder;
    class_id?: Prisma.SortOrder;
};
export type LecturerClassesMinOrderByAggregateInput = {
    lecturer_id?: Prisma.SortOrder;
    class_id?: Prisma.SortOrder;
};
export type LecturerClassesCreateNestedManyWithoutClass_id_relationInput = {
    create?: Prisma.XOR<Prisma.LecturerClassesCreateWithoutClass_id_relationInput, Prisma.LecturerClassesUncheckedCreateWithoutClass_id_relationInput> | Prisma.LecturerClassesCreateWithoutClass_id_relationInput[] | Prisma.LecturerClassesUncheckedCreateWithoutClass_id_relationInput[];
    connectOrCreate?: Prisma.LecturerClassesCreateOrConnectWithoutClass_id_relationInput | Prisma.LecturerClassesCreateOrConnectWithoutClass_id_relationInput[];
    createMany?: Prisma.LecturerClassesCreateManyClass_id_relationInputEnvelope;
    connect?: Prisma.LecturerClassesWhereUniqueInput | Prisma.LecturerClassesWhereUniqueInput[];
};
export type LecturerClassesUncheckedCreateNestedManyWithoutClass_id_relationInput = {
    create?: Prisma.XOR<Prisma.LecturerClassesCreateWithoutClass_id_relationInput, Prisma.LecturerClassesUncheckedCreateWithoutClass_id_relationInput> | Prisma.LecturerClassesCreateWithoutClass_id_relationInput[] | Prisma.LecturerClassesUncheckedCreateWithoutClass_id_relationInput[];
    connectOrCreate?: Prisma.LecturerClassesCreateOrConnectWithoutClass_id_relationInput | Prisma.LecturerClassesCreateOrConnectWithoutClass_id_relationInput[];
    createMany?: Prisma.LecturerClassesCreateManyClass_id_relationInputEnvelope;
    connect?: Prisma.LecturerClassesWhereUniqueInput | Prisma.LecturerClassesWhereUniqueInput[];
};
export type LecturerClassesUpdateManyWithoutClass_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.LecturerClassesCreateWithoutClass_id_relationInput, Prisma.LecturerClassesUncheckedCreateWithoutClass_id_relationInput> | Prisma.LecturerClassesCreateWithoutClass_id_relationInput[] | Prisma.LecturerClassesUncheckedCreateWithoutClass_id_relationInput[];
    connectOrCreate?: Prisma.LecturerClassesCreateOrConnectWithoutClass_id_relationInput | Prisma.LecturerClassesCreateOrConnectWithoutClass_id_relationInput[];
    upsert?: Prisma.LecturerClassesUpsertWithWhereUniqueWithoutClass_id_relationInput | Prisma.LecturerClassesUpsertWithWhereUniqueWithoutClass_id_relationInput[];
    createMany?: Prisma.LecturerClassesCreateManyClass_id_relationInputEnvelope;
    set?: Prisma.LecturerClassesWhereUniqueInput | Prisma.LecturerClassesWhereUniqueInput[];
    disconnect?: Prisma.LecturerClassesWhereUniqueInput | Prisma.LecturerClassesWhereUniqueInput[];
    delete?: Prisma.LecturerClassesWhereUniqueInput | Prisma.LecturerClassesWhereUniqueInput[];
    connect?: Prisma.LecturerClassesWhereUniqueInput | Prisma.LecturerClassesWhereUniqueInput[];
    update?: Prisma.LecturerClassesUpdateWithWhereUniqueWithoutClass_id_relationInput | Prisma.LecturerClassesUpdateWithWhereUniqueWithoutClass_id_relationInput[];
    updateMany?: Prisma.LecturerClassesUpdateManyWithWhereWithoutClass_id_relationInput | Prisma.LecturerClassesUpdateManyWithWhereWithoutClass_id_relationInput[];
    deleteMany?: Prisma.LecturerClassesScalarWhereInput | Prisma.LecturerClassesScalarWhereInput[];
};
export type LecturerClassesUncheckedUpdateManyWithoutClass_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.LecturerClassesCreateWithoutClass_id_relationInput, Prisma.LecturerClassesUncheckedCreateWithoutClass_id_relationInput> | Prisma.LecturerClassesCreateWithoutClass_id_relationInput[] | Prisma.LecturerClassesUncheckedCreateWithoutClass_id_relationInput[];
    connectOrCreate?: Prisma.LecturerClassesCreateOrConnectWithoutClass_id_relationInput | Prisma.LecturerClassesCreateOrConnectWithoutClass_id_relationInput[];
    upsert?: Prisma.LecturerClassesUpsertWithWhereUniqueWithoutClass_id_relationInput | Prisma.LecturerClassesUpsertWithWhereUniqueWithoutClass_id_relationInput[];
    createMany?: Prisma.LecturerClassesCreateManyClass_id_relationInputEnvelope;
    set?: Prisma.LecturerClassesWhereUniqueInput | Prisma.LecturerClassesWhereUniqueInput[];
    disconnect?: Prisma.LecturerClassesWhereUniqueInput | Prisma.LecturerClassesWhereUniqueInput[];
    delete?: Prisma.LecturerClassesWhereUniqueInput | Prisma.LecturerClassesWhereUniqueInput[];
    connect?: Prisma.LecturerClassesWhereUniqueInput | Prisma.LecturerClassesWhereUniqueInput[];
    update?: Prisma.LecturerClassesUpdateWithWhereUniqueWithoutClass_id_relationInput | Prisma.LecturerClassesUpdateWithWhereUniqueWithoutClass_id_relationInput[];
    updateMany?: Prisma.LecturerClassesUpdateManyWithWhereWithoutClass_id_relationInput | Prisma.LecturerClassesUpdateManyWithWhereWithoutClass_id_relationInput[];
    deleteMany?: Prisma.LecturerClassesScalarWhereInput | Prisma.LecturerClassesScalarWhereInput[];
};
export type LecturerClassesCreateNestedManyWithoutLecturer_id_relationInput = {
    create?: Prisma.XOR<Prisma.LecturerClassesCreateWithoutLecturer_id_relationInput, Prisma.LecturerClassesUncheckedCreateWithoutLecturer_id_relationInput> | Prisma.LecturerClassesCreateWithoutLecturer_id_relationInput[] | Prisma.LecturerClassesUncheckedCreateWithoutLecturer_id_relationInput[];
    connectOrCreate?: Prisma.LecturerClassesCreateOrConnectWithoutLecturer_id_relationInput | Prisma.LecturerClassesCreateOrConnectWithoutLecturer_id_relationInput[];
    createMany?: Prisma.LecturerClassesCreateManyLecturer_id_relationInputEnvelope;
    connect?: Prisma.LecturerClassesWhereUniqueInput | Prisma.LecturerClassesWhereUniqueInput[];
};
export type LecturerClassesUncheckedCreateNestedManyWithoutLecturer_id_relationInput = {
    create?: Prisma.XOR<Prisma.LecturerClassesCreateWithoutLecturer_id_relationInput, Prisma.LecturerClassesUncheckedCreateWithoutLecturer_id_relationInput> | Prisma.LecturerClassesCreateWithoutLecturer_id_relationInput[] | Prisma.LecturerClassesUncheckedCreateWithoutLecturer_id_relationInput[];
    connectOrCreate?: Prisma.LecturerClassesCreateOrConnectWithoutLecturer_id_relationInput | Prisma.LecturerClassesCreateOrConnectWithoutLecturer_id_relationInput[];
    createMany?: Prisma.LecturerClassesCreateManyLecturer_id_relationInputEnvelope;
    connect?: Prisma.LecturerClassesWhereUniqueInput | Prisma.LecturerClassesWhereUniqueInput[];
};
export type LecturerClassesUpdateManyWithoutLecturer_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.LecturerClassesCreateWithoutLecturer_id_relationInput, Prisma.LecturerClassesUncheckedCreateWithoutLecturer_id_relationInput> | Prisma.LecturerClassesCreateWithoutLecturer_id_relationInput[] | Prisma.LecturerClassesUncheckedCreateWithoutLecturer_id_relationInput[];
    connectOrCreate?: Prisma.LecturerClassesCreateOrConnectWithoutLecturer_id_relationInput | Prisma.LecturerClassesCreateOrConnectWithoutLecturer_id_relationInput[];
    upsert?: Prisma.LecturerClassesUpsertWithWhereUniqueWithoutLecturer_id_relationInput | Prisma.LecturerClassesUpsertWithWhereUniqueWithoutLecturer_id_relationInput[];
    createMany?: Prisma.LecturerClassesCreateManyLecturer_id_relationInputEnvelope;
    set?: Prisma.LecturerClassesWhereUniqueInput | Prisma.LecturerClassesWhereUniqueInput[];
    disconnect?: Prisma.LecturerClassesWhereUniqueInput | Prisma.LecturerClassesWhereUniqueInput[];
    delete?: Prisma.LecturerClassesWhereUniqueInput | Prisma.LecturerClassesWhereUniqueInput[];
    connect?: Prisma.LecturerClassesWhereUniqueInput | Prisma.LecturerClassesWhereUniqueInput[];
    update?: Prisma.LecturerClassesUpdateWithWhereUniqueWithoutLecturer_id_relationInput | Prisma.LecturerClassesUpdateWithWhereUniqueWithoutLecturer_id_relationInput[];
    updateMany?: Prisma.LecturerClassesUpdateManyWithWhereWithoutLecturer_id_relationInput | Prisma.LecturerClassesUpdateManyWithWhereWithoutLecturer_id_relationInput[];
    deleteMany?: Prisma.LecturerClassesScalarWhereInput | Prisma.LecturerClassesScalarWhereInput[];
};
export type LecturerClassesUncheckedUpdateManyWithoutLecturer_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.LecturerClassesCreateWithoutLecturer_id_relationInput, Prisma.LecturerClassesUncheckedCreateWithoutLecturer_id_relationInput> | Prisma.LecturerClassesCreateWithoutLecturer_id_relationInput[] | Prisma.LecturerClassesUncheckedCreateWithoutLecturer_id_relationInput[];
    connectOrCreate?: Prisma.LecturerClassesCreateOrConnectWithoutLecturer_id_relationInput | Prisma.LecturerClassesCreateOrConnectWithoutLecturer_id_relationInput[];
    upsert?: Prisma.LecturerClassesUpsertWithWhereUniqueWithoutLecturer_id_relationInput | Prisma.LecturerClassesUpsertWithWhereUniqueWithoutLecturer_id_relationInput[];
    createMany?: Prisma.LecturerClassesCreateManyLecturer_id_relationInputEnvelope;
    set?: Prisma.LecturerClassesWhereUniqueInput | Prisma.LecturerClassesWhereUniqueInput[];
    disconnect?: Prisma.LecturerClassesWhereUniqueInput | Prisma.LecturerClassesWhereUniqueInput[];
    delete?: Prisma.LecturerClassesWhereUniqueInput | Prisma.LecturerClassesWhereUniqueInput[];
    connect?: Prisma.LecturerClassesWhereUniqueInput | Prisma.LecturerClassesWhereUniqueInput[];
    update?: Prisma.LecturerClassesUpdateWithWhereUniqueWithoutLecturer_id_relationInput | Prisma.LecturerClassesUpdateWithWhereUniqueWithoutLecturer_id_relationInput[];
    updateMany?: Prisma.LecturerClassesUpdateManyWithWhereWithoutLecturer_id_relationInput | Prisma.LecturerClassesUpdateManyWithWhereWithoutLecturer_id_relationInput[];
    deleteMany?: Prisma.LecturerClassesScalarWhereInput | Prisma.LecturerClassesScalarWhereInput[];
};
export type LecturerClassesCreateWithoutClass_id_relationInput = {
    lecturer_id_relation: Prisma.LecturersCreateNestedOneWithoutLecturer_classes_lecturer_id_relInput;
};
export type LecturerClassesUncheckedCreateWithoutClass_id_relationInput = {
    lecturer_id: string;
};
export type LecturerClassesCreateOrConnectWithoutClass_id_relationInput = {
    where: Prisma.LecturerClassesWhereUniqueInput;
    create: Prisma.XOR<Prisma.LecturerClassesCreateWithoutClass_id_relationInput, Prisma.LecturerClassesUncheckedCreateWithoutClass_id_relationInput>;
};
export type LecturerClassesCreateManyClass_id_relationInputEnvelope = {
    data: Prisma.LecturerClassesCreateManyClass_id_relationInput | Prisma.LecturerClassesCreateManyClass_id_relationInput[];
    skipDuplicates?: boolean;
};
export type LecturerClassesUpsertWithWhereUniqueWithoutClass_id_relationInput = {
    where: Prisma.LecturerClassesWhereUniqueInput;
    update: Prisma.XOR<Prisma.LecturerClassesUpdateWithoutClass_id_relationInput, Prisma.LecturerClassesUncheckedUpdateWithoutClass_id_relationInput>;
    create: Prisma.XOR<Prisma.LecturerClassesCreateWithoutClass_id_relationInput, Prisma.LecturerClassesUncheckedCreateWithoutClass_id_relationInput>;
};
export type LecturerClassesUpdateWithWhereUniqueWithoutClass_id_relationInput = {
    where: Prisma.LecturerClassesWhereUniqueInput;
    data: Prisma.XOR<Prisma.LecturerClassesUpdateWithoutClass_id_relationInput, Prisma.LecturerClassesUncheckedUpdateWithoutClass_id_relationInput>;
};
export type LecturerClassesUpdateManyWithWhereWithoutClass_id_relationInput = {
    where: Prisma.LecturerClassesScalarWhereInput;
    data: Prisma.XOR<Prisma.LecturerClassesUpdateManyMutationInput, Prisma.LecturerClassesUncheckedUpdateManyWithoutClass_id_relationInput>;
};
export type LecturerClassesScalarWhereInput = {
    AND?: Prisma.LecturerClassesScalarWhereInput | Prisma.LecturerClassesScalarWhereInput[];
    OR?: Prisma.LecturerClassesScalarWhereInput[];
    NOT?: Prisma.LecturerClassesScalarWhereInput | Prisma.LecturerClassesScalarWhereInput[];
    lecturer_id?: Prisma.UuidFilter<"LecturerClasses"> | string;
    class_id?: Prisma.UuidFilter<"LecturerClasses"> | string;
};
export type LecturerClassesCreateWithoutLecturer_id_relationInput = {
    class_id_relation: Prisma.ClassesCreateNestedOneWithoutLecturer_classes_class_id_relInput;
};
export type LecturerClassesUncheckedCreateWithoutLecturer_id_relationInput = {
    class_id: string;
};
export type LecturerClassesCreateOrConnectWithoutLecturer_id_relationInput = {
    where: Prisma.LecturerClassesWhereUniqueInput;
    create: Prisma.XOR<Prisma.LecturerClassesCreateWithoutLecturer_id_relationInput, Prisma.LecturerClassesUncheckedCreateWithoutLecturer_id_relationInput>;
};
export type LecturerClassesCreateManyLecturer_id_relationInputEnvelope = {
    data: Prisma.LecturerClassesCreateManyLecturer_id_relationInput | Prisma.LecturerClassesCreateManyLecturer_id_relationInput[];
    skipDuplicates?: boolean;
};
export type LecturerClassesUpsertWithWhereUniqueWithoutLecturer_id_relationInput = {
    where: Prisma.LecturerClassesWhereUniqueInput;
    update: Prisma.XOR<Prisma.LecturerClassesUpdateWithoutLecturer_id_relationInput, Prisma.LecturerClassesUncheckedUpdateWithoutLecturer_id_relationInput>;
    create: Prisma.XOR<Prisma.LecturerClassesCreateWithoutLecturer_id_relationInput, Prisma.LecturerClassesUncheckedCreateWithoutLecturer_id_relationInput>;
};
export type LecturerClassesUpdateWithWhereUniqueWithoutLecturer_id_relationInput = {
    where: Prisma.LecturerClassesWhereUniqueInput;
    data: Prisma.XOR<Prisma.LecturerClassesUpdateWithoutLecturer_id_relationInput, Prisma.LecturerClassesUncheckedUpdateWithoutLecturer_id_relationInput>;
};
export type LecturerClassesUpdateManyWithWhereWithoutLecturer_id_relationInput = {
    where: Prisma.LecturerClassesScalarWhereInput;
    data: Prisma.XOR<Prisma.LecturerClassesUpdateManyMutationInput, Prisma.LecturerClassesUncheckedUpdateManyWithoutLecturer_id_relationInput>;
};
export type LecturerClassesCreateManyClass_id_relationInput = {
    lecturer_id: string;
};
export type LecturerClassesUpdateWithoutClass_id_relationInput = {
    lecturer_id_relation?: Prisma.LecturersUpdateOneRequiredWithoutLecturer_classes_lecturer_id_relNestedInput;
};
export type LecturerClassesUncheckedUpdateWithoutClass_id_relationInput = {
    lecturer_id?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type LecturerClassesUncheckedUpdateManyWithoutClass_id_relationInput = {
    lecturer_id?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type LecturerClassesCreateManyLecturer_id_relationInput = {
    class_id: string;
};
export type LecturerClassesUpdateWithoutLecturer_id_relationInput = {
    class_id_relation?: Prisma.ClassesUpdateOneRequiredWithoutLecturer_classes_class_id_relNestedInput;
};
export type LecturerClassesUncheckedUpdateWithoutLecturer_id_relationInput = {
    class_id?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type LecturerClassesUncheckedUpdateManyWithoutLecturer_id_relationInput = {
    class_id?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type LecturerClassesSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    lecturer_id?: boolean;
    class_id?: boolean;
    lecturer_id_relation?: boolean | Prisma.LecturersDefaultArgs<ExtArgs>;
    class_id_relation?: boolean | Prisma.ClassesDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["lecturerClasses"]>;
export type LecturerClassesSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    lecturer_id?: boolean;
    class_id?: boolean;
    lecturer_id_relation?: boolean | Prisma.LecturersDefaultArgs<ExtArgs>;
    class_id_relation?: boolean | Prisma.ClassesDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["lecturerClasses"]>;
export type LecturerClassesSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    lecturer_id?: boolean;
    class_id?: boolean;
    lecturer_id_relation?: boolean | Prisma.LecturersDefaultArgs<ExtArgs>;
    class_id_relation?: boolean | Prisma.ClassesDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["lecturerClasses"]>;
export type LecturerClassesSelectScalar = {
    lecturer_id?: boolean;
    class_id?: boolean;
};
export type LecturerClassesOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"lecturer_id" | "class_id", ExtArgs["result"]["lecturerClasses"]>;
export type LecturerClassesInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    lecturer_id_relation?: boolean | Prisma.LecturersDefaultArgs<ExtArgs>;
    class_id_relation?: boolean | Prisma.ClassesDefaultArgs<ExtArgs>;
};
export type LecturerClassesIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    lecturer_id_relation?: boolean | Prisma.LecturersDefaultArgs<ExtArgs>;
    class_id_relation?: boolean | Prisma.ClassesDefaultArgs<ExtArgs>;
};
export type LecturerClassesIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    lecturer_id_relation?: boolean | Prisma.LecturersDefaultArgs<ExtArgs>;
    class_id_relation?: boolean | Prisma.ClassesDefaultArgs<ExtArgs>;
};
export type $LecturerClassesPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "LecturerClasses";
    objects: {
        lecturer_id_relation: Prisma.$LecturersPayload<ExtArgs>;
        class_id_relation: Prisma.$ClassesPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        lecturer_id: string;
        class_id: string;
    }, ExtArgs["result"]["lecturerClasses"]>;
    composites: {};
};
export type LecturerClassesGetPayload<S extends boolean | null | undefined | LecturerClassesDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$LecturerClassesPayload, S>;
export type LecturerClassesCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<LecturerClassesFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: LecturerClassesCountAggregateInputType | true;
};
export interface LecturerClassesDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['LecturerClasses'];
        meta: {
            name: 'LecturerClasses';
        };
    };
    findUnique<T extends LecturerClassesFindUniqueArgs>(args: Prisma.SelectSubset<T, LecturerClassesFindUniqueArgs<ExtArgs>>): Prisma.Prisma__LecturerClassesClient<runtime.Types.Result.GetResult<Prisma.$LecturerClassesPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends LecturerClassesFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, LecturerClassesFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__LecturerClassesClient<runtime.Types.Result.GetResult<Prisma.$LecturerClassesPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends LecturerClassesFindFirstArgs>(args?: Prisma.SelectSubset<T, LecturerClassesFindFirstArgs<ExtArgs>>): Prisma.Prisma__LecturerClassesClient<runtime.Types.Result.GetResult<Prisma.$LecturerClassesPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends LecturerClassesFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, LecturerClassesFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__LecturerClassesClient<runtime.Types.Result.GetResult<Prisma.$LecturerClassesPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends LecturerClassesFindManyArgs>(args?: Prisma.SelectSubset<T, LecturerClassesFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$LecturerClassesPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends LecturerClassesCreateArgs>(args: Prisma.SelectSubset<T, LecturerClassesCreateArgs<ExtArgs>>): Prisma.Prisma__LecturerClassesClient<runtime.Types.Result.GetResult<Prisma.$LecturerClassesPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends LecturerClassesCreateManyArgs>(args?: Prisma.SelectSubset<T, LecturerClassesCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends LecturerClassesCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, LecturerClassesCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$LecturerClassesPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends LecturerClassesDeleteArgs>(args: Prisma.SelectSubset<T, LecturerClassesDeleteArgs<ExtArgs>>): Prisma.Prisma__LecturerClassesClient<runtime.Types.Result.GetResult<Prisma.$LecturerClassesPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends LecturerClassesUpdateArgs>(args: Prisma.SelectSubset<T, LecturerClassesUpdateArgs<ExtArgs>>): Prisma.Prisma__LecturerClassesClient<runtime.Types.Result.GetResult<Prisma.$LecturerClassesPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends LecturerClassesDeleteManyArgs>(args?: Prisma.SelectSubset<T, LecturerClassesDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends LecturerClassesUpdateManyArgs>(args: Prisma.SelectSubset<T, LecturerClassesUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends LecturerClassesUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, LecturerClassesUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$LecturerClassesPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends LecturerClassesUpsertArgs>(args: Prisma.SelectSubset<T, LecturerClassesUpsertArgs<ExtArgs>>): Prisma.Prisma__LecturerClassesClient<runtime.Types.Result.GetResult<Prisma.$LecturerClassesPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends LecturerClassesCountArgs>(args?: Prisma.Subset<T, LecturerClassesCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], LecturerClassesCountAggregateOutputType> : number>;
    aggregate<T extends LecturerClassesAggregateArgs>(args: Prisma.Subset<T, LecturerClassesAggregateArgs>): Prisma.PrismaPromise<GetLecturerClassesAggregateType<T>>;
    groupBy<T extends LecturerClassesGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: LecturerClassesGroupByArgs['orderBy'];
    } : {
        orderBy?: LecturerClassesGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, LecturerClassesGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetLecturerClassesGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: LecturerClassesFieldRefs;
}
export interface Prisma__LecturerClassesClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    lecturer_id_relation<T extends Prisma.LecturersDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.LecturersDefaultArgs<ExtArgs>>): Prisma.Prisma__LecturersClient<runtime.Types.Result.GetResult<Prisma.$LecturersPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    class_id_relation<T extends Prisma.ClassesDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.ClassesDefaultArgs<ExtArgs>>): Prisma.Prisma__ClassesClient<runtime.Types.Result.GetResult<Prisma.$ClassesPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface LecturerClassesFieldRefs {
    readonly lecturer_id: Prisma.FieldRef<"LecturerClasses", 'String'>;
    readonly class_id: Prisma.FieldRef<"LecturerClasses", 'String'>;
}
export type LecturerClassesFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LecturerClassesSelect<ExtArgs> | null;
    omit?: Prisma.LecturerClassesOmit<ExtArgs> | null;
    include?: Prisma.LecturerClassesInclude<ExtArgs> | null;
    where: Prisma.LecturerClassesWhereUniqueInput;
};
export type LecturerClassesFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LecturerClassesSelect<ExtArgs> | null;
    omit?: Prisma.LecturerClassesOmit<ExtArgs> | null;
    include?: Prisma.LecturerClassesInclude<ExtArgs> | null;
    where: Prisma.LecturerClassesWhereUniqueInput;
};
export type LecturerClassesFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LecturerClassesSelect<ExtArgs> | null;
    omit?: Prisma.LecturerClassesOmit<ExtArgs> | null;
    include?: Prisma.LecturerClassesInclude<ExtArgs> | null;
    where?: Prisma.LecturerClassesWhereInput;
    orderBy?: Prisma.LecturerClassesOrderByWithRelationInput | Prisma.LecturerClassesOrderByWithRelationInput[];
    cursor?: Prisma.LecturerClassesWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.LecturerClassesScalarFieldEnum | Prisma.LecturerClassesScalarFieldEnum[];
};
export type LecturerClassesFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LecturerClassesSelect<ExtArgs> | null;
    omit?: Prisma.LecturerClassesOmit<ExtArgs> | null;
    include?: Prisma.LecturerClassesInclude<ExtArgs> | null;
    where?: Prisma.LecturerClassesWhereInput;
    orderBy?: Prisma.LecturerClassesOrderByWithRelationInput | Prisma.LecturerClassesOrderByWithRelationInput[];
    cursor?: Prisma.LecturerClassesWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.LecturerClassesScalarFieldEnum | Prisma.LecturerClassesScalarFieldEnum[];
};
export type LecturerClassesFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LecturerClassesSelect<ExtArgs> | null;
    omit?: Prisma.LecturerClassesOmit<ExtArgs> | null;
    include?: Prisma.LecturerClassesInclude<ExtArgs> | null;
    where?: Prisma.LecturerClassesWhereInput;
    orderBy?: Prisma.LecturerClassesOrderByWithRelationInput | Prisma.LecturerClassesOrderByWithRelationInput[];
    cursor?: Prisma.LecturerClassesWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.LecturerClassesScalarFieldEnum | Prisma.LecturerClassesScalarFieldEnum[];
};
export type LecturerClassesCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LecturerClassesSelect<ExtArgs> | null;
    omit?: Prisma.LecturerClassesOmit<ExtArgs> | null;
    include?: Prisma.LecturerClassesInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.LecturerClassesCreateInput, Prisma.LecturerClassesUncheckedCreateInput>;
};
export type LecturerClassesCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.LecturerClassesCreateManyInput | Prisma.LecturerClassesCreateManyInput[];
    skipDuplicates?: boolean;
};
export type LecturerClassesCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LecturerClassesSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.LecturerClassesOmit<ExtArgs> | null;
    data: Prisma.LecturerClassesCreateManyInput | Prisma.LecturerClassesCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.LecturerClassesIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type LecturerClassesUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LecturerClassesSelect<ExtArgs> | null;
    omit?: Prisma.LecturerClassesOmit<ExtArgs> | null;
    include?: Prisma.LecturerClassesInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.LecturerClassesUpdateInput, Prisma.LecturerClassesUncheckedUpdateInput>;
    where: Prisma.LecturerClassesWhereUniqueInput;
};
export type LecturerClassesUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.LecturerClassesUpdateManyMutationInput, Prisma.LecturerClassesUncheckedUpdateManyInput>;
    where?: Prisma.LecturerClassesWhereInput;
    limit?: number;
};
export type LecturerClassesUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LecturerClassesSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.LecturerClassesOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.LecturerClassesUpdateManyMutationInput, Prisma.LecturerClassesUncheckedUpdateManyInput>;
    where?: Prisma.LecturerClassesWhereInput;
    limit?: number;
    include?: Prisma.LecturerClassesIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type LecturerClassesUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LecturerClassesSelect<ExtArgs> | null;
    omit?: Prisma.LecturerClassesOmit<ExtArgs> | null;
    include?: Prisma.LecturerClassesInclude<ExtArgs> | null;
    where: Prisma.LecturerClassesWhereUniqueInput;
    create: Prisma.XOR<Prisma.LecturerClassesCreateInput, Prisma.LecturerClassesUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.LecturerClassesUpdateInput, Prisma.LecturerClassesUncheckedUpdateInput>;
};
export type LecturerClassesDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LecturerClassesSelect<ExtArgs> | null;
    omit?: Prisma.LecturerClassesOmit<ExtArgs> | null;
    include?: Prisma.LecturerClassesInclude<ExtArgs> | null;
    where: Prisma.LecturerClassesWhereUniqueInput;
};
export type LecturerClassesDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.LecturerClassesWhereInput;
    limit?: number;
};
export type LecturerClassesDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LecturerClassesSelect<ExtArgs> | null;
    omit?: Prisma.LecturerClassesOmit<ExtArgs> | null;
    include?: Prisma.LecturerClassesInclude<ExtArgs> | null;
};
