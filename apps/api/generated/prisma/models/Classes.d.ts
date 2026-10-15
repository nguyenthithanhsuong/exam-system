import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type ClassesModel = runtime.Types.Result.DefaultSelection<Prisma.$ClassesPayload>;
export type AggregateClasses = {
    _count: ClassesCountAggregateOutputType | null;
    _min: ClassesMinAggregateOutputType | null;
    _max: ClassesMaxAggregateOutputType | null;
};
export type ClassesMinAggregateOutputType = {
    id: string | null;
    faculty_id: string | null;
    code: string | null;
    name: string | null;
};
export type ClassesMaxAggregateOutputType = {
    id: string | null;
    faculty_id: string | null;
    code: string | null;
    name: string | null;
};
export type ClassesCountAggregateOutputType = {
    id: number;
    faculty_id: number;
    code: number;
    name: number;
    _all: number;
};
export type ClassesMinAggregateInputType = {
    id?: true;
    faculty_id?: true;
    code?: true;
    name?: true;
};
export type ClassesMaxAggregateInputType = {
    id?: true;
    faculty_id?: true;
    code?: true;
    name?: true;
};
export type ClassesCountAggregateInputType = {
    id?: true;
    faculty_id?: true;
    code?: true;
    name?: true;
    _all?: true;
};
export type ClassesAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ClassesWhereInput;
    orderBy?: Prisma.ClassesOrderByWithRelationInput | Prisma.ClassesOrderByWithRelationInput[];
    cursor?: Prisma.ClassesWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | ClassesCountAggregateInputType;
    _min?: ClassesMinAggregateInputType;
    _max?: ClassesMaxAggregateInputType;
};
export type GetClassesAggregateType<T extends ClassesAggregateArgs> = {
    [P in keyof T & keyof AggregateClasses]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateClasses[P]> : Prisma.GetScalarType<T[P], AggregateClasses[P]>;
};
export type ClassesGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ClassesWhereInput;
    orderBy?: Prisma.ClassesOrderByWithAggregationInput | Prisma.ClassesOrderByWithAggregationInput[];
    by: Prisma.ClassesScalarFieldEnum[] | Prisma.ClassesScalarFieldEnum;
    having?: Prisma.ClassesScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: ClassesCountAggregateInputType | true;
    _min?: ClassesMinAggregateInputType;
    _max?: ClassesMaxAggregateInputType;
};
export type ClassesGroupByOutputType = {
    id: string;
    faculty_id: string;
    code: string;
    name: string;
    _count: ClassesCountAggregateOutputType | null;
    _min: ClassesMinAggregateOutputType | null;
    _max: ClassesMaxAggregateOutputType | null;
};
export type GetClassesGroupByPayload<T extends ClassesGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<ClassesGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof ClassesGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], ClassesGroupByOutputType[P]> : Prisma.GetScalarType<T[P], ClassesGroupByOutputType[P]>;
}>>;
export type ClassesWhereInput = {
    AND?: Prisma.ClassesWhereInput | Prisma.ClassesWhereInput[];
    OR?: Prisma.ClassesWhereInput[];
    NOT?: Prisma.ClassesWhereInput | Prisma.ClassesWhereInput[];
    id?: Prisma.UuidFilter<"Classes"> | string;
    faculty_id?: Prisma.UuidFilter<"Classes"> | string;
    code?: Prisma.StringFilter<"Classes"> | string;
    name?: Prisma.StringFilter<"Classes"> | string;
    faculty_id_relation?: Prisma.XOR<Prisma.FacultiesScalarRelationFilter, Prisma.FacultiesWhereInput>;
    students_class_id_rel?: Prisma.StudentsListRelationFilter;
    lecturer_classes_class_id_rel?: Prisma.LecturerClassesListRelationFilter;
};
export type ClassesOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    faculty_id?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    faculty_id_relation?: Prisma.FacultiesOrderByWithRelationInput;
    students_class_id_rel?: Prisma.StudentsOrderByRelationAggregateInput;
    lecturer_classes_class_id_rel?: Prisma.LecturerClassesOrderByRelationAggregateInput;
};
export type ClassesWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    code?: string;
    AND?: Prisma.ClassesWhereInput | Prisma.ClassesWhereInput[];
    OR?: Prisma.ClassesWhereInput[];
    NOT?: Prisma.ClassesWhereInput | Prisma.ClassesWhereInput[];
    faculty_id?: Prisma.UuidFilter<"Classes"> | string;
    name?: Prisma.StringFilter<"Classes"> | string;
    faculty_id_relation?: Prisma.XOR<Prisma.FacultiesScalarRelationFilter, Prisma.FacultiesWhereInput>;
    students_class_id_rel?: Prisma.StudentsListRelationFilter;
    lecturer_classes_class_id_rel?: Prisma.LecturerClassesListRelationFilter;
}, "id" | "code">;
export type ClassesOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    faculty_id?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    _count?: Prisma.ClassesCountOrderByAggregateInput;
    _max?: Prisma.ClassesMaxOrderByAggregateInput;
    _min?: Prisma.ClassesMinOrderByAggregateInput;
};
export type ClassesScalarWhereWithAggregatesInput = {
    AND?: Prisma.ClassesScalarWhereWithAggregatesInput | Prisma.ClassesScalarWhereWithAggregatesInput[];
    OR?: Prisma.ClassesScalarWhereWithAggregatesInput[];
    NOT?: Prisma.ClassesScalarWhereWithAggregatesInput | Prisma.ClassesScalarWhereWithAggregatesInput[];
    id?: Prisma.UuidWithAggregatesFilter<"Classes"> | string;
    faculty_id?: Prisma.UuidWithAggregatesFilter<"Classes"> | string;
    code?: Prisma.StringWithAggregatesFilter<"Classes"> | string;
    name?: Prisma.StringWithAggregatesFilter<"Classes"> | string;
};
export type ClassesCreateInput = {
    id?: string;
    code: string;
    name: string;
    faculty_id_relation: Prisma.FacultiesCreateNestedOneWithoutClasses_faculty_id_relInput;
    students_class_id_rel?: Prisma.StudentsCreateNestedManyWithoutClass_id_relationInput;
    lecturer_classes_class_id_rel?: Prisma.LecturerClassesCreateNestedManyWithoutClass_id_relationInput;
};
export type ClassesUncheckedCreateInput = {
    id?: string;
    faculty_id: string;
    code: string;
    name: string;
    students_class_id_rel?: Prisma.StudentsUncheckedCreateNestedManyWithoutClass_id_relationInput;
    lecturer_classes_class_id_rel?: Prisma.LecturerClassesUncheckedCreateNestedManyWithoutClass_id_relationInput;
};
export type ClassesUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    faculty_id_relation?: Prisma.FacultiesUpdateOneRequiredWithoutClasses_faculty_id_relNestedInput;
    students_class_id_rel?: Prisma.StudentsUpdateManyWithoutClass_id_relationNestedInput;
    lecturer_classes_class_id_rel?: Prisma.LecturerClassesUpdateManyWithoutClass_id_relationNestedInput;
};
export type ClassesUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    faculty_id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    students_class_id_rel?: Prisma.StudentsUncheckedUpdateManyWithoutClass_id_relationNestedInput;
    lecturer_classes_class_id_rel?: Prisma.LecturerClassesUncheckedUpdateManyWithoutClass_id_relationNestedInput;
};
export type ClassesCreateManyInput = {
    id?: string;
    faculty_id: string;
    code: string;
    name: string;
};
export type ClassesUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type ClassesUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    faculty_id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type ClassesListRelationFilter = {
    every?: Prisma.ClassesWhereInput;
    some?: Prisma.ClassesWhereInput;
    none?: Prisma.ClassesWhereInput;
};
export type ClassesOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type ClassesCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    faculty_id?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
};
export type ClassesMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    faculty_id?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
};
export type ClassesMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    faculty_id?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
};
export type ClassesScalarRelationFilter = {
    is?: Prisma.ClassesWhereInput;
    isNot?: Prisma.ClassesWhereInput;
};
export type ClassesCreateNestedManyWithoutFaculty_id_relationInput = {
    create?: Prisma.XOR<Prisma.ClassesCreateWithoutFaculty_id_relationInput, Prisma.ClassesUncheckedCreateWithoutFaculty_id_relationInput> | Prisma.ClassesCreateWithoutFaculty_id_relationInput[] | Prisma.ClassesUncheckedCreateWithoutFaculty_id_relationInput[];
    connectOrCreate?: Prisma.ClassesCreateOrConnectWithoutFaculty_id_relationInput | Prisma.ClassesCreateOrConnectWithoutFaculty_id_relationInput[];
    createMany?: Prisma.ClassesCreateManyFaculty_id_relationInputEnvelope;
    connect?: Prisma.ClassesWhereUniqueInput | Prisma.ClassesWhereUniqueInput[];
};
export type ClassesUncheckedCreateNestedManyWithoutFaculty_id_relationInput = {
    create?: Prisma.XOR<Prisma.ClassesCreateWithoutFaculty_id_relationInput, Prisma.ClassesUncheckedCreateWithoutFaculty_id_relationInput> | Prisma.ClassesCreateWithoutFaculty_id_relationInput[] | Prisma.ClassesUncheckedCreateWithoutFaculty_id_relationInput[];
    connectOrCreate?: Prisma.ClassesCreateOrConnectWithoutFaculty_id_relationInput | Prisma.ClassesCreateOrConnectWithoutFaculty_id_relationInput[];
    createMany?: Prisma.ClassesCreateManyFaculty_id_relationInputEnvelope;
    connect?: Prisma.ClassesWhereUniqueInput | Prisma.ClassesWhereUniqueInput[];
};
export type ClassesUpdateManyWithoutFaculty_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.ClassesCreateWithoutFaculty_id_relationInput, Prisma.ClassesUncheckedCreateWithoutFaculty_id_relationInput> | Prisma.ClassesCreateWithoutFaculty_id_relationInput[] | Prisma.ClassesUncheckedCreateWithoutFaculty_id_relationInput[];
    connectOrCreate?: Prisma.ClassesCreateOrConnectWithoutFaculty_id_relationInput | Prisma.ClassesCreateOrConnectWithoutFaculty_id_relationInput[];
    upsert?: Prisma.ClassesUpsertWithWhereUniqueWithoutFaculty_id_relationInput | Prisma.ClassesUpsertWithWhereUniqueWithoutFaculty_id_relationInput[];
    createMany?: Prisma.ClassesCreateManyFaculty_id_relationInputEnvelope;
    set?: Prisma.ClassesWhereUniqueInput | Prisma.ClassesWhereUniqueInput[];
    disconnect?: Prisma.ClassesWhereUniqueInput | Prisma.ClassesWhereUniqueInput[];
    delete?: Prisma.ClassesWhereUniqueInput | Prisma.ClassesWhereUniqueInput[];
    connect?: Prisma.ClassesWhereUniqueInput | Prisma.ClassesWhereUniqueInput[];
    update?: Prisma.ClassesUpdateWithWhereUniqueWithoutFaculty_id_relationInput | Prisma.ClassesUpdateWithWhereUniqueWithoutFaculty_id_relationInput[];
    updateMany?: Prisma.ClassesUpdateManyWithWhereWithoutFaculty_id_relationInput | Prisma.ClassesUpdateManyWithWhereWithoutFaculty_id_relationInput[];
    deleteMany?: Prisma.ClassesScalarWhereInput | Prisma.ClassesScalarWhereInput[];
};
export type ClassesUncheckedUpdateManyWithoutFaculty_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.ClassesCreateWithoutFaculty_id_relationInput, Prisma.ClassesUncheckedCreateWithoutFaculty_id_relationInput> | Prisma.ClassesCreateWithoutFaculty_id_relationInput[] | Prisma.ClassesUncheckedCreateWithoutFaculty_id_relationInput[];
    connectOrCreate?: Prisma.ClassesCreateOrConnectWithoutFaculty_id_relationInput | Prisma.ClassesCreateOrConnectWithoutFaculty_id_relationInput[];
    upsert?: Prisma.ClassesUpsertWithWhereUniqueWithoutFaculty_id_relationInput | Prisma.ClassesUpsertWithWhereUniqueWithoutFaculty_id_relationInput[];
    createMany?: Prisma.ClassesCreateManyFaculty_id_relationInputEnvelope;
    set?: Prisma.ClassesWhereUniqueInput | Prisma.ClassesWhereUniqueInput[];
    disconnect?: Prisma.ClassesWhereUniqueInput | Prisma.ClassesWhereUniqueInput[];
    delete?: Prisma.ClassesWhereUniqueInput | Prisma.ClassesWhereUniqueInput[];
    connect?: Prisma.ClassesWhereUniqueInput | Prisma.ClassesWhereUniqueInput[];
    update?: Prisma.ClassesUpdateWithWhereUniqueWithoutFaculty_id_relationInput | Prisma.ClassesUpdateWithWhereUniqueWithoutFaculty_id_relationInput[];
    updateMany?: Prisma.ClassesUpdateManyWithWhereWithoutFaculty_id_relationInput | Prisma.ClassesUpdateManyWithWhereWithoutFaculty_id_relationInput[];
    deleteMany?: Prisma.ClassesScalarWhereInput | Prisma.ClassesScalarWhereInput[];
};
export type ClassesCreateNestedOneWithoutStudents_class_id_relInput = {
    create?: Prisma.XOR<Prisma.ClassesCreateWithoutStudents_class_id_relInput, Prisma.ClassesUncheckedCreateWithoutStudents_class_id_relInput>;
    connectOrCreate?: Prisma.ClassesCreateOrConnectWithoutStudents_class_id_relInput;
    connect?: Prisma.ClassesWhereUniqueInput;
};
export type ClassesUpdateOneRequiredWithoutStudents_class_id_relNestedInput = {
    create?: Prisma.XOR<Prisma.ClassesCreateWithoutStudents_class_id_relInput, Prisma.ClassesUncheckedCreateWithoutStudents_class_id_relInput>;
    connectOrCreate?: Prisma.ClassesCreateOrConnectWithoutStudents_class_id_relInput;
    upsert?: Prisma.ClassesUpsertWithoutStudents_class_id_relInput;
    connect?: Prisma.ClassesWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.ClassesUpdateToOneWithWhereWithoutStudents_class_id_relInput, Prisma.ClassesUpdateWithoutStudents_class_id_relInput>, Prisma.ClassesUncheckedUpdateWithoutStudents_class_id_relInput>;
};
export type ClassesCreateNestedOneWithoutLecturer_classes_class_id_relInput = {
    create?: Prisma.XOR<Prisma.ClassesCreateWithoutLecturer_classes_class_id_relInput, Prisma.ClassesUncheckedCreateWithoutLecturer_classes_class_id_relInput>;
    connectOrCreate?: Prisma.ClassesCreateOrConnectWithoutLecturer_classes_class_id_relInput;
    connect?: Prisma.ClassesWhereUniqueInput;
};
export type ClassesUpdateOneRequiredWithoutLecturer_classes_class_id_relNestedInput = {
    create?: Prisma.XOR<Prisma.ClassesCreateWithoutLecturer_classes_class_id_relInput, Prisma.ClassesUncheckedCreateWithoutLecturer_classes_class_id_relInput>;
    connectOrCreate?: Prisma.ClassesCreateOrConnectWithoutLecturer_classes_class_id_relInput;
    upsert?: Prisma.ClassesUpsertWithoutLecturer_classes_class_id_relInput;
    connect?: Prisma.ClassesWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.ClassesUpdateToOneWithWhereWithoutLecturer_classes_class_id_relInput, Prisma.ClassesUpdateWithoutLecturer_classes_class_id_relInput>, Prisma.ClassesUncheckedUpdateWithoutLecturer_classes_class_id_relInput>;
};
export type ClassesCreateWithoutFaculty_id_relationInput = {
    id?: string;
    code: string;
    name: string;
    students_class_id_rel?: Prisma.StudentsCreateNestedManyWithoutClass_id_relationInput;
    lecturer_classes_class_id_rel?: Prisma.LecturerClassesCreateNestedManyWithoutClass_id_relationInput;
};
export type ClassesUncheckedCreateWithoutFaculty_id_relationInput = {
    id?: string;
    code: string;
    name: string;
    students_class_id_rel?: Prisma.StudentsUncheckedCreateNestedManyWithoutClass_id_relationInput;
    lecturer_classes_class_id_rel?: Prisma.LecturerClassesUncheckedCreateNestedManyWithoutClass_id_relationInput;
};
export type ClassesCreateOrConnectWithoutFaculty_id_relationInput = {
    where: Prisma.ClassesWhereUniqueInput;
    create: Prisma.XOR<Prisma.ClassesCreateWithoutFaculty_id_relationInput, Prisma.ClassesUncheckedCreateWithoutFaculty_id_relationInput>;
};
export type ClassesCreateManyFaculty_id_relationInputEnvelope = {
    data: Prisma.ClassesCreateManyFaculty_id_relationInput | Prisma.ClassesCreateManyFaculty_id_relationInput[];
    skipDuplicates?: boolean;
};
export type ClassesUpsertWithWhereUniqueWithoutFaculty_id_relationInput = {
    where: Prisma.ClassesWhereUniqueInput;
    update: Prisma.XOR<Prisma.ClassesUpdateWithoutFaculty_id_relationInput, Prisma.ClassesUncheckedUpdateWithoutFaculty_id_relationInput>;
    create: Prisma.XOR<Prisma.ClassesCreateWithoutFaculty_id_relationInput, Prisma.ClassesUncheckedCreateWithoutFaculty_id_relationInput>;
};
export type ClassesUpdateWithWhereUniqueWithoutFaculty_id_relationInput = {
    where: Prisma.ClassesWhereUniqueInput;
    data: Prisma.XOR<Prisma.ClassesUpdateWithoutFaculty_id_relationInput, Prisma.ClassesUncheckedUpdateWithoutFaculty_id_relationInput>;
};
export type ClassesUpdateManyWithWhereWithoutFaculty_id_relationInput = {
    where: Prisma.ClassesScalarWhereInput;
    data: Prisma.XOR<Prisma.ClassesUpdateManyMutationInput, Prisma.ClassesUncheckedUpdateManyWithoutFaculty_id_relationInput>;
};
export type ClassesScalarWhereInput = {
    AND?: Prisma.ClassesScalarWhereInput | Prisma.ClassesScalarWhereInput[];
    OR?: Prisma.ClassesScalarWhereInput[];
    NOT?: Prisma.ClassesScalarWhereInput | Prisma.ClassesScalarWhereInput[];
    id?: Prisma.UuidFilter<"Classes"> | string;
    faculty_id?: Prisma.UuidFilter<"Classes"> | string;
    code?: Prisma.StringFilter<"Classes"> | string;
    name?: Prisma.StringFilter<"Classes"> | string;
};
export type ClassesCreateWithoutStudents_class_id_relInput = {
    id?: string;
    code: string;
    name: string;
    faculty_id_relation: Prisma.FacultiesCreateNestedOneWithoutClasses_faculty_id_relInput;
    lecturer_classes_class_id_rel?: Prisma.LecturerClassesCreateNestedManyWithoutClass_id_relationInput;
};
export type ClassesUncheckedCreateWithoutStudents_class_id_relInput = {
    id?: string;
    faculty_id: string;
    code: string;
    name: string;
    lecturer_classes_class_id_rel?: Prisma.LecturerClassesUncheckedCreateNestedManyWithoutClass_id_relationInput;
};
export type ClassesCreateOrConnectWithoutStudents_class_id_relInput = {
    where: Prisma.ClassesWhereUniqueInput;
    create: Prisma.XOR<Prisma.ClassesCreateWithoutStudents_class_id_relInput, Prisma.ClassesUncheckedCreateWithoutStudents_class_id_relInput>;
};
export type ClassesUpsertWithoutStudents_class_id_relInput = {
    update: Prisma.XOR<Prisma.ClassesUpdateWithoutStudents_class_id_relInput, Prisma.ClassesUncheckedUpdateWithoutStudents_class_id_relInput>;
    create: Prisma.XOR<Prisma.ClassesCreateWithoutStudents_class_id_relInput, Prisma.ClassesUncheckedCreateWithoutStudents_class_id_relInput>;
    where?: Prisma.ClassesWhereInput;
};
export type ClassesUpdateToOneWithWhereWithoutStudents_class_id_relInput = {
    where?: Prisma.ClassesWhereInput;
    data: Prisma.XOR<Prisma.ClassesUpdateWithoutStudents_class_id_relInput, Prisma.ClassesUncheckedUpdateWithoutStudents_class_id_relInput>;
};
export type ClassesUpdateWithoutStudents_class_id_relInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    faculty_id_relation?: Prisma.FacultiesUpdateOneRequiredWithoutClasses_faculty_id_relNestedInput;
    lecturer_classes_class_id_rel?: Prisma.LecturerClassesUpdateManyWithoutClass_id_relationNestedInput;
};
export type ClassesUncheckedUpdateWithoutStudents_class_id_relInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    faculty_id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    lecturer_classes_class_id_rel?: Prisma.LecturerClassesUncheckedUpdateManyWithoutClass_id_relationNestedInput;
};
export type ClassesCreateWithoutLecturer_classes_class_id_relInput = {
    id?: string;
    code: string;
    name: string;
    faculty_id_relation: Prisma.FacultiesCreateNestedOneWithoutClasses_faculty_id_relInput;
    students_class_id_rel?: Prisma.StudentsCreateNestedManyWithoutClass_id_relationInput;
};
export type ClassesUncheckedCreateWithoutLecturer_classes_class_id_relInput = {
    id?: string;
    faculty_id: string;
    code: string;
    name: string;
    students_class_id_rel?: Prisma.StudentsUncheckedCreateNestedManyWithoutClass_id_relationInput;
};
export type ClassesCreateOrConnectWithoutLecturer_classes_class_id_relInput = {
    where: Prisma.ClassesWhereUniqueInput;
    create: Prisma.XOR<Prisma.ClassesCreateWithoutLecturer_classes_class_id_relInput, Prisma.ClassesUncheckedCreateWithoutLecturer_classes_class_id_relInput>;
};
export type ClassesUpsertWithoutLecturer_classes_class_id_relInput = {
    update: Prisma.XOR<Prisma.ClassesUpdateWithoutLecturer_classes_class_id_relInput, Prisma.ClassesUncheckedUpdateWithoutLecturer_classes_class_id_relInput>;
    create: Prisma.XOR<Prisma.ClassesCreateWithoutLecturer_classes_class_id_relInput, Prisma.ClassesUncheckedCreateWithoutLecturer_classes_class_id_relInput>;
    where?: Prisma.ClassesWhereInput;
};
export type ClassesUpdateToOneWithWhereWithoutLecturer_classes_class_id_relInput = {
    where?: Prisma.ClassesWhereInput;
    data: Prisma.XOR<Prisma.ClassesUpdateWithoutLecturer_classes_class_id_relInput, Prisma.ClassesUncheckedUpdateWithoutLecturer_classes_class_id_relInput>;
};
export type ClassesUpdateWithoutLecturer_classes_class_id_relInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    faculty_id_relation?: Prisma.FacultiesUpdateOneRequiredWithoutClasses_faculty_id_relNestedInput;
    students_class_id_rel?: Prisma.StudentsUpdateManyWithoutClass_id_relationNestedInput;
};
export type ClassesUncheckedUpdateWithoutLecturer_classes_class_id_relInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    faculty_id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    students_class_id_rel?: Prisma.StudentsUncheckedUpdateManyWithoutClass_id_relationNestedInput;
};
export type ClassesCreateManyFaculty_id_relationInput = {
    id?: string;
    code: string;
    name: string;
};
export type ClassesUpdateWithoutFaculty_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    students_class_id_rel?: Prisma.StudentsUpdateManyWithoutClass_id_relationNestedInput;
    lecturer_classes_class_id_rel?: Prisma.LecturerClassesUpdateManyWithoutClass_id_relationNestedInput;
};
export type ClassesUncheckedUpdateWithoutFaculty_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    students_class_id_rel?: Prisma.StudentsUncheckedUpdateManyWithoutClass_id_relationNestedInput;
    lecturer_classes_class_id_rel?: Prisma.LecturerClassesUncheckedUpdateManyWithoutClass_id_relationNestedInput;
};
export type ClassesUncheckedUpdateManyWithoutFaculty_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type ClassesCountOutputType = {
    students_class_id_rel: number;
    lecturer_classes_class_id_rel: number;
};
export type ClassesCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    students_class_id_rel?: boolean | ClassesCountOutputTypeCountStudents_class_id_relArgs;
    lecturer_classes_class_id_rel?: boolean | ClassesCountOutputTypeCountLecturer_classes_class_id_relArgs;
};
export type ClassesCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ClassesCountOutputTypeSelect<ExtArgs> | null;
};
export type ClassesCountOutputTypeCountStudents_class_id_relArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.StudentsWhereInput;
};
export type ClassesCountOutputTypeCountLecturer_classes_class_id_relArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.LecturerClassesWhereInput;
};
export type ClassesSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    faculty_id?: boolean;
    code?: boolean;
    name?: boolean;
    faculty_id_relation?: boolean | Prisma.FacultiesDefaultArgs<ExtArgs>;
    students_class_id_rel?: boolean | Prisma.Classes$students_class_id_relArgs<ExtArgs>;
    lecturer_classes_class_id_rel?: boolean | Prisma.Classes$lecturer_classes_class_id_relArgs<ExtArgs>;
    _count?: boolean | Prisma.ClassesCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["classes"]>;
