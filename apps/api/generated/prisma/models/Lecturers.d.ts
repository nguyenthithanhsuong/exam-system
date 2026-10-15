import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type LecturersModel = runtime.Types.Result.DefaultSelection<Prisma.$LecturersPayload>;
export type AggregateLecturers = {
    _count: LecturersCountAggregateOutputType | null;
    _min: LecturersMinAggregateOutputType | null;
    _max: LecturersMaxAggregateOutputType | null;
};
export type LecturersMinAggregateOutputType = {
    id: string | null;
    user_id: string | null;
    lecturer_code: string | null;
    faculty_id: string | null;
};
export type LecturersMaxAggregateOutputType = {
    id: string | null;
    user_id: string | null;
    lecturer_code: string | null;
    faculty_id: string | null;
};
export type LecturersCountAggregateOutputType = {
    id: number;
    user_id: number;
    lecturer_code: number;
    faculty_id: number;
    _all: number;
};
export type LecturersMinAggregateInputType = {
    id?: true;
    user_id?: true;
    lecturer_code?: true;
    faculty_id?: true;
};
export type LecturersMaxAggregateInputType = {
    id?: true;
    user_id?: true;
    lecturer_code?: true;
    faculty_id?: true;
};
export type LecturersCountAggregateInputType = {
    id?: true;
    user_id?: true;
    lecturer_code?: true;
    faculty_id?: true;
    _all?: true;
};
export type LecturersAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.LecturersWhereInput;
    orderBy?: Prisma.LecturersOrderByWithRelationInput | Prisma.LecturersOrderByWithRelationInput[];
    cursor?: Prisma.LecturersWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | LecturersCountAggregateInputType;
    _min?: LecturersMinAggregateInputType;
    _max?: LecturersMaxAggregateInputType;
};
export type GetLecturersAggregateType<T extends LecturersAggregateArgs> = {
    [P in keyof T & keyof AggregateLecturers]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateLecturers[P]> : Prisma.GetScalarType<T[P], AggregateLecturers[P]>;
};
export type LecturersGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.LecturersWhereInput;
    orderBy?: Prisma.LecturersOrderByWithAggregationInput | Prisma.LecturersOrderByWithAggregationInput[];
    by: Prisma.LecturersScalarFieldEnum[] | Prisma.LecturersScalarFieldEnum;
    having?: Prisma.LecturersScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: LecturersCountAggregateInputType | true;
    _min?: LecturersMinAggregateInputType;
    _max?: LecturersMaxAggregateInputType;
};
export type LecturersGroupByOutputType = {
    id: string;
    user_id: string;
    lecturer_code: string;
    faculty_id: string;
    _count: LecturersCountAggregateOutputType | null;
    _min: LecturersMinAggregateOutputType | null;
    _max: LecturersMaxAggregateOutputType | null;
};
export type GetLecturersGroupByPayload<T extends LecturersGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<LecturersGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof LecturersGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], LecturersGroupByOutputType[P]> : Prisma.GetScalarType<T[P], LecturersGroupByOutputType[P]>;
}>>;
export type LecturersWhereInput = {
    AND?: Prisma.LecturersWhereInput | Prisma.LecturersWhereInput[];
    OR?: Prisma.LecturersWhereInput[];
    NOT?: Prisma.LecturersWhereInput | Prisma.LecturersWhereInput[];
    id?: Prisma.UuidFilter<"Lecturers"> | string;
    user_id?: Prisma.UuidFilter<"Lecturers"> | string;
    lecturer_code?: Prisma.StringFilter<"Lecturers"> | string;
    faculty_id?: Prisma.UuidFilter<"Lecturers"> | string;
    user_id_relation?: Prisma.XOR<Prisma.UsersScalarRelationFilter, Prisma.UsersWhereInput>;
    faculty_id_relation?: Prisma.XOR<Prisma.FacultiesScalarRelationFilter, Prisma.FacultiesWhereInput>;
    lecturer_classes_lecturer_id_rel?: Prisma.LecturerClassesListRelationFilter;
    room_proctors_lecturer_id_rel?: Prisma.RoomProctorsListRelationFilter;
    room_events_proctor_id_rel?: Prisma.RoomEventsListRelationFilter;
    grading_assignments_grader_id_rel?: Prisma.GradingAssignmentsListRelationFilter;
};
export type LecturersOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    user_id?: Prisma.SortOrder;
    lecturer_code?: Prisma.SortOrder;
    faculty_id?: Prisma.SortOrder;
    user_id_relation?: Prisma.UsersOrderByWithRelationInput;
    faculty_id_relation?: Prisma.FacultiesOrderByWithRelationInput;
    lecturer_classes_lecturer_id_rel?: Prisma.LecturerClassesOrderByRelationAggregateInput;
    room_proctors_lecturer_id_rel?: Prisma.RoomProctorsOrderByRelationAggregateInput;
    room_events_proctor_id_rel?: Prisma.RoomEventsOrderByRelationAggregateInput;
    grading_assignments_grader_id_rel?: Prisma.GradingAssignmentsOrderByRelationAggregateInput;
};
export type LecturersWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    user_id?: string;
    lecturer_code?: string;
    AND?: Prisma.LecturersWhereInput | Prisma.LecturersWhereInput[];
    OR?: Prisma.LecturersWhereInput[];
    NOT?: Prisma.LecturersWhereInput | Prisma.LecturersWhereInput[];
    faculty_id?: Prisma.UuidFilter<"Lecturers"> | string;
    user_id_relation?: Prisma.XOR<Prisma.UsersScalarRelationFilter, Prisma.UsersWhereInput>;
    faculty_id_relation?: Prisma.XOR<Prisma.FacultiesScalarRelationFilter, Prisma.FacultiesWhereInput>;
    lecturer_classes_lecturer_id_rel?: Prisma.LecturerClassesListRelationFilter;
    room_proctors_lecturer_id_rel?: Prisma.RoomProctorsListRelationFilter;
    room_events_proctor_id_rel?: Prisma.RoomEventsListRelationFilter;
    grading_assignments_grader_id_rel?: Prisma.GradingAssignmentsListRelationFilter;
}, "id" | "user_id" | "lecturer_code">;
export type LecturersOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    user_id?: Prisma.SortOrder;
    lecturer_code?: Prisma.SortOrder;
    faculty_id?: Prisma.SortOrder;
    _count?: Prisma.LecturersCountOrderByAggregateInput;
    _max?: Prisma.LecturersMaxOrderByAggregateInput;
    _min?: Prisma.LecturersMinOrderByAggregateInput;
};
export type LecturersScalarWhereWithAggregatesInput = {
    AND?: Prisma.LecturersScalarWhereWithAggregatesInput | Prisma.LecturersScalarWhereWithAggregatesInput[];
    OR?: Prisma.LecturersScalarWhereWithAggregatesInput[];
    NOT?: Prisma.LecturersScalarWhereWithAggregatesInput | Prisma.LecturersScalarWhereWithAggregatesInput[];
    id?: Prisma.UuidWithAggregatesFilter<"Lecturers"> | string;
    user_id?: Prisma.UuidWithAggregatesFilter<"Lecturers"> | string;
    lecturer_code?: Prisma.StringWithAggregatesFilter<"Lecturers"> | string;
    faculty_id?: Prisma.UuidWithAggregatesFilter<"Lecturers"> | string;
};
export type LecturersCreateInput = {
    id?: string;
    lecturer_code: string;
    user_id_relation: Prisma.UsersCreateNestedOneWithoutLecturers_user_id_relInput;
    faculty_id_relation: Prisma.FacultiesCreateNestedOneWithoutLecturers_faculty_id_relInput;
    lecturer_classes_lecturer_id_rel?: Prisma.LecturerClassesCreateNestedManyWithoutLecturer_id_relationInput;
    room_proctors_lecturer_id_rel?: Prisma.RoomProctorsCreateNestedManyWithoutLecturer_id_relationInput;
    room_events_proctor_id_rel?: Prisma.RoomEventsCreateNestedManyWithoutProctor_id_relationInput;
    grading_assignments_grader_id_rel?: Prisma.GradingAssignmentsCreateNestedManyWithoutGrader_id_relationInput;
};
export type LecturersUncheckedCreateInput = {
    id?: string;
    user_id: string;
    lecturer_code: string;
    faculty_id: string;
    lecturer_classes_lecturer_id_rel?: Prisma.LecturerClassesUncheckedCreateNestedManyWithoutLecturer_id_relationInput;
    room_proctors_lecturer_id_rel?: Prisma.RoomProctorsUncheckedCreateNestedManyWithoutLecturer_id_relationInput;
    room_events_proctor_id_rel?: Prisma.RoomEventsUncheckedCreateNestedManyWithoutProctor_id_relationInput;
    grading_assignments_grader_id_rel?: Prisma.GradingAssignmentsUncheckedCreateNestedManyWithoutGrader_id_relationInput;
};
export type LecturersUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    lecturer_code?: Prisma.StringFieldUpdateOperationsInput | string;
    user_id_relation?: Prisma.UsersUpdateOneRequiredWithoutLecturers_user_id_relNestedInput;
    faculty_id_relation?: Prisma.FacultiesUpdateOneRequiredWithoutLecturers_faculty_id_relNestedInput;
    lecturer_classes_lecturer_id_rel?: Prisma.LecturerClassesUpdateManyWithoutLecturer_id_relationNestedInput;
    room_proctors_lecturer_id_rel?: Prisma.RoomProctorsUpdateManyWithoutLecturer_id_relationNestedInput;
    room_events_proctor_id_rel?: Prisma.RoomEventsUpdateManyWithoutProctor_id_relationNestedInput;
    grading_assignments_grader_id_rel?: Prisma.GradingAssignmentsUpdateManyWithoutGrader_id_relationNestedInput;
};
export type LecturersUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    user_id?: Prisma.StringFieldUpdateOperationsInput | string;
    lecturer_code?: Prisma.StringFieldUpdateOperationsInput | string;
    faculty_id?: Prisma.StringFieldUpdateOperationsInput | string;
    lecturer_classes_lecturer_id_rel?: Prisma.LecturerClassesUncheckedUpdateManyWithoutLecturer_id_relationNestedInput;
    room_proctors_lecturer_id_rel?: Prisma.RoomProctorsUncheckedUpdateManyWithoutLecturer_id_relationNestedInput;
    room_events_proctor_id_rel?: Prisma.RoomEventsUncheckedUpdateManyWithoutProctor_id_relationNestedInput;
    grading_assignments_grader_id_rel?: Prisma.GradingAssignmentsUncheckedUpdateManyWithoutGrader_id_relationNestedInput;
};
export type LecturersCreateManyInput = {
    id?: string;
    user_id: string;
    lecturer_code: string;
    faculty_id: string;
};
export type LecturersUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    lecturer_code?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type LecturersUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    user_id?: Prisma.StringFieldUpdateOperationsInput | string;
    lecturer_code?: Prisma.StringFieldUpdateOperationsInput | string;
    faculty_id?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type LecturersNullableScalarRelationFilter = {
    is?: Prisma.LecturersWhereInput | null;
    isNot?: Prisma.LecturersWhereInput | null;
};
export type LecturersListRelationFilter = {
    every?: Prisma.LecturersWhereInput;
    some?: Prisma.LecturersWhereInput;
    none?: Prisma.LecturersWhereInput;
};
export type LecturersOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type LecturersCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    user_id?: Prisma.SortOrder;
    lecturer_code?: Prisma.SortOrder;
    faculty_id?: Prisma.SortOrder;
};
export type LecturersMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    user_id?: Prisma.SortOrder;
    lecturer_code?: Prisma.SortOrder;
    faculty_id?: Prisma.SortOrder;
};
export type LecturersMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    user_id?: Prisma.SortOrder;
    lecturer_code?: Prisma.SortOrder;
    faculty_id?: Prisma.SortOrder;
};
export type LecturersScalarRelationFilter = {
    is?: Prisma.LecturersWhereInput;
    isNot?: Prisma.LecturersWhereInput;
};
export type LecturersCreateNestedOneWithoutUser_id_relationInput = {
    create?: Prisma.XOR<Prisma.LecturersCreateWithoutUser_id_relationInput, Prisma.LecturersUncheckedCreateWithoutUser_id_relationInput>;
    connectOrCreate?: Prisma.LecturersCreateOrConnectWithoutUser_id_relationInput;
    connect?: Prisma.LecturersWhereUniqueInput;
};
export type LecturersUncheckedCreateNestedOneWithoutUser_id_relationInput = {
    create?: Prisma.XOR<Prisma.LecturersCreateWithoutUser_id_relationInput, Prisma.LecturersUncheckedCreateWithoutUser_id_relationInput>;
    connectOrCreate?: Prisma.LecturersCreateOrConnectWithoutUser_id_relationInput;
    connect?: Prisma.LecturersWhereUniqueInput;
};
export type LecturersUpdateOneWithoutUser_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.LecturersCreateWithoutUser_id_relationInput, Prisma.LecturersUncheckedCreateWithoutUser_id_relationInput>;
    connectOrCreate?: Prisma.LecturersCreateOrConnectWithoutUser_id_relationInput;
    upsert?: Prisma.LecturersUpsertWithoutUser_id_relationInput;
    disconnect?: Prisma.LecturersWhereInput | boolean;
    delete?: Prisma.LecturersWhereInput | boolean;
    connect?: Prisma.LecturersWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.LecturersUpdateToOneWithWhereWithoutUser_id_relationInput, Prisma.LecturersUpdateWithoutUser_id_relationInput>, Prisma.LecturersUncheckedUpdateWithoutUser_id_relationInput>;
};
export type LecturersUncheckedUpdateOneWithoutUser_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.LecturersCreateWithoutUser_id_relationInput, Prisma.LecturersUncheckedCreateWithoutUser_id_relationInput>;
    connectOrCreate?: Prisma.LecturersCreateOrConnectWithoutUser_id_relationInput;
    upsert?: Prisma.LecturersUpsertWithoutUser_id_relationInput;
    disconnect?: Prisma.LecturersWhereInput | boolean;
    delete?: Prisma.LecturersWhereInput | boolean;
    connect?: Prisma.LecturersWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.LecturersUpdateToOneWithWhereWithoutUser_id_relationInput, Prisma.LecturersUpdateWithoutUser_id_relationInput>, Prisma.LecturersUncheckedUpdateWithoutUser_id_relationInput>;
};
export type LecturersCreateNestedManyWithoutFaculty_id_relationInput = {
    create?: Prisma.XOR<Prisma.LecturersCreateWithoutFaculty_id_relationInput, Prisma.LecturersUncheckedCreateWithoutFaculty_id_relationInput> | Prisma.LecturersCreateWithoutFaculty_id_relationInput[] | Prisma.LecturersUncheckedCreateWithoutFaculty_id_relationInput[];
    connectOrCreate?: Prisma.LecturersCreateOrConnectWithoutFaculty_id_relationInput | Prisma.LecturersCreateOrConnectWithoutFaculty_id_relationInput[];
    createMany?: Prisma.LecturersCreateManyFaculty_id_relationInputEnvelope;
    connect?: Prisma.LecturersWhereUniqueInput | Prisma.LecturersWhereUniqueInput[];
};
export type LecturersUncheckedCreateNestedManyWithoutFaculty_id_relationInput = {
    create?: Prisma.XOR<Prisma.LecturersCreateWithoutFaculty_id_relationInput, Prisma.LecturersUncheckedCreateWithoutFaculty_id_relationInput> | Prisma.LecturersCreateWithoutFaculty_id_relationInput[] | Prisma.LecturersUncheckedCreateWithoutFaculty_id_relationInput[];
    connectOrCreate?: Prisma.LecturersCreateOrConnectWithoutFaculty_id_relationInput | Prisma.LecturersCreateOrConnectWithoutFaculty_id_relationInput[];
    createMany?: Prisma.LecturersCreateManyFaculty_id_relationInputEnvelope;
    connect?: Prisma.LecturersWhereUniqueInput | Prisma.LecturersWhereUniqueInput[];
};
export type LecturersUpdateManyWithoutFaculty_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.LecturersCreateWithoutFaculty_id_relationInput, Prisma.LecturersUncheckedCreateWithoutFaculty_id_relationInput> | Prisma.LecturersCreateWithoutFaculty_id_relationInput[] | Prisma.LecturersUncheckedCreateWithoutFaculty_id_relationInput[];
    connectOrCreate?: Prisma.LecturersCreateOrConnectWithoutFaculty_id_relationInput | Prisma.LecturersCreateOrConnectWithoutFaculty_id_relationInput[];
    upsert?: Prisma.LecturersUpsertWithWhereUniqueWithoutFaculty_id_relationInput | Prisma.LecturersUpsertWithWhereUniqueWithoutFaculty_id_relationInput[];
    createMany?: Prisma.LecturersCreateManyFaculty_id_relationInputEnvelope;
    set?: Prisma.LecturersWhereUniqueInput | Prisma.LecturersWhereUniqueInput[];
    disconnect?: Prisma.LecturersWhereUniqueInput | Prisma.LecturersWhereUniqueInput[];
    delete?: Prisma.LecturersWhereUniqueInput | Prisma.LecturersWhereUniqueInput[];
    connect?: Prisma.LecturersWhereUniqueInput | Prisma.LecturersWhereUniqueInput[];
    update?: Prisma.LecturersUpdateWithWhereUniqueWithoutFaculty_id_relationInput | Prisma.LecturersUpdateWithWhereUniqueWithoutFaculty_id_relationInput[];
    updateMany?: Prisma.LecturersUpdateManyWithWhereWithoutFaculty_id_relationInput | Prisma.LecturersUpdateManyWithWhereWithoutFaculty_id_relationInput[];
    deleteMany?: Prisma.LecturersScalarWhereInput | Prisma.LecturersScalarWhereInput[];
};
export type LecturersUncheckedUpdateManyWithoutFaculty_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.LecturersCreateWithoutFaculty_id_relationInput, Prisma.LecturersUncheckedCreateWithoutFaculty_id_relationInput> | Prisma.LecturersCreateWithoutFaculty_id_relationInput[] | Prisma.LecturersUncheckedCreateWithoutFaculty_id_relationInput[];
    connectOrCreate?: Prisma.LecturersCreateOrConnectWithoutFaculty_id_relationInput | Prisma.LecturersCreateOrConnectWithoutFaculty_id_relationInput[];
    upsert?: Prisma.LecturersUpsertWithWhereUniqueWithoutFaculty_id_relationInput | Prisma.LecturersUpsertWithWhereUniqueWithoutFaculty_id_relationInput[];
    createMany?: Prisma.LecturersCreateManyFaculty_id_relationInputEnvelope;
    set?: Prisma.LecturersWhereUniqueInput | Prisma.LecturersWhereUniqueInput[];
    disconnect?: Prisma.LecturersWhereUniqueInput | Prisma.LecturersWhereUniqueInput[];
    delete?: Prisma.LecturersWhereUniqueInput | Prisma.LecturersWhereUniqueInput[];
    connect?: Prisma.LecturersWhereUniqueInput | Prisma.LecturersWhereUniqueInput[];
    update?: Prisma.LecturersUpdateWithWhereUniqueWithoutFaculty_id_relationInput | Prisma.LecturersUpdateWithWhereUniqueWithoutFaculty_id_relationInput[];
    updateMany?: Prisma.LecturersUpdateManyWithWhereWithoutFaculty_id_relationInput | Prisma.LecturersUpdateManyWithWhereWithoutFaculty_id_relationInput[];
    deleteMany?: Prisma.LecturersScalarWhereInput | Prisma.LecturersScalarWhereInput[];
};
export type LecturersCreateNestedOneWithoutLecturer_classes_lecturer_id_relInput = {
    create?: Prisma.XOR<Prisma.LecturersCreateWithoutLecturer_classes_lecturer_id_relInput, Prisma.LecturersUncheckedCreateWithoutLecturer_classes_lecturer_id_relInput>;
    connectOrCreate?: Prisma.LecturersCreateOrConnectWithoutLecturer_classes_lecturer_id_relInput;
    connect?: Prisma.LecturersWhereUniqueInput;
};
export type LecturersUpdateOneRequiredWithoutLecturer_classes_lecturer_id_relNestedInput = {
    create?: Prisma.XOR<Prisma.LecturersCreateWithoutLecturer_classes_lecturer_id_relInput, Prisma.LecturersUncheckedCreateWithoutLecturer_classes_lecturer_id_relInput>;
    connectOrCreate?: Prisma.LecturersCreateOrConnectWithoutLecturer_classes_lecturer_id_relInput;
    upsert?: Prisma.LecturersUpsertWithoutLecturer_classes_lecturer_id_relInput;
    connect?: Prisma.LecturersWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.LecturersUpdateToOneWithWhereWithoutLecturer_classes_lecturer_id_relInput, Prisma.LecturersUpdateWithoutLecturer_classes_lecturer_id_relInput>, Prisma.LecturersUncheckedUpdateWithoutLecturer_classes_lecturer_id_relInput>;
};
export type LecturersCreateNestedOneWithoutRoom_proctors_lecturer_id_relInput = {
    create?: Prisma.XOR<Prisma.LecturersCreateWithoutRoom_proctors_lecturer_id_relInput, Prisma.LecturersUncheckedCreateWithoutRoom_proctors_lecturer_id_relInput>;
    connectOrCreate?: Prisma.LecturersCreateOrConnectWithoutRoom_proctors_lecturer_id_relInput;
    connect?: Prisma.LecturersWhereUniqueInput;
};
export type LecturersUpdateOneRequiredWithoutRoom_proctors_lecturer_id_relNestedInput = {
    create?: Prisma.XOR<Prisma.LecturersCreateWithoutRoom_proctors_lecturer_id_relInput, Prisma.LecturersUncheckedCreateWithoutRoom_proctors_lecturer_id_relInput>;
    connectOrCreate?: Prisma.LecturersCreateOrConnectWithoutRoom_proctors_lecturer_id_relInput;
    upsert?: Prisma.LecturersUpsertWithoutRoom_proctors_lecturer_id_relInput;
    connect?: Prisma.LecturersWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.LecturersUpdateToOneWithWhereWithoutRoom_proctors_lecturer_id_relInput, Prisma.LecturersUpdateWithoutRoom_proctors_lecturer_id_relInput>, Prisma.LecturersUncheckedUpdateWithoutRoom_proctors_lecturer_id_relInput>;
};
export type LecturersCreateNestedOneWithoutRoom_events_proctor_id_relInput = {
    create?: Prisma.XOR<Prisma.LecturersCreateWithoutRoom_events_proctor_id_relInput, Prisma.LecturersUncheckedCreateWithoutRoom_events_proctor_id_relInput>;
    connectOrCreate?: Prisma.LecturersCreateOrConnectWithoutRoom_events_proctor_id_relInput;
    connect?: Prisma.LecturersWhereUniqueInput;
};
export type LecturersUpdateOneWithoutRoom_events_proctor_id_relNestedInput = {
    create?: Prisma.XOR<Prisma.LecturersCreateWithoutRoom_events_proctor_id_relInput, Prisma.LecturersUncheckedCreateWithoutRoom_events_proctor_id_relInput>;
    connectOrCreate?: Prisma.LecturersCreateOrConnectWithoutRoom_events_proctor_id_relInput;
    upsert?: Prisma.LecturersUpsertWithoutRoom_events_proctor_id_relInput;
    disconnect?: Prisma.LecturersWhereInput | boolean;
    delete?: Prisma.LecturersWhereInput | boolean;
    connect?: Prisma.LecturersWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.LecturersUpdateToOneWithWhereWithoutRoom_events_proctor_id_relInput, Prisma.LecturersUpdateWithoutRoom_events_proctor_id_relInput>, Prisma.LecturersUncheckedUpdateWithoutRoom_events_proctor_id_relInput>;
};
export type LecturersCreateNestedOneWithoutGrading_assignments_grader_id_relInput = {
    create?: Prisma.XOR<Prisma.LecturersCreateWithoutGrading_assignments_grader_id_relInput, Prisma.LecturersUncheckedCreateWithoutGrading_assignments_grader_id_relInput>;
    connectOrCreate?: Prisma.LecturersCreateOrConnectWithoutGrading_assignments_grader_id_relInput;
    connect?: Prisma.LecturersWhereUniqueInput;
};
export type LecturersUpdateOneRequiredWithoutGrading_assignments_grader_id_relNestedInput = {
    create?: Prisma.XOR<Prisma.LecturersCreateWithoutGrading_assignments_grader_id_relInput, Prisma.LecturersUncheckedCreateWithoutGrading_assignments_grader_id_relInput>;
    connectOrCreate?: Prisma.LecturersCreateOrConnectWithoutGrading_assignments_grader_id_relInput;
    upsert?: Prisma.LecturersUpsertWithoutGrading_assignments_grader_id_relInput;
    connect?: Prisma.LecturersWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.LecturersUpdateToOneWithWhereWithoutGrading_assignments_grader_id_relInput, Prisma.LecturersUpdateWithoutGrading_assignments_grader_id_relInput>, Prisma.LecturersUncheckedUpdateWithoutGrading_assignments_grader_id_relInput>;
};
export type LecturersCreateWithoutUser_id_relationInput = {
    id?: string;
    lecturer_code: string;
    faculty_id_relation: Prisma.FacultiesCreateNestedOneWithoutLecturers_faculty_id_relInput;
    lecturer_classes_lecturer_id_rel?: Prisma.LecturerClassesCreateNestedManyWithoutLecturer_id_relationInput;
    room_proctors_lecturer_id_rel?: Prisma.RoomProctorsCreateNestedManyWithoutLecturer_id_relationInput;
    room_events_proctor_id_rel?: Prisma.RoomEventsCreateNestedManyWithoutProctor_id_relationInput;
    grading_assignments_grader_id_rel?: Prisma.GradingAssignmentsCreateNestedManyWithoutGrader_id_relationInput;
};
export type LecturersUncheckedCreateWithoutUser_id_relationInput = {
    id?: string;
    lecturer_code: string;
    faculty_id: string;
    lecturer_classes_lecturer_id_rel?: Prisma.LecturerClassesUncheckedCreateNestedManyWithoutLecturer_id_relationInput;
    room_proctors_lecturer_id_rel?: Prisma.RoomProctorsUncheckedCreateNestedManyWithoutLecturer_id_relationInput;
    room_events_proctor_id_rel?: Prisma.RoomEventsUncheckedCreateNestedManyWithoutProctor_id_relationInput;
    grading_assignments_grader_id_rel?: Prisma.GradingAssignmentsUncheckedCreateNestedManyWithoutGrader_id_relationInput;
};
export type LecturersCreateOrConnectWithoutUser_id_relationInput = {
    where: Prisma.LecturersWhereUniqueInput;
    create: Prisma.XOR<Prisma.LecturersCreateWithoutUser_id_relationInput, Prisma.LecturersUncheckedCreateWithoutUser_id_relationInput>;
};
export type LecturersUpsertWithoutUser_id_relationInput = {
    update: Prisma.XOR<Prisma.LecturersUpdateWithoutUser_id_relationInput, Prisma.LecturersUncheckedUpdateWithoutUser_id_relationInput>;
    create: Prisma.XOR<Prisma.LecturersCreateWithoutUser_id_relationInput, Prisma.LecturersUncheckedCreateWithoutUser_id_relationInput>;
    where?: Prisma.LecturersWhereInput;
};
export type LecturersUpdateToOneWithWhereWithoutUser_id_relationInput = {
    where?: Prisma.LecturersWhereInput;
    data: Prisma.XOR<Prisma.LecturersUpdateWithoutUser_id_relationInput, Prisma.LecturersUncheckedUpdateWithoutUser_id_relationInput>;
};
export type LecturersUpdateWithoutUser_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    lecturer_code?: Prisma.StringFieldUpdateOperationsInput | string;
    faculty_id_relation?: Prisma.FacultiesUpdateOneRequiredWithoutLecturers_faculty_id_relNestedInput;
    lecturer_classes_lecturer_id_rel?: Prisma.LecturerClassesUpdateManyWithoutLecturer_id_relationNestedInput;
    room_proctors_lecturer_id_rel?: Prisma.RoomProctorsUpdateManyWithoutLecturer_id_relationNestedInput;
    room_events_proctor_id_rel?: Prisma.RoomEventsUpdateManyWithoutProctor_id_relationNestedInput;
    grading_assignments_grader_id_rel?: Prisma.GradingAssignmentsUpdateManyWithoutGrader_id_relationNestedInput;
};
export type LecturersUncheckedUpdateWithoutUser_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    lecturer_code?: Prisma.StringFieldUpdateOperationsInput | string;
    faculty_id?: Prisma.StringFieldUpdateOperationsInput | string;
    lecturer_classes_lecturer_id_rel?: Prisma.LecturerClassesUncheckedUpdateManyWithoutLecturer_id_relationNestedInput;
    room_proctors_lecturer_id_rel?: Prisma.RoomProctorsUncheckedUpdateManyWithoutLecturer_id_relationNestedInput;
    room_events_proctor_id_rel?: Prisma.RoomEventsUncheckedUpdateManyWithoutProctor_id_relationNestedInput;
    grading_assignments_grader_id_rel?: Prisma.GradingAssignmentsUncheckedUpdateManyWithoutGrader_id_relationNestedInput;
};
export type LecturersCreateWithoutFaculty_id_relationInput = {
    id?: string;
    lecturer_code: string;
    user_id_relation: Prisma.UsersCreateNestedOneWithoutLecturers_user_id_relInput;
    lecturer_classes_lecturer_id_rel?: Prisma.LecturerClassesCreateNestedManyWithoutLecturer_id_relationInput;
    room_proctors_lecturer_id_rel?: Prisma.RoomProctorsCreateNestedManyWithoutLecturer_id_relationInput;
    room_events_proctor_id_rel?: Prisma.RoomEventsCreateNestedManyWithoutProctor_id_relationInput;
    grading_assignments_grader_id_rel?: Prisma.GradingAssignmentsCreateNestedManyWithoutGrader_id_relationInput;
};
export type LecturersUncheckedCreateWithoutFaculty_id_relationInput = {
    id?: string;
    user_id: string;
    lecturer_code: string;
    lecturer_classes_lecturer_id_rel?: Prisma.LecturerClassesUncheckedCreateNestedManyWithoutLecturer_id_relationInput;
    room_proctors_lecturer_id_rel?: Prisma.RoomProctorsUncheckedCreateNestedManyWithoutLecturer_id_relationInput;
    room_events_proctor_id_rel?: Prisma.RoomEventsUncheckedCreateNestedManyWithoutProctor_id_relationInput;
    grading_assignments_grader_id_rel?: Prisma.GradingAssignmentsUncheckedCreateNestedManyWithoutGrader_id_relationInput;
};
export type LecturersCreateOrConnectWithoutFaculty_id_relationInput = {
    where: Prisma.LecturersWhereUniqueInput;
    create: Prisma.XOR<Prisma.LecturersCreateWithoutFaculty_id_relationInput, Prisma.LecturersUncheckedCreateWithoutFaculty_id_relationInput>;
};
export type LecturersCreateManyFaculty_id_relationInputEnvelope = {
    data: Prisma.LecturersCreateManyFaculty_id_relationInput | Prisma.LecturersCreateManyFaculty_id_relationInput[];
    skipDuplicates?: boolean;
};
export type LecturersUpsertWithWhereUniqueWithoutFaculty_id_relationInput = {
    where: Prisma.LecturersWhereUniqueInput;
    update: Prisma.XOR<Prisma.LecturersUpdateWithoutFaculty_id_relationInput, Prisma.LecturersUncheckedUpdateWithoutFaculty_id_relationInput>;
    create: Prisma.XOR<Prisma.LecturersCreateWithoutFaculty_id_relationInput, Prisma.LecturersUncheckedCreateWithoutFaculty_id_relationInput>;
};
export type LecturersUpdateWithWhereUniqueWithoutFaculty_id_relationInput = {
    where: Prisma.LecturersWhereUniqueInput;
    data: Prisma.XOR<Prisma.LecturersUpdateWithoutFaculty_id_relationInput, Prisma.LecturersUncheckedUpdateWithoutFaculty_id_relationInput>;
};
export type LecturersUpdateManyWithWhereWithoutFaculty_id_relationInput = {
    where: Prisma.LecturersScalarWhereInput;
    data: Prisma.XOR<Prisma.LecturersUpdateManyMutationInput, Prisma.LecturersUncheckedUpdateManyWithoutFaculty_id_relationInput>;
};
export type LecturersScalarWhereInput = {
    AND?: Prisma.LecturersScalarWhereInput | Prisma.LecturersScalarWhereInput[];
    OR?: Prisma.LecturersScalarWhereInput[];
    NOT?: Prisma.LecturersScalarWhereInput | Prisma.LecturersScalarWhereInput[];
    id?: Prisma.UuidFilter<"Lecturers"> | string;
    user_id?: Prisma.UuidFilter<"Lecturers"> | string;
    lecturer_code?: Prisma.StringFilter<"Lecturers"> | string;
    faculty_id?: Prisma.UuidFilter<"Lecturers"> | string;
};
export type LecturersCreateWithoutLecturer_classes_lecturer_id_relInput = {
    id?: string;
    lecturer_code: string;
    user_id_relation: Prisma.UsersCreateNestedOneWithoutLecturers_user_id_relInput;
    faculty_id_relation: Prisma.FacultiesCreateNestedOneWithoutLecturers_faculty_id_relInput;
    room_proctors_lecturer_id_rel?: Prisma.RoomProctorsCreateNestedManyWithoutLecturer_id_relationInput;
    room_events_proctor_id_rel?: Prisma.RoomEventsCreateNestedManyWithoutProctor_id_relationInput;
    grading_assignments_grader_id_rel?: Prisma.GradingAssignmentsCreateNestedManyWithoutGrader_id_relationInput;
};
export type LecturersUncheckedCreateWithoutLecturer_classes_lecturer_id_relInput = {
    id?: string;
    user_id: string;
    lecturer_code: string;
    faculty_id: string;
    room_proctors_lecturer_id_rel?: Prisma.RoomProctorsUncheckedCreateNestedManyWithoutLecturer_id_relationInput;
    room_events_proctor_id_rel?: Prisma.RoomEventsUncheckedCreateNestedManyWithoutProctor_id_relationInput;
    grading_assignments_grader_id_rel?: Prisma.GradingAssignmentsUncheckedCreateNestedManyWithoutGrader_id_relationInput;
};
export type LecturersCreateOrConnectWithoutLecturer_classes_lecturer_id_relInput = {
    where: Prisma.LecturersWhereUniqueInput;
    create: Prisma.XOR<Prisma.LecturersCreateWithoutLecturer_classes_lecturer_id_relInput, Prisma.LecturersUncheckedCreateWithoutLecturer_classes_lecturer_id_relInput>;
};
export type LecturersUpsertWithoutLecturer_classes_lecturer_id_relInput = {
    update: Prisma.XOR<Prisma.LecturersUpdateWithoutLecturer_classes_lecturer_id_relInput, Prisma.LecturersUncheckedUpdateWithoutLecturer_classes_lecturer_id_relInput>;
    create: Prisma.XOR<Prisma.LecturersCreateWithoutLecturer_classes_lecturer_id_relInput, Prisma.LecturersUncheckedCreateWithoutLecturer_classes_lecturer_id_relInput>;
    where?: Prisma.LecturersWhereInput;
};
export type LecturersUpdateToOneWithWhereWithoutLecturer_classes_lecturer_id_relInput = {
    where?: Prisma.LecturersWhereInput;
    data: Prisma.XOR<Prisma.LecturersUpdateWithoutLecturer_classes_lecturer_id_relInput, Prisma.LecturersUncheckedUpdateWithoutLecturer_classes_lecturer_id_relInput>;
};
export type LecturersUpdateWithoutLecturer_classes_lecturer_id_relInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    lecturer_code?: Prisma.StringFieldUpdateOperationsInput | string;
    user_id_relation?: Prisma.UsersUpdateOneRequiredWithoutLecturers_user_id_relNestedInput;
    faculty_id_relation?: Prisma.FacultiesUpdateOneRequiredWithoutLecturers_faculty_id_relNestedInput;
    room_proctors_lecturer_id_rel?: Prisma.RoomProctorsUpdateManyWithoutLecturer_id_relationNestedInput;
    room_events_proctor_id_rel?: Prisma.RoomEventsUpdateManyWithoutProctor_id_relationNestedInput;
    grading_assignments_grader_id_rel?: Prisma.GradingAssignmentsUpdateManyWithoutGrader_id_relationNestedInput;
};
export type LecturersUncheckedUpdateWithoutLecturer_classes_lecturer_id_relInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    user_id?: Prisma.StringFieldUpdateOperationsInput | string;
    lecturer_code?: Prisma.StringFieldUpdateOperationsInput | string;
    faculty_id?: Prisma.StringFieldUpdateOperationsInput | string;
    room_proctors_lecturer_id_rel?: Prisma.RoomProctorsUncheckedUpdateManyWithoutLecturer_id_relationNestedInput;
    room_events_proctor_id_rel?: Prisma.RoomEventsUncheckedUpdateManyWithoutProctor_id_relationNestedInput;
    grading_assignments_grader_id_rel?: Prisma.GradingAssignmentsUncheckedUpdateManyWithoutGrader_id_relationNestedInput;
};
export type LecturersCreateWithoutRoom_proctors_lecturer_id_relInput = {
    id?: string;
    lecturer_code: string;
    user_id_relation: Prisma.UsersCreateNestedOneWithoutLecturers_user_id_relInput;
    faculty_id_relation: Prisma.FacultiesCreateNestedOneWithoutLecturers_faculty_id_relInput;
    lecturer_classes_lecturer_id_rel?: Prisma.LecturerClassesCreateNestedManyWithoutLecturer_id_relationInput;
    room_events_proctor_id_rel?: Prisma.RoomEventsCreateNestedManyWithoutProctor_id_relationInput;
    grading_assignments_grader_id_rel?: Prisma.GradingAssignmentsCreateNestedManyWithoutGrader_id_relationInput;
};
export type LecturersUncheckedCreateWithoutRoom_proctors_lecturer_id_relInput = {
    id?: string;
    user_id: string;
    lecturer_code: string;
    faculty_id: string;
    lecturer_classes_lecturer_id_rel?: Prisma.LecturerClassesUncheckedCreateNestedManyWithoutLecturer_id_relationInput;
    room_events_proctor_id_rel?: Prisma.RoomEventsUncheckedCreateNestedManyWithoutProctor_id_relationInput;
    grading_assignments_grader_id_rel?: Prisma.GradingAssignmentsUncheckedCreateNestedManyWithoutGrader_id_relationInput;
};
export type LecturersCreateOrConnectWithoutRoom_proctors_lecturer_id_relInput = {
    where: Prisma.LecturersWhereUniqueInput;
    create: Prisma.XOR<Prisma.LecturersCreateWithoutRoom_proctors_lecturer_id_relInput, Prisma.LecturersUncheckedCreateWithoutRoom_proctors_lecturer_id_relInput>;
};
export type LecturersUpsertWithoutRoom_proctors_lecturer_id_relInput = {
    update: Prisma.XOR<Prisma.LecturersUpdateWithoutRoom_proctors_lecturer_id_relInput, Prisma.LecturersUncheckedUpdateWithoutRoom_proctors_lecturer_id_relInput>;
    create: Prisma.XOR<Prisma.LecturersCreateWithoutRoom_proctors_lecturer_id_relInput, Prisma.LecturersUncheckedCreateWithoutRoom_proctors_lecturer_id_relInput>;
    where?: Prisma.LecturersWhereInput;
};
export type LecturersUpdateToOneWithWhereWithoutRoom_proctors_lecturer_id_relInput = {
    where?: Prisma.LecturersWhereInput;
    data: Prisma.XOR<Prisma.LecturersUpdateWithoutRoom_proctors_lecturer_id_relInput, Prisma.LecturersUncheckedUpdateWithoutRoom_proctors_lecturer_id_relInput>;
};
export type LecturersUpdateWithoutRoom_proctors_lecturer_id_relInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    lecturer_code?: Prisma.StringFieldUpdateOperationsInput | string;
    user_id_relation?: Prisma.UsersUpdateOneRequiredWithoutLecturers_user_id_relNestedInput;
    faculty_id_relation?: Prisma.FacultiesUpdateOneRequiredWithoutLecturers_faculty_id_relNestedInput;
    lecturer_classes_lecturer_id_rel?: Prisma.LecturerClassesUpdateManyWithoutLecturer_id_relationNestedInput;
    room_events_proctor_id_rel?: Prisma.RoomEventsUpdateManyWithoutProctor_id_relationNestedInput;
    grading_assignments_grader_id_rel?: Prisma.GradingAssignmentsUpdateManyWithoutGrader_id_relationNestedInput;
};
export type LecturersUncheckedUpdateWithoutRoom_proctors_lecturer_id_relInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    user_id?: Prisma.StringFieldUpdateOperationsInput | string;
    lecturer_code?: Prisma.StringFieldUpdateOperationsInput | string;
    faculty_id?: Prisma.StringFieldUpdateOperationsInput | string;
    lecturer_classes_lecturer_id_rel?: Prisma.LecturerClassesUncheckedUpdateManyWithoutLecturer_id_relationNestedInput;
    room_events_proctor_id_rel?: Prisma.RoomEventsUncheckedUpdateManyWithoutProctor_id_relationNestedInput;
    grading_assignments_grader_id_rel?: Prisma.GradingAssignmentsUncheckedUpdateManyWithoutGrader_id_relationNestedInput;
};
export type LecturersCreateWithoutRoom_events_proctor_id_relInput = {
    id?: string;
    lecturer_code: string;
    user_id_relation: Prisma.UsersCreateNestedOneWithoutLecturers_user_id_relInput;
    faculty_id_relation: Prisma.FacultiesCreateNestedOneWithoutLecturers_faculty_id_relInput;
    lecturer_classes_lecturer_id_rel?: Prisma.LecturerClassesCreateNestedManyWithoutLecturer_id_relationInput;
    room_proctors_lecturer_id_rel?: Prisma.RoomProctorsCreateNestedManyWithoutLecturer_id_relationInput;
    grading_assignments_grader_id_rel?: Prisma.GradingAssignmentsCreateNestedManyWithoutGrader_id_relationInput;
};
export type LecturersUncheckedCreateWithoutRoom_events_proctor_id_relInput = {
    id?: string;
    user_id: string;
    lecturer_code: string;
    faculty_id: string;
    lecturer_classes_lecturer_id_rel?: Prisma.LecturerClassesUncheckedCreateNestedManyWithoutLecturer_id_relationInput;
    room_proctors_lecturer_id_rel?: Prisma.RoomProctorsUncheckedCreateNestedManyWithoutLecturer_id_relationInput;
    grading_assignments_grader_id_rel?: Prisma.GradingAssignmentsUncheckedCreateNestedManyWithoutGrader_id_relationInput;
};
export type LecturersCreateOrConnectWithoutRoom_events_proctor_id_relInput = {
    where: Prisma.LecturersWhereUniqueInput;
    create: Prisma.XOR<Prisma.LecturersCreateWithoutRoom_events_proctor_id_relInput, Prisma.LecturersUncheckedCreateWithoutRoom_events_proctor_id_relInput>;
};
export type LecturersUpsertWithoutRoom_events_proctor_id_relInput = {
    update: Prisma.XOR<Prisma.LecturersUpdateWithoutRoom_events_proctor_id_relInput, Prisma.LecturersUncheckedUpdateWithoutRoom_events_proctor_id_relInput>;
    create: Prisma.XOR<Prisma.LecturersCreateWithoutRoom_events_proctor_id_relInput, Prisma.LecturersUncheckedCreateWithoutRoom_events_proctor_id_relInput>;
    where?: Prisma.LecturersWhereInput;
};
export type LecturersUpdateToOneWithWhereWithoutRoom_events_proctor_id_relInput = {
    where?: Prisma.LecturersWhereInput;
    data: Prisma.XOR<Prisma.LecturersUpdateWithoutRoom_events_proctor_id_relInput, Prisma.LecturersUncheckedUpdateWithoutRoom_events_proctor_id_relInput>;
};
export type LecturersUpdateWithoutRoom_events_proctor_id_relInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    lecturer_code?: Prisma.StringFieldUpdateOperationsInput | string;
    user_id_relation?: Prisma.UsersUpdateOneRequiredWithoutLecturers_user_id_relNestedInput;
    faculty_id_relation?: Prisma.FacultiesUpdateOneRequiredWithoutLecturers_faculty_id_relNestedInput;
    lecturer_classes_lecturer_id_rel?: Prisma.LecturerClassesUpdateManyWithoutLecturer_id_relationNestedInput;
    room_proctors_lecturer_id_rel?: Prisma.RoomProctorsUpdateManyWithoutLecturer_id_relationNestedInput;
    grading_assignments_grader_id_rel?: Prisma.GradingAssignmentsUpdateManyWithoutGrader_id_relationNestedInput;
};
export type LecturersUncheckedUpdateWithoutRoom_events_proctor_id_relInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    user_id?: Prisma.StringFieldUpdateOperationsInput | string;
    lecturer_code?: Prisma.StringFieldUpdateOperationsInput | string;
    faculty_id?: Prisma.StringFieldUpdateOperationsInput | string;
    lecturer_classes_lecturer_id_rel?: Prisma.LecturerClassesUncheckedUpdateManyWithoutLecturer_id_relationNestedInput;
    room_proctors_lecturer_id_rel?: Prisma.RoomProctorsUncheckedUpdateManyWithoutLecturer_id_relationNestedInput;
    grading_assignments_grader_id_rel?: Prisma.GradingAssignmentsUncheckedUpdateManyWithoutGrader_id_relationNestedInput;
};
export type LecturersCreateWithoutGrading_assignments_grader_id_relInput = {
    id?: string;
    lecturer_code: string;
    user_id_relation: Prisma.UsersCreateNestedOneWithoutLecturers_user_id_relInput;
    faculty_id_relation: Prisma.FacultiesCreateNestedOneWithoutLecturers_faculty_id_relInput;
    lecturer_classes_lecturer_id_rel?: Prisma.LecturerClassesCreateNestedManyWithoutLecturer_id_relationInput;
    room_proctors_lecturer_id_rel?: Prisma.RoomProctorsCreateNestedManyWithoutLecturer_id_relationInput;
    room_events_proctor_id_rel?: Prisma.RoomEventsCreateNestedManyWithoutProctor_id_relationInput;
};
export type LecturersUncheckedCreateWithoutGrading_assignments_grader_id_relInput = {
    id?: string;
    user_id: string;
    lecturer_code: string;
    faculty_id: string;
    lecturer_classes_lecturer_id_rel?: Prisma.LecturerClassesUncheckedCreateNestedManyWithoutLecturer_id_relationInput;
    room_proctors_lecturer_id_rel?: Prisma.RoomProctorsUncheckedCreateNestedManyWithoutLecturer_id_relationInput;
    room_events_proctor_id_rel?: Prisma.RoomEventsUncheckedCreateNestedManyWithoutProctor_id_relationInput;
};
export type LecturersCreateOrConnectWithoutGrading_assignments_grader_id_relInput = {
    where: Prisma.LecturersWhereUniqueInput;
    create: Prisma.XOR<Prisma.LecturersCreateWithoutGrading_assignments_grader_id_relInput, Prisma.LecturersUncheckedCreateWithoutGrading_assignments_grader_id_relInput>;
};
export type LecturersUpsertWithoutGrading_assignments_grader_id_relInput = {
    update: Prisma.XOR<Prisma.LecturersUpdateWithoutGrading_assignments_grader_id_relInput, Prisma.LecturersUncheckedUpdateWithoutGrading_assignments_grader_id_relInput>;
    create: Prisma.XOR<Prisma.LecturersCreateWithoutGrading_assignments_grader_id_relInput, Prisma.LecturersUncheckedCreateWithoutGrading_assignments_grader_id_relInput>;
    where?: Prisma.LecturersWhereInput;
};
export type LecturersUpdateToOneWithWhereWithoutGrading_assignments_grader_id_relInput = {
    where?: Prisma.LecturersWhereInput;
    data: Prisma.XOR<Prisma.LecturersUpdateWithoutGrading_assignments_grader_id_relInput, Prisma.LecturersUncheckedUpdateWithoutGrading_assignments_grader_id_relInput>;
};
export type LecturersUpdateWithoutGrading_assignments_grader_id_relInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    lecturer_code?: Prisma.StringFieldUpdateOperationsInput | string;
    user_id_relation?: Prisma.UsersUpdateOneRequiredWithoutLecturers_user_id_relNestedInput;
    faculty_id_relation?: Prisma.FacultiesUpdateOneRequiredWithoutLecturers_faculty_id_relNestedInput;
    lecturer_classes_lecturer_id_rel?: Prisma.LecturerClassesUpdateManyWithoutLecturer_id_relationNestedInput;
    room_proctors_lecturer_id_rel?: Prisma.RoomProctorsUpdateManyWithoutLecturer_id_relationNestedInput;
    room_events_proctor_id_rel?: Prisma.RoomEventsUpdateManyWithoutProctor_id_relationNestedInput;
};
export type LecturersUncheckedUpdateWithoutGrading_assignments_grader_id_relInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    user_id?: Prisma.StringFieldUpdateOperationsInput | string;
    lecturer_code?: Prisma.StringFieldUpdateOperationsInput | string;
    faculty_id?: Prisma.StringFieldUpdateOperationsInput | string;
    lecturer_classes_lecturer_id_rel?: Prisma.LecturerClassesUncheckedUpdateManyWithoutLecturer_id_relationNestedInput;
    room_proctors_lecturer_id_rel?: Prisma.RoomProctorsUncheckedUpdateManyWithoutLecturer_id_relationNestedInput;
    room_events_proctor_id_rel?: Prisma.RoomEventsUncheckedUpdateManyWithoutProctor_id_relationNestedInput;
};
export type LecturersCreateManyFaculty_id_relationInput = {
    id?: string;
    user_id: string;
    lecturer_code: string;
};
export type LecturersUpdateWithoutFaculty_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    lecturer_code?: Prisma.StringFieldUpdateOperationsInput | string;
    user_id_relation?: Prisma.UsersUpdateOneRequiredWithoutLecturers_user_id_relNestedInput;
    lecturer_classes_lecturer_id_rel?: Prisma.LecturerClassesUpdateManyWithoutLecturer_id_relationNestedInput;
    room_proctors_lecturer_id_rel?: Prisma.RoomProctorsUpdateManyWithoutLecturer_id_relationNestedInput;
    room_events_proctor_id_rel?: Prisma.RoomEventsUpdateManyWithoutProctor_id_relationNestedInput;
    grading_assignments_grader_id_rel?: Prisma.GradingAssignmentsUpdateManyWithoutGrader_id_relationNestedInput;
};
export type LecturersUncheckedUpdateWithoutFaculty_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    user_id?: Prisma.StringFieldUpdateOperationsInput | string;
    lecturer_code?: Prisma.StringFieldUpdateOperationsInput | string;
    lecturer_classes_lecturer_id_rel?: Prisma.LecturerClassesUncheckedUpdateManyWithoutLecturer_id_relationNestedInput;
    room_proctors_lecturer_id_rel?: Prisma.RoomProctorsUncheckedUpdateManyWithoutLecturer_id_relationNestedInput;
    room_events_proctor_id_rel?: Prisma.RoomEventsUncheckedUpdateManyWithoutProctor_id_relationNestedInput;
    grading_assignments_grader_id_rel?: Prisma.GradingAssignmentsUncheckedUpdateManyWithoutGrader_id_relationNestedInput;
};
export type LecturersUncheckedUpdateManyWithoutFaculty_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    user_id?: Prisma.StringFieldUpdateOperationsInput | string;
    lecturer_code?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type LecturersCountOutputType = {
    lecturer_classes_lecturer_id_rel: number;
    room_proctors_lecturer_id_rel: number;
    room_events_proctor_id_rel: number;
    grading_assignments_grader_id_rel: number;
};
export type LecturersCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    lecturer_classes_lecturer_id_rel?: boolean | LecturersCountOutputTypeCountLecturer_classes_lecturer_id_relArgs;
    room_proctors_lecturer_id_rel?: boolean | LecturersCountOutputTypeCountRoom_proctors_lecturer_id_relArgs;
    room_events_proctor_id_rel?: boolean | LecturersCountOutputTypeCountRoom_events_proctor_id_relArgs;
    grading_assignments_grader_id_rel?: boolean | LecturersCountOutputTypeCountGrading_assignments_grader_id_relArgs;
};
export type LecturersCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LecturersCountOutputTypeSelect<ExtArgs> | null;
};
export type LecturersCountOutputTypeCountLecturer_classes_lecturer_id_relArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.LecturerClassesWhereInput;
};
export type LecturersCountOutputTypeCountRoom_proctors_lecturer_id_relArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.RoomProctorsWhereInput;
};
export type LecturersCountOutputTypeCountRoom_events_proctor_id_relArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.RoomEventsWhereInput;
};
export type LecturersCountOutputTypeCountGrading_assignments_grader_id_relArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.GradingAssignmentsWhereInput;
};
export type LecturersSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    user_id?: boolean;
    lecturer_code?: boolean;
    faculty_id?: boolean;
    user_id_relation?: boolean | Prisma.UsersDefaultArgs<ExtArgs>;
    faculty_id_relation?: boolean | Prisma.FacultiesDefaultArgs<ExtArgs>;
    lecturer_classes_lecturer_id_rel?: boolean | Prisma.Lecturers$lecturer_classes_lecturer_id_relArgs<ExtArgs>;
    room_proctors_lecturer_id_rel?: boolean | Prisma.Lecturers$room_proctors_lecturer_id_relArgs<ExtArgs>;
    room_events_proctor_id_rel?: boolean | Prisma.Lecturers$room_events_proctor_id_relArgs<ExtArgs>;
    grading_assignments_grader_id_rel?: boolean | Prisma.Lecturers$grading_assignments_grader_id_relArgs<ExtArgs>;
    _count?: boolean | Prisma.LecturersCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["lecturers"]>;
