import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type EssayGradesModel = runtime.Types.Result.DefaultSelection<Prisma.$EssayGradesPayload>;
export type AggregateEssayGrades = {
    _count: EssayGradesCountAggregateOutputType | null;
    _avg: EssayGradesAvgAggregateOutputType | null;
    _sum: EssayGradesSumAggregateOutputType | null;
    _min: EssayGradesMinAggregateOutputType | null;
    _max: EssayGradesMaxAggregateOutputType | null;
};
export type EssayGradesAvgAggregateOutputType = {
    score: runtime.Decimal | null;
};
export type EssayGradesSumAggregateOutputType = {
    score: runtime.Decimal | null;
};
export type EssayGradesMinAggregateOutputType = {
    id: string | null;
    assignment_id: string | null;
    answer_id: string | null;
    score: runtime.Decimal | null;
    comment: string | null;
    graded_at: Date | null;
};
export type EssayGradesMaxAggregateOutputType = {
    id: string | null;
    assignment_id: string | null;
    answer_id: string | null;
    score: runtime.Decimal | null;
    comment: string | null;
    graded_at: Date | null;
};
export type EssayGradesCountAggregateOutputType = {
    id: number;
    assignment_id: number;
    answer_id: number;
    score: number;
    comment: number;
    graded_at: number;
    _all: number;
};
export type EssayGradesAvgAggregateInputType = {
    score?: true;
};
export type EssayGradesSumAggregateInputType = {
    score?: true;
};
export type EssayGradesMinAggregateInputType = {
    id?: true;
    assignment_id?: true;
    answer_id?: true;
    score?: true;
    comment?: true;
    graded_at?: true;
};
export type EssayGradesMaxAggregateInputType = {
    id?: true;
    assignment_id?: true;
    answer_id?: true;
    score?: true;
    comment?: true;
    graded_at?: true;
};
export type EssayGradesCountAggregateInputType = {
    id?: true;
    assignment_id?: true;
    answer_id?: true;
    score?: true;
    comment?: true;
    graded_at?: true;
    _all?: true;
};
export type EssayGradesAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.EssayGradesWhereInput;
    orderBy?: Prisma.EssayGradesOrderByWithRelationInput | Prisma.EssayGradesOrderByWithRelationInput[];
    cursor?: Prisma.EssayGradesWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | EssayGradesCountAggregateInputType;
    _avg?: EssayGradesAvgAggregateInputType;
    _sum?: EssayGradesSumAggregateInputType;
    _min?: EssayGradesMinAggregateInputType;
    _max?: EssayGradesMaxAggregateInputType;
};
export type GetEssayGradesAggregateType<T extends EssayGradesAggregateArgs> = {
    [P in keyof T & keyof AggregateEssayGrades]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateEssayGrades[P]> : Prisma.GetScalarType<T[P], AggregateEssayGrades[P]>;
};
export type EssayGradesGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.EssayGradesWhereInput;
    orderBy?: Prisma.EssayGradesOrderByWithAggregationInput | Prisma.EssayGradesOrderByWithAggregationInput[];
    by: Prisma.EssayGradesScalarFieldEnum[] | Prisma.EssayGradesScalarFieldEnum;
    having?: Prisma.EssayGradesScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: EssayGradesCountAggregateInputType | true;
    _avg?: EssayGradesAvgAggregateInputType;
    _sum?: EssayGradesSumAggregateInputType;
    _min?: EssayGradesMinAggregateInputType;
    _max?: EssayGradesMaxAggregateInputType;
};
export type EssayGradesGroupByOutputType = {
    id: string;
    assignment_id: string;
    answer_id: string;
    score: runtime.Decimal;
    comment: string | null;
    graded_at: Date;
    _count: EssayGradesCountAggregateOutputType | null;
    _avg: EssayGradesAvgAggregateOutputType | null;
    _sum: EssayGradesSumAggregateOutputType | null;
    _min: EssayGradesMinAggregateOutputType | null;
    _max: EssayGradesMaxAggregateOutputType | null;
};
export type GetEssayGradesGroupByPayload<T extends EssayGradesGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<EssayGradesGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof EssayGradesGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], EssayGradesGroupByOutputType[P]> : Prisma.GetScalarType<T[P], EssayGradesGroupByOutputType[P]>;
}>>;
export type EssayGradesWhereInput = {
    AND?: Prisma.EssayGradesWhereInput | Prisma.EssayGradesWhereInput[];
    OR?: Prisma.EssayGradesWhereInput[];
    NOT?: Prisma.EssayGradesWhereInput | Prisma.EssayGradesWhereInput[];
    id?: Prisma.UuidFilter<"EssayGrades"> | string;
    assignment_id?: Prisma.UuidFilter<"EssayGrades"> | string;
    answer_id?: Prisma.UuidFilter<"EssayGrades"> | string;
    score?: Prisma.DecimalFilter<"EssayGrades"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    comment?: Prisma.StringNullableFilter<"EssayGrades"> | string | null;
    graded_at?: Prisma.DateTimeFilter<"EssayGrades"> | Date | string;
    assignment_id_relation?: Prisma.XOR<Prisma.GradingAssignmentsScalarRelationFilter, Prisma.GradingAssignmentsWhereInput>;
    answer_id_relation?: Prisma.XOR<Prisma.AttemptAnswersScalarRelationFilter, Prisma.AttemptAnswersWhereInput>;
};
export type EssayGradesOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    assignment_id?: Prisma.SortOrder;
    answer_id?: Prisma.SortOrder;
    score?: Prisma.SortOrder;
    comment?: Prisma.SortOrderInput | Prisma.SortOrder;
    graded_at?: Prisma.SortOrder;
    assignment_id_relation?: Prisma.GradingAssignmentsOrderByWithRelationInput;
    answer_id_relation?: Prisma.AttemptAnswersOrderByWithRelationInput;
};
export type EssayGradesWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    assignment_id_answer_id?: Prisma.EssayGradesAssignment_idAnswer_idCompoundUniqueInput;
    AND?: Prisma.EssayGradesWhereInput | Prisma.EssayGradesWhereInput[];
    OR?: Prisma.EssayGradesWhereInput[];
    NOT?: Prisma.EssayGradesWhereInput | Prisma.EssayGradesWhereInput[];
    assignment_id?: Prisma.UuidFilter<"EssayGrades"> | string;
    answer_id?: Prisma.UuidFilter<"EssayGrades"> | string;
    score?: Prisma.DecimalFilter<"EssayGrades"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    comment?: Prisma.StringNullableFilter<"EssayGrades"> | string | null;
    graded_at?: Prisma.DateTimeFilter<"EssayGrades"> | Date | string;
    assignment_id_relation?: Prisma.XOR<Prisma.GradingAssignmentsScalarRelationFilter, Prisma.GradingAssignmentsWhereInput>;
    answer_id_relation?: Prisma.XOR<Prisma.AttemptAnswersScalarRelationFilter, Prisma.AttemptAnswersWhereInput>;
}, "id" | "assignment_id_answer_id">;
export type EssayGradesOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    assignment_id?: Prisma.SortOrder;
    answer_id?: Prisma.SortOrder;
    score?: Prisma.SortOrder;
    comment?: Prisma.SortOrderInput | Prisma.SortOrder;
    graded_at?: Prisma.SortOrder;
    _count?: Prisma.EssayGradesCountOrderByAggregateInput;
    _avg?: Prisma.EssayGradesAvgOrderByAggregateInput;
    _max?: Prisma.EssayGradesMaxOrderByAggregateInput;
    _min?: Prisma.EssayGradesMinOrderByAggregateInput;
    _sum?: Prisma.EssayGradesSumOrderByAggregateInput;
};
export type EssayGradesScalarWhereWithAggregatesInput = {
    AND?: Prisma.EssayGradesScalarWhereWithAggregatesInput | Prisma.EssayGradesScalarWhereWithAggregatesInput[];
    OR?: Prisma.EssayGradesScalarWhereWithAggregatesInput[];
    NOT?: Prisma.EssayGradesScalarWhereWithAggregatesInput | Prisma.EssayGradesScalarWhereWithAggregatesInput[];
    id?: Prisma.UuidWithAggregatesFilter<"EssayGrades"> | string;
    assignment_id?: Prisma.UuidWithAggregatesFilter<"EssayGrades"> | string;
    answer_id?: Prisma.UuidWithAggregatesFilter<"EssayGrades"> | string;
    score?: Prisma.DecimalWithAggregatesFilter<"EssayGrades"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    comment?: Prisma.StringNullableWithAggregatesFilter<"EssayGrades"> | string | null;
    graded_at?: Prisma.DateTimeWithAggregatesFilter<"EssayGrades"> | Date | string;
};
export type EssayGradesCreateInput = {
    id?: string;
    score: runtime.Decimal | runtime.DecimalJsLike | number | string;
    comment?: string | null;
    graded_at?: Date | string;
    assignment_id_relation: Prisma.GradingAssignmentsCreateNestedOneWithoutEssay_grades_assignment_id_relInput;
    answer_id_relation: Prisma.AttemptAnswersCreateNestedOneWithoutEssay_grades_answer_id_relInput;
};
export type EssayGradesUncheckedCreateInput = {
    id?: string;
    assignment_id: string;
    answer_id: string;
    score: runtime.Decimal | runtime.DecimalJsLike | number | string;
    comment?: string | null;
    graded_at?: Date | string;
};
export type EssayGradesUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    score?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    comment?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    graded_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    assignment_id_relation?: Prisma.GradingAssignmentsUpdateOneRequiredWithoutEssay_grades_assignment_id_relNestedInput;
    answer_id_relation?: Prisma.AttemptAnswersUpdateOneRequiredWithoutEssay_grades_answer_id_relNestedInput;
};
export type EssayGradesUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    assignment_id?: Prisma.StringFieldUpdateOperationsInput | string;
    answer_id?: Prisma.StringFieldUpdateOperationsInput | string;
    score?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    comment?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    graded_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type EssayGradesCreateManyInput = {
    id?: string;
    assignment_id: string;
    answer_id: string;
    score: runtime.Decimal | runtime.DecimalJsLike | number | string;
    comment?: string | null;
    graded_at?: Date | string;
};
export type EssayGradesUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    score?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    comment?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    graded_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type EssayGradesUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    assignment_id?: Prisma.StringFieldUpdateOperationsInput | string;
    answer_id?: Prisma.StringFieldUpdateOperationsInput | string;
    score?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    comment?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    graded_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type EssayGradesListRelationFilter = {
    every?: Prisma.EssayGradesWhereInput;
    some?: Prisma.EssayGradesWhereInput;
    none?: Prisma.EssayGradesWhereInput;
};
export type EssayGradesOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type EssayGradesAssignment_idAnswer_idCompoundUniqueInput = {
    assignment_id: string;
    answer_id: string;
};
export type EssayGradesCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    assignment_id?: Prisma.SortOrder;
    answer_id?: Prisma.SortOrder;
    score?: Prisma.SortOrder;
    comment?: Prisma.SortOrder;
    graded_at?: Prisma.SortOrder;
};
export type EssayGradesAvgOrderByAggregateInput = {
    score?: Prisma.SortOrder;
};
export type EssayGradesMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    assignment_id?: Prisma.SortOrder;
    answer_id?: Prisma.SortOrder;
    score?: Prisma.SortOrder;
    comment?: Prisma.SortOrder;
    graded_at?: Prisma.SortOrder;
};
export type EssayGradesMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    assignment_id?: Prisma.SortOrder;
    answer_id?: Prisma.SortOrder;
    score?: Prisma.SortOrder;
    comment?: Prisma.SortOrder;
    graded_at?: Prisma.SortOrder;
};
export type EssayGradesSumOrderByAggregateInput = {
    score?: Prisma.SortOrder;
};
export type EssayGradesCreateNestedManyWithoutAnswer_id_relationInput = {
    create?: Prisma.XOR<Prisma.EssayGradesCreateWithoutAnswer_id_relationInput, Prisma.EssayGradesUncheckedCreateWithoutAnswer_id_relationInput> | Prisma.EssayGradesCreateWithoutAnswer_id_relationInput[] | Prisma.EssayGradesUncheckedCreateWithoutAnswer_id_relationInput[];
    connectOrCreate?: Prisma.EssayGradesCreateOrConnectWithoutAnswer_id_relationInput | Prisma.EssayGradesCreateOrConnectWithoutAnswer_id_relationInput[];
    createMany?: Prisma.EssayGradesCreateManyAnswer_id_relationInputEnvelope;
    connect?: Prisma.EssayGradesWhereUniqueInput | Prisma.EssayGradesWhereUniqueInput[];
};
export type EssayGradesUncheckedCreateNestedManyWithoutAnswer_id_relationInput = {
    create?: Prisma.XOR<Prisma.EssayGradesCreateWithoutAnswer_id_relationInput, Prisma.EssayGradesUncheckedCreateWithoutAnswer_id_relationInput> | Prisma.EssayGradesCreateWithoutAnswer_id_relationInput[] | Prisma.EssayGradesUncheckedCreateWithoutAnswer_id_relationInput[];
    connectOrCreate?: Prisma.EssayGradesCreateOrConnectWithoutAnswer_id_relationInput | Prisma.EssayGradesCreateOrConnectWithoutAnswer_id_relationInput[];
    createMany?: Prisma.EssayGradesCreateManyAnswer_id_relationInputEnvelope;
    connect?: Prisma.EssayGradesWhereUniqueInput | Prisma.EssayGradesWhereUniqueInput[];
};
export type EssayGradesUpdateManyWithoutAnswer_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.EssayGradesCreateWithoutAnswer_id_relationInput, Prisma.EssayGradesUncheckedCreateWithoutAnswer_id_relationInput> | Prisma.EssayGradesCreateWithoutAnswer_id_relationInput[] | Prisma.EssayGradesUncheckedCreateWithoutAnswer_id_relationInput[];
    connectOrCreate?: Prisma.EssayGradesCreateOrConnectWithoutAnswer_id_relationInput | Prisma.EssayGradesCreateOrConnectWithoutAnswer_id_relationInput[];
    upsert?: Prisma.EssayGradesUpsertWithWhereUniqueWithoutAnswer_id_relationInput | Prisma.EssayGradesUpsertWithWhereUniqueWithoutAnswer_id_relationInput[];
    createMany?: Prisma.EssayGradesCreateManyAnswer_id_relationInputEnvelope;
    set?: Prisma.EssayGradesWhereUniqueInput | Prisma.EssayGradesWhereUniqueInput[];
    disconnect?: Prisma.EssayGradesWhereUniqueInput | Prisma.EssayGradesWhereUniqueInput[];
    delete?: Prisma.EssayGradesWhereUniqueInput | Prisma.EssayGradesWhereUniqueInput[];
    connect?: Prisma.EssayGradesWhereUniqueInput | Prisma.EssayGradesWhereUniqueInput[];
    update?: Prisma.EssayGradesUpdateWithWhereUniqueWithoutAnswer_id_relationInput | Prisma.EssayGradesUpdateWithWhereUniqueWithoutAnswer_id_relationInput[];
    updateMany?: Prisma.EssayGradesUpdateManyWithWhereWithoutAnswer_id_relationInput | Prisma.EssayGradesUpdateManyWithWhereWithoutAnswer_id_relationInput[];
    deleteMany?: Prisma.EssayGradesScalarWhereInput | Prisma.EssayGradesScalarWhereInput[];
};
export type EssayGradesUncheckedUpdateManyWithoutAnswer_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.EssayGradesCreateWithoutAnswer_id_relationInput, Prisma.EssayGradesUncheckedCreateWithoutAnswer_id_relationInput> | Prisma.EssayGradesCreateWithoutAnswer_id_relationInput[] | Prisma.EssayGradesUncheckedCreateWithoutAnswer_id_relationInput[];
    connectOrCreate?: Prisma.EssayGradesCreateOrConnectWithoutAnswer_id_relationInput | Prisma.EssayGradesCreateOrConnectWithoutAnswer_id_relationInput[];
    upsert?: Prisma.EssayGradesUpsertWithWhereUniqueWithoutAnswer_id_relationInput | Prisma.EssayGradesUpsertWithWhereUniqueWithoutAnswer_id_relationInput[];
    createMany?: Prisma.EssayGradesCreateManyAnswer_id_relationInputEnvelope;
    set?: Prisma.EssayGradesWhereUniqueInput | Prisma.EssayGradesWhereUniqueInput[];
    disconnect?: Prisma.EssayGradesWhereUniqueInput | Prisma.EssayGradesWhereUniqueInput[];
    delete?: Prisma.EssayGradesWhereUniqueInput | Prisma.EssayGradesWhereUniqueInput[];
    connect?: Prisma.EssayGradesWhereUniqueInput | Prisma.EssayGradesWhereUniqueInput[];
    update?: Prisma.EssayGradesUpdateWithWhereUniqueWithoutAnswer_id_relationInput | Prisma.EssayGradesUpdateWithWhereUniqueWithoutAnswer_id_relationInput[];
    updateMany?: Prisma.EssayGradesUpdateManyWithWhereWithoutAnswer_id_relationInput | Prisma.EssayGradesUpdateManyWithWhereWithoutAnswer_id_relationInput[];
    deleteMany?: Prisma.EssayGradesScalarWhereInput | Prisma.EssayGradesScalarWhereInput[];
};
export type EssayGradesCreateNestedManyWithoutAssignment_id_relationInput = {
    create?: Prisma.XOR<Prisma.EssayGradesCreateWithoutAssignment_id_relationInput, Prisma.EssayGradesUncheckedCreateWithoutAssignment_id_relationInput> | Prisma.EssayGradesCreateWithoutAssignment_id_relationInput[] | Prisma.EssayGradesUncheckedCreateWithoutAssignment_id_relationInput[];
    connectOrCreate?: Prisma.EssayGradesCreateOrConnectWithoutAssignment_id_relationInput | Prisma.EssayGradesCreateOrConnectWithoutAssignment_id_relationInput[];
    createMany?: Prisma.EssayGradesCreateManyAssignment_id_relationInputEnvelope;
    connect?: Prisma.EssayGradesWhereUniqueInput | Prisma.EssayGradesWhereUniqueInput[];
};
export type EssayGradesUncheckedCreateNestedManyWithoutAssignment_id_relationInput = {
    create?: Prisma.XOR<Prisma.EssayGradesCreateWithoutAssignment_id_relationInput, Prisma.EssayGradesUncheckedCreateWithoutAssignment_id_relationInput> | Prisma.EssayGradesCreateWithoutAssignment_id_relationInput[] | Prisma.EssayGradesUncheckedCreateWithoutAssignment_id_relationInput[];
    connectOrCreate?: Prisma.EssayGradesCreateOrConnectWithoutAssignment_id_relationInput | Prisma.EssayGradesCreateOrConnectWithoutAssignment_id_relationInput[];
    createMany?: Prisma.EssayGradesCreateManyAssignment_id_relationInputEnvelope;
    connect?: Prisma.EssayGradesWhereUniqueInput | Prisma.EssayGradesWhereUniqueInput[];
};
export type EssayGradesUpdateManyWithoutAssignment_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.EssayGradesCreateWithoutAssignment_id_relationInput, Prisma.EssayGradesUncheckedCreateWithoutAssignment_id_relationInput> | Prisma.EssayGradesCreateWithoutAssignment_id_relationInput[] | Prisma.EssayGradesUncheckedCreateWithoutAssignment_id_relationInput[];
    connectOrCreate?: Prisma.EssayGradesCreateOrConnectWithoutAssignment_id_relationInput | Prisma.EssayGradesCreateOrConnectWithoutAssignment_id_relationInput[];
    upsert?: Prisma.EssayGradesUpsertWithWhereUniqueWithoutAssignment_id_relationInput | Prisma.EssayGradesUpsertWithWhereUniqueWithoutAssignment_id_relationInput[];
    createMany?: Prisma.EssayGradesCreateManyAssignment_id_relationInputEnvelope;
    set?: Prisma.EssayGradesWhereUniqueInput | Prisma.EssayGradesWhereUniqueInput[];
    disconnect?: Prisma.EssayGradesWhereUniqueInput | Prisma.EssayGradesWhereUniqueInput[];
    delete?: Prisma.EssayGradesWhereUniqueInput | Prisma.EssayGradesWhereUniqueInput[];
    connect?: Prisma.EssayGradesWhereUniqueInput | Prisma.EssayGradesWhereUniqueInput[];
    update?: Prisma.EssayGradesUpdateWithWhereUniqueWithoutAssignment_id_relationInput | Prisma.EssayGradesUpdateWithWhereUniqueWithoutAssignment_id_relationInput[];
    updateMany?: Prisma.EssayGradesUpdateManyWithWhereWithoutAssignment_id_relationInput | Prisma.EssayGradesUpdateManyWithWhereWithoutAssignment_id_relationInput[];
    deleteMany?: Prisma.EssayGradesScalarWhereInput | Prisma.EssayGradesScalarWhereInput[];
};
export type EssayGradesUncheckedUpdateManyWithoutAssignment_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.EssayGradesCreateWithoutAssignment_id_relationInput, Prisma.EssayGradesUncheckedCreateWithoutAssignment_id_relationInput> | Prisma.EssayGradesCreateWithoutAssignment_id_relationInput[] | Prisma.EssayGradesUncheckedCreateWithoutAssignment_id_relationInput[];
    connectOrCreate?: Prisma.EssayGradesCreateOrConnectWithoutAssignment_id_relationInput | Prisma.EssayGradesCreateOrConnectWithoutAssignment_id_relationInput[];
    upsert?: Prisma.EssayGradesUpsertWithWhereUniqueWithoutAssignment_id_relationInput | Prisma.EssayGradesUpsertWithWhereUniqueWithoutAssignment_id_relationInput[];
    createMany?: Prisma.EssayGradesCreateManyAssignment_id_relationInputEnvelope;
    set?: Prisma.EssayGradesWhereUniqueInput | Prisma.EssayGradesWhereUniqueInput[];
    disconnect?: Prisma.EssayGradesWhereUniqueInput | Prisma.EssayGradesWhereUniqueInput[];
    delete?: Prisma.EssayGradesWhereUniqueInput | Prisma.EssayGradesWhereUniqueInput[];
    connect?: Prisma.EssayGradesWhereUniqueInput | Prisma.EssayGradesWhereUniqueInput[];
    update?: Prisma.EssayGradesUpdateWithWhereUniqueWithoutAssignment_id_relationInput | Prisma.EssayGradesUpdateWithWhereUniqueWithoutAssignment_id_relationInput[];
    updateMany?: Prisma.EssayGradesUpdateManyWithWhereWithoutAssignment_id_relationInput | Prisma.EssayGradesUpdateManyWithWhereWithoutAssignment_id_relationInput[];
    deleteMany?: Prisma.EssayGradesScalarWhereInput | Prisma.EssayGradesScalarWhereInput[];
};
export type EssayGradesCreateWithoutAnswer_id_relationInput = {
    id?: string;
    score: runtime.Decimal | runtime.DecimalJsLike | number | string;
    comment?: string | null;
    graded_at?: Date | string;
    assignment_id_relation: Prisma.GradingAssignmentsCreateNestedOneWithoutEssay_grades_assignment_id_relInput;
};
export type EssayGradesUncheckedCreateWithoutAnswer_id_relationInput = {
    id?: string;
    assignment_id: string;
    score: runtime.Decimal | runtime.DecimalJsLike | number | string;
    comment?: string | null;
    graded_at?: Date | string;
};
export type EssayGradesCreateOrConnectWithoutAnswer_id_relationInput = {
    where: Prisma.EssayGradesWhereUniqueInput;
    create: Prisma.XOR<Prisma.EssayGradesCreateWithoutAnswer_id_relationInput, Prisma.EssayGradesUncheckedCreateWithoutAnswer_id_relationInput>;
};
export type EssayGradesCreateManyAnswer_id_relationInputEnvelope = {
    data: Prisma.EssayGradesCreateManyAnswer_id_relationInput | Prisma.EssayGradesCreateManyAnswer_id_relationInput[];
    skipDuplicates?: boolean;
};
export type EssayGradesUpsertWithWhereUniqueWithoutAnswer_id_relationInput = {
    where: Prisma.EssayGradesWhereUniqueInput;
    update: Prisma.XOR<Prisma.EssayGradesUpdateWithoutAnswer_id_relationInput, Prisma.EssayGradesUncheckedUpdateWithoutAnswer_id_relationInput>;
    create: Prisma.XOR<Prisma.EssayGradesCreateWithoutAnswer_id_relationInput, Prisma.EssayGradesUncheckedCreateWithoutAnswer_id_relationInput>;
};
export type EssayGradesUpdateWithWhereUniqueWithoutAnswer_id_relationInput = {
    where: Prisma.EssayGradesWhereUniqueInput;
    data: Prisma.XOR<Prisma.EssayGradesUpdateWithoutAnswer_id_relationInput, Prisma.EssayGradesUncheckedUpdateWithoutAnswer_id_relationInput>;
};
export type EssayGradesUpdateManyWithWhereWithoutAnswer_id_relationInput = {
    where: Prisma.EssayGradesScalarWhereInput;
    data: Prisma.XOR<Prisma.EssayGradesUpdateManyMutationInput, Prisma.EssayGradesUncheckedUpdateManyWithoutAnswer_id_relationInput>;
};
export type EssayGradesScalarWhereInput = {
    AND?: Prisma.EssayGradesScalarWhereInput | Prisma.EssayGradesScalarWhereInput[];
    OR?: Prisma.EssayGradesScalarWhereInput[];
    NOT?: Prisma.EssayGradesScalarWhereInput | Prisma.EssayGradesScalarWhereInput[];
    id?: Prisma.UuidFilter<"EssayGrades"> | string;
    assignment_id?: Prisma.UuidFilter<"EssayGrades"> | string;
    answer_id?: Prisma.UuidFilter<"EssayGrades"> | string;
    score?: Prisma.DecimalFilter<"EssayGrades"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    comment?: Prisma.StringNullableFilter<"EssayGrades"> | string | null;
    graded_at?: Prisma.DateTimeFilter<"EssayGrades"> | Date | string;
};
export type EssayGradesCreateWithoutAssignment_id_relationInput = {
    id?: string;
    score: runtime.Decimal | runtime.DecimalJsLike | number | string;
    comment?: string | null;
    graded_at?: Date | string;
    answer_id_relation: Prisma.AttemptAnswersCreateNestedOneWithoutEssay_grades_answer_id_relInput;
};
export type EssayGradesUncheckedCreateWithoutAssignment_id_relationInput = {
    id?: string;
    answer_id: string;
    score: runtime.Decimal | runtime.DecimalJsLike | number | string;
    comment?: string | null;
    graded_at?: Date | string;
};
export type EssayGradesCreateOrConnectWithoutAssignment_id_relationInput = {
    where: Prisma.EssayGradesWhereUniqueInput;
    create: Prisma.XOR<Prisma.EssayGradesCreateWithoutAssignment_id_relationInput, Prisma.EssayGradesUncheckedCreateWithoutAssignment_id_relationInput>;
};
export type EssayGradesCreateManyAssignment_id_relationInputEnvelope = {
    data: Prisma.EssayGradesCreateManyAssignment_id_relationInput | Prisma.EssayGradesCreateManyAssignment_id_relationInput[];
    skipDuplicates?: boolean;
};
export type EssayGradesUpsertWithWhereUniqueWithoutAssignment_id_relationInput = {
    where: Prisma.EssayGradesWhereUniqueInput;
    update: Prisma.XOR<Prisma.EssayGradesUpdateWithoutAssignment_id_relationInput, Prisma.EssayGradesUncheckedUpdateWithoutAssignment_id_relationInput>;
    create: Prisma.XOR<Prisma.EssayGradesCreateWithoutAssignment_id_relationInput, Prisma.EssayGradesUncheckedCreateWithoutAssignment_id_relationInput>;
};
export type EssayGradesUpdateWithWhereUniqueWithoutAssignment_id_relationInput = {
    where: Prisma.EssayGradesWhereUniqueInput;
    data: Prisma.XOR<Prisma.EssayGradesUpdateWithoutAssignment_id_relationInput, Prisma.EssayGradesUncheckedUpdateWithoutAssignment_id_relationInput>;
};
export type EssayGradesUpdateManyWithWhereWithoutAssignment_id_relationInput = {
    where: Prisma.EssayGradesScalarWhereInput;
    data: Prisma.XOR<Prisma.EssayGradesUpdateManyMutationInput, Prisma.EssayGradesUncheckedUpdateManyWithoutAssignment_id_relationInput>;
};
export type EssayGradesCreateManyAnswer_id_relationInput = {
    id?: string;
    assignment_id: string;
    score: runtime.Decimal | runtime.DecimalJsLike | number | string;
    comment?: string | null;
    graded_at?: Date | string;
};
export type EssayGradesUpdateWithoutAnswer_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    score?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    comment?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    graded_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    assignment_id_relation?: Prisma.GradingAssignmentsUpdateOneRequiredWithoutEssay_grades_assignment_id_relNestedInput;
};
export type EssayGradesUncheckedUpdateWithoutAnswer_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    assignment_id?: Prisma.StringFieldUpdateOperationsInput | string;
    score?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    comment?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    graded_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type EssayGradesUncheckedUpdateManyWithoutAnswer_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    assignment_id?: Prisma.StringFieldUpdateOperationsInput | string;
    score?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    comment?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    graded_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type EssayGradesCreateManyAssignment_id_relationInput = {
    id?: string;
    answer_id: string;
    score: runtime.Decimal | runtime.DecimalJsLike | number | string;
    comment?: string | null;
    graded_at?: Date | string;
};
export type EssayGradesUpdateWithoutAssignment_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    score?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    comment?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    graded_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    answer_id_relation?: Prisma.AttemptAnswersUpdateOneRequiredWithoutEssay_grades_answer_id_relNestedInput;
};
export type EssayGradesUncheckedUpdateWithoutAssignment_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    answer_id?: Prisma.StringFieldUpdateOperationsInput | string;
    score?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    comment?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    graded_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type EssayGradesUncheckedUpdateManyWithoutAssignment_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    answer_id?: Prisma.StringFieldUpdateOperationsInput | string;
    score?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    comment?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    graded_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type EssayGradesSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    assignment_id?: boolean;
    answer_id?: boolean;
    score?: boolean;
    comment?: boolean;
    graded_at?: boolean;
    assignment_id_relation?: boolean | Prisma.GradingAssignmentsDefaultArgs<ExtArgs>;
    answer_id_relation?: boolean | Prisma.AttemptAnswersDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["essayGrades"]>;
