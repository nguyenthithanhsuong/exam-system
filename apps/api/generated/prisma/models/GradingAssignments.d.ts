import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums.js";
import type * as Prisma from "../internal/prismaNamespace.js";
export type GradingAssignmentsModel = runtime.Types.Result.DefaultSelection<Prisma.$GradingAssignmentsPayload>;
export type AggregateGradingAssignments = {
    _count: GradingAssignmentsCountAggregateOutputType | null;
    _avg: GradingAssignmentsAvgAggregateOutputType | null;
    _sum: GradingAssignmentsSumAggregateOutputType | null;
    _min: GradingAssignmentsMinAggregateOutputType | null;
    _max: GradingAssignmentsMaxAggregateOutputType | null;
};
export type GradingAssignmentsAvgAggregateOutputType = {
    slot: number | null;
    round: number | null;
};
export type GradingAssignmentsSumAggregateOutputType = {
    slot: number | null;
    round: number | null;
};
export type GradingAssignmentsMinAggregateOutputType = {
    id: string | null;
    attempt_id: string | null;
    grader_id: string | null;
    slot: number | null;
    round: number | null;
    status: $Enums.GradingAssignmentStatus | null;
    assigned_by: string | null;
    assigned_at: Date | null;
    done_at: Date | null;
};
export type GradingAssignmentsMaxAggregateOutputType = {
    id: string | null;
    attempt_id: string | null;
    grader_id: string | null;
    slot: number | null;
    round: number | null;
    status: $Enums.GradingAssignmentStatus | null;
    assigned_by: string | null;
    assigned_at: Date | null;
    done_at: Date | null;
};
export type GradingAssignmentsCountAggregateOutputType = {
    id: number;
    attempt_id: number;
    grader_id: number;
    slot: number;
    round: number;
    status: number;
    assigned_by: number;
    assigned_at: number;
    done_at: number;
    _all: number;
};
export type GradingAssignmentsAvgAggregateInputType = {
    slot?: true;
    round?: true;
};
export type GradingAssignmentsSumAggregateInputType = {
    slot?: true;
    round?: true;
};
export type GradingAssignmentsMinAggregateInputType = {
    id?: true;
    attempt_id?: true;
    grader_id?: true;
    slot?: true;
    round?: true;
    status?: true;
    assigned_by?: true;
    assigned_at?: true;
    done_at?: true;
};
export type GradingAssignmentsMaxAggregateInputType = {
    id?: true;
    attempt_id?: true;
    grader_id?: true;
    slot?: true;
    round?: true;
    status?: true;
    assigned_by?: true;
    assigned_at?: true;
    done_at?: true;
};
export type GradingAssignmentsCountAggregateInputType = {
    id?: true;
    attempt_id?: true;
    grader_id?: true;
    slot?: true;
    round?: true;
    status?: true;
    assigned_by?: true;
    assigned_at?: true;
    done_at?: true;
    _all?: true;
};
export type GradingAssignmentsAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.GradingAssignmentsWhereInput;
    orderBy?: Prisma.GradingAssignmentsOrderByWithRelationInput | Prisma.GradingAssignmentsOrderByWithRelationInput[];
    cursor?: Prisma.GradingAssignmentsWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | GradingAssignmentsCountAggregateInputType;
    _avg?: GradingAssignmentsAvgAggregateInputType;
    _sum?: GradingAssignmentsSumAggregateInputType;
    _min?: GradingAssignmentsMinAggregateInputType;
    _max?: GradingAssignmentsMaxAggregateInputType;
};
export type GetGradingAssignmentsAggregateType<T extends GradingAssignmentsAggregateArgs> = {
    [P in keyof T & keyof AggregateGradingAssignments]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateGradingAssignments[P]> : Prisma.GetScalarType<T[P], AggregateGradingAssignments[P]>;
};
export type GradingAssignmentsGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.GradingAssignmentsWhereInput;
    orderBy?: Prisma.GradingAssignmentsOrderByWithAggregationInput | Prisma.GradingAssignmentsOrderByWithAggregationInput[];
    by: Prisma.GradingAssignmentsScalarFieldEnum[] | Prisma.GradingAssignmentsScalarFieldEnum;
    having?: Prisma.GradingAssignmentsScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: GradingAssignmentsCountAggregateInputType | true;
    _avg?: GradingAssignmentsAvgAggregateInputType;
    _sum?: GradingAssignmentsSumAggregateInputType;
    _min?: GradingAssignmentsMinAggregateInputType;
    _max?: GradingAssignmentsMaxAggregateInputType;
};
export type GradingAssignmentsGroupByOutputType = {
    id: string;
    attempt_id: string;
    grader_id: string;
    slot: number;
    round: number;
    status: $Enums.GradingAssignmentStatus;
    assigned_by: string;
    assigned_at: Date;
    done_at: Date | null;
    _count: GradingAssignmentsCountAggregateOutputType | null;
    _avg: GradingAssignmentsAvgAggregateOutputType | null;
    _sum: GradingAssignmentsSumAggregateOutputType | null;
    _min: GradingAssignmentsMinAggregateOutputType | null;
    _max: GradingAssignmentsMaxAggregateOutputType | null;
};
export type GetGradingAssignmentsGroupByPayload<T extends GradingAssignmentsGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<GradingAssignmentsGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof GradingAssignmentsGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], GradingAssignmentsGroupByOutputType[P]> : Prisma.GetScalarType<T[P], GradingAssignmentsGroupByOutputType[P]>;
}>>;
export type GradingAssignmentsWhereInput = {
    AND?: Prisma.GradingAssignmentsWhereInput | Prisma.GradingAssignmentsWhereInput[];
    OR?: Prisma.GradingAssignmentsWhereInput[];
    NOT?: Prisma.GradingAssignmentsWhereInput | Prisma.GradingAssignmentsWhereInput[];
    id?: Prisma.UuidFilter<"GradingAssignments"> | string;
    attempt_id?: Prisma.UuidFilter<"GradingAssignments"> | string;
    grader_id?: Prisma.UuidFilter<"GradingAssignments"> | string;
    slot?: Prisma.IntFilter<"GradingAssignments"> | number;
    round?: Prisma.IntFilter<"GradingAssignments"> | number;
    status?: Prisma.EnumGradingAssignmentStatusFilter<"GradingAssignments"> | $Enums.GradingAssignmentStatus;
    assigned_by?: Prisma.UuidFilter<"GradingAssignments"> | string;
    assigned_at?: Prisma.DateTimeFilter<"GradingAssignments"> | Date | string;
    done_at?: Prisma.DateTimeNullableFilter<"GradingAssignments"> | Date | string | null;
    attempt_id_relation?: Prisma.XOR<Prisma.ExamAttemptsScalarRelationFilter, Prisma.ExamAttemptsWhereInput>;
    grader_id_relation?: Prisma.XOR<Prisma.LecturersScalarRelationFilter, Prisma.LecturersWhereInput>;
    assigned_by_relation?: Prisma.XOR<Prisma.UsersScalarRelationFilter, Prisma.UsersWhereInput>;
    essay_grades_assignment_id_rel?: Prisma.EssayGradesListRelationFilter;
};
export type GradingAssignmentsOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    attempt_id?: Prisma.SortOrder;
    grader_id?: Prisma.SortOrder;
    slot?: Prisma.SortOrder;
    round?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    assigned_by?: Prisma.SortOrder;
    assigned_at?: Prisma.SortOrder;
    done_at?: Prisma.SortOrderInput | Prisma.SortOrder;
    attempt_id_relation?: Prisma.ExamAttemptsOrderByWithRelationInput;
    grader_id_relation?: Prisma.LecturersOrderByWithRelationInput;
    assigned_by_relation?: Prisma.UsersOrderByWithRelationInput;
    essay_grades_assignment_id_rel?: Prisma.EssayGradesOrderByRelationAggregateInput;
};
export type GradingAssignmentsWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    attempt_id_round_slot?: Prisma.GradingAssignmentsAttempt_idRoundSlotCompoundUniqueInput;
    attempt_id_round_grader_id?: Prisma.GradingAssignmentsAttempt_idRoundGrader_idCompoundUniqueInput;
    AND?: Prisma.GradingAssignmentsWhereInput | Prisma.GradingAssignmentsWhereInput[];
    OR?: Prisma.GradingAssignmentsWhereInput[];
    NOT?: Prisma.GradingAssignmentsWhereInput | Prisma.GradingAssignmentsWhereInput[];
    attempt_id?: Prisma.UuidFilter<"GradingAssignments"> | string;
    grader_id?: Prisma.UuidFilter<"GradingAssignments"> | string;
    slot?: Prisma.IntFilter<"GradingAssignments"> | number;
    round?: Prisma.IntFilter<"GradingAssignments"> | number;
    status?: Prisma.EnumGradingAssignmentStatusFilter<"GradingAssignments"> | $Enums.GradingAssignmentStatus;
    assigned_by?: Prisma.UuidFilter<"GradingAssignments"> | string;
    assigned_at?: Prisma.DateTimeFilter<"GradingAssignments"> | Date | string;
    done_at?: Prisma.DateTimeNullableFilter<"GradingAssignments"> | Date | string | null;
    attempt_id_relation?: Prisma.XOR<Prisma.ExamAttemptsScalarRelationFilter, Prisma.ExamAttemptsWhereInput>;
    grader_id_relation?: Prisma.XOR<Prisma.LecturersScalarRelationFilter, Prisma.LecturersWhereInput>;
    assigned_by_relation?: Prisma.XOR<Prisma.UsersScalarRelationFilter, Prisma.UsersWhereInput>;
    essay_grades_assignment_id_rel?: Prisma.EssayGradesListRelationFilter;
}, "id" | "attempt_id_round_slot" | "attempt_id_round_grader_id">;
export type GradingAssignmentsOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    attempt_id?: Prisma.SortOrder;
    grader_id?: Prisma.SortOrder;
    slot?: Prisma.SortOrder;
    round?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    assigned_by?: Prisma.SortOrder;
    assigned_at?: Prisma.SortOrder;
    done_at?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.GradingAssignmentsCountOrderByAggregateInput;
    _avg?: Prisma.GradingAssignmentsAvgOrderByAggregateInput;
    _max?: Prisma.GradingAssignmentsMaxOrderByAggregateInput;
    _min?: Prisma.GradingAssignmentsMinOrderByAggregateInput;
    _sum?: Prisma.GradingAssignmentsSumOrderByAggregateInput;
};
export type GradingAssignmentsScalarWhereWithAggregatesInput = {
    AND?: Prisma.GradingAssignmentsScalarWhereWithAggregatesInput | Prisma.GradingAssignmentsScalarWhereWithAggregatesInput[];
    OR?: Prisma.GradingAssignmentsScalarWhereWithAggregatesInput[];
    NOT?: Prisma.GradingAssignmentsScalarWhereWithAggregatesInput | Prisma.GradingAssignmentsScalarWhereWithAggregatesInput[];
    id?: Prisma.UuidWithAggregatesFilter<"GradingAssignments"> | string;
    attempt_id?: Prisma.UuidWithAggregatesFilter<"GradingAssignments"> | string;
    grader_id?: Prisma.UuidWithAggregatesFilter<"GradingAssignments"> | string;
    slot?: Prisma.IntWithAggregatesFilter<"GradingAssignments"> | number;
    round?: Prisma.IntWithAggregatesFilter<"GradingAssignments"> | number;
    status?: Prisma.EnumGradingAssignmentStatusWithAggregatesFilter<"GradingAssignments"> | $Enums.GradingAssignmentStatus;
    assigned_by?: Prisma.UuidWithAggregatesFilter<"GradingAssignments"> | string;
    assigned_at?: Prisma.DateTimeWithAggregatesFilter<"GradingAssignments"> | Date | string;
    done_at?: Prisma.DateTimeNullableWithAggregatesFilter<"GradingAssignments"> | Date | string | null;
};
export type GradingAssignmentsCreateInput = {
    id?: string;
    slot: number;
    round: number;
    status: $Enums.GradingAssignmentStatus;
    assigned_at?: Date | string;
    done_at?: Date | string | null;
    attempt_id_relation: Prisma.ExamAttemptsCreateNestedOneWithoutGrading_assignments_attempt_id_relInput;
    grader_id_relation: Prisma.LecturersCreateNestedOneWithoutGrading_assignments_grader_id_relInput;
    assigned_by_relation: Prisma.UsersCreateNestedOneWithoutGrading_assignments_assigned_by_relInput;
    essay_grades_assignment_id_rel?: Prisma.EssayGradesCreateNestedManyWithoutAssignment_id_relationInput;
};
export type GradingAssignmentsUncheckedCreateInput = {
    id?: string;
    attempt_id: string;
    grader_id: string;
    slot: number;
    round: number;
    status: $Enums.GradingAssignmentStatus;
    assigned_by: string;
    assigned_at?: Date | string;
    done_at?: Date | string | null;
    essay_grades_assignment_id_rel?: Prisma.EssayGradesUncheckedCreateNestedManyWithoutAssignment_id_relationInput;
};
export type GradingAssignmentsUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    slot?: Prisma.IntFieldUpdateOperationsInput | number;
    round?: Prisma.IntFieldUpdateOperationsInput | number;
    status?: Prisma.EnumGradingAssignmentStatusFieldUpdateOperationsInput | $Enums.GradingAssignmentStatus;
    assigned_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    done_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    attempt_id_relation?: Prisma.ExamAttemptsUpdateOneRequiredWithoutGrading_assignments_attempt_id_relNestedInput;
    grader_id_relation?: Prisma.LecturersUpdateOneRequiredWithoutGrading_assignments_grader_id_relNestedInput;
    assigned_by_relation?: Prisma.UsersUpdateOneRequiredWithoutGrading_assignments_assigned_by_relNestedInput;
    essay_grades_assignment_id_rel?: Prisma.EssayGradesUpdateManyWithoutAssignment_id_relationNestedInput;
};
export type GradingAssignmentsUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    attempt_id?: Prisma.StringFieldUpdateOperationsInput | string;
    grader_id?: Prisma.StringFieldUpdateOperationsInput | string;
    slot?: Prisma.IntFieldUpdateOperationsInput | number;
    round?: Prisma.IntFieldUpdateOperationsInput | number;
    status?: Prisma.EnumGradingAssignmentStatusFieldUpdateOperationsInput | $Enums.GradingAssignmentStatus;
    assigned_by?: Prisma.StringFieldUpdateOperationsInput | string;
    assigned_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    done_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    essay_grades_assignment_id_rel?: Prisma.EssayGradesUncheckedUpdateManyWithoutAssignment_id_relationNestedInput;
};
export type GradingAssignmentsCreateManyInput = {
    id?: string;
    attempt_id: string;
    grader_id: string;
    slot: number;
    round: number;
    status: $Enums.GradingAssignmentStatus;
    assigned_by: string;
    assigned_at?: Date | string;
    done_at?: Date | string | null;
};
export type GradingAssignmentsUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    slot?: Prisma.IntFieldUpdateOperationsInput | number;
    round?: Prisma.IntFieldUpdateOperationsInput | number;
    status?: Prisma.EnumGradingAssignmentStatusFieldUpdateOperationsInput | $Enums.GradingAssignmentStatus;
    assigned_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    done_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type GradingAssignmentsUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    attempt_id?: Prisma.StringFieldUpdateOperationsInput | string;
    grader_id?: Prisma.StringFieldUpdateOperationsInput | string;
    slot?: Prisma.IntFieldUpdateOperationsInput | number;
    round?: Prisma.IntFieldUpdateOperationsInput | number;
    status?: Prisma.EnumGradingAssignmentStatusFieldUpdateOperationsInput | $Enums.GradingAssignmentStatus;
    assigned_by?: Prisma.StringFieldUpdateOperationsInput | string;
    assigned_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    done_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type GradingAssignmentsListRelationFilter = {
    every?: Prisma.GradingAssignmentsWhereInput;
    some?: Prisma.GradingAssignmentsWhereInput;
    none?: Prisma.GradingAssignmentsWhereInput;
};
export type GradingAssignmentsOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type GradingAssignmentsAttempt_idRoundSlotCompoundUniqueInput = {
    attempt_id: string;
    round: number;
    slot: number;
};
export type GradingAssignmentsAttempt_idRoundGrader_idCompoundUniqueInput = {
    attempt_id: string;
    round: number;
    grader_id: string;
};
export type GradingAssignmentsCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    attempt_id?: Prisma.SortOrder;
    grader_id?: Prisma.SortOrder;
    slot?: Prisma.SortOrder;
    round?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    assigned_by?: Prisma.SortOrder;
    assigned_at?: Prisma.SortOrder;
    done_at?: Prisma.SortOrder;
};
export type GradingAssignmentsAvgOrderByAggregateInput = {
    slot?: Prisma.SortOrder;
    round?: Prisma.SortOrder;
};
export type GradingAssignmentsMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    attempt_id?: Prisma.SortOrder;
    grader_id?: Prisma.SortOrder;
    slot?: Prisma.SortOrder;
    round?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    assigned_by?: Prisma.SortOrder;
    assigned_at?: Prisma.SortOrder;
    done_at?: Prisma.SortOrder;
};
export type GradingAssignmentsMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    attempt_id?: Prisma.SortOrder;
    grader_id?: Prisma.SortOrder;
    slot?: Prisma.SortOrder;
    round?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    assigned_by?: Prisma.SortOrder;
    assigned_at?: Prisma.SortOrder;
    done_at?: Prisma.SortOrder;
};
export type GradingAssignmentsSumOrderByAggregateInput = {
    slot?: Prisma.SortOrder;
    round?: Prisma.SortOrder;
};
export type GradingAssignmentsScalarRelationFilter = {
    is?: Prisma.GradingAssignmentsWhereInput;
    isNot?: Prisma.GradingAssignmentsWhereInput;
};
export type GradingAssignmentsCreateNestedManyWithoutAssigned_by_relationInput = {
    create?: Prisma.XOR<Prisma.GradingAssignmentsCreateWithoutAssigned_by_relationInput, Prisma.GradingAssignmentsUncheckedCreateWithoutAssigned_by_relationInput> | Prisma.GradingAssignmentsCreateWithoutAssigned_by_relationInput[] | Prisma.GradingAssignmentsUncheckedCreateWithoutAssigned_by_relationInput[];
    connectOrCreate?: Prisma.GradingAssignmentsCreateOrConnectWithoutAssigned_by_relationInput | Prisma.GradingAssignmentsCreateOrConnectWithoutAssigned_by_relationInput[];
    createMany?: Prisma.GradingAssignmentsCreateManyAssigned_by_relationInputEnvelope;
    connect?: Prisma.GradingAssignmentsWhereUniqueInput | Prisma.GradingAssignmentsWhereUniqueInput[];
};
export type GradingAssignmentsUncheckedCreateNestedManyWithoutAssigned_by_relationInput = {
    create?: Prisma.XOR<Prisma.GradingAssignmentsCreateWithoutAssigned_by_relationInput, Prisma.GradingAssignmentsUncheckedCreateWithoutAssigned_by_relationInput> | Prisma.GradingAssignmentsCreateWithoutAssigned_by_relationInput[] | Prisma.GradingAssignmentsUncheckedCreateWithoutAssigned_by_relationInput[];
    connectOrCreate?: Prisma.GradingAssignmentsCreateOrConnectWithoutAssigned_by_relationInput | Prisma.GradingAssignmentsCreateOrConnectWithoutAssigned_by_relationInput[];
    createMany?: Prisma.GradingAssignmentsCreateManyAssigned_by_relationInputEnvelope;
    connect?: Prisma.GradingAssignmentsWhereUniqueInput | Prisma.GradingAssignmentsWhereUniqueInput[];
};
export type GradingAssignmentsUpdateManyWithoutAssigned_by_relationNestedInput = {
    create?: Prisma.XOR<Prisma.GradingAssignmentsCreateWithoutAssigned_by_relationInput, Prisma.GradingAssignmentsUncheckedCreateWithoutAssigned_by_relationInput> | Prisma.GradingAssignmentsCreateWithoutAssigned_by_relationInput[] | Prisma.GradingAssignmentsUncheckedCreateWithoutAssigned_by_relationInput[];
    connectOrCreate?: Prisma.GradingAssignmentsCreateOrConnectWithoutAssigned_by_relationInput | Prisma.GradingAssignmentsCreateOrConnectWithoutAssigned_by_relationInput[];
    upsert?: Prisma.GradingAssignmentsUpsertWithWhereUniqueWithoutAssigned_by_relationInput | Prisma.GradingAssignmentsUpsertWithWhereUniqueWithoutAssigned_by_relationInput[];
    createMany?: Prisma.GradingAssignmentsCreateManyAssigned_by_relationInputEnvelope;
    set?: Prisma.GradingAssignmentsWhereUniqueInput | Prisma.GradingAssignmentsWhereUniqueInput[];
    disconnect?: Prisma.GradingAssignmentsWhereUniqueInput | Prisma.GradingAssignmentsWhereUniqueInput[];
    delete?: Prisma.GradingAssignmentsWhereUniqueInput | Prisma.GradingAssignmentsWhereUniqueInput[];
    connect?: Prisma.GradingAssignmentsWhereUniqueInput | Prisma.GradingAssignmentsWhereUniqueInput[];
    update?: Prisma.GradingAssignmentsUpdateWithWhereUniqueWithoutAssigned_by_relationInput | Prisma.GradingAssignmentsUpdateWithWhereUniqueWithoutAssigned_by_relationInput[];
    updateMany?: Prisma.GradingAssignmentsUpdateManyWithWhereWithoutAssigned_by_relationInput | Prisma.GradingAssignmentsUpdateManyWithWhereWithoutAssigned_by_relationInput[];
    deleteMany?: Prisma.GradingAssignmentsScalarWhereInput | Prisma.GradingAssignmentsScalarWhereInput[];
};
export type GradingAssignmentsUncheckedUpdateManyWithoutAssigned_by_relationNestedInput = {
    create?: Prisma.XOR<Prisma.GradingAssignmentsCreateWithoutAssigned_by_relationInput, Prisma.GradingAssignmentsUncheckedCreateWithoutAssigned_by_relationInput> | Prisma.GradingAssignmentsCreateWithoutAssigned_by_relationInput[] | Prisma.GradingAssignmentsUncheckedCreateWithoutAssigned_by_relationInput[];
    connectOrCreate?: Prisma.GradingAssignmentsCreateOrConnectWithoutAssigned_by_relationInput | Prisma.GradingAssignmentsCreateOrConnectWithoutAssigned_by_relationInput[];
    upsert?: Prisma.GradingAssignmentsUpsertWithWhereUniqueWithoutAssigned_by_relationInput | Prisma.GradingAssignmentsUpsertWithWhereUniqueWithoutAssigned_by_relationInput[];
    createMany?: Prisma.GradingAssignmentsCreateManyAssigned_by_relationInputEnvelope;
    set?: Prisma.GradingAssignmentsWhereUniqueInput | Prisma.GradingAssignmentsWhereUniqueInput[];
    disconnect?: Prisma.GradingAssignmentsWhereUniqueInput | Prisma.GradingAssignmentsWhereUniqueInput[];
    delete?: Prisma.GradingAssignmentsWhereUniqueInput | Prisma.GradingAssignmentsWhereUniqueInput[];
    connect?: Prisma.GradingAssignmentsWhereUniqueInput | Prisma.GradingAssignmentsWhereUniqueInput[];
    update?: Prisma.GradingAssignmentsUpdateWithWhereUniqueWithoutAssigned_by_relationInput | Prisma.GradingAssignmentsUpdateWithWhereUniqueWithoutAssigned_by_relationInput[];
    updateMany?: Prisma.GradingAssignmentsUpdateManyWithWhereWithoutAssigned_by_relationInput | Prisma.GradingAssignmentsUpdateManyWithWhereWithoutAssigned_by_relationInput[];
    deleteMany?: Prisma.GradingAssignmentsScalarWhereInput | Prisma.GradingAssignmentsScalarWhereInput[];
};
export type GradingAssignmentsCreateNestedManyWithoutGrader_id_relationInput = {
    create?: Prisma.XOR<Prisma.GradingAssignmentsCreateWithoutGrader_id_relationInput, Prisma.GradingAssignmentsUncheckedCreateWithoutGrader_id_relationInput> | Prisma.GradingAssignmentsCreateWithoutGrader_id_relationInput[] | Prisma.GradingAssignmentsUncheckedCreateWithoutGrader_id_relationInput[];
    connectOrCreate?: Prisma.GradingAssignmentsCreateOrConnectWithoutGrader_id_relationInput | Prisma.GradingAssignmentsCreateOrConnectWithoutGrader_id_relationInput[];
    createMany?: Prisma.GradingAssignmentsCreateManyGrader_id_relationInputEnvelope;
    connect?: Prisma.GradingAssignmentsWhereUniqueInput | Prisma.GradingAssignmentsWhereUniqueInput[];
};
export type GradingAssignmentsUncheckedCreateNestedManyWithoutGrader_id_relationInput = {
    create?: Prisma.XOR<Prisma.GradingAssignmentsCreateWithoutGrader_id_relationInput, Prisma.GradingAssignmentsUncheckedCreateWithoutGrader_id_relationInput> | Prisma.GradingAssignmentsCreateWithoutGrader_id_relationInput[] | Prisma.GradingAssignmentsUncheckedCreateWithoutGrader_id_relationInput[];
    connectOrCreate?: Prisma.GradingAssignmentsCreateOrConnectWithoutGrader_id_relationInput | Prisma.GradingAssignmentsCreateOrConnectWithoutGrader_id_relationInput[];
    createMany?: Prisma.GradingAssignmentsCreateManyGrader_id_relationInputEnvelope;
    connect?: Prisma.GradingAssignmentsWhereUniqueInput | Prisma.GradingAssignmentsWhereUniqueInput[];
};
export type GradingAssignmentsUpdateManyWithoutGrader_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.GradingAssignmentsCreateWithoutGrader_id_relationInput, Prisma.GradingAssignmentsUncheckedCreateWithoutGrader_id_relationInput> | Prisma.GradingAssignmentsCreateWithoutGrader_id_relationInput[] | Prisma.GradingAssignmentsUncheckedCreateWithoutGrader_id_relationInput[];
    connectOrCreate?: Prisma.GradingAssignmentsCreateOrConnectWithoutGrader_id_relationInput | Prisma.GradingAssignmentsCreateOrConnectWithoutGrader_id_relationInput[];
    upsert?: Prisma.GradingAssignmentsUpsertWithWhereUniqueWithoutGrader_id_relationInput | Prisma.GradingAssignmentsUpsertWithWhereUniqueWithoutGrader_id_relationInput[];
    createMany?: Prisma.GradingAssignmentsCreateManyGrader_id_relationInputEnvelope;
    set?: Prisma.GradingAssignmentsWhereUniqueInput | Prisma.GradingAssignmentsWhereUniqueInput[];
    disconnect?: Prisma.GradingAssignmentsWhereUniqueInput | Prisma.GradingAssignmentsWhereUniqueInput[];
    delete?: Prisma.GradingAssignmentsWhereUniqueInput | Prisma.GradingAssignmentsWhereUniqueInput[];
    connect?: Prisma.GradingAssignmentsWhereUniqueInput | Prisma.GradingAssignmentsWhereUniqueInput[];
    update?: Prisma.GradingAssignmentsUpdateWithWhereUniqueWithoutGrader_id_relationInput | Prisma.GradingAssignmentsUpdateWithWhereUniqueWithoutGrader_id_relationInput[];
    updateMany?: Prisma.GradingAssignmentsUpdateManyWithWhereWithoutGrader_id_relationInput | Prisma.GradingAssignmentsUpdateManyWithWhereWithoutGrader_id_relationInput[];
    deleteMany?: Prisma.GradingAssignmentsScalarWhereInput | Prisma.GradingAssignmentsScalarWhereInput[];
};
export type GradingAssignmentsUncheckedUpdateManyWithoutGrader_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.GradingAssignmentsCreateWithoutGrader_id_relationInput, Prisma.GradingAssignmentsUncheckedCreateWithoutGrader_id_relationInput> | Prisma.GradingAssignmentsCreateWithoutGrader_id_relationInput[] | Prisma.GradingAssignmentsUncheckedCreateWithoutGrader_id_relationInput[];
    connectOrCreate?: Prisma.GradingAssignmentsCreateOrConnectWithoutGrader_id_relationInput | Prisma.GradingAssignmentsCreateOrConnectWithoutGrader_id_relationInput[];
    upsert?: Prisma.GradingAssignmentsUpsertWithWhereUniqueWithoutGrader_id_relationInput | Prisma.GradingAssignmentsUpsertWithWhereUniqueWithoutGrader_id_relationInput[];
    createMany?: Prisma.GradingAssignmentsCreateManyGrader_id_relationInputEnvelope;
    set?: Prisma.GradingAssignmentsWhereUniqueInput | Prisma.GradingAssignmentsWhereUniqueInput[];
    disconnect?: Prisma.GradingAssignmentsWhereUniqueInput | Prisma.GradingAssignmentsWhereUniqueInput[];
    delete?: Prisma.GradingAssignmentsWhereUniqueInput | Prisma.GradingAssignmentsWhereUniqueInput[];
    connect?: Prisma.GradingAssignmentsWhereUniqueInput | Prisma.GradingAssignmentsWhereUniqueInput[];
    update?: Prisma.GradingAssignmentsUpdateWithWhereUniqueWithoutGrader_id_relationInput | Prisma.GradingAssignmentsUpdateWithWhereUniqueWithoutGrader_id_relationInput[];
    updateMany?: Prisma.GradingAssignmentsUpdateManyWithWhereWithoutGrader_id_relationInput | Prisma.GradingAssignmentsUpdateManyWithWhereWithoutGrader_id_relationInput[];
    deleteMany?: Prisma.GradingAssignmentsScalarWhereInput | Prisma.GradingAssignmentsScalarWhereInput[];
};
export type GradingAssignmentsCreateNestedManyWithoutAttempt_id_relationInput = {
    create?: Prisma.XOR<Prisma.GradingAssignmentsCreateWithoutAttempt_id_relationInput, Prisma.GradingAssignmentsUncheckedCreateWithoutAttempt_id_relationInput> | Prisma.GradingAssignmentsCreateWithoutAttempt_id_relationInput[] | Prisma.GradingAssignmentsUncheckedCreateWithoutAttempt_id_relationInput[];
    connectOrCreate?: Prisma.GradingAssignmentsCreateOrConnectWithoutAttempt_id_relationInput | Prisma.GradingAssignmentsCreateOrConnectWithoutAttempt_id_relationInput[];
    createMany?: Prisma.GradingAssignmentsCreateManyAttempt_id_relationInputEnvelope;
    connect?: Prisma.GradingAssignmentsWhereUniqueInput | Prisma.GradingAssignmentsWhereUniqueInput[];
};
export type GradingAssignmentsUncheckedCreateNestedManyWithoutAttempt_id_relationInput = {
    create?: Prisma.XOR<Prisma.GradingAssignmentsCreateWithoutAttempt_id_relationInput, Prisma.GradingAssignmentsUncheckedCreateWithoutAttempt_id_relationInput> | Prisma.GradingAssignmentsCreateWithoutAttempt_id_relationInput[] | Prisma.GradingAssignmentsUncheckedCreateWithoutAttempt_id_relationInput[];
    connectOrCreate?: Prisma.GradingAssignmentsCreateOrConnectWithoutAttempt_id_relationInput | Prisma.GradingAssignmentsCreateOrConnectWithoutAttempt_id_relationInput[];
    createMany?: Prisma.GradingAssignmentsCreateManyAttempt_id_relationInputEnvelope;
    connect?: Prisma.GradingAssignmentsWhereUniqueInput | Prisma.GradingAssignmentsWhereUniqueInput[];
};
export type GradingAssignmentsUpdateManyWithoutAttempt_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.GradingAssignmentsCreateWithoutAttempt_id_relationInput, Prisma.GradingAssignmentsUncheckedCreateWithoutAttempt_id_relationInput> | Prisma.GradingAssignmentsCreateWithoutAttempt_id_relationInput[] | Prisma.GradingAssignmentsUncheckedCreateWithoutAttempt_id_relationInput[];
    connectOrCreate?: Prisma.GradingAssignmentsCreateOrConnectWithoutAttempt_id_relationInput | Prisma.GradingAssignmentsCreateOrConnectWithoutAttempt_id_relationInput[];
    upsert?: Prisma.GradingAssignmentsUpsertWithWhereUniqueWithoutAttempt_id_relationInput | Prisma.GradingAssignmentsUpsertWithWhereUniqueWithoutAttempt_id_relationInput[];
    createMany?: Prisma.GradingAssignmentsCreateManyAttempt_id_relationInputEnvelope;
    set?: Prisma.GradingAssignmentsWhereUniqueInput | Prisma.GradingAssignmentsWhereUniqueInput[];
    disconnect?: Prisma.GradingAssignmentsWhereUniqueInput | Prisma.GradingAssignmentsWhereUniqueInput[];
    delete?: Prisma.GradingAssignmentsWhereUniqueInput | Prisma.GradingAssignmentsWhereUniqueInput[];
    connect?: Prisma.GradingAssignmentsWhereUniqueInput | Prisma.GradingAssignmentsWhereUniqueInput[];
    update?: Prisma.GradingAssignmentsUpdateWithWhereUniqueWithoutAttempt_id_relationInput | Prisma.GradingAssignmentsUpdateWithWhereUniqueWithoutAttempt_id_relationInput[];
    updateMany?: Prisma.GradingAssignmentsUpdateManyWithWhereWithoutAttempt_id_relationInput | Prisma.GradingAssignmentsUpdateManyWithWhereWithoutAttempt_id_relationInput[];
    deleteMany?: Prisma.GradingAssignmentsScalarWhereInput | Prisma.GradingAssignmentsScalarWhereInput[];
};
export type GradingAssignmentsUncheckedUpdateManyWithoutAttempt_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.GradingAssignmentsCreateWithoutAttempt_id_relationInput, Prisma.GradingAssignmentsUncheckedCreateWithoutAttempt_id_relationInput> | Prisma.GradingAssignmentsCreateWithoutAttempt_id_relationInput[] | Prisma.GradingAssignmentsUncheckedCreateWithoutAttempt_id_relationInput[];
    connectOrCreate?: Prisma.GradingAssignmentsCreateOrConnectWithoutAttempt_id_relationInput | Prisma.GradingAssignmentsCreateOrConnectWithoutAttempt_id_relationInput[];
    upsert?: Prisma.GradingAssignmentsUpsertWithWhereUniqueWithoutAttempt_id_relationInput | Prisma.GradingAssignmentsUpsertWithWhereUniqueWithoutAttempt_id_relationInput[];
    createMany?: Prisma.GradingAssignmentsCreateManyAttempt_id_relationInputEnvelope;
    set?: Prisma.GradingAssignmentsWhereUniqueInput | Prisma.GradingAssignmentsWhereUniqueInput[];
    disconnect?: Prisma.GradingAssignmentsWhereUniqueInput | Prisma.GradingAssignmentsWhereUniqueInput[];
    delete?: Prisma.GradingAssignmentsWhereUniqueInput | Prisma.GradingAssignmentsWhereUniqueInput[];
    connect?: Prisma.GradingAssignmentsWhereUniqueInput | Prisma.GradingAssignmentsWhereUniqueInput[];
    update?: Prisma.GradingAssignmentsUpdateWithWhereUniqueWithoutAttempt_id_relationInput | Prisma.GradingAssignmentsUpdateWithWhereUniqueWithoutAttempt_id_relationInput[];
    updateMany?: Prisma.GradingAssignmentsUpdateManyWithWhereWithoutAttempt_id_relationInput | Prisma.GradingAssignmentsUpdateManyWithWhereWithoutAttempt_id_relationInput[];
    deleteMany?: Prisma.GradingAssignmentsScalarWhereInput | Prisma.GradingAssignmentsScalarWhereInput[];
};
export type EnumGradingAssignmentStatusFieldUpdateOperationsInput = {
    set?: $Enums.GradingAssignmentStatus;
};
export type GradingAssignmentsCreateNestedOneWithoutEssay_grades_assignment_id_relInput = {
    create?: Prisma.XOR<Prisma.GradingAssignmentsCreateWithoutEssay_grades_assignment_id_relInput, Prisma.GradingAssignmentsUncheckedCreateWithoutEssay_grades_assignment_id_relInput>;
    connectOrCreate?: Prisma.GradingAssignmentsCreateOrConnectWithoutEssay_grades_assignment_id_relInput;
    connect?: Prisma.GradingAssignmentsWhereUniqueInput;
};
export type GradingAssignmentsUpdateOneRequiredWithoutEssay_grades_assignment_id_relNestedInput = {
    create?: Prisma.XOR<Prisma.GradingAssignmentsCreateWithoutEssay_grades_assignment_id_relInput, Prisma.GradingAssignmentsUncheckedCreateWithoutEssay_grades_assignment_id_relInput>;
    connectOrCreate?: Prisma.GradingAssignmentsCreateOrConnectWithoutEssay_grades_assignment_id_relInput;
    upsert?: Prisma.GradingAssignmentsUpsertWithoutEssay_grades_assignment_id_relInput;
    connect?: Prisma.GradingAssignmentsWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.GradingAssignmentsUpdateToOneWithWhereWithoutEssay_grades_assignment_id_relInput, Prisma.GradingAssignmentsUpdateWithoutEssay_grades_assignment_id_relInput>, Prisma.GradingAssignmentsUncheckedUpdateWithoutEssay_grades_assignment_id_relInput>;
};
export type GradingAssignmentsCreateWithoutAssigned_by_relationInput = {
    id?: string;
    slot: number;
    round: number;
    status: $Enums.GradingAssignmentStatus;
    assigned_at?: Date | string;
    done_at?: Date | string | null;
    attempt_id_relation: Prisma.ExamAttemptsCreateNestedOneWithoutGrading_assignments_attempt_id_relInput;
    grader_id_relation: Prisma.LecturersCreateNestedOneWithoutGrading_assignments_grader_id_relInput;
    essay_grades_assignment_id_rel?: Prisma.EssayGradesCreateNestedManyWithoutAssignment_id_relationInput;
};
export type GradingAssignmentsUncheckedCreateWithoutAssigned_by_relationInput = {
    id?: string;
    attempt_id: string;
    grader_id: string;
    slot: number;
    round: number;
    status: $Enums.GradingAssignmentStatus;
    assigned_at?: Date | string;
    done_at?: Date | string | null;
    essay_grades_assignment_id_rel?: Prisma.EssayGradesUncheckedCreateNestedManyWithoutAssignment_id_relationInput;
};
export type GradingAssignmentsCreateOrConnectWithoutAssigned_by_relationInput = {
    where: Prisma.GradingAssignmentsWhereUniqueInput;
    create: Prisma.XOR<Prisma.GradingAssignmentsCreateWithoutAssigned_by_relationInput, Prisma.GradingAssignmentsUncheckedCreateWithoutAssigned_by_relationInput>;
};
export type GradingAssignmentsCreateManyAssigned_by_relationInputEnvelope = {
    data: Prisma.GradingAssignmentsCreateManyAssigned_by_relationInput | Prisma.GradingAssignmentsCreateManyAssigned_by_relationInput[];
    skipDuplicates?: boolean;
};
export type GradingAssignmentsUpsertWithWhereUniqueWithoutAssigned_by_relationInput = {
    where: Prisma.GradingAssignmentsWhereUniqueInput;
    update: Prisma.XOR<Prisma.GradingAssignmentsUpdateWithoutAssigned_by_relationInput, Prisma.GradingAssignmentsUncheckedUpdateWithoutAssigned_by_relationInput>;
    create: Prisma.XOR<Prisma.GradingAssignmentsCreateWithoutAssigned_by_relationInput, Prisma.GradingAssignmentsUncheckedCreateWithoutAssigned_by_relationInput>;
};
export type GradingAssignmentsUpdateWithWhereUniqueWithoutAssigned_by_relationInput = {
    where: Prisma.GradingAssignmentsWhereUniqueInput;
    data: Prisma.XOR<Prisma.GradingAssignmentsUpdateWithoutAssigned_by_relationInput, Prisma.GradingAssignmentsUncheckedUpdateWithoutAssigned_by_relationInput>;
};
export type GradingAssignmentsUpdateManyWithWhereWithoutAssigned_by_relationInput = {
    where: Prisma.GradingAssignmentsScalarWhereInput;
    data: Prisma.XOR<Prisma.GradingAssignmentsUpdateManyMutationInput, Prisma.GradingAssignmentsUncheckedUpdateManyWithoutAssigned_by_relationInput>;
};
export type GradingAssignmentsScalarWhereInput = {
    AND?: Prisma.GradingAssignmentsScalarWhereInput | Prisma.GradingAssignmentsScalarWhereInput[];
    OR?: Prisma.GradingAssignmentsScalarWhereInput[];
    NOT?: Prisma.GradingAssignmentsScalarWhereInput | Prisma.GradingAssignmentsScalarWhereInput[];
    id?: Prisma.UuidFilter<"GradingAssignments"> | string;
    attempt_id?: Prisma.UuidFilter<"GradingAssignments"> | string;
    grader_id?: Prisma.UuidFilter<"GradingAssignments"> | string;
    slot?: Prisma.IntFilter<"GradingAssignments"> | number;
    round?: Prisma.IntFilter<"GradingAssignments"> | number;
    status?: Prisma.EnumGradingAssignmentStatusFilter<"GradingAssignments"> | $Enums.GradingAssignmentStatus;
    assigned_by?: Prisma.UuidFilter<"GradingAssignments"> | string;
    assigned_at?: Prisma.DateTimeFilter<"GradingAssignments"> | Date | string;
    done_at?: Prisma.DateTimeNullableFilter<"GradingAssignments"> | Date | string | null;
};
export type GradingAssignmentsCreateWithoutGrader_id_relationInput = {
    id?: string;
    slot: number;
    round: number;
    status: $Enums.GradingAssignmentStatus;
    assigned_at?: Date | string;
    done_at?: Date | string | null;
    attempt_id_relation: Prisma.ExamAttemptsCreateNestedOneWithoutGrading_assignments_attempt_id_relInput;
    assigned_by_relation: Prisma.UsersCreateNestedOneWithoutGrading_assignments_assigned_by_relInput;
    essay_grades_assignment_id_rel?: Prisma.EssayGradesCreateNestedManyWithoutAssignment_id_relationInput;
};
export type GradingAssignmentsUncheckedCreateWithoutGrader_id_relationInput = {
    id?: string;
    attempt_id: string;
    slot: number;
    round: number;
    status: $Enums.GradingAssignmentStatus;
    assigned_by: string;
    assigned_at?: Date | string;
    done_at?: Date | string | null;
    essay_grades_assignment_id_rel?: Prisma.EssayGradesUncheckedCreateNestedManyWithoutAssignment_id_relationInput;
};
export type GradingAssignmentsCreateOrConnectWithoutGrader_id_relationInput = {
    where: Prisma.GradingAssignmentsWhereUniqueInput;
    create: Prisma.XOR<Prisma.GradingAssignmentsCreateWithoutGrader_id_relationInput, Prisma.GradingAssignmentsUncheckedCreateWithoutGrader_id_relationInput>;
};
export type GradingAssignmentsCreateManyGrader_id_relationInputEnvelope = {
    data: Prisma.GradingAssignmentsCreateManyGrader_id_relationInput | Prisma.GradingAssignmentsCreateManyGrader_id_relationInput[];
    skipDuplicates?: boolean;
};
export type GradingAssignmentsUpsertWithWhereUniqueWithoutGrader_id_relationInput = {
    where: Prisma.GradingAssignmentsWhereUniqueInput;
    update: Prisma.XOR<Prisma.GradingAssignmentsUpdateWithoutGrader_id_relationInput, Prisma.GradingAssignmentsUncheckedUpdateWithoutGrader_id_relationInput>;
    create: Prisma.XOR<Prisma.GradingAssignmentsCreateWithoutGrader_id_relationInput, Prisma.GradingAssignmentsUncheckedCreateWithoutGrader_id_relationInput>;
};
export type GradingAssignmentsUpdateWithWhereUniqueWithoutGrader_id_relationInput = {
    where: Prisma.GradingAssignmentsWhereUniqueInput;
    data: Prisma.XOR<Prisma.GradingAssignmentsUpdateWithoutGrader_id_relationInput, Prisma.GradingAssignmentsUncheckedUpdateWithoutGrader_id_relationInput>;
};
export type GradingAssignmentsUpdateManyWithWhereWithoutGrader_id_relationInput = {
    where: Prisma.GradingAssignmentsScalarWhereInput;
    data: Prisma.XOR<Prisma.GradingAssignmentsUpdateManyMutationInput, Prisma.GradingAssignmentsUncheckedUpdateManyWithoutGrader_id_relationInput>;
};
export type GradingAssignmentsCreateWithoutAttempt_id_relationInput = {
    id?: string;
    slot: number;
    round: number;
    status: $Enums.GradingAssignmentStatus;
    assigned_at?: Date | string;
    done_at?: Date | string | null;
    grader_id_relation: Prisma.LecturersCreateNestedOneWithoutGrading_assignments_grader_id_relInput;
    assigned_by_relation: Prisma.UsersCreateNestedOneWithoutGrading_assignments_assigned_by_relInput;
    essay_grades_assignment_id_rel?: Prisma.EssayGradesCreateNestedManyWithoutAssignment_id_relationInput;
};
export type GradingAssignmentsUncheckedCreateWithoutAttempt_id_relationInput = {
    id?: string;
    grader_id: string;
    slot: number;
    round: number;
    status: $Enums.GradingAssignmentStatus;
    assigned_by: string;
    assigned_at?: Date | string;
    done_at?: Date | string | null;
    essay_grades_assignment_id_rel?: Prisma.EssayGradesUncheckedCreateNestedManyWithoutAssignment_id_relationInput;
};
export type GradingAssignmentsCreateOrConnectWithoutAttempt_id_relationInput = {
    where: Prisma.GradingAssignmentsWhereUniqueInput;
    create: Prisma.XOR<Prisma.GradingAssignmentsCreateWithoutAttempt_id_relationInput, Prisma.GradingAssignmentsUncheckedCreateWithoutAttempt_id_relationInput>;
};
export type GradingAssignmentsCreateManyAttempt_id_relationInputEnvelope = {
    data: Prisma.GradingAssignmentsCreateManyAttempt_id_relationInput | Prisma.GradingAssignmentsCreateManyAttempt_id_relationInput[];
    skipDuplicates?: boolean;
};
export type GradingAssignmentsUpsertWithWhereUniqueWithoutAttempt_id_relationInput = {
    where: Prisma.GradingAssignmentsWhereUniqueInput;
    update: Prisma.XOR<Prisma.GradingAssignmentsUpdateWithoutAttempt_id_relationInput, Prisma.GradingAssignmentsUncheckedUpdateWithoutAttempt_id_relationInput>;
    create: Prisma.XOR<Prisma.GradingAssignmentsCreateWithoutAttempt_id_relationInput, Prisma.GradingAssignmentsUncheckedCreateWithoutAttempt_id_relationInput>;
};
export type GradingAssignmentsUpdateWithWhereUniqueWithoutAttempt_id_relationInput = {
    where: Prisma.GradingAssignmentsWhereUniqueInput;
    data: Prisma.XOR<Prisma.GradingAssignmentsUpdateWithoutAttempt_id_relationInput, Prisma.GradingAssignmentsUncheckedUpdateWithoutAttempt_id_relationInput>;
};
export type GradingAssignmentsUpdateManyWithWhereWithoutAttempt_id_relationInput = {
    where: Prisma.GradingAssignmentsScalarWhereInput;
    data: Prisma.XOR<Prisma.GradingAssignmentsUpdateManyMutationInput, Prisma.GradingAssignmentsUncheckedUpdateManyWithoutAttempt_id_relationInput>;
};
export type GradingAssignmentsCreateWithoutEssay_grades_assignment_id_relInput = {
    id?: string;
    slot: number;
    round: number;
    status: $Enums.GradingAssignmentStatus;
    assigned_at?: Date | string;
    done_at?: Date | string | null;
    attempt_id_relation: Prisma.ExamAttemptsCreateNestedOneWithoutGrading_assignments_attempt_id_relInput;
    grader_id_relation: Prisma.LecturersCreateNestedOneWithoutGrading_assignments_grader_id_relInput;
    assigned_by_relation: Prisma.UsersCreateNestedOneWithoutGrading_assignments_assigned_by_relInput;
};
export type GradingAssignmentsUncheckedCreateWithoutEssay_grades_assignment_id_relInput = {
    id?: string;
    attempt_id: string;
    grader_id: string;
    slot: number;
    round: number;
    status: $Enums.GradingAssignmentStatus;
    assigned_by: string;
    assigned_at?: Date | string;
    done_at?: Date | string | null;
};
export type GradingAssignmentsCreateOrConnectWithoutEssay_grades_assignment_id_relInput = {
    where: Prisma.GradingAssignmentsWhereUniqueInput;
    create: Prisma.XOR<Prisma.GradingAssignmentsCreateWithoutEssay_grades_assignment_id_relInput, Prisma.GradingAssignmentsUncheckedCreateWithoutEssay_grades_assignment_id_relInput>;
};
export type GradingAssignmentsUpsertWithoutEssay_grades_assignment_id_relInput = {
    update: Prisma.XOR<Prisma.GradingAssignmentsUpdateWithoutEssay_grades_assignment_id_relInput, Prisma.GradingAssignmentsUncheckedUpdateWithoutEssay_grades_assignment_id_relInput>;
    create: Prisma.XOR<Prisma.GradingAssignmentsCreateWithoutEssay_grades_assignment_id_relInput, Prisma.GradingAssignmentsUncheckedCreateWithoutEssay_grades_assignment_id_relInput>;
    where?: Prisma.GradingAssignmentsWhereInput;
};
export type GradingAssignmentsUpdateToOneWithWhereWithoutEssay_grades_assignment_id_relInput = {
    where?: Prisma.GradingAssignmentsWhereInput;
    data: Prisma.XOR<Prisma.GradingAssignmentsUpdateWithoutEssay_grades_assignment_id_relInput, Prisma.GradingAssignmentsUncheckedUpdateWithoutEssay_grades_assignment_id_relInput>;
};
export type GradingAssignmentsUpdateWithoutEssay_grades_assignment_id_relInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    slot?: Prisma.IntFieldUpdateOperationsInput | number;
    round?: Prisma.IntFieldUpdateOperationsInput | number;
    status?: Prisma.EnumGradingAssignmentStatusFieldUpdateOperationsInput | $Enums.GradingAssignmentStatus;
    assigned_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    done_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    attempt_id_relation?: Prisma.ExamAttemptsUpdateOneRequiredWithoutGrading_assignments_attempt_id_relNestedInput;
    grader_id_relation?: Prisma.LecturersUpdateOneRequiredWithoutGrading_assignments_grader_id_relNestedInput;
    assigned_by_relation?: Prisma.UsersUpdateOneRequiredWithoutGrading_assignments_assigned_by_relNestedInput;
};
export type GradingAssignmentsUncheckedUpdateWithoutEssay_grades_assignment_id_relInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    attempt_id?: Prisma.StringFieldUpdateOperationsInput | string;
    grader_id?: Prisma.StringFieldUpdateOperationsInput | string;
    slot?: Prisma.IntFieldUpdateOperationsInput | number;
    round?: Prisma.IntFieldUpdateOperationsInput | number;
    status?: Prisma.EnumGradingAssignmentStatusFieldUpdateOperationsInput | $Enums.GradingAssignmentStatus;
    assigned_by?: Prisma.StringFieldUpdateOperationsInput | string;
    assigned_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    done_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type GradingAssignmentsCreateManyAssigned_by_relationInput = {
    id?: string;
    attempt_id: string;
    grader_id: string;
    slot: number;
    round: number;
    status: $Enums.GradingAssignmentStatus;
    assigned_at?: Date | string;
    done_at?: Date | string | null;
};
export type GradingAssignmentsUpdateWithoutAssigned_by_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    slot?: Prisma.IntFieldUpdateOperationsInput | number;
    round?: Prisma.IntFieldUpdateOperationsInput | number;
    status?: Prisma.EnumGradingAssignmentStatusFieldUpdateOperationsInput | $Enums.GradingAssignmentStatus;
    assigned_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    done_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    attempt_id_relation?: Prisma.ExamAttemptsUpdateOneRequiredWithoutGrading_assignments_attempt_id_relNestedInput;
    grader_id_relation?: Prisma.LecturersUpdateOneRequiredWithoutGrading_assignments_grader_id_relNestedInput;
    essay_grades_assignment_id_rel?: Prisma.EssayGradesUpdateManyWithoutAssignment_id_relationNestedInput;
};
export type GradingAssignmentsUncheckedUpdateWithoutAssigned_by_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    attempt_id?: Prisma.StringFieldUpdateOperationsInput | string;
    grader_id?: Prisma.StringFieldUpdateOperationsInput | string;
    slot?: Prisma.IntFieldUpdateOperationsInput | number;
    round?: Prisma.IntFieldUpdateOperationsInput | number;
    status?: Prisma.EnumGradingAssignmentStatusFieldUpdateOperationsInput | $Enums.GradingAssignmentStatus;
    assigned_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    done_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    essay_grades_assignment_id_rel?: Prisma.EssayGradesUncheckedUpdateManyWithoutAssignment_id_relationNestedInput;
};
export type GradingAssignmentsUncheckedUpdateManyWithoutAssigned_by_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    attempt_id?: Prisma.StringFieldUpdateOperationsInput | string;
    grader_id?: Prisma.StringFieldUpdateOperationsInput | string;
    slot?: Prisma.IntFieldUpdateOperationsInput | number;
    round?: Prisma.IntFieldUpdateOperationsInput | number;
    status?: Prisma.EnumGradingAssignmentStatusFieldUpdateOperationsInput | $Enums.GradingAssignmentStatus;
    assigned_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    done_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type GradingAssignmentsCreateManyGrader_id_relationInput = {
    id?: string;
    attempt_id: string;
    slot: number;
    round: number;
    status: $Enums.GradingAssignmentStatus;
    assigned_by: string;
    assigned_at?: Date | string;
    done_at?: Date | string | null;
};
export type GradingAssignmentsUpdateWithoutGrader_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    slot?: Prisma.IntFieldUpdateOperationsInput | number;
    round?: Prisma.IntFieldUpdateOperationsInput | number;
    status?: Prisma.EnumGradingAssignmentStatusFieldUpdateOperationsInput | $Enums.GradingAssignmentStatus;
    assigned_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    done_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    attempt_id_relation?: Prisma.ExamAttemptsUpdateOneRequiredWithoutGrading_assignments_attempt_id_relNestedInput;
    assigned_by_relation?: Prisma.UsersUpdateOneRequiredWithoutGrading_assignments_assigned_by_relNestedInput;
    essay_grades_assignment_id_rel?: Prisma.EssayGradesUpdateManyWithoutAssignment_id_relationNestedInput;
};
export type GradingAssignmentsUncheckedUpdateWithoutGrader_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    attempt_id?: Prisma.StringFieldUpdateOperationsInput | string;
    slot?: Prisma.IntFieldUpdateOperationsInput | number;
    round?: Prisma.IntFieldUpdateOperationsInput | number;
    status?: Prisma.EnumGradingAssignmentStatusFieldUpdateOperationsInput | $Enums.GradingAssignmentStatus;
    assigned_by?: Prisma.StringFieldUpdateOperationsInput | string;
    assigned_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    done_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    essay_grades_assignment_id_rel?: Prisma.EssayGradesUncheckedUpdateManyWithoutAssignment_id_relationNestedInput;
};
export type GradingAssignmentsUncheckedUpdateManyWithoutGrader_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    attempt_id?: Prisma.StringFieldUpdateOperationsInput | string;
    slot?: Prisma.IntFieldUpdateOperationsInput | number;
    round?: Prisma.IntFieldUpdateOperationsInput | number;
    status?: Prisma.EnumGradingAssignmentStatusFieldUpdateOperationsInput | $Enums.GradingAssignmentStatus;
    assigned_by?: Prisma.StringFieldUpdateOperationsInput | string;
    assigned_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    done_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type GradingAssignmentsCreateManyAttempt_id_relationInput = {
    id?: string;
    grader_id: string;
    slot: number;
    round: number;
    status: $Enums.GradingAssignmentStatus;
    assigned_by: string;
    assigned_at?: Date | string;
    done_at?: Date | string | null;
};
export type GradingAssignmentsUpdateWithoutAttempt_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    slot?: Prisma.IntFieldUpdateOperationsInput | number;
    round?: Prisma.IntFieldUpdateOperationsInput | number;
    status?: Prisma.EnumGradingAssignmentStatusFieldUpdateOperationsInput | $Enums.GradingAssignmentStatus;
    assigned_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    done_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    grader_id_relation?: Prisma.LecturersUpdateOneRequiredWithoutGrading_assignments_grader_id_relNestedInput;
    assigned_by_relation?: Prisma.UsersUpdateOneRequiredWithoutGrading_assignments_assigned_by_relNestedInput;
    essay_grades_assignment_id_rel?: Prisma.EssayGradesUpdateManyWithoutAssignment_id_relationNestedInput;
};
export type GradingAssignmentsUncheckedUpdateWithoutAttempt_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    grader_id?: Prisma.StringFieldUpdateOperationsInput | string;
    slot?: Prisma.IntFieldUpdateOperationsInput | number;
    round?: Prisma.IntFieldUpdateOperationsInput | number;
    status?: Prisma.EnumGradingAssignmentStatusFieldUpdateOperationsInput | $Enums.GradingAssignmentStatus;
    assigned_by?: Prisma.StringFieldUpdateOperationsInput | string;
    assigned_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    done_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    essay_grades_assignment_id_rel?: Prisma.EssayGradesUncheckedUpdateManyWithoutAssignment_id_relationNestedInput;
};
export type GradingAssignmentsUncheckedUpdateManyWithoutAttempt_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    grader_id?: Prisma.StringFieldUpdateOperationsInput | string;
    slot?: Prisma.IntFieldUpdateOperationsInput | number;
    round?: Prisma.IntFieldUpdateOperationsInput | number;
    status?: Prisma.EnumGradingAssignmentStatusFieldUpdateOperationsInput | $Enums.GradingAssignmentStatus;
    assigned_by?: Prisma.StringFieldUpdateOperationsInput | string;
    assigned_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    done_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type GradingAssignmentsCountOutputType = {
    essay_grades_assignment_id_rel: number;
};
export type GradingAssignmentsCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    essay_grades_assignment_id_rel?: boolean | GradingAssignmentsCountOutputTypeCountEssay_grades_assignment_id_relArgs;
};
export type GradingAssignmentsCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GradingAssignmentsCountOutputTypeSelect<ExtArgs> | null;
};
export type GradingAssignmentsCountOutputTypeCountEssay_grades_assignment_id_relArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.EssayGradesWhereInput;
};
export type GradingAssignmentsSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    attempt_id?: boolean;
    grader_id?: boolean;
    slot?: boolean;
    round?: boolean;
    status?: boolean;
    assigned_by?: boolean;
    assigned_at?: boolean;
    done_at?: boolean;
    attempt_id_relation?: boolean | Prisma.ExamAttemptsDefaultArgs<ExtArgs>;
    grader_id_relation?: boolean | Prisma.LecturersDefaultArgs<ExtArgs>;
    assigned_by_relation?: boolean | Prisma.UsersDefaultArgs<ExtArgs>;
    essay_grades_assignment_id_rel?: boolean | Prisma.GradingAssignments$essay_grades_assignment_id_relArgs<ExtArgs>;
    _count?: boolean | Prisma.GradingAssignmentsCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["gradingAssignments"]>;