export type LecturersSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    user_id?: boolean;
    lecturer_code?: boolean;
    faculty_id?: boolean;
    user_id_relation?: boolean | Prisma.UsersDefaultArgs<ExtArgs>;
    faculty_id_relation?: boolean | Prisma.FacultiesDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["lecturers"]>;
export type LecturersSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    user_id?: boolean;
    lecturer_code?: boolean;
    faculty_id?: boolean;
    user_id_relation?: boolean | Prisma.UsersDefaultArgs<ExtArgs>;
    faculty_id_relation?: boolean | Prisma.FacultiesDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["lecturers"]>;
export type LecturersSelectScalar = {
    id?: boolean;
    user_id?: boolean;
    lecturer_code?: boolean;
    faculty_id?: boolean;
};
export type LecturersOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "user_id" | "lecturer_code" | "faculty_id", ExtArgs["result"]["lecturers"]>;
export type LecturersInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    user_id_relation?: boolean | Prisma.UsersDefaultArgs<ExtArgs>;
    faculty_id_relation?: boolean | Prisma.FacultiesDefaultArgs<ExtArgs>;
    lecturer_classes_lecturer_id_rel?: boolean | Prisma.Lecturers$lecturer_classes_lecturer_id_relArgs<ExtArgs>;
    room_proctors_lecturer_id_rel?: boolean | Prisma.Lecturers$room_proctors_lecturer_id_relArgs<ExtArgs>;
    room_events_proctor_id_rel?: boolean | Prisma.Lecturers$room_events_proctor_id_relArgs<ExtArgs>;
    grading_assignments_grader_id_rel?: boolean | Prisma.Lecturers$grading_assignments_grader_id_relArgs<ExtArgs>;
    _count?: boolean | Prisma.LecturersCountOutputTypeDefaultArgs<ExtArgs>;
};
export type LecturersIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    user_id_relation?: boolean | Prisma.UsersDefaultArgs<ExtArgs>;
    faculty_id_relation?: boolean | Prisma.FacultiesDefaultArgs<ExtArgs>;
};
export type LecturersIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    user_id_relation?: boolean | Prisma.UsersDefaultArgs<ExtArgs>;
    faculty_id_relation?: boolean | Prisma.FacultiesDefaultArgs<ExtArgs>;
};
export type $LecturersPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Lecturers";
    objects: {
        user_id_relation: Prisma.$UsersPayload<ExtArgs>;
        faculty_id_relation: Prisma.$FacultiesPayload<ExtArgs>;
        lecturer_classes_lecturer_id_rel: Prisma.$LecturerClassesPayload<ExtArgs>[];
        room_proctors_lecturer_id_rel: Prisma.$RoomProctorsPayload<ExtArgs>[];
        room_events_proctor_id_rel: Prisma.$RoomEventsPayload<ExtArgs>[];
        grading_assignments_grader_id_rel: Prisma.$GradingAssignmentsPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        user_id: string;
        lecturer_code: string;
        faculty_id: string;
    }, ExtArgs["result"]["lecturers"]>;
    composites: {};
};
export type LecturersGetPayload<S extends boolean | null | undefined | LecturersDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$LecturersPayload, S>;
export type LecturersCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<LecturersFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: LecturersCountAggregateInputType | true;
};
export interface LecturersDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Lecturers'];
        meta: {
            name: 'Lecturers';
        };
    };
    findUnique<T extends LecturersFindUniqueArgs>(args: Prisma.SelectSubset<T, LecturersFindUniqueArgs<ExtArgs>>): Prisma.Prisma__LecturersClient<runtime.Types.Result.GetResult<Prisma.$LecturersPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends LecturersFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, LecturersFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__LecturersClient<runtime.Types.Result.GetResult<Prisma.$LecturersPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends LecturersFindFirstArgs>(args?: Prisma.SelectSubset<T, LecturersFindFirstArgs<ExtArgs>>): Prisma.Prisma__LecturersClient<runtime.Types.Result.GetResult<Prisma.$LecturersPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends LecturersFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, LecturersFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__LecturersClient<runtime.Types.Result.GetResult<Prisma.$LecturersPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends LecturersFindManyArgs>(args?: Prisma.SelectSubset<T, LecturersFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$LecturersPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends LecturersCreateArgs>(args: Prisma.SelectSubset<T, LecturersCreateArgs<ExtArgs>>): Prisma.Prisma__LecturersClient<runtime.Types.Result.GetResult<Prisma.$LecturersPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends LecturersCreateManyArgs>(args?: Prisma.SelectSubset<T, LecturersCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends LecturersCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, LecturersCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$LecturersPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends LecturersDeleteArgs>(args: Prisma.SelectSubset<T, LecturersDeleteArgs<ExtArgs>>): Prisma.Prisma__LecturersClient<runtime.Types.Result.GetResult<Prisma.$LecturersPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends LecturersUpdateArgs>(args: Prisma.SelectSubset<T, LecturersUpdateArgs<ExtArgs>>): Prisma.Prisma__LecturersClient<runtime.Types.Result.GetResult<Prisma.$LecturersPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends LecturersDeleteManyArgs>(args?: Prisma.SelectSubset<T, LecturersDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends LecturersUpdateManyArgs>(args: Prisma.SelectSubset<T, LecturersUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends LecturersUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, LecturersUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$LecturersPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends LecturersUpsertArgs>(args: Prisma.SelectSubset<T, LecturersUpsertArgs<ExtArgs>>): Prisma.Prisma__LecturersClient<runtime.Types.Result.GetResult<Prisma.$LecturersPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends LecturersCountArgs>(args?: Prisma.Subset<T, LecturersCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], LecturersCountAggregateOutputType> : number>;
    aggregate<T extends LecturersAggregateArgs>(args: Prisma.Subset<T, LecturersAggregateArgs>): Prisma.PrismaPromise<GetLecturersAggregateType<T>>;
    groupBy<T extends LecturersGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: LecturersGroupByArgs['orderBy'];
    } : {
        orderBy?: LecturersGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, LecturersGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetLecturersGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: LecturersFieldRefs;
}
export interface Prisma__LecturersClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    user_id_relation<T extends Prisma.UsersDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.UsersDefaultArgs<ExtArgs>>): Prisma.Prisma__UsersClient<runtime.Types.Result.GetResult<Prisma.$UsersPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    faculty_id_relation<T extends Prisma.FacultiesDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.FacultiesDefaultArgs<ExtArgs>>): Prisma.Prisma__FacultiesClient<runtime.Types.Result.GetResult<Prisma.$FacultiesPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    lecturer_classes_lecturer_id_rel<T extends Prisma.Lecturers$lecturer_classes_lecturer_id_relArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Lecturers$lecturer_classes_lecturer_id_relArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$LecturerClassesPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    room_proctors_lecturer_id_rel<T extends Prisma.Lecturers$room_proctors_lecturer_id_relArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Lecturers$room_proctors_lecturer_id_relArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$RoomProctorsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    room_events_proctor_id_rel<T extends Prisma.Lecturers$room_events_proctor_id_relArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Lecturers$room_events_proctor_id_relArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$RoomEventsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    grading_assignments_grader_id_rel<T extends Prisma.Lecturers$grading_assignments_grader_id_relArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Lecturers$grading_assignments_grader_id_relArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$GradingAssignmentsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface LecturersFieldRefs {
    readonly id: Prisma.FieldRef<"Lecturers", 'String'>;
    readonly user_id: Prisma.FieldRef<"Lecturers", 'String'>;
    readonly lecturer_code: Prisma.FieldRef<"Lecturers", 'String'>;
    readonly faculty_id: Prisma.FieldRef<"Lecturers", 'String'>;
}
export type LecturersFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LecturersSelect<ExtArgs> | null;
    omit?: Prisma.LecturersOmit<ExtArgs> | null;
    include?: Prisma.LecturersInclude<ExtArgs> | null;
    where: Prisma.LecturersWhereUniqueInput;
};
export type LecturersFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LecturersSelect<ExtArgs> | null;
    omit?: Prisma.LecturersOmit<ExtArgs> | null;
    include?: Prisma.LecturersInclude<ExtArgs> | null;
    where: Prisma.LecturersWhereUniqueInput;
};
export type LecturersFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type LecturersFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type LecturersFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type LecturersCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LecturersSelect<ExtArgs> | null;
    omit?: Prisma.LecturersOmit<ExtArgs> | null;
    include?: Prisma.LecturersInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.LecturersCreateInput, Prisma.LecturersUncheckedCreateInput>;
};
export type LecturersCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.LecturersCreateManyInput | Prisma.LecturersCreateManyInput[];
    skipDuplicates?: boolean;
};
export type LecturersCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LecturersSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.LecturersOmit<ExtArgs> | null;
    data: Prisma.LecturersCreateManyInput | Prisma.LecturersCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.LecturersIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type LecturersUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LecturersSelect<ExtArgs> | null;
    omit?: Prisma.LecturersOmit<ExtArgs> | null;
    include?: Prisma.LecturersInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.LecturersUpdateInput, Prisma.LecturersUncheckedUpdateInput>;
    where: Prisma.LecturersWhereUniqueInput;
};
export type LecturersUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.LecturersUpdateManyMutationInput, Prisma.LecturersUncheckedUpdateManyInput>;
    where?: Prisma.LecturersWhereInput;
    limit?: number;
};
export type LecturersUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LecturersSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.LecturersOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.LecturersUpdateManyMutationInput, Prisma.LecturersUncheckedUpdateManyInput>;
    where?: Prisma.LecturersWhereInput;
    limit?: number;
    include?: Prisma.LecturersIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type LecturersUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LecturersSelect<ExtArgs> | null;
    omit?: Prisma.LecturersOmit<ExtArgs> | null;
    include?: Prisma.LecturersInclude<ExtArgs> | null;
    where: Prisma.LecturersWhereUniqueInput;
    create: Prisma.XOR<Prisma.LecturersCreateInput, Prisma.LecturersUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.LecturersUpdateInput, Prisma.LecturersUncheckedUpdateInput>;
};
export type LecturersDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LecturersSelect<ExtArgs> | null;
    omit?: Prisma.LecturersOmit<ExtArgs> | null;
    include?: Prisma.LecturersInclude<ExtArgs> | null;
    where: Prisma.LecturersWhereUniqueInput;
};
export type LecturersDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.LecturersWhereInput;
    limit?: number;
};
export type Lecturers$lecturer_classes_lecturer_id_relArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type Lecturers$room_proctors_lecturer_id_relArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.RoomProctorsSelect<ExtArgs> | null;
    omit?: Prisma.RoomProctorsOmit<ExtArgs> | null;
    include?: Prisma.RoomProctorsInclude<ExtArgs> | null;
    where?: Prisma.RoomProctorsWhereInput;
    orderBy?: Prisma.RoomProctorsOrderByWithRelationInput | Prisma.RoomProctorsOrderByWithRelationInput[];
    cursor?: Prisma.RoomProctorsWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.RoomProctorsScalarFieldEnum | Prisma.RoomProctorsScalarFieldEnum[];
};
export type Lecturers$room_events_proctor_id_relArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.RoomEventsSelect<ExtArgs> | null;
    omit?: Prisma.RoomEventsOmit<ExtArgs> | null;
    include?: Prisma.RoomEventsInclude<ExtArgs> | null;
    where?: Prisma.RoomEventsWhereInput;
    orderBy?: Prisma.RoomEventsOrderByWithRelationInput | Prisma.RoomEventsOrderByWithRelationInput[];
    cursor?: Prisma.RoomEventsWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.RoomEventsScalarFieldEnum | Prisma.RoomEventsScalarFieldEnum[];
};
export type Lecturers$grading_assignments_grader_id_relArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GradingAssignmentsSelect<ExtArgs> | null;
    omit?: Prisma.GradingAssignmentsOmit<ExtArgs> | null;
    include?: Prisma.GradingAssignmentsInclude<ExtArgs> | null;
    where?: Prisma.GradingAssignmentsWhereInput;
    orderBy?: Prisma.GradingAssignmentsOrderByWithRelationInput | Prisma.GradingAssignmentsOrderByWithRelationInput[];
    cursor?: Prisma.GradingAssignmentsWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.GradingAssignmentsScalarFieldEnum | Prisma.GradingAssignmentsScalarFieldEnum[];
};
export type LecturersDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LecturersSelect<ExtArgs> | null;
    omit?: Prisma.LecturersOmit<ExtArgs> | null;
    include?: Prisma.LecturersInclude<ExtArgs> | null;
};
