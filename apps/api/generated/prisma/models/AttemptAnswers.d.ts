import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type AttemptAnswersModel = runtime.Types.Result.DefaultSelection<Prisma.$AttemptAnswersPayload>;
export type AggregateAttemptAnswers = {
    _count: AttemptAnswersCountAggregateOutputType | null;
    _avg: AttemptAnswersAvgAggregateOutputType | null;
    _sum: AttemptAnswersSumAggregateOutputType | null;
    _min: AttemptAnswersMinAggregateOutputType | null;
    _max: AttemptAnswersMaxAggregateOutputType | null;
};
export type AttemptAnswersAvgAggregateOutputType = {
    client_seq: number | null;
    answer_version: number | null;
};
export type AttemptAnswersSumAggregateOutputType = {
    client_seq: number | null;
    answer_version: number | null;
};
export type AttemptAnswersMinAggregateOutputType = {
    id: string | null;
    attempt_question_id: string | null;
    essay_text: string | null;
    answer_file_id: string | null;
    is_flagged: boolean | null;
    client_seq: number | null;
    answer_version: number | null;
    updated_at: Date | null;
};
export type AttemptAnswersMaxAggregateOutputType = {
    id: string | null;
    attempt_question_id: string | null;
    essay_text: string | null;
    answer_file_id: string | null;
    is_flagged: boolean | null;
    client_seq: number | null;
    answer_version: number | null;
    updated_at: Date | null;
};
export type AttemptAnswersCountAggregateOutputType = {
    id: number;
    attempt_question_id: number;
    essay_text: number;
    answer_file_id: number;
    is_flagged: number;
    client_seq: number;
    answer_version: number;
    updated_at: number;
    _all: number;
};
export type AttemptAnswersAvgAggregateInputType = {
    client_seq?: true;
    answer_version?: true;
};
export type AttemptAnswersSumAggregateInputType = {
    client_seq?: true;
    answer_version?: true;
};
export type AttemptAnswersMinAggregateInputType = {
    id?: true;
    attempt_question_id?: true;
    essay_text?: true;
    answer_file_id?: true;
    is_flagged?: true;
    client_seq?: true;
    answer_version?: true;
    updated_at?: true;
};
export type AttemptAnswersMaxAggregateInputType = {
    id?: true;
    attempt_question_id?: true;
    essay_text?: true;
    answer_file_id?: true;
    is_flagged?: true;
    client_seq?: true;
    answer_version?: true;
    updated_at?: true;
};
export type AttemptAnswersCountAggregateInputType = {
    id?: true;
    attempt_question_id?: true;
    essay_text?: true;
    answer_file_id?: true;
    is_flagged?: true;
    client_seq?: true;
    answer_version?: true;
    updated_at?: true;
    _all?: true;
};
export type AttemptAnswersAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AttemptAnswersWhereInput;
    orderBy?: Prisma.AttemptAnswersOrderByWithRelationInput | Prisma.AttemptAnswersOrderByWithRelationInput[];
    cursor?: Prisma.AttemptAnswersWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | AttemptAnswersCountAggregateInputType;
    _avg?: AttemptAnswersAvgAggregateInputType;
    _sum?: AttemptAnswersSumAggregateInputType;
    _min?: AttemptAnswersMinAggregateInputType;
    _max?: AttemptAnswersMaxAggregateInputType;
};
export type GetAttemptAnswersAggregateType<T extends AttemptAnswersAggregateArgs> = {
    [P in keyof T & keyof AggregateAttemptAnswers]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateAttemptAnswers[P]> : Prisma.GetScalarType<T[P], AggregateAttemptAnswers[P]>;
};
export type AttemptAnswersGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AttemptAnswersWhereInput;
    orderBy?: Prisma.AttemptAnswersOrderByWithAggregationInput | Prisma.AttemptAnswersOrderByWithAggregationInput[];
    by: Prisma.AttemptAnswersScalarFieldEnum[] | Prisma.AttemptAnswersScalarFieldEnum;
    having?: Prisma.AttemptAnswersScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: AttemptAnswersCountAggregateInputType | true;
    _avg?: AttemptAnswersAvgAggregateInputType;
    _sum?: AttemptAnswersSumAggregateInputType;
    _min?: AttemptAnswersMinAggregateInputType;
    _max?: AttemptAnswersMaxAggregateInputType;
};
export type AttemptAnswersGroupByOutputType = {
    id: string;
    attempt_question_id: string;
    essay_text: string | null;
    answer_file_id: string | null;
    is_flagged: boolean;
    client_seq: number;
    answer_version: number;
    updated_at: Date;
    _count: AttemptAnswersCountAggregateOutputType | null;
    _avg: AttemptAnswersAvgAggregateOutputType | null;
    _sum: AttemptAnswersSumAggregateOutputType | null;
    _min: AttemptAnswersMinAggregateOutputType | null;
    _max: AttemptAnswersMaxAggregateOutputType | null;
};
export type GetAttemptAnswersGroupByPayload<T extends AttemptAnswersGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<AttemptAnswersGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof AttemptAnswersGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], AttemptAnswersGroupByOutputType[P]> : Prisma.GetScalarType<T[P], AttemptAnswersGroupByOutputType[P]>;
}>>;
export type AttemptAnswersWhereInput = {
    AND?: Prisma.AttemptAnswersWhereInput | Prisma.AttemptAnswersWhereInput[];
    OR?: Prisma.AttemptAnswersWhereInput[];
    NOT?: Prisma.AttemptAnswersWhereInput | Prisma.AttemptAnswersWhereInput[];
    id?: Prisma.UuidFilter<"AttemptAnswers"> | string;
    attempt_question_id?: Prisma.UuidFilter<"AttemptAnswers"> | string;
    essay_text?: Prisma.StringNullableFilter<"AttemptAnswers"> | string | null;
    answer_file_id?: Prisma.UuidNullableFilter<"AttemptAnswers"> | string | null;
    is_flagged?: Prisma.BoolFilter<"AttemptAnswers"> | boolean;
    client_seq?: Prisma.IntFilter<"AttemptAnswers"> | number;
    answer_version?: Prisma.IntFilter<"AttemptAnswers"> | number;
    updated_at?: Prisma.DateTimeFilter<"AttemptAnswers"> | Date | string;
    attempt_question_id_relation?: Prisma.XOR<Prisma.AttemptQuestionsScalarRelationFilter, Prisma.AttemptQuestionsWhereInput>;
    answer_file_id_relation?: Prisma.XOR<Prisma.FilesNullableScalarRelationFilter, Prisma.FilesWhereInput> | null;
    attempt_answer_options_answer_id_rel?: Prisma.AttemptAnswerOptionsListRelationFilter;
    essay_grades_answer_id_rel?: Prisma.EssayGradesListRelationFilter;
};
export type AttemptAnswersOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    attempt_question_id?: Prisma.SortOrder;
    essay_text?: Prisma.SortOrderInput | Prisma.SortOrder;
    answer_file_id?: Prisma.SortOrderInput | Prisma.SortOrder;
    is_flagged?: Prisma.SortOrder;
    client_seq?: Prisma.SortOrder;
    answer_version?: Prisma.SortOrder;
    updated_at?: Prisma.SortOrder;
    attempt_question_id_relation?: Prisma.AttemptQuestionsOrderByWithRelationInput;
    answer_file_id_relation?: Prisma.FilesOrderByWithRelationInput;
    attempt_answer_options_answer_id_rel?: Prisma.AttemptAnswerOptionsOrderByRelationAggregateInput;
    essay_grades_answer_id_rel?: Prisma.EssayGradesOrderByRelationAggregateInput;
};
export type AttemptAnswersWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    attempt_question_id?: string;
    AND?: Prisma.AttemptAnswersWhereInput | Prisma.AttemptAnswersWhereInput[];
    OR?: Prisma.AttemptAnswersWhereInput[];
    NOT?: Prisma.AttemptAnswersWhereInput | Prisma.AttemptAnswersWhereInput[];
    essay_text?: Prisma.StringNullableFilter<"AttemptAnswers"> | string | null;
    answer_file_id?: Prisma.UuidNullableFilter<"AttemptAnswers"> | string | null;
    is_flagged?: Prisma.BoolFilter<"AttemptAnswers"> | boolean;
    client_seq?: Prisma.IntFilter<"AttemptAnswers"> | number;
    answer_version?: Prisma.IntFilter<"AttemptAnswers"> | number;
    updated_at?: Prisma.DateTimeFilter<"AttemptAnswers"> | Date | string;
    attempt_question_id_relation?: Prisma.XOR<Prisma.AttemptQuestionsScalarRelationFilter, Prisma.AttemptQuestionsWhereInput>;
    answer_file_id_relation?: Prisma.XOR<Prisma.FilesNullableScalarRelationFilter, Prisma.FilesWhereInput> | null;
    attempt_answer_options_answer_id_rel?: Prisma.AttemptAnswerOptionsListRelationFilter;
    essay_grades_answer_id_rel?: Prisma.EssayGradesListRelationFilter;
}, "id" | "attempt_question_id">;
export type AttemptAnswersOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    attempt_question_id?: Prisma.SortOrder;
    essay_text?: Prisma.SortOrderInput | Prisma.SortOrder;
    answer_file_id?: Prisma.SortOrderInput | Prisma.SortOrder;
    is_flagged?: Prisma.SortOrder;
    client_seq?: Prisma.SortOrder;
    answer_version?: Prisma.SortOrder;
    updated_at?: Prisma.SortOrder;
    _count?: Prisma.AttemptAnswersCountOrderByAggregateInput;
    _avg?: Prisma.AttemptAnswersAvgOrderByAggregateInput;
    _max?: Prisma.AttemptAnswersMaxOrderByAggregateInput;
    _min?: Prisma.AttemptAnswersMinOrderByAggregateInput;
    _sum?: Prisma.AttemptAnswersSumOrderByAggregateInput;
};
export type AttemptAnswersScalarWhereWithAggregatesInput = {
    AND?: Prisma.AttemptAnswersScalarWhereWithAggregatesInput | Prisma.AttemptAnswersScalarWhereWithAggregatesInput[];
    OR?: Prisma.AttemptAnswersScalarWhereWithAggregatesInput[];
    NOT?: Prisma.AttemptAnswersScalarWhereWithAggregatesInput | Prisma.AttemptAnswersScalarWhereWithAggregatesInput[];
    id?: Prisma.UuidWithAggregatesFilter<"AttemptAnswers"> | string;
    attempt_question_id?: Prisma.UuidWithAggregatesFilter<"AttemptAnswers"> | string;
    essay_text?: Prisma.StringNullableWithAggregatesFilter<"AttemptAnswers"> | string | null;
    answer_file_id?: Prisma.UuidNullableWithAggregatesFilter<"AttemptAnswers"> | string | null;
    is_flagged?: Prisma.BoolWithAggregatesFilter<"AttemptAnswers"> | boolean;
    client_seq?: Prisma.IntWithAggregatesFilter<"AttemptAnswers"> | number;
    answer_version?: Prisma.IntWithAggregatesFilter<"AttemptAnswers"> | number;
    updated_at?: Prisma.DateTimeWithAggregatesFilter<"AttemptAnswers"> | Date | string;
};
export type AttemptAnswersCreateInput = {
    id?: string;
    essay_text?: string | null;
    is_flagged?: boolean;
    client_seq?: number;
    answer_version?: number;
    updated_at?: Date | string;
    attempt_question_id_relation: Prisma.AttemptQuestionsCreateNestedOneWithoutAttempt_answers_attempt_question_id_relInput;
    answer_file_id_relation?: Prisma.FilesCreateNestedOneWithoutAttempt_answers_answer_file_id_relInput;
    attempt_answer_options_answer_id_rel?: Prisma.AttemptAnswerOptionsCreateNestedManyWithoutAnswer_id_relationInput;
    essay_grades_answer_id_rel?: Prisma.EssayGradesCreateNestedManyWithoutAnswer_id_relationInput;
};
export type AttemptAnswersUncheckedCreateInput = {
    id?: string;
    attempt_question_id: string;
    essay_text?: string | null;
    answer_file_id?: string | null;
    is_flagged?: boolean;
    client_seq?: number;
    answer_version?: number;
    updated_at?: Date | string;
    attempt_answer_options_answer_id_rel?: Prisma.AttemptAnswerOptionsUncheckedCreateNestedManyWithoutAnswer_id_relationInput;
    essay_grades_answer_id_rel?: Prisma.EssayGradesUncheckedCreateNestedManyWithoutAnswer_id_relationInput;
};
export type AttemptAnswersUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    essay_text?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    is_flagged?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    client_seq?: Prisma.IntFieldUpdateOperationsInput | number;
    answer_version?: Prisma.IntFieldUpdateOperationsInput | number;
    updated_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    attempt_question_id_relation?: Prisma.AttemptQuestionsUpdateOneRequiredWithoutAttempt_answers_attempt_question_id_relNestedInput;
    answer_file_id_relation?: Prisma.FilesUpdateOneWithoutAttempt_answers_answer_file_id_relNestedInput;
    attempt_answer_options_answer_id_rel?: Prisma.AttemptAnswerOptionsUpdateManyWithoutAnswer_id_relationNestedInput;
    essay_grades_answer_id_rel?: Prisma.EssayGradesUpdateManyWithoutAnswer_id_relationNestedInput;
};
export type AttemptAnswersUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    attempt_question_id?: Prisma.StringFieldUpdateOperationsInput | string;
    essay_text?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    answer_file_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    is_flagged?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    client_seq?: Prisma.IntFieldUpdateOperationsInput | number;
    answer_version?: Prisma.IntFieldUpdateOperationsInput | number;
    updated_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    attempt_answer_options_answer_id_rel?: Prisma.AttemptAnswerOptionsUncheckedUpdateManyWithoutAnswer_id_relationNestedInput;
    essay_grades_answer_id_rel?: Prisma.EssayGradesUncheckedUpdateManyWithoutAnswer_id_relationNestedInput;
};
export type AttemptAnswersCreateManyInput = {
    id?: string;
    attempt_question_id: string;
    essay_text?: string | null;
    answer_file_id?: string | null;
    is_flagged?: boolean;
    client_seq?: number;
    answer_version?: number;
    updated_at?: Date | string;
};
export type AttemptAnswersUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    essay_text?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    is_flagged?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    client_seq?: Prisma.IntFieldUpdateOperationsInput | number;
    answer_version?: Prisma.IntFieldUpdateOperationsInput | number;
    updated_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AttemptAnswersUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    attempt_question_id?: Prisma.StringFieldUpdateOperationsInput | string;
    essay_text?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    answer_file_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    is_flagged?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    client_seq?: Prisma.IntFieldUpdateOperationsInput | number;
    answer_version?: Prisma.IntFieldUpdateOperationsInput | number;
    updated_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AttemptAnswersListRelationFilter = {
    every?: Prisma.AttemptAnswersWhereInput;
    some?: Prisma.AttemptAnswersWhereInput;
    none?: Prisma.AttemptAnswersWhereInput;
};
export type AttemptAnswersOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type AttemptAnswersNullableScalarRelationFilter = {
    is?: Prisma.AttemptAnswersWhereInput | null;
    isNot?: Prisma.AttemptAnswersWhereInput | null;
};
export type AttemptAnswersCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    attempt_question_id?: Prisma.SortOrder;
    essay_text?: Prisma.SortOrder;
    answer_file_id?: Prisma.SortOrder;
    is_flagged?: Prisma.SortOrder;
    client_seq?: Prisma.SortOrder;
    answer_version?: Prisma.SortOrder;
    updated_at?: Prisma.SortOrder;
};
export type AttemptAnswersAvgOrderByAggregateInput = {
    client_seq?: Prisma.SortOrder;
    answer_version?: Prisma.SortOrder;
};
export type AttemptAnswersMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    attempt_question_id?: Prisma.SortOrder;
    essay_text?: Prisma.SortOrder;
    answer_file_id?: Prisma.SortOrder;
    is_flagged?: Prisma.SortOrder;
    client_seq?: Prisma.SortOrder;
    answer_version?: Prisma.SortOrder;
    updated_at?: Prisma.SortOrder;
};
export type AttemptAnswersMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    attempt_question_id?: Prisma.SortOrder;
    essay_text?: Prisma.SortOrder;
    answer_file_id?: Prisma.SortOrder;
    is_flagged?: Prisma.SortOrder;
    client_seq?: Prisma.SortOrder;
    answer_version?: Prisma.SortOrder;
    updated_at?: Prisma.SortOrder;
};
export type AttemptAnswersSumOrderByAggregateInput = {
    client_seq?: Prisma.SortOrder;
    answer_version?: Prisma.SortOrder;
};
export type AttemptAnswersScalarRelationFilter = {
    is?: Prisma.AttemptAnswersWhereInput;
    isNot?: Prisma.AttemptAnswersWhereInput;
};
export type AttemptAnswersCreateNestedManyWithoutAnswer_file_id_relationInput = {
    create?: Prisma.XOR<Prisma.AttemptAnswersCreateWithoutAnswer_file_id_relationInput, Prisma.AttemptAnswersUncheckedCreateWithoutAnswer_file_id_relationInput> | Prisma.AttemptAnswersCreateWithoutAnswer_file_id_relationInput[] | Prisma.AttemptAnswersUncheckedCreateWithoutAnswer_file_id_relationInput[];
    connectOrCreate?: Prisma.AttemptAnswersCreateOrConnectWithoutAnswer_file_id_relationInput | Prisma.AttemptAnswersCreateOrConnectWithoutAnswer_file_id_relationInput[];
    createMany?: Prisma.AttemptAnswersCreateManyAnswer_file_id_relationInputEnvelope;
    connect?: Prisma.AttemptAnswersWhereUniqueInput | Prisma.AttemptAnswersWhereUniqueInput[];
};
export type AttemptAnswersUncheckedCreateNestedManyWithoutAnswer_file_id_relationInput = {
    create?: Prisma.XOR<Prisma.AttemptAnswersCreateWithoutAnswer_file_id_relationInput, Prisma.AttemptAnswersUncheckedCreateWithoutAnswer_file_id_relationInput> | Prisma.AttemptAnswersCreateWithoutAnswer_file_id_relationInput[] | Prisma.AttemptAnswersUncheckedCreateWithoutAnswer_file_id_relationInput[];
    connectOrCreate?: Prisma.AttemptAnswersCreateOrConnectWithoutAnswer_file_id_relationInput | Prisma.AttemptAnswersCreateOrConnectWithoutAnswer_file_id_relationInput[];
    createMany?: Prisma.AttemptAnswersCreateManyAnswer_file_id_relationInputEnvelope;
    connect?: Prisma.AttemptAnswersWhereUniqueInput | Prisma.AttemptAnswersWhereUniqueInput[];
};
export type AttemptAnswersUpdateManyWithoutAnswer_file_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.AttemptAnswersCreateWithoutAnswer_file_id_relationInput, Prisma.AttemptAnswersUncheckedCreateWithoutAnswer_file_id_relationInput> | Prisma.AttemptAnswersCreateWithoutAnswer_file_id_relationInput[] | Prisma.AttemptAnswersUncheckedCreateWithoutAnswer_file_id_relationInput[];
    connectOrCreate?: Prisma.AttemptAnswersCreateOrConnectWithoutAnswer_file_id_relationInput | Prisma.AttemptAnswersCreateOrConnectWithoutAnswer_file_id_relationInput[];
    upsert?: Prisma.AttemptAnswersUpsertWithWhereUniqueWithoutAnswer_file_id_relationInput | Prisma.AttemptAnswersUpsertWithWhereUniqueWithoutAnswer_file_id_relationInput[];
    createMany?: Prisma.AttemptAnswersCreateManyAnswer_file_id_relationInputEnvelope;
    set?: Prisma.AttemptAnswersWhereUniqueInput | Prisma.AttemptAnswersWhereUniqueInput[];
    disconnect?: Prisma.AttemptAnswersWhereUniqueInput | Prisma.AttemptAnswersWhereUniqueInput[];
    delete?: Prisma.AttemptAnswersWhereUniqueInput | Prisma.AttemptAnswersWhereUniqueInput[];
    connect?: Prisma.AttemptAnswersWhereUniqueInput | Prisma.AttemptAnswersWhereUniqueInput[];
    update?: Prisma.AttemptAnswersUpdateWithWhereUniqueWithoutAnswer_file_id_relationInput | Prisma.AttemptAnswersUpdateWithWhereUniqueWithoutAnswer_file_id_relationInput[];
    updateMany?: Prisma.AttemptAnswersUpdateManyWithWhereWithoutAnswer_file_id_relationInput | Prisma.AttemptAnswersUpdateManyWithWhereWithoutAnswer_file_id_relationInput[];
    deleteMany?: Prisma.AttemptAnswersScalarWhereInput | Prisma.AttemptAnswersScalarWhereInput[];
};
export type AttemptAnswersUncheckedUpdateManyWithoutAnswer_file_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.AttemptAnswersCreateWithoutAnswer_file_id_relationInput, Prisma.AttemptAnswersUncheckedCreateWithoutAnswer_file_id_relationInput> | Prisma.AttemptAnswersCreateWithoutAnswer_file_id_relationInput[] | Prisma.AttemptAnswersUncheckedCreateWithoutAnswer_file_id_relationInput[];
    connectOrCreate?: Prisma.AttemptAnswersCreateOrConnectWithoutAnswer_file_id_relationInput | Prisma.AttemptAnswersCreateOrConnectWithoutAnswer_file_id_relationInput[];
    upsert?: Prisma.AttemptAnswersUpsertWithWhereUniqueWithoutAnswer_file_id_relationInput | Prisma.AttemptAnswersUpsertWithWhereUniqueWithoutAnswer_file_id_relationInput[];
    createMany?: Prisma.AttemptAnswersCreateManyAnswer_file_id_relationInputEnvelope;
    set?: Prisma.AttemptAnswersWhereUniqueInput | Prisma.AttemptAnswersWhereUniqueInput[];
    disconnect?: Prisma.AttemptAnswersWhereUniqueInput | Prisma.AttemptAnswersWhereUniqueInput[];
    delete?: Prisma.AttemptAnswersWhereUniqueInput | Prisma.AttemptAnswersWhereUniqueInput[];
    connect?: Prisma.AttemptAnswersWhereUniqueInput | Prisma.AttemptAnswersWhereUniqueInput[];
    update?: Prisma.AttemptAnswersUpdateWithWhereUniqueWithoutAnswer_file_id_relationInput | Prisma.AttemptAnswersUpdateWithWhereUniqueWithoutAnswer_file_id_relationInput[];
    updateMany?: Prisma.AttemptAnswersUpdateManyWithWhereWithoutAnswer_file_id_relationInput | Prisma.AttemptAnswersUpdateManyWithWhereWithoutAnswer_file_id_relationInput[];
    deleteMany?: Prisma.AttemptAnswersScalarWhereInput | Prisma.AttemptAnswersScalarWhereInput[];
};
export type AttemptAnswersCreateNestedOneWithoutAttempt_question_id_relationInput = {
    create?: Prisma.XOR<Prisma.AttemptAnswersCreateWithoutAttempt_question_id_relationInput, Prisma.AttemptAnswersUncheckedCreateWithoutAttempt_question_id_relationInput>;
    connectOrCreate?: Prisma.AttemptAnswersCreateOrConnectWithoutAttempt_question_id_relationInput;
    connect?: Prisma.AttemptAnswersWhereUniqueInput;
};
export type AttemptAnswersUncheckedCreateNestedOneWithoutAttempt_question_id_relationInput = {
    create?: Prisma.XOR<Prisma.AttemptAnswersCreateWithoutAttempt_question_id_relationInput, Prisma.AttemptAnswersUncheckedCreateWithoutAttempt_question_id_relationInput>;
    connectOrCreate?: Prisma.AttemptAnswersCreateOrConnectWithoutAttempt_question_id_relationInput;
    connect?: Prisma.AttemptAnswersWhereUniqueInput;
};
export type AttemptAnswersUpdateOneWithoutAttempt_question_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.AttemptAnswersCreateWithoutAttempt_question_id_relationInput, Prisma.AttemptAnswersUncheckedCreateWithoutAttempt_question_id_relationInput>;
    connectOrCreate?: Prisma.AttemptAnswersCreateOrConnectWithoutAttempt_question_id_relationInput;
    upsert?: Prisma.AttemptAnswersUpsertWithoutAttempt_question_id_relationInput;
    disconnect?: Prisma.AttemptAnswersWhereInput | boolean;
    delete?: Prisma.AttemptAnswersWhereInput | boolean;
    connect?: Prisma.AttemptAnswersWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.AttemptAnswersUpdateToOneWithWhereWithoutAttempt_question_id_relationInput, Prisma.AttemptAnswersUpdateWithoutAttempt_question_id_relationInput>, Prisma.AttemptAnswersUncheckedUpdateWithoutAttempt_question_id_relationInput>;
};
export type AttemptAnswersUncheckedUpdateOneWithoutAttempt_question_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.AttemptAnswersCreateWithoutAttempt_question_id_relationInput, Prisma.AttemptAnswersUncheckedCreateWithoutAttempt_question_id_relationInput>;
    connectOrCreate?: Prisma.AttemptAnswersCreateOrConnectWithoutAttempt_question_id_relationInput;
    upsert?: Prisma.AttemptAnswersUpsertWithoutAttempt_question_id_relationInput;
    disconnect?: Prisma.AttemptAnswersWhereInput | boolean;
    delete?: Prisma.AttemptAnswersWhereInput | boolean;
    connect?: Prisma.AttemptAnswersWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.AttemptAnswersUpdateToOneWithWhereWithoutAttempt_question_id_relationInput, Prisma.AttemptAnswersUpdateWithoutAttempt_question_id_relationInput>, Prisma.AttemptAnswersUncheckedUpdateWithoutAttempt_question_id_relationInput>;
};
export type AttemptAnswersCreateNestedOneWithoutAttempt_answer_options_answer_id_relInput = {
    create?: Prisma.XOR<Prisma.AttemptAnswersCreateWithoutAttempt_answer_options_answer_id_relInput, Prisma.AttemptAnswersUncheckedCreateWithoutAttempt_answer_options_answer_id_relInput>;
    connectOrCreate?: Prisma.AttemptAnswersCreateOrConnectWithoutAttempt_answer_options_answer_id_relInput;
    connect?: Prisma.AttemptAnswersWhereUniqueInput;
};
export type AttemptAnswersUpdateOneRequiredWithoutAttempt_answer_options_answer_id_relNestedInput = {
    create?: Prisma.XOR<Prisma.AttemptAnswersCreateWithoutAttempt_answer_options_answer_id_relInput, Prisma.AttemptAnswersUncheckedCreateWithoutAttempt_answer_options_answer_id_relInput>;
    connectOrCreate?: Prisma.AttemptAnswersCreateOrConnectWithoutAttempt_answer_options_answer_id_relInput;
    upsert?: Prisma.AttemptAnswersUpsertWithoutAttempt_answer_options_answer_id_relInput;
    connect?: Prisma.AttemptAnswersWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.AttemptAnswersUpdateToOneWithWhereWithoutAttempt_answer_options_answer_id_relInput, Prisma.AttemptAnswersUpdateWithoutAttempt_answer_options_answer_id_relInput>, Prisma.AttemptAnswersUncheckedUpdateWithoutAttempt_answer_options_answer_id_relInput>;
};
export type AttemptAnswersCreateNestedOneWithoutEssay_grades_answer_id_relInput = {
    create?: Prisma.XOR<Prisma.AttemptAnswersCreateWithoutEssay_grades_answer_id_relInput, Prisma.AttemptAnswersUncheckedCreateWithoutEssay_grades_answer_id_relInput>;
    connectOrCreate?: Prisma.AttemptAnswersCreateOrConnectWithoutEssay_grades_answer_id_relInput;
    connect?: Prisma.AttemptAnswersWhereUniqueInput;
};
export type AttemptAnswersUpdateOneRequiredWithoutEssay_grades_answer_id_relNestedInput = {
    create?: Prisma.XOR<Prisma.AttemptAnswersCreateWithoutEssay_grades_answer_id_relInput, Prisma.AttemptAnswersUncheckedCreateWithoutEssay_grades_answer_id_relInput>;
    connectOrCreate?: Prisma.AttemptAnswersCreateOrConnectWithoutEssay_grades_answer_id_relInput;
    upsert?: Prisma.AttemptAnswersUpsertWithoutEssay_grades_answer_id_relInput;
    connect?: Prisma.AttemptAnswersWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.AttemptAnswersUpdateToOneWithWhereWithoutEssay_grades_answer_id_relInput, Prisma.AttemptAnswersUpdateWithoutEssay_grades_answer_id_relInput>, Prisma.AttemptAnswersUncheckedUpdateWithoutEssay_grades_answer_id_relInput>;
};
export type AttemptAnswersCreateWithoutAnswer_file_id_relationInput = {
    id?: string;
    essay_text?: string | null;
    is_flagged?: boolean;
    client_seq?: number;
    answer_version?: number;
    updated_at?: Date | string;
    attempt_question_id_relation: Prisma.AttemptQuestionsCreateNestedOneWithoutAttempt_answers_attempt_question_id_relInput;
    attempt_answer_options_answer_id_rel?: Prisma.AttemptAnswerOptionsCreateNestedManyWithoutAnswer_id_relationInput;
    essay_grades_answer_id_rel?: Prisma.EssayGradesCreateNestedManyWithoutAnswer_id_relationInput;
};
export type AttemptAnswersUncheckedCreateWithoutAnswer_file_id_relationInput = {
    id?: string;
    attempt_question_id: string;
    essay_text?: string | null;
    is_flagged?: boolean;
    client_seq?: number;
    answer_version?: number;
    updated_at?: Date | string;
    attempt_answer_options_answer_id_rel?: Prisma.AttemptAnswerOptionsUncheckedCreateNestedManyWithoutAnswer_id_relationInput;
    essay_grades_answer_id_rel?: Prisma.EssayGradesUncheckedCreateNestedManyWithoutAnswer_id_relationInput;
};
export type AttemptAnswersCreateOrConnectWithoutAnswer_file_id_relationInput = {
    where: Prisma.AttemptAnswersWhereUniqueInput;
    create: Prisma.XOR<Prisma.AttemptAnswersCreateWithoutAnswer_file_id_relationInput, Prisma.AttemptAnswersUncheckedCreateWithoutAnswer_file_id_relationInput>;
};
export type AttemptAnswersCreateManyAnswer_file_id_relationInputEnvelope = {
    data: Prisma.AttemptAnswersCreateManyAnswer_file_id_relationInput | Prisma.AttemptAnswersCreateManyAnswer_file_id_relationInput[];
    skipDuplicates?: boolean;
};
export type AttemptAnswersUpsertWithWhereUniqueWithoutAnswer_file_id_relationInput = {
    where: Prisma.AttemptAnswersWhereUniqueInput;
    update: Prisma.XOR<Prisma.AttemptAnswersUpdateWithoutAnswer_file_id_relationInput, Prisma.AttemptAnswersUncheckedUpdateWithoutAnswer_file_id_relationInput>;
    create: Prisma.XOR<Prisma.AttemptAnswersCreateWithoutAnswer_file_id_relationInput, Prisma.AttemptAnswersUncheckedCreateWithoutAnswer_file_id_relationInput>;
};
export type AttemptAnswersUpdateWithWhereUniqueWithoutAnswer_file_id_relationInput = {
    where: Prisma.AttemptAnswersWhereUniqueInput;
    data: Prisma.XOR<Prisma.AttemptAnswersUpdateWithoutAnswer_file_id_relationInput, Prisma.AttemptAnswersUncheckedUpdateWithoutAnswer_file_id_relationInput>;
};
export type AttemptAnswersUpdateManyWithWhereWithoutAnswer_file_id_relationInput = {
    where: Prisma.AttemptAnswersScalarWhereInput;
    data: Prisma.XOR<Prisma.AttemptAnswersUpdateManyMutationInput, Prisma.AttemptAnswersUncheckedUpdateManyWithoutAnswer_file_id_relationInput>;
};
export type AttemptAnswersScalarWhereInput = {
    AND?: Prisma.AttemptAnswersScalarWhereInput | Prisma.AttemptAnswersScalarWhereInput[];
    OR?: Prisma.AttemptAnswersScalarWhereInput[];
    NOT?: Prisma.AttemptAnswersScalarWhereInput | Prisma.AttemptAnswersScalarWhereInput[];
    id?: Prisma.UuidFilter<"AttemptAnswers"> | string;
    attempt_question_id?: Prisma.UuidFilter<"AttemptAnswers"> | string;
    essay_text?: Prisma.StringNullableFilter<"AttemptAnswers"> | string | null;
    answer_file_id?: Prisma.UuidNullableFilter<"AttemptAnswers"> | string | null;
    is_flagged?: Prisma.BoolFilter<"AttemptAnswers"> | boolean;
    client_seq?: Prisma.IntFilter<"AttemptAnswers"> | number;
    answer_version?: Prisma.IntFilter<"AttemptAnswers"> | number;
    updated_at?: Prisma.DateTimeFilter<"AttemptAnswers"> | Date | string;
};
export type AttemptAnswersCreateWithoutAttempt_question_id_relationInput = {
    id?: string;
    essay_text?: string | null;
    is_flagged?: boolean;
    client_seq?: number;
    answer_version?: number;
    updated_at?: Date | string;
    answer_file_id_relation?: Prisma.FilesCreateNestedOneWithoutAttempt_answers_answer_file_id_relInput;
    attempt_answer_options_answer_id_rel?: Prisma.AttemptAnswerOptionsCreateNestedManyWithoutAnswer_id_relationInput;
    essay_grades_answer_id_rel?: Prisma.EssayGradesCreateNestedManyWithoutAnswer_id_relationInput;
};
export type AttemptAnswersUncheckedCreateWithoutAttempt_question_id_relationInput = {
    id?: string;
    essay_text?: string | null;
    answer_file_id?: string | null;
    is_flagged?: boolean;
    client_seq?: number;
    answer_version?: number;
    updated_at?: Date | string;
    attempt_answer_options_answer_id_rel?: Prisma.AttemptAnswerOptionsUncheckedCreateNestedManyWithoutAnswer_id_relationInput;
    essay_grades_answer_id_rel?: Prisma.EssayGradesUncheckedCreateNestedManyWithoutAnswer_id_relationInput;
};
export type AttemptAnswersCreateOrConnectWithoutAttempt_question_id_relationInput = {
    where: Prisma.AttemptAnswersWhereUniqueInput;
    create: Prisma.XOR<Prisma.AttemptAnswersCreateWithoutAttempt_question_id_relationInput, Prisma.AttemptAnswersUncheckedCreateWithoutAttempt_question_id_relationInput>;
};
export type AttemptAnswersUpsertWithoutAttempt_question_id_relationInput = {
    update: Prisma.XOR<Prisma.AttemptAnswersUpdateWithoutAttempt_question_id_relationInput, Prisma.AttemptAnswersUncheckedUpdateWithoutAttempt_question_id_relationInput>;
    create: Prisma.XOR<Prisma.AttemptAnswersCreateWithoutAttempt_question_id_relationInput, Prisma.AttemptAnswersUncheckedCreateWithoutAttempt_question_id_relationInput>;
    where?: Prisma.AttemptAnswersWhereInput;
};
export type AttemptAnswersUpdateToOneWithWhereWithoutAttempt_question_id_relationInput = {
    where?: Prisma.AttemptAnswersWhereInput;
    data: Prisma.XOR<Prisma.AttemptAnswersUpdateWithoutAttempt_question_id_relationInput, Prisma.AttemptAnswersUncheckedUpdateWithoutAttempt_question_id_relationInput>;
};
export type AttemptAnswersUpdateWithoutAttempt_question_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    essay_text?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    is_flagged?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    client_seq?: Prisma.IntFieldUpdateOperationsInput | number;
    answer_version?: Prisma.IntFieldUpdateOperationsInput | number;
    updated_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    answer_file_id_relation?: Prisma.FilesUpdateOneWithoutAttempt_answers_answer_file_id_relNestedInput;
    attempt_answer_options_answer_id_rel?: Prisma.AttemptAnswerOptionsUpdateManyWithoutAnswer_id_relationNestedInput;
    essay_grades_answer_id_rel?: Prisma.EssayGradesUpdateManyWithoutAnswer_id_relationNestedInput;
};
export type AttemptAnswersUncheckedUpdateWithoutAttempt_question_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    essay_text?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    answer_file_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    is_flagged?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    client_seq?: Prisma.IntFieldUpdateOperationsInput | number;
    answer_version?: Prisma.IntFieldUpdateOperationsInput | number;
    updated_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    attempt_answer_options_answer_id_rel?: Prisma.AttemptAnswerOptionsUncheckedUpdateManyWithoutAnswer_id_relationNestedInput;
    essay_grades_answer_id_rel?: Prisma.EssayGradesUncheckedUpdateManyWithoutAnswer_id_relationNestedInput;
};
export type AttemptAnswersCreateWithoutAttempt_answer_options_answer_id_relInput = {
    id?: string;
    essay_text?: string | null;
    is_flagged?: boolean;
    client_seq?: number;
    answer_version?: number;
    updated_at?: Date | string;
    attempt_question_id_relation: Prisma.AttemptQuestionsCreateNestedOneWithoutAttempt_answers_attempt_question_id_relInput;
    answer_file_id_relation?: Prisma.FilesCreateNestedOneWithoutAttempt_answers_answer_file_id_relInput;
    essay_grades_answer_id_rel?: Prisma.EssayGradesCreateNestedManyWithoutAnswer_id_relationInput;
};
export type AttemptAnswersUncheckedCreateWithoutAttempt_answer_options_answer_id_relInput = {
    id?: string;
    attempt_question_id: string;
    essay_text?: string | null;
    answer_file_id?: string | null;
    is_flagged?: boolean;
    client_seq?: number;
    answer_version?: number;
    updated_at?: Date | string;
    essay_grades_answer_id_rel?: Prisma.EssayGradesUncheckedCreateNestedManyWithoutAnswer_id_relationInput;
};
export type AttemptAnswersCreateOrConnectWithoutAttempt_answer_options_answer_id_relInput = {
    where: Prisma.AttemptAnswersWhereUniqueInput;
    create: Prisma.XOR<Prisma.AttemptAnswersCreateWithoutAttempt_answer_options_answer_id_relInput, Prisma.AttemptAnswersUncheckedCreateWithoutAttempt_answer_options_answer_id_relInput>;
};
export type AttemptAnswersUpsertWithoutAttempt_answer_options_answer_id_relInput = {
    update: Prisma.XOR<Prisma.AttemptAnswersUpdateWithoutAttempt_answer_options_answer_id_relInput, Prisma.AttemptAnswersUncheckedUpdateWithoutAttempt_answer_options_answer_id_relInput>;
    create: Prisma.XOR<Prisma.AttemptAnswersCreateWithoutAttempt_answer_options_answer_id_relInput, Prisma.AttemptAnswersUncheckedCreateWithoutAttempt_answer_options_answer_id_relInput>;
    where?: Prisma.AttemptAnswersWhereInput;
};
export type AttemptAnswersUpdateToOneWithWhereWithoutAttempt_answer_options_answer_id_relInput = {
    where?: Prisma.AttemptAnswersWhereInput;
    data: Prisma.XOR<Prisma.AttemptAnswersUpdateWithoutAttempt_answer_options_answer_id_relInput, Prisma.AttemptAnswersUncheckedUpdateWithoutAttempt_answer_options_answer_id_relInput>;
};
export type AttemptAnswersUpdateWithoutAttempt_answer_options_answer_id_relInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    essay_text?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    is_flagged?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    client_seq?: Prisma.IntFieldUpdateOperationsInput | number;
    answer_version?: Prisma.IntFieldUpdateOperationsInput | number;
    updated_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    attempt_question_id_relation?: Prisma.AttemptQuestionsUpdateOneRequiredWithoutAttempt_answers_attempt_question_id_relNestedInput;
    answer_file_id_relation?: Prisma.FilesUpdateOneWithoutAttempt_answers_answer_file_id_relNestedInput;
    essay_grades_answer_id_rel?: Prisma.EssayGradesUpdateManyWithoutAnswer_id_relationNestedInput;
};
export type AttemptAnswersUncheckedUpdateWithoutAttempt_answer_options_answer_id_relInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    attempt_question_id?: Prisma.StringFieldUpdateOperationsInput | string;
    essay_text?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    answer_file_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    is_flagged?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    client_seq?: Prisma.IntFieldUpdateOperationsInput | number;
    answer_version?: Prisma.IntFieldUpdateOperationsInput | number;
    updated_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    essay_grades_answer_id_rel?: Prisma.EssayGradesUncheckedUpdateManyWithoutAnswer_id_relationNestedInput;
};
export type AttemptAnswersCreateWithoutEssay_grades_answer_id_relInput = {
    id?: string;
    essay_text?: string | null;
    is_flagged?: boolean;
    client_seq?: number;
    answer_version?: number;
    updated_at?: Date | string;
    attempt_question_id_relation: Prisma.AttemptQuestionsCreateNestedOneWithoutAttempt_answers_attempt_question_id_relInput;
    answer_file_id_relation?: Prisma.FilesCreateNestedOneWithoutAttempt_answers_answer_file_id_relInput;
    attempt_answer_options_answer_id_rel?: Prisma.AttemptAnswerOptionsCreateNestedManyWithoutAnswer_id_relationInput;
};
export type AttemptAnswersUncheckedCreateWithoutEssay_grades_answer_id_relInput = {
    id?: string;
    attempt_question_id: string;
    essay_text?: string | null;
    answer_file_id?: string | null;
    is_flagged?: boolean;
    client_seq?: number;
    answer_version?: number;
    updated_at?: Date | string;
    attempt_answer_options_answer_id_rel?: Prisma.AttemptAnswerOptionsUncheckedCreateNestedManyWithoutAnswer_id_relationInput;
};
export type AttemptAnswersCreateOrConnectWithoutEssay_grades_answer_id_relInput = {
    where: Prisma.AttemptAnswersWhereUniqueInput;
    create: Prisma.XOR<Prisma.AttemptAnswersCreateWithoutEssay_grades_answer_id_relInput, Prisma.AttemptAnswersUncheckedCreateWithoutEssay_grades_answer_id_relInput>;
};
export type AttemptAnswersUpsertWithoutEssay_grades_answer_id_relInput = {
    update: Prisma.XOR<Prisma.AttemptAnswersUpdateWithoutEssay_grades_answer_id_relInput, Prisma.AttemptAnswersUncheckedUpdateWithoutEssay_grades_answer_id_relInput>;
    create: Prisma.XOR<Prisma.AttemptAnswersCreateWithoutEssay_grades_answer_id_relInput, Prisma.AttemptAnswersUncheckedCreateWithoutEssay_grades_answer_id_relInput>;
    where?: Prisma.AttemptAnswersWhereInput;
};
export type AttemptAnswersUpdateToOneWithWhereWithoutEssay_grades_answer_id_relInput = {
    where?: Prisma.AttemptAnswersWhereInput;
    data: Prisma.XOR<Prisma.AttemptAnswersUpdateWithoutEssay_grades_answer_id_relInput, Prisma.AttemptAnswersUncheckedUpdateWithoutEssay_grades_answer_id_relInput>;
};
export type AttemptAnswersUpdateWithoutEssay_grades_answer_id_relInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    essay_text?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    is_flagged?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    client_seq?: Prisma.IntFieldUpdateOperationsInput | number;
    answer_version?: Prisma.IntFieldUpdateOperationsInput | number;
    updated_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    attempt_question_id_relation?: Prisma.AttemptQuestionsUpdateOneRequiredWithoutAttempt_answers_attempt_question_id_relNestedInput;
    answer_file_id_relation?: Prisma.FilesUpdateOneWithoutAttempt_answers_answer_file_id_relNestedInput;
    attempt_answer_options_answer_id_rel?: Prisma.AttemptAnswerOptionsUpdateManyWithoutAnswer_id_relationNestedInput;
};
export type AttemptAnswersUncheckedUpdateWithoutEssay_grades_answer_id_relInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    attempt_question_id?: Prisma.StringFieldUpdateOperationsInput | string;
    essay_text?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    answer_file_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    is_flagged?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    client_seq?: Prisma.IntFieldUpdateOperationsInput | number;
    answer_version?: Prisma.IntFieldUpdateOperationsInput | number;
    updated_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    attempt_answer_options_answer_id_rel?: Prisma.AttemptAnswerOptionsUncheckedUpdateManyWithoutAnswer_id_relationNestedInput;
};
export type AttemptAnswersCreateManyAnswer_file_id_relationInput = {
    id?: string;
    attempt_question_id: string;
    essay_text?: string | null;
    is_flagged?: boolean;
    client_seq?: number;
    answer_version?: number;
    updated_at?: Date | string;
};
export type AttemptAnswersUpdateWithoutAnswer_file_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    essay_text?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    is_flagged?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    client_seq?: Prisma.IntFieldUpdateOperationsInput | number;
    answer_version?: Prisma.IntFieldUpdateOperationsInput | number;
    updated_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    attempt_question_id_relation?: Prisma.AttemptQuestionsUpdateOneRequiredWithoutAttempt_answers_attempt_question_id_relNestedInput;
    attempt_answer_options_answer_id_rel?: Prisma.AttemptAnswerOptionsUpdateManyWithoutAnswer_id_relationNestedInput;
    essay_grades_answer_id_rel?: Prisma.EssayGradesUpdateManyWithoutAnswer_id_relationNestedInput;
};
export type AttemptAnswersUncheckedUpdateWithoutAnswer_file_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    attempt_question_id?: Prisma.StringFieldUpdateOperationsInput | string;
    essay_text?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    is_flagged?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    client_seq?: Prisma.IntFieldUpdateOperationsInput | number;
    answer_version?: Prisma.IntFieldUpdateOperationsInput | number;
    updated_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    attempt_answer_options_answer_id_rel?: Prisma.AttemptAnswerOptionsUncheckedUpdateManyWithoutAnswer_id_relationNestedInput;
    essay_grades_answer_id_rel?: Prisma.EssayGradesUncheckedUpdateManyWithoutAnswer_id_relationNestedInput;
};
export type AttemptAnswersUncheckedUpdateManyWithoutAnswer_file_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    attempt_question_id?: Prisma.StringFieldUpdateOperationsInput | string;
    essay_text?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    is_flagged?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    client_seq?: Prisma.IntFieldUpdateOperationsInput | number;
    answer_version?: Prisma.IntFieldUpdateOperationsInput | number;
    updated_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AttemptAnswersCountOutputType = {
    attempt_answer_options_answer_id_rel: number;
    essay_grades_answer_id_rel: number;
};
export type AttemptAnswersCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    attempt_answer_options_answer_id_rel?: boolean | AttemptAnswersCountOutputTypeCountAttempt_answer_options_answer_id_relArgs;
    essay_grades_answer_id_rel?: boolean | AttemptAnswersCountOutputTypeCountEssay_grades_answer_id_relArgs;
};
export type AttemptAnswersCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AttemptAnswersCountOutputTypeSelect<ExtArgs> | null;
};
export type AttemptAnswersCountOutputTypeCountAttempt_answer_options_answer_id_relArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AttemptAnswerOptionsWhereInput;
};
export type AttemptAnswersCountOutputTypeCountEssay_grades_answer_id_relArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.EssayGradesWhereInput;
};
export type AttemptAnswersSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    attempt_question_id?: boolean;
    essay_text?: boolean;
    answer_file_id?: boolean;
    is_flagged?: boolean;
    client_seq?: boolean;
    answer_version?: boolean;
    updated_at?: boolean;
    attempt_question_id_relation?: boolean | Prisma.AttemptQuestionsDefaultArgs<ExtArgs>;
    answer_file_id_relation?: boolean | Prisma.AttemptAnswers$answer_file_id_relationArgs<ExtArgs>;
    attempt_answer_options_answer_id_rel?: boolean | Prisma.AttemptAnswers$attempt_answer_options_answer_id_relArgs<ExtArgs>;
    essay_grades_answer_id_rel?: boolean | Prisma.AttemptAnswers$essay_grades_answer_id_relArgs<ExtArgs>;
    _count?: boolean | Prisma.AttemptAnswersCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["attemptAnswers"]>;
