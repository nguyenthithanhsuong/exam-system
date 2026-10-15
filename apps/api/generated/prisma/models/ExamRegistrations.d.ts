import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type ExamRegistrationsModel = runtime.Types.Result.DefaultSelection<Prisma.$ExamRegistrationsPayload>;
export type AggregateExamRegistrations = {
    _count: ExamRegistrationsCountAggregateOutputType | null;
    _min: ExamRegistrationsMinAggregateOutputType | null;
    _max: ExamRegistrationsMaxAggregateOutputType | null;
};
export type ExamRegistrationsMinAggregateOutputType = {
    id: string | null;
    session_room_id: string | null;
    student_id: string | null;
    attendance: string | null;
    status: string | null;
    import_job_id: string | null;
};
export type ExamRegistrationsMaxAggregateOutputType = {
    id: string | null;
    session_room_id: string | null;
    student_id: string | null;
    attendance: string | null;
    status: string | null;
    import_job_id: string | null;
};
export type ExamRegistrationsCountAggregateOutputType = {
    id: number;
    session_room_id: number;
    student_id: number;
    attendance: number;
    status: number;
    import_job_id: number;
    _all: number;
};
export type ExamRegistrationsMinAggregateInputType = {
    id?: true;
    session_room_id?: true;
    student_id?: true;
    attendance?: true;
    status?: true;
    import_job_id?: true;
};
export type ExamRegistrationsMaxAggregateInputType = {
    id?: true;
    session_room_id?: true;
    student_id?: true;
    attendance?: true;
    status?: true;
    import_job_id?: true;
};
export type ExamRegistrationsCountAggregateInputType = {
    id?: true;
    session_room_id?: true;
    student_id?: true;
    attendance?: true;
    status?: true;
    import_job_id?: true;
    _all?: true;
};
export type ExamRegistrationsAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ExamRegistrationsWhereInput;
    orderBy?: Prisma.ExamRegistrationsOrderByWithRelationInput | Prisma.ExamRegistrationsOrderByWithRelationInput[];
    cursor?: Prisma.ExamRegistrationsWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | ExamRegistrationsCountAggregateInputType;
    _min?: ExamRegistrationsMinAggregateInputType;
    _max?: ExamRegistrationsMaxAggregateInputType;
};
export type GetExamRegistrationsAggregateType<T extends ExamRegistrationsAggregateArgs> = {
    [P in keyof T & keyof AggregateExamRegistrations]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateExamRegistrations[P]> : Prisma.GetScalarType<T[P], AggregateExamRegistrations[P]>;
};
export type ExamRegistrationsGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ExamRegistrationsWhereInput;
    orderBy?: Prisma.ExamRegistrationsOrderByWithAggregationInput | Prisma.ExamRegistrationsOrderByWithAggregationInput[];
    by: Prisma.ExamRegistrationsScalarFieldEnum[] | Prisma.ExamRegistrationsScalarFieldEnum;
    having?: Prisma.ExamRegistrationsScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: ExamRegistrationsCountAggregateInputType | true;
    _min?: ExamRegistrationsMinAggregateInputType;
    _max?: ExamRegistrationsMaxAggregateInputType;
};
export type ExamRegistrationsGroupByOutputType = {
    id: string;
    session_room_id: string;
    student_id: string;
    attendance: string;
    status: string;
    import_job_id: string | null;
    _count: ExamRegistrationsCountAggregateOutputType | null;
    _min: ExamRegistrationsMinAggregateOutputType | null;
    _max: ExamRegistrationsMaxAggregateOutputType | null;
};
export type GetExamRegistrationsGroupByPayload<T extends ExamRegistrationsGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<ExamRegistrationsGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof ExamRegistrationsGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], ExamRegistrationsGroupByOutputType[P]> : Prisma.GetScalarType<T[P], ExamRegistrationsGroupByOutputType[P]>;
}>>;
export type ExamRegistrationsWhereInput = {
    AND?: Prisma.ExamRegistrationsWhereInput | Prisma.ExamRegistrationsWhereInput[];
    OR?: Prisma.ExamRegistrationsWhereInput[];
    NOT?: Prisma.ExamRegistrationsWhereInput | Prisma.ExamRegistrationsWhereInput[];
    id?: Prisma.UuidFilter<"ExamRegistrations"> | string;
    session_room_id?: Prisma.UuidFilter<"ExamRegistrations"> | string;
    student_id?: Prisma.UuidFilter<"ExamRegistrations"> | string;
    attendance?: Prisma.StringFilter<"ExamRegistrations"> | string;
    status?: Prisma.StringFilter<"ExamRegistrations"> | string;
    import_job_id?: Prisma.UuidNullableFilter<"ExamRegistrations"> | string | null;
    session_room_id_relation?: Prisma.XOR<Prisma.SessionRoomsScalarRelationFilter, Prisma.SessionRoomsWhereInput>;
    student_id_relation?: Prisma.XOR<Prisma.StudentsScalarRelationFilter, Prisma.StudentsWhereInput>;
    import_job_id_relation?: Prisma.XOR<Prisma.ImportJobsNullableScalarRelationFilter, Prisma.ImportJobsWhereInput> | null;
    exam_attempts_registration_id_rel?: Prisma.XOR<Prisma.ExamAttemptsNullableScalarRelationFilter, Prisma.ExamAttemptsWhereInput> | null;
    room_events_registration_id_rel?: Prisma.RoomEventsListRelationFilter;
};
export type ExamRegistrationsOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    session_room_id?: Prisma.SortOrder;
    student_id?: Prisma.SortOrder;
    attendance?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    import_job_id?: Prisma.SortOrderInput | Prisma.SortOrder;
    session_room_id_relation?: Prisma.SessionRoomsOrderByWithRelationInput;
    student_id_relation?: Prisma.StudentsOrderByWithRelationInput;
    import_job_id_relation?: Prisma.ImportJobsOrderByWithRelationInput;
    exam_attempts_registration_id_rel?: Prisma.ExamAttemptsOrderByWithRelationInput;
    room_events_registration_id_rel?: Prisma.RoomEventsOrderByRelationAggregateInput;
};
export type ExamRegistrationsWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    session_room_id_student_id?: Prisma.ExamRegistrationsSession_room_idStudent_idCompoundUniqueInput;
    AND?: Prisma.ExamRegistrationsWhereInput | Prisma.ExamRegistrationsWhereInput[];
    OR?: Prisma.ExamRegistrationsWhereInput[];
    NOT?: Prisma.ExamRegistrationsWhereInput | Prisma.ExamRegistrationsWhereInput[];
    session_room_id?: Prisma.UuidFilter<"ExamRegistrations"> | string;
    student_id?: Prisma.UuidFilter<"ExamRegistrations"> | string;
    attendance?: Prisma.StringFilter<"ExamRegistrations"> | string;
    status?: Prisma.StringFilter<"ExamRegistrations"> | string;
    import_job_id?: Prisma.UuidNullableFilter<"ExamRegistrations"> | string | null;
    session_room_id_relation?: Prisma.XOR<Prisma.SessionRoomsScalarRelationFilter, Prisma.SessionRoomsWhereInput>;
    student_id_relation?: Prisma.XOR<Prisma.StudentsScalarRelationFilter, Prisma.StudentsWhereInput>;
    import_job_id_relation?: Prisma.XOR<Prisma.ImportJobsNullableScalarRelationFilter, Prisma.ImportJobsWhereInput> | null;
    exam_attempts_registration_id_rel?: Prisma.XOR<Prisma.ExamAttemptsNullableScalarRelationFilter, Prisma.ExamAttemptsWhereInput> | null;
    room_events_registration_id_rel?: Prisma.RoomEventsListRelationFilter;
}, "id" | "session_room_id_student_id">;
export type ExamRegistrationsOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    session_room_id?: Prisma.SortOrder;
    student_id?: Prisma.SortOrder;
    attendance?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    import_job_id?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.ExamRegistrationsCountOrderByAggregateInput;
    _max?: Prisma.ExamRegistrationsMaxOrderByAggregateInput;
    _min?: Prisma.ExamRegistrationsMinOrderByAggregateInput;
};
export type ExamRegistrationsScalarWhereWithAggregatesInput = {
    AND?: Prisma.ExamRegistrationsScalarWhereWithAggregatesInput | Prisma.ExamRegistrationsScalarWhereWithAggregatesInput[];
    OR?: Prisma.ExamRegistrationsScalarWhereWithAggregatesInput[];
    NOT?: Prisma.ExamRegistrationsScalarWhereWithAggregatesInput | Prisma.ExamRegistrationsScalarWhereWithAggregatesInput[];
    id?: Prisma.UuidWithAggregatesFilter<"ExamRegistrations"> | string;
    session_room_id?: Prisma.UuidWithAggregatesFilter<"ExamRegistrations"> | string;
    student_id?: Prisma.UuidWithAggregatesFilter<"ExamRegistrations"> | string;
    attendance?: Prisma.StringWithAggregatesFilter<"ExamRegistrations"> | string;
    status?: Prisma.StringWithAggregatesFilter<"ExamRegistrations"> | string;
    import_job_id?: Prisma.UuidNullableWithAggregatesFilter<"ExamRegistrations"> | string | null;
};
export type ExamRegistrationsCreateInput = {
    id?: string;
    attendance: string;
    status: string;
    session_room_id_relation: Prisma.SessionRoomsCreateNestedOneWithoutExam_registrations_session_room_id_relInput;
    student_id_relation: Prisma.StudentsCreateNestedOneWithoutExam_registrations_student_id_relInput;
    import_job_id_relation?: Prisma.ImportJobsCreateNestedOneWithoutExam_registrations_import_job_id_relInput;
    exam_attempts_registration_id_rel?: Prisma.ExamAttemptsCreateNestedOneWithoutRegistration_id_relationInput;
    room_events_registration_id_rel?: Prisma.RoomEventsCreateNestedManyWithoutRegistration_id_relationInput;
};
export type ExamRegistrationsUncheckedCreateInput = {
    id?: string;
    session_room_id: string;
    student_id: string;
    attendance: string;
    status: string;
    import_job_id?: string | null;
    exam_attempts_registration_id_rel?: Prisma.ExamAttemptsUncheckedCreateNestedOneWithoutRegistration_id_relationInput;
    room_events_registration_id_rel?: Prisma.RoomEventsUncheckedCreateNestedManyWithoutRegistration_id_relationInput;
};
export type ExamRegistrationsUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    attendance?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    session_room_id_relation?: Prisma.SessionRoomsUpdateOneRequiredWithoutExam_registrations_session_room_id_relNestedInput;
    student_id_relation?: Prisma.StudentsUpdateOneRequiredWithoutExam_registrations_student_id_relNestedInput;
    import_job_id_relation?: Prisma.ImportJobsUpdateOneWithoutExam_registrations_import_job_id_relNestedInput;
    exam_attempts_registration_id_rel?: Prisma.ExamAttemptsUpdateOneWithoutRegistration_id_relationNestedInput;
    room_events_registration_id_rel?: Prisma.RoomEventsUpdateManyWithoutRegistration_id_relationNestedInput;
};
export type ExamRegistrationsUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    session_room_id?: Prisma.StringFieldUpdateOperationsInput | string;
    student_id?: Prisma.StringFieldUpdateOperationsInput | string;
    attendance?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    import_job_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    exam_attempts_registration_id_rel?: Prisma.ExamAttemptsUncheckedUpdateOneWithoutRegistration_id_relationNestedInput;
    room_events_registration_id_rel?: Prisma.RoomEventsUncheckedUpdateManyWithoutRegistration_id_relationNestedInput;
};
export type ExamRegistrationsCreateManyInput = {
    id?: string;
    session_room_id: string;
    student_id: string;
    attendance: string;
    status: string;
    import_job_id?: string | null;
};
export type ExamRegistrationsUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    attendance?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type ExamRegistrationsUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    session_room_id?: Prisma.StringFieldUpdateOperationsInput | string;
    student_id?: Prisma.StringFieldUpdateOperationsInput | string;
    attendance?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    import_job_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type ExamRegistrationsListRelationFilter = {
    every?: Prisma.ExamRegistrationsWhereInput;
    some?: Prisma.ExamRegistrationsWhereInput;
    none?: Prisma.ExamRegistrationsWhereInput;
};
export type ExamRegistrationsOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type ExamRegistrationsSession_room_idStudent_idCompoundUniqueInput = {
    session_room_id: string;
    student_id: string;
};
export type ExamRegistrationsCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    session_room_id?: Prisma.SortOrder;
    student_id?: Prisma.SortOrder;
    attendance?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    import_job_id?: Prisma.SortOrder;
};
export type ExamRegistrationsMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    session_room_id?: Prisma.SortOrder;
    student_id?: Prisma.SortOrder;
    attendance?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    import_job_id?: Prisma.SortOrder;
};
export type ExamRegistrationsMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    session_room_id?: Prisma.SortOrder;
    student_id?: Prisma.SortOrder;
    attendance?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    import_job_id?: Prisma.SortOrder;
};
export type ExamRegistrationsScalarRelationFilter = {
    is?: Prisma.ExamRegistrationsWhereInput;
    isNot?: Prisma.ExamRegistrationsWhereInput;
};
export type ExamRegistrationsNullableScalarRelationFilter = {
    is?: Prisma.ExamRegistrationsWhereInput | null;
    isNot?: Prisma.ExamRegistrationsWhereInput | null;
};
export type ExamRegistrationsCreateNestedManyWithoutImport_job_id_relationInput = {
    create?: Prisma.XOR<Prisma.ExamRegistrationsCreateWithoutImport_job_id_relationInput, Prisma.ExamRegistrationsUncheckedCreateWithoutImport_job_id_relationInput> | Prisma.ExamRegistrationsCreateWithoutImport_job_id_relationInput[] | Prisma.ExamRegistrationsUncheckedCreateWithoutImport_job_id_relationInput[];
    connectOrCreate?: Prisma.ExamRegistrationsCreateOrConnectWithoutImport_job_id_relationInput | Prisma.ExamRegistrationsCreateOrConnectWithoutImport_job_id_relationInput[];
    createMany?: Prisma.ExamRegistrationsCreateManyImport_job_id_relationInputEnvelope;
    connect?: Prisma.ExamRegistrationsWhereUniqueInput | Prisma.ExamRegistrationsWhereUniqueInput[];
};
export type ExamRegistrationsUncheckedCreateNestedManyWithoutImport_job_id_relationInput = {
    create?: Prisma.XOR<Prisma.ExamRegistrationsCreateWithoutImport_job_id_relationInput, Prisma.ExamRegistrationsUncheckedCreateWithoutImport_job_id_relationInput> | Prisma.ExamRegistrationsCreateWithoutImport_job_id_relationInput[] | Prisma.ExamRegistrationsUncheckedCreateWithoutImport_job_id_relationInput[];
    connectOrCreate?: Prisma.ExamRegistrationsCreateOrConnectWithoutImport_job_id_relationInput | Prisma.ExamRegistrationsCreateOrConnectWithoutImport_job_id_relationInput[];
    createMany?: Prisma.ExamRegistrationsCreateManyImport_job_id_relationInputEnvelope;
    connect?: Prisma.ExamRegistrationsWhereUniqueInput | Prisma.ExamRegistrationsWhereUniqueInput[];
};
export type ExamRegistrationsUpdateManyWithoutImport_job_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.ExamRegistrationsCreateWithoutImport_job_id_relationInput, Prisma.ExamRegistrationsUncheckedCreateWithoutImport_job_id_relationInput> | Prisma.ExamRegistrationsCreateWithoutImport_job_id_relationInput[] | Prisma.ExamRegistrationsUncheckedCreateWithoutImport_job_id_relationInput[];
    connectOrCreate?: Prisma.ExamRegistrationsCreateOrConnectWithoutImport_job_id_relationInput | Prisma.ExamRegistrationsCreateOrConnectWithoutImport_job_id_relationInput[];
    upsert?: Prisma.ExamRegistrationsUpsertWithWhereUniqueWithoutImport_job_id_relationInput | Prisma.ExamRegistrationsUpsertWithWhereUniqueWithoutImport_job_id_relationInput[];
    createMany?: Prisma.ExamRegistrationsCreateManyImport_job_id_relationInputEnvelope;
    set?: Prisma.ExamRegistrationsWhereUniqueInput | Prisma.ExamRegistrationsWhereUniqueInput[];
    disconnect?: Prisma.ExamRegistrationsWhereUniqueInput | Prisma.ExamRegistrationsWhereUniqueInput[];
    delete?: Prisma.ExamRegistrationsWhereUniqueInput | Prisma.ExamRegistrationsWhereUniqueInput[];
    connect?: Prisma.ExamRegistrationsWhereUniqueInput | Prisma.ExamRegistrationsWhereUniqueInput[];
    update?: Prisma.ExamRegistrationsUpdateWithWhereUniqueWithoutImport_job_id_relationInput | Prisma.ExamRegistrationsUpdateWithWhereUniqueWithoutImport_job_id_relationInput[];
    updateMany?: Prisma.ExamRegistrationsUpdateManyWithWhereWithoutImport_job_id_relationInput | Prisma.ExamRegistrationsUpdateManyWithWhereWithoutImport_job_id_relationInput[];
    deleteMany?: Prisma.ExamRegistrationsScalarWhereInput | Prisma.ExamRegistrationsScalarWhereInput[];
};
export type ExamRegistrationsUncheckedUpdateManyWithoutImport_job_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.ExamRegistrationsCreateWithoutImport_job_id_relationInput, Prisma.ExamRegistrationsUncheckedCreateWithoutImport_job_id_relationInput> | Prisma.ExamRegistrationsCreateWithoutImport_job_id_relationInput[] | Prisma.ExamRegistrationsUncheckedCreateWithoutImport_job_id_relationInput[];
    connectOrCreate?: Prisma.ExamRegistrationsCreateOrConnectWithoutImport_job_id_relationInput | Prisma.ExamRegistrationsCreateOrConnectWithoutImport_job_id_relationInput[];
    upsert?: Prisma.ExamRegistrationsUpsertWithWhereUniqueWithoutImport_job_id_relationInput | Prisma.ExamRegistrationsUpsertWithWhereUniqueWithoutImport_job_id_relationInput[];
    createMany?: Prisma.ExamRegistrationsCreateManyImport_job_id_relationInputEnvelope;
    set?: Prisma.ExamRegistrationsWhereUniqueInput | Prisma.ExamRegistrationsWhereUniqueInput[];
    disconnect?: Prisma.ExamRegistrationsWhereUniqueInput | Prisma.ExamRegistrationsWhereUniqueInput[];
    delete?: Prisma.ExamRegistrationsWhereUniqueInput | Prisma.ExamRegistrationsWhereUniqueInput[];
    connect?: Prisma.ExamRegistrationsWhereUniqueInput | Prisma.ExamRegistrationsWhereUniqueInput[];
    update?: Prisma.ExamRegistrationsUpdateWithWhereUniqueWithoutImport_job_id_relationInput | Prisma.ExamRegistrationsUpdateWithWhereUniqueWithoutImport_job_id_relationInput[];
    updateMany?: Prisma.ExamRegistrationsUpdateManyWithWhereWithoutImport_job_id_relationInput | Prisma.ExamRegistrationsUpdateManyWithWhereWithoutImport_job_id_relationInput[];
    deleteMany?: Prisma.ExamRegistrationsScalarWhereInput | Prisma.ExamRegistrationsScalarWhereInput[];
};
export type ExamRegistrationsCreateNestedManyWithoutStudent_id_relationInput = {
    create?: Prisma.XOR<Prisma.ExamRegistrationsCreateWithoutStudent_id_relationInput, Prisma.ExamRegistrationsUncheckedCreateWithoutStudent_id_relationInput> | Prisma.ExamRegistrationsCreateWithoutStudent_id_relationInput[] | Prisma.ExamRegistrationsUncheckedCreateWithoutStudent_id_relationInput[];
    connectOrCreate?: Prisma.ExamRegistrationsCreateOrConnectWithoutStudent_id_relationInput | Prisma.ExamRegistrationsCreateOrConnectWithoutStudent_id_relationInput[];
    createMany?: Prisma.ExamRegistrationsCreateManyStudent_id_relationInputEnvelope;
    connect?: Prisma.ExamRegistrationsWhereUniqueInput | Prisma.ExamRegistrationsWhereUniqueInput[];
};
export type ExamRegistrationsUncheckedCreateNestedManyWithoutStudent_id_relationInput = {
    create?: Prisma.XOR<Prisma.ExamRegistrationsCreateWithoutStudent_id_relationInput, Prisma.ExamRegistrationsUncheckedCreateWithoutStudent_id_relationInput> | Prisma.ExamRegistrationsCreateWithoutStudent_id_relationInput[] | Prisma.ExamRegistrationsUncheckedCreateWithoutStudent_id_relationInput[];
    connectOrCreate?: Prisma.ExamRegistrationsCreateOrConnectWithoutStudent_id_relationInput | Prisma.ExamRegistrationsCreateOrConnectWithoutStudent_id_relationInput[];
    createMany?: Prisma.ExamRegistrationsCreateManyStudent_id_relationInputEnvelope;
    connect?: Prisma.ExamRegistrationsWhereUniqueInput | Prisma.ExamRegistrationsWhereUniqueInput[];
};
export type ExamRegistrationsUpdateManyWithoutStudent_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.ExamRegistrationsCreateWithoutStudent_id_relationInput, Prisma.ExamRegistrationsUncheckedCreateWithoutStudent_id_relationInput> | Prisma.ExamRegistrationsCreateWithoutStudent_id_relationInput[] | Prisma.ExamRegistrationsUncheckedCreateWithoutStudent_id_relationInput[];
    connectOrCreate?: Prisma.ExamRegistrationsCreateOrConnectWithoutStudent_id_relationInput | Prisma.ExamRegistrationsCreateOrConnectWithoutStudent_id_relationInput[];
    upsert?: Prisma.ExamRegistrationsUpsertWithWhereUniqueWithoutStudent_id_relationInput | Prisma.ExamRegistrationsUpsertWithWhereUniqueWithoutStudent_id_relationInput[];
    createMany?: Prisma.ExamRegistrationsCreateManyStudent_id_relationInputEnvelope;
    set?: Prisma.ExamRegistrationsWhereUniqueInput | Prisma.ExamRegistrationsWhereUniqueInput[];
    disconnect?: Prisma.ExamRegistrationsWhereUniqueInput | Prisma.ExamRegistrationsWhereUniqueInput[];
    delete?: Prisma.ExamRegistrationsWhereUniqueInput | Prisma.ExamRegistrationsWhereUniqueInput[];
    connect?: Prisma.ExamRegistrationsWhereUniqueInput | Prisma.ExamRegistrationsWhereUniqueInput[];
    update?: Prisma.ExamRegistrationsUpdateWithWhereUniqueWithoutStudent_id_relationInput | Prisma.ExamRegistrationsUpdateWithWhereUniqueWithoutStudent_id_relationInput[];
    updateMany?: Prisma.ExamRegistrationsUpdateManyWithWhereWithoutStudent_id_relationInput | Prisma.ExamRegistrationsUpdateManyWithWhereWithoutStudent_id_relationInput[];
    deleteMany?: Prisma.ExamRegistrationsScalarWhereInput | Prisma.ExamRegistrationsScalarWhereInput[];
};
export type ExamRegistrationsUncheckedUpdateManyWithoutStudent_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.ExamRegistrationsCreateWithoutStudent_id_relationInput, Prisma.ExamRegistrationsUncheckedCreateWithoutStudent_id_relationInput> | Prisma.ExamRegistrationsCreateWithoutStudent_id_relationInput[] | Prisma.ExamRegistrationsUncheckedCreateWithoutStudent_id_relationInput[];
    connectOrCreate?: Prisma.ExamRegistrationsCreateOrConnectWithoutStudent_id_relationInput | Prisma.ExamRegistrationsCreateOrConnectWithoutStudent_id_relationInput[];
    upsert?: Prisma.ExamRegistrationsUpsertWithWhereUniqueWithoutStudent_id_relationInput | Prisma.ExamRegistrationsUpsertWithWhereUniqueWithoutStudent_id_relationInput[];
    createMany?: Prisma.ExamRegistrationsCreateManyStudent_id_relationInputEnvelope;
    set?: Prisma.ExamRegistrationsWhereUniqueInput | Prisma.ExamRegistrationsWhereUniqueInput[];
    disconnect?: Prisma.ExamRegistrationsWhereUniqueInput | Prisma.ExamRegistrationsWhereUniqueInput[];
    delete?: Prisma.ExamRegistrationsWhereUniqueInput | Prisma.ExamRegistrationsWhereUniqueInput[];
    connect?: Prisma.ExamRegistrationsWhereUniqueInput | Prisma.ExamRegistrationsWhereUniqueInput[];
    update?: Prisma.ExamRegistrationsUpdateWithWhereUniqueWithoutStudent_id_relationInput | Prisma.ExamRegistrationsUpdateWithWhereUniqueWithoutStudent_id_relationInput[];
    updateMany?: Prisma.ExamRegistrationsUpdateManyWithWhereWithoutStudent_id_relationInput | Prisma.ExamRegistrationsUpdateManyWithWhereWithoutStudent_id_relationInput[];
    deleteMany?: Prisma.ExamRegistrationsScalarWhereInput | Prisma.ExamRegistrationsScalarWhereInput[];
};
export type ExamRegistrationsCreateNestedManyWithoutSession_room_id_relationInput = {
    create?: Prisma.XOR<Prisma.ExamRegistrationsCreateWithoutSession_room_id_relationInput, Prisma.ExamRegistrationsUncheckedCreateWithoutSession_room_id_relationInput> | Prisma.ExamRegistrationsCreateWithoutSession_room_id_relationInput[] | Prisma.ExamRegistrationsUncheckedCreateWithoutSession_room_id_relationInput[];
    connectOrCreate?: Prisma.ExamRegistrationsCreateOrConnectWithoutSession_room_id_relationInput | Prisma.ExamRegistrationsCreateOrConnectWithoutSession_room_id_relationInput[];
    createMany?: Prisma.ExamRegistrationsCreateManySession_room_id_relationInputEnvelope;
    connect?: Prisma.ExamRegistrationsWhereUniqueInput | Prisma.ExamRegistrationsWhereUniqueInput[];
};
export type ExamRegistrationsUncheckedCreateNestedManyWithoutSession_room_id_relationInput = {
    create?: Prisma.XOR<Prisma.ExamRegistrationsCreateWithoutSession_room_id_relationInput, Prisma.ExamRegistrationsUncheckedCreateWithoutSession_room_id_relationInput> | Prisma.ExamRegistrationsCreateWithoutSession_room_id_relationInput[] | Prisma.ExamRegistrationsUncheckedCreateWithoutSession_room_id_relationInput[];
    connectOrCreate?: Prisma.ExamRegistrationsCreateOrConnectWithoutSession_room_id_relationInput | Prisma.ExamRegistrationsCreateOrConnectWithoutSession_room_id_relationInput[];
    createMany?: Prisma.ExamRegistrationsCreateManySession_room_id_relationInputEnvelope;
    connect?: Prisma.ExamRegistrationsWhereUniqueInput | Prisma.ExamRegistrationsWhereUniqueInput[];
};
export type ExamRegistrationsUpdateManyWithoutSession_room_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.ExamRegistrationsCreateWithoutSession_room_id_relationInput, Prisma.ExamRegistrationsUncheckedCreateWithoutSession_room_id_relationInput> | Prisma.ExamRegistrationsCreateWithoutSession_room_id_relationInput[] | Prisma.ExamRegistrationsUncheckedCreateWithoutSession_room_id_relationInput[];
    connectOrCreate?: Prisma.ExamRegistrationsCreateOrConnectWithoutSession_room_id_relationInput | Prisma.ExamRegistrationsCreateOrConnectWithoutSession_room_id_relationInput[];
    upsert?: Prisma.ExamRegistrationsUpsertWithWhereUniqueWithoutSession_room_id_relationInput | Prisma.ExamRegistrationsUpsertWithWhereUniqueWithoutSession_room_id_relationInput[];
    createMany?: Prisma.ExamRegistrationsCreateManySession_room_id_relationInputEnvelope;
    set?: Prisma.ExamRegistrationsWhereUniqueInput | Prisma.ExamRegistrationsWhereUniqueInput[];
    disconnect?: Prisma.ExamRegistrationsWhereUniqueInput | Prisma.ExamRegistrationsWhereUniqueInput[];
    delete?: Prisma.ExamRegistrationsWhereUniqueInput | Prisma.ExamRegistrationsWhereUniqueInput[];
    connect?: Prisma.ExamRegistrationsWhereUniqueInput | Prisma.ExamRegistrationsWhereUniqueInput[];
    update?: Prisma.ExamRegistrationsUpdateWithWhereUniqueWithoutSession_room_id_relationInput | Prisma.ExamRegistrationsUpdateWithWhereUniqueWithoutSession_room_id_relationInput[];
    updateMany?: Prisma.ExamRegistrationsUpdateManyWithWhereWithoutSession_room_id_relationInput | Prisma.ExamRegistrationsUpdateManyWithWhereWithoutSession_room_id_relationInput[];
    deleteMany?: Prisma.ExamRegistrationsScalarWhereInput | Prisma.ExamRegistrationsScalarWhereInput[];
};
export type ExamRegistrationsUncheckedUpdateManyWithoutSession_room_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.ExamRegistrationsCreateWithoutSession_room_id_relationInput, Prisma.ExamRegistrationsUncheckedCreateWithoutSession_room_id_relationInput> | Prisma.ExamRegistrationsCreateWithoutSession_room_id_relationInput[] | Prisma.ExamRegistrationsUncheckedCreateWithoutSession_room_id_relationInput[];
    connectOrCreate?: Prisma.ExamRegistrationsCreateOrConnectWithoutSession_room_id_relationInput | Prisma.ExamRegistrationsCreateOrConnectWithoutSession_room_id_relationInput[];
    upsert?: Prisma.ExamRegistrationsUpsertWithWhereUniqueWithoutSession_room_id_relationInput | Prisma.ExamRegistrationsUpsertWithWhereUniqueWithoutSession_room_id_relationInput[];
    createMany?: Prisma.ExamRegistrationsCreateManySession_room_id_relationInputEnvelope;
    set?: Prisma.ExamRegistrationsWhereUniqueInput | Prisma.ExamRegistrationsWhereUniqueInput[];
    disconnect?: Prisma.ExamRegistrationsWhereUniqueInput | Prisma.ExamRegistrationsWhereUniqueInput[];
    delete?: Prisma.ExamRegistrationsWhereUniqueInput | Prisma.ExamRegistrationsWhereUniqueInput[];
    connect?: Prisma.ExamRegistrationsWhereUniqueInput | Prisma.ExamRegistrationsWhereUniqueInput[];
    update?: Prisma.ExamRegistrationsUpdateWithWhereUniqueWithoutSession_room_id_relationInput | Prisma.ExamRegistrationsUpdateWithWhereUniqueWithoutSession_room_id_relationInput[];
    updateMany?: Prisma.ExamRegistrationsUpdateManyWithWhereWithoutSession_room_id_relationInput | Prisma.ExamRegistrationsUpdateManyWithWhereWithoutSession_room_id_relationInput[];
    deleteMany?: Prisma.ExamRegistrationsScalarWhereInput | Prisma.ExamRegistrationsScalarWhereInput[];
};
export type ExamRegistrationsCreateNestedOneWithoutExam_attempts_registration_id_relInput = {
    create?: Prisma.XOR<Prisma.ExamRegistrationsCreateWithoutExam_attempts_registration_id_relInput, Prisma.ExamRegistrationsUncheckedCreateWithoutExam_attempts_registration_id_relInput>;
    connectOrCreate?: Prisma.ExamRegistrationsCreateOrConnectWithoutExam_attempts_registration_id_relInput;
    connect?: Prisma.ExamRegistrationsWhereUniqueInput;
};
export type ExamRegistrationsUpdateOneRequiredWithoutExam_attempts_registration_id_relNestedInput = {
    create?: Prisma.XOR<Prisma.ExamRegistrationsCreateWithoutExam_attempts_registration_id_relInput, Prisma.ExamRegistrationsUncheckedCreateWithoutExam_attempts_registration_id_relInput>;
    connectOrCreate?: Prisma.ExamRegistrationsCreateOrConnectWithoutExam_attempts_registration_id_relInput;
    upsert?: Prisma.ExamRegistrationsUpsertWithoutExam_attempts_registration_id_relInput;
    connect?: Prisma.ExamRegistrationsWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.ExamRegistrationsUpdateToOneWithWhereWithoutExam_attempts_registration_id_relInput, Prisma.ExamRegistrationsUpdateWithoutExam_attempts_registration_id_relInput>, Prisma.ExamRegistrationsUncheckedUpdateWithoutExam_attempts_registration_id_relInput>;
};
export type ExamRegistrationsCreateNestedOneWithoutRoom_events_registration_id_relInput = {
    create?: Prisma.XOR<Prisma.ExamRegistrationsCreateWithoutRoom_events_registration_id_relInput, Prisma.ExamRegistrationsUncheckedCreateWithoutRoom_events_registration_id_relInput>;
    connectOrCreate?: Prisma.ExamRegistrationsCreateOrConnectWithoutRoom_events_registration_id_relInput;
    connect?: Prisma.ExamRegistrationsWhereUniqueInput;
};
export type ExamRegistrationsUpdateOneWithoutRoom_events_registration_id_relNestedInput = {
    create?: Prisma.XOR<Prisma.ExamRegistrationsCreateWithoutRoom_events_registration_id_relInput, Prisma.ExamRegistrationsUncheckedCreateWithoutRoom_events_registration_id_relInput>;
    connectOrCreate?: Prisma.ExamRegistrationsCreateOrConnectWithoutRoom_events_registration_id_relInput;
    upsert?: Prisma.ExamRegistrationsUpsertWithoutRoom_events_registration_id_relInput;
    disconnect?: Prisma.ExamRegistrationsWhereInput | boolean;
    delete?: Prisma.ExamRegistrationsWhereInput | boolean;
    connect?: Prisma.ExamRegistrationsWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.ExamRegistrationsUpdateToOneWithWhereWithoutRoom_events_registration_id_relInput, Prisma.ExamRegistrationsUpdateWithoutRoom_events_registration_id_relInput>, Prisma.ExamRegistrationsUncheckedUpdateWithoutRoom_events_registration_id_relInput>;
};
export type ExamRegistrationsCreateWithoutImport_job_id_relationInput = {
    id?: string;
    attendance: string;
    status: string;
    session_room_id_relation: Prisma.SessionRoomsCreateNestedOneWithoutExam_registrations_session_room_id_relInput;
    student_id_relation: Prisma.StudentsCreateNestedOneWithoutExam_registrations_student_id_relInput;
    exam_attempts_registration_id_rel?: Prisma.ExamAttemptsCreateNestedOneWithoutRegistration_id_relationInput;
    room_events_registration_id_rel?: Prisma.RoomEventsCreateNestedManyWithoutRegistration_id_relationInput;
};
export type ExamRegistrationsUncheckedCreateWithoutImport_job_id_relationInput = {
    id?: string;
    session_room_id: string;
    student_id: string;
    attendance: string;
    status: string;
    exam_attempts_registration_id_rel?: Prisma.ExamAttemptsUncheckedCreateNestedOneWithoutRegistration_id_relationInput;
    room_events_registration_id_rel?: Prisma.RoomEventsUncheckedCreateNestedManyWithoutRegistration_id_relationInput;
};
export type ExamRegistrationsCreateOrConnectWithoutImport_job_id_relationInput = {
    where: Prisma.ExamRegistrationsWhereUniqueInput;
    create: Prisma.XOR<Prisma.ExamRegistrationsCreateWithoutImport_job_id_relationInput, Prisma.ExamRegistrationsUncheckedCreateWithoutImport_job_id_relationInput>;
};
export type ExamRegistrationsCreateManyImport_job_id_relationInputEnvelope = {
    data: Prisma.ExamRegistrationsCreateManyImport_job_id_relationInput | Prisma.ExamRegistrationsCreateManyImport_job_id_relationInput[];
    skipDuplicates?: boolean;
};
export type ExamRegistrationsUpsertWithWhereUniqueWithoutImport_job_id_relationInput = {
    where: Prisma.ExamRegistrationsWhereUniqueInput;
    update: Prisma.XOR<Prisma.ExamRegistrationsUpdateWithoutImport_job_id_relationInput, Prisma.ExamRegistrationsUncheckedUpdateWithoutImport_job_id_relationInput>;
    create: Prisma.XOR<Prisma.ExamRegistrationsCreateWithoutImport_job_id_relationInput, Prisma.ExamRegistrationsUncheckedCreateWithoutImport_job_id_relationInput>;
};
export type ExamRegistrationsUpdateWithWhereUniqueWithoutImport_job_id_relationInput = {
    where: Prisma.ExamRegistrationsWhereUniqueInput;
    data: Prisma.XOR<Prisma.ExamRegistrationsUpdateWithoutImport_job_id_relationInput, Prisma.ExamRegistrationsUncheckedUpdateWithoutImport_job_id_relationInput>;
};
export type ExamRegistrationsUpdateManyWithWhereWithoutImport_job_id_relationInput = {
    where: Prisma.ExamRegistrationsScalarWhereInput;
    data: Prisma.XOR<Prisma.ExamRegistrationsUpdateManyMutationInput, Prisma.ExamRegistrationsUncheckedUpdateManyWithoutImport_job_id_relationInput>;
};
export type ExamRegistrationsScalarWhereInput = {
    AND?: Prisma.ExamRegistrationsScalarWhereInput | Prisma.ExamRegistrationsScalarWhereInput[];
    OR?: Prisma.ExamRegistrationsScalarWhereInput[];
    NOT?: Prisma.ExamRegistrationsScalarWhereInput | Prisma.ExamRegistrationsScalarWhereInput[];
    id?: Prisma.UuidFilter<"ExamRegistrations"> | string;
    session_room_id?: Prisma.UuidFilter<"ExamRegistrations"> | string;
    student_id?: Prisma.UuidFilter<"ExamRegistrations"> | string;
    attendance?: Prisma.StringFilter<"ExamRegistrations"> | string;
    status?: Prisma.StringFilter<"ExamRegistrations"> | string;
    import_job_id?: Prisma.UuidNullableFilter<"ExamRegistrations"> | string | null;
};
export type ExamRegistrationsCreateWithoutStudent_id_relationInput = {
    id?: string;
    attendance: string;
    status: string;
    session_room_id_relation: Prisma.SessionRoomsCreateNestedOneWithoutExam_registrations_session_room_id_relInput;
    import_job_id_relation?: Prisma.ImportJobsCreateNestedOneWithoutExam_registrations_import_job_id_relInput;
    exam_attempts_registration_id_rel?: Prisma.ExamAttemptsCreateNestedOneWithoutRegistration_id_relationInput;
    room_events_registration_id_rel?: Prisma.RoomEventsCreateNestedManyWithoutRegistration_id_relationInput;
};
export type ExamRegistrationsUncheckedCreateWithoutStudent_id_relationInput = {
    id?: string;
    session_room_id: string;
    attendance: string;
    status: string;
    import_job_id?: string | null;
    exam_attempts_registration_id_rel?: Prisma.ExamAttemptsUncheckedCreateNestedOneWithoutRegistration_id_relationInput;
    room_events_registration_id_rel?: Prisma.RoomEventsUncheckedCreateNestedManyWithoutRegistration_id_relationInput;
};
export type ExamRegistrationsCreateOrConnectWithoutStudent_id_relationInput = {
    where: Prisma.ExamRegistrationsWhereUniqueInput;
    create: Prisma.XOR<Prisma.ExamRegistrationsCreateWithoutStudent_id_relationInput, Prisma.ExamRegistrationsUncheckedCreateWithoutStudent_id_relationInput>;
};
export type ExamRegistrationsCreateManyStudent_id_relationInputEnvelope = {
    data: Prisma.ExamRegistrationsCreateManyStudent_id_relationInput | Prisma.ExamRegistrationsCreateManyStudent_id_relationInput[];
    skipDuplicates?: boolean;
};
export type ExamRegistrationsUpsertWithWhereUniqueWithoutStudent_id_relationInput = {
    where: Prisma.ExamRegistrationsWhereUniqueInput;
    update: Prisma.XOR<Prisma.ExamRegistrationsUpdateWithoutStudent_id_relationInput, Prisma.ExamRegistrationsUncheckedUpdateWithoutStudent_id_relationInput>;
    create: Prisma.XOR<Prisma.ExamRegistrationsCreateWithoutStudent_id_relationInput, Prisma.ExamRegistrationsUncheckedCreateWithoutStudent_id_relationInput>;
};
export type ExamRegistrationsUpdateWithWhereUniqueWithoutStudent_id_relationInput = {
    where: Prisma.ExamRegistrationsWhereUniqueInput;
    data: Prisma.XOR<Prisma.ExamRegistrationsUpdateWithoutStudent_id_relationInput, Prisma.ExamRegistrationsUncheckedUpdateWithoutStudent_id_relationInput>;
};
export type ExamRegistrationsUpdateManyWithWhereWithoutStudent_id_relationInput = {
    where: Prisma.ExamRegistrationsScalarWhereInput;
    data: Prisma.XOR<Prisma.ExamRegistrationsUpdateManyMutationInput, Prisma.ExamRegistrationsUncheckedUpdateManyWithoutStudent_id_relationInput>;
};
export type ExamRegistrationsCreateWithoutSession_room_id_relationInput = {
    id?: string;
    attendance: string;
    status: string;
    student_id_relation: Prisma.StudentsCreateNestedOneWithoutExam_registrations_student_id_relInput;
    import_job_id_relation?: Prisma.ImportJobsCreateNestedOneWithoutExam_registrations_import_job_id_relInput;
    exam_attempts_registration_id_rel?: Prisma.ExamAttemptsCreateNestedOneWithoutRegistration_id_relationInput;
    room_events_registration_id_rel?: Prisma.RoomEventsCreateNestedManyWithoutRegistration_id_relationInput;
};
export type ExamRegistrationsUncheckedCreateWithoutSession_room_id_relationInput = {
    id?: string;
    student_id: string;
    attendance: string;
    status: string;
    import_job_id?: string | null;
    exam_attempts_registration_id_rel?: Prisma.ExamAttemptsUncheckedCreateNestedOneWithoutRegistration_id_relationInput;
    room_events_registration_id_rel?: Prisma.RoomEventsUncheckedCreateNestedManyWithoutRegistration_id_relationInput;
};
export type ExamRegistrationsCreateOrConnectWithoutSession_room_id_relationInput = {
    where: Prisma.ExamRegistrationsWhereUniqueInput;
    create: Prisma.XOR<Prisma.ExamRegistrationsCreateWithoutSession_room_id_relationInput, Prisma.ExamRegistrationsUncheckedCreateWithoutSession_room_id_relationInput>;
};
export type ExamRegistrationsCreateManySession_room_id_relationInputEnvelope = {
    data: Prisma.ExamRegistrationsCreateManySession_room_id_relationInput | Prisma.ExamRegistrationsCreateManySession_room_id_relationInput[];
    skipDuplicates?: boolean;
};
export type ExamRegistrationsUpsertWithWhereUniqueWithoutSession_room_id_relationInput = {
    where: Prisma.ExamRegistrationsWhereUniqueInput;
    update: Prisma.XOR<Prisma.ExamRegistrationsUpdateWithoutSession_room_id_relationInput, Prisma.ExamRegistrationsUncheckedUpdateWithoutSession_room_id_relationInput>;
    create: Prisma.XOR<Prisma.ExamRegistrationsCreateWithoutSession_room_id_relationInput, Prisma.ExamRegistrationsUncheckedCreateWithoutSession_room_id_relationInput>;
};
export type ExamRegistrationsUpdateWithWhereUniqueWithoutSession_room_id_relationInput = {
    where: Prisma.ExamRegistrationsWhereUniqueInput;
    data: Prisma.XOR<Prisma.ExamRegistrationsUpdateWithoutSession_room_id_relationInput, Prisma.ExamRegistrationsUncheckedUpdateWithoutSession_room_id_relationInput>;
};
export type ExamRegistrationsUpdateManyWithWhereWithoutSession_room_id_relationInput = {
    where: Prisma.ExamRegistrationsScalarWhereInput;
    data: Prisma.XOR<Prisma.ExamRegistrationsUpdateManyMutationInput, Prisma.ExamRegistrationsUncheckedUpdateManyWithoutSession_room_id_relationInput>;
};
export type ExamRegistrationsCreateWithoutExam_attempts_registration_id_relInput = {
    id?: string;
    attendance: string;
    status: string;
    session_room_id_relation: Prisma.SessionRoomsCreateNestedOneWithoutExam_registrations_session_room_id_relInput;
    student_id_relation: Prisma.StudentsCreateNestedOneWithoutExam_registrations_student_id_relInput;
    import_job_id_relation?: Prisma.ImportJobsCreateNestedOneWithoutExam_registrations_import_job_id_relInput;
    room_events_registration_id_rel?: Prisma.RoomEventsCreateNestedManyWithoutRegistration_id_relationInput;
};
export type ExamRegistrationsUncheckedCreateWithoutExam_attempts_registration_id_relInput = {
    id?: string;
    session_room_id: string;
    student_id: string;
    attendance: string;
    status: string;
    import_job_id?: string | null;
    room_events_registration_id_rel?: Prisma.RoomEventsUncheckedCreateNestedManyWithoutRegistration_id_relationInput;
};
export type ExamRegistrationsCreateOrConnectWithoutExam_attempts_registration_id_relInput = {
    where: Prisma.ExamRegistrationsWhereUniqueInput;
    create: Prisma.XOR<Prisma.ExamRegistrationsCreateWithoutExam_attempts_registration_id_relInput, Prisma.ExamRegistrationsUncheckedCreateWithoutExam_attempts_registration_id_relInput>;
};
export type ExamRegistrationsUpsertWithoutExam_attempts_registration_id_relInput = {
    update: Prisma.XOR<Prisma.ExamRegistrationsUpdateWithoutExam_attempts_registration_id_relInput, Prisma.ExamRegistrationsUncheckedUpdateWithoutExam_attempts_registration_id_relInput>;
    create: Prisma.XOR<Prisma.ExamRegistrationsCreateWithoutExam_attempts_registration_id_relInput, Prisma.ExamRegistrationsUncheckedCreateWithoutExam_attempts_registration_id_relInput>;
    where?: Prisma.ExamRegistrationsWhereInput;
};
export type ExamRegistrationsUpdateToOneWithWhereWithoutExam_attempts_registration_id_relInput = {
    where?: Prisma.ExamRegistrationsWhereInput;
    data: Prisma.XOR<Prisma.ExamRegistrationsUpdateWithoutExam_attempts_registration_id_relInput, Prisma.ExamRegistrationsUncheckedUpdateWithoutExam_attempts_registration_id_relInput>;
};
export type ExamRegistrationsUpdateWithoutExam_attempts_registration_id_relInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    attendance?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    session_room_id_relation?: Prisma.SessionRoomsUpdateOneRequiredWithoutExam_registrations_session_room_id_relNestedInput;
    student_id_relation?: Prisma.StudentsUpdateOneRequiredWithoutExam_registrations_student_id_relNestedInput;
    import_job_id_relation?: Prisma.ImportJobsUpdateOneWithoutExam_registrations_import_job_id_relNestedInput;
    room_events_registration_id_rel?: Prisma.RoomEventsUpdateManyWithoutRegistration_id_relationNestedInput;
};
export type ExamRegistrationsUncheckedUpdateWithoutExam_attempts_registration_id_relInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    session_room_id?: Prisma.StringFieldUpdateOperationsInput | string;
    student_id?: Prisma.StringFieldUpdateOperationsInput | string;
    attendance?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    import_job_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    room_events_registration_id_rel?: Prisma.RoomEventsUncheckedUpdateManyWithoutRegistration_id_relationNestedInput;
};
export type ExamRegistrationsCreateWithoutRoom_events_registration_id_relInput = {
    id?: string;
    attendance: string;
    status: string;
    session_room_id_relation: Prisma.SessionRoomsCreateNestedOneWithoutExam_registrations_session_room_id_relInput;
    student_id_relation: Prisma.StudentsCreateNestedOneWithoutExam_registrations_student_id_relInput;
    import_job_id_relation?: Prisma.ImportJobsCreateNestedOneWithoutExam_registrations_import_job_id_relInput;
    exam_attempts_registration_id_rel?: Prisma.ExamAttemptsCreateNestedOneWithoutRegistration_id_relationInput;
};
export type ExamRegistrationsUncheckedCreateWithoutRoom_events_registration_id_relInput = {
    id?: string;
    session_room_id: string;
    student_id: string;
    attendance: string;
    status: string;
    import_job_id?: string | null;
    exam_attempts_registration_id_rel?: Prisma.ExamAttemptsUncheckedCreateNestedOneWithoutRegistration_id_relationInput;
};
export type ExamRegistrationsCreateOrConnectWithoutRoom_events_registration_id_relInput = {
    where: Prisma.ExamRegistrationsWhereUniqueInput;
    create: Prisma.XOR<Prisma.ExamRegistrationsCreateWithoutRoom_events_registration_id_relInput, Prisma.ExamRegistrationsUncheckedCreateWithoutRoom_events_registration_id_relInput>;
};
export type ExamRegistrationsUpsertWithoutRoom_events_registration_id_relInput = {
    update: Prisma.XOR<Prisma.ExamRegistrationsUpdateWithoutRoom_events_registration_id_relInput, Prisma.ExamRegistrationsUncheckedUpdateWithoutRoom_events_registration_id_relInput>;
    create: Prisma.XOR<Prisma.ExamRegistrationsCreateWithoutRoom_events_registration_id_relInput, Prisma.ExamRegistrationsUncheckedCreateWithoutRoom_events_registration_id_relInput>;
    where?: Prisma.ExamRegistrationsWhereInput;
};
export type ExamRegistrationsUpdateToOneWithWhereWithoutRoom_events_registration_id_relInput = {
    where?: Prisma.ExamRegistrationsWhereInput;
    data: Prisma.XOR<Prisma.ExamRegistrationsUpdateWithoutRoom_events_registration_id_relInput, Prisma.ExamRegistrationsUncheckedUpdateWithoutRoom_events_registration_id_relInput>;
};
export type ExamRegistrationsUpdateWithoutRoom_events_registration_id_relInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    attendance?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    session_room_id_relation?: Prisma.SessionRoomsUpdateOneRequiredWithoutExam_registrations_session_room_id_relNestedInput;
    student_id_relation?: Prisma.StudentsUpdateOneRequiredWithoutExam_registrations_student_id_relNestedInput;
    import_job_id_relation?: Prisma.ImportJobsUpdateOneWithoutExam_registrations_import_job_id_relNestedInput;
    exam_attempts_registration_id_rel?: Prisma.ExamAttemptsUpdateOneWithoutRegistration_id_relationNestedInput;
};
export type ExamRegistrationsUncheckedUpdateWithoutRoom_events_registration_id_relInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    session_room_id?: Prisma.StringFieldUpdateOperationsInput | string;
    student_id?: Prisma.StringFieldUpdateOperationsInput | string;
    attendance?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    import_job_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    exam_attempts_registration_id_rel?: Prisma.ExamAttemptsUncheckedUpdateOneWithoutRegistration_id_relationNestedInput;
};
export type ExamRegistrationsCreateManyImport_job_id_relationInput = {
    id?: string;
    session_room_id: string;
    student_id: string;
    attendance: string;
    status: string;
};
export type ExamRegistrationsUpdateWithoutImport_job_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    attendance?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    session_room_id_relation?: Prisma.SessionRoomsUpdateOneRequiredWithoutExam_registrations_session_room_id_relNestedInput;
    student_id_relation?: Prisma.StudentsUpdateOneRequiredWithoutExam_registrations_student_id_relNestedInput;
    exam_attempts_registration_id_rel?: Prisma.ExamAttemptsUpdateOneWithoutRegistration_id_relationNestedInput;
    room_events_registration_id_rel?: Prisma.RoomEventsUpdateManyWithoutRegistration_id_relationNestedInput;
};
export type ExamRegistrationsUncheckedUpdateWithoutImport_job_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    session_room_id?: Prisma.StringFieldUpdateOperationsInput | string;
    student_id?: Prisma.StringFieldUpdateOperationsInput | string;
    attendance?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    exam_attempts_registration_id_rel?: Prisma.ExamAttemptsUncheckedUpdateOneWithoutRegistration_id_relationNestedInput;
    room_events_registration_id_rel?: Prisma.RoomEventsUncheckedUpdateManyWithoutRegistration_id_relationNestedInput;
};
export type ExamRegistrationsUncheckedUpdateManyWithoutImport_job_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    session_room_id?: Prisma.StringFieldUpdateOperationsInput | string;
    student_id?: Prisma.StringFieldUpdateOperationsInput | string;
    attendance?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type ExamRegistrationsCreateManyStudent_id_relationInput = {
    id?: string;
    session_room_id: string;
    attendance: string;
    status: string;
    import_job_id?: string | null;
};
export type ExamRegistrationsUpdateWithoutStudent_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    attendance?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    session_room_id_relation?: Prisma.SessionRoomsUpdateOneRequiredWithoutExam_registrations_session_room_id_relNestedInput;
    import_job_id_relation?: Prisma.ImportJobsUpdateOneWithoutExam_registrations_import_job_id_relNestedInput;
    exam_attempts_registration_id_rel?: Prisma.ExamAttemptsUpdateOneWithoutRegistration_id_relationNestedInput;
    room_events_registration_id_rel?: Prisma.RoomEventsUpdateManyWithoutRegistration_id_relationNestedInput;
};
export type ExamRegistrationsUncheckedUpdateWithoutStudent_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    session_room_id?: Prisma.StringFieldUpdateOperationsInput | string;
    attendance?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    import_job_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    exam_attempts_registration_id_rel?: Prisma.ExamAttemptsUncheckedUpdateOneWithoutRegistration_id_relationNestedInput;
    room_events_registration_id_rel?: Prisma.RoomEventsUncheckedUpdateManyWithoutRegistration_id_relationNestedInput;
};
export type ExamRegistrationsUncheckedUpdateManyWithoutStudent_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    session_room_id?: Prisma.StringFieldUpdateOperationsInput | string;
    attendance?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    import_job_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type ExamRegistrationsCreateManySession_room_id_relationInput = {
    id?: string;
    student_id: string;
    attendance: string;
    status: string;
    import_job_id?: string | null;
};
export type ExamRegistrationsUpdateWithoutSession_room_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    attendance?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    student_id_relation?: Prisma.StudentsUpdateOneRequiredWithoutExam_registrations_student_id_relNestedInput;
    import_job_id_relation?: Prisma.ImportJobsUpdateOneWithoutExam_registrations_import_job_id_relNestedInput;
    exam_attempts_registration_id_rel?: Prisma.ExamAttemptsUpdateOneWithoutRegistration_id_relationNestedInput;
    room_events_registration_id_rel?: Prisma.RoomEventsUpdateManyWithoutRegistration_id_relationNestedInput;
};
export type ExamRegistrationsUncheckedUpdateWithoutSession_room_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    student_id?: Prisma.StringFieldUpdateOperationsInput | string;
    attendance?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    import_job_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    exam_attempts_registration_id_rel?: Prisma.ExamAttemptsUncheckedUpdateOneWithoutRegistration_id_relationNestedInput;
    room_events_registration_id_rel?: Prisma.RoomEventsUncheckedUpdateManyWithoutRegistration_id_relationNestedInput;
};
export type ExamRegistrationsUncheckedUpdateManyWithoutSession_room_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    student_id?: Prisma.StringFieldUpdateOperationsInput | string;
    attendance?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    import_job_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type ExamRegistrationsCountOutputType = {
    room_events_registration_id_rel: number;
};
export type ExamRegistrationsCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    room_events_registration_id_rel?: boolean | ExamRegistrationsCountOutputTypeCountRoom_events_registration_id_relArgs;
};
export type ExamRegistrationsCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ExamRegistrationsCountOutputTypeSelect<ExtArgs> | null;
};
export type ExamRegistrationsCountOutputTypeCountRoom_events_registration_id_relArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.RoomEventsWhereInput;
};
export type ExamRegistrationsSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    session_room_id?: boolean;
    student_id?: boolean;
    attendance?: boolean;
    status?: boolean;
    import_job_id?: boolean;
    session_room_id_relation?: boolean | Prisma.SessionRoomsDefaultArgs<ExtArgs>;
    student_id_relation?: boolean | Prisma.StudentsDefaultArgs<ExtArgs>;
    import_job_id_relation?: boolean | Prisma.ExamRegistrations$import_job_id_relationArgs<ExtArgs>;
    exam_attempts_registration_id_rel?: boolean | Prisma.ExamRegistrations$exam_attempts_registration_id_relArgs<ExtArgs>;
    room_events_registration_id_rel?: boolean | Prisma.ExamRegistrations$room_events_registration_id_relArgs<ExtArgs>;
    _count?: boolean | Prisma.ExamRegistrationsCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["examRegistrations"]>;