export type ClassesSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    faculty_id?: boolean;
    code?: boolean;
    name?: boolean;
    faculty_id_relation?: boolean | Prisma.FacultiesDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["classes"]>;
export type ClassesSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    faculty_id?: boolean;
    code?: boolean;
    name?: boolean;
    faculty_id_relation?: boolean | Prisma.FacultiesDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["classes"]>;
export type ClassesSelectScalar = {
    id?: boolean;
    faculty_id?: boolean;
    code?: boolean;
    name?: boolean;
};
export type ClassesOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "faculty_id" | "code" | "name", ExtArgs["result"]["classes"]>;
export type ClassesInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    faculty_id_relation?: boolean | Prisma.FacultiesDefaultArgs<ExtArgs>;
    students_class_id_rel?: boolean | Prisma.Classes$students_class_id_relArgs<ExtArgs>;
    lecturer_classes_class_id_rel?: boolean | Prisma.Classes$lecturer_classes_class_id_relArgs<ExtArgs>;
    _count?: boolean | Prisma.ClassesCountOutputTypeDefaultArgs<ExtArgs>;
};
export type ClassesIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    faculty_id_relation?: boolean | Prisma.FacultiesDefaultArgs<ExtArgs>;
};
export type ClassesIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    faculty_id_relation?: boolean | Prisma.FacultiesDefaultArgs<ExtArgs>;
};
export type $ClassesPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Classes";
    objects: {
        faculty_id_relation: Prisma.$FacultiesPayload<ExtArgs>;
        students_class_id_rel: Prisma.$StudentsPayload<ExtArgs>[];
        lecturer_classes_class_id_rel: Prisma.$LecturerClassesPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        faculty_id: string;
        code: string;
        name: string;
    }, ExtArgs["result"]["classes"]>;
    composites: {};
};
export type ClassesGetPayload<S extends boolean | null | undefined | ClassesDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$ClassesPayload, S>;
export type ClassesCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<ClassesFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: ClassesCountAggregateInputType | true;
};
export interface ClassesDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Classes'];
        meta: {
            name: 'Classes';
        };
    };
    findUnique<T extends ClassesFindUniqueArgs>(args: Prisma.SelectSubset<T, ClassesFindUniqueArgs<ExtArgs>>): Prisma.Prisma__ClassesClient<runtime.Types.Result.GetResult<Prisma.$ClassesPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends ClassesFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, ClassesFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__ClassesClient<runtime.Types.Result.GetResult<Prisma.$ClassesPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends ClassesFindFirstArgs>(args?: Prisma.SelectSubset<T, ClassesFindFirstArgs<ExtArgs>>): Prisma.Prisma__ClassesClient<runtime.Types.Result.GetResult<Prisma.$ClassesPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends ClassesFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, ClassesFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__ClassesClient<runtime.Types.Result.GetResult<Prisma.$ClassesPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends ClassesFindManyArgs>(args?: Prisma.SelectSubset<T, ClassesFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ClassesPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends ClassesCreateArgs>(args: Prisma.SelectSubset<T, ClassesCreateArgs<ExtArgs>>): Prisma.Prisma__ClassesClient<runtime.Types.Result.GetResult<Prisma.$ClassesPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends ClassesCreateManyArgs>(args?: Prisma.SelectSubset<T, ClassesCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends ClassesCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, ClassesCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ClassesPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends ClassesDeleteArgs>(args: Prisma.SelectSubset<T, ClassesDeleteArgs<ExtArgs>>): Prisma.Prisma__ClassesClient<runtime.Types.Result.GetResult<Prisma.$ClassesPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends ClassesUpdateArgs>(args: Prisma.SelectSubset<T, ClassesUpdateArgs<ExtArgs>>): Prisma.Prisma__ClassesClient<runtime.Types.Result.GetResult<Prisma.$ClassesPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends ClassesDeleteManyArgs>(args?: Prisma.SelectSubset<T, ClassesDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends ClassesUpdateManyArgs>(args: Prisma.SelectSubset<T, ClassesUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends ClassesUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, ClassesUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ClassesPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends ClassesUpsertArgs>(args: Prisma.SelectSubset<T, ClassesUpsertArgs<ExtArgs>>): Prisma.Prisma__ClassesClient<runtime.Types.Result.GetResult<Prisma.$ClassesPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends ClassesCountArgs>(args?: Prisma.Subset<T, ClassesCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], ClassesCountAggregateOutputType> : number>;
    aggregate<T extends ClassesAggregateArgs>(args: Prisma.Subset<T, ClassesAggregateArgs>): Prisma.PrismaPromise<GetClassesAggregateType<T>>;
    groupBy<T extends ClassesGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: ClassesGroupByArgs['orderBy'];
    } : {
        orderBy?: ClassesGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, ClassesGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetClassesGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: ClassesFieldRefs;
}
export interface Prisma__ClassesClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    faculty_id_relation<T extends Prisma.FacultiesDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.FacultiesDefaultArgs<ExtArgs>>): Prisma.Prisma__FacultiesClient<runtime.Types.Result.GetResult<Prisma.$FacultiesPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    students_class_id_rel<T extends Prisma.Classes$students_class_id_relArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Classes$students_class_id_relArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$StudentsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    lecturer_classes_class_id_rel<T extends Prisma.Classes$lecturer_classes_class_id_relArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Classes$lecturer_classes_class_id_relArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$LecturerClassesPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface ClassesFieldRefs {
    readonly id: Prisma.FieldRef<"Classes", 'String'>;
    readonly faculty_id: Prisma.FieldRef<"Classes", 'String'>;
    readonly code: Prisma.FieldRef<"Classes", 'String'>;
    readonly name: Prisma.FieldRef<"Classes", 'String'>;
}
export type ClassesFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ClassesSelect<ExtArgs> | null;
    omit?: Prisma.ClassesOmit<ExtArgs> | null;
    include?: Prisma.ClassesInclude<ExtArgs> | null;
    where: Prisma.ClassesWhereUniqueInput;
};
export type ClassesFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ClassesSelect<ExtArgs> | null;
    omit?: Prisma.ClassesOmit<ExtArgs> | null;
    include?: Prisma.ClassesInclude<ExtArgs> | null;
    where: Prisma.ClassesWhereUniqueInput;
};
export type ClassesFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type ClassesFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type ClassesFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type ClassesCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ClassesSelect<ExtArgs> | null;
    omit?: Prisma.ClassesOmit<ExtArgs> | null;
    include?: Prisma.ClassesInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ClassesCreateInput, Prisma.ClassesUncheckedCreateInput>;
};
export type ClassesCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.ClassesCreateManyInput | Prisma.ClassesCreateManyInput[];
    skipDuplicates?: boolean;
};
export type ClassesCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ClassesSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.ClassesOmit<ExtArgs> | null;
    data: Prisma.ClassesCreateManyInput | Prisma.ClassesCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.ClassesIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type ClassesUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ClassesSelect<ExtArgs> | null;
    omit?: Prisma.ClassesOmit<ExtArgs> | null;
    include?: Prisma.ClassesInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ClassesUpdateInput, Prisma.ClassesUncheckedUpdateInput>;
    where: Prisma.ClassesWhereUniqueInput;
};
export type ClassesUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.ClassesUpdateManyMutationInput, Prisma.ClassesUncheckedUpdateManyInput>;
    where?: Prisma.ClassesWhereInput;
    limit?: number;
};
export type ClassesUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ClassesSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.ClassesOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ClassesUpdateManyMutationInput, Prisma.ClassesUncheckedUpdateManyInput>;
    where?: Prisma.ClassesWhereInput;
    limit?: number;
    include?: Prisma.ClassesIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type ClassesUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ClassesSelect<ExtArgs> | null;
    omit?: Prisma.ClassesOmit<ExtArgs> | null;
    include?: Prisma.ClassesInclude<ExtArgs> | null;
    where: Prisma.ClassesWhereUniqueInput;
    create: Prisma.XOR<Prisma.ClassesCreateInput, Prisma.ClassesUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.ClassesUpdateInput, Prisma.ClassesUncheckedUpdateInput>;
};
export type ClassesDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ClassesSelect<ExtArgs> | null;
    omit?: Prisma.ClassesOmit<ExtArgs> | null;
    include?: Prisma.ClassesInclude<ExtArgs> | null;
    where: Prisma.ClassesWhereUniqueInput;
};
export type ClassesDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ClassesWhereInput;
    limit?: number;
};
export type Classes$students_class_id_relArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StudentsSelect<ExtArgs> | null;
    omit?: Prisma.StudentsOmit<ExtArgs> | null;
    include?: Prisma.StudentsInclude<ExtArgs> | null;
    where?: Prisma.StudentsWhereInput;
    orderBy?: Prisma.StudentsOrderByWithRelationInput | Prisma.StudentsOrderByWithRelationInput[];
    cursor?: Prisma.StudentsWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.StudentsScalarFieldEnum | Prisma.StudentsScalarFieldEnum[];
};
export type Classes$lecturer_classes_class_id_relArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type ClassesDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ClassesSelect<ExtArgs> | null;
    omit?: Prisma.ClassesOmit<ExtArgs> | null;
    include?: Prisma.ClassesInclude<ExtArgs> | null;
};
