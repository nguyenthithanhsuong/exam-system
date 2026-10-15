import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type FacultiesModel = runtime.Types.Result.DefaultSelection<Prisma.$FacultiesPayload>;
export type AggregateFaculties = {
    _count: FacultiesCountAggregateOutputType | null;
    _min: FacultiesMinAggregateOutputType | null;
    _max: FacultiesMaxAggregateOutputType | null;
};
export type FacultiesMinAggregateOutputType = {
    id: string | null;
    code: string | null;
    name: string | null;
    dean_user_id: string | null;
};
export type FacultiesMaxAggregateOutputType = {
    id: string | null;
    code: string | null;
    name: string | null;
    dean_user_id: string | null;
};
export type FacultiesCountAggregateOutputType = {
    id: number;
    code: number;
    name: number;
    dean_user_id: number;
    _all: number;
};
export type FacultiesMinAggregateInputType = {
    id?: true;
    code?: true;
    name?: true;
    dean_user_id?: true;
};
export type FacultiesMaxAggregateInputType = {
    id?: true;
    code?: true;
    name?: true;
    dean_user_id?: true;
};
export type FacultiesCountAggregateInputType = {
    id?: true;
    code?: true;
    name?: true;
    dean_user_id?: true;
    _all?: true;
};
export type FacultiesAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.FacultiesWhereInput;
    orderBy?: Prisma.FacultiesOrderByWithRelationInput | Prisma.FacultiesOrderByWithRelationInput[];
    cursor?: Prisma.FacultiesWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | FacultiesCountAggregateInputType;
    _min?: FacultiesMinAggregateInputType;
    _max?: FacultiesMaxAggregateInputType;
};
export type GetFacultiesAggregateType<T extends FacultiesAggregateArgs> = {
    [P in keyof T & keyof AggregateFaculties]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateFaculties[P]> : Prisma.GetScalarType<T[P], AggregateFaculties[P]>;
};
export type FacultiesGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.FacultiesWhereInput;
    orderBy?: Prisma.FacultiesOrderByWithAggregationInput | Prisma.FacultiesOrderByWithAggregationInput[];
    by: Prisma.FacultiesScalarFieldEnum[] | Prisma.FacultiesScalarFieldEnum;
    having?: Prisma.FacultiesScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: FacultiesCountAggregateInputType | true;
    _min?: FacultiesMinAggregateInputType;
    _max?: FacultiesMaxAggregateInputType;
};
export type FacultiesGroupByOutputType = {
    id: string;
    code: string;
    name: string;
    dean_user_id: string | null;
    _count: FacultiesCountAggregateOutputType | null;
    _min: FacultiesMinAggregateOutputType | null;
    _max: FacultiesMaxAggregateOutputType | null;
};
export type GetFacultiesGroupByPayload<T extends FacultiesGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<FacultiesGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof FacultiesGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], FacultiesGroupByOutputType[P]> : Prisma.GetScalarType<T[P], FacultiesGroupByOutputType[P]>;
}>>;
export type FacultiesWhereInput = {
    AND?: Prisma.FacultiesWhereInput | Prisma.FacultiesWhereInput[];
    OR?: Prisma.FacultiesWhereInput[];
    NOT?: Prisma.FacultiesWhereInput | Prisma.FacultiesWhereInput[];
    id?: Prisma.UuidFilter<"Faculties"> | string;
    code?: Prisma.StringFilter<"Faculties"> | string;
    name?: Prisma.StringFilter<"Faculties"> | string;
    dean_user_id?: Prisma.UuidNullableFilter<"Faculties"> | string | null;
    dean_user_id_relation?: Prisma.XOR<Prisma.UsersNullableScalarRelationFilter, Prisma.UsersWhereInput> | null;
    classes_faculty_id_rel?: Prisma.ClassesListRelationFilter;
    lecturers_faculty_id_rel?: Prisma.LecturersListRelationFilter;
    subjects_faculty_id_rel?: Prisma.SubjectsListRelationFilter;
};
export type FacultiesOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    dean_user_id?: Prisma.SortOrderInput | Prisma.SortOrder;
    dean_user_id_relation?: Prisma.UsersOrderByWithRelationInput;
    classes_faculty_id_rel?: Prisma.ClassesOrderByRelationAggregateInput;
    lecturers_faculty_id_rel?: Prisma.LecturersOrderByRelationAggregateInput;
    subjects_faculty_id_rel?: Prisma.SubjectsOrderByRelationAggregateInput;
};
export type FacultiesWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    code?: string;
    AND?: Prisma.FacultiesWhereInput | Prisma.FacultiesWhereInput[];
    OR?: Prisma.FacultiesWhereInput[];
    NOT?: Prisma.FacultiesWhereInput | Prisma.FacultiesWhereInput[];
    name?: Prisma.StringFilter<"Faculties"> | string;
    dean_user_id?: Prisma.UuidNullableFilter<"Faculties"> | string | null;
    dean_user_id_relation?: Prisma.XOR<Prisma.UsersNullableScalarRelationFilter, Prisma.UsersWhereInput> | null;
    classes_faculty_id_rel?: Prisma.ClassesListRelationFilter;
    lecturers_faculty_id_rel?: Prisma.LecturersListRelationFilter;
    subjects_faculty_id_rel?: Prisma.SubjectsListRelationFilter;
}, "id" | "code">;
export type FacultiesOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    dean_user_id?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.FacultiesCountOrderByAggregateInput;
    _max?: Prisma.FacultiesMaxOrderByAggregateInput;
    _min?: Prisma.FacultiesMinOrderByAggregateInput;
};
export type FacultiesScalarWhereWithAggregatesInput = {
    AND?: Prisma.FacultiesScalarWhereWithAggregatesInput | Prisma.FacultiesScalarWhereWithAggregatesInput[];
    OR?: Prisma.FacultiesScalarWhereWithAggregatesInput[];
    NOT?: Prisma.FacultiesScalarWhereWithAggregatesInput | Prisma.FacultiesScalarWhereWithAggregatesInput[];
    id?: Prisma.UuidWithAggregatesFilter<"Faculties"> | string;
    code?: Prisma.StringWithAggregatesFilter<"Faculties"> | string;
    name?: Prisma.StringWithAggregatesFilter<"Faculties"> | string;
    dean_user_id?: Prisma.UuidNullableWithAggregatesFilter<"Faculties"> | string | null;
};
export type FacultiesCreateInput = {
    id?: string;
    code: string;
    name: string;
    dean_user_id_relation?: Prisma.UsersCreateNestedOneWithoutFaculties_dean_user_id_relInput;
    classes_faculty_id_rel?: Prisma.ClassesCreateNestedManyWithoutFaculty_id_relationInput;
    lecturers_faculty_id_rel?: Prisma.LecturersCreateNestedManyWithoutFaculty_id_relationInput;
    subjects_faculty_id_rel?: Prisma.SubjectsCreateNestedManyWithoutFaculty_id_relationInput;
};
export type FacultiesUncheckedCreateInput = {
    id?: string;
    code: string;
    name: string;
    dean_user_id?: string | null;
    classes_faculty_id_rel?: Prisma.ClassesUncheckedCreateNestedManyWithoutFaculty_id_relationInput;
    lecturers_faculty_id_rel?: Prisma.LecturersUncheckedCreateNestedManyWithoutFaculty_id_relationInput;
    subjects_faculty_id_rel?: Prisma.SubjectsUncheckedCreateNestedManyWithoutFaculty_id_relationInput;
};
export type FacultiesUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    dean_user_id_relation?: Prisma.UsersUpdateOneWithoutFaculties_dean_user_id_relNestedInput;
    classes_faculty_id_rel?: Prisma.ClassesUpdateManyWithoutFaculty_id_relationNestedInput;
    lecturers_faculty_id_rel?: Prisma.LecturersUpdateManyWithoutFaculty_id_relationNestedInput;
    subjects_faculty_id_rel?: Prisma.SubjectsUpdateManyWithoutFaculty_id_relationNestedInput;
};
export type FacultiesUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    dean_user_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    classes_faculty_id_rel?: Prisma.ClassesUncheckedUpdateManyWithoutFaculty_id_relationNestedInput;
    lecturers_faculty_id_rel?: Prisma.LecturersUncheckedUpdateManyWithoutFaculty_id_relationNestedInput;
    subjects_faculty_id_rel?: Prisma.SubjectsUncheckedUpdateManyWithoutFaculty_id_relationNestedInput;
};
export type FacultiesCreateManyInput = {
    id?: string;
    code: string;
    name: string;
    dean_user_id?: string | null;
};
export type FacultiesUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type FacultiesUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    dean_user_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type FacultiesListRelationFilter = {
    every?: Prisma.FacultiesWhereInput;
    some?: Prisma.FacultiesWhereInput;
    none?: Prisma.FacultiesWhereInput;
};
export type FacultiesOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type FacultiesCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    dean_user_id?: Prisma.SortOrder;
};
export type FacultiesMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    dean_user_id?: Prisma.SortOrder;
};
export type FacultiesMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    dean_user_id?: Prisma.SortOrder;
};
export type FacultiesScalarRelationFilter = {
    is?: Prisma.FacultiesWhereInput;
    isNot?: Prisma.FacultiesWhereInput;
};
export type FacultiesNullableScalarRelationFilter = {
    is?: Prisma.FacultiesWhereInput | null;
    isNot?: Prisma.FacultiesWhereInput | null;
};
export type FacultiesCreateNestedManyWithoutDean_user_id_relationInput = {
    create?: Prisma.XOR<Prisma.FacultiesCreateWithoutDean_user_id_relationInput, Prisma.FacultiesUncheckedCreateWithoutDean_user_id_relationInput> | Prisma.FacultiesCreateWithoutDean_user_id_relationInput[] | Prisma.FacultiesUncheckedCreateWithoutDean_user_id_relationInput[];
    connectOrCreate?: Prisma.FacultiesCreateOrConnectWithoutDean_user_id_relationInput | Prisma.FacultiesCreateOrConnectWithoutDean_user_id_relationInput[];
    createMany?: Prisma.FacultiesCreateManyDean_user_id_relationInputEnvelope;
    connect?: Prisma.FacultiesWhereUniqueInput | Prisma.FacultiesWhereUniqueInput[];
};
export type FacultiesUncheckedCreateNestedManyWithoutDean_user_id_relationInput = {
    create?: Prisma.XOR<Prisma.FacultiesCreateWithoutDean_user_id_relationInput, Prisma.FacultiesUncheckedCreateWithoutDean_user_id_relationInput> | Prisma.FacultiesCreateWithoutDean_user_id_relationInput[] | Prisma.FacultiesUncheckedCreateWithoutDean_user_id_relationInput[];
    connectOrCreate?: Prisma.FacultiesCreateOrConnectWithoutDean_user_id_relationInput | Prisma.FacultiesCreateOrConnectWithoutDean_user_id_relationInput[];
    createMany?: Prisma.FacultiesCreateManyDean_user_id_relationInputEnvelope;
    connect?: Prisma.FacultiesWhereUniqueInput | Prisma.FacultiesWhereUniqueInput[];
};
export type FacultiesUpdateManyWithoutDean_user_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.FacultiesCreateWithoutDean_user_id_relationInput, Prisma.FacultiesUncheckedCreateWithoutDean_user_id_relationInput> | Prisma.FacultiesCreateWithoutDean_user_id_relationInput[] | Prisma.FacultiesUncheckedCreateWithoutDean_user_id_relationInput[];
    connectOrCreate?: Prisma.FacultiesCreateOrConnectWithoutDean_user_id_relationInput | Prisma.FacultiesCreateOrConnectWithoutDean_user_id_relationInput[];
    upsert?: Prisma.FacultiesUpsertWithWhereUniqueWithoutDean_user_id_relationInput | Prisma.FacultiesUpsertWithWhereUniqueWithoutDean_user_id_relationInput[];
    createMany?: Prisma.FacultiesCreateManyDean_user_id_relationInputEnvelope;
    set?: Prisma.FacultiesWhereUniqueInput | Prisma.FacultiesWhereUniqueInput[];
    disconnect?: Prisma.FacultiesWhereUniqueInput | Prisma.FacultiesWhereUniqueInput[];
    delete?: Prisma.FacultiesWhereUniqueInput | Prisma.FacultiesWhereUniqueInput[];
    connect?: Prisma.FacultiesWhereUniqueInput | Prisma.FacultiesWhereUniqueInput[];
    update?: Prisma.FacultiesUpdateWithWhereUniqueWithoutDean_user_id_relationInput | Prisma.FacultiesUpdateWithWhereUniqueWithoutDean_user_id_relationInput[];
    updateMany?: Prisma.FacultiesUpdateManyWithWhereWithoutDean_user_id_relationInput | Prisma.FacultiesUpdateManyWithWhereWithoutDean_user_id_relationInput[];
    deleteMany?: Prisma.FacultiesScalarWhereInput | Prisma.FacultiesScalarWhereInput[];
};
export type FacultiesUncheckedUpdateManyWithoutDean_user_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.FacultiesCreateWithoutDean_user_id_relationInput, Prisma.FacultiesUncheckedCreateWithoutDean_user_id_relationInput> | Prisma.FacultiesCreateWithoutDean_user_id_relationInput[] | Prisma.FacultiesUncheckedCreateWithoutDean_user_id_relationInput[];
    connectOrCreate?: Prisma.FacultiesCreateOrConnectWithoutDean_user_id_relationInput | Prisma.FacultiesCreateOrConnectWithoutDean_user_id_relationInput[];
    upsert?: Prisma.FacultiesUpsertWithWhereUniqueWithoutDean_user_id_relationInput | Prisma.FacultiesUpsertWithWhereUniqueWithoutDean_user_id_relationInput[];
    createMany?: Prisma.FacultiesCreateManyDean_user_id_relationInputEnvelope;
    set?: Prisma.FacultiesWhereUniqueInput | Prisma.FacultiesWhereUniqueInput[];
    disconnect?: Prisma.FacultiesWhereUniqueInput | Prisma.FacultiesWhereUniqueInput[];
    delete?: Prisma.FacultiesWhereUniqueInput | Prisma.FacultiesWhereUniqueInput[];
    connect?: Prisma.FacultiesWhereUniqueInput | Prisma.FacultiesWhereUniqueInput[];
    update?: Prisma.FacultiesUpdateWithWhereUniqueWithoutDean_user_id_relationInput | Prisma.FacultiesUpdateWithWhereUniqueWithoutDean_user_id_relationInput[];
    updateMany?: Prisma.FacultiesUpdateManyWithWhereWithoutDean_user_id_relationInput | Prisma.FacultiesUpdateManyWithWhereWithoutDean_user_id_relationInput[];
    deleteMany?: Prisma.FacultiesScalarWhereInput | Prisma.FacultiesScalarWhereInput[];
};
export type FacultiesCreateNestedOneWithoutClasses_faculty_id_relInput = {
    create?: Prisma.XOR<Prisma.FacultiesCreateWithoutClasses_faculty_id_relInput, Prisma.FacultiesUncheckedCreateWithoutClasses_faculty_id_relInput>;
    connectOrCreate?: Prisma.FacultiesCreateOrConnectWithoutClasses_faculty_id_relInput;
    connect?: Prisma.FacultiesWhereUniqueInput;
};
export type FacultiesUpdateOneRequiredWithoutClasses_faculty_id_relNestedInput = {
    create?: Prisma.XOR<Prisma.FacultiesCreateWithoutClasses_faculty_id_relInput, Prisma.FacultiesUncheckedCreateWithoutClasses_faculty_id_relInput>;
    connectOrCreate?: Prisma.FacultiesCreateOrConnectWithoutClasses_faculty_id_relInput;
    upsert?: Prisma.FacultiesUpsertWithoutClasses_faculty_id_relInput;
    connect?: Prisma.FacultiesWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.FacultiesUpdateToOneWithWhereWithoutClasses_faculty_id_relInput, Prisma.FacultiesUpdateWithoutClasses_faculty_id_relInput>, Prisma.FacultiesUncheckedUpdateWithoutClasses_faculty_id_relInput>;
};
export type FacultiesCreateNestedOneWithoutLecturers_faculty_id_relInput = {
    create?: Prisma.XOR<Prisma.FacultiesCreateWithoutLecturers_faculty_id_relInput, Prisma.FacultiesUncheckedCreateWithoutLecturers_faculty_id_relInput>;
    connectOrCreate?: Prisma.FacultiesCreateOrConnectWithoutLecturers_faculty_id_relInput;
    connect?: Prisma.FacultiesWhereUniqueInput;
};
export type FacultiesUpdateOneRequiredWithoutLecturers_faculty_id_relNestedInput = {
    create?: Prisma.XOR<Prisma.FacultiesCreateWithoutLecturers_faculty_id_relInput, Prisma.FacultiesUncheckedCreateWithoutLecturers_faculty_id_relInput>;
    connectOrCreate?: Prisma.FacultiesCreateOrConnectWithoutLecturers_faculty_id_relInput;
    upsert?: Prisma.FacultiesUpsertWithoutLecturers_faculty_id_relInput;
    connect?: Prisma.FacultiesWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.FacultiesUpdateToOneWithWhereWithoutLecturers_faculty_id_relInput, Prisma.FacultiesUpdateWithoutLecturers_faculty_id_relInput>, Prisma.FacultiesUncheckedUpdateWithoutLecturers_faculty_id_relInput>;
};
export type FacultiesCreateNestedOneWithoutSubjects_faculty_id_relInput = {
    create?: Prisma.XOR<Prisma.FacultiesCreateWithoutSubjects_faculty_id_relInput, Prisma.FacultiesUncheckedCreateWithoutSubjects_faculty_id_relInput>;
    connectOrCreate?: Prisma.FacultiesCreateOrConnectWithoutSubjects_faculty_id_relInput;
    connect?: Prisma.FacultiesWhereUniqueInput;
};
export type FacultiesUpdateOneWithoutSubjects_faculty_id_relNestedInput = {
    create?: Prisma.XOR<Prisma.FacultiesCreateWithoutSubjects_faculty_id_relInput, Prisma.FacultiesUncheckedCreateWithoutSubjects_faculty_id_relInput>;
    connectOrCreate?: Prisma.FacultiesCreateOrConnectWithoutSubjects_faculty_id_relInput;
    upsert?: Prisma.FacultiesUpsertWithoutSubjects_faculty_id_relInput;
    disconnect?: Prisma.FacultiesWhereInput | boolean;
    delete?: Prisma.FacultiesWhereInput | boolean;
    connect?: Prisma.FacultiesWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.FacultiesUpdateToOneWithWhereWithoutSubjects_faculty_id_relInput, Prisma.FacultiesUpdateWithoutSubjects_faculty_id_relInput>, Prisma.FacultiesUncheckedUpdateWithoutSubjects_faculty_id_relInput>;
};
export type FacultiesCreateWithoutDean_user_id_relationInput = {
    id?: string;
    code: string;
    name: string;
    classes_faculty_id_rel?: Prisma.ClassesCreateNestedManyWithoutFaculty_id_relationInput;
    lecturers_faculty_id_rel?: Prisma.LecturersCreateNestedManyWithoutFaculty_id_relationInput;
    subjects_faculty_id_rel?: Prisma.SubjectsCreateNestedManyWithoutFaculty_id_relationInput;
};
export type FacultiesUncheckedCreateWithoutDean_user_id_relationInput = {
    id?: string;
    code: string;
    name: string;
    classes_faculty_id_rel?: Prisma.ClassesUncheckedCreateNestedManyWithoutFaculty_id_relationInput;
    lecturers_faculty_id_rel?: Prisma.LecturersUncheckedCreateNestedManyWithoutFaculty_id_relationInput;
    subjects_faculty_id_rel?: Prisma.SubjectsUncheckedCreateNestedManyWithoutFaculty_id_relationInput;
};
export type FacultiesCreateOrConnectWithoutDean_user_id_relationInput = {
    where: Prisma.FacultiesWhereUniqueInput;
    create: Prisma.XOR<Prisma.FacultiesCreateWithoutDean_user_id_relationInput, Prisma.FacultiesUncheckedCreateWithoutDean_user_id_relationInput>;
};
export type FacultiesCreateManyDean_user_id_relationInputEnvelope = {
    data: Prisma.FacultiesCreateManyDean_user_id_relationInput | Prisma.FacultiesCreateManyDean_user_id_relationInput[];
    skipDuplicates?: boolean;
};
export type FacultiesUpsertWithWhereUniqueWithoutDean_user_id_relationInput = {
    where: Prisma.FacultiesWhereUniqueInput;
    update: Prisma.XOR<Prisma.FacultiesUpdateWithoutDean_user_id_relationInput, Prisma.FacultiesUncheckedUpdateWithoutDean_user_id_relationInput>;
    create: Prisma.XOR<Prisma.FacultiesCreateWithoutDean_user_id_relationInput, Prisma.FacultiesUncheckedCreateWithoutDean_user_id_relationInput>;
};
export type FacultiesUpdateWithWhereUniqueWithoutDean_user_id_relationInput = {
    where: Prisma.FacultiesWhereUniqueInput;
    data: Prisma.XOR<Prisma.FacultiesUpdateWithoutDean_user_id_relationInput, Prisma.FacultiesUncheckedUpdateWithoutDean_user_id_relationInput>;
};
export type FacultiesUpdateManyWithWhereWithoutDean_user_id_relationInput = {
    where: Prisma.FacultiesScalarWhereInput;
    data: Prisma.XOR<Prisma.FacultiesUpdateManyMutationInput, Prisma.FacultiesUncheckedUpdateManyWithoutDean_user_id_relationInput>;
};
export type FacultiesScalarWhereInput = {
    AND?: Prisma.FacultiesScalarWhereInput | Prisma.FacultiesScalarWhereInput[];
    OR?: Prisma.FacultiesScalarWhereInput[];
    NOT?: Prisma.FacultiesScalarWhereInput | Prisma.FacultiesScalarWhereInput[];
    id?: Prisma.UuidFilter<"Faculties"> | string;
    code?: Prisma.StringFilter<"Faculties"> | string;
    name?: Prisma.StringFilter<"Faculties"> | string;
    dean_user_id?: Prisma.UuidNullableFilter<"Faculties"> | string | null;
};
export type FacultiesCreateWithoutClasses_faculty_id_relInput = {
    id?: string;
    code: string;
    name: string;
    dean_user_id_relation?: Prisma.UsersCreateNestedOneWithoutFaculties_dean_user_id_relInput;
    lecturers_faculty_id_rel?: Prisma.LecturersCreateNestedManyWithoutFaculty_id_relationInput;
    subjects_faculty_id_rel?: Prisma.SubjectsCreateNestedManyWithoutFaculty_id_relationInput;
};
export type FacultiesUncheckedCreateWithoutClasses_faculty_id_relInput = {
    id?: string;
    code: string;
    name: string;
    dean_user_id?: string | null;
    lecturers_faculty_id_rel?: Prisma.LecturersUncheckedCreateNestedManyWithoutFaculty_id_relationInput;
    subjects_faculty_id_rel?: Prisma.SubjectsUncheckedCreateNestedManyWithoutFaculty_id_relationInput;
};
export type FacultiesCreateOrConnectWithoutClasses_faculty_id_relInput = {
    where: Prisma.FacultiesWhereUniqueInput;
    create: Prisma.XOR<Prisma.FacultiesCreateWithoutClasses_faculty_id_relInput, Prisma.FacultiesUncheckedCreateWithoutClasses_faculty_id_relInput>;
};
export type FacultiesUpsertWithoutClasses_faculty_id_relInput = {
    update: Prisma.XOR<Prisma.FacultiesUpdateWithoutClasses_faculty_id_relInput, Prisma.FacultiesUncheckedUpdateWithoutClasses_faculty_id_relInput>;
    create: Prisma.XOR<Prisma.FacultiesCreateWithoutClasses_faculty_id_relInput, Prisma.FacultiesUncheckedCreateWithoutClasses_faculty_id_relInput>;
    where?: Prisma.FacultiesWhereInput;
};
export type FacultiesUpdateToOneWithWhereWithoutClasses_faculty_id_relInput = {
    where?: Prisma.FacultiesWhereInput;
    data: Prisma.XOR<Prisma.FacultiesUpdateWithoutClasses_faculty_id_relInput, Prisma.FacultiesUncheckedUpdateWithoutClasses_faculty_id_relInput>;
};
export type FacultiesUpdateWithoutClasses_faculty_id_relInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    dean_user_id_relation?: Prisma.UsersUpdateOneWithoutFaculties_dean_user_id_relNestedInput;
    lecturers_faculty_id_rel?: Prisma.LecturersUpdateManyWithoutFaculty_id_relationNestedInput;
    subjects_faculty_id_rel?: Prisma.SubjectsUpdateManyWithoutFaculty_id_relationNestedInput;
};
export type FacultiesUncheckedUpdateWithoutClasses_faculty_id_relInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    dean_user_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lecturers_faculty_id_rel?: Prisma.LecturersUncheckedUpdateManyWithoutFaculty_id_relationNestedInput;
    subjects_faculty_id_rel?: Prisma.SubjectsUncheckedUpdateManyWithoutFaculty_id_relationNestedInput;
};
export type FacultiesCreateWithoutLecturers_faculty_id_relInput = {
    id?: string;
    code: string;
    name: string;
    dean_user_id_relation?: Prisma.UsersCreateNestedOneWithoutFaculties_dean_user_id_relInput;
    classes_faculty_id_rel?: Prisma.ClassesCreateNestedManyWithoutFaculty_id_relationInput;
    subjects_faculty_id_rel?: Prisma.SubjectsCreateNestedManyWithoutFaculty_id_relationInput;
};
export type FacultiesUncheckedCreateWithoutLecturers_faculty_id_relInput = {
    id?: string;
    code: string;
    name: string;
    dean_user_id?: string | null;
    classes_faculty_id_rel?: Prisma.ClassesUncheckedCreateNestedManyWithoutFaculty_id_relationInput;
    subjects_faculty_id_rel?: Prisma.SubjectsUncheckedCreateNestedManyWithoutFaculty_id_relationInput;
};
export type FacultiesCreateOrConnectWithoutLecturers_faculty_id_relInput = {
    where: Prisma.FacultiesWhereUniqueInput;
    create: Prisma.XOR<Prisma.FacultiesCreateWithoutLecturers_faculty_id_relInput, Prisma.FacultiesUncheckedCreateWithoutLecturers_faculty_id_relInput>;
};
export type FacultiesUpsertWithoutLecturers_faculty_id_relInput = {
    update: Prisma.XOR<Prisma.FacultiesUpdateWithoutLecturers_faculty_id_relInput, Prisma.FacultiesUncheckedUpdateWithoutLecturers_faculty_id_relInput>;
    create: Prisma.XOR<Prisma.FacultiesCreateWithoutLecturers_faculty_id_relInput, Prisma.FacultiesUncheckedCreateWithoutLecturers_faculty_id_relInput>;
    where?: Prisma.FacultiesWhereInput;
};
export type FacultiesUpdateToOneWithWhereWithoutLecturers_faculty_id_relInput = {
    where?: Prisma.FacultiesWhereInput;
    data: Prisma.XOR<Prisma.FacultiesUpdateWithoutLecturers_faculty_id_relInput, Prisma.FacultiesUncheckedUpdateWithoutLecturers_faculty_id_relInput>;
};
export type FacultiesUpdateWithoutLecturers_faculty_id_relInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    dean_user_id_relation?: Prisma.UsersUpdateOneWithoutFaculties_dean_user_id_relNestedInput;
    classes_faculty_id_rel?: Prisma.ClassesUpdateManyWithoutFaculty_id_relationNestedInput;
    subjects_faculty_id_rel?: Prisma.SubjectsUpdateManyWithoutFaculty_id_relationNestedInput;
};
export type FacultiesUncheckedUpdateWithoutLecturers_faculty_id_relInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    dean_user_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    classes_faculty_id_rel?: Prisma.ClassesUncheckedUpdateManyWithoutFaculty_id_relationNestedInput;
    subjects_faculty_id_rel?: Prisma.SubjectsUncheckedUpdateManyWithoutFaculty_id_relationNestedInput;
};
export type FacultiesCreateWithoutSubjects_faculty_id_relInput = {
    id?: string;
    code: string;
    name: string;
    dean_user_id_relation?: Prisma.UsersCreateNestedOneWithoutFaculties_dean_user_id_relInput;
    classes_faculty_id_rel?: Prisma.ClassesCreateNestedManyWithoutFaculty_id_relationInput;
    lecturers_faculty_id_rel?: Prisma.LecturersCreateNestedManyWithoutFaculty_id_relationInput;
};
export type FacultiesUncheckedCreateWithoutSubjects_faculty_id_relInput = {
    id?: string;
    code: string;
    name: string;
    dean_user_id?: string | null;
    classes_faculty_id_rel?: Prisma.ClassesUncheckedCreateNestedManyWithoutFaculty_id_relationInput;
    lecturers_faculty_id_rel?: Prisma.LecturersUncheckedCreateNestedManyWithoutFaculty_id_relationInput;
};
export type FacultiesCreateOrConnectWithoutSubjects_faculty_id_relInput = {
    where: Prisma.FacultiesWhereUniqueInput;
    create: Prisma.XOR<Prisma.FacultiesCreateWithoutSubjects_faculty_id_relInput, Prisma.FacultiesUncheckedCreateWithoutSubjects_faculty_id_relInput>;
};
export type FacultiesUpsertWithoutSubjects_faculty_id_relInput = {
    update: Prisma.XOR<Prisma.FacultiesUpdateWithoutSubjects_faculty_id_relInput, Prisma.FacultiesUncheckedUpdateWithoutSubjects_faculty_id_relInput>;
    create: Prisma.XOR<Prisma.FacultiesCreateWithoutSubjects_faculty_id_relInput, Prisma.FacultiesUncheckedCreateWithoutSubjects_faculty_id_relInput>;
    where?: Prisma.FacultiesWhereInput;
};
export type FacultiesUpdateToOneWithWhereWithoutSubjects_faculty_id_relInput = {
    where?: Prisma.FacultiesWhereInput;
    data: Prisma.XOR<Prisma.FacultiesUpdateWithoutSubjects_faculty_id_relInput, Prisma.FacultiesUncheckedUpdateWithoutSubjects_faculty_id_relInput>;
};
export type FacultiesUpdateWithoutSubjects_faculty_id_relInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    dean_user_id_relation?: Prisma.UsersUpdateOneWithoutFaculties_dean_user_id_relNestedInput;
    classes_faculty_id_rel?: Prisma.ClassesUpdateManyWithoutFaculty_id_relationNestedInput;
    lecturers_faculty_id_rel?: Prisma.LecturersUpdateManyWithoutFaculty_id_relationNestedInput;
};
export type FacultiesUncheckedUpdateWithoutSubjects_faculty_id_relInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    dean_user_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    classes_faculty_id_rel?: Prisma.ClassesUncheckedUpdateManyWithoutFaculty_id_relationNestedInput;
    lecturers_faculty_id_rel?: Prisma.LecturersUncheckedUpdateManyWithoutFaculty_id_relationNestedInput;
};
export type FacultiesCreateManyDean_user_id_relationInput = {
    id?: string;
    code: string;
    name: string;
};
export type FacultiesUpdateWithoutDean_user_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    classes_faculty_id_rel?: Prisma.ClassesUpdateManyWithoutFaculty_id_relationNestedInput;
    lecturers_faculty_id_rel?: Prisma.LecturersUpdateManyWithoutFaculty_id_relationNestedInput;
    subjects_faculty_id_rel?: Prisma.SubjectsUpdateManyWithoutFaculty_id_relationNestedInput;
};
export type FacultiesUncheckedUpdateWithoutDean_user_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    classes_faculty_id_rel?: Prisma.ClassesUncheckedUpdateManyWithoutFaculty_id_relationNestedInput;
    lecturers_faculty_id_rel?: Prisma.LecturersUncheckedUpdateManyWithoutFaculty_id_relationNestedInput;
    subjects_faculty_id_rel?: Prisma.SubjectsUncheckedUpdateManyWithoutFaculty_id_relationNestedInput;
};
export type FacultiesUncheckedUpdateManyWithoutDean_user_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type FacultiesCountOutputType = {
    classes_faculty_id_rel: number;
    lecturers_faculty_id_rel: number;
    subjects_faculty_id_rel: number;
};
export type FacultiesCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    classes_faculty_id_rel?: boolean | FacultiesCountOutputTypeCountClasses_faculty_id_relArgs;
    lecturers_faculty_id_rel?: boolean | FacultiesCountOutputTypeCountLecturers_faculty_id_relArgs;
    subjects_faculty_id_rel?: boolean | FacultiesCountOutputTypeCountSubjects_faculty_id_relArgs;
};
export type FacultiesCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FacultiesCountOutputTypeSelect<ExtArgs> | null;
};
export type FacultiesCountOutputTypeCountClasses_faculty_id_relArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ClassesWhereInput;
};
export type FacultiesCountOutputTypeCountLecturers_faculty_id_relArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.LecturersWhereInput;
};
export type FacultiesCountOutputTypeCountSubjects_faculty_id_relArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SubjectsWhereInput;
};
export type FacultiesSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    code?: boolean;
    name?: boolean;
    dean_user_id?: boolean;
    dean_user_id_relation?: boolean | Prisma.Faculties$dean_user_id_relationArgs<ExtArgs>;
    classes_faculty_id_rel?: boolean | Prisma.Faculties$classes_faculty_id_relArgs<ExtArgs>;
    lecturers_faculty_id_rel?: boolean | Prisma.Faculties$lecturers_faculty_id_relArgs<ExtArgs>;
    subjects_faculty_id_rel?: boolean | Prisma.Faculties$subjects_faculty_id_relArgs<ExtArgs>;
    _count?: boolean | Prisma.FacultiesCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["faculties"]>;