export type ExamRegistrationsSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    session_room_id?: boolean;
    student_id?: boolean;
    attendance?: boolean;
    status?: boolean;
    import_job_id?: boolean;
    session_room_id_relation?: boolean | Prisma.SessionRoomsDefaultArgs<ExtArgs>;
    student_id_relation?: boolean | Prisma.StudentsDefaultArgs<ExtArgs>;
    import_job_id_relation?: boolean | Prisma.ExamRegistrations$import_job_id_relationArgs<ExtArgs>;
}, ExtArgs["result"]["examRegistrations"]>;
export type ExamRegistrationsSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    session_room_id?: boolean;
    student_id?: boolean;
    attendance?: boolean;
    status?: boolean;
    import_job_id?: boolean;
    session_room_id_relation?: boolean | Prisma.SessionRoomsDefaultArgs<ExtArgs>;
    student_id_relation?: boolean | Prisma.StudentsDefaultArgs<ExtArgs>;
    import_job_id_relation?: boolean | Prisma.ExamRegistrations$import_job_id_relationArgs<ExtArgs>;
}, ExtArgs["result"]["examRegistrations"]>;
export type ExamRegistrationsSelectScalar = {
    id?: boolean;
    session_room_id?: boolean;
    student_id?: boolean;
    attendance?: boolean;
    status?: boolean;
    import_job_id?: boolean;
};
export type ExamRegistrationsOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "session_room_id" | "student_id" | "attendance" | "status" | "import_job_id", ExtArgs["result"]["examRegistrations"]>;
export type ExamRegistrationsInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    session_room_id_relation?: boolean | Prisma.SessionRoomsDefaultArgs<ExtArgs>;
    student_id_relation?: boolean | Prisma.StudentsDefaultArgs<ExtArgs>;
    import_job_id_relation?: boolean | Prisma.ExamRegistrations$import_job_id_relationArgs<ExtArgs>;
    exam_attempts_registration_id_rel?: boolean | Prisma.ExamRegistrations$exam_attempts_registration_id_relArgs<ExtArgs>;
    room_events_registration_id_rel?: boolean | Prisma.ExamRegistrations$room_events_registration_id_relArgs<ExtArgs>;
    _count?: boolean | Prisma.ExamRegistrationsCountOutputTypeDefaultArgs<ExtArgs>;
};
export type ExamRegistrationsIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    session_room_id_relation?: boolean | Prisma.SessionRoomsDefaultArgs<ExtArgs>;
    student_id_relation?: boolean | Prisma.StudentsDefaultArgs<ExtArgs>;
    import_job_id_relation?: boolean | Prisma.ExamRegistrations$import_job_id_relationArgs<ExtArgs>;
};
export type ExamRegistrationsIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    session_room_id_relation?: boolean | Prisma.SessionRoomsDefaultArgs<ExtArgs>;
    student_id_relation?: boolean | Prisma.StudentsDefaultArgs<ExtArgs>;
    import_job_id_relation?: boolean | Prisma.ExamRegistrations$import_job_id_relationArgs<ExtArgs>;
};
export type $ExamRegistrationsPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "ExamRegistrations";
    objects: {
        session_room_id_relation: Prisma.$SessionRoomsPayload<ExtArgs>;
        student_id_relation: Prisma.$StudentsPayload<ExtArgs>;
        import_job_id_relation: Prisma.$ImportJobsPayload<ExtArgs> | null;
        exam_attempts_registration_id_rel: Prisma.$ExamAttemptsPayload<ExtArgs> | null;
        room_events_registration_id_rel: Prisma.$RoomEventsPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        session_room_id: string;
        student_id: string;
        attendance: string;
        status: string;
        import_job_id: string | null;
    }, ExtArgs["result"]["examRegistrations"]>;
    composites: {};
};
export type ExamRegistrationsGetPayload<S extends boolean | null | undefined | ExamRegistrationsDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$ExamRegistrationsPayload, S>;
export type ExamRegistrationsCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<ExamRegistrationsFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: ExamRegistrationsCountAggregateInputType | true;
};
export interface ExamRegistrationsDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['ExamRegistrations'];
        meta: {
            name: 'ExamRegistrations';
        };
    };
    findUnique<T extends ExamRegistrationsFindUniqueArgs>(args: Prisma.SelectSubset<T, ExamRegistrationsFindUniqueArgs<ExtArgs>>): Prisma.Prisma__ExamRegistrationsClient<runtime.Types.Result.GetResult<Prisma.$ExamRegistrationsPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends ExamRegistrationsFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, ExamRegistrationsFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__ExamRegistrationsClient<runtime.Types.Result.GetResult<Prisma.$ExamRegistrationsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends ExamRegistrationsFindFirstArgs>(args?: Prisma.SelectSubset<T, ExamRegistrationsFindFirstArgs<ExtArgs>>): Prisma.Prisma__ExamRegistrationsClient<runtime.Types.Result.GetResult<Prisma.$ExamRegistrationsPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends ExamRegistrationsFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, ExamRegistrationsFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__ExamRegistrationsClient<runtime.Types.Result.GetResult<Prisma.$ExamRegistrationsPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends ExamRegistrationsFindManyArgs>(args?: Prisma.SelectSubset<T, ExamRegistrationsFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ExamRegistrationsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends ExamRegistrationsCreateArgs>(args: Prisma.SelectSubset<T, ExamRegistrationsCreateArgs<ExtArgs>>): Prisma.Prisma__ExamRegistrationsClient<runtime.Types.Result.GetResult<Prisma.$ExamRegistrationsPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends ExamRegistrationsCreateManyArgs>(args?: Prisma.SelectSubset<T, ExamRegistrationsCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends ExamRegistrationsCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, ExamRegistrationsCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ExamRegistrationsPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends ExamRegistrationsDeleteArgs>(args: Prisma.SelectSubset<T, ExamRegistrationsDeleteArgs<ExtArgs>>): Prisma.Prisma__ExamRegistrationsClient<runtime.Types.Result.GetResult<Prisma.$ExamRegistrationsPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends ExamRegistrationsUpdateArgs>(args: Prisma.SelectSubset<T, ExamRegistrationsUpdateArgs<ExtArgs>>): Prisma.Prisma__ExamRegistrationsClient<runtime.Types.Result.GetResult<Prisma.$ExamRegistrationsPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends ExamRegistrationsDeleteManyArgs>(args?: Prisma.SelectSubset<T, ExamRegistrationsDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends ExamRegistrationsUpdateManyArgs>(args: Prisma.SelectSubset<T, ExamRegistrationsUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends ExamRegistrationsUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, ExamRegistrationsUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ExamRegistrationsPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends ExamRegistrationsUpsertArgs>(args: Prisma.SelectSubset<T, ExamRegistrationsUpsertArgs<ExtArgs>>): Prisma.Prisma__ExamRegistrationsClient<runtime.Types.Result.GetResult<Prisma.$ExamRegistrationsPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends ExamRegistrationsCountArgs>(args?: Prisma.Subset<T, ExamRegistrationsCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], ExamRegistrationsCountAggregateOutputType> : number>;
    aggregate<T extends ExamRegistrationsAggregateArgs>(args: Prisma.Subset<T, ExamRegistrationsAggregateArgs>): Prisma.PrismaPromise<GetExamRegistrationsAggregateType<T>>;
    groupBy<T extends ExamRegistrationsGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: ExamRegistrationsGroupByArgs['orderBy'];
    } : {
        orderBy?: ExamRegistrationsGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, ExamRegistrationsGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetExamRegistrationsGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: ExamRegistrationsFieldRefs;
}
export interface Prisma__ExamRegistrationsClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    session_room_id_relation<T extends Prisma.SessionRoomsDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.SessionRoomsDefaultArgs<ExtArgs>>): Prisma.Prisma__SessionRoomsClient<runtime.Types.Result.GetResult<Prisma.$SessionRoomsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    student_id_relation<T extends Prisma.StudentsDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.StudentsDefaultArgs<ExtArgs>>): Prisma.Prisma__StudentsClient<runtime.Types.Result.GetResult<Prisma.$StudentsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    import_job_id_relation<T extends Prisma.ExamRegistrations$import_job_id_relationArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.ExamRegistrations$import_job_id_relationArgs<ExtArgs>>): Prisma.Prisma__ImportJobsClient<runtime.Types.Result.GetResult<Prisma.$ImportJobsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    exam_attempts_registration_id_rel<T extends Prisma.ExamRegistrations$exam_attempts_registration_id_relArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.ExamRegistrations$exam_attempts_registration_id_relArgs<ExtArgs>>): Prisma.Prisma__ExamAttemptsClient<runtime.Types.Result.GetResult<Prisma.$ExamAttemptsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    room_events_registration_id_rel<T extends Prisma.ExamRegistrations$room_events_registration_id_relArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.ExamRegistrations$room_events_registration_id_relArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$RoomEventsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface ExamRegistrationsFieldRefs {
    readonly id: Prisma.FieldRef<"ExamRegistrations", 'String'>;
    readonly session_room_id: Prisma.FieldRef<"ExamRegistrations", 'String'>;
    readonly student_id: Prisma.FieldRef<"ExamRegistrations", 'String'>;
    readonly attendance: Prisma.FieldRef<"ExamRegistrations", 'String'>;
    readonly status: Prisma.FieldRef<"ExamRegistrations", 'String'>;
    readonly import_job_id: Prisma.FieldRef<"ExamRegistrations", 'String'>;
}
export type ExamRegistrationsFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ExamRegistrationsSelect<ExtArgs> | null;
    omit?: Prisma.ExamRegistrationsOmit<ExtArgs> | null;
    include?: Prisma.ExamRegistrationsInclude<ExtArgs> | null;
    where: Prisma.ExamRegistrationsWhereUniqueInput;
};
export type ExamRegistrationsFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ExamRegistrationsSelect<ExtArgs> | null;
    omit?: Prisma.ExamRegistrationsOmit<ExtArgs> | null;
    include?: Prisma.ExamRegistrationsInclude<ExtArgs> | null;
    where: Prisma.ExamRegistrationsWhereUniqueInput;
};
export type ExamRegistrationsFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type ExamRegistrationsFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type ExamRegistrationsFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type ExamRegistrationsCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ExamRegistrationsSelect<ExtArgs> | null;
    omit?: Prisma.ExamRegistrationsOmit<ExtArgs> | null;
    include?: Prisma.ExamRegistrationsInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ExamRegistrationsCreateInput, Prisma.ExamRegistrationsUncheckedCreateInput>;
};
export type ExamRegistrationsCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.ExamRegistrationsCreateManyInput | Prisma.ExamRegistrationsCreateManyInput[];
    skipDuplicates?: boolean;
};
export type ExamRegistrationsCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ExamRegistrationsSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.ExamRegistrationsOmit<ExtArgs> | null;
    data: Prisma.ExamRegistrationsCreateManyInput | Prisma.ExamRegistrationsCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.ExamRegistrationsIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type ExamRegistrationsUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ExamRegistrationsSelect<ExtArgs> | null;
    omit?: Prisma.ExamRegistrationsOmit<ExtArgs> | null;
    include?: Prisma.ExamRegistrationsInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ExamRegistrationsUpdateInput, Prisma.ExamRegistrationsUncheckedUpdateInput>;
    where: Prisma.ExamRegistrationsWhereUniqueInput;
};
export type ExamRegistrationsUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.ExamRegistrationsUpdateManyMutationInput, Prisma.ExamRegistrationsUncheckedUpdateManyInput>;
    where?: Prisma.ExamRegistrationsWhereInput;
    limit?: number;
};
export type ExamRegistrationsUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ExamRegistrationsSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.ExamRegistrationsOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ExamRegistrationsUpdateManyMutationInput, Prisma.ExamRegistrationsUncheckedUpdateManyInput>;
    where?: Prisma.ExamRegistrationsWhereInput;
    limit?: number;
    include?: Prisma.ExamRegistrationsIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type ExamRegistrationsUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ExamRegistrationsSelect<ExtArgs> | null;
    omit?: Prisma.ExamRegistrationsOmit<ExtArgs> | null;
    include?: Prisma.ExamRegistrationsInclude<ExtArgs> | null;
    where: Prisma.ExamRegistrationsWhereUniqueInput;
    create: Prisma.XOR<Prisma.ExamRegistrationsCreateInput, Prisma.ExamRegistrationsUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.ExamRegistrationsUpdateInput, Prisma.ExamRegistrationsUncheckedUpdateInput>;
};
export type ExamRegistrationsDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ExamRegistrationsSelect<ExtArgs> | null;
    omit?: Prisma.ExamRegistrationsOmit<ExtArgs> | null;
    include?: Prisma.ExamRegistrationsInclude<ExtArgs> | null;
    where: Prisma.ExamRegistrationsWhereUniqueInput;
};
export type ExamRegistrationsDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ExamRegistrationsWhereInput;
    limit?: number;
};
export type ExamRegistrations$import_job_id_relationArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ImportJobsSelect<ExtArgs> | null;
    omit?: Prisma.ImportJobsOmit<ExtArgs> | null;
    include?: Prisma.ImportJobsInclude<ExtArgs> | null;
    where?: Prisma.ImportJobsWhereInput;
};
export type ExamRegistrations$exam_attempts_registration_id_relArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ExamAttemptsSelect<ExtArgs> | null;
    omit?: Prisma.ExamAttemptsOmit<ExtArgs> | null;
    include?: Prisma.ExamAttemptsInclude<ExtArgs> | null;
    where?: Prisma.ExamAttemptsWhereInput;
};
export type ExamRegistrations$room_events_registration_id_relArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type ExamRegistrationsDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ExamRegistrationsSelect<ExtArgs> | null;
    omit?: Prisma.ExamRegistrationsOmit<ExtArgs> | null;
    include?: Prisma.ExamRegistrationsInclude<ExtArgs> | null;
};