export type EssayGradesSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    assignment_id?: boolean;
    answer_id?: boolean;
    score?: boolean;
    comment?: boolean;
    graded_at?: boolean;
    assignment_id_relation?: boolean | Prisma.GradingAssignmentsDefaultArgs<ExtArgs>;
    answer_id_relation?: boolean | Prisma.AttemptAnswersDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["essayGrades"]>;
export type EssayGradesSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    assignment_id?: boolean;
    answer_id?: boolean;
    score?: boolean;
    comment?: boolean;
    graded_at?: boolean;
    assignment_id_relation?: boolean | Prisma.GradingAssignmentsDefaultArgs<ExtArgs>;
    answer_id_relation?: boolean | Prisma.AttemptAnswersDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["essayGrades"]>;
export type EssayGradesSelectScalar = {
    id?: boolean;
    assignment_id?: boolean;
    answer_id?: boolean;
    score?: boolean;
    comment?: boolean;
    graded_at?: boolean;
};
export type EssayGradesOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "assignment_id" | "answer_id" | "score" | "comment" | "graded_at", ExtArgs["result"]["essayGrades"]>;
export type EssayGradesInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    assignment_id_relation?: boolean | Prisma.GradingAssignmentsDefaultArgs<ExtArgs>;
    answer_id_relation?: boolean | Prisma.AttemptAnswersDefaultArgs<ExtArgs>;
};
export type EssayGradesIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    assignment_id_relation?: boolean | Prisma.GradingAssignmentsDefaultArgs<ExtArgs>;
    answer_id_relation?: boolean | Prisma.AttemptAnswersDefaultArgs<ExtArgs>;
};
export type EssayGradesIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    assignment_id_relation?: boolean | Prisma.GradingAssignmentsDefaultArgs<ExtArgs>;
    answer_id_relation?: boolean | Prisma.AttemptAnswersDefaultArgs<ExtArgs>;
};
export type $EssayGradesPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "EssayGrades";
    objects: {
        assignment_id_relation: Prisma.$GradingAssignmentsPayload<ExtArgs>;
        answer_id_relation: Prisma.$AttemptAnswersPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        assignment_id: string;
        answer_id: string;
        score: runtime.Decimal;
        comment: string | null;
        graded_at: Date;
    }, ExtArgs["result"]["essayGrades"]>;
    composites: {};
};
export type EssayGradesGetPayload<S extends boolean | null | undefined | EssayGradesDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$EssayGradesPayload, S>;
export type EssayGradesCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<EssayGradesFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: EssayGradesCountAggregateInputType | true;
};
export interface EssayGradesDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['EssayGrades'];
        meta: {
            name: 'EssayGrades';
        };
    };
    findUnique<T extends EssayGradesFindUniqueArgs>(args: Prisma.SelectSubset<T, EssayGradesFindUniqueArgs<ExtArgs>>): Prisma.Prisma__EssayGradesClient<runtime.Types.Result.GetResult<Prisma.$EssayGradesPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends EssayGradesFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, EssayGradesFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__EssayGradesClient<runtime.Types.Result.GetResult<Prisma.$EssayGradesPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends EssayGradesFindFirstArgs>(args?: Prisma.SelectSubset<T, EssayGradesFindFirstArgs<ExtArgs>>): Prisma.Prisma__EssayGradesClient<runtime.Types.Result.GetResult<Prisma.$EssayGradesPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends EssayGradesFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, EssayGradesFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__EssayGradesClient<runtime.Types.Result.GetResult<Prisma.$EssayGradesPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends EssayGradesFindManyArgs>(args?: Prisma.SelectSubset<T, EssayGradesFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$EssayGradesPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends EssayGradesCreateArgs>(args: Prisma.SelectSubset<T, EssayGradesCreateArgs<ExtArgs>>): Prisma.Prisma__EssayGradesClient<runtime.Types.Result.GetResult<Prisma.$EssayGradesPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends EssayGradesCreateManyArgs>(args?: Prisma.SelectSubset<T, EssayGradesCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends EssayGradesCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, EssayGradesCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$EssayGradesPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends EssayGradesDeleteArgs>(args: Prisma.SelectSubset<T, EssayGradesDeleteArgs<ExtArgs>>): Prisma.Prisma__EssayGradesClient<runtime.Types.Result.GetResult<Prisma.$EssayGradesPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends EssayGradesUpdateArgs>(args: Prisma.SelectSubset<T, EssayGradesUpdateArgs<ExtArgs>>): Prisma.Prisma__EssayGradesClient<runtime.Types.Result.GetResult<Prisma.$EssayGradesPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends EssayGradesDeleteManyArgs>(args?: Prisma.SelectSubset<T, EssayGradesDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends EssayGradesUpdateManyArgs>(args: Prisma.SelectSubset<T, EssayGradesUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends EssayGradesUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, EssayGradesUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$EssayGradesPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends EssayGradesUpsertArgs>(args: Prisma.SelectSubset<T, EssayGradesUpsertArgs<ExtArgs>>): Prisma.Prisma__EssayGradesClient<runtime.Types.Result.GetResult<Prisma.$EssayGradesPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends EssayGradesCountArgs>(args?: Prisma.Subset<T, EssayGradesCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], EssayGradesCountAggregateOutputType> : number>;
    aggregate<T extends EssayGradesAggregateArgs>(args: Prisma.Subset<T, EssayGradesAggregateArgs>): Prisma.PrismaPromise<GetEssayGradesAggregateType<T>>;
    groupBy<T extends EssayGradesGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: EssayGradesGroupByArgs['orderBy'];
    } : {
        orderBy?: EssayGradesGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, EssayGradesGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetEssayGradesGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: EssayGradesFieldRefs;
}
export interface Prisma__EssayGradesClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    assignment_id_relation<T extends Prisma.GradingAssignmentsDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.GradingAssignmentsDefaultArgs<ExtArgs>>): Prisma.Prisma__GradingAssignmentsClient<runtime.Types.Result.GetResult<Prisma.$GradingAssignmentsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    answer_id_relation<T extends Prisma.AttemptAnswersDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.AttemptAnswersDefaultArgs<ExtArgs>>): Prisma.Prisma__AttemptAnswersClient<runtime.Types.Result.GetResult<Prisma.$AttemptAnswersPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface EssayGradesFieldRefs {
    readonly id: Prisma.FieldRef<"EssayGrades", 'String'>;
    readonly assignment_id: Prisma.FieldRef<"EssayGrades", 'String'>;
    readonly answer_id: Prisma.FieldRef<"EssayGrades", 'String'>;
    readonly score: Prisma.FieldRef<"EssayGrades", 'Decimal'>;
    readonly comment: Prisma.FieldRef<"EssayGrades", 'String'>;
    readonly graded_at: Prisma.FieldRef<"EssayGrades", 'DateTime'>;
}
export type EssayGradesFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EssayGradesSelect<ExtArgs> | null;
    omit?: Prisma.EssayGradesOmit<ExtArgs> | null;
    include?: Prisma.EssayGradesInclude<ExtArgs> | null;
    where: Prisma.EssayGradesWhereUniqueInput;
};
export type EssayGradesFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EssayGradesSelect<ExtArgs> | null;
    omit?: Prisma.EssayGradesOmit<ExtArgs> | null;
    include?: Prisma.EssayGradesInclude<ExtArgs> | null;
    where: Prisma.EssayGradesWhereUniqueInput;
};
export type EssayGradesFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type EssayGradesFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type EssayGradesFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type EssayGradesCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EssayGradesSelect<ExtArgs> | null;
    omit?: Prisma.EssayGradesOmit<ExtArgs> | null;
    include?: Prisma.EssayGradesInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.EssayGradesCreateInput, Prisma.EssayGradesUncheckedCreateInput>;
};
export type EssayGradesCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.EssayGradesCreateManyInput | Prisma.EssayGradesCreateManyInput[];
    skipDuplicates?: boolean;
};
export type EssayGradesCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EssayGradesSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.EssayGradesOmit<ExtArgs> | null;
    data: Prisma.EssayGradesCreateManyInput | Prisma.EssayGradesCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.EssayGradesIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type EssayGradesUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EssayGradesSelect<ExtArgs> | null;
    omit?: Prisma.EssayGradesOmit<ExtArgs> | null;
    include?: Prisma.EssayGradesInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.EssayGradesUpdateInput, Prisma.EssayGradesUncheckedUpdateInput>;
    where: Prisma.EssayGradesWhereUniqueInput;
};
export type EssayGradesUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.EssayGradesUpdateManyMutationInput, Prisma.EssayGradesUncheckedUpdateManyInput>;
    where?: Prisma.EssayGradesWhereInput;
    limit?: number;
};
export type EssayGradesUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EssayGradesSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.EssayGradesOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.EssayGradesUpdateManyMutationInput, Prisma.EssayGradesUncheckedUpdateManyInput>;
    where?: Prisma.EssayGradesWhereInput;
    limit?: number;
    include?: Prisma.EssayGradesIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type EssayGradesUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EssayGradesSelect<ExtArgs> | null;
    omit?: Prisma.EssayGradesOmit<ExtArgs> | null;
    include?: Prisma.EssayGradesInclude<ExtArgs> | null;
    where: Prisma.EssayGradesWhereUniqueInput;
    create: Prisma.XOR<Prisma.EssayGradesCreateInput, Prisma.EssayGradesUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.EssayGradesUpdateInput, Prisma.EssayGradesUncheckedUpdateInput>;
};
export type EssayGradesDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EssayGradesSelect<ExtArgs> | null;
    omit?: Prisma.EssayGradesOmit<ExtArgs> | null;
    include?: Prisma.EssayGradesInclude<ExtArgs> | null;
    where: Prisma.EssayGradesWhereUniqueInput;
};
export type EssayGradesDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.EssayGradesWhereInput;
    limit?: number;
};
export type EssayGradesDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EssayGradesSelect<ExtArgs> | null;
    omit?: Prisma.EssayGradesOmit<ExtArgs> | null;
    include?: Prisma.EssayGradesInclude<ExtArgs> | null;
};