export type FacultiesSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    code?: boolean;
    name?: boolean;
    dean_user_id?: boolean;
    dean_user_id_relation?: boolean | Prisma.Faculties$dean_user_id_relationArgs<ExtArgs>;
}, ExtArgs["result"]["faculties"]>;
export type FacultiesSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    code?: boolean;
    name?: boolean;
    dean_user_id?: boolean;
    dean_user_id_relation?: boolean | Prisma.Faculties$dean_user_id_relationArgs<ExtArgs>;
}, ExtArgs["result"]["faculties"]>;
export type FacultiesSelectScalar = {
    id?: boolean;
    code?: boolean;
    name?: boolean;
    dean_user_id?: boolean;
};
export type FacultiesOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "code" | "name" | "dean_user_id", ExtArgs["result"]["faculties"]>;
export type FacultiesInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    dean_user_id_relation?: boolean | Prisma.Faculties$dean_user_id_relationArgs<ExtArgs>;
    classes_faculty_id_rel?: boolean | Prisma.Faculties$classes_faculty_id_relArgs<ExtArgs>;
    lecturers_faculty_id_rel?: boolean | Prisma.Faculties$lecturers_faculty_id_relArgs<ExtArgs>;
    subjects_faculty_id_rel?: boolean | Prisma.Faculties$subjects_faculty_id_relArgs<ExtArgs>;
    _count?: boolean | Prisma.FacultiesCountOutputTypeDefaultArgs<ExtArgs>;
};
export type FacultiesIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    dean_user_id_relation?: boolean | Prisma.Faculties$dean_user_id_relationArgs<ExtArgs>;
};
export type FacultiesIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    dean_user_id_relation?: boolean | Prisma.Faculties$dean_user_id_relationArgs<ExtArgs>;
};
export type $FacultiesPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Faculties";
    objects: {
        dean_user_id_relation: Prisma.$UsersPayload<ExtArgs> | null;
        classes_faculty_id_rel: Prisma.$ClassesPayload<ExtArgs>[];
        lecturers_faculty_id_rel: Prisma.$LecturersPayload<ExtArgs>[];
        subjects_faculty_id_rel: Prisma.$SubjectsPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        code: string;
        name: string;
        dean_user_id: string | null;
    }, ExtArgs["result"]["faculties"]>;
    composites: {};
};
export type FacultiesGetPayload<S extends boolean | null | undefined | FacultiesDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$FacultiesPayload, S>;
export type FacultiesCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<FacultiesFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: FacultiesCountAggregateInputType | true;
};
export interface FacultiesDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Faculties'];
        meta: {
            name: 'Faculties';
        };
    };
    findUnique<T extends FacultiesFindUniqueArgs>(args: Prisma.SelectSubset<T, FacultiesFindUniqueArgs<ExtArgs>>): Prisma.Prisma__FacultiesClient<runtime.Types.Result.GetResult<Prisma.$FacultiesPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends FacultiesFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, FacultiesFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__FacultiesClient<runtime.Types.Result.GetResult<Prisma.$FacultiesPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends FacultiesFindFirstArgs>(args?: Prisma.SelectSubset<T, FacultiesFindFirstArgs<ExtArgs>>): Prisma.Prisma__FacultiesClient<runtime.Types.Result.GetResult<Prisma.$FacultiesPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends FacultiesFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, FacultiesFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__FacultiesClient<runtime.Types.Result.GetResult<Prisma.$FacultiesPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends FacultiesFindManyArgs>(args?: Prisma.SelectSubset<T, FacultiesFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$FacultiesPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends FacultiesCreateArgs>(args: Prisma.SelectSubset<T, FacultiesCreateArgs<ExtArgs>>): Prisma.Prisma__FacultiesClient<runtime.Types.Result.GetResult<Prisma.$FacultiesPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends FacultiesCreateManyArgs>(args?: Prisma.SelectSubset<T, FacultiesCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends FacultiesCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, FacultiesCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$FacultiesPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends FacultiesDeleteArgs>(args: Prisma.SelectSubset<T, FacultiesDeleteArgs<ExtArgs>>): Prisma.Prisma__FacultiesClient<runtime.Types.Result.GetResult<Prisma.$FacultiesPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends FacultiesUpdateArgs>(args: Prisma.SelectSubset<T, FacultiesUpdateArgs<ExtArgs>>): Prisma.Prisma__FacultiesClient<runtime.Types.Result.GetResult<Prisma.$FacultiesPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends FacultiesDeleteManyArgs>(args?: Prisma.SelectSubset<T, FacultiesDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends FacultiesUpdateManyArgs>(args: Prisma.SelectSubset<T, FacultiesUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends FacultiesUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, FacultiesUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$FacultiesPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends FacultiesUpsertArgs>(args: Prisma.SelectSubset<T, FacultiesUpsertArgs<ExtArgs>>): Prisma.Prisma__FacultiesClient<runtime.Types.Result.GetResult<Prisma.$FacultiesPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends FacultiesCountArgs>(args?: Prisma.Subset<T, FacultiesCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], FacultiesCountAggregateOutputType> : number>;
    aggregate<T extends FacultiesAggregateArgs>(args: Prisma.Subset<T, FacultiesAggregateArgs>): Prisma.PrismaPromise<GetFacultiesAggregateType<T>>;
    groupBy<T extends FacultiesGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: FacultiesGroupByArgs['orderBy'];
    } : {
        orderBy?: FacultiesGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, FacultiesGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetFacultiesGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: FacultiesFieldRefs;
}
export interface Prisma__FacultiesClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    dean_user_id_relation<T extends Prisma.Faculties$dean_user_id_relationArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Faculties$dean_user_id_relationArgs<ExtArgs>>): Prisma.Prisma__UsersClient<runtime.Types.Result.GetResult<Prisma.$UsersPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    classes_faculty_id_rel<T extends Prisma.Faculties$classes_faculty_id_relArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Faculties$classes_faculty_id_relArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ClassesPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    lecturers_faculty_id_rel<T extends Prisma.Faculties$lecturers_faculty_id_relArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Faculties$lecturers_faculty_id_relArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$LecturersPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    subjects_faculty_id_rel<T extends Prisma.Faculties$subjects_faculty_id_relArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Faculties$subjects_faculty_id_relArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SubjectsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface FacultiesFieldRefs {
    readonly id: Prisma.FieldRef<"Faculties", 'String'>;
    readonly code: Prisma.FieldRef<"Faculties", 'String'>;
    readonly name: Prisma.FieldRef<"Faculties", 'String'>;
    readonly dean_user_id: Prisma.FieldRef<"Faculties", 'String'>;
}
export type FacultiesFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FacultiesSelect<ExtArgs> | null;
    omit?: Prisma.FacultiesOmit<ExtArgs> | null;
    include?: Prisma.FacultiesInclude<ExtArgs> | null;
    where: Prisma.FacultiesWhereUniqueInput;
};
export type FacultiesFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FacultiesSelect<ExtArgs> | null;
    omit?: Prisma.FacultiesOmit<ExtArgs> | null;
    include?: Prisma.FacultiesInclude<ExtArgs> | null;
    where: Prisma.FacultiesWhereUniqueInput;
};
export type FacultiesFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FacultiesSelect<ExtArgs> | null;
    omit?: Prisma.FacultiesOmit<ExtArgs> | null;
    include?: Prisma.FacultiesInclude<ExtArgs> | null;
    where?: Prisma.FacultiesWhereInput;
    orderBy?: Prisma.FacultiesOrderByWithRelationInput | Prisma.FacultiesOrderByWithRelationInput[];
    cursor?: Prisma.FacultiesWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.FacultiesScalarFieldEnum | Prisma.FacultiesScalarFieldEnum[];
};
export type FacultiesFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FacultiesSelect<ExtArgs> | null;
    omit?: Prisma.FacultiesOmit<ExtArgs> | null;
    include?: Prisma.FacultiesInclude<ExtArgs> | null;
    where?: Prisma.FacultiesWhereInput;
    orderBy?: Prisma.FacultiesOrderByWithRelationInput | Prisma.FacultiesOrderByWithRelationInput[];
    cursor?: Prisma.FacultiesWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.FacultiesScalarFieldEnum | Prisma.FacultiesScalarFieldEnum[];
};
export type FacultiesFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FacultiesSelect<ExtArgs> | null;
    omit?: Prisma.FacultiesOmit<ExtArgs> | null;
    include?: Prisma.FacultiesInclude<ExtArgs> | null;
    where?: Prisma.FacultiesWhereInput;
    orderBy?: Prisma.FacultiesOrderByWithRelationInput | Prisma.FacultiesOrderByWithRelationInput[];
    cursor?: Prisma.FacultiesWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.FacultiesScalarFieldEnum | Prisma.FacultiesScalarFieldEnum[];
};
export type FacultiesCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FacultiesSelect<ExtArgs> | null;
    omit?: Prisma.FacultiesOmit<ExtArgs> | null;
    include?: Prisma.FacultiesInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.FacultiesCreateInput, Prisma.FacultiesUncheckedCreateInput>;
};
export type FacultiesCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.FacultiesCreateManyInput | Prisma.FacultiesCreateManyInput[];
    skipDuplicates?: boolean;
};
export type FacultiesCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FacultiesSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.FacultiesOmit<ExtArgs> | null;
    data: Prisma.FacultiesCreateManyInput | Prisma.FacultiesCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.FacultiesIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type FacultiesUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FacultiesSelect<ExtArgs> | null;
    omit?: Prisma.FacultiesOmit<ExtArgs> | null;
    include?: Prisma.FacultiesInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.FacultiesUpdateInput, Prisma.FacultiesUncheckedUpdateInput>;
    where: Prisma.FacultiesWhereUniqueInput;
};
export type FacultiesUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.FacultiesUpdateManyMutationInput, Prisma.FacultiesUncheckedUpdateManyInput>;
    where?: Prisma.FacultiesWhereInput;
    limit?: number;
};
export type FacultiesUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FacultiesSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.FacultiesOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.FacultiesUpdateManyMutationInput, Prisma.FacultiesUncheckedUpdateManyInput>;
    where?: Prisma.FacultiesWhereInput;
    limit?: number;
    include?: Prisma.FacultiesIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type FacultiesUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FacultiesSelect<ExtArgs> | null;
    omit?: Prisma.FacultiesOmit<ExtArgs> | null;
    include?: Prisma.FacultiesInclude<ExtArgs> | null;
    where: Prisma.FacultiesWhereUniqueInput;
    create: Prisma.XOR<Prisma.FacultiesCreateInput, Prisma.FacultiesUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.FacultiesUpdateInput, Prisma.FacultiesUncheckedUpdateInput>;
};
export type FacultiesDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FacultiesSelect<ExtArgs> | null;
    omit?: Prisma.FacultiesOmit<ExtArgs> | null;
    include?: Prisma.FacultiesInclude<ExtArgs> | null;
    where: Prisma.FacultiesWhereUniqueInput;
};
export type FacultiesDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.FacultiesWhereInput;
    limit?: number;
};
export type Faculties$dean_user_id_relationArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UsersSelect<ExtArgs> | null;
    omit?: Prisma.UsersOmit<ExtArgs> | null;
    include?: Prisma.UsersInclude<ExtArgs> | null;
    where?: Prisma.UsersWhereInput;
};
export type Faculties$classes_faculty_id_relArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ClassesSelect<ExtArgs> | null;
    omit?: Prisma.ClassesOmit<ExtArgs> | null;
    include?: Prisma.ClassesInclude<ExtArgs> | null;
    where?: Prisma.ClassesWhereInput;
    orderBy?: Prisma.ClassesOrderByWithRelationInput | Prisma.ClassesOrderByWithRelationInput[];
    cursor?: Prisma.ClassesWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ClassesScalarFieldEnum | Prisma.ClassesScalarFieldEnum[];
};
export type Faculties$lecturers_faculty_id_relArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LecturersSelect<ExtArgs> | null;
    omit?: Prisma.LecturersOmit<ExtArgs> | null;
    include?: Prisma.LecturersInclude<ExtArgs> | null;
    where?: Prisma.LecturersWhereInput;
    orderBy?: Prisma.LecturersOrderByWithRelationInput | Prisma.LecturersOrderByWithRelationInput[];
    cursor?: Prisma.LecturersWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.LecturersScalarFieldEnum | Prisma.LecturersScalarFieldEnum[];
};
export type Faculties$subjects_faculty_id_relArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SubjectsSelect<ExtArgs> | null;
    omit?: Prisma.SubjectsOmit<ExtArgs> | null;
    include?: Prisma.SubjectsInclude<ExtArgs> | null;
    where?: Prisma.SubjectsWhereInput;
    orderBy?: Prisma.SubjectsOrderByWithRelationInput | Prisma.SubjectsOrderByWithRelationInput[];
    cursor?: Prisma.SubjectsWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.SubjectsScalarFieldEnum | Prisma.SubjectsScalarFieldEnum[];
};
export type FacultiesDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FacultiesSelect<ExtArgs> | null;
    omit?: Prisma.FacultiesOmit<ExtArgs> | null;
    include?: Prisma.FacultiesInclude<ExtArgs> | null;
};