export type AttemptAnswersSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    attempt_question_id?: boolean;
    essay_text?: boolean;
    answer_file_id?: boolean;
    is_flagged?: boolean;
    client_seq?: boolean;
    answer_version?: boolean;
    updated_at?: boolean;
    attempt_question_id_relation?: boolean | Prisma.AttemptQuestionsDefaultArgs<ExtArgs>;
    answer_file_id_relation?: boolean | Prisma.AttemptAnswers$answer_file_id_relationArgs<ExtArgs>;
}, ExtArgs["result"]["attemptAnswers"]>;
export type AttemptAnswersSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    attempt_question_id?: boolean;
    essay_text?: boolean;
    answer_file_id?: boolean;
    is_flagged?: boolean;
    client_seq?: boolean;
    answer_version?: boolean;
    updated_at?: boolean;
    attempt_question_id_relation?: boolean | Prisma.AttemptQuestionsDefaultArgs<ExtArgs>;
    answer_file_id_relation?: boolean | Prisma.AttemptAnswers$answer_file_id_relationArgs<ExtArgs>;
}, ExtArgs["result"]["attemptAnswers"]>;
export type AttemptAnswersSelectScalar = {
    id?: boolean;
    attempt_question_id?: boolean;
    essay_text?: boolean;
    answer_file_id?: boolean;
    is_flagged?: boolean;
    client_seq?: boolean;
    answer_version?: boolean;
    updated_at?: boolean;
};
export type AttemptAnswersOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "attempt_question_id" | "essay_text" | "answer_file_id" | "is_flagged" | "client_seq" | "answer_version" | "updated_at", ExtArgs["result"]["attemptAnswers"]>;
export type AttemptAnswersInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    attempt_question_id_relation?: boolean | Prisma.AttemptQuestionsDefaultArgs<ExtArgs>;
    answer_file_id_relation?: boolean | Prisma.AttemptAnswers$answer_file_id_relationArgs<ExtArgs>;
    attempt_answer_options_answer_id_rel?: boolean | Prisma.AttemptAnswers$attempt_answer_options_answer_id_relArgs<ExtArgs>;
    essay_grades_answer_id_rel?: boolean | Prisma.AttemptAnswers$essay_grades_answer_id_relArgs<ExtArgs>;
    _count?: boolean | Prisma.AttemptAnswersCountOutputTypeDefaultArgs<ExtArgs>;
};
export type AttemptAnswersIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    attempt_question_id_relation?: boolean | Prisma.AttemptQuestionsDefaultArgs<ExtArgs>;
    answer_file_id_relation?: boolean | Prisma.AttemptAnswers$answer_file_id_relationArgs<ExtArgs>;
};
export type AttemptAnswersIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    attempt_question_id_relation?: boolean | Prisma.AttemptQuestionsDefaultArgs<ExtArgs>;
    answer_file_id_relation?: boolean | Prisma.AttemptAnswers$answer_file_id_relationArgs<ExtArgs>;
};
export type $AttemptAnswersPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "AttemptAnswers";
    objects: {
        attempt_question_id_relation: Prisma.$AttemptQuestionsPayload<ExtArgs>;
        answer_file_id_relation: Prisma.$FilesPayload<ExtArgs> | null;
        attempt_answer_options_answer_id_rel: Prisma.$AttemptAnswerOptionsPayload<ExtArgs>[];
        essay_grades_answer_id_rel: Prisma.$EssayGradesPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        attempt_question_id: string;
        essay_text: string | null;
        answer_file_id: string | null;
        is_flagged: boolean;
        client_seq: number;
        answer_version: number;
        updated_at: Date;
    }, ExtArgs["result"]["attemptAnswers"]>;
    composites: {};
};
export type AttemptAnswersGetPayload<S extends boolean | null | undefined | AttemptAnswersDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$AttemptAnswersPayload, S>;
export type AttemptAnswersCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<AttemptAnswersFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: AttemptAnswersCountAggregateInputType | true;
};
export interface AttemptAnswersDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['AttemptAnswers'];
        meta: {
            name: 'AttemptAnswers';
        };
    };
    findUnique<T extends AttemptAnswersFindUniqueArgs>(args: Prisma.SelectSubset<T, AttemptAnswersFindUniqueArgs<ExtArgs>>): Prisma.Prisma__AttemptAnswersClient<runtime.Types.Result.GetResult<Prisma.$AttemptAnswersPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends AttemptAnswersFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, AttemptAnswersFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__AttemptAnswersClient<runtime.Types.Result.GetResult<Prisma.$AttemptAnswersPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends AttemptAnswersFindFirstArgs>(args?: Prisma.SelectSubset<T, AttemptAnswersFindFirstArgs<ExtArgs>>): Prisma.Prisma__AttemptAnswersClient<runtime.Types.Result.GetResult<Prisma.$AttemptAnswersPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends AttemptAnswersFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, AttemptAnswersFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__AttemptAnswersClient<runtime.Types.Result.GetResult<Prisma.$AttemptAnswersPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends AttemptAnswersFindManyArgs>(args?: Prisma.SelectSubset<T, AttemptAnswersFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AttemptAnswersPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends AttemptAnswersCreateArgs>(args: Prisma.SelectSubset<T, AttemptAnswersCreateArgs<ExtArgs>>): Prisma.Prisma__AttemptAnswersClient<runtime.Types.Result.GetResult<Prisma.$AttemptAnswersPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends AttemptAnswersCreateManyArgs>(args?: Prisma.SelectSubset<T, AttemptAnswersCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends AttemptAnswersCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, AttemptAnswersCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AttemptAnswersPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends AttemptAnswersDeleteArgs>(args: Prisma.SelectSubset<T, AttemptAnswersDeleteArgs<ExtArgs>>): Prisma.Prisma__AttemptAnswersClient<runtime.Types.Result.GetResult<Prisma.$AttemptAnswersPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends AttemptAnswersUpdateArgs>(args: Prisma.SelectSubset<T, AttemptAnswersUpdateArgs<ExtArgs>>): Prisma.Prisma__AttemptAnswersClient<runtime.Types.Result.GetResult<Prisma.$AttemptAnswersPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends AttemptAnswersDeleteManyArgs>(args?: Prisma.SelectSubset<T, AttemptAnswersDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends AttemptAnswersUpdateManyArgs>(args: Prisma.SelectSubset<T, AttemptAnswersUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends AttemptAnswersUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, AttemptAnswersUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AttemptAnswersPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends AttemptAnswersUpsertArgs>(args: Prisma.SelectSubset<T, AttemptAnswersUpsertArgs<ExtArgs>>): Prisma.Prisma__AttemptAnswersClient<runtime.Types.Result.GetResult<Prisma.$AttemptAnswersPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends AttemptAnswersCountArgs>(args?: Prisma.Subset<T, AttemptAnswersCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], AttemptAnswersCountAggregateOutputType> : number>;
    aggregate<T extends AttemptAnswersAggregateArgs>(args: Prisma.Subset<T, AttemptAnswersAggregateArgs>): Prisma.PrismaPromise<GetAttemptAnswersAggregateType<T>>;
    groupBy<T extends AttemptAnswersGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: AttemptAnswersGroupByArgs['orderBy'];
    } : {
        orderBy?: AttemptAnswersGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, AttemptAnswersGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAttemptAnswersGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: AttemptAnswersFieldRefs;
}
export interface Prisma__AttemptAnswersClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    attempt_question_id_relation<T extends Prisma.AttemptQuestionsDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.AttemptQuestionsDefaultArgs<ExtArgs>>): Prisma.Prisma__AttemptQuestionsClient<runtime.Types.Result.GetResult<Prisma.$AttemptQuestionsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    answer_file_id_relation<T extends Prisma.AttemptAnswers$answer_file_id_relationArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.AttemptAnswers$answer_file_id_relationArgs<ExtArgs>>): Prisma.Prisma__FilesClient<runtime.Types.Result.GetResult<Prisma.$FilesPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    attempt_answer_options_answer_id_rel<T extends Prisma.AttemptAnswers$attempt_answer_options_answer_id_relArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.AttemptAnswers$attempt_answer_options_answer_id_relArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AttemptAnswerOptionsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    essay_grades_answer_id_rel<T extends Prisma.AttemptAnswers$essay_grades_answer_id_relArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.AttemptAnswers$essay_grades_answer_id_relArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$EssayGradesPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface AttemptAnswersFieldRefs {
    readonly id: Prisma.FieldRef<"AttemptAnswers", 'String'>;
    readonly attempt_question_id: Prisma.FieldRef<"AttemptAnswers", 'String'>;
    readonly essay_text: Prisma.FieldRef<"AttemptAnswers", 'String'>;
    readonly answer_file_id: Prisma.FieldRef<"AttemptAnswers", 'String'>;
    readonly is_flagged: Prisma.FieldRef<"AttemptAnswers", 'Boolean'>;
    readonly client_seq: Prisma.FieldRef<"AttemptAnswers", 'Int'>;
    readonly answer_version: Prisma.FieldRef<"AttemptAnswers", 'Int'>;
    readonly updated_at: Prisma.FieldRef<"AttemptAnswers", 'DateTime'>;
}
export type AttemptAnswersFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AttemptAnswersSelect<ExtArgs> | null;
    omit?: Prisma.AttemptAnswersOmit<ExtArgs> | null;
    include?: Prisma.AttemptAnswersInclude<ExtArgs> | null;
    where: Prisma.AttemptAnswersWhereUniqueInput;
};
export type AttemptAnswersFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AttemptAnswersSelect<ExtArgs> | null;
    omit?: Prisma.AttemptAnswersOmit<ExtArgs> | null;
    include?: Prisma.AttemptAnswersInclude<ExtArgs> | null;
    where: Prisma.AttemptAnswersWhereUniqueInput;
};
export type AttemptAnswersFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AttemptAnswersSelect<ExtArgs> | null;
    omit?: Prisma.AttemptAnswersOmit<ExtArgs> | null;
    include?: Prisma.AttemptAnswersInclude<ExtArgs> | null;
    where?: Prisma.AttemptAnswersWhereInput;
    orderBy?: Prisma.AttemptAnswersOrderByWithRelationInput | Prisma.AttemptAnswersOrderByWithRelationInput[];
    cursor?: Prisma.AttemptAnswersWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.AttemptAnswersScalarFieldEnum | Prisma.AttemptAnswersScalarFieldEnum[];
};
export type AttemptAnswersFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AttemptAnswersSelect<ExtArgs> | null;
    omit?: Prisma.AttemptAnswersOmit<ExtArgs> | null;
    include?: Prisma.AttemptAnswersInclude<ExtArgs> | null;
    where?: Prisma.AttemptAnswersWhereInput;
    orderBy?: Prisma.AttemptAnswersOrderByWithRelationInput | Prisma.AttemptAnswersOrderByWithRelationInput[];
    cursor?: Prisma.AttemptAnswersWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.AttemptAnswersScalarFieldEnum | Prisma.AttemptAnswersScalarFieldEnum[];
};
export type AttemptAnswersFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AttemptAnswersSelect<ExtArgs> | null;
    omit?: Prisma.AttemptAnswersOmit<ExtArgs> | null;
    include?: Prisma.AttemptAnswersInclude<ExtArgs> | null;
    where?: Prisma.AttemptAnswersWhereInput;
    orderBy?: Prisma.AttemptAnswersOrderByWithRelationInput | Prisma.AttemptAnswersOrderByWithRelationInput[];
    cursor?: Prisma.AttemptAnswersWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.AttemptAnswersScalarFieldEnum | Prisma.AttemptAnswersScalarFieldEnum[];
};
export type AttemptAnswersCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AttemptAnswersSelect<ExtArgs> | null;
    omit?: Prisma.AttemptAnswersOmit<ExtArgs> | null;
    include?: Prisma.AttemptAnswersInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.AttemptAnswersCreateInput, Prisma.AttemptAnswersUncheckedCreateInput>;
};
export type AttemptAnswersCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.AttemptAnswersCreateManyInput | Prisma.AttemptAnswersCreateManyInput[];
    skipDuplicates?: boolean;
};
export type AttemptAnswersCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AttemptAnswersSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.AttemptAnswersOmit<ExtArgs> | null;
    data: Prisma.AttemptAnswersCreateManyInput | Prisma.AttemptAnswersCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.AttemptAnswersIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type AttemptAnswersUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AttemptAnswersSelect<ExtArgs> | null;
    omit?: Prisma.AttemptAnswersOmit<ExtArgs> | null;
    include?: Prisma.AttemptAnswersInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.AttemptAnswersUpdateInput, Prisma.AttemptAnswersUncheckedUpdateInput>;
    where: Prisma.AttemptAnswersWhereUniqueInput;
};
export type AttemptAnswersUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.AttemptAnswersUpdateManyMutationInput, Prisma.AttemptAnswersUncheckedUpdateManyInput>;
    where?: Prisma.AttemptAnswersWhereInput;
    limit?: number;
};
export type AttemptAnswersUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AttemptAnswersSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.AttemptAnswersOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.AttemptAnswersUpdateManyMutationInput, Prisma.AttemptAnswersUncheckedUpdateManyInput>;
    where?: Prisma.AttemptAnswersWhereInput;
    limit?: number;
    include?: Prisma.AttemptAnswersIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type AttemptAnswersUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AttemptAnswersSelect<ExtArgs> | null;
    omit?: Prisma.AttemptAnswersOmit<ExtArgs> | null;
    include?: Prisma.AttemptAnswersInclude<ExtArgs> | null;
    where: Prisma.AttemptAnswersWhereUniqueInput;
    create: Prisma.XOR<Prisma.AttemptAnswersCreateInput, Prisma.AttemptAnswersUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.AttemptAnswersUpdateInput, Prisma.AttemptAnswersUncheckedUpdateInput>;
};
export type AttemptAnswersDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AttemptAnswersSelect<ExtArgs> | null;
    omit?: Prisma.AttemptAnswersOmit<ExtArgs> | null;
    include?: Prisma.AttemptAnswersInclude<ExtArgs> | null;
    where: Prisma.AttemptAnswersWhereUniqueInput;
};
export type AttemptAnswersDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AttemptAnswersWhereInput;
    limit?: number;
};
export type AttemptAnswers$answer_file_id_relationArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FilesSelect<ExtArgs> | null;
    omit?: Prisma.FilesOmit<ExtArgs> | null;
    include?: Prisma.FilesInclude<ExtArgs> | null;
    where?: Prisma.FilesWhereInput;
};
export type AttemptAnswers$attempt_answer_options_answer_id_relArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type AttemptAnswers$essay_grades_answer_id_relArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type AttemptAnswersDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AttemptAnswersSelect<ExtArgs> | null;
    omit?: Prisma.AttemptAnswersOmit<ExtArgs> | null;
    include?: Prisma.AttemptAnswersInclude<ExtArgs> | null;
};