export type GradingAssignmentsSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    attempt_id?: boolean;
    grader_id?: boolean;
    slot?: boolean;
    round?: boolean;
    status?: boolean;
    assigned_by?: boolean;
    assigned_at?: boolean;
    done_at?: boolean;
    attempt_id_relation?: boolean | Prisma.ExamAttemptsDefaultArgs<ExtArgs>;
    grader_id_relation?: boolean | Prisma.LecturersDefaultArgs<ExtArgs>;
    assigned_by_relation?: boolean | Prisma.UsersDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["gradingAssignments"]>;
export type GradingAssignmentsSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    attempt_id?: boolean;
    grader_id?: boolean;
    slot?: boolean;
    round?: boolean;
    status?: boolean;
    assigned_by?: boolean;
    assigned_at?: boolean;
    done_at?: boolean;
    attempt_id_relation?: boolean | Prisma.ExamAttemptsDefaultArgs<ExtArgs>;
    grader_id_relation?: boolean | Prisma.LecturersDefaultArgs<ExtArgs>;
    assigned_by_relation?: boolean | Prisma.UsersDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["gradingAssignments"]>;
export type GradingAssignmentsSelectScalar = {
    id?: boolean;
    attempt_id?: boolean;
    grader_id?: boolean;
    slot?: boolean;
    round?: boolean;
    status?: boolean;
    assigned_by?: boolean;
    assigned_at?: boolean;
    done_at?: boolean;
};
export type GradingAssignmentsOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "attempt_id" | "grader_id" | "slot" | "round" | "status" | "assigned_by" | "assigned_at" | "done_at", ExtArgs["result"]["gradingAssignments"]>;
export type GradingAssignmentsInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    attempt_id_relation?: boolean | Prisma.ExamAttemptsDefaultArgs<ExtArgs>;
    grader_id_relation?: boolean | Prisma.LecturersDefaultArgs<ExtArgs>;
    assigned_by_relation?: boolean | Prisma.UsersDefaultArgs<ExtArgs>;
    essay_grades_assignment_id_rel?: boolean | Prisma.GradingAssignments$essay_grades_assignment_id_relArgs<ExtArgs>;
    _count?: boolean | Prisma.GradingAssignmentsCountOutputTypeDefaultArgs<ExtArgs>;
};
export type GradingAssignmentsIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    attempt_id_relation?: boolean | Prisma.ExamAttemptsDefaultArgs<ExtArgs>;
    grader_id_relation?: boolean | Prisma.LecturersDefaultArgs<ExtArgs>;
    assigned_by_relation?: boolean | Prisma.UsersDefaultArgs<ExtArgs>;
};
export type GradingAssignmentsIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    attempt_id_relation?: boolean | Prisma.ExamAttemptsDefaultArgs<ExtArgs>;
    grader_id_relation?: boolean | Prisma.LecturersDefaultArgs<ExtArgs>;
    assigned_by_relation?: boolean | Prisma.UsersDefaultArgs<ExtArgs>;
};
export type $GradingAssignmentsPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "GradingAssignments";
    objects: {
        attempt_id_relation: Prisma.$ExamAttemptsPayload<ExtArgs>;
        grader_id_relation: Prisma.$LecturersPayload<ExtArgs>;
        assigned_by_relation: Prisma.$UsersPayload<ExtArgs>;
        essay_grades_assignment_id_rel: Prisma.$EssayGradesPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        attempt_id: string;
        grader_id: string;
        slot: number;
        round: number;
        status: $Enums.GradingAssignmentStatus;
        assigned_by: string;
        assigned_at: Date;
        done_at: Date | null;
    }, ExtArgs["result"]["gradingAssignments"]>;
    composites: {};
};
export type GradingAssignmentsGetPayload<S extends boolean | null | undefined | GradingAssignmentsDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$GradingAssignmentsPayload, S>;
export type GradingAssignmentsCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<GradingAssignmentsFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: GradingAssignmentsCountAggregateInputType | true;
};
export interface GradingAssignmentsDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['GradingAssignments'];
        meta: {
            name: 'GradingAssignments';
        };
    };
    findUnique<T extends GradingAssignmentsFindUniqueArgs>(args: Prisma.SelectSubset<T, GradingAssignmentsFindUniqueArgs<ExtArgs>>): Prisma.Prisma__GradingAssignmentsClient<runtime.Types.Result.GetResult<Prisma.$GradingAssignmentsPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends GradingAssignmentsFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, GradingAssignmentsFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__GradingAssignmentsClient<runtime.Types.Result.GetResult<Prisma.$GradingAssignmentsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends GradingAssignmentsFindFirstArgs>(args?: Prisma.SelectSubset<T, GradingAssignmentsFindFirstArgs<ExtArgs>>): Prisma.Prisma__GradingAssignmentsClient<runtime.Types.Result.GetResult<Prisma.$GradingAssignmentsPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends GradingAssignmentsFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, GradingAssignmentsFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__GradingAssignmentsClient<runtime.Types.Result.GetResult<Prisma.$GradingAssignmentsPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends GradingAssignmentsFindManyArgs>(args?: Prisma.SelectSubset<T, GradingAssignmentsFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$GradingAssignmentsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends GradingAssignmentsCreateArgs>(args: Prisma.SelectSubset<T, GradingAssignmentsCreateArgs<ExtArgs>>): Prisma.Prisma__GradingAssignmentsClient<runtime.Types.Result.GetResult<Prisma.$GradingAssignmentsPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends GradingAssignmentsCreateManyArgs>(args?: Prisma.SelectSubset<T, GradingAssignmentsCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends GradingAssignmentsCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, GradingAssignmentsCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$GradingAssignmentsPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends GradingAssignmentsDeleteArgs>(args: Prisma.SelectSubset<T, GradingAssignmentsDeleteArgs<ExtArgs>>): Prisma.Prisma__GradingAssignmentsClient<runtime.Types.Result.GetResult<Prisma.$GradingAssignmentsPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends GradingAssignmentsUpdateArgs>(args: Prisma.SelectSubset<T, GradingAssignmentsUpdateArgs<ExtArgs>>): Prisma.Prisma__GradingAssignmentsClient<runtime.Types.Result.GetResult<Prisma.$GradingAssignmentsPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends GradingAssignmentsDeleteManyArgs>(args?: Prisma.SelectSubset<T, GradingAssignmentsDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends GradingAssignmentsUpdateManyArgs>(args: Prisma.SelectSubset<T, GradingAssignmentsUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends GradingAssignmentsUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, GradingAssignmentsUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$GradingAssignmentsPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends GradingAssignmentsUpsertArgs>(args: Prisma.SelectSubset<T, GradingAssignmentsUpsertArgs<ExtArgs>>): Prisma.Prisma__GradingAssignmentsClient<runtime.Types.Result.GetResult<Prisma.$GradingAssignmentsPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends GradingAssignmentsCountArgs>(args?: Prisma.Subset<T, GradingAssignmentsCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], GradingAssignmentsCountAggregateOutputType> : number>;
    aggregate<T extends GradingAssignmentsAggregateArgs>(args: Prisma.Subset<T, GradingAssignmentsAggregateArgs>): Prisma.PrismaPromise<GetGradingAssignmentsAggregateType<T>>;
    groupBy<T extends GradingAssignmentsGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: GradingAssignmentsGroupByArgs['orderBy'];
    } : {
        orderBy?: GradingAssignmentsGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, GradingAssignmentsGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetGradingAssignmentsGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: GradingAssignmentsFieldRefs;
}
export interface Prisma__GradingAssignmentsClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    attempt_id_relation<T extends Prisma.ExamAttemptsDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.ExamAttemptsDefaultArgs<ExtArgs>>): Prisma.Prisma__ExamAttemptsClient<runtime.Types.Result.GetResult<Prisma.$ExamAttemptsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    grader_id_relation<T extends Prisma.LecturersDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.LecturersDefaultArgs<ExtArgs>>): Prisma.Prisma__LecturersClient<runtime.Types.Result.GetResult<Prisma.$LecturersPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    assigned_by_relation<T extends Prisma.UsersDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.UsersDefaultArgs<ExtArgs>>): Prisma.Prisma__UsersClient<runtime.Types.Result.GetResult<Prisma.$UsersPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    essay_grades_assignment_id_rel<T extends Prisma.GradingAssignments$essay_grades_assignment_id_relArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.GradingAssignments$essay_grades_assignment_id_relArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$EssayGradesPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface GradingAssignmentsFieldRefs {
    readonly id: Prisma.FieldRef<"GradingAssignments", 'String'>;
    readonly attempt_id: Prisma.FieldRef<"GradingAssignments", 'String'>;
    readonly grader_id: Prisma.FieldRef<"GradingAssignments", 'String'>;
    readonly slot: Prisma.FieldRef<"GradingAssignments", 'Int'>;
    readonly round: Prisma.FieldRef<"GradingAssignments", 'Int'>;
    readonly status: Prisma.FieldRef<"GradingAssignments", 'GradingAssignmentStatus'>;
    readonly assigned_by: Prisma.FieldRef<"GradingAssignments", 'String'>;
    readonly assigned_at: Prisma.FieldRef<"GradingAssignments", 'DateTime'>;
    readonly done_at: Prisma.FieldRef<"GradingAssignments", 'DateTime'>;
}
export type GradingAssignmentsFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GradingAssignmentsSelect<ExtArgs> | null;
    omit?: Prisma.GradingAssignmentsOmit<ExtArgs> | null;
    include?: Prisma.GradingAssignmentsInclude<ExtArgs> | null;
    where: Prisma.GradingAssignmentsWhereUniqueInput;
};
export type GradingAssignmentsFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GradingAssignmentsSelect<ExtArgs> | null;
    omit?: Prisma.GradingAssignmentsOmit<ExtArgs> | null;
    include?: Prisma.GradingAssignmentsInclude<ExtArgs> | null;
    where: Prisma.GradingAssignmentsWhereUniqueInput;
};
export type GradingAssignmentsFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type GradingAssignmentsFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type GradingAssignmentsFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type GradingAssignmentsCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GradingAssignmentsSelect<ExtArgs> | null;
    omit?: Prisma.GradingAssignmentsOmit<ExtArgs> | null;
    include?: Prisma.GradingAssignmentsInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.GradingAssignmentsCreateInput, Prisma.GradingAssignmentsUncheckedCreateInput>;
};
export type GradingAssignmentsCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.GradingAssignmentsCreateManyInput | Prisma.GradingAssignmentsCreateManyInput[];
    skipDuplicates?: boolean;
};
export type GradingAssignmentsCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GradingAssignmentsSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.GradingAssignmentsOmit<ExtArgs> | null;
    data: Prisma.GradingAssignmentsCreateManyInput | Prisma.GradingAssignmentsCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.GradingAssignmentsIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type GradingAssignmentsUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GradingAssignmentsSelect<ExtArgs> | null;
    omit?: Prisma.GradingAssignmentsOmit<ExtArgs> | null;
    include?: Prisma.GradingAssignmentsInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.GradingAssignmentsUpdateInput, Prisma.GradingAssignmentsUncheckedUpdateInput>;
    where: Prisma.GradingAssignmentsWhereUniqueInput;
};
export type GradingAssignmentsUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.GradingAssignmentsUpdateManyMutationInput, Prisma.GradingAssignmentsUncheckedUpdateManyInput>;
    where?: Prisma.GradingAssignmentsWhereInput;
    limit?: number;
};
export type GradingAssignmentsUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GradingAssignmentsSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.GradingAssignmentsOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.GradingAssignmentsUpdateManyMutationInput, Prisma.GradingAssignmentsUncheckedUpdateManyInput>;
    where?: Prisma.GradingAssignmentsWhereInput;
    limit?: number;
    include?: Prisma.GradingAssignmentsIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type GradingAssignmentsUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GradingAssignmentsSelect<ExtArgs> | null;
    omit?: Prisma.GradingAssignmentsOmit<ExtArgs> | null;
    include?: Prisma.GradingAssignmentsInclude<ExtArgs> | null;
    where: Prisma.GradingAssignmentsWhereUniqueInput;
    create: Prisma.XOR<Prisma.GradingAssignmentsCreateInput, Prisma.GradingAssignmentsUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.GradingAssignmentsUpdateInput, Prisma.GradingAssignmentsUncheckedUpdateInput>;
};
export type GradingAssignmentsDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GradingAssignmentsSelect<ExtArgs> | null;
    omit?: Prisma.GradingAssignmentsOmit<ExtArgs> | null;
    include?: Prisma.GradingAssignmentsInclude<ExtArgs> | null;
    where: Prisma.GradingAssignmentsWhereUniqueInput;
};
export type GradingAssignmentsDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.GradingAssignmentsWhereInput;
    limit?: number;
};
export type GradingAssignments$essay_grades_assignment_id_relArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EssayGradesSelect<ExtArgs> | null;
    omit?: Prisma.EssayGradesOmit<ExtArgs> | null;
    include?: Prisma.EssayGradesInclude<ExtArgs> | null;
    where?: Prisma.EssayGradesWhereInput;
    orderBy?: Prisma.EssayGradesOrderByWithRelationInput | Prisma.EssayGradesOrderByWithRelationInput[];
    cursor?: Prisma.EssayGradesWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.EssayGradesScalarFieldEnum | Prisma.EssayGradesScalarFieldEnum[];
};
export type GradingAssignmentsDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GradingAssignmentsSelect<ExtArgs> | null;
    omit?: Prisma.GradingAssignmentsOmit<ExtArgs> | null;
    include?: Prisma.GradingAssignmentsInclude<ExtArgs> | null;
};
