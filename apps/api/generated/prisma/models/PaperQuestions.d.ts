import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums.js";
import type * as Prisma from "../internal/prismaNamespace.js";
export type PaperQuestionsModel = runtime.Types.Result.DefaultSelection<Prisma.$PaperQuestionsPayload>;
export type AggregatePaperQuestions = {
    _count: PaperQuestionsCountAggregateOutputType | null;
    _avg: PaperQuestionsAvgAggregateOutputType | null;
    _sum: PaperQuestionsSumAggregateOutputType | null;
    _min: PaperQuestionsMinAggregateOutputType | null;
    _max: PaperQuestionsMaxAggregateOutputType | null;
};
export type PaperQuestionsAvgAggregateOutputType = {
    original_sort_no: number | null;
    score: runtime.Decimal | null;
};
export type PaperQuestionsSumAggregateOutputType = {
    original_sort_no: number | null;
    score: runtime.Decimal | null;
};
export type PaperQuestionsMinAggregateOutputType = {
    id: string | null;
    paper_id: string | null;
    question_version_id: string | null;
    section: $Enums.PaperSection | null;
    original_sort_no: number | null;
    score: runtime.Decimal | null;
};
export type PaperQuestionsMaxAggregateOutputType = {
    id: string | null;
    paper_id: string | null;
    question_version_id: string | null;
    section: $Enums.PaperSection | null;
    original_sort_no: number | null;
    score: runtime.Decimal | null;
};
export type PaperQuestionsCountAggregateOutputType = {
    id: number;
    paper_id: number;
    question_version_id: number;
    section: number;
    original_sort_no: number;
    score: number;
    _all: number;
};
export type PaperQuestionsAvgAggregateInputType = {
    original_sort_no?: true;
    score?: true;
};
export type PaperQuestionsSumAggregateInputType = {
    original_sort_no?: true;
    score?: true;
};
export type PaperQuestionsMinAggregateInputType = {
    id?: true;
    paper_id?: true;
    question_version_id?: true;
    section?: true;
    original_sort_no?: true;
    score?: true;
};
export type PaperQuestionsMaxAggregateInputType = {
    id?: true;
    paper_id?: true;
    question_version_id?: true;
    section?: true;
    original_sort_no?: true;
    score?: true;
};
export type PaperQuestionsCountAggregateInputType = {
    id?: true;
    paper_id?: true;
    question_version_id?: true;
    section?: true;
    original_sort_no?: true;
    score?: true;
    _all?: true;
};
export type PaperQuestionsAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PaperQuestionsWhereInput;
    orderBy?: Prisma.PaperQuestionsOrderByWithRelationInput | Prisma.PaperQuestionsOrderByWithRelationInput[];
    cursor?: Prisma.PaperQuestionsWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | PaperQuestionsCountAggregateInputType;
    _avg?: PaperQuestionsAvgAggregateInputType;
    _sum?: PaperQuestionsSumAggregateInputType;
    _min?: PaperQuestionsMinAggregateInputType;
    _max?: PaperQuestionsMaxAggregateInputType;
};
export type GetPaperQuestionsAggregateType<T extends PaperQuestionsAggregateArgs> = {
    [P in keyof T & keyof AggregatePaperQuestions]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregatePaperQuestions[P]> : Prisma.GetScalarType<T[P], AggregatePaperQuestions[P]>;
};
export type PaperQuestionsGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PaperQuestionsWhereInput;
    orderBy?: Prisma.PaperQuestionsOrderByWithAggregationInput | Prisma.PaperQuestionsOrderByWithAggregationInput[];
    by: Prisma.PaperQuestionsScalarFieldEnum[] | Prisma.PaperQuestionsScalarFieldEnum;
    having?: Prisma.PaperQuestionsScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: PaperQuestionsCountAggregateInputType | true;
    _avg?: PaperQuestionsAvgAggregateInputType;
    _sum?: PaperQuestionsSumAggregateInputType;
    _min?: PaperQuestionsMinAggregateInputType;
    _max?: PaperQuestionsMaxAggregateInputType;
};
export type PaperQuestionsGroupByOutputType = {
    id: string;
    paper_id: string;
    question_version_id: string;
    section: $Enums.PaperSection;
    original_sort_no: number;
    score: runtime.Decimal;
    _count: PaperQuestionsCountAggregateOutputType | null;
    _avg: PaperQuestionsAvgAggregateOutputType | null;
    _sum: PaperQuestionsSumAggregateOutputType | null;
    _min: PaperQuestionsMinAggregateOutputType | null;
    _max: PaperQuestionsMaxAggregateOutputType | null;
};
export type GetPaperQuestionsGroupByPayload<T extends PaperQuestionsGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<PaperQuestionsGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof PaperQuestionsGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], PaperQuestionsGroupByOutputType[P]> : Prisma.GetScalarType<T[P], PaperQuestionsGroupByOutputType[P]>;
}>>;
export type PaperQuestionsWhereInput = {
    AND?: Prisma.PaperQuestionsWhereInput | Prisma.PaperQuestionsWhereInput[];
    OR?: Prisma.PaperQuestionsWhereInput[];
    NOT?: Prisma.PaperQuestionsWhereInput | Prisma.PaperQuestionsWhereInput[];
    id?: Prisma.UuidFilter<"PaperQuestions"> | string;
    paper_id?: Prisma.UuidFilter<"PaperQuestions"> | string;
    question_version_id?: Prisma.UuidFilter<"PaperQuestions"> | string;
    section?: Prisma.EnumPaperSectionFilter<"PaperQuestions"> | $Enums.PaperSection;
    original_sort_no?: Prisma.IntFilter<"PaperQuestions"> | number;
    score?: Prisma.DecimalFilter<"PaperQuestions"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    paper_id_relation?: Prisma.XOR<Prisma.ExamPapersScalarRelationFilter, Prisma.ExamPapersWhereInput>;
    question_version_id_relation?: Prisma.XOR<Prisma.QuestionVersionsScalarRelationFilter, Prisma.QuestionVersionsWhereInput>;
    attempt_questions_paper_question_id_rel?: Prisma.AttemptQuestionsListRelationFilter;
};
export type PaperQuestionsOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    paper_id?: Prisma.SortOrder;
    question_version_id?: Prisma.SortOrder;
    section?: Prisma.SortOrder;
    original_sort_no?: Prisma.SortOrder;
    score?: Prisma.SortOrder;
    paper_id_relation?: Prisma.ExamPapersOrderByWithRelationInput;
    question_version_id_relation?: Prisma.QuestionVersionsOrderByWithRelationInput;
    attempt_questions_paper_question_id_rel?: Prisma.AttemptQuestionsOrderByRelationAggregateInput;
};
export type PaperQuestionsWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    paper_id_original_sort_no?: Prisma.PaperQuestionsPaper_idOriginal_sort_noCompoundUniqueInput;
    AND?: Prisma.PaperQuestionsWhereInput | Prisma.PaperQuestionsWhereInput[];
    OR?: Prisma.PaperQuestionsWhereInput[];
    NOT?: Prisma.PaperQuestionsWhereInput | Prisma.PaperQuestionsWhereInput[];
    paper_id?: Prisma.UuidFilter<"PaperQuestions"> | string;
    question_version_id?: Prisma.UuidFilter<"PaperQuestions"> | string;
    section?: Prisma.EnumPaperSectionFilter<"PaperQuestions"> | $Enums.PaperSection;
    original_sort_no?: Prisma.IntFilter<"PaperQuestions"> | number;
    score?: Prisma.DecimalFilter<"PaperQuestions"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    paper_id_relation?: Prisma.XOR<Prisma.ExamPapersScalarRelationFilter, Prisma.ExamPapersWhereInput>;
    question_version_id_relation?: Prisma.XOR<Prisma.QuestionVersionsScalarRelationFilter, Prisma.QuestionVersionsWhereInput>;
    attempt_questions_paper_question_id_rel?: Prisma.AttemptQuestionsListRelationFilter;
}, "id" | "paper_id_original_sort_no">;
export type PaperQuestionsOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    paper_id?: Prisma.SortOrder;
    question_version_id?: Prisma.SortOrder;
    section?: Prisma.SortOrder;
    original_sort_no?: Prisma.SortOrder;
    score?: Prisma.SortOrder;
    _count?: Prisma.PaperQuestionsCountOrderByAggregateInput;
    _avg?: Prisma.PaperQuestionsAvgOrderByAggregateInput;
    _max?: Prisma.PaperQuestionsMaxOrderByAggregateInput;
    _min?: Prisma.PaperQuestionsMinOrderByAggregateInput;
    _sum?: Prisma.PaperQuestionsSumOrderByAggregateInput;
};
export type PaperQuestionsScalarWhereWithAggregatesInput = {
    AND?: Prisma.PaperQuestionsScalarWhereWithAggregatesInput | Prisma.PaperQuestionsScalarWhereWithAggregatesInput[];
    OR?: Prisma.PaperQuestionsScalarWhereWithAggregatesInput[];
    NOT?: Prisma.PaperQuestionsScalarWhereWithAggregatesInput | Prisma.PaperQuestionsScalarWhereWithAggregatesInput[];
    id?: Prisma.UuidWithAggregatesFilter<"PaperQuestions"> | string;
    paper_id?: Prisma.UuidWithAggregatesFilter<"PaperQuestions"> | string;
    question_version_id?: Prisma.UuidWithAggregatesFilter<"PaperQuestions"> | string;
    section?: Prisma.EnumPaperSectionWithAggregatesFilter<"PaperQuestions"> | $Enums.PaperSection;
    original_sort_no?: Prisma.IntWithAggregatesFilter<"PaperQuestions"> | number;
    score?: Prisma.DecimalWithAggregatesFilter<"PaperQuestions"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
};
export type PaperQuestionsCreateInput = {
    id?: string;
    section: $Enums.PaperSection;
    original_sort_no: number;
    score: runtime.Decimal | runtime.DecimalJsLike | number | string;
    paper_id_relation: Prisma.ExamPapersCreateNestedOneWithoutPaper_questions_paper_id_relInput;
    question_version_id_relation: Prisma.QuestionVersionsCreateNestedOneWithoutPaper_questions_question_version_id_relInput;
    attempt_questions_paper_question_id_rel?: Prisma.AttemptQuestionsCreateNestedManyWithoutPaper_question_id_relationInput;
};
export type PaperQuestionsUncheckedCreateInput = {
    id?: string;
    paper_id: string;
    question_version_id: string;
    section: $Enums.PaperSection;
    original_sort_no: number;
    score: runtime.Decimal | runtime.DecimalJsLike | number | string;
    attempt_questions_paper_question_id_rel?: Prisma.AttemptQuestionsUncheckedCreateNestedManyWithoutPaper_question_id_relationInput;
};
export type PaperQuestionsUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    section?: Prisma.EnumPaperSectionFieldUpdateOperationsInput | $Enums.PaperSection;
    original_sort_no?: Prisma.IntFieldUpdateOperationsInput | number;
    score?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    paper_id_relation?: Prisma.ExamPapersUpdateOneRequiredWithoutPaper_questions_paper_id_relNestedInput;
    question_version_id_relation?: Prisma.QuestionVersionsUpdateOneRequiredWithoutPaper_questions_question_version_id_relNestedInput;
    attempt_questions_paper_question_id_rel?: Prisma.AttemptQuestionsUpdateManyWithoutPaper_question_id_relationNestedInput;
};
export type PaperQuestionsUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    paper_id?: Prisma.StringFieldUpdateOperationsInput | string;
    question_version_id?: Prisma.StringFieldUpdateOperationsInput | string;
    section?: Prisma.EnumPaperSectionFieldUpdateOperationsInput | $Enums.PaperSection;
    original_sort_no?: Prisma.IntFieldUpdateOperationsInput | number;
    score?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    attempt_questions_paper_question_id_rel?: Prisma.AttemptQuestionsUncheckedUpdateManyWithoutPaper_question_id_relationNestedInput;
};
export type PaperQuestionsCreateManyInput = {
    id?: string;
    paper_id: string;
    question_version_id: string;
    section: $Enums.PaperSection;
    original_sort_no: number;
    score: runtime.Decimal | runtime.DecimalJsLike | number | string;
};
export type PaperQuestionsUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    section?: Prisma.EnumPaperSectionFieldUpdateOperationsInput | $Enums.PaperSection;
    original_sort_no?: Prisma.IntFieldUpdateOperationsInput | number;
    score?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
};
export type PaperQuestionsUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    paper_id?: Prisma.StringFieldUpdateOperationsInput | string;
    question_version_id?: Prisma.StringFieldUpdateOperationsInput | string;
    section?: Prisma.EnumPaperSectionFieldUpdateOperationsInput | $Enums.PaperSection;
    original_sort_no?: Prisma.IntFieldUpdateOperationsInput | number;
    score?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
};
export type PaperQuestionsListRelationFilter = {
    every?: Prisma.PaperQuestionsWhereInput;
    some?: Prisma.PaperQuestionsWhereInput;
    none?: Prisma.PaperQuestionsWhereInput;
};
export type PaperQuestionsOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type PaperQuestionsPaper_idOriginal_sort_noCompoundUniqueInput = {
    paper_id: string;
    original_sort_no: number;
};
export type PaperQuestionsCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    paper_id?: Prisma.SortOrder;
    question_version_id?: Prisma.SortOrder;
    section?: Prisma.SortOrder;
    original_sort_no?: Prisma.SortOrder;
    score?: Prisma.SortOrder;
};
export type PaperQuestionsAvgOrderByAggregateInput = {
    original_sort_no?: Prisma.SortOrder;
    score?: Prisma.SortOrder;
};
export type PaperQuestionsMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    paper_id?: Prisma.SortOrder;
    question_version_id?: Prisma.SortOrder;
    section?: Prisma.SortOrder;
    original_sort_no?: Prisma.SortOrder;
    score?: Prisma.SortOrder;
};
export type PaperQuestionsMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    paper_id?: Prisma.SortOrder;
    question_version_id?: Prisma.SortOrder;
    section?: Prisma.SortOrder;
    original_sort_no?: Prisma.SortOrder;
    score?: Prisma.SortOrder;
};
export type PaperQuestionsSumOrderByAggregateInput = {
    original_sort_no?: Prisma.SortOrder;
    score?: Prisma.SortOrder;
};
export type PaperQuestionsScalarRelationFilter = {
    is?: Prisma.PaperQuestionsWhereInput;
    isNot?: Prisma.PaperQuestionsWhereInput;
};
export type PaperQuestionsCreateNestedManyWithoutQuestion_version_id_relationInput = {
    create?: Prisma.XOR<Prisma.PaperQuestionsCreateWithoutQuestion_version_id_relationInput, Prisma.PaperQuestionsUncheckedCreateWithoutQuestion_version_id_relationInput> | Prisma.PaperQuestionsCreateWithoutQuestion_version_id_relationInput[] | Prisma.PaperQuestionsUncheckedCreateWithoutQuestion_version_id_relationInput[];
    connectOrCreate?: Prisma.PaperQuestionsCreateOrConnectWithoutQuestion_version_id_relationInput | Prisma.PaperQuestionsCreateOrConnectWithoutQuestion_version_id_relationInput[];
    createMany?: Prisma.PaperQuestionsCreateManyQuestion_version_id_relationInputEnvelope;
    connect?: Prisma.PaperQuestionsWhereUniqueInput | Prisma.PaperQuestionsWhereUniqueInput[];
};
export type PaperQuestionsUncheckedCreateNestedManyWithoutQuestion_version_id_relationInput = {
    create?: Prisma.XOR<Prisma.PaperQuestionsCreateWithoutQuestion_version_id_relationInput, Prisma.PaperQuestionsUncheckedCreateWithoutQuestion_version_id_relationInput> | Prisma.PaperQuestionsCreateWithoutQuestion_version_id_relationInput[] | Prisma.PaperQuestionsUncheckedCreateWithoutQuestion_version_id_relationInput[];
    connectOrCreate?: Prisma.PaperQuestionsCreateOrConnectWithoutQuestion_version_id_relationInput | Prisma.PaperQuestionsCreateOrConnectWithoutQuestion_version_id_relationInput[];
    createMany?: Prisma.PaperQuestionsCreateManyQuestion_version_id_relationInputEnvelope;
    connect?: Prisma.PaperQuestionsWhereUniqueInput | Prisma.PaperQuestionsWhereUniqueInput[];
};
export type PaperQuestionsUpdateManyWithoutQuestion_version_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.PaperQuestionsCreateWithoutQuestion_version_id_relationInput, Prisma.PaperQuestionsUncheckedCreateWithoutQuestion_version_id_relationInput> | Prisma.PaperQuestionsCreateWithoutQuestion_version_id_relationInput[] | Prisma.PaperQuestionsUncheckedCreateWithoutQuestion_version_id_relationInput[];
    connectOrCreate?: Prisma.PaperQuestionsCreateOrConnectWithoutQuestion_version_id_relationInput | Prisma.PaperQuestionsCreateOrConnectWithoutQuestion_version_id_relationInput[];
    upsert?: Prisma.PaperQuestionsUpsertWithWhereUniqueWithoutQuestion_version_id_relationInput | Prisma.PaperQuestionsUpsertWithWhereUniqueWithoutQuestion_version_id_relationInput[];
    createMany?: Prisma.PaperQuestionsCreateManyQuestion_version_id_relationInputEnvelope;
    set?: Prisma.PaperQuestionsWhereUniqueInput | Prisma.PaperQuestionsWhereUniqueInput[];
    disconnect?: Prisma.PaperQuestionsWhereUniqueInput | Prisma.PaperQuestionsWhereUniqueInput[];
    delete?: Prisma.PaperQuestionsWhereUniqueInput | Prisma.PaperQuestionsWhereUniqueInput[];
    connect?: Prisma.PaperQuestionsWhereUniqueInput | Prisma.PaperQuestionsWhereUniqueInput[];
    update?: Prisma.PaperQuestionsUpdateWithWhereUniqueWithoutQuestion_version_id_relationInput | Prisma.PaperQuestionsUpdateWithWhereUniqueWithoutQuestion_version_id_relationInput[];
    updateMany?: Prisma.PaperQuestionsUpdateManyWithWhereWithoutQuestion_version_id_relationInput | Prisma.PaperQuestionsUpdateManyWithWhereWithoutQuestion_version_id_relationInput[];
    deleteMany?: Prisma.PaperQuestionsScalarWhereInput | Prisma.PaperQuestionsScalarWhereInput[];
};
export type PaperQuestionsUncheckedUpdateManyWithoutQuestion_version_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.PaperQuestionsCreateWithoutQuestion_version_id_relationInput, Prisma.PaperQuestionsUncheckedCreateWithoutQuestion_version_id_relationInput> | Prisma.PaperQuestionsCreateWithoutQuestion_version_id_relationInput[] | Prisma.PaperQuestionsUncheckedCreateWithoutQuestion_version_id_relationInput[];
    connectOrCreate?: Prisma.PaperQuestionsCreateOrConnectWithoutQuestion_version_id_relationInput | Prisma.PaperQuestionsCreateOrConnectWithoutQuestion_version_id_relationInput[];
    upsert?: Prisma.PaperQuestionsUpsertWithWhereUniqueWithoutQuestion_version_id_relationInput | Prisma.PaperQuestionsUpsertWithWhereUniqueWithoutQuestion_version_id_relationInput[];
    createMany?: Prisma.PaperQuestionsCreateManyQuestion_version_id_relationInputEnvelope;
    set?: Prisma.PaperQuestionsWhereUniqueInput | Prisma.PaperQuestionsWhereUniqueInput[];
    disconnect?: Prisma.PaperQuestionsWhereUniqueInput | Prisma.PaperQuestionsWhereUniqueInput[];
    delete?: Prisma.PaperQuestionsWhereUniqueInput | Prisma.PaperQuestionsWhereUniqueInput[];
    connect?: Prisma.PaperQuestionsWhereUniqueInput | Prisma.PaperQuestionsWhereUniqueInput[];
    update?: Prisma.PaperQuestionsUpdateWithWhereUniqueWithoutQuestion_version_id_relationInput | Prisma.PaperQuestionsUpdateWithWhereUniqueWithoutQuestion_version_id_relationInput[];
    updateMany?: Prisma.PaperQuestionsUpdateManyWithWhereWithoutQuestion_version_id_relationInput | Prisma.PaperQuestionsUpdateManyWithWhereWithoutQuestion_version_id_relationInput[];
    deleteMany?: Prisma.PaperQuestionsScalarWhereInput | Prisma.PaperQuestionsScalarWhereInput[];
};
export type PaperQuestionsCreateNestedManyWithoutPaper_id_relationInput = {
    create?: Prisma.XOR<Prisma.PaperQuestionsCreateWithoutPaper_id_relationInput, Prisma.PaperQuestionsUncheckedCreateWithoutPaper_id_relationInput> | Prisma.PaperQuestionsCreateWithoutPaper_id_relationInput[] | Prisma.PaperQuestionsUncheckedCreateWithoutPaper_id_relationInput[];
    connectOrCreate?: Prisma.PaperQuestionsCreateOrConnectWithoutPaper_id_relationInput | Prisma.PaperQuestionsCreateOrConnectWithoutPaper_id_relationInput[];
    createMany?: Prisma.PaperQuestionsCreateManyPaper_id_relationInputEnvelope;
    connect?: Prisma.PaperQuestionsWhereUniqueInput | Prisma.PaperQuestionsWhereUniqueInput[];
};
export type PaperQuestionsUncheckedCreateNestedManyWithoutPaper_id_relationInput = {
    create?: Prisma.XOR<Prisma.PaperQuestionsCreateWithoutPaper_id_relationInput, Prisma.PaperQuestionsUncheckedCreateWithoutPaper_id_relationInput> | Prisma.PaperQuestionsCreateWithoutPaper_id_relationInput[] | Prisma.PaperQuestionsUncheckedCreateWithoutPaper_id_relationInput[];
    connectOrCreate?: Prisma.PaperQuestionsCreateOrConnectWithoutPaper_id_relationInput | Prisma.PaperQuestionsCreateOrConnectWithoutPaper_id_relationInput[];
    createMany?: Prisma.PaperQuestionsCreateManyPaper_id_relationInputEnvelope;
    connect?: Prisma.PaperQuestionsWhereUniqueInput | Prisma.PaperQuestionsWhereUniqueInput[];
};
export type PaperQuestionsUpdateManyWithoutPaper_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.PaperQuestionsCreateWithoutPaper_id_relationInput, Prisma.PaperQuestionsUncheckedCreateWithoutPaper_id_relationInput> | Prisma.PaperQuestionsCreateWithoutPaper_id_relationInput[] | Prisma.PaperQuestionsUncheckedCreateWithoutPaper_id_relationInput[];
    connectOrCreate?: Prisma.PaperQuestionsCreateOrConnectWithoutPaper_id_relationInput | Prisma.PaperQuestionsCreateOrConnectWithoutPaper_id_relationInput[];
    upsert?: Prisma.PaperQuestionsUpsertWithWhereUniqueWithoutPaper_id_relationInput | Prisma.PaperQuestionsUpsertWithWhereUniqueWithoutPaper_id_relationInput[];
    createMany?: Prisma.PaperQuestionsCreateManyPaper_id_relationInputEnvelope;
    set?: Prisma.PaperQuestionsWhereUniqueInput | Prisma.PaperQuestionsWhereUniqueInput[];
    disconnect?: Prisma.PaperQuestionsWhereUniqueInput | Prisma.PaperQuestionsWhereUniqueInput[];
    delete?: Prisma.PaperQuestionsWhereUniqueInput | Prisma.PaperQuestionsWhereUniqueInput[];
    connect?: Prisma.PaperQuestionsWhereUniqueInput | Prisma.PaperQuestionsWhereUniqueInput[];
    update?: Prisma.PaperQuestionsUpdateWithWhereUniqueWithoutPaper_id_relationInput | Prisma.PaperQuestionsUpdateWithWhereUniqueWithoutPaper_id_relationInput[];
    updateMany?: Prisma.PaperQuestionsUpdateManyWithWhereWithoutPaper_id_relationInput | Prisma.PaperQuestionsUpdateManyWithWhereWithoutPaper_id_relationInput[];
    deleteMany?: Prisma.PaperQuestionsScalarWhereInput | Prisma.PaperQuestionsScalarWhereInput[];
};
export type PaperQuestionsUncheckedUpdateManyWithoutPaper_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.PaperQuestionsCreateWithoutPaper_id_relationInput, Prisma.PaperQuestionsUncheckedCreateWithoutPaper_id_relationInput> | Prisma.PaperQuestionsCreateWithoutPaper_id_relationInput[] | Prisma.PaperQuestionsUncheckedCreateWithoutPaper_id_relationInput[];
    connectOrCreate?: Prisma.PaperQuestionsCreateOrConnectWithoutPaper_id_relationInput | Prisma.PaperQuestionsCreateOrConnectWithoutPaper_id_relationInput[];
    upsert?: Prisma.PaperQuestionsUpsertWithWhereUniqueWithoutPaper_id_relationInput | Prisma.PaperQuestionsUpsertWithWhereUniqueWithoutPaper_id_relationInput[];
    createMany?: Prisma.PaperQuestionsCreateManyPaper_id_relationInputEnvelope;
    set?: Prisma.PaperQuestionsWhereUniqueInput | Prisma.PaperQuestionsWhereUniqueInput[];
    disconnect?: Prisma.PaperQuestionsWhereUniqueInput | Prisma.PaperQuestionsWhereUniqueInput[];
    delete?: Prisma.PaperQuestionsWhereUniqueInput | Prisma.PaperQuestionsWhereUniqueInput[];
    connect?: Prisma.PaperQuestionsWhereUniqueInput | Prisma.PaperQuestionsWhereUniqueInput[];
    update?: Prisma.PaperQuestionsUpdateWithWhereUniqueWithoutPaper_id_relationInput | Prisma.PaperQuestionsUpdateWithWhereUniqueWithoutPaper_id_relationInput[];
    updateMany?: Prisma.PaperQuestionsUpdateManyWithWhereWithoutPaper_id_relationInput | Prisma.PaperQuestionsUpdateManyWithWhereWithoutPaper_id_relationInput[];
    deleteMany?: Prisma.PaperQuestionsScalarWhereInput | Prisma.PaperQuestionsScalarWhereInput[];
};
export type EnumPaperSectionFieldUpdateOperationsInput = {
    set?: $Enums.PaperSection;
};
export type PaperQuestionsCreateNestedOneWithoutAttempt_questions_paper_question_id_relInput = {
    create?: Prisma.XOR<Prisma.PaperQuestionsCreateWithoutAttempt_questions_paper_question_id_relInput, Prisma.PaperQuestionsUncheckedCreateWithoutAttempt_questions_paper_question_id_relInput>;
    connectOrCreate?: Prisma.PaperQuestionsCreateOrConnectWithoutAttempt_questions_paper_question_id_relInput;
    connect?: Prisma.PaperQuestionsWhereUniqueInput;
};
export type PaperQuestionsUpdateOneRequiredWithoutAttempt_questions_paper_question_id_relNestedInput = {
    create?: Prisma.XOR<Prisma.PaperQuestionsCreateWithoutAttempt_questions_paper_question_id_relInput, Prisma.PaperQuestionsUncheckedCreateWithoutAttempt_questions_paper_question_id_relInput>;
    connectOrCreate?: Prisma.PaperQuestionsCreateOrConnectWithoutAttempt_questions_paper_question_id_relInput;
    upsert?: Prisma.PaperQuestionsUpsertWithoutAttempt_questions_paper_question_id_relInput;
    connect?: Prisma.PaperQuestionsWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.PaperQuestionsUpdateToOneWithWhereWithoutAttempt_questions_paper_question_id_relInput, Prisma.PaperQuestionsUpdateWithoutAttempt_questions_paper_question_id_relInput>, Prisma.PaperQuestionsUncheckedUpdateWithoutAttempt_questions_paper_question_id_relInput>;
};
export type PaperQuestionsCreateWithoutQuestion_version_id_relationInput = {
    id?: string;
    section: $Enums.PaperSection;
    original_sort_no: number;
    score: runtime.Decimal | runtime.DecimalJsLike | number | string;
    paper_id_relation: Prisma.ExamPapersCreateNestedOneWithoutPaper_questions_paper_id_relInput;
    attempt_questions_paper_question_id_rel?: Prisma.AttemptQuestionsCreateNestedManyWithoutPaper_question_id_relationInput;
};
export type PaperQuestionsUncheckedCreateWithoutQuestion_version_id_relationInput = {
    id?: string;
    paper_id: string;
    section: $Enums.PaperSection;
    original_sort_no: number;
    score: runtime.Decimal | runtime.DecimalJsLike | number | string;
    attempt_questions_paper_question_id_rel?: Prisma.AttemptQuestionsUncheckedCreateNestedManyWithoutPaper_question_id_relationInput;
};
export type PaperQuestionsCreateOrConnectWithoutQuestion_version_id_relationInput = {
    where: Prisma.PaperQuestionsWhereUniqueInput;
    create: Prisma.XOR<Prisma.PaperQuestionsCreateWithoutQuestion_version_id_relationInput, Prisma.PaperQuestionsUncheckedCreateWithoutQuestion_version_id_relationInput>;
};
export type PaperQuestionsCreateManyQuestion_version_id_relationInputEnvelope = {
    data: Prisma.PaperQuestionsCreateManyQuestion_version_id_relationInput | Prisma.PaperQuestionsCreateManyQuestion_version_id_relationInput[];
    skipDuplicates?: boolean;
};
export type PaperQuestionsUpsertWithWhereUniqueWithoutQuestion_version_id_relationInput = {
    where: Prisma.PaperQuestionsWhereUniqueInput;
    update: Prisma.XOR<Prisma.PaperQuestionsUpdateWithoutQuestion_version_id_relationInput, Prisma.PaperQuestionsUncheckedUpdateWithoutQuestion_version_id_relationInput>;
    create: Prisma.XOR<Prisma.PaperQuestionsCreateWithoutQuestion_version_id_relationInput, Prisma.PaperQuestionsUncheckedCreateWithoutQuestion_version_id_relationInput>;
};
export type PaperQuestionsUpdateWithWhereUniqueWithoutQuestion_version_id_relationInput = {
    where: Prisma.PaperQuestionsWhereUniqueInput;
    data: Prisma.XOR<Prisma.PaperQuestionsUpdateWithoutQuestion_version_id_relationInput, Prisma.PaperQuestionsUncheckedUpdateWithoutQuestion_version_id_relationInput>;
};
export type PaperQuestionsUpdateManyWithWhereWithoutQuestion_version_id_relationInput = {
    where: Prisma.PaperQuestionsScalarWhereInput;
    data: Prisma.XOR<Prisma.PaperQuestionsUpdateManyMutationInput, Prisma.PaperQuestionsUncheckedUpdateManyWithoutQuestion_version_id_relationInput>;
};
export type PaperQuestionsScalarWhereInput = {
    AND?: Prisma.PaperQuestionsScalarWhereInput | Prisma.PaperQuestionsScalarWhereInput[];
    OR?: Prisma.PaperQuestionsScalarWhereInput[];
    NOT?: Prisma.PaperQuestionsScalarWhereInput | Prisma.PaperQuestionsScalarWhereInput[];
    id?: Prisma.UuidFilter<"PaperQuestions"> | string;
    paper_id?: Prisma.UuidFilter<"PaperQuestions"> | string;
    question_version_id?: Prisma.UuidFilter<"PaperQuestions"> | string;
    section?: Prisma.EnumPaperSectionFilter<"PaperQuestions"> | $Enums.PaperSection;
    original_sort_no?: Prisma.IntFilter<"PaperQuestions"> | number;
    score?: Prisma.DecimalFilter<"PaperQuestions"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
};
export type PaperQuestionsCreateWithoutPaper_id_relationInput = {
    id?: string;
    section: $Enums.PaperSection;
    original_sort_no: number;
    score: runtime.Decimal | runtime.DecimalJsLike | number | string;
    question_version_id_relation: Prisma.QuestionVersionsCreateNestedOneWithoutPaper_questions_question_version_id_relInput;
    attempt_questions_paper_question_id_rel?: Prisma.AttemptQuestionsCreateNestedManyWithoutPaper_question_id_relationInput;
};
export type PaperQuestionsUncheckedCreateWithoutPaper_id_relationInput = {
    id?: string;
    question_version_id: string;
    section: $Enums.PaperSection;
    original_sort_no: number;
    score: runtime.Decimal | runtime.DecimalJsLike | number | string;
    attempt_questions_paper_question_id_rel?: Prisma.AttemptQuestionsUncheckedCreateNestedManyWithoutPaper_question_id_relationInput;
};
export type PaperQuestionsCreateOrConnectWithoutPaper_id_relationInput = {
    where: Prisma.PaperQuestionsWhereUniqueInput;
    create: Prisma.XOR<Prisma.PaperQuestionsCreateWithoutPaper_id_relationInput, Prisma.PaperQuestionsUncheckedCreateWithoutPaper_id_relationInput>;
};
export type PaperQuestionsCreateManyPaper_id_relationInputEnvelope = {
    data: Prisma.PaperQuestionsCreateManyPaper_id_relationInput | Prisma.PaperQuestionsCreateManyPaper_id_relationInput[];
    skipDuplicates?: boolean;
};
export type PaperQuestionsUpsertWithWhereUniqueWithoutPaper_id_relationInput = {
    where: Prisma.PaperQuestionsWhereUniqueInput;
    update: Prisma.XOR<Prisma.PaperQuestionsUpdateWithoutPaper_id_relationInput, Prisma.PaperQuestionsUncheckedUpdateWithoutPaper_id_relationInput>;
    create: Prisma.XOR<Prisma.PaperQuestionsCreateWithoutPaper_id_relationInput, Prisma.PaperQuestionsUncheckedCreateWithoutPaper_id_relationInput>;
};
export type PaperQuestionsUpdateWithWhereUniqueWithoutPaper_id_relationInput = {
    where: Prisma.PaperQuestionsWhereUniqueInput;
    data: Prisma.XOR<Prisma.PaperQuestionsUpdateWithoutPaper_id_relationInput, Prisma.PaperQuestionsUncheckedUpdateWithoutPaper_id_relationInput>;
};
export type PaperQuestionsUpdateManyWithWhereWithoutPaper_id_relationInput = {
    where: Prisma.PaperQuestionsScalarWhereInput;
    data: Prisma.XOR<Prisma.PaperQuestionsUpdateManyMutationInput, Prisma.PaperQuestionsUncheckedUpdateManyWithoutPaper_id_relationInput>;
};
export type PaperQuestionsCreateWithoutAttempt_questions_paper_question_id_relInput = {
    id?: string;
    section: $Enums.PaperSection;
    original_sort_no: number;
    score: runtime.Decimal | runtime.DecimalJsLike | number | string;
    paper_id_relation: Prisma.ExamPapersCreateNestedOneWithoutPaper_questions_paper_id_relInput;
    question_version_id_relation: Prisma.QuestionVersionsCreateNestedOneWithoutPaper_questions_question_version_id_relInput;
};
export type PaperQuestionsUncheckedCreateWithoutAttempt_questions_paper_question_id_relInput = {
    id?: string;
    paper_id: string;
    question_version_id: string;
    section: $Enums.PaperSection;
    original_sort_no: number;
    score: runtime.Decimal | runtime.DecimalJsLike | number | string;
};
export type PaperQuestionsCreateOrConnectWithoutAttempt_questions_paper_question_id_relInput = {
    where: Prisma.PaperQuestionsWhereUniqueInput;
    create: Prisma.XOR<Prisma.PaperQuestionsCreateWithoutAttempt_questions_paper_question_id_relInput, Prisma.PaperQuestionsUncheckedCreateWithoutAttempt_questions_paper_question_id_relInput>;
};
export type PaperQuestionsUpsertWithoutAttempt_questions_paper_question_id_relInput = {
    update: Prisma.XOR<Prisma.PaperQuestionsUpdateWithoutAttempt_questions_paper_question_id_relInput, Prisma.PaperQuestionsUncheckedUpdateWithoutAttempt_questions_paper_question_id_relInput>;
    create: Prisma.XOR<Prisma.PaperQuestionsCreateWithoutAttempt_questions_paper_question_id_relInput, Prisma.PaperQuestionsUncheckedCreateWithoutAttempt_questions_paper_question_id_relInput>;
    where?: Prisma.PaperQuestionsWhereInput;
};
export type PaperQuestionsUpdateToOneWithWhereWithoutAttempt_questions_paper_question_id_relInput = {
    where?: Prisma.PaperQuestionsWhereInput;
    data: Prisma.XOR<Prisma.PaperQuestionsUpdateWithoutAttempt_questions_paper_question_id_relInput, Prisma.PaperQuestionsUncheckedUpdateWithoutAttempt_questions_paper_question_id_relInput>;
};
export type PaperQuestionsUpdateWithoutAttempt_questions_paper_question_id_relInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    section?: Prisma.EnumPaperSectionFieldUpdateOperationsInput | $Enums.PaperSection;
    original_sort_no?: Prisma.IntFieldUpdateOperationsInput | number;
    score?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    paper_id_relation?: Prisma.ExamPapersUpdateOneRequiredWithoutPaper_questions_paper_id_relNestedInput;
    question_version_id_relation?: Prisma.QuestionVersionsUpdateOneRequiredWithoutPaper_questions_question_version_id_relNestedInput;
};
export type PaperQuestionsUncheckedUpdateWithoutAttempt_questions_paper_question_id_relInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    paper_id?: Prisma.StringFieldUpdateOperationsInput | string;
    question_version_id?: Prisma.StringFieldUpdateOperationsInput | string;
    section?: Prisma.EnumPaperSectionFieldUpdateOperationsInput | $Enums.PaperSection;
    original_sort_no?: Prisma.IntFieldUpdateOperationsInput | number;
    score?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
};
export type PaperQuestionsCreateManyQuestion_version_id_relationInput = {
    id?: string;
    paper_id: string;
    section: $Enums.PaperSection;
    original_sort_no: number;
    score: runtime.Decimal | runtime.DecimalJsLike | number | string;
};
export type PaperQuestionsUpdateWithoutQuestion_version_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    section?: Prisma.EnumPaperSectionFieldUpdateOperationsInput | $Enums.PaperSection;
    original_sort_no?: Prisma.IntFieldUpdateOperationsInput | number;
    score?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    paper_id_relation?: Prisma.ExamPapersUpdateOneRequiredWithoutPaper_questions_paper_id_relNestedInput;
    attempt_questions_paper_question_id_rel?: Prisma.AttemptQuestionsUpdateManyWithoutPaper_question_id_relationNestedInput;
};
export type PaperQuestionsUncheckedUpdateWithoutQuestion_version_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    paper_id?: Prisma.StringFieldUpdateOperationsInput | string;
    section?: Prisma.EnumPaperSectionFieldUpdateOperationsInput | $Enums.PaperSection;
    original_sort_no?: Prisma.IntFieldUpdateOperationsInput | number;
    score?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    attempt_questions_paper_question_id_rel?: Prisma.AttemptQuestionsUncheckedUpdateManyWithoutPaper_question_id_relationNestedInput;
};
export type PaperQuestionsUncheckedUpdateManyWithoutQuestion_version_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    paper_id?: Prisma.StringFieldUpdateOperationsInput | string;
    section?: Prisma.EnumPaperSectionFieldUpdateOperationsInput | $Enums.PaperSection;
    original_sort_no?: Prisma.IntFieldUpdateOperationsInput | number;
    score?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
};
export type PaperQuestionsCreateManyPaper_id_relationInput = {
    id?: string;
    question_version_id: string;
    section: $Enums.PaperSection;
    original_sort_no: number;
    score: runtime.Decimal | runtime.DecimalJsLike | number | string;
};
export type PaperQuestionsUpdateWithoutPaper_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    section?: Prisma.EnumPaperSectionFieldUpdateOperationsInput | $Enums.PaperSection;
    original_sort_no?: Prisma.IntFieldUpdateOperationsInput | number;
    score?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    question_version_id_relation?: Prisma.QuestionVersionsUpdateOneRequiredWithoutPaper_questions_question_version_id_relNestedInput;
    attempt_questions_paper_question_id_rel?: Prisma.AttemptQuestionsUpdateManyWithoutPaper_question_id_relationNestedInput;
};
export type PaperQuestionsUncheckedUpdateWithoutPaper_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    question_version_id?: Prisma.StringFieldUpdateOperationsInput | string;
    section?: Prisma.EnumPaperSectionFieldUpdateOperationsInput | $Enums.PaperSection;
    original_sort_no?: Prisma.IntFieldUpdateOperationsInput | number;
    score?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    attempt_questions_paper_question_id_rel?: Prisma.AttemptQuestionsUncheckedUpdateManyWithoutPaper_question_id_relationNestedInput;
};
export type PaperQuestionsUncheckedUpdateManyWithoutPaper_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    question_version_id?: Prisma.StringFieldUpdateOperationsInput | string;
    section?: Prisma.EnumPaperSectionFieldUpdateOperationsInput | $Enums.PaperSection;
    original_sort_no?: Prisma.IntFieldUpdateOperationsInput | number;
    score?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
};
export type PaperQuestionsCountOutputType = {
    attempt_questions_paper_question_id_rel: number;
};
export type PaperQuestionsCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    attempt_questions_paper_question_id_rel?: boolean | PaperQuestionsCountOutputTypeCountAttempt_questions_paper_question_id_relArgs;
};
export type PaperQuestionsCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PaperQuestionsCountOutputTypeSelect<ExtArgs> | null;
};
export type PaperQuestionsCountOutputTypeCountAttempt_questions_paper_question_id_relArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AttemptQuestionsWhereInput;
};
export type PaperQuestionsSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    paper_id?: boolean;
    question_version_id?: boolean;
    section?: boolean;
    original_sort_no?: boolean;
    score?: boolean;
    paper_id_relation?: boolean | Prisma.ExamPapersDefaultArgs<ExtArgs>;
    question_version_id_relation?: boolean | Prisma.QuestionVersionsDefaultArgs<ExtArgs>;
    attempt_questions_paper_question_id_rel?: boolean | Prisma.PaperQuestions$attempt_questions_paper_question_id_relArgs<ExtArgs>;
    _count?: boolean | Prisma.PaperQuestionsCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["paperQuestions"]>;
