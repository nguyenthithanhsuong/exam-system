import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type StudentsModel = runtime.Types.Result.DefaultSelection<Prisma.$StudentsPayload>;
export type AggregateStudents = {
    _count: StudentsCountAggregateOutputType | null;
    _min: StudentsMinAggregateOutputType | null;
    _max: StudentsMaxAggregateOutputType | null;
};
export type StudentsMinAggregateOutputType = {
    id: string | null;
    user_id: string | null;
    student_code: string | null;
    class_id: string | null;
};
export type StudentsMaxAggregateOutputType = {
    id: string | null;
    user_id: string | null;
    student_code: string | null;
    class_id: string | null;
};
export type StudentsCountAggregateOutputType = {
    id: number;
    user_id: number;
    student_code: number;
    class_id: number;
    _all: number;
};
export type StudentsMinAggregateInputType = {
    id?: true;
    user_id?: true;
    student_code?: true;
    class_id?: true;
};
export type StudentsMaxAggregateInputType = {
    id?: true;
    user_id?: true;
    student_code?: true;
    class_id?: true;
};
export type StudentsCountAggregateInputType = {
    id?: true;
    user_id?: true;
    student_code?: true;
    class_id?: true;
    _all?: true;
};
export type StudentsAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.StudentsWhereInput;
    orderBy?: Prisma.StudentsOrderByWithRelationInput | Prisma.StudentsOrderByWithRelationInput[];
    cursor?: Prisma.StudentsWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | StudentsCountAggregateInputType;
    _min?: StudentsMinAggregateInputType;
    _max?: StudentsMaxAggregateInputType;
};
export type GetStudentsAggregateType<T extends StudentsAggregateArgs> = {
    [P in keyof T & keyof AggregateStudents]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateStudents[P]> : Prisma.GetScalarType<T[P], AggregateStudents[P]>;
};
export type StudentsGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.StudentsWhereInput;
    orderBy?: Prisma.StudentsOrderByWithAggregationInput | Prisma.StudentsOrderByWithAggregationInput[];
    by: Prisma.StudentsScalarFieldEnum[] | Prisma.StudentsScalarFieldEnum;
    having?: Prisma.StudentsScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: StudentsCountAggregateInputType | true;
    _min?: StudentsMinAggregateInputType;
    _max?: StudentsMaxAggregateInputType;
};
export type StudentsGroupByOutputType = {
    id: string;
    user_id: string;
    student_code: string;
    class_id: string;
    _count: StudentsCountAggregateOutputType | null;
    _min: StudentsMinAggregateOutputType | null;
    _max: StudentsMaxAggregateOutputType | null;
};
export type GetStudentsGroupByPayload<T extends StudentsGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<StudentsGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof StudentsGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], StudentsGroupByOutputType[P]> : Prisma.GetScalarType<T[P], StudentsGroupByOutputType[P]>;
}>>;
export type StudentsWhereInput = {
    AND?: Prisma.StudentsWhereInput | Prisma.StudentsWhereInput[];
    OR?: Prisma.StudentsWhereInput[];
    NOT?: Prisma.StudentsWhereInput | Prisma.StudentsWhereInput[];
    id?: Prisma.UuidFilter<"Students"> | string;
    user_id?: Prisma.UuidFilter<"Students"> | string;
    student_code?: Prisma.StringFilter<"Students"> | string;
    class_id?: Prisma.UuidFilter<"Students"> | string;
    user_id_relation?: Prisma.XOR<Prisma.UsersScalarRelationFilter, Prisma.UsersWhereInput>;
    class_id_relation?: Prisma.XOR<Prisma.ClassesScalarRelationFilter, Prisma.ClassesWhereInput>;
    exam_registrations_student_id_rel?: Prisma.ExamRegistrationsListRelationFilter;
};
export type StudentsOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    user_id?: Prisma.SortOrder;
    student_code?: Prisma.SortOrder;
    class_id?: Prisma.SortOrder;
    user_id_relation?: Prisma.UsersOrderByWithRelationInput;
    class_id_relation?: Prisma.ClassesOrderByWithRelationInput;
    exam_registrations_student_id_rel?: Prisma.ExamRegistrationsOrderByRelationAggregateInput;
};
export type StudentsWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    user_id?: string;
    student_code?: string;
    AND?: Prisma.StudentsWhereInput | Prisma.StudentsWhereInput[];
    OR?: Prisma.StudentsWhereInput[];
    NOT?: Prisma.StudentsWhereInput | Prisma.StudentsWhereInput[];
    class_id?: Prisma.UuidFilter<"Students"> | string;
    user_id_relation?: Prisma.XOR<Prisma.UsersScalarRelationFilter, Prisma.UsersWhereInput>;
    class_id_relation?: Prisma.XOR<Prisma.ClassesScalarRelationFilter, Prisma.ClassesWhereInput>;
    exam_registrations_student_id_rel?: Prisma.ExamRegistrationsListRelationFilter;
}, "id" | "user_id" | "student_code">;
export type StudentsOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    user_id?: Prisma.SortOrder;
    student_code?: Prisma.SortOrder;
    class_id?: Prisma.SortOrder;
    _count?: Prisma.StudentsCountOrderByAggregateInput;
    _max?: Prisma.StudentsMaxOrderByAggregateInput;
    _min?: Prisma.StudentsMinOrderByAggregateInput;
};
export type StudentsScalarWhereWithAggregatesInput = {
    AND?: Prisma.StudentsScalarWhereWithAggregatesInput | Prisma.StudentsScalarWhereWithAggregatesInput[];
    OR?: Prisma.StudentsScalarWhereWithAggregatesInput[];
    NOT?: Prisma.StudentsScalarWhereWithAggregatesInput | Prisma.StudentsScalarWhereWithAggregatesInput[];
    id?: Prisma.UuidWithAggregatesFilter<"Students"> | string;
    user_id?: Prisma.UuidWithAggregatesFilter<"Students"> | string;
    student_code?: Prisma.StringWithAggregatesFilter<"Students"> | string;
    class_id?: Prisma.UuidWithAggregatesFilter<"Students"> | string;
};
export type StudentsCreateInput = {
    id?: string;
    student_code: string;
    user_id_relation: Prisma.UsersCreateNestedOneWithoutStudents_user_id_relInput;
    class_id_relation: Prisma.ClassesCreateNestedOneWithoutStudents_class_id_relInput;
    exam_registrations_student_id_rel?: Prisma.ExamRegistrationsCreateNestedManyWithoutStudent_id_relationInput;
};
export type StudentsUncheckedCreateInput = {
    id?: string;
    user_id: string;
    student_code: string;
    class_id: string;
    exam_registrations_student_id_rel?: Prisma.ExamRegistrationsUncheckedCreateNestedManyWithoutStudent_id_relationInput;
};
export type StudentsUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    student_code?: Prisma.StringFieldUpdateOperationsInput | string;
    user_id_relation?: Prisma.UsersUpdateOneRequiredWithoutStudents_user_id_relNestedInput;
    class_id_relation?: Prisma.ClassesUpdateOneRequiredWithoutStudents_class_id_relNestedInput;
    exam_registrations_student_id_rel?: Prisma.ExamRegistrationsUpdateManyWithoutStudent_id_relationNestedInput;
};
export type StudentsUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    user_id?: Prisma.StringFieldUpdateOperationsInput | string;
    student_code?: Prisma.StringFieldUpdateOperationsInput | string;
    class_id?: Prisma.StringFieldUpdateOperationsInput | string;
    exam_registrations_student_id_rel?: Prisma.ExamRegistrationsUncheckedUpdateManyWithoutStudent_id_relationNestedInput;
};
export type StudentsCreateManyInput = {
    id?: string;
    user_id: string;
    student_code: string;
    class_id: string;
};
export type StudentsUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    student_code?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type StudentsUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    user_id?: Prisma.StringFieldUpdateOperationsInput | string;
    student_code?: Prisma.StringFieldUpdateOperationsInput | string;
    class_id?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type StudentsNullableScalarRelationFilter = {
    is?: Prisma.StudentsWhereInput | null;
    isNot?: Prisma.StudentsWhereInput | null;
};
export type StudentsListRelationFilter = {
    every?: Prisma.StudentsWhereInput;
    some?: Prisma.StudentsWhereInput;
    none?: Prisma.StudentsWhereInput;
};
export type StudentsOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type StudentsCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    user_id?: Prisma.SortOrder;
    student_code?: Prisma.SortOrder;
    class_id?: Prisma.SortOrder;
};
export type StudentsMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    user_id?: Prisma.SortOrder;
    student_code?: Prisma.SortOrder;
    class_id?: Prisma.SortOrder;
};
export type StudentsMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    user_id?: Prisma.SortOrder;
    student_code?: Prisma.SortOrder;
    class_id?: Prisma.SortOrder;
};
export type StudentsScalarRelationFilter = {
    is?: Prisma.StudentsWhereInput;
    isNot?: Prisma.StudentsWhereInput;
};
export type StudentsCreateNestedOneWithoutUser_id_relationInput = {
    create?: Prisma.XOR<Prisma.StudentsCreateWithoutUser_id_relationInput, Prisma.StudentsUncheckedCreateWithoutUser_id_relationInput>;
    connectOrCreate?: Prisma.StudentsCreateOrConnectWithoutUser_id_relationInput;
    connect?: Prisma.StudentsWhereUniqueInput;
};
export type StudentsUncheckedCreateNestedOneWithoutUser_id_relationInput = {
    create?: Prisma.XOR<Prisma.StudentsCreateWithoutUser_id_relationInput, Prisma.StudentsUncheckedCreateWithoutUser_id_relationInput>;
    connectOrCreate?: Prisma.StudentsCreateOrConnectWithoutUser_id_relationInput;
    connect?: Prisma.StudentsWhereUniqueInput;
};
export type StudentsUpdateOneWithoutUser_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.StudentsCreateWithoutUser_id_relationInput, Prisma.StudentsUncheckedCreateWithoutUser_id_relationInput>;
    connectOrCreate?: Prisma.StudentsCreateOrConnectWithoutUser_id_relationInput;
    upsert?: Prisma.StudentsUpsertWithoutUser_id_relationInput;
    disconnect?: Prisma.StudentsWhereInput | boolean;
    delete?: Prisma.StudentsWhereInput | boolean;
    connect?: Prisma.StudentsWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.StudentsUpdateToOneWithWhereWithoutUser_id_relationInput, Prisma.StudentsUpdateWithoutUser_id_relationInput>, Prisma.StudentsUncheckedUpdateWithoutUser_id_relationInput>;
};
export type StudentsUncheckedUpdateOneWithoutUser_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.StudentsCreateWithoutUser_id_relationInput, Prisma.StudentsUncheckedCreateWithoutUser_id_relationInput>;
    connectOrCreate?: Prisma.StudentsCreateOrConnectWithoutUser_id_relationInput;
    upsert?: Prisma.StudentsUpsertWithoutUser_id_relationInput;
    disconnect?: Prisma.StudentsWhereInput | boolean;
    delete?: Prisma.StudentsWhereInput | boolean;
    connect?: Prisma.StudentsWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.StudentsUpdateToOneWithWhereWithoutUser_id_relationInput, Prisma.StudentsUpdateWithoutUser_id_relationInput>, Prisma.StudentsUncheckedUpdateWithoutUser_id_relationInput>;
};
export type StudentsCreateNestedManyWithoutClass_id_relationInput = {
    create?: Prisma.XOR<Prisma.StudentsCreateWithoutClass_id_relationInput, Prisma.StudentsUncheckedCreateWithoutClass_id_relationInput> | Prisma.StudentsCreateWithoutClass_id_relationInput[] | Prisma.StudentsUncheckedCreateWithoutClass_id_relationInput[];
    connectOrCreate?: Prisma.StudentsCreateOrConnectWithoutClass_id_relationInput | Prisma.StudentsCreateOrConnectWithoutClass_id_relationInput[];
    createMany?: Prisma.StudentsCreateManyClass_id_relationInputEnvelope;
    connect?: Prisma.StudentsWhereUniqueInput | Prisma.StudentsWhereUniqueInput[];
};
export type StudentsUncheckedCreateNestedManyWithoutClass_id_relationInput = {
    create?: Prisma.XOR<Prisma.StudentsCreateWithoutClass_id_relationInput, Prisma.StudentsUncheckedCreateWithoutClass_id_relationInput> | Prisma.StudentsCreateWithoutClass_id_relationInput[] | Prisma.StudentsUncheckedCreateWithoutClass_id_relationInput[];
    connectOrCreate?: Prisma.StudentsCreateOrConnectWithoutClass_id_relationInput | Prisma.StudentsCreateOrConnectWithoutClass_id_relationInput[];
    createMany?: Prisma.StudentsCreateManyClass_id_relationInputEnvelope;
    connect?: Prisma.StudentsWhereUniqueInput | Prisma.StudentsWhereUniqueInput[];
};
export type StudentsUpdateManyWithoutClass_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.StudentsCreateWithoutClass_id_relationInput, Prisma.StudentsUncheckedCreateWithoutClass_id_relationInput> | Prisma.StudentsCreateWithoutClass_id_relationInput[] | Prisma.StudentsUncheckedCreateWithoutClass_id_relationInput[];
    connectOrCreate?: Prisma.StudentsCreateOrConnectWithoutClass_id_relationInput | Prisma.StudentsCreateOrConnectWithoutClass_id_relationInput[];
    upsert?: Prisma.StudentsUpsertWithWhereUniqueWithoutClass_id_relationInput | Prisma.StudentsUpsertWithWhereUniqueWithoutClass_id_relationInput[];
    createMany?: Prisma.StudentsCreateManyClass_id_relationInputEnvelope;
    set?: Prisma.StudentsWhereUniqueInput | Prisma.StudentsWhereUniqueInput[];
    disconnect?: Prisma.StudentsWhereUniqueInput | Prisma.StudentsWhereUniqueInput[];
    delete?: Prisma.StudentsWhereUniqueInput | Prisma.StudentsWhereUniqueInput[];
    connect?: Prisma.StudentsWhereUniqueInput | Prisma.StudentsWhereUniqueInput[];
    update?: Prisma.StudentsUpdateWithWhereUniqueWithoutClass_id_relationInput | Prisma.StudentsUpdateWithWhereUniqueWithoutClass_id_relationInput[];
    updateMany?: Prisma.StudentsUpdateManyWithWhereWithoutClass_id_relationInput | Prisma.StudentsUpdateManyWithWhereWithoutClass_id_relationInput[];
    deleteMany?: Prisma.StudentsScalarWhereInput | Prisma.StudentsScalarWhereInput[];
};
export type StudentsUncheckedUpdateManyWithoutClass_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.StudentsCreateWithoutClass_id_relationInput, Prisma.StudentsUncheckedCreateWithoutClass_id_relationInput> | Prisma.StudentsCreateWithoutClass_id_relationInput[] | Prisma.StudentsUncheckedCreateWithoutClass_id_relationInput[];
    connectOrCreate?: Prisma.StudentsCreateOrConnectWithoutClass_id_relationInput | Prisma.StudentsCreateOrConnectWithoutClass_id_relationInput[];
    upsert?: Prisma.StudentsUpsertWithWhereUniqueWithoutClass_id_relationInput | Prisma.StudentsUpsertWithWhereUniqueWithoutClass_id_relationInput[];
    createMany?: Prisma.StudentsCreateManyClass_id_relationInputEnvelope;
    set?: Prisma.StudentsWhereUniqueInput | Prisma.StudentsWhereUniqueInput[];
    disconnect?: Prisma.StudentsWhereUniqueInput | Prisma.StudentsWhereUniqueInput[];
    delete?: Prisma.StudentsWhereUniqueInput | Prisma.StudentsWhereUniqueInput[];
    connect?: Prisma.StudentsWhereUniqueInput | Prisma.StudentsWhereUniqueInput[];
    update?: Prisma.StudentsUpdateWithWhereUniqueWithoutClass_id_relationInput | Prisma.StudentsUpdateWithWhereUniqueWithoutClass_id_relationInput[];
    updateMany?: Prisma.StudentsUpdateManyWithWhereWithoutClass_id_relationInput | Prisma.StudentsUpdateManyWithWhereWithoutClass_id_relationInput[];
    deleteMany?: Prisma.StudentsScalarWhereInput | Prisma.StudentsScalarWhereInput[];
};
export type StudentsCreateNestedOneWithoutExam_registrations_student_id_relInput = {
    create?: Prisma.XOR<Prisma.StudentsCreateWithoutExam_registrations_student_id_relInput, Prisma.StudentsUncheckedCreateWithoutExam_registrations_student_id_relInput>;
    connectOrCreate?: Prisma.StudentsCreateOrConnectWithoutExam_registrations_student_id_relInput;
    connect?: Prisma.StudentsWhereUniqueInput;
};
export type StudentsUpdateOneRequiredWithoutExam_registrations_student_id_relNestedInput = {
    create?: Prisma.XOR<Prisma.StudentsCreateWithoutExam_registrations_student_id_relInput, Prisma.StudentsUncheckedCreateWithoutExam_registrations_student_id_relInput>;
    connectOrCreate?: Prisma.StudentsCreateOrConnectWithoutExam_registrations_student_id_relInput;
    upsert?: Prisma.StudentsUpsertWithoutExam_registrations_student_id_relInput;
    connect?: Prisma.StudentsWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.StudentsUpdateToOneWithWhereWithoutExam_registrations_student_id_relInput, Prisma.StudentsUpdateWithoutExam_registrations_student_id_relInput>, Prisma.StudentsUncheckedUpdateWithoutExam_registrations_student_id_relInput>;
};
export type StudentsCreateWithoutUser_id_relationInput = {
    id?: string;
    student_code: string;
    class_id_relation: Prisma.ClassesCreateNestedOneWithoutStudents_class_id_relInput;
    exam_registrations_student_id_rel?: Prisma.ExamRegistrationsCreateNestedManyWithoutStudent_id_relationInput;
};
export type StudentsUncheckedCreateWithoutUser_id_relationInput = {
    id?: string;
    student_code: string;
    class_id: string;
    exam_registrations_student_id_rel?: Prisma.ExamRegistrationsUncheckedCreateNestedManyWithoutStudent_id_relationInput;
};
export type StudentsCreateOrConnectWithoutUser_id_relationInput = {
    where: Prisma.StudentsWhereUniqueInput;
    create: Prisma.XOR<Prisma.StudentsCreateWithoutUser_id_relationInput, Prisma.StudentsUncheckedCreateWithoutUser_id_relationInput>;
};
export type StudentsUpsertWithoutUser_id_relationInput = {
    update: Prisma.XOR<Prisma.StudentsUpdateWithoutUser_id_relationInput, Prisma.StudentsUncheckedUpdateWithoutUser_id_relationInput>;
    create: Prisma.XOR<Prisma.StudentsCreateWithoutUser_id_relationInput, Prisma.StudentsUncheckedCreateWithoutUser_id_relationInput>;
    where?: Prisma.StudentsWhereInput;
};
export type StudentsUpdateToOneWithWhereWithoutUser_id_relationInput = {
    where?: Prisma.StudentsWhereInput;
    data: Prisma.XOR<Prisma.StudentsUpdateWithoutUser_id_relationInput, Prisma.StudentsUncheckedUpdateWithoutUser_id_relationInput>;
};
export type StudentsUpdateWithoutUser_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    student_code?: Prisma.StringFieldUpdateOperationsInput | string;
    class_id_relation?: Prisma.ClassesUpdateOneRequiredWithoutStudents_class_id_relNestedInput;
    exam_registrations_student_id_rel?: Prisma.ExamRegistrationsUpdateManyWithoutStudent_id_relationNestedInput;
};
export type StudentsUncheckedUpdateWithoutUser_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    student_code?: Prisma.StringFieldUpdateOperationsInput | string;
    class_id?: Prisma.StringFieldUpdateOperationsInput | string;
    exam_registrations_student_id_rel?: Prisma.ExamRegistrationsUncheckedUpdateManyWithoutStudent_id_relationNestedInput;
};
export type StudentsCreateWithoutClass_id_relationInput = {
    id?: string;
    student_code: string;
    user_id_relation: Prisma.UsersCreateNestedOneWithoutStudents_user_id_relInput;
    exam_registrations_student_id_rel?: Prisma.ExamRegistrationsCreateNestedManyWithoutStudent_id_relationInput;
};
export type StudentsUncheckedCreateWithoutClass_id_relationInput = {
    id?: string;
    user_id: string;
    student_code: string;
    exam_registrations_student_id_rel?: Prisma.ExamRegistrationsUncheckedCreateNestedManyWithoutStudent_id_relationInput;
};
export type StudentsCreateOrConnectWithoutClass_id_relationInput = {
    where: Prisma.StudentsWhereUniqueInput;
    create: Prisma.XOR<Prisma.StudentsCreateWithoutClass_id_relationInput, Prisma.StudentsUncheckedCreateWithoutClass_id_relationInput>;
};
export type StudentsCreateManyClass_id_relationInputEnvelope = {
    data: Prisma.StudentsCreateManyClass_id_relationInput | Prisma.StudentsCreateManyClass_id_relationInput[];
    skipDuplicates?: boolean;
};
export type StudentsUpsertWithWhereUniqueWithoutClass_id_relationInput = {
    where: Prisma.StudentsWhereUniqueInput;
    update: Prisma.XOR<Prisma.StudentsUpdateWithoutClass_id_relationInput, Prisma.StudentsUncheckedUpdateWithoutClass_id_relationInput>;
    create: Prisma.XOR<Prisma.StudentsCreateWithoutClass_id_relationInput, Prisma.StudentsUncheckedCreateWithoutClass_id_relationInput>;
};
export type StudentsUpdateWithWhereUniqueWithoutClass_id_relationInput = {
    where: Prisma.StudentsWhereUniqueInput;
    data: Prisma.XOR<Prisma.StudentsUpdateWithoutClass_id_relationInput, Prisma.StudentsUncheckedUpdateWithoutClass_id_relationInput>;
};
export type StudentsUpdateManyWithWhereWithoutClass_id_relationInput = {
    where: Prisma.StudentsScalarWhereInput;
    data: Prisma.XOR<Prisma.StudentsUpdateManyMutationInput, Prisma.StudentsUncheckedUpdateManyWithoutClass_id_relationInput>;
};
export type StudentsScalarWhereInput = {
    AND?: Prisma.StudentsScalarWhereInput | Prisma.StudentsScalarWhereInput[];
    OR?: Prisma.StudentsScalarWhereInput[];
    NOT?: Prisma.StudentsScalarWhereInput | Prisma.StudentsScalarWhereInput[];
    id?: Prisma.UuidFilter<"Students"> | string;
    user_id?: Prisma.UuidFilter<"Students"> | string;
    student_code?: Prisma.StringFilter<"Students"> | string;
    class_id?: Prisma.UuidFilter<"Students"> | string;
};
export type StudentsCreateWithoutExam_registrations_student_id_relInput = {
    id?: string;
    student_code: string;
    user_id_relation: Prisma.UsersCreateNestedOneWithoutStudents_user_id_relInput;
    class_id_relation: Prisma.ClassesCreateNestedOneWithoutStudents_class_id_relInput;
};
export type StudentsUncheckedCreateWithoutExam_registrations_student_id_relInput = {
    id?: string;
    user_id: string;
    student_code: string;
    class_id: string;
};
export type StudentsCreateOrConnectWithoutExam_registrations_student_id_relInput = {
    where: Prisma.StudentsWhereUniqueInput;
    create: Prisma.XOR<Prisma.StudentsCreateWithoutExam_registrations_student_id_relInput, Prisma.StudentsUncheckedCreateWithoutExam_registrations_student_id_relInput>;
};
export type StudentsUpsertWithoutExam_registrations_student_id_relInput = {
    update: Prisma.XOR<Prisma.StudentsUpdateWithoutExam_registrations_student_id_relInput, Prisma.StudentsUncheckedUpdateWithoutExam_registrations_student_id_relInput>;
    create: Prisma.XOR<Prisma.StudentsCreateWithoutExam_registrations_student_id_relInput, Prisma.StudentsUncheckedCreateWithoutExam_registrations_student_id_relInput>;
    where?: Prisma.StudentsWhereInput;
};
export type StudentsUpdateToOneWithWhereWithoutExam_registrations_student_id_relInput = {
    where?: Prisma.StudentsWhereInput;
    data: Prisma.XOR<Prisma.StudentsUpdateWithoutExam_registrations_student_id_relInput, Prisma.StudentsUncheckedUpdateWithoutExam_registrations_student_id_relInput>;
};
export type StudentsUpdateWithoutExam_registrations_student_id_relInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    student_code?: Prisma.StringFieldUpdateOperationsInput | string;
    user_id_relation?: Prisma.UsersUpdateOneRequiredWithoutStudents_user_id_relNestedInput;
    class_id_relation?: Prisma.ClassesUpdateOneRequiredWithoutStudents_class_id_relNestedInput;
};
export type StudentsUncheckedUpdateWithoutExam_registrations_student_id_relInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    user_id?: Prisma.StringFieldUpdateOperationsInput | string;
    student_code?: Prisma.StringFieldUpdateOperationsInput | string;
    class_id?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type StudentsCreateManyClass_id_relationInput = {
    id?: string;
    user_id: string;
    student_code: string;
};
export type StudentsUpdateWithoutClass_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    student_code?: Prisma.StringFieldUpdateOperationsInput | string;
    user_id_relation?: Prisma.UsersUpdateOneRequiredWithoutStudents_user_id_relNestedInput;
    exam_registrations_student_id_rel?: Prisma.ExamRegistrationsUpdateManyWithoutStudent_id_relationNestedInput;
};
export type StudentsUncheckedUpdateWithoutClass_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    user_id?: Prisma.StringFieldUpdateOperationsInput | string;
    student_code?: Prisma.StringFieldUpdateOperationsInput | string;
    exam_registrations_student_id_rel?: Prisma.ExamRegistrationsUncheckedUpdateManyWithoutStudent_id_relationNestedInput;
};
export type StudentsUncheckedUpdateManyWithoutClass_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    user_id?: Prisma.StringFieldUpdateOperationsInput | string;
    student_code?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type StudentsCountOutputType = {
    exam_registrations_student_id_rel: number;
};
export type StudentsCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    exam_registrations_student_id_rel?: boolean | StudentsCountOutputTypeCountExam_registrations_student_id_relArgs;
};
export type StudentsCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StudentsCountOutputTypeSelect<ExtArgs> | null;
};
export type StudentsCountOutputTypeCountExam_registrations_student_id_relArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ExamRegistrationsWhereInput;
};
export type StudentsSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    user_id?: boolean;
    student_code?: boolean;
    class_id?: boolean;
    user_id_relation?: boolean | Prisma.UsersDefaultArgs<ExtArgs>;
    class_id_relation?: boolean | Prisma.ClassesDefaultArgs<ExtArgs>;
    exam_registrations_student_id_rel?: boolean | Prisma.Students$exam_registrations_student_id_relArgs<ExtArgs>;
    _count?: boolean | Prisma.StudentsCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["students"]>;
