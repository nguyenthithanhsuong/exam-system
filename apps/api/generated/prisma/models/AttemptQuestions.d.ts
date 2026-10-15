import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type AttemptQuestionsModel = runtime.Types.Result.DefaultSelection<Prisma.$AttemptQuestionsPayload>;
export type AggregateAttemptQuestions = {
    _count: AttemptQuestionsCountAggregateOutputType | null;
    _avg: AttemptQuestionsAvgAggregateOutputType | null;
    _sum: AttemptQuestionsSumAggregateOutputType | null;
    _min: AttemptQuestionsMinAggregateOutputType | null;
    _max: AttemptQuestionsMaxAggregateOutputType | null;
};
export type AttemptQuestionsAvgAggregateOutputType = {
    display_sort_no: number | null;
};
export type AttemptQuestionsSumAggregateOutputType = {
    display_sort_no: number | null;
};
export type AttemptQuestionsMinAggregateOutputType = {
    id: string | null;
    attempt_id: string | null;
    paper_question_id: string | null;
    display_sort_no: number | null;
};
export type AttemptQuestionsMaxAggregateOutputType = {
    id: string | null;
    attempt_id: string | null;
    paper_question_id: string | null;
    display_sort_no: number | null;
};
export type AttemptQuestionsCountAggregateOutputType = {
    id: number;
    attempt_id: number;
    paper_question_id: number;
    display_sort_no: number;
    option_order: number;
    _all: number;
};
export type AttemptQuestionsAvgAggregateInputType = {
    display_sort_no?: true;
};
export type AttemptQuestionsSumAggregateInputType = {
    display_sort_no?: true;
};
export type AttemptQuestionsMinAggregateInputType = {
    id?: true;
    attempt_id?: true;
    paper_question_id?: true;
    display_sort_no?: true;
};
export type AttemptQuestionsMaxAggregateInputType = {
    id?: true;
    attempt_id?: true;
    paper_question_id?: true;
    display_sort_no?: true;
};
export type AttemptQuestionsCountAggregateInputType = {
    id?: true;
    attempt_id?: true;
    paper_question_id?: true;
    display_sort_no?: true;
    option_order?: true;
    _all?: true;
};
export type AttemptQuestionsAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AttemptQuestionsWhereInput;
    orderBy?: Prisma.AttemptQuestionsOrderByWithRelationInput | Prisma.AttemptQuestionsOrderByWithRelationInput[];
    cursor?: Prisma.AttemptQuestionsWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | AttemptQuestionsCountAggregateInputType;
    _avg?: AttemptQuestionsAvgAggregateInputType;
    _sum?: AttemptQuestionsSumAggregateInputType;
    _min?: AttemptQuestionsMinAggregateInputType;
    _max?: AttemptQuestionsMaxAggregateInputType;
};
export type GetAttemptQuestionsAggregateType<T extends AttemptQuestionsAggregateArgs> = {
    [P in keyof T & keyof AggregateAttemptQuestions]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateAttemptQuestions[P]> : Prisma.GetScalarType<T[P], AggregateAttemptQuestions[P]>;
};
export type AttemptQuestionsGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AttemptQuestionsWhereInput;
    orderBy?: Prisma.AttemptQuestionsOrderByWithAggregationInput | Prisma.AttemptQuestionsOrderByWithAggregationInput[];
    by: Prisma.AttemptQuestionsScalarFieldEnum[] | Prisma.AttemptQuestionsScalarFieldEnum;
    having?: Prisma.AttemptQuestionsScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: AttemptQuestionsCountAggregateInputType | true;
    _avg?: AttemptQuestionsAvgAggregateInputType;
    _sum?: AttemptQuestionsSumAggregateInputType;
    _min?: AttemptQuestionsMinAggregateInputType;
    _max?: AttemptQuestionsMaxAggregateInputType;
};
export type AttemptQuestionsGroupByOutputType = {
    id: string;
    attempt_id: string;
    paper_question_id: string;
    display_sort_no: number;
    option_order: runtime.JsonValue | null;
    _count: AttemptQuestionsCountAggregateOutputType | null;
    _avg: AttemptQuestionsAvgAggregateOutputType | null;
    _sum: AttemptQuestionsSumAggregateOutputType | null;
    _min: AttemptQuestionsMinAggregateOutputType | null;
    _max: AttemptQuestionsMaxAggregateOutputType | null;
};
export type GetAttemptQuestionsGroupByPayload<T extends AttemptQuestionsGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<AttemptQuestionsGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof AttemptQuestionsGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], AttemptQuestionsGroupByOutputType[P]> : Prisma.GetScalarType<T[P], AttemptQuestionsGroupByOutputType[P]>;
}>>;
export type AttemptQuestionsWhereInput = {
    AND?: Prisma.AttemptQuestionsWhereInput | Prisma.AttemptQuestionsWhereInput[];
    OR?: Prisma.AttemptQuestionsWhereInput[];
    NOT?: Prisma.AttemptQuestionsWhereInput | Prisma.AttemptQuestionsWhereInput[];
    id?: Prisma.UuidFilter<"AttemptQuestions"> | string;
    attempt_id?: Prisma.UuidFilter<"AttemptQuestions"> | string;
    paper_question_id?: Prisma.UuidFilter<"AttemptQuestions"> | string;
    display_sort_no?: Prisma.IntFilter<"AttemptQuestions"> | number;
    option_order?: Prisma.JsonNullableFilter<"AttemptQuestions">;
    attempt_id_relation?: Prisma.XOR<Prisma.ExamAttemptsScalarRelationFilter, Prisma.ExamAttemptsWhereInput>;
    paper_question_id_relation?: Prisma.XOR<Prisma.PaperQuestionsScalarRelationFilter, Prisma.PaperQuestionsWhereInput>;
    attempt_answers_attempt_question_id_rel?: Prisma.XOR<Prisma.AttemptAnswersNullableScalarRelationFilter, Prisma.AttemptAnswersWhereInput> | null;
};
export type AttemptQuestionsOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    attempt_id?: Prisma.SortOrder;
    paper_question_id?: Prisma.SortOrder;
    display_sort_no?: Prisma.SortOrder;
    option_order?: Prisma.SortOrderInput | Prisma.SortOrder;
    attempt_id_relation?: Prisma.ExamAttemptsOrderByWithRelationInput;
    paper_question_id_relation?: Prisma.PaperQuestionsOrderByWithRelationInput;
    attempt_answers_attempt_question_id_rel?: Prisma.AttemptAnswersOrderByWithRelationInput;
};
export type AttemptQuestionsWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    attempt_id_paper_question_id?: Prisma.AttemptQuestionsAttempt_idPaper_question_idCompoundUniqueInput;
    attempt_id_display_sort_no?: Prisma.AttemptQuestionsAttempt_idDisplay_sort_noCompoundUniqueInput;
    AND?: Prisma.AttemptQuestionsWhereInput | Prisma.AttemptQuestionsWhereInput[];
    OR?: Prisma.AttemptQuestionsWhereInput[];
    NOT?: Prisma.AttemptQuestionsWhereInput | Prisma.AttemptQuestionsWhereInput[];
    attempt_id?: Prisma.UuidFilter<"AttemptQuestions"> | string;
    paper_question_id?: Prisma.UuidFilter<"AttemptQuestions"> | string;
    display_sort_no?: Prisma.IntFilter<"AttemptQuestions"> | number;
    option_order?: Prisma.JsonNullableFilter<"AttemptQuestions">;
    attempt_id_relation?: Prisma.XOR<Prisma.ExamAttemptsScalarRelationFilter, Prisma.ExamAttemptsWhereInput>;
    paper_question_id_relation?: Prisma.XOR<Prisma.PaperQuestionsScalarRelationFilter, Prisma.PaperQuestionsWhereInput>;
    attempt_answers_attempt_question_id_rel?: Prisma.XOR<Prisma.AttemptAnswersNullableScalarRelationFilter, Prisma.AttemptAnswersWhereInput> | null;
}, "id" | "attempt_id_paper_question_id" | "attempt_id_display_sort_no">;
export type AttemptQuestionsOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    attempt_id?: Prisma.SortOrder;
    paper_question_id?: Prisma.SortOrder;
    display_sort_no?: Prisma.SortOrder;
    option_order?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.AttemptQuestionsCountOrderByAggregateInput;
    _avg?: Prisma.AttemptQuestionsAvgOrderByAggregateInput;
    _max?: Prisma.AttemptQuestionsMaxOrderByAggregateInput;
    _min?: Prisma.AttemptQuestionsMinOrderByAggregateInput;
    _sum?: Prisma.AttemptQuestionsSumOrderByAggregateInput;
};
export type AttemptQuestionsScalarWhereWithAggregatesInput = {
    AND?: Prisma.AttemptQuestionsScalarWhereWithAggregatesInput | Prisma.AttemptQuestionsScalarWhereWithAggregatesInput[];
    OR?: Prisma.AttemptQuestionsScalarWhereWithAggregatesInput[];
    NOT?: Prisma.AttemptQuestionsScalarWhereWithAggregatesInput | Prisma.AttemptQuestionsScalarWhereWithAggregatesInput[];
    id?: Prisma.UuidWithAggregatesFilter<"AttemptQuestions"> | string;
    attempt_id?: Prisma.UuidWithAggregatesFilter<"AttemptQuestions"> | string;
    paper_question_id?: Prisma.UuidWithAggregatesFilter<"AttemptQuestions"> | string;
    display_sort_no?: Prisma.IntWithAggregatesFilter<"AttemptQuestions"> | number;
    option_order?: Prisma.JsonNullableWithAggregatesFilter<"AttemptQuestions">;
};
export type AttemptQuestionsCreateInput = {
    id?: string;
    display_sort_no: number;
    option_order?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    attempt_id_relation: Prisma.ExamAttemptsCreateNestedOneWithoutAttempt_questions_attempt_id_relInput;
    paper_question_id_relation: Prisma.PaperQuestionsCreateNestedOneWithoutAttempt_questions_paper_question_id_relInput;
    attempt_answers_attempt_question_id_rel?: Prisma.AttemptAnswersCreateNestedOneWithoutAttempt_question_id_relationInput;
};
export type AttemptQuestionsUncheckedCreateInput = {
    id?: string;
    attempt_id: string;
    paper_question_id: string;
    display_sort_no: number;
    option_order?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    attempt_answers_attempt_question_id_rel?: Prisma.AttemptAnswersUncheckedCreateNestedOneWithoutAttempt_question_id_relationInput;
};
export type AttemptQuestionsUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    display_sort_no?: Prisma.IntFieldUpdateOperationsInput | number;
    option_order?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    attempt_id_relation?: Prisma.ExamAttemptsUpdateOneRequiredWithoutAttempt_questions_attempt_id_relNestedInput;
    paper_question_id_relation?: Prisma.PaperQuestionsUpdateOneRequiredWithoutAttempt_questions_paper_question_id_relNestedInput;
    attempt_answers_attempt_question_id_rel?: Prisma.AttemptAnswersUpdateOneWithoutAttempt_question_id_relationNestedInput;
};
export type AttemptQuestionsUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    attempt_id?: Prisma.StringFieldUpdateOperationsInput | string;
    paper_question_id?: Prisma.StringFieldUpdateOperationsInput | string;
    display_sort_no?: Prisma.IntFieldUpdateOperationsInput | number;
    option_order?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    attempt_answers_attempt_question_id_rel?: Prisma.AttemptAnswersUncheckedUpdateOneWithoutAttempt_question_id_relationNestedInput;
};
export type AttemptQuestionsCreateManyInput = {
    id?: string;
    attempt_id: string;
    paper_question_id: string;
    display_sort_no: number;
    option_order?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
};
export type AttemptQuestionsUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    display_sort_no?: Prisma.IntFieldUpdateOperationsInput | number;
    option_order?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
};
export type AttemptQuestionsUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    attempt_id?: Prisma.StringFieldUpdateOperationsInput | string;
    paper_question_id?: Prisma.StringFieldUpdateOperationsInput | string;
    display_sort_no?: Prisma.IntFieldUpdateOperationsInput | number;
    option_order?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
};
export type AttemptQuestionsListRelationFilter = {
    every?: Prisma.AttemptQuestionsWhereInput;
    some?: Prisma.AttemptQuestionsWhereInput;
    none?: Prisma.AttemptQuestionsWhereInput;
};
export type AttemptQuestionsOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type AttemptQuestionsAttempt_idPaper_question_idCompoundUniqueInput = {
    attempt_id: string;
    paper_question_id: string;
};
export type AttemptQuestionsAttempt_idDisplay_sort_noCompoundUniqueInput = {
    attempt_id: string;
    display_sort_no: number;
};
export type AttemptQuestionsCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    attempt_id?: Prisma.SortOrder;
    paper_question_id?: Prisma.SortOrder;
    display_sort_no?: Prisma.SortOrder;
    option_order?: Prisma.SortOrder;
};
export type AttemptQuestionsAvgOrderByAggregateInput = {
    display_sort_no?: Prisma.SortOrder;
};
export type AttemptQuestionsMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    attempt_id?: Prisma.SortOrder;
    paper_question_id?: Prisma.SortOrder;
    display_sort_no?: Prisma.SortOrder;
};
export type AttemptQuestionsMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    attempt_id?: Prisma.SortOrder;
    paper_question_id?: Prisma.SortOrder;
    display_sort_no?: Prisma.SortOrder;
};
export type AttemptQuestionsSumOrderByAggregateInput = {
    display_sort_no?: Prisma.SortOrder;
};
export type AttemptQuestionsScalarRelationFilter = {
    is?: Prisma.AttemptQuestionsWhereInput;
    isNot?: Prisma.AttemptQuestionsWhereInput;
};
export type AttemptQuestionsCreateNestedManyWithoutPaper_question_id_relationInput = {
    create?: Prisma.XOR<Prisma.AttemptQuestionsCreateWithoutPaper_question_id_relationInput, Prisma.AttemptQuestionsUncheckedCreateWithoutPaper_question_id_relationInput> | Prisma.AttemptQuestionsCreateWithoutPaper_question_id_relationInput[] | Prisma.AttemptQuestionsUncheckedCreateWithoutPaper_question_id_relationInput[];
    connectOrCreate?: Prisma.AttemptQuestionsCreateOrConnectWithoutPaper_question_id_relationInput | Prisma.AttemptQuestionsCreateOrConnectWithoutPaper_question_id_relationInput[];
    createMany?: Prisma.AttemptQuestionsCreateManyPaper_question_id_relationInputEnvelope;
    connect?: Prisma.AttemptQuestionsWhereUniqueInput | Prisma.AttemptQuestionsWhereUniqueInput[];
};
export type AttemptQuestionsUncheckedCreateNestedManyWithoutPaper_question_id_relationInput = {
    create?: Prisma.XOR<Prisma.AttemptQuestionsCreateWithoutPaper_question_id_relationInput, Prisma.AttemptQuestionsUncheckedCreateWithoutPaper_question_id_relationInput> | Prisma.AttemptQuestionsCreateWithoutPaper_question_id_relationInput[] | Prisma.AttemptQuestionsUncheckedCreateWithoutPaper_question_id_relationInput[];
    connectOrCreate?: Prisma.AttemptQuestionsCreateOrConnectWithoutPaper_question_id_relationInput | Prisma.AttemptQuestionsCreateOrConnectWithoutPaper_question_id_relationInput[];
    createMany?: Prisma.AttemptQuestionsCreateManyPaper_question_id_relationInputEnvelope;
    connect?: Prisma.AttemptQuestionsWhereUniqueInput | Prisma.AttemptQuestionsWhereUniqueInput[];
};
export type AttemptQuestionsUpdateManyWithoutPaper_question_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.AttemptQuestionsCreateWithoutPaper_question_id_relationInput, Prisma.AttemptQuestionsUncheckedCreateWithoutPaper_question_id_relationInput> | Prisma.AttemptQuestionsCreateWithoutPaper_question_id_relationInput[] | Prisma.AttemptQuestionsUncheckedCreateWithoutPaper_question_id_relationInput[];
    connectOrCreate?: Prisma.AttemptQuestionsCreateOrConnectWithoutPaper_question_id_relationInput | Prisma.AttemptQuestionsCreateOrConnectWithoutPaper_question_id_relationInput[];
    upsert?: Prisma.AttemptQuestionsUpsertWithWhereUniqueWithoutPaper_question_id_relationInput | Prisma.AttemptQuestionsUpsertWithWhereUniqueWithoutPaper_question_id_relationInput[];
    createMany?: Prisma.AttemptQuestionsCreateManyPaper_question_id_relationInputEnvelope;
    set?: Prisma.AttemptQuestionsWhereUniqueInput | Prisma.AttemptQuestionsWhereUniqueInput[];
    disconnect?: Prisma.AttemptQuestionsWhereUniqueInput | Prisma.AttemptQuestionsWhereUniqueInput[];
    delete?: Prisma.AttemptQuestionsWhereUniqueInput | Prisma.AttemptQuestionsWhereUniqueInput[];
    connect?: Prisma.AttemptQuestionsWhereUniqueInput | Prisma.AttemptQuestionsWhereUniqueInput[];
    update?: Prisma.AttemptQuestionsUpdateWithWhereUniqueWithoutPaper_question_id_relationInput | Prisma.AttemptQuestionsUpdateWithWhereUniqueWithoutPaper_question_id_relationInput[];
    updateMany?: Prisma.AttemptQuestionsUpdateManyWithWhereWithoutPaper_question_id_relationInput | Prisma.AttemptQuestionsUpdateManyWithWhereWithoutPaper_question_id_relationInput[];
    deleteMany?: Prisma.AttemptQuestionsScalarWhereInput | Prisma.AttemptQuestionsScalarWhereInput[];
};
export type AttemptQuestionsUncheckedUpdateManyWithoutPaper_question_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.AttemptQuestionsCreateWithoutPaper_question_id_relationInput, Prisma.AttemptQuestionsUncheckedCreateWithoutPaper_question_id_relationInput> | Prisma.AttemptQuestionsCreateWithoutPaper_question_id_relationInput[] | Prisma.AttemptQuestionsUncheckedCreateWithoutPaper_question_id_relationInput[];
    connectOrCreate?: Prisma.AttemptQuestionsCreateOrConnectWithoutPaper_question_id_relationInput | Prisma.AttemptQuestionsCreateOrConnectWithoutPaper_question_id_relationInput[];
    upsert?: Prisma.AttemptQuestionsUpsertWithWhereUniqueWithoutPaper_question_id_relationInput | Prisma.AttemptQuestionsUpsertWithWhereUniqueWithoutPaper_question_id_relationInput[];
    createMany?: Prisma.AttemptQuestionsCreateManyPaper_question_id_relationInputEnvelope;
    set?: Prisma.AttemptQuestionsWhereUniqueInput | Prisma.AttemptQuestionsWhereUniqueInput[];
    disconnect?: Prisma.AttemptQuestionsWhereUniqueInput | Prisma.AttemptQuestionsWhereUniqueInput[];
    delete?: Prisma.AttemptQuestionsWhereUniqueInput | Prisma.AttemptQuestionsWhereUniqueInput[];
    connect?: Prisma.AttemptQuestionsWhereUniqueInput | Prisma.AttemptQuestionsWhereUniqueInput[];
    update?: Prisma.AttemptQuestionsUpdateWithWhereUniqueWithoutPaper_question_id_relationInput | Prisma.AttemptQuestionsUpdateWithWhereUniqueWithoutPaper_question_id_relationInput[];
    updateMany?: Prisma.AttemptQuestionsUpdateManyWithWhereWithoutPaper_question_id_relationInput | Prisma.AttemptQuestionsUpdateManyWithWhereWithoutPaper_question_id_relationInput[];
    deleteMany?: Prisma.AttemptQuestionsScalarWhereInput | Prisma.AttemptQuestionsScalarWhereInput[];
};
export type AttemptQuestionsCreateNestedManyWithoutAttempt_id_relationInput = {
    create?: Prisma.XOR<Prisma.AttemptQuestionsCreateWithoutAttempt_id_relationInput, Prisma.AttemptQuestionsUncheckedCreateWithoutAttempt_id_relationInput> | Prisma.AttemptQuestionsCreateWithoutAttempt_id_relationInput[] | Prisma.AttemptQuestionsUncheckedCreateWithoutAttempt_id_relationInput[];
    connectOrCreate?: Prisma.AttemptQuestionsCreateOrConnectWithoutAttempt_id_relationInput | Prisma.AttemptQuestionsCreateOrConnectWithoutAttempt_id_relationInput[];
    createMany?: Prisma.AttemptQuestionsCreateManyAttempt_id_relationInputEnvelope;
    connect?: Prisma.AttemptQuestionsWhereUniqueInput | Prisma.AttemptQuestionsWhereUniqueInput[];
};
export type AttemptQuestionsUncheckedCreateNestedManyWithoutAttempt_id_relationInput = {
    create?: Prisma.XOR<Prisma.AttemptQuestionsCreateWithoutAttempt_id_relationInput, Prisma.AttemptQuestionsUncheckedCreateWithoutAttempt_id_relationInput> | Prisma.AttemptQuestionsCreateWithoutAttempt_id_relationInput[] | Prisma.AttemptQuestionsUncheckedCreateWithoutAttempt_id_relationInput[];
    connectOrCreate?: Prisma.AttemptQuestionsCreateOrConnectWithoutAttempt_id_relationInput | Prisma.AttemptQuestionsCreateOrConnectWithoutAttempt_id_relationInput[];
    createMany?: Prisma.AttemptQuestionsCreateManyAttempt_id_relationInputEnvelope;
    connect?: Prisma.AttemptQuestionsWhereUniqueInput | Prisma.AttemptQuestionsWhereUniqueInput[];
};
export type AttemptQuestionsUpdateManyWithoutAttempt_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.AttemptQuestionsCreateWithoutAttempt_id_relationInput, Prisma.AttemptQuestionsUncheckedCreateWithoutAttempt_id_relationInput> | Prisma.AttemptQuestionsCreateWithoutAttempt_id_relationInput[] | Prisma.AttemptQuestionsUncheckedCreateWithoutAttempt_id_relationInput[];
    connectOrCreate?: Prisma.AttemptQuestionsCreateOrConnectWithoutAttempt_id_relationInput | Prisma.AttemptQuestionsCreateOrConnectWithoutAttempt_id_relationInput[];
    upsert?: Prisma.AttemptQuestionsUpsertWithWhereUniqueWithoutAttempt_id_relationInput | Prisma.AttemptQuestionsUpsertWithWhereUniqueWithoutAttempt_id_relationInput[];
    createMany?: Prisma.AttemptQuestionsCreateManyAttempt_id_relationInputEnvelope;
    set?: Prisma.AttemptQuestionsWhereUniqueInput | Prisma.AttemptQuestionsWhereUniqueInput[];
    disconnect?: Prisma.AttemptQuestionsWhereUniqueInput | Prisma.AttemptQuestionsWhereUniqueInput[];
    delete?: Prisma.AttemptQuestionsWhereUniqueInput | Prisma.AttemptQuestionsWhereUniqueInput[];
    connect?: Prisma.AttemptQuestionsWhereUniqueInput | Prisma.AttemptQuestionsWhereUniqueInput[];
    update?: Prisma.AttemptQuestionsUpdateWithWhereUniqueWithoutAttempt_id_relationInput | Prisma.AttemptQuestionsUpdateWithWhereUniqueWithoutAttempt_id_relationInput[];
    updateMany?: Prisma.AttemptQuestionsUpdateManyWithWhereWithoutAttempt_id_relationInput | Prisma.AttemptQuestionsUpdateManyWithWhereWithoutAttempt_id_relationInput[];
    deleteMany?: Prisma.AttemptQuestionsScalarWhereInput | Prisma.AttemptQuestionsScalarWhereInput[];
};
export type AttemptQuestionsUncheckedUpdateManyWithoutAttempt_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.AttemptQuestionsCreateWithoutAttempt_id_relationInput, Prisma.AttemptQuestionsUncheckedCreateWithoutAttempt_id_relationInput> | Prisma.AttemptQuestionsCreateWithoutAttempt_id_relationInput[] | Prisma.AttemptQuestionsUncheckedCreateWithoutAttempt_id_relationInput[];
    connectOrCreate?: Prisma.AttemptQuestionsCreateOrConnectWithoutAttempt_id_relationInput | Prisma.AttemptQuestionsCreateOrConnectWithoutAttempt_id_relationInput[];
    upsert?: Prisma.AttemptQuestionsUpsertWithWhereUniqueWithoutAttempt_id_relationInput | Prisma.AttemptQuestionsUpsertWithWhereUniqueWithoutAttempt_id_relationInput[];
    createMany?: Prisma.AttemptQuestionsCreateManyAttempt_id_relationInputEnvelope;
    set?: Prisma.AttemptQuestionsWhereUniqueInput | Prisma.AttemptQuestionsWhereUniqueInput[];
    disconnect?: Prisma.AttemptQuestionsWhereUniqueInput | Prisma.AttemptQuestionsWhereUniqueInput[];
    delete?: Prisma.AttemptQuestionsWhereUniqueInput | Prisma.AttemptQuestionsWhereUniqueInput[];
    connect?: Prisma.AttemptQuestionsWhereUniqueInput | Prisma.AttemptQuestionsWhereUniqueInput[];
    update?: Prisma.AttemptQuestionsUpdateWithWhereUniqueWithoutAttempt_id_relationInput | Prisma.AttemptQuestionsUpdateWithWhereUniqueWithoutAttempt_id_relationInput[];
    updateMany?: Prisma.AttemptQuestionsUpdateManyWithWhereWithoutAttempt_id_relationInput | Prisma.AttemptQuestionsUpdateManyWithWhereWithoutAttempt_id_relationInput[];
    deleteMany?: Prisma.AttemptQuestionsScalarWhereInput | Prisma.AttemptQuestionsScalarWhereInput[];
};
export type AttemptQuestionsCreateNestedOneWithoutAttempt_answers_attempt_question_id_relInput = {
    create?: Prisma.XOR<Prisma.AttemptQuestionsCreateWithoutAttempt_answers_attempt_question_id_relInput, Prisma.AttemptQuestionsUncheckedCreateWithoutAttempt_answers_attempt_question_id_relInput>;
    connectOrCreate?: Prisma.AttemptQuestionsCreateOrConnectWithoutAttempt_answers_attempt_question_id_relInput;
    connect?: Prisma.AttemptQuestionsWhereUniqueInput;
};
export type AttemptQuestionsUpdateOneRequiredWithoutAttempt_answers_attempt_question_id_relNestedInput = {
    create?: Prisma.XOR<Prisma.AttemptQuestionsCreateWithoutAttempt_answers_attempt_question_id_relInput, Prisma.AttemptQuestionsUncheckedCreateWithoutAttempt_answers_attempt_question_id_relInput>;
    connectOrCreate?: Prisma.AttemptQuestionsCreateOrConnectWithoutAttempt_answers_attempt_question_id_relInput;
    upsert?: Prisma.AttemptQuestionsUpsertWithoutAttempt_answers_attempt_question_id_relInput;
    connect?: Prisma.AttemptQuestionsWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.AttemptQuestionsUpdateToOneWithWhereWithoutAttempt_answers_attempt_question_id_relInput, Prisma.AttemptQuestionsUpdateWithoutAttempt_answers_attempt_question_id_relInput>, Prisma.AttemptQuestionsUncheckedUpdateWithoutAttempt_answers_attempt_question_id_relInput>;
};
export type AttemptQuestionsCreateWithoutPaper_question_id_relationInput = {
    id?: string;
    display_sort_no: number;
    option_order?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    attempt_id_relation: Prisma.ExamAttemptsCreateNestedOneWithoutAttempt_questions_attempt_id_relInput;
    attempt_answers_attempt_question_id_rel?: Prisma.AttemptAnswersCreateNestedOneWithoutAttempt_question_id_relationInput;
};
export type AttemptQuestionsUncheckedCreateWithoutPaper_question_id_relationInput = {
    id?: string;
    attempt_id: string;
    display_sort_no: number;
    option_order?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    attempt_answers_attempt_question_id_rel?: Prisma.AttemptAnswersUncheckedCreateNestedOneWithoutAttempt_question_id_relationInput;
};
export type AttemptQuestionsCreateOrConnectWithoutPaper_question_id_relationInput = {
    where: Prisma.AttemptQuestionsWhereUniqueInput;
    create: Prisma.XOR<Prisma.AttemptQuestionsCreateWithoutPaper_question_id_relationInput, Prisma.AttemptQuestionsUncheckedCreateWithoutPaper_question_id_relationInput>;
};
export type AttemptQuestionsCreateManyPaper_question_id_relationInputEnvelope = {
    data: Prisma.AttemptQuestionsCreateManyPaper_question_id_relationInput | Prisma.AttemptQuestionsCreateManyPaper_question_id_relationInput[];
    skipDuplicates?: boolean;
};
export type AttemptQuestionsUpsertWithWhereUniqueWithoutPaper_question_id_relationInput = {
    where: Prisma.AttemptQuestionsWhereUniqueInput;
    update: Prisma.XOR<Prisma.AttemptQuestionsUpdateWithoutPaper_question_id_relationInput, Prisma.AttemptQuestionsUncheckedUpdateWithoutPaper_question_id_relationInput>;
    create: Prisma.XOR<Prisma.AttemptQuestionsCreateWithoutPaper_question_id_relationInput, Prisma.AttemptQuestionsUncheckedCreateWithoutPaper_question_id_relationInput>;
};
export type AttemptQuestionsUpdateWithWhereUniqueWithoutPaper_question_id_relationInput = {
    where: Prisma.AttemptQuestionsWhereUniqueInput;
    data: Prisma.XOR<Prisma.AttemptQuestionsUpdateWithoutPaper_question_id_relationInput, Prisma.AttemptQuestionsUncheckedUpdateWithoutPaper_question_id_relationInput>;
};
export type AttemptQuestionsUpdateManyWithWhereWithoutPaper_question_id_relationInput = {
    where: Prisma.AttemptQuestionsScalarWhereInput;
    data: Prisma.XOR<Prisma.AttemptQuestionsUpdateManyMutationInput, Prisma.AttemptQuestionsUncheckedUpdateManyWithoutPaper_question_id_relationInput>;
};
export type AttemptQuestionsScalarWhereInput = {
    AND?: Prisma.AttemptQuestionsScalarWhereInput | Prisma.AttemptQuestionsScalarWhereInput[];
    OR?: Prisma.AttemptQuestionsScalarWhereInput[];
    NOT?: Prisma.AttemptQuestionsScalarWhereInput | Prisma.AttemptQuestionsScalarWhereInput[];
    id?: Prisma.UuidFilter<"AttemptQuestions"> | string;
    attempt_id?: Prisma.UuidFilter<"AttemptQuestions"> | string;
    paper_question_id?: Prisma.UuidFilter<"AttemptQuestions"> | string;
    display_sort_no?: Prisma.IntFilter<"AttemptQuestions"> | number;
    option_order?: Prisma.JsonNullableFilter<"AttemptQuestions">;
};
export type AttemptQuestionsCreateWithoutAttempt_id_relationInput = {
    id?: string;
    display_sort_no: number;
    option_order?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    paper_question_id_relation: Prisma.PaperQuestionsCreateNestedOneWithoutAttempt_questions_paper_question_id_relInput;
    attempt_answers_attempt_question_id_rel?: Prisma.AttemptAnswersCreateNestedOneWithoutAttempt_question_id_relationInput;
};
export type AttemptQuestionsUncheckedCreateWithoutAttempt_id_relationInput = {
    id?: string;
    paper_question_id: string;
    display_sort_no: number;
    option_order?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    attempt_answers_attempt_question_id_rel?: Prisma.AttemptAnswersUncheckedCreateNestedOneWithoutAttempt_question_id_relationInput;
};
export type AttemptQuestionsCreateOrConnectWithoutAttempt_id_relationInput = {
    where: Prisma.AttemptQuestionsWhereUniqueInput;
    create: Prisma.XOR<Prisma.AttemptQuestionsCreateWithoutAttempt_id_relationInput, Prisma.AttemptQuestionsUncheckedCreateWithoutAttempt_id_relationInput>;
};
export type AttemptQuestionsCreateManyAttempt_id_relationInputEnvelope = {
    data: Prisma.AttemptQuestionsCreateManyAttempt_id_relationInput | Prisma.AttemptQuestionsCreateManyAttempt_id_relationInput[];
    skipDuplicates?: boolean;
};
export type AttemptQuestionsUpsertWithWhereUniqueWithoutAttempt_id_relationInput = {
    where: Prisma.AttemptQuestionsWhereUniqueInput;
    update: Prisma.XOR<Prisma.AttemptQuestionsUpdateWithoutAttempt_id_relationInput, Prisma.AttemptQuestionsUncheckedUpdateWithoutAttempt_id_relationInput>;
    create: Prisma.XOR<Prisma.AttemptQuestionsCreateWithoutAttempt_id_relationInput, Prisma.AttemptQuestionsUncheckedCreateWithoutAttempt_id_relationInput>;
};
export type AttemptQuestionsUpdateWithWhereUniqueWithoutAttempt_id_relationInput = {
    where: Prisma.AttemptQuestionsWhereUniqueInput;
    data: Prisma.XOR<Prisma.AttemptQuestionsUpdateWithoutAttempt_id_relationInput, Prisma.AttemptQuestionsUncheckedUpdateWithoutAttempt_id_relationInput>;
};
export type AttemptQuestionsUpdateManyWithWhereWithoutAttempt_id_relationInput = {
    where: Prisma.AttemptQuestionsScalarWhereInput;
    data: Prisma.XOR<Prisma.AttemptQuestionsUpdateManyMutationInput, Prisma.AttemptQuestionsUncheckedUpdateManyWithoutAttempt_id_relationInput>;
};
export type AttemptQuestionsCreateWithoutAttempt_answers_attempt_question_id_relInput = {
    id?: string;
    display_sort_no: number;
    option_order?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    attempt_id_relation: Prisma.ExamAttemptsCreateNestedOneWithoutAttempt_questions_attempt_id_relInput;
    paper_question_id_relation: Prisma.PaperQuestionsCreateNestedOneWithoutAttempt_questions_paper_question_id_relInput;
};
export type AttemptQuestionsUncheckedCreateWithoutAttempt_answers_attempt_question_id_relInput = {
    id?: string;
    attempt_id: string;
    paper_question_id: string;
    display_sort_no: number;
    option_order?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
};
export type AttemptQuestionsCreateOrConnectWithoutAttempt_answers_attempt_question_id_relInput = {
    where: Prisma.AttemptQuestionsWhereUniqueInput;
    create: Prisma.XOR<Prisma.AttemptQuestionsCreateWithoutAttempt_answers_attempt_question_id_relInput, Prisma.AttemptQuestionsUncheckedCreateWithoutAttempt_answers_attempt_question_id_relInput>;
};
export type AttemptQuestionsUpsertWithoutAttempt_answers_attempt_question_id_relInput = {
    update: Prisma.XOR<Prisma.AttemptQuestionsUpdateWithoutAttempt_answers_attempt_question_id_relInput, Prisma.AttemptQuestionsUncheckedUpdateWithoutAttempt_answers_attempt_question_id_relInput>;
    create: Prisma.XOR<Prisma.AttemptQuestionsCreateWithoutAttempt_answers_attempt_question_id_relInput, Prisma.AttemptQuestionsUncheckedCreateWithoutAttempt_answers_attempt_question_id_relInput>;
    where?: Prisma.AttemptQuestionsWhereInput;
};
export type AttemptQuestionsUpdateToOneWithWhereWithoutAttempt_answers_attempt_question_id_relInput = {
    where?: Prisma.AttemptQuestionsWhereInput;
    data: Prisma.XOR<Prisma.AttemptQuestionsUpdateWithoutAttempt_answers_attempt_question_id_relInput, Prisma.AttemptQuestionsUncheckedUpdateWithoutAttempt_answers_attempt_question_id_relInput>;
};
export type AttemptQuestionsUpdateWithoutAttempt_answers_attempt_question_id_relInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    display_sort_no?: Prisma.IntFieldUpdateOperationsInput | number;
    option_order?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    attempt_id_relation?: Prisma.ExamAttemptsUpdateOneRequiredWithoutAttempt_questions_attempt_id_relNestedInput;
    paper_question_id_relation?: Prisma.PaperQuestionsUpdateOneRequiredWithoutAttempt_questions_paper_question_id_relNestedInput;
};
export type AttemptQuestionsUncheckedUpdateWithoutAttempt_answers_attempt_question_id_relInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    attempt_id?: Prisma.StringFieldUpdateOperationsInput | string;
    paper_question_id?: Prisma.StringFieldUpdateOperationsInput | string;
    display_sort_no?: Prisma.IntFieldUpdateOperationsInput | number;
    option_order?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
};
export type AttemptQuestionsCreateManyPaper_question_id_relationInput = {
    id?: string;
    attempt_id: string;
    display_sort_no: number;
    option_order?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
};
export type AttemptQuestionsUpdateWithoutPaper_question_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    display_sort_no?: Prisma.IntFieldUpdateOperationsInput | number;
    option_order?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    attempt_id_relation?: Prisma.ExamAttemptsUpdateOneRequiredWithoutAttempt_questions_attempt_id_relNestedInput;
    attempt_answers_attempt_question_id_rel?: Prisma.AttemptAnswersUpdateOneWithoutAttempt_question_id_relationNestedInput;
};
export type AttemptQuestionsUncheckedUpdateWithoutPaper_question_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    attempt_id?: Prisma.StringFieldUpdateOperationsInput | string;
    display_sort_no?: Prisma.IntFieldUpdateOperationsInput | number;
    option_order?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    attempt_answers_attempt_question_id_rel?: Prisma.AttemptAnswersUncheckedUpdateOneWithoutAttempt_question_id_relationNestedInput;
};
export type AttemptQuestionsUncheckedUpdateManyWithoutPaper_question_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    attempt_id?: Prisma.StringFieldUpdateOperationsInput | string;
    display_sort_no?: Prisma.IntFieldUpdateOperationsInput | number;
    option_order?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
};
export type AttemptQuestionsCreateManyAttempt_id_relationInput = {
    id?: string;
    paper_question_id: string;
    display_sort_no: number;
    option_order?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
};
export type AttemptQuestionsUpdateWithoutAttempt_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    display_sort_no?: Prisma.IntFieldUpdateOperationsInput | number;
    option_order?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    paper_question_id_relation?: Prisma.PaperQuestionsUpdateOneRequiredWithoutAttempt_questions_paper_question_id_relNestedInput;
    attempt_answers_attempt_question_id_rel?: Prisma.AttemptAnswersUpdateOneWithoutAttempt_question_id_relationNestedInput;
};
export type AttemptQuestionsUncheckedUpdateWithoutAttempt_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    paper_question_id?: Prisma.StringFieldUpdateOperationsInput | string;
    display_sort_no?: Prisma.IntFieldUpdateOperationsInput | number;
    option_order?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    attempt_answers_attempt_question_id_rel?: Prisma.AttemptAnswersUncheckedUpdateOneWithoutAttempt_question_id_relationNestedInput;
};
export type AttemptQuestionsUncheckedUpdateManyWithoutAttempt_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    paper_question_id?: Prisma.StringFieldUpdateOperationsInput | string;
    display_sort_no?: Prisma.IntFieldUpdateOperationsInput | number;
    option_order?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
};
export type AttemptQuestionsSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    attempt_id?: boolean;
    paper_question_id?: boolean;
    display_sort_no?: boolean;
    option_order?: boolean;
    attempt_id_relation?: boolean | Prisma.ExamAttemptsDefaultArgs<ExtArgs>;
    paper_question_id_relation?: boolean | Prisma.PaperQuestionsDefaultArgs<ExtArgs>;
    attempt_answers_attempt_question_id_rel?: boolean | Prisma.AttemptQuestions$attempt_answers_attempt_question_id_relArgs<ExtArgs>;
}, ExtArgs["result"]["attemptQuestions"]>;
export type AttemptQuestionsSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    attempt_id?: boolean;
    paper_question_id?: boolean;
    display_sort_no?: boolean;
    option_order?: boolean;
    attempt_id_relation?: boolean | Prisma.ExamAttemptsDefaultArgs<ExtArgs>;
    paper_question_id_relation?: boolean | Prisma.PaperQuestionsDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["attemptQuestions"]>;