export type PaperQuestionsSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    paper_id?: boolean;
    question_version_id?: boolean;
    section?: boolean;
    original_sort_no?: boolean;
    score?: boolean;
    paper_id_relation?: boolean | Prisma.ExamPapersDefaultArgs<ExtArgs>;
    question_version_id_relation?: boolean | Prisma.QuestionVersionsDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["paperQuestions"]>;
export type PaperQuestionsSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    paper_id?: boolean;
    question_version_id?: boolean;
    section?: boolean;
    original_sort_no?: boolean;
    score?: boolean;
    paper_id_relation?: boolean | Prisma.ExamPapersDefaultArgs<ExtArgs>;
    question_version_id_relation?: boolean | Prisma.QuestionVersionsDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["paperQuestions"]>;
export type PaperQuestionsSelectScalar = {
    id?: boolean;
    paper_id?: boolean;
    question_version_id?: boolean;
    section?: boolean;
    original_sort_no?: boolean;
    score?: boolean;
};
export type PaperQuestionsOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "paper_id" | "question_version_id" | "section" | "original_sort_no" | "score", ExtArgs["result"]["paperQuestions"]>;
export type PaperQuestionsInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    paper_id_relation?: boolean | Prisma.ExamPapersDefaultArgs<ExtArgs>;
    question_version_id_relation?: boolean | Prisma.QuestionVersionsDefaultArgs<ExtArgs>;
    attempt_questions_paper_question_id_rel?: boolean | Prisma.PaperQuestions$attempt_questions_paper_question_id_relArgs<ExtArgs>;
    _count?: boolean | Prisma.PaperQuestionsCountOutputTypeDefaultArgs<ExtArgs>;
};
export type PaperQuestionsIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    paper_id_relation?: boolean | Prisma.ExamPapersDefaultArgs<ExtArgs>;
    question_version_id_relation?: boolean | Prisma.QuestionVersionsDefaultArgs<ExtArgs>;
};
export type PaperQuestionsIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    paper_id_relation?: boolean | Prisma.ExamPapersDefaultArgs<ExtArgs>;
    question_version_id_relation?: boolean | Prisma.QuestionVersionsDefaultArgs<ExtArgs>;
};
export type $PaperQuestionsPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "PaperQuestions";
    objects: {
        paper_id_relation: Prisma.$ExamPapersPayload<ExtArgs>;
        question_version_id_relation: Prisma.$QuestionVersionsPayload<ExtArgs>;
        attempt_questions_paper_question_id_rel: Prisma.$AttemptQuestionsPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        paper_id: string;
        question_version_id: string;
        section: $Enums.PaperSection;
        original_sort_no: number;
        score: runtime.Decimal;
    }, ExtArgs["result"]["paperQuestions"]>;
    composites: {};
};
export type PaperQuestionsGetPayload<S extends boolean | null | undefined | PaperQuestionsDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$PaperQuestionsPayload, S>;
export type PaperQuestionsCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<PaperQuestionsFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: PaperQuestionsCountAggregateInputType | true;
};
export interface PaperQuestionsDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['PaperQuestions'];
        meta: {
            name: 'PaperQuestions';
        };
    };
    findUnique<T extends PaperQuestionsFindUniqueArgs>(args: Prisma.SelectSubset<T, PaperQuestionsFindUniqueArgs<ExtArgs>>): Prisma.Prisma__PaperQuestionsClient<runtime.Types.Result.GetResult<Prisma.$PaperQuestionsPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends PaperQuestionsFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, PaperQuestionsFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__PaperQuestionsClient<runtime.Types.Result.GetResult<Prisma.$PaperQuestionsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends PaperQuestionsFindFirstArgs>(args?: Prisma.SelectSubset<T, PaperQuestionsFindFirstArgs<ExtArgs>>): Prisma.Prisma__PaperQuestionsClient<runtime.Types.Result.GetResult<Prisma.$PaperQuestionsPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends PaperQuestionsFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, PaperQuestionsFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__PaperQuestionsClient<runtime.Types.Result.GetResult<Prisma.$PaperQuestionsPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends PaperQuestionsFindManyArgs>(args?: Prisma.SelectSubset<T, PaperQuestionsFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PaperQuestionsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends PaperQuestionsCreateArgs>(args: Prisma.SelectSubset<T, PaperQuestionsCreateArgs<ExtArgs>>): Prisma.Prisma__PaperQuestionsClient<runtime.Types.Result.GetResult<Prisma.$PaperQuestionsPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends PaperQuestionsCreateManyArgs>(args?: Prisma.SelectSubset<T, PaperQuestionsCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends PaperQuestionsCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, PaperQuestionsCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PaperQuestionsPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends PaperQuestionsDeleteArgs>(args: Prisma.SelectSubset<T, PaperQuestionsDeleteArgs<ExtArgs>>): Prisma.Prisma__PaperQuestionsClient<runtime.Types.Result.GetResult<Prisma.$PaperQuestionsPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends PaperQuestionsUpdateArgs>(args: Prisma.SelectSubset<T, PaperQuestionsUpdateArgs<ExtArgs>>): Prisma.Prisma__PaperQuestionsClient<runtime.Types.Result.GetResult<Prisma.$PaperQuestionsPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends PaperQuestionsDeleteManyArgs>(args?: Prisma.SelectSubset<T, PaperQuestionsDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends PaperQuestionsUpdateManyArgs>(args: Prisma.SelectSubset<T, PaperQuestionsUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends PaperQuestionsUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, PaperQuestionsUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PaperQuestionsPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends PaperQuestionsUpsertArgs>(args: Prisma.SelectSubset<T, PaperQuestionsUpsertArgs<ExtArgs>>): Prisma.Prisma__PaperQuestionsClient<runtime.Types.Result.GetResult<Prisma.$PaperQuestionsPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends PaperQuestionsCountArgs>(args?: Prisma.Subset<T, PaperQuestionsCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], PaperQuestionsCountAggregateOutputType> : number>;
    aggregate<T extends PaperQuestionsAggregateArgs>(args: Prisma.Subset<T, PaperQuestionsAggregateArgs>): Prisma.PrismaPromise<GetPaperQuestionsAggregateType<T>>;
    groupBy<T extends PaperQuestionsGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: PaperQuestionsGroupByArgs['orderBy'];
    } : {
        orderBy?: PaperQuestionsGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, PaperQuestionsGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPaperQuestionsGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: PaperQuestionsFieldRefs;
}
export interface Prisma__PaperQuestionsClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    paper_id_relation<T extends Prisma.ExamPapersDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.ExamPapersDefaultArgs<ExtArgs>>): Prisma.Prisma__ExamPapersClient<runtime.Types.Result.GetResult<Prisma.$ExamPapersPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    question_version_id_relation<T extends Prisma.QuestionVersionsDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.QuestionVersionsDefaultArgs<ExtArgs>>): Prisma.Prisma__QuestionVersionsClient<runtime.Types.Result.GetResult<Prisma.$QuestionVersionsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    attempt_questions_paper_question_id_rel<T extends Prisma.PaperQuestions$attempt_questions_paper_question_id_relArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.PaperQuestions$attempt_questions_paper_question_id_relArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AttemptQuestionsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface PaperQuestionsFieldRefs {
    readonly id: Prisma.FieldRef<"PaperQuestions", 'String'>;
    readonly paper_id: Prisma.FieldRef<"PaperQuestions", 'String'>;
    readonly question_version_id: Prisma.FieldRef<"PaperQuestions", 'String'>;
    readonly section: Prisma.FieldRef<"PaperQuestions", 'PaperSection'>;
    readonly original_sort_no: Prisma.FieldRef<"PaperQuestions", 'Int'>;
    readonly score: Prisma.FieldRef<"PaperQuestions", 'Decimal'>;
}
export type PaperQuestionsFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PaperQuestionsSelect<ExtArgs> | null;
    omit?: Prisma.PaperQuestionsOmit<ExtArgs> | null;
    include?: Prisma.PaperQuestionsInclude<ExtArgs> | null;
    where: Prisma.PaperQuestionsWhereUniqueInput;
};
export type PaperQuestionsFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PaperQuestionsSelect<ExtArgs> | null;
    omit?: Prisma.PaperQuestionsOmit<ExtArgs> | null;
    include?: Prisma.PaperQuestionsInclude<ExtArgs> | null;
    where: Prisma.PaperQuestionsWhereUniqueInput;
};
export type PaperQuestionsFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PaperQuestionsSelect<ExtArgs> | null;
    omit?: Prisma.PaperQuestionsOmit<ExtArgs> | null;
    include?: Prisma.PaperQuestionsInclude<ExtArgs> | null;
    where?: Prisma.PaperQuestionsWhereInput;
    orderBy?: Prisma.PaperQuestionsOrderByWithRelationInput | Prisma.PaperQuestionsOrderByWithRelationInput[];
    cursor?: Prisma.PaperQuestionsWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.PaperQuestionsScalarFieldEnum | Prisma.PaperQuestionsScalarFieldEnum[];
};
export type PaperQuestionsFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PaperQuestionsSelect<ExtArgs> | null;
    omit?: Prisma.PaperQuestionsOmit<ExtArgs> | null;
    include?: Prisma.PaperQuestionsInclude<ExtArgs> | null;
    where?: Prisma.PaperQuestionsWhereInput;
    orderBy?: Prisma.PaperQuestionsOrderByWithRelationInput | Prisma.PaperQuestionsOrderByWithRelationInput[];
    cursor?: Prisma.PaperQuestionsWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.PaperQuestionsScalarFieldEnum | Prisma.PaperQuestionsScalarFieldEnum[];
};
export type PaperQuestionsFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PaperQuestionsSelect<ExtArgs> | null;
    omit?: Prisma.PaperQuestionsOmit<ExtArgs> | null;
    include?: Prisma.PaperQuestionsInclude<ExtArgs> | null;
    where?: Prisma.PaperQuestionsWhereInput;
    orderBy?: Prisma.PaperQuestionsOrderByWithRelationInput | Prisma.PaperQuestionsOrderByWithRelationInput[];
    cursor?: Prisma.PaperQuestionsWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.PaperQuestionsScalarFieldEnum | Prisma.PaperQuestionsScalarFieldEnum[];
};
export type PaperQuestionsCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PaperQuestionsSelect<ExtArgs> | null;
    omit?: Prisma.PaperQuestionsOmit<ExtArgs> | null;
    include?: Prisma.PaperQuestionsInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.PaperQuestionsCreateInput, Prisma.PaperQuestionsUncheckedCreateInput>;
};
export type PaperQuestionsCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.PaperQuestionsCreateManyInput | Prisma.PaperQuestionsCreateManyInput[];
    skipDuplicates?: boolean;
};
export type PaperQuestionsCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PaperQuestionsSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.PaperQuestionsOmit<ExtArgs> | null;
    data: Prisma.PaperQuestionsCreateManyInput | Prisma.PaperQuestionsCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.PaperQuestionsIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type PaperQuestionsUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PaperQuestionsSelect<ExtArgs> | null;
    omit?: Prisma.PaperQuestionsOmit<ExtArgs> | null;
    include?: Prisma.PaperQuestionsInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.PaperQuestionsUpdateInput, Prisma.PaperQuestionsUncheckedUpdateInput>;
    where: Prisma.PaperQuestionsWhereUniqueInput;
};
export type PaperQuestionsUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.PaperQuestionsUpdateManyMutationInput, Prisma.PaperQuestionsUncheckedUpdateManyInput>;
    where?: Prisma.PaperQuestionsWhereInput;
    limit?: number;
};
export type PaperQuestionsUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PaperQuestionsSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.PaperQuestionsOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.PaperQuestionsUpdateManyMutationInput, Prisma.PaperQuestionsUncheckedUpdateManyInput>;
    where?: Prisma.PaperQuestionsWhereInput;
    limit?: number;
    include?: Prisma.PaperQuestionsIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type PaperQuestionsUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PaperQuestionsSelect<ExtArgs> | null;
    omit?: Prisma.PaperQuestionsOmit<ExtArgs> | null;
    include?: Prisma.PaperQuestionsInclude<ExtArgs> | null;
    where: Prisma.PaperQuestionsWhereUniqueInput;
    create: Prisma.XOR<Prisma.PaperQuestionsCreateInput, Prisma.PaperQuestionsUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.PaperQuestionsUpdateInput, Prisma.PaperQuestionsUncheckedUpdateInput>;
};
export type PaperQuestionsDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PaperQuestionsSelect<ExtArgs> | null;
    omit?: Prisma.PaperQuestionsOmit<ExtArgs> | null;
    include?: Prisma.PaperQuestionsInclude<ExtArgs> | null;
    where: Prisma.PaperQuestionsWhereUniqueInput;
};
export type PaperQuestionsDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PaperQuestionsWhereInput;
    limit?: number;
};
export type PaperQuestions$attempt_questions_paper_question_id_relArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type PaperQuestionsDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PaperQuestionsSelect<ExtArgs> | null;
    omit?: Prisma.PaperQuestionsOmit<ExtArgs> | null;
    include?: Prisma.PaperQuestionsInclude<ExtArgs> | null;
};