export type StudentsSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    user_id?: boolean;
    student_code?: boolean;
    class_id?: boolean;
    user_id_relation?: boolean | Prisma.UsersDefaultArgs<ExtArgs>;
    class_id_relation?: boolean | Prisma.ClassesDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["students"]>;
export type StudentsSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    user_id?: boolean;
    student_code?: boolean;
    class_id?: boolean;
    user_id_relation?: boolean | Prisma.UsersDefaultArgs<ExtArgs>;
    class_id_relation?: boolean | Prisma.ClassesDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["students"]>;
export type StudentsSelectScalar = {
    id?: boolean;
    user_id?: boolean;
    student_code?: boolean;
    class_id?: boolean;
};
export type StudentsOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "user_id" | "student_code" | "class_id", ExtArgs["result"]["students"]>;
export type StudentsInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    user_id_relation?: boolean | Prisma.UsersDefaultArgs<ExtArgs>;
    class_id_relation?: boolean | Prisma.ClassesDefaultArgs<ExtArgs>;
    exam_registrations_student_id_rel?: boolean | Prisma.Students$exam_registrations_student_id_relArgs<ExtArgs>;
    _count?: boolean | Prisma.StudentsCountOutputTypeDefaultArgs<ExtArgs>;
};
export type StudentsIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    user_id_relation?: boolean | Prisma.UsersDefaultArgs<ExtArgs>;
    class_id_relation?: boolean | Prisma.ClassesDefaultArgs<ExtArgs>;
};
export type StudentsIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    user_id_relation?: boolean | Prisma.UsersDefaultArgs<ExtArgs>;
    class_id_relation?: boolean | Prisma.ClassesDefaultArgs<ExtArgs>;
};
export type $StudentsPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Students";
    objects: {
        user_id_relation: Prisma.$UsersPayload<ExtArgs>;
        class_id_relation: Prisma.$ClassesPayload<ExtArgs>;
        exam_registrations_student_id_rel: Prisma.$ExamRegistrationsPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        user_id: string;
        student_code: string;
        class_id: string;
    }, ExtArgs["result"]["students"]>;
    composites: {};
};
export type StudentsGetPayload<S extends boolean | null | undefined | StudentsDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$StudentsPayload, S>;
export type StudentsCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<StudentsFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: StudentsCountAggregateInputType | true;
};
export interface StudentsDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Students'];
        meta: {
            name: 'Students';
        };
    };
    findUnique<T extends StudentsFindUniqueArgs>(args: Prisma.SelectSubset<T, StudentsFindUniqueArgs<ExtArgs>>): Prisma.Prisma__StudentsClient<runtime.Types.Result.GetResult<Prisma.$StudentsPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends StudentsFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, StudentsFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__StudentsClient<runtime.Types.Result.GetResult<Prisma.$StudentsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends StudentsFindFirstArgs>(args?: Prisma.SelectSubset<T, StudentsFindFirstArgs<ExtArgs>>): Prisma.Prisma__StudentsClient<runtime.Types.Result.GetResult<Prisma.$StudentsPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends StudentsFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, StudentsFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__StudentsClient<runtime.Types.Result.GetResult<Prisma.$StudentsPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends StudentsFindManyArgs>(args?: Prisma.SelectSubset<T, StudentsFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$StudentsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends StudentsCreateArgs>(args: Prisma.SelectSubset<T, StudentsCreateArgs<ExtArgs>>): Prisma.Prisma__StudentsClient<runtime.Types.Result.GetResult<Prisma.$StudentsPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends StudentsCreateManyArgs>(args?: Prisma.SelectSubset<T, StudentsCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends StudentsCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, StudentsCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$StudentsPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends StudentsDeleteArgs>(args: Prisma.SelectSubset<T, StudentsDeleteArgs<ExtArgs>>): Prisma.Prisma__StudentsClient<runtime.Types.Result.GetResult<Prisma.$StudentsPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends StudentsUpdateArgs>(args: Prisma.SelectSubset<T, StudentsUpdateArgs<ExtArgs>>): Prisma.Prisma__StudentsClient<runtime.Types.Result.GetResult<Prisma.$StudentsPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends StudentsDeleteManyArgs>(args?: Prisma.SelectSubset<T, StudentsDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends StudentsUpdateManyArgs>(args: Prisma.SelectSubset<T, StudentsUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends StudentsUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, StudentsUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$StudentsPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends StudentsUpsertArgs>(args: Prisma.SelectSubset<T, StudentsUpsertArgs<ExtArgs>>): Prisma.Prisma__StudentsClient<runtime.Types.Result.GetResult<Prisma.$StudentsPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends StudentsCountArgs>(args?: Prisma.Subset<T, StudentsCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], StudentsCountAggregateOutputType> : number>;
    aggregate<T extends StudentsAggregateArgs>(args: Prisma.Subset<T, StudentsAggregateArgs>): Prisma.PrismaPromise<GetStudentsAggregateType<T>>;
    groupBy<T extends StudentsGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: StudentsGroupByArgs['orderBy'];
    } : {
        orderBy?: StudentsGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, StudentsGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetStudentsGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: StudentsFieldRefs;
}
export interface Prisma__StudentsClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    user_id_relation<T extends Prisma.UsersDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.UsersDefaultArgs<ExtArgs>>): Prisma.Prisma__UsersClient<runtime.Types.Result.GetResult<Prisma.$UsersPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    class_id_relation<T extends Prisma.ClassesDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.ClassesDefaultArgs<ExtArgs>>): Prisma.Prisma__ClassesClient<runtime.Types.Result.GetResult<Prisma.$ClassesPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    exam_registrations_student_id_rel<T extends Prisma.Students$exam_registrations_student_id_relArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Students$exam_registrations_student_id_relArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ExamRegistrationsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface StudentsFieldRefs {
    readonly id: Prisma.FieldRef<"Students", 'String'>;
    readonly user_id: Prisma.FieldRef<"Students", 'String'>;
    readonly student_code: Prisma.FieldRef<"Students", 'String'>;
    readonly class_id: Prisma.FieldRef<"Students", 'String'>;
}
export type StudentsFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StudentsSelect<ExtArgs> | null;
    omit?: Prisma.StudentsOmit<ExtArgs> | null;
    include?: Prisma.StudentsInclude<ExtArgs> | null;
    where: Prisma.StudentsWhereUniqueInput;
};
export type StudentsFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StudentsSelect<ExtArgs> | null;
    omit?: Prisma.StudentsOmit<ExtArgs> | null;
    include?: Prisma.StudentsInclude<ExtArgs> | null;
    where: Prisma.StudentsWhereUniqueInput;
};
export type StudentsFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type StudentsFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type StudentsFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type StudentsCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StudentsSelect<ExtArgs> | null;
    omit?: Prisma.StudentsOmit<ExtArgs> | null;
    include?: Prisma.StudentsInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.StudentsCreateInput, Prisma.StudentsUncheckedCreateInput>;
};
export type StudentsCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.StudentsCreateManyInput | Prisma.StudentsCreateManyInput[];
    skipDuplicates?: boolean;
};
export type StudentsCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StudentsSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.StudentsOmit<ExtArgs> | null;
    data: Prisma.StudentsCreateManyInput | Prisma.StudentsCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.StudentsIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type StudentsUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StudentsSelect<ExtArgs> | null;
    omit?: Prisma.StudentsOmit<ExtArgs> | null;
    include?: Prisma.StudentsInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.StudentsUpdateInput, Prisma.StudentsUncheckedUpdateInput>;
    where: Prisma.StudentsWhereUniqueInput;
};
export type StudentsUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.StudentsUpdateManyMutationInput, Prisma.StudentsUncheckedUpdateManyInput>;
    where?: Prisma.StudentsWhereInput;
    limit?: number;
};
export type StudentsUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StudentsSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.StudentsOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.StudentsUpdateManyMutationInput, Prisma.StudentsUncheckedUpdateManyInput>;
    where?: Prisma.StudentsWhereInput;
    limit?: number;
    include?: Prisma.StudentsIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type StudentsUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StudentsSelect<ExtArgs> | null;
    omit?: Prisma.StudentsOmit<ExtArgs> | null;
    include?: Prisma.StudentsInclude<ExtArgs> | null;
    where: Prisma.StudentsWhereUniqueInput;
    create: Prisma.XOR<Prisma.StudentsCreateInput, Prisma.StudentsUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.StudentsUpdateInput, Prisma.StudentsUncheckedUpdateInput>;
};
export type StudentsDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StudentsSelect<ExtArgs> | null;
    omit?: Prisma.StudentsOmit<ExtArgs> | null;
    include?: Prisma.StudentsInclude<ExtArgs> | null;
    where: Prisma.StudentsWhereUniqueInput;
};
export type StudentsDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.StudentsWhereInput;
    limit?: number;
};
export type Students$exam_registrations_student_id_relArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ExamRegistrationsSelect<ExtArgs> | null;
    omit?: Prisma.ExamRegistrationsOmit<ExtArgs> | null;
    include?: Prisma.ExamRegistrationsInclude<ExtArgs> | null;
    where?: Prisma.ExamRegistrationsWhereInput;
    orderBy?: Prisma.ExamRegistrationsOrderByWithRelationInput | Prisma.ExamRegistrationsOrderByWithRelationInput[];
    cursor?: Prisma.ExamRegistrationsWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ExamRegistrationsScalarFieldEnum | Prisma.ExamRegistrationsScalarFieldEnum[];
};
export type StudentsDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StudentsSelect<ExtArgs> | null;
    omit?: Prisma.StudentsOmit<ExtArgs> | null;
    include?: Prisma.StudentsInclude<ExtArgs> | null;
};