export type AttemptQuestionsSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    attempt_id?: boolean;
    paper_question_id?: boolean;
    display_sort_no?: boolean;
    option_order?: boolean;
    attempt_id_relation?: boolean | Prisma.ExamAttemptsDefaultArgs<ExtArgs>;
    paper_question_id_relation?: boolean | Prisma.PaperQuestionsDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["attemptQuestions"]>;
export type AttemptQuestionsSelectScalar = {
    id?: boolean;
    attempt_id?: boolean;
    paper_question_id?: boolean;
    display_sort_no?: boolean;
    option_order?: boolean;
};
export type AttemptQuestionsOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "attempt_id" | "paper_question_id" | "display_sort_no" | "option_order", ExtArgs["result"]["attemptQuestions"]>;
export type AttemptQuestionsInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    attempt_id_relation?: boolean | Prisma.ExamAttemptsDefaultArgs<ExtArgs>;
    paper_question_id_relation?: boolean | Prisma.PaperQuestionsDefaultArgs<ExtArgs>;
    attempt_answers_attempt_question_id_rel?: boolean | Prisma.AttemptQuestions$attempt_answers_attempt_question_id_relArgs<ExtArgs>;
};
export type AttemptQuestionsIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    attempt_id_relation?: boolean | Prisma.ExamAttemptsDefaultArgs<ExtArgs>;
    paper_question_id_relation?: boolean | Prisma.PaperQuestionsDefaultArgs<ExtArgs>;
};
export type AttemptQuestionsIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    attempt_id_relation?: boolean | Prisma.ExamAttemptsDefaultArgs<ExtArgs>;
    paper_question_id_relation?: boolean | Prisma.PaperQuestionsDefaultArgs<ExtArgs>;
};
export type $AttemptQuestionsPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "AttemptQuestions";
    objects: {
        attempt_id_relation: Prisma.$ExamAttemptsPayload<ExtArgs>;
        paper_question_id_relation: Prisma.$PaperQuestionsPayload<ExtArgs>;
        attempt_answers_attempt_question_id_rel: Prisma.$AttemptAnswersPayload<ExtArgs> | null;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        attempt_id: string;
        paper_question_id: string;
        display_sort_no: number;
        option_order: runtime.JsonValue | null;
    }, ExtArgs["result"]["attemptQuestions"]>;
    composites: {};
};
export type AttemptQuestionsGetPayload<S extends boolean | null | undefined | AttemptQuestionsDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$AttemptQuestionsPayload, S>;
export type AttemptQuestionsCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<AttemptQuestionsFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: AttemptQuestionsCountAggregateInputType | true;
};
export interface AttemptQuestionsDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['AttemptQuestions'];
        meta: {
            name: 'AttemptQuestions';
        };
    };
    findUnique<T extends AttemptQuestionsFindUniqueArgs>(args: Prisma.SelectSubset<T, AttemptQuestionsFindUniqueArgs<ExtArgs>>): Prisma.Prisma__AttemptQuestionsClient<runtime.Types.Result.GetResult<Prisma.$AttemptQuestionsPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends AttemptQuestionsFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, AttemptQuestionsFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__AttemptQuestionsClient<runtime.Types.Result.GetResult<Prisma.$AttemptQuestionsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends AttemptQuestionsFindFirstArgs>(args?: Prisma.SelectSubset<T, AttemptQuestionsFindFirstArgs<ExtArgs>>): Prisma.Prisma__AttemptQuestionsClient<runtime.Types.Result.GetResult<Prisma.$AttemptQuestionsPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends AttemptQuestionsFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, AttemptQuestionsFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__AttemptQuestionsClient<runtime.Types.Result.GetResult<Prisma.$AttemptQuestionsPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends AttemptQuestionsFindManyArgs>(args?: Prisma.SelectSubset<T, AttemptQuestionsFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AttemptQuestionsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends AttemptQuestionsCreateArgs>(args: Prisma.SelectSubset<T, AttemptQuestionsCreateArgs<ExtArgs>>): Prisma.Prisma__AttemptQuestionsClient<runtime.Types.Result.GetResult<Prisma.$AttemptQuestionsPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends AttemptQuestionsCreateManyArgs>(args?: Prisma.SelectSubset<T, AttemptQuestionsCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends AttemptQuestionsCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, AttemptQuestionsCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AttemptQuestionsPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends AttemptQuestionsDeleteArgs>(args: Prisma.SelectSubset<T, AttemptQuestionsDeleteArgs<ExtArgs>>): Prisma.Prisma__AttemptQuestionsClient<runtime.Types.Result.GetResult<Prisma.$AttemptQuestionsPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends AttemptQuestionsUpdateArgs>(args: Prisma.SelectSubset<T, AttemptQuestionsUpdateArgs<ExtArgs>>): Prisma.Prisma__AttemptQuestionsClient<runtime.Types.Result.GetResult<Prisma.$AttemptQuestionsPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends AttemptQuestionsDeleteManyArgs>(args?: Prisma.SelectSubset<T, AttemptQuestionsDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends AttemptQuestionsUpdateManyArgs>(args: Prisma.SelectSubset<T, AttemptQuestionsUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends AttemptQuestionsUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, AttemptQuestionsUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AttemptQuestionsPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends AttemptQuestionsUpsertArgs>(args: Prisma.SelectSubset<T, AttemptQuestionsUpsertArgs<ExtArgs>>): Prisma.Prisma__AttemptQuestionsClient<runtime.Types.Result.GetResult<Prisma.$AttemptQuestionsPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends AttemptQuestionsCountArgs>(args?: Prisma.Subset<T, AttemptQuestionsCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], AttemptQuestionsCountAggregateOutputType> : number>;
    aggregate<T extends AttemptQuestionsAggregateArgs>(args: Prisma.Subset<T, AttemptQuestionsAggregateArgs>): Prisma.PrismaPromise<GetAttemptQuestionsAggregateType<T>>;
    groupBy<T extends AttemptQuestionsGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: AttemptQuestionsGroupByArgs['orderBy'];
    } : {
        orderBy?: AttemptQuestionsGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, AttemptQuestionsGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAttemptQuestionsGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: AttemptQuestionsFieldRefs;
}
export interface Prisma__AttemptQuestionsClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    attempt_id_relation<T extends Prisma.ExamAttemptsDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.ExamAttemptsDefaultArgs<ExtArgs>>): Prisma.Prisma__ExamAttemptsClient<runtime.Types.Result.GetResult<Prisma.$ExamAttemptsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    paper_question_id_relation<T extends Prisma.PaperQuestionsDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.PaperQuestionsDefaultArgs<ExtArgs>>): Prisma.Prisma__PaperQuestionsClient<runtime.Types.Result.GetResult<Prisma.$PaperQuestionsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    attempt_answers_attempt_question_id_rel<T extends Prisma.AttemptQuestions$attempt_answers_attempt_question_id_relArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.AttemptQuestions$attempt_answers_attempt_question_id_relArgs<ExtArgs>>): Prisma.Prisma__AttemptAnswersClient<runtime.Types.Result.GetResult<Prisma.$AttemptAnswersPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface AttemptQuestionsFieldRefs {
    readonly id: Prisma.FieldRef<"AttemptQuestions", 'String'>;
    readonly attempt_id: Prisma.FieldRef<"AttemptQuestions", 'String'>;
    readonly paper_question_id: Prisma.FieldRef<"AttemptQuestions", 'String'>;
    readonly display_sort_no: Prisma.FieldRef<"AttemptQuestions", 'Int'>;
    readonly option_order: Prisma.FieldRef<"AttemptQuestions", 'Json'>;
}
export type AttemptQuestionsFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AttemptQuestionsSelect<ExtArgs> | null;
    omit?: Prisma.AttemptQuestionsOmit<ExtArgs> | null;
    include?: Prisma.AttemptQuestionsInclude<ExtArgs> | null;
    where: Prisma.AttemptQuestionsWhereUniqueInput;
};
export type AttemptQuestionsFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AttemptQuestionsSelect<ExtArgs> | null;
    omit?: Prisma.AttemptQuestionsOmit<ExtArgs> | null;
    include?: Prisma.AttemptQuestionsInclude<ExtArgs> | null;
    where: Prisma.AttemptQuestionsWhereUniqueInput;
};
export type AttemptQuestionsFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AttemptQuestionsSelect<ExtArgs> | null;
    omit?: Prisma.AttemptQuestionsOmit<ExtArgs> | null;
    include?: Prisma.AttemptQuestionsInclude<ExtArgs> | null;
    where?: Prisma.AttemptQuestionsWhereInput;
    orderBy?: Prisma.AttemptQuestionsOrderByWithRelationInput | Prisma.AttemptQuestionsOrderByWithRelationInput[];
    cursor?: Prisma.AttemptQuestionsWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.AttemptQuestionsScalarFieldEnum | Prisma.AttemptQuestionsScalarFieldEnum[];
};
export type AttemptQuestionsFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AttemptQuestionsSelect<ExtArgs> | null;
    omit?: Prisma.AttemptQuestionsOmit<ExtArgs> | null;
    include?: Prisma.AttemptQuestionsInclude<ExtArgs> | null;
    where?: Prisma.AttemptQuestionsWhereInput;
    orderBy?: Prisma.AttemptQuestionsOrderByWithRelationInput | Prisma.AttemptQuestionsOrderByWithRelationInput[];
    cursor?: Prisma.AttemptQuestionsWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.AttemptQuestionsScalarFieldEnum | Prisma.AttemptQuestionsScalarFieldEnum[];
};
export type AttemptQuestionsFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AttemptQuestionsSelect<ExtArgs> | null;
    omit?: Prisma.AttemptQuestionsOmit<ExtArgs> | null;
    include?: Prisma.AttemptQuestionsInclude<ExtArgs> | null;
    where?: Prisma.AttemptQuestionsWhereInput;
    orderBy?: Prisma.AttemptQuestionsOrderByWithRelationInput | Prisma.AttemptQuestionsOrderByWithRelationInput[];
    cursor?: Prisma.AttemptQuestionsWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.AttemptQuestionsScalarFieldEnum | Prisma.AttemptQuestionsScalarFieldEnum[];
};
export type AttemptQuestionsCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AttemptQuestionsSelect<ExtArgs> | null;
    omit?: Prisma.AttemptQuestionsOmit<ExtArgs> | null;
    include?: Prisma.AttemptQuestionsInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.AttemptQuestionsCreateInput, Prisma.AttemptQuestionsUncheckedCreateInput>;
};
export type AttemptQuestionsCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.AttemptQuestionsCreateManyInput | Prisma.AttemptQuestionsCreateManyInput[];
    skipDuplicates?: boolean;
};
export type AttemptQuestionsCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AttemptQuestionsSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.AttemptQuestionsOmit<ExtArgs> | null;
    data: Prisma.AttemptQuestionsCreateManyInput | Prisma.AttemptQuestionsCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.AttemptQuestionsIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type AttemptQuestionsUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AttemptQuestionsSelect<ExtArgs> | null;
    omit?: Prisma.AttemptQuestionsOmit<ExtArgs> | null;
    include?: Prisma.AttemptQuestionsInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.AttemptQuestionsUpdateInput, Prisma.AttemptQuestionsUncheckedUpdateInput>;
    where: Prisma.AttemptQuestionsWhereUniqueInput;
};
export type AttemptQuestionsUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.AttemptQuestionsUpdateManyMutationInput, Prisma.AttemptQuestionsUncheckedUpdateManyInput>;
    where?: Prisma.AttemptQuestionsWhereInput;
    limit?: number;
};
export type AttemptQuestionsUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AttemptQuestionsSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.AttemptQuestionsOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.AttemptQuestionsUpdateManyMutationInput, Prisma.AttemptQuestionsUncheckedUpdateManyInput>;
    where?: Prisma.AttemptQuestionsWhereInput;
    limit?: number;
    include?: Prisma.AttemptQuestionsIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type AttemptQuestionsUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AttemptQuestionsSelect<ExtArgs> | null;
    omit?: Prisma.AttemptQuestionsOmit<ExtArgs> | null;
    include?: Prisma.AttemptQuestionsInclude<ExtArgs> | null;
    where: Prisma.AttemptQuestionsWhereUniqueInput;
    create: Prisma.XOR<Prisma.AttemptQuestionsCreateInput, Prisma.AttemptQuestionsUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.AttemptQuestionsUpdateInput, Prisma.AttemptQuestionsUncheckedUpdateInput>;
};
export type AttemptQuestionsDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AttemptQuestionsSelect<ExtArgs> | null;
    omit?: Prisma.AttemptQuestionsOmit<ExtArgs> | null;
    include?: Prisma.AttemptQuestionsInclude<ExtArgs> | null;
    where: Prisma.AttemptQuestionsWhereUniqueInput;
};
export type AttemptQuestionsDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AttemptQuestionsWhereInput;
    limit?: number;
};
export type AttemptQuestions$attempt_answers_attempt_question_id_relArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AttemptAnswersSelect<ExtArgs> | null;
    omit?: Prisma.AttemptAnswersOmit<ExtArgs> | null;
    include?: Prisma.AttemptAnswersInclude<ExtArgs> | null;
    where?: Prisma.AttemptAnswersWhereInput;
};
export type AttemptQuestionsDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AttemptQuestionsSelect<ExtArgs> | null;
    omit?: Prisma.AttemptQuestionsOmit<ExtArgs> | null;
    include?: Prisma.AttemptQuestionsInclude<ExtArgs> | null;
};
