import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums.js";
import type * as Prisma from "../internal/prismaNamespace.js";
export type ExamPapersModel = runtime.Types.Result.DefaultSelection<Prisma.$ExamPapersPayload>;
export type AggregateExamPapers = {
    _count: ExamPapersCountAggregateOutputType | null;
    _avg: ExamPapersAvgAggregateOutputType | null;
    _sum: ExamPapersSumAggregateOutputType | null;
    _min: ExamPapersMinAggregateOutputType | null;
    _max: ExamPapersMaxAggregateOutputType | null;
};
export type ExamPapersAvgAggregateOutputType = {
    total_score: runtime.Decimal | null;
};
export type ExamPapersSumAggregateOutputType = {
    total_score: runtime.Decimal | null;
};
export type ExamPapersMinAggregateOutputType = {
    id: string | null;
    campaign_subject_id: string | null;
    title: string | null;
    create_mode: $Enums.PaperCreateMode | null;
    rule_id: string | null;
    shuffle_questions: boolean | null;
    shuffle_options: boolean | null;
    total_score: runtime.Decimal | null;
    status: $Enums.PaperStatus | null;
    created_by: string | null;
    locked_by: string | null;
    locked_at: Date | null;
};
export type ExamPapersMaxAggregateOutputType = {
    id: string | null;
    campaign_subject_id: string | null;
    title: string | null;
    create_mode: $Enums.PaperCreateMode | null;
    rule_id: string | null;
    shuffle_questions: boolean | null;
    shuffle_options: boolean | null;
    total_score: runtime.Decimal | null;
    status: $Enums.PaperStatus | null;
    created_by: string | null;
    locked_by: string | null;
    locked_at: Date | null;
};
export type ExamPapersCountAggregateOutputType = {
    id: number;
    campaign_subject_id: number;
    title: number;
    create_mode: number;
    rule_id: number;
    shuffle_questions: number;
    shuffle_options: number;
    total_score: number;
    status: number;
    created_by: number;
    locked_by: number;
    locked_at: number;
    _all: number;
};
export type ExamPapersAvgAggregateInputType = {
    total_score?: true;
};
export type ExamPapersSumAggregateInputType = {
    total_score?: true;
};
export type ExamPapersMinAggregateInputType = {
    id?: true;
    campaign_subject_id?: true;
    title?: true;
    create_mode?: true;
    rule_id?: true;
    shuffle_questions?: true;
    shuffle_options?: true;
    total_score?: true;
    status?: true;
    created_by?: true;
    locked_by?: true;
    locked_at?: true;
};
export type ExamPapersMaxAggregateInputType = {
    id?: true;
    campaign_subject_id?: true;
    title?: true;
    create_mode?: true;
    rule_id?: true;
    shuffle_questions?: true;
    shuffle_options?: true;
    total_score?: true;
    status?: true;
    created_by?: true;
    locked_by?: true;
    locked_at?: true;
};
export type ExamPapersCountAggregateInputType = {
    id?: true;
    campaign_subject_id?: true;
    title?: true;
    create_mode?: true;
    rule_id?: true;
    shuffle_questions?: true;
    shuffle_options?: true;
    total_score?: true;
    status?: true;
    created_by?: true;
    locked_by?: true;
    locked_at?: true;
    _all?: true;
};
export type ExamPapersAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ExamPapersWhereInput;
    orderBy?: Prisma.ExamPapersOrderByWithRelationInput | Prisma.ExamPapersOrderByWithRelationInput[];
    cursor?: Prisma.ExamPapersWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | ExamPapersCountAggregateInputType;
    _avg?: ExamPapersAvgAggregateInputType;
    _sum?: ExamPapersSumAggregateInputType;
    _min?: ExamPapersMinAggregateInputType;
    _max?: ExamPapersMaxAggregateInputType;
};
export type GetExamPapersAggregateType<T extends ExamPapersAggregateArgs> = {
    [P in keyof T & keyof AggregateExamPapers]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateExamPapers[P]> : Prisma.GetScalarType<T[P], AggregateExamPapers[P]>;
};
export type ExamPapersGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ExamPapersWhereInput;
    orderBy?: Prisma.ExamPapersOrderByWithAggregationInput | Prisma.ExamPapersOrderByWithAggregationInput[];
    by: Prisma.ExamPapersScalarFieldEnum[] | Prisma.ExamPapersScalarFieldEnum;
    having?: Prisma.ExamPapersScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: ExamPapersCountAggregateInputType | true;
    _avg?: ExamPapersAvgAggregateInputType;
    _sum?: ExamPapersSumAggregateInputType;
    _min?: ExamPapersMinAggregateInputType;
    _max?: ExamPapersMaxAggregateInputType;
};
export type ExamPapersGroupByOutputType = {
    id: string;
    campaign_subject_id: string;
    title: string;
    create_mode: $Enums.PaperCreateMode;
    rule_id: string | null;
    shuffle_questions: boolean;
    shuffle_options: boolean;
    total_score: runtime.Decimal;
    status: $Enums.PaperStatus;
    created_by: string;
    locked_by: string | null;
    locked_at: Date | null;
    _count: ExamPapersCountAggregateOutputType | null;
    _avg: ExamPapersAvgAggregateOutputType | null;
    _sum: ExamPapersSumAggregateOutputType | null;
    _min: ExamPapersMinAggregateOutputType | null;
    _max: ExamPapersMaxAggregateOutputType | null;
};
export type GetExamPapersGroupByPayload<T extends ExamPapersGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<ExamPapersGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof ExamPapersGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], ExamPapersGroupByOutputType[P]> : Prisma.GetScalarType<T[P], ExamPapersGroupByOutputType[P]>;
}>>;
export type ExamPapersWhereInput = {
    AND?: Prisma.ExamPapersWhereInput | Prisma.ExamPapersWhereInput[];
    OR?: Prisma.ExamPapersWhereInput[];
    NOT?: Prisma.ExamPapersWhereInput | Prisma.ExamPapersWhereInput[];
    id?: Prisma.UuidFilter<"ExamPapers"> | string;
    campaign_subject_id?: Prisma.UuidFilter<"ExamPapers"> | string;
    title?: Prisma.StringFilter<"ExamPapers"> | string;
    create_mode?: Prisma.EnumPaperCreateModeFilter<"ExamPapers"> | $Enums.PaperCreateMode;
    rule_id?: Prisma.UuidNullableFilter<"ExamPapers"> | string | null;
    shuffle_questions?: Prisma.BoolFilter<"ExamPapers"> | boolean;
    shuffle_options?: Prisma.BoolFilter<"ExamPapers"> | boolean;
    total_score?: Prisma.DecimalFilter<"ExamPapers"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    status?: Prisma.EnumPaperStatusFilter<"ExamPapers"> | $Enums.PaperStatus;
    created_by?: Prisma.UuidFilter<"ExamPapers"> | string;
    locked_by?: Prisma.UuidNullableFilter<"ExamPapers"> | string | null;
    locked_at?: Prisma.DateTimeNullableFilter<"ExamPapers"> | Date | string | null;
    campaign_subject_id_relation?: Prisma.XOR<Prisma.CampaignSubjectsScalarRelationFilter, Prisma.CampaignSubjectsWhereInput>;
    rule_id_relation?: Prisma.XOR<Prisma.SelectionRulesNullableScalarRelationFilter, Prisma.SelectionRulesWhereInput> | null;
    created_by_relation?: Prisma.XOR<Prisma.UsersScalarRelationFilter, Prisma.UsersWhereInput>;
    locked_by_relation?: Prisma.XOR<Prisma.UsersNullableScalarRelationFilter, Prisma.UsersWhereInput> | null;
    paper_questions_paper_id_rel?: Prisma.PaperQuestionsListRelationFilter;
    exam_attempts_paper_id_rel?: Prisma.ExamAttemptsListRelationFilter;
};
export type ExamPapersOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    campaign_subject_id?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    create_mode?: Prisma.SortOrder;
    rule_id?: Prisma.SortOrderInput | Prisma.SortOrder;
    shuffle_questions?: Prisma.SortOrder;
    shuffle_options?: Prisma.SortOrder;
    total_score?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    created_by?: Prisma.SortOrder;
    locked_by?: Prisma.SortOrderInput | Prisma.SortOrder;
    locked_at?: Prisma.SortOrderInput | Prisma.SortOrder;
    campaign_subject_id_relation?: Prisma.CampaignSubjectsOrderByWithRelationInput;
    rule_id_relation?: Prisma.SelectionRulesOrderByWithRelationInput;
    created_by_relation?: Prisma.UsersOrderByWithRelationInput;
    locked_by_relation?: Prisma.UsersOrderByWithRelationInput;
    paper_questions_paper_id_rel?: Prisma.PaperQuestionsOrderByRelationAggregateInput;
    exam_attempts_paper_id_rel?: Prisma.ExamAttemptsOrderByRelationAggregateInput;
};
export type ExamPapersWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    campaign_subject_id?: string;
    AND?: Prisma.ExamPapersWhereInput | Prisma.ExamPapersWhereInput[];
    OR?: Prisma.ExamPapersWhereInput[];
    NOT?: Prisma.ExamPapersWhereInput | Prisma.ExamPapersWhereInput[];
    title?: Prisma.StringFilter<"ExamPapers"> | string;
    create_mode?: Prisma.EnumPaperCreateModeFilter<"ExamPapers"> | $Enums.PaperCreateMode;
    rule_id?: Prisma.UuidNullableFilter<"ExamPapers"> | string | null;
    shuffle_questions?: Prisma.BoolFilter<"ExamPapers"> | boolean;
    shuffle_options?: Prisma.BoolFilter<"ExamPapers"> | boolean;
    total_score?: Prisma.DecimalFilter<"ExamPapers"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    status?: Prisma.EnumPaperStatusFilter<"ExamPapers"> | $Enums.PaperStatus;
    created_by?: Prisma.UuidFilter<"ExamPapers"> | string;
    locked_by?: Prisma.UuidNullableFilter<"ExamPapers"> | string | null;
    locked_at?: Prisma.DateTimeNullableFilter<"ExamPapers"> | Date | string | null;
    campaign_subject_id_relation?: Prisma.XOR<Prisma.CampaignSubjectsScalarRelationFilter, Prisma.CampaignSubjectsWhereInput>;
    rule_id_relation?: Prisma.XOR<Prisma.SelectionRulesNullableScalarRelationFilter, Prisma.SelectionRulesWhereInput> | null;
    created_by_relation?: Prisma.XOR<Prisma.UsersScalarRelationFilter, Prisma.UsersWhereInput>;
    locked_by_relation?: Prisma.XOR<Prisma.UsersNullableScalarRelationFilter, Prisma.UsersWhereInput> | null;
    paper_questions_paper_id_rel?: Prisma.PaperQuestionsListRelationFilter;
    exam_attempts_paper_id_rel?: Prisma.ExamAttemptsListRelationFilter;
}, "id" | "campaign_subject_id">;
export type ExamPapersOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    campaign_subject_id?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    create_mode?: Prisma.SortOrder;
    rule_id?: Prisma.SortOrderInput | Prisma.SortOrder;
    shuffle_questions?: Prisma.SortOrder;
    shuffle_options?: Prisma.SortOrder;
    total_score?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    created_by?: Prisma.SortOrder;
    locked_by?: Prisma.SortOrderInput | Prisma.SortOrder;
    locked_at?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.ExamPapersCountOrderByAggregateInput;
    _avg?: Prisma.ExamPapersAvgOrderByAggregateInput;
    _max?: Prisma.ExamPapersMaxOrderByAggregateInput;
    _min?: Prisma.ExamPapersMinOrderByAggregateInput;
    _sum?: Prisma.ExamPapersSumOrderByAggregateInput;
};
export type ExamPapersScalarWhereWithAggregatesInput = {
    AND?: Prisma.ExamPapersScalarWhereWithAggregatesInput | Prisma.ExamPapersScalarWhereWithAggregatesInput[];
    OR?: Prisma.ExamPapersScalarWhereWithAggregatesInput[];
    NOT?: Prisma.ExamPapersScalarWhereWithAggregatesInput | Prisma.ExamPapersScalarWhereWithAggregatesInput[];
    id?: Prisma.UuidWithAggregatesFilter<"ExamPapers"> | string;
    campaign_subject_id?: Prisma.UuidWithAggregatesFilter<"ExamPapers"> | string;
    title?: Prisma.StringWithAggregatesFilter<"ExamPapers"> | string;
    create_mode?: Prisma.EnumPaperCreateModeWithAggregatesFilter<"ExamPapers"> | $Enums.PaperCreateMode;
    rule_id?: Prisma.UuidNullableWithAggregatesFilter<"ExamPapers"> | string | null;
    shuffle_questions?: Prisma.BoolWithAggregatesFilter<"ExamPapers"> | boolean;
    shuffle_options?: Prisma.BoolWithAggregatesFilter<"ExamPapers"> | boolean;
    total_score?: Prisma.DecimalWithAggregatesFilter<"ExamPapers"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    status?: Prisma.EnumPaperStatusWithAggregatesFilter<"ExamPapers"> | $Enums.PaperStatus;
    created_by?: Prisma.UuidWithAggregatesFilter<"ExamPapers"> | string;
    locked_by?: Prisma.UuidNullableWithAggregatesFilter<"ExamPapers"> | string | null;
    locked_at?: Prisma.DateTimeNullableWithAggregatesFilter<"ExamPapers"> | Date | string | null;
};
export type ExamPapersCreateInput = {
    id?: string;
    title: string;
    create_mode: $Enums.PaperCreateMode;
    shuffle_questions?: boolean;
    shuffle_options?: boolean;
    total_score: runtime.Decimal | runtime.DecimalJsLike | number | string;
    status: $Enums.PaperStatus;
    locked_at?: Date | string | null;
    campaign_subject_id_relation: Prisma.CampaignSubjectsCreateNestedOneWithoutExam_papers_campaign_subject_id_relInput;
    rule_id_relation?: Prisma.SelectionRulesCreateNestedOneWithoutExam_papers_rule_id_relInput;
    created_by_relation: Prisma.UsersCreateNestedOneWithoutExam_papers_created_by_relInput;
    locked_by_relation?: Prisma.UsersCreateNestedOneWithoutExam_papers_locked_by_relInput;
    paper_questions_paper_id_rel?: Prisma.PaperQuestionsCreateNestedManyWithoutPaper_id_relationInput;
    exam_attempts_paper_id_rel?: Prisma.ExamAttemptsCreateNestedManyWithoutPaper_id_relationInput;
};
export type ExamPapersUncheckedCreateInput = {
    id?: string;
    campaign_subject_id: string;
    title: string;
    create_mode: $Enums.PaperCreateMode;
    rule_id?: string | null;
    shuffle_questions?: boolean;
    shuffle_options?: boolean;
    total_score: runtime.Decimal | runtime.DecimalJsLike | number | string;
    status: $Enums.PaperStatus;
    created_by: string;
    locked_by?: string | null;
    locked_at?: Date | string | null;
    paper_questions_paper_id_rel?: Prisma.PaperQuestionsUncheckedCreateNestedManyWithoutPaper_id_relationInput;
    exam_attempts_paper_id_rel?: Prisma.ExamAttemptsUncheckedCreateNestedManyWithoutPaper_id_relationInput;
};
export type ExamPapersUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    create_mode?: Prisma.EnumPaperCreateModeFieldUpdateOperationsInput | $Enums.PaperCreateMode;
    shuffle_questions?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    shuffle_options?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    total_score?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    status?: Prisma.EnumPaperStatusFieldUpdateOperationsInput | $Enums.PaperStatus;
    locked_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    campaign_subject_id_relation?: Prisma.CampaignSubjectsUpdateOneRequiredWithoutExam_papers_campaign_subject_id_relNestedInput;
    rule_id_relation?: Prisma.SelectionRulesUpdateOneWithoutExam_papers_rule_id_relNestedInput;
    created_by_relation?: Prisma.UsersUpdateOneRequiredWithoutExam_papers_created_by_relNestedInput;
    locked_by_relation?: Prisma.UsersUpdateOneWithoutExam_papers_locked_by_relNestedInput;
    paper_questions_paper_id_rel?: Prisma.PaperQuestionsUpdateManyWithoutPaper_id_relationNestedInput;
    exam_attempts_paper_id_rel?: Prisma.ExamAttemptsUpdateManyWithoutPaper_id_relationNestedInput;
};
export type ExamPapersUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    campaign_subject_id?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    create_mode?: Prisma.EnumPaperCreateModeFieldUpdateOperationsInput | $Enums.PaperCreateMode;
    rule_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    shuffle_questions?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    shuffle_options?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    total_score?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    status?: Prisma.EnumPaperStatusFieldUpdateOperationsInput | $Enums.PaperStatus;
    created_by?: Prisma.StringFieldUpdateOperationsInput | string;
    locked_by?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    locked_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    paper_questions_paper_id_rel?: Prisma.PaperQuestionsUncheckedUpdateManyWithoutPaper_id_relationNestedInput;
    exam_attempts_paper_id_rel?: Prisma.ExamAttemptsUncheckedUpdateManyWithoutPaper_id_relationNestedInput;
};
export type ExamPapersCreateManyInput = {
    id?: string;
    campaign_subject_id: string;
    title: string;
    create_mode: $Enums.PaperCreateMode;
    rule_id?: string | null;
    shuffle_questions?: boolean;
    shuffle_options?: boolean;
    total_score: runtime.Decimal | runtime.DecimalJsLike | number | string;
    status: $Enums.PaperStatus;
    created_by: string;
    locked_by?: string | null;
    locked_at?: Date | string | null;
};
export type ExamPapersUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    create_mode?: Prisma.EnumPaperCreateModeFieldUpdateOperationsInput | $Enums.PaperCreateMode;
    shuffle_questions?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    shuffle_options?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    total_score?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    status?: Prisma.EnumPaperStatusFieldUpdateOperationsInput | $Enums.PaperStatus;
    locked_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type ExamPapersUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    campaign_subject_id?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    create_mode?: Prisma.EnumPaperCreateModeFieldUpdateOperationsInput | $Enums.PaperCreateMode;
    rule_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    shuffle_questions?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    shuffle_options?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    total_score?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    status?: Prisma.EnumPaperStatusFieldUpdateOperationsInput | $Enums.PaperStatus;
    created_by?: Prisma.StringFieldUpdateOperationsInput | string;
    locked_by?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    locked_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type ExamPapersListRelationFilter = {
    every?: Prisma.ExamPapersWhereInput;
    some?: Prisma.ExamPapersWhereInput;
    none?: Prisma.ExamPapersWhereInput;
};
export type ExamPapersOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type ExamPapersNullableScalarRelationFilter = {
    is?: Prisma.ExamPapersWhereInput | null;
    isNot?: Prisma.ExamPapersWhereInput | null;
};
export type ExamPapersCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    campaign_subject_id?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    create_mode?: Prisma.SortOrder;
    rule_id?: Prisma.SortOrder;
    shuffle_questions?: Prisma.SortOrder;
    shuffle_options?: Prisma.SortOrder;
    total_score?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    created_by?: Prisma.SortOrder;
    locked_by?: Prisma.SortOrder;
    locked_at?: Prisma.SortOrder;
};
export type ExamPapersAvgOrderByAggregateInput = {
    total_score?: Prisma.SortOrder;
};
export type ExamPapersMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    campaign_subject_id?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    create_mode?: Prisma.SortOrder;
    rule_id?: Prisma.SortOrder;
    shuffle_questions?: Prisma.SortOrder;
    shuffle_options?: Prisma.SortOrder;
    total_score?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    created_by?: Prisma.SortOrder;
    locked_by?: Prisma.SortOrder;
    locked_at?: Prisma.SortOrder;
};
export type ExamPapersMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    campaign_subject_id?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    create_mode?: Prisma.SortOrder;
    rule_id?: Prisma.SortOrder;
    shuffle_questions?: Prisma.SortOrder;
    shuffle_options?: Prisma.SortOrder;
    total_score?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    created_by?: Prisma.SortOrder;
    locked_by?: Prisma.SortOrder;
    locked_at?: Prisma.SortOrder;
};
export type ExamPapersSumOrderByAggregateInput = {
    total_score?: Prisma.SortOrder;
};
export type ExamPapersScalarRelationFilter = {
    is?: Prisma.ExamPapersWhereInput;
    isNot?: Prisma.ExamPapersWhereInput;
};
export type ExamPapersCreateNestedManyWithoutCreated_by_relationInput = {
    create?: Prisma.XOR<Prisma.ExamPapersCreateWithoutCreated_by_relationInput, Prisma.ExamPapersUncheckedCreateWithoutCreated_by_relationInput> | Prisma.ExamPapersCreateWithoutCreated_by_relationInput[] | Prisma.ExamPapersUncheckedCreateWithoutCreated_by_relationInput[];
    connectOrCreate?: Prisma.ExamPapersCreateOrConnectWithoutCreated_by_relationInput | Prisma.ExamPapersCreateOrConnectWithoutCreated_by_relationInput[];
    createMany?: Prisma.ExamPapersCreateManyCreated_by_relationInputEnvelope;
    connect?: Prisma.ExamPapersWhereUniqueInput | Prisma.ExamPapersWhereUniqueInput[];
};
export type ExamPapersCreateNestedManyWithoutLocked_by_relationInput = {
    create?: Prisma.XOR<Prisma.ExamPapersCreateWithoutLocked_by_relationInput, Prisma.ExamPapersUncheckedCreateWithoutLocked_by_relationInput> | Prisma.ExamPapersCreateWithoutLocked_by_relationInput[] | Prisma.ExamPapersUncheckedCreateWithoutLocked_by_relationInput[];
    connectOrCreate?: Prisma.ExamPapersCreateOrConnectWithoutLocked_by_relationInput | Prisma.ExamPapersCreateOrConnectWithoutLocked_by_relationInput[];
    createMany?: Prisma.ExamPapersCreateManyLocked_by_relationInputEnvelope;
    connect?: Prisma.ExamPapersWhereUniqueInput | Prisma.ExamPapersWhereUniqueInput[];
};
export type ExamPapersUncheckedCreateNestedManyWithoutCreated_by_relationInput = {
    create?: Prisma.XOR<Prisma.ExamPapersCreateWithoutCreated_by_relationInput, Prisma.ExamPapersUncheckedCreateWithoutCreated_by_relationInput> | Prisma.ExamPapersCreateWithoutCreated_by_relationInput[] | Prisma.ExamPapersUncheckedCreateWithoutCreated_by_relationInput[];
    connectOrCreate?: Prisma.ExamPapersCreateOrConnectWithoutCreated_by_relationInput | Prisma.ExamPapersCreateOrConnectWithoutCreated_by_relationInput[];
    createMany?: Prisma.ExamPapersCreateManyCreated_by_relationInputEnvelope;
    connect?: Prisma.ExamPapersWhereUniqueInput | Prisma.ExamPapersWhereUniqueInput[];
};
export type ExamPapersUncheckedCreateNestedManyWithoutLocked_by_relationInput = {
    create?: Prisma.XOR<Prisma.ExamPapersCreateWithoutLocked_by_relationInput, Prisma.ExamPapersUncheckedCreateWithoutLocked_by_relationInput> | Prisma.ExamPapersCreateWithoutLocked_by_relationInput[] | Prisma.ExamPapersUncheckedCreateWithoutLocked_by_relationInput[];
    connectOrCreate?: Prisma.ExamPapersCreateOrConnectWithoutLocked_by_relationInput | Prisma.ExamPapersCreateOrConnectWithoutLocked_by_relationInput[];
    createMany?: Prisma.ExamPapersCreateManyLocked_by_relationInputEnvelope;
    connect?: Prisma.ExamPapersWhereUniqueInput | Prisma.ExamPapersWhereUniqueInput[];
};
export type ExamPapersUpdateManyWithoutCreated_by_relationNestedInput = {
    create?: Prisma.XOR<Prisma.ExamPapersCreateWithoutCreated_by_relationInput, Prisma.ExamPapersUncheckedCreateWithoutCreated_by_relationInput> | Prisma.ExamPapersCreateWithoutCreated_by_relationInput[] | Prisma.ExamPapersUncheckedCreateWithoutCreated_by_relationInput[];
    connectOrCreate?: Prisma.ExamPapersCreateOrConnectWithoutCreated_by_relationInput | Prisma.ExamPapersCreateOrConnectWithoutCreated_by_relationInput[];
    upsert?: Prisma.ExamPapersUpsertWithWhereUniqueWithoutCreated_by_relationInput | Prisma.ExamPapersUpsertWithWhereUniqueWithoutCreated_by_relationInput[];
    createMany?: Prisma.ExamPapersCreateManyCreated_by_relationInputEnvelope;
    set?: Prisma.ExamPapersWhereUniqueInput | Prisma.ExamPapersWhereUniqueInput[];
    disconnect?: Prisma.ExamPapersWhereUniqueInput | Prisma.ExamPapersWhereUniqueInput[];
    delete?: Prisma.ExamPapersWhereUniqueInput | Prisma.ExamPapersWhereUniqueInput[];
    connect?: Prisma.ExamPapersWhereUniqueInput | Prisma.ExamPapersWhereUniqueInput[];
    update?: Prisma.ExamPapersUpdateWithWhereUniqueWithoutCreated_by_relationInput | Prisma.ExamPapersUpdateWithWhereUniqueWithoutCreated_by_relationInput[];
    updateMany?: Prisma.ExamPapersUpdateManyWithWhereWithoutCreated_by_relationInput | Prisma.ExamPapersUpdateManyWithWhereWithoutCreated_by_relationInput[];
    deleteMany?: Prisma.ExamPapersScalarWhereInput | Prisma.ExamPapersScalarWhereInput[];
};
export type ExamPapersUpdateManyWithoutLocked_by_relationNestedInput = {
    create?: Prisma.XOR<Prisma.ExamPapersCreateWithoutLocked_by_relationInput, Prisma.ExamPapersUncheckedCreateWithoutLocked_by_relationInput> | Prisma.ExamPapersCreateWithoutLocked_by_relationInput[] | Prisma.ExamPapersUncheckedCreateWithoutLocked_by_relationInput[];
    connectOrCreate?: Prisma.ExamPapersCreateOrConnectWithoutLocked_by_relationInput | Prisma.ExamPapersCreateOrConnectWithoutLocked_by_relationInput[];
    upsert?: Prisma.ExamPapersUpsertWithWhereUniqueWithoutLocked_by_relationInput | Prisma.ExamPapersUpsertWithWhereUniqueWithoutLocked_by_relationInput[];
    createMany?: Prisma.ExamPapersCreateManyLocked_by_relationInputEnvelope;
    set?: Prisma.ExamPapersWhereUniqueInput | Prisma.ExamPapersWhereUniqueInput[];
    disconnect?: Prisma.ExamPapersWhereUniqueInput | Prisma.ExamPapersWhereUniqueInput[];
    delete?: Prisma.ExamPapersWhereUniqueInput | Prisma.ExamPapersWhereUniqueInput[];
    connect?: Prisma.ExamPapersWhereUniqueInput | Prisma.ExamPapersWhereUniqueInput[];
    update?: Prisma.ExamPapersUpdateWithWhereUniqueWithoutLocked_by_relationInput | Prisma.ExamPapersUpdateWithWhereUniqueWithoutLocked_by_relationInput[];
    updateMany?: Prisma.ExamPapersUpdateManyWithWhereWithoutLocked_by_relationInput | Prisma.ExamPapersUpdateManyWithWhereWithoutLocked_by_relationInput[];
    deleteMany?: Prisma.ExamPapersScalarWhereInput | Prisma.ExamPapersScalarWhereInput[];
};
export type ExamPapersUncheckedUpdateManyWithoutCreated_by_relationNestedInput = {
    create?: Prisma.XOR<Prisma.ExamPapersCreateWithoutCreated_by_relationInput, Prisma.ExamPapersUncheckedCreateWithoutCreated_by_relationInput> | Prisma.ExamPapersCreateWithoutCreated_by_relationInput[] | Prisma.ExamPapersUncheckedCreateWithoutCreated_by_relationInput[];
    connectOrCreate?: Prisma.ExamPapersCreateOrConnectWithoutCreated_by_relationInput | Prisma.ExamPapersCreateOrConnectWithoutCreated_by_relationInput[];
    upsert?: Prisma.ExamPapersUpsertWithWhereUniqueWithoutCreated_by_relationInput | Prisma.ExamPapersUpsertWithWhereUniqueWithoutCreated_by_relationInput[];
    createMany?: Prisma.ExamPapersCreateManyCreated_by_relationInputEnvelope;
    set?: Prisma.ExamPapersWhereUniqueInput | Prisma.ExamPapersWhereUniqueInput[];
    disconnect?: Prisma.ExamPapersWhereUniqueInput | Prisma.ExamPapersWhereUniqueInput[];
    delete?: Prisma.ExamPapersWhereUniqueInput | Prisma.ExamPapersWhereUniqueInput[];
    connect?: Prisma.ExamPapersWhereUniqueInput | Prisma.ExamPapersWhereUniqueInput[];
    update?: Prisma.ExamPapersUpdateWithWhereUniqueWithoutCreated_by_relationInput | Prisma.ExamPapersUpdateWithWhereUniqueWithoutCreated_by_relationInput[];
    updateMany?: Prisma.ExamPapersUpdateManyWithWhereWithoutCreated_by_relationInput | Prisma.ExamPapersUpdateManyWithWhereWithoutCreated_by_relationInput[];
    deleteMany?: Prisma.ExamPapersScalarWhereInput | Prisma.ExamPapersScalarWhereInput[];
};
export type ExamPapersUncheckedUpdateManyWithoutLocked_by_relationNestedInput = {
    create?: Prisma.XOR<Prisma.ExamPapersCreateWithoutLocked_by_relationInput, Prisma.ExamPapersUncheckedCreateWithoutLocked_by_relationInput> | Prisma.ExamPapersCreateWithoutLocked_by_relationInput[] | Prisma.ExamPapersUncheckedCreateWithoutLocked_by_relationInput[];
    connectOrCreate?: Prisma.ExamPapersCreateOrConnectWithoutLocked_by_relationInput | Prisma.ExamPapersCreateOrConnectWithoutLocked_by_relationInput[];
    upsert?: Prisma.ExamPapersUpsertWithWhereUniqueWithoutLocked_by_relationInput | Prisma.ExamPapersUpsertWithWhereUniqueWithoutLocked_by_relationInput[];
    createMany?: Prisma.ExamPapersCreateManyLocked_by_relationInputEnvelope;
    set?: Prisma.ExamPapersWhereUniqueInput | Prisma.ExamPapersWhereUniqueInput[];
    disconnect?: Prisma.ExamPapersWhereUniqueInput | Prisma.ExamPapersWhereUniqueInput[];
    delete?: Prisma.ExamPapersWhereUniqueInput | Prisma.ExamPapersWhereUniqueInput[];
    connect?: Prisma.ExamPapersWhereUniqueInput | Prisma.ExamPapersWhereUniqueInput[];
    update?: Prisma.ExamPapersUpdateWithWhereUniqueWithoutLocked_by_relationInput | Prisma.ExamPapersUpdateWithWhereUniqueWithoutLocked_by_relationInput[];
    updateMany?: Prisma.ExamPapersUpdateManyWithWhereWithoutLocked_by_relationInput | Prisma.ExamPapersUpdateManyWithWhereWithoutLocked_by_relationInput[];
    deleteMany?: Prisma.ExamPapersScalarWhereInput | Prisma.ExamPapersScalarWhereInput[];
};
export type ExamPapersCreateNestedManyWithoutRule_id_relationInput = {
    create?: Prisma.XOR<Prisma.ExamPapersCreateWithoutRule_id_relationInput, Prisma.ExamPapersUncheckedCreateWithoutRule_id_relationInput> | Prisma.ExamPapersCreateWithoutRule_id_relationInput[] | Prisma.ExamPapersUncheckedCreateWithoutRule_id_relationInput[];
    connectOrCreate?: Prisma.ExamPapersCreateOrConnectWithoutRule_id_relationInput | Prisma.ExamPapersCreateOrConnectWithoutRule_id_relationInput[];
    createMany?: Prisma.ExamPapersCreateManyRule_id_relationInputEnvelope;
    connect?: Prisma.ExamPapersWhereUniqueInput | Prisma.ExamPapersWhereUniqueInput[];
};
export type ExamPapersUncheckedCreateNestedManyWithoutRule_id_relationInput = {
    create?: Prisma.XOR<Prisma.ExamPapersCreateWithoutRule_id_relationInput, Prisma.ExamPapersUncheckedCreateWithoutRule_id_relationInput> | Prisma.ExamPapersCreateWithoutRule_id_relationInput[] | Prisma.ExamPapersUncheckedCreateWithoutRule_id_relationInput[];
    connectOrCreate?: Prisma.ExamPapersCreateOrConnectWithoutRule_id_relationInput | Prisma.ExamPapersCreateOrConnectWithoutRule_id_relationInput[];
    createMany?: Prisma.ExamPapersCreateManyRule_id_relationInputEnvelope;
    connect?: Prisma.ExamPapersWhereUniqueInput | Prisma.ExamPapersWhereUniqueInput[];
};
export type ExamPapersUpdateManyWithoutRule_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.ExamPapersCreateWithoutRule_id_relationInput, Prisma.ExamPapersUncheckedCreateWithoutRule_id_relationInput> | Prisma.ExamPapersCreateWithoutRule_id_relationInput[] | Prisma.ExamPapersUncheckedCreateWithoutRule_id_relationInput[];
    connectOrCreate?: Prisma.ExamPapersCreateOrConnectWithoutRule_id_relationInput | Prisma.ExamPapersCreateOrConnectWithoutRule_id_relationInput[];
    upsert?: Prisma.ExamPapersUpsertWithWhereUniqueWithoutRule_id_relationInput | Prisma.ExamPapersUpsertWithWhereUniqueWithoutRule_id_relationInput[];
    createMany?: Prisma.ExamPapersCreateManyRule_id_relationInputEnvelope;
    set?: Prisma.ExamPapersWhereUniqueInput | Prisma.ExamPapersWhereUniqueInput[];
    disconnect?: Prisma.ExamPapersWhereUniqueInput | Prisma.ExamPapersWhereUniqueInput[];
    delete?: Prisma.ExamPapersWhereUniqueInput | Prisma.ExamPapersWhereUniqueInput[];
    connect?: Prisma.ExamPapersWhereUniqueInput | Prisma.ExamPapersWhereUniqueInput[];
    update?: Prisma.ExamPapersUpdateWithWhereUniqueWithoutRule_id_relationInput | Prisma.ExamPapersUpdateWithWhereUniqueWithoutRule_id_relationInput[];
    updateMany?: Prisma.ExamPapersUpdateManyWithWhereWithoutRule_id_relationInput | Prisma.ExamPapersUpdateManyWithWhereWithoutRule_id_relationInput[];
    deleteMany?: Prisma.ExamPapersScalarWhereInput | Prisma.ExamPapersScalarWhereInput[];
};
export type ExamPapersUncheckedUpdateManyWithoutRule_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.ExamPapersCreateWithoutRule_id_relationInput, Prisma.ExamPapersUncheckedCreateWithoutRule_id_relationInput> | Prisma.ExamPapersCreateWithoutRule_id_relationInput[] | Prisma.ExamPapersUncheckedCreateWithoutRule_id_relationInput[];
    connectOrCreate?: Prisma.ExamPapersCreateOrConnectWithoutRule_id_relationInput | Prisma.ExamPapersCreateOrConnectWithoutRule_id_relationInput[];
    upsert?: Prisma.ExamPapersUpsertWithWhereUniqueWithoutRule_id_relationInput | Prisma.ExamPapersUpsertWithWhereUniqueWithoutRule_id_relationInput[];
    createMany?: Prisma.ExamPapersCreateManyRule_id_relationInputEnvelope;
    set?: Prisma.ExamPapersWhereUniqueInput | Prisma.ExamPapersWhereUniqueInput[];
    disconnect?: Prisma.ExamPapersWhereUniqueInput | Prisma.ExamPapersWhereUniqueInput[];
    delete?: Prisma.ExamPapersWhereUniqueInput | Prisma.ExamPapersWhereUniqueInput[];
    connect?: Prisma.ExamPapersWhereUniqueInput | Prisma.ExamPapersWhereUniqueInput[];
    update?: Prisma.ExamPapersUpdateWithWhereUniqueWithoutRule_id_relationInput | Prisma.ExamPapersUpdateWithWhereUniqueWithoutRule_id_relationInput[];
    updateMany?: Prisma.ExamPapersUpdateManyWithWhereWithoutRule_id_relationInput | Prisma.ExamPapersUpdateManyWithWhereWithoutRule_id_relationInput[];
    deleteMany?: Prisma.ExamPapersScalarWhereInput | Prisma.ExamPapersScalarWhereInput[];
};
export type ExamPapersCreateNestedOneWithoutCampaign_subject_id_relationInput = {
    create?: Prisma.XOR<Prisma.ExamPapersCreateWithoutCampaign_subject_id_relationInput, Prisma.ExamPapersUncheckedCreateWithoutCampaign_subject_id_relationInput>;
    connectOrCreate?: Prisma.ExamPapersCreateOrConnectWithoutCampaign_subject_id_relationInput;
    connect?: Prisma.ExamPapersWhereUniqueInput;
};
export type ExamPapersUncheckedCreateNestedOneWithoutCampaign_subject_id_relationInput = {
    create?: Prisma.XOR<Prisma.ExamPapersCreateWithoutCampaign_subject_id_relationInput, Prisma.ExamPapersUncheckedCreateWithoutCampaign_subject_id_relationInput>;
    connectOrCreate?: Prisma.ExamPapersCreateOrConnectWithoutCampaign_subject_id_relationInput;
    connect?: Prisma.ExamPapersWhereUniqueInput;
};
export type ExamPapersUpdateOneWithoutCampaign_subject_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.ExamPapersCreateWithoutCampaign_subject_id_relationInput, Prisma.ExamPapersUncheckedCreateWithoutCampaign_subject_id_relationInput>;
    connectOrCreate?: Prisma.ExamPapersCreateOrConnectWithoutCampaign_subject_id_relationInput;
    upsert?: Prisma.ExamPapersUpsertWithoutCampaign_subject_id_relationInput;
    disconnect?: Prisma.ExamPapersWhereInput | boolean;
    delete?: Prisma.ExamPapersWhereInput | boolean;
    connect?: Prisma.ExamPapersWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.ExamPapersUpdateToOneWithWhereWithoutCampaign_subject_id_relationInput, Prisma.ExamPapersUpdateWithoutCampaign_subject_id_relationInput>, Prisma.ExamPapersUncheckedUpdateWithoutCampaign_subject_id_relationInput>;
};
export type ExamPapersUncheckedUpdateOneWithoutCampaign_subject_id_relationNestedInput = {
    create?: Prisma.XOR<Prisma.ExamPapersCreateWithoutCampaign_subject_id_relationInput, Prisma.ExamPapersUncheckedCreateWithoutCampaign_subject_id_relationInput>;
    connectOrCreate?: Prisma.ExamPapersCreateOrConnectWithoutCampaign_subject_id_relationInput;
    upsert?: Prisma.ExamPapersUpsertWithoutCampaign_subject_id_relationInput;
    disconnect?: Prisma.ExamPapersWhereInput | boolean;
    delete?: Prisma.ExamPapersWhereInput | boolean;
    connect?: Prisma.ExamPapersWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.ExamPapersUpdateToOneWithWhereWithoutCampaign_subject_id_relationInput, Prisma.ExamPapersUpdateWithoutCampaign_subject_id_relationInput>, Prisma.ExamPapersUncheckedUpdateWithoutCampaign_subject_id_relationInput>;
};
export type EnumPaperCreateModeFieldUpdateOperationsInput = {
    set?: $Enums.PaperCreateMode;
};
export type EnumPaperStatusFieldUpdateOperationsInput = {
    set?: $Enums.PaperStatus;
};
export type ExamPapersCreateNestedOneWithoutPaper_questions_paper_id_relInput = {
    create?: Prisma.XOR<Prisma.ExamPapersCreateWithoutPaper_questions_paper_id_relInput, Prisma.ExamPapersUncheckedCreateWithoutPaper_questions_paper_id_relInput>;
    connectOrCreate?: Prisma.ExamPapersCreateOrConnectWithoutPaper_questions_paper_id_relInput;
    connect?: Prisma.ExamPapersWhereUniqueInput;
};
export type ExamPapersUpdateOneRequiredWithoutPaper_questions_paper_id_relNestedInput = {
    create?: Prisma.XOR<Prisma.ExamPapersCreateWithoutPaper_questions_paper_id_relInput, Prisma.ExamPapersUncheckedCreateWithoutPaper_questions_paper_id_relInput>;
    connectOrCreate?: Prisma.ExamPapersCreateOrConnectWithoutPaper_questions_paper_id_relInput;
    upsert?: Prisma.ExamPapersUpsertWithoutPaper_questions_paper_id_relInput;
    connect?: Prisma.ExamPapersWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.ExamPapersUpdateToOneWithWhereWithoutPaper_questions_paper_id_relInput, Prisma.ExamPapersUpdateWithoutPaper_questions_paper_id_relInput>, Prisma.ExamPapersUncheckedUpdateWithoutPaper_questions_paper_id_relInput>;
};
export type ExamPapersCreateNestedOneWithoutExam_attempts_paper_id_relInput = {
    create?: Prisma.XOR<Prisma.ExamPapersCreateWithoutExam_attempts_paper_id_relInput, Prisma.ExamPapersUncheckedCreateWithoutExam_attempts_paper_id_relInput>;
    connectOrCreate?: Prisma.ExamPapersCreateOrConnectWithoutExam_attempts_paper_id_relInput;
    connect?: Prisma.ExamPapersWhereUniqueInput;
};
export type ExamPapersUpdateOneRequiredWithoutExam_attempts_paper_id_relNestedInput = {
    create?: Prisma.XOR<Prisma.ExamPapersCreateWithoutExam_attempts_paper_id_relInput, Prisma.ExamPapersUncheckedCreateWithoutExam_attempts_paper_id_relInput>;
    connectOrCreate?: Prisma.ExamPapersCreateOrConnectWithoutExam_attempts_paper_id_relInput;
    upsert?: Prisma.ExamPapersUpsertWithoutExam_attempts_paper_id_relInput;
    connect?: Prisma.ExamPapersWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.ExamPapersUpdateToOneWithWhereWithoutExam_attempts_paper_id_relInput, Prisma.ExamPapersUpdateWithoutExam_attempts_paper_id_relInput>, Prisma.ExamPapersUncheckedUpdateWithoutExam_attempts_paper_id_relInput>;
};
export type ExamPapersCreateWithoutCreated_by_relationInput = {
    id?: string;
    title: string;
    create_mode: $Enums.PaperCreateMode;
    shuffle_questions?: boolean;
    shuffle_options?: boolean;
    total_score: runtime.Decimal | runtime.DecimalJsLike | number | string;
    status: $Enums.PaperStatus;
    locked_at?: Date | string | null;
    campaign_subject_id_relation: Prisma.CampaignSubjectsCreateNestedOneWithoutExam_papers_campaign_subject_id_relInput;
    rule_id_relation?: Prisma.SelectionRulesCreateNestedOneWithoutExam_papers_rule_id_relInput;
    locked_by_relation?: Prisma.UsersCreateNestedOneWithoutExam_papers_locked_by_relInput;
    paper_questions_paper_id_rel?: Prisma.PaperQuestionsCreateNestedManyWithoutPaper_id_relationInput;
    exam_attempts_paper_id_rel?: Prisma.ExamAttemptsCreateNestedManyWithoutPaper_id_relationInput;
};
export type ExamPapersUncheckedCreateWithoutCreated_by_relationInput = {
    id?: string;
    campaign_subject_id: string;
    title: string;
    create_mode: $Enums.PaperCreateMode;
    rule_id?: string | null;
    shuffle_questions?: boolean;
    shuffle_options?: boolean;
    total_score: runtime.Decimal | runtime.DecimalJsLike | number | string;
    status: $Enums.PaperStatus;
    locked_by?: string | null;
    locked_at?: Date | string | null;
    paper_questions_paper_id_rel?: Prisma.PaperQuestionsUncheckedCreateNestedManyWithoutPaper_id_relationInput;
    exam_attempts_paper_id_rel?: Prisma.ExamAttemptsUncheckedCreateNestedManyWithoutPaper_id_relationInput;
};
export type ExamPapersCreateOrConnectWithoutCreated_by_relationInput = {
    where: Prisma.ExamPapersWhereUniqueInput;
    create: Prisma.XOR<Prisma.ExamPapersCreateWithoutCreated_by_relationInput, Prisma.ExamPapersUncheckedCreateWithoutCreated_by_relationInput>;
};
export type ExamPapersCreateManyCreated_by_relationInputEnvelope = {
    data: Prisma.ExamPapersCreateManyCreated_by_relationInput | Prisma.ExamPapersCreateManyCreated_by_relationInput[];
    skipDuplicates?: boolean;
};
export type ExamPapersCreateWithoutLocked_by_relationInput = {
    id?: string;
    title: string;
    create_mode: $Enums.PaperCreateMode;
    shuffle_questions?: boolean;
    shuffle_options?: boolean;
    total_score: runtime.Decimal | runtime.DecimalJsLike | number | string;
    status: $Enums.PaperStatus;
    locked_at?: Date | string | null;
    campaign_subject_id_relation: Prisma.CampaignSubjectsCreateNestedOneWithoutExam_papers_campaign_subject_id_relInput;
    rule_id_relation?: Prisma.SelectionRulesCreateNestedOneWithoutExam_papers_rule_id_relInput;
    created_by_relation: Prisma.UsersCreateNestedOneWithoutExam_papers_created_by_relInput;
    paper_questions_paper_id_rel?: Prisma.PaperQuestionsCreateNestedManyWithoutPaper_id_relationInput;
    exam_attempts_paper_id_rel?: Prisma.ExamAttemptsCreateNestedManyWithoutPaper_id_relationInput;
};
export type ExamPapersUncheckedCreateWithoutLocked_by_relationInput = {
    id?: string;
    campaign_subject_id: string;
    title: string;
    create_mode: $Enums.PaperCreateMode;
    rule_id?: string | null;
    shuffle_questions?: boolean;
    shuffle_options?: boolean;
    total_score: runtime.Decimal | runtime.DecimalJsLike | number | string;
    status: $Enums.PaperStatus;
    created_by: string;
    locked_at?: Date | string | null;
    paper_questions_paper_id_rel?: Prisma.PaperQuestionsUncheckedCreateNestedManyWithoutPaper_id_relationInput;
    exam_attempts_paper_id_rel?: Prisma.ExamAttemptsUncheckedCreateNestedManyWithoutPaper_id_relationInput;
};
export type ExamPapersCreateOrConnectWithoutLocked_by_relationInput = {
    where: Prisma.ExamPapersWhereUniqueInput;
    create: Prisma.XOR<Prisma.ExamPapersCreateWithoutLocked_by_relationInput, Prisma.ExamPapersUncheckedCreateWithoutLocked_by_relationInput>;
};
export type ExamPapersCreateManyLocked_by_relationInputEnvelope = {
    data: Prisma.ExamPapersCreateManyLocked_by_relationInput | Prisma.ExamPapersCreateManyLocked_by_relationInput[];
    skipDuplicates?: boolean;
};
export type ExamPapersUpsertWithWhereUniqueWithoutCreated_by_relationInput = {
    where: Prisma.ExamPapersWhereUniqueInput;
    update: Prisma.XOR<Prisma.ExamPapersUpdateWithoutCreated_by_relationInput, Prisma.ExamPapersUncheckedUpdateWithoutCreated_by_relationInput>;
    create: Prisma.XOR<Prisma.ExamPapersCreateWithoutCreated_by_relationInput, Prisma.ExamPapersUncheckedCreateWithoutCreated_by_relationInput>;
};
export type ExamPapersUpdateWithWhereUniqueWithoutCreated_by_relationInput = {
    where: Prisma.ExamPapersWhereUniqueInput;
    data: Prisma.XOR<Prisma.ExamPapersUpdateWithoutCreated_by_relationInput, Prisma.ExamPapersUncheckedUpdateWithoutCreated_by_relationInput>;
};
export type ExamPapersUpdateManyWithWhereWithoutCreated_by_relationInput = {
    where: Prisma.ExamPapersScalarWhereInput;
    data: Prisma.XOR<Prisma.ExamPapersUpdateManyMutationInput, Prisma.ExamPapersUncheckedUpdateManyWithoutCreated_by_relationInput>;
};
export type ExamPapersScalarWhereInput = {
    AND?: Prisma.ExamPapersScalarWhereInput | Prisma.ExamPapersScalarWhereInput[];
    OR?: Prisma.ExamPapersScalarWhereInput[];
    NOT?: Prisma.ExamPapersScalarWhereInput | Prisma.ExamPapersScalarWhereInput[];
    id?: Prisma.UuidFilter<"ExamPapers"> | string;
    campaign_subject_id?: Prisma.UuidFilter<"ExamPapers"> | string;
    title?: Prisma.StringFilter<"ExamPapers"> | string;
    create_mode?: Prisma.EnumPaperCreateModeFilter<"ExamPapers"> | $Enums.PaperCreateMode;
    rule_id?: Prisma.UuidNullableFilter<"ExamPapers"> | string | null;
    shuffle_questions?: Prisma.BoolFilter<"ExamPapers"> | boolean;
    shuffle_options?: Prisma.BoolFilter<"ExamPapers"> | boolean;
    total_score?: Prisma.DecimalFilter<"ExamPapers"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    status?: Prisma.EnumPaperStatusFilter<"ExamPapers"> | $Enums.PaperStatus;
    created_by?: Prisma.UuidFilter<"ExamPapers"> | string;
    locked_by?: Prisma.UuidNullableFilter<"ExamPapers"> | string | null;
    locked_at?: Prisma.DateTimeNullableFilter<"ExamPapers"> | Date | string | null;
};
export type ExamPapersUpsertWithWhereUniqueWithoutLocked_by_relationInput = {
    where: Prisma.ExamPapersWhereUniqueInput;
    update: Prisma.XOR<Prisma.ExamPapersUpdateWithoutLocked_by_relationInput, Prisma.ExamPapersUncheckedUpdateWithoutLocked_by_relationInput>;
    create: Prisma.XOR<Prisma.ExamPapersCreateWithoutLocked_by_relationInput, Prisma.ExamPapersUncheckedCreateWithoutLocked_by_relationInput>;
};
export type ExamPapersUpdateWithWhereUniqueWithoutLocked_by_relationInput = {
    where: Prisma.ExamPapersWhereUniqueInput;
    data: Prisma.XOR<Prisma.ExamPapersUpdateWithoutLocked_by_relationInput, Prisma.ExamPapersUncheckedUpdateWithoutLocked_by_relationInput>;
};
export type ExamPapersUpdateManyWithWhereWithoutLocked_by_relationInput = {
    where: Prisma.ExamPapersScalarWhereInput;
    data: Prisma.XOR<Prisma.ExamPapersUpdateManyMutationInput, Prisma.ExamPapersUncheckedUpdateManyWithoutLocked_by_relationInput>;
};
export type ExamPapersCreateWithoutRule_id_relationInput = {
    id?: string;
    title: string;
    create_mode: $Enums.PaperCreateMode;
    shuffle_questions?: boolean;
    shuffle_options?: boolean;
    total_score: runtime.Decimal | runtime.DecimalJsLike | number | string;
    status: $Enums.PaperStatus;
    locked_at?: Date | string | null;
    campaign_subject_id_relation: Prisma.CampaignSubjectsCreateNestedOneWithoutExam_papers_campaign_subject_id_relInput;
    created_by_relation: Prisma.UsersCreateNestedOneWithoutExam_papers_created_by_relInput;
    locked_by_relation?: Prisma.UsersCreateNestedOneWithoutExam_papers_locked_by_relInput;
    paper_questions_paper_id_rel?: Prisma.PaperQuestionsCreateNestedManyWithoutPaper_id_relationInput;
    exam_attempts_paper_id_rel?: Prisma.ExamAttemptsCreateNestedManyWithoutPaper_id_relationInput;
};
export type ExamPapersUncheckedCreateWithoutRule_id_relationInput = {
    id?: string;
    campaign_subject_id: string;
    title: string;
    create_mode: $Enums.PaperCreateMode;
    shuffle_questions?: boolean;
    shuffle_options?: boolean;
    total_score: runtime.Decimal | runtime.DecimalJsLike | number | string;
    status: $Enums.PaperStatus;
    created_by: string;
    locked_by?: string | null;
    locked_at?: Date | string | null;
    paper_questions_paper_id_rel?: Prisma.PaperQuestionsUncheckedCreateNestedManyWithoutPaper_id_relationInput;
    exam_attempts_paper_id_rel?: Prisma.ExamAttemptsUncheckedCreateNestedManyWithoutPaper_id_relationInput;
};
export type ExamPapersCreateOrConnectWithoutRule_id_relationInput = {
    where: Prisma.ExamPapersWhereUniqueInput;
    create: Prisma.XOR<Prisma.ExamPapersCreateWithoutRule_id_relationInput, Prisma.ExamPapersUncheckedCreateWithoutRule_id_relationInput>;
};
export type ExamPapersCreateManyRule_id_relationInputEnvelope = {
    data: Prisma.ExamPapersCreateManyRule_id_relationInput | Prisma.ExamPapersCreateManyRule_id_relationInput[];
    skipDuplicates?: boolean;
};
export type ExamPapersUpsertWithWhereUniqueWithoutRule_id_relationInput = {
    where: Prisma.ExamPapersWhereUniqueInput;
    update: Prisma.XOR<Prisma.ExamPapersUpdateWithoutRule_id_relationInput, Prisma.ExamPapersUncheckedUpdateWithoutRule_id_relationInput>;
    create: Prisma.XOR<Prisma.ExamPapersCreateWithoutRule_id_relationInput, Prisma.ExamPapersUncheckedCreateWithoutRule_id_relationInput>;
};
export type ExamPapersUpdateWithWhereUniqueWithoutRule_id_relationInput = {
    where: Prisma.ExamPapersWhereUniqueInput;
    data: Prisma.XOR<Prisma.ExamPapersUpdateWithoutRule_id_relationInput, Prisma.ExamPapersUncheckedUpdateWithoutRule_id_relationInput>;
};
export type ExamPapersUpdateManyWithWhereWithoutRule_id_relationInput = {
    where: Prisma.ExamPapersScalarWhereInput;
    data: Prisma.XOR<Prisma.ExamPapersUpdateManyMutationInput, Prisma.ExamPapersUncheckedUpdateManyWithoutRule_id_relationInput>;
};
export type ExamPapersCreateWithoutCampaign_subject_id_relationInput = {
    id?: string;
    title: string;
    create_mode: $Enums.PaperCreateMode;
    shuffle_questions?: boolean;
    shuffle_options?: boolean;
    total_score: runtime.Decimal | runtime.DecimalJsLike | number | string;
    status: $Enums.PaperStatus;
    locked_at?: Date | string | null;
    rule_id_relation?: Prisma.SelectionRulesCreateNestedOneWithoutExam_papers_rule_id_relInput;
    created_by_relation: Prisma.UsersCreateNestedOneWithoutExam_papers_created_by_relInput;
    locked_by_relation?: Prisma.UsersCreateNestedOneWithoutExam_papers_locked_by_relInput;
    paper_questions_paper_id_rel?: Prisma.PaperQuestionsCreateNestedManyWithoutPaper_id_relationInput;
    exam_attempts_paper_id_rel?: Prisma.ExamAttemptsCreateNestedManyWithoutPaper_id_relationInput;
};
export type ExamPapersUncheckedCreateWithoutCampaign_subject_id_relationInput = {
    id?: string;
    title: string;
    create_mode: $Enums.PaperCreateMode;
    rule_id?: string | null;
    shuffle_questions?: boolean;
    shuffle_options?: boolean;
    total_score: runtime.Decimal | runtime.DecimalJsLike | number | string;
    status: $Enums.PaperStatus;
    created_by: string;
    locked_by?: string | null;
    locked_at?: Date | string | null;
    paper_questions_paper_id_rel?: Prisma.PaperQuestionsUncheckedCreateNestedManyWithoutPaper_id_relationInput;
    exam_attempts_paper_id_rel?: Prisma.ExamAttemptsUncheckedCreateNestedManyWithoutPaper_id_relationInput;
};
export type ExamPapersCreateOrConnectWithoutCampaign_subject_id_relationInput = {
    where: Prisma.ExamPapersWhereUniqueInput;
    create: Prisma.XOR<Prisma.ExamPapersCreateWithoutCampaign_subject_id_relationInput, Prisma.ExamPapersUncheckedCreateWithoutCampaign_subject_id_relationInput>;
};
export type ExamPapersUpsertWithoutCampaign_subject_id_relationInput = {
    update: Prisma.XOR<Prisma.ExamPapersUpdateWithoutCampaign_subject_id_relationInput, Prisma.ExamPapersUncheckedUpdateWithoutCampaign_subject_id_relationInput>;
    create: Prisma.XOR<Prisma.ExamPapersCreateWithoutCampaign_subject_id_relationInput, Prisma.ExamPapersUncheckedCreateWithoutCampaign_subject_id_relationInput>;
    where?: Prisma.ExamPapersWhereInput;
};
export type ExamPapersUpdateToOneWithWhereWithoutCampaign_subject_id_relationInput = {
    where?: Prisma.ExamPapersWhereInput;
    data: Prisma.XOR<Prisma.ExamPapersUpdateWithoutCampaign_subject_id_relationInput, Prisma.ExamPapersUncheckedUpdateWithoutCampaign_subject_id_relationInput>;
};
export type ExamPapersUpdateWithoutCampaign_subject_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    create_mode?: Prisma.EnumPaperCreateModeFieldUpdateOperationsInput | $Enums.PaperCreateMode;
    shuffle_questions?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    shuffle_options?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    total_score?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    status?: Prisma.EnumPaperStatusFieldUpdateOperationsInput | $Enums.PaperStatus;
    locked_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    rule_id_relation?: Prisma.SelectionRulesUpdateOneWithoutExam_papers_rule_id_relNestedInput;
    created_by_relation?: Prisma.UsersUpdateOneRequiredWithoutExam_papers_created_by_relNestedInput;
    locked_by_relation?: Prisma.UsersUpdateOneWithoutExam_papers_locked_by_relNestedInput;
    paper_questions_paper_id_rel?: Prisma.PaperQuestionsUpdateManyWithoutPaper_id_relationNestedInput;
    exam_attempts_paper_id_rel?: Prisma.ExamAttemptsUpdateManyWithoutPaper_id_relationNestedInput;
};
export type ExamPapersUncheckedUpdateWithoutCampaign_subject_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    create_mode?: Prisma.EnumPaperCreateModeFieldUpdateOperationsInput | $Enums.PaperCreateMode;
    rule_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    shuffle_questions?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    shuffle_options?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    total_score?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    status?: Prisma.EnumPaperStatusFieldUpdateOperationsInput | $Enums.PaperStatus;
    created_by?: Prisma.StringFieldUpdateOperationsInput | string;
    locked_by?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    locked_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    paper_questions_paper_id_rel?: Prisma.PaperQuestionsUncheckedUpdateManyWithoutPaper_id_relationNestedInput;
    exam_attempts_paper_id_rel?: Prisma.ExamAttemptsUncheckedUpdateManyWithoutPaper_id_relationNestedInput;
};
export type ExamPapersCreateWithoutPaper_questions_paper_id_relInput = {
    id?: string;
    title: string;
    create_mode: $Enums.PaperCreateMode;
    shuffle_questions?: boolean;
    shuffle_options?: boolean;
    total_score: runtime.Decimal | runtime.DecimalJsLike | number | string;
    status: $Enums.PaperStatus;
    locked_at?: Date | string | null;
    campaign_subject_id_relation: Prisma.CampaignSubjectsCreateNestedOneWithoutExam_papers_campaign_subject_id_relInput;
    rule_id_relation?: Prisma.SelectionRulesCreateNestedOneWithoutExam_papers_rule_id_relInput;
    created_by_relation: Prisma.UsersCreateNestedOneWithoutExam_papers_created_by_relInput;
    locked_by_relation?: Prisma.UsersCreateNestedOneWithoutExam_papers_locked_by_relInput;
    exam_attempts_paper_id_rel?: Prisma.ExamAttemptsCreateNestedManyWithoutPaper_id_relationInput;
};
export type ExamPapersUncheckedCreateWithoutPaper_questions_paper_id_relInput = {
    id?: string;
    campaign_subject_id: string;
    title: string;
    create_mode: $Enums.PaperCreateMode;
    rule_id?: string | null;
    shuffle_questions?: boolean;
    shuffle_options?: boolean;
    total_score: runtime.Decimal | runtime.DecimalJsLike | number | string;
    status: $Enums.PaperStatus;
    created_by: string;
    locked_by?: string | null;
    locked_at?: Date | string | null;
    exam_attempts_paper_id_rel?: Prisma.ExamAttemptsUncheckedCreateNestedManyWithoutPaper_id_relationInput;
};
export type ExamPapersCreateOrConnectWithoutPaper_questions_paper_id_relInput = {
    where: Prisma.ExamPapersWhereUniqueInput;
    create: Prisma.XOR<Prisma.ExamPapersCreateWithoutPaper_questions_paper_id_relInput, Prisma.ExamPapersUncheckedCreateWithoutPaper_questions_paper_id_relInput>;
};
export type ExamPapersUpsertWithoutPaper_questions_paper_id_relInput = {
    update: Prisma.XOR<Prisma.ExamPapersUpdateWithoutPaper_questions_paper_id_relInput, Prisma.ExamPapersUncheckedUpdateWithoutPaper_questions_paper_id_relInput>;
    create: Prisma.XOR<Prisma.ExamPapersCreateWithoutPaper_questions_paper_id_relInput, Prisma.ExamPapersUncheckedCreateWithoutPaper_questions_paper_id_relInput>;
    where?: Prisma.ExamPapersWhereInput;
};
export type ExamPapersUpdateToOneWithWhereWithoutPaper_questions_paper_id_relInput = {
    where?: Prisma.ExamPapersWhereInput;
    data: Prisma.XOR<Prisma.ExamPapersUpdateWithoutPaper_questions_paper_id_relInput, Prisma.ExamPapersUncheckedUpdateWithoutPaper_questions_paper_id_relInput>;
};
export type ExamPapersUpdateWithoutPaper_questions_paper_id_relInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    create_mode?: Prisma.EnumPaperCreateModeFieldUpdateOperationsInput | $Enums.PaperCreateMode;
    shuffle_questions?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    shuffle_options?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    total_score?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    status?: Prisma.EnumPaperStatusFieldUpdateOperationsInput | $Enums.PaperStatus;
    locked_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    campaign_subject_id_relation?: Prisma.CampaignSubjectsUpdateOneRequiredWithoutExam_papers_campaign_subject_id_relNestedInput;
    rule_id_relation?: Prisma.SelectionRulesUpdateOneWithoutExam_papers_rule_id_relNestedInput;
    created_by_relation?: Prisma.UsersUpdateOneRequiredWithoutExam_papers_created_by_relNestedInput;
    locked_by_relation?: Prisma.UsersUpdateOneWithoutExam_papers_locked_by_relNestedInput;
    exam_attempts_paper_id_rel?: Prisma.ExamAttemptsUpdateManyWithoutPaper_id_relationNestedInput;
};
export type ExamPapersUncheckedUpdateWithoutPaper_questions_paper_id_relInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    campaign_subject_id?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    create_mode?: Prisma.EnumPaperCreateModeFieldUpdateOperationsInput | $Enums.PaperCreateMode;
    rule_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    shuffle_questions?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    shuffle_options?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    total_score?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    status?: Prisma.EnumPaperStatusFieldUpdateOperationsInput | $Enums.PaperStatus;
    created_by?: Prisma.StringFieldUpdateOperationsInput | string;
    locked_by?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    locked_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    exam_attempts_paper_id_rel?: Prisma.ExamAttemptsUncheckedUpdateManyWithoutPaper_id_relationNestedInput;
};
export type ExamPapersCreateWithoutExam_attempts_paper_id_relInput = {
    id?: string;
    title: string;
    create_mode: $Enums.PaperCreateMode;
    shuffle_questions?: boolean;
    shuffle_options?: boolean;
    total_score: runtime.Decimal | runtime.DecimalJsLike | number | string;
    status: $Enums.PaperStatus;
    locked_at?: Date | string | null;
    campaign_subject_id_relation: Prisma.CampaignSubjectsCreateNestedOneWithoutExam_papers_campaign_subject_id_relInput;
    rule_id_relation?: Prisma.SelectionRulesCreateNestedOneWithoutExam_papers_rule_id_relInput;
    created_by_relation: Prisma.UsersCreateNestedOneWithoutExam_papers_created_by_relInput;
    locked_by_relation?: Prisma.UsersCreateNestedOneWithoutExam_papers_locked_by_relInput;
    paper_questions_paper_id_rel?: Prisma.PaperQuestionsCreateNestedManyWithoutPaper_id_relationInput;
};
export type ExamPapersUncheckedCreateWithoutExam_attempts_paper_id_relInput = {
    id?: string;
    campaign_subject_id: string;
    title: string;
    create_mode: $Enums.PaperCreateMode;
    rule_id?: string | null;
    shuffle_questions?: boolean;
    shuffle_options?: boolean;
    total_score: runtime.Decimal | runtime.DecimalJsLike | number | string;
    status: $Enums.PaperStatus;
    created_by: string;
    locked_by?: string | null;
    locked_at?: Date | string | null;
    paper_questions_paper_id_rel?: Prisma.PaperQuestionsUncheckedCreateNestedManyWithoutPaper_id_relationInput;
};
export type ExamPapersCreateOrConnectWithoutExam_attempts_paper_id_relInput = {
    where: Prisma.ExamPapersWhereUniqueInput;
    create: Prisma.XOR<Prisma.ExamPapersCreateWithoutExam_attempts_paper_id_relInput, Prisma.ExamPapersUncheckedCreateWithoutExam_attempts_paper_id_relInput>;
};
export type ExamPapersUpsertWithoutExam_attempts_paper_id_relInput = {
    update: Prisma.XOR<Prisma.ExamPapersUpdateWithoutExam_attempts_paper_id_relInput, Prisma.ExamPapersUncheckedUpdateWithoutExam_attempts_paper_id_relInput>;
    create: Prisma.XOR<Prisma.ExamPapersCreateWithoutExam_attempts_paper_id_relInput, Prisma.ExamPapersUncheckedCreateWithoutExam_attempts_paper_id_relInput>;
    where?: Prisma.ExamPapersWhereInput;
};
export type ExamPapersUpdateToOneWithWhereWithoutExam_attempts_paper_id_relInput = {
    where?: Prisma.ExamPapersWhereInput;
    data: Prisma.XOR<Prisma.ExamPapersUpdateWithoutExam_attempts_paper_id_relInput, Prisma.ExamPapersUncheckedUpdateWithoutExam_attempts_paper_id_relInput>;
};
export type ExamPapersUpdateWithoutExam_attempts_paper_id_relInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    create_mode?: Prisma.EnumPaperCreateModeFieldUpdateOperationsInput | $Enums.PaperCreateMode;
    shuffle_questions?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    shuffle_options?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    total_score?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    status?: Prisma.EnumPaperStatusFieldUpdateOperationsInput | $Enums.PaperStatus;
    locked_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    campaign_subject_id_relation?: Prisma.CampaignSubjectsUpdateOneRequiredWithoutExam_papers_campaign_subject_id_relNestedInput;
    rule_id_relation?: Prisma.SelectionRulesUpdateOneWithoutExam_papers_rule_id_relNestedInput;
    created_by_relation?: Prisma.UsersUpdateOneRequiredWithoutExam_papers_created_by_relNestedInput;
    locked_by_relation?: Prisma.UsersUpdateOneWithoutExam_papers_locked_by_relNestedInput;
    paper_questions_paper_id_rel?: Prisma.PaperQuestionsUpdateManyWithoutPaper_id_relationNestedInput;
};
export type ExamPapersUncheckedUpdateWithoutExam_attempts_paper_id_relInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    campaign_subject_id?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    create_mode?: Prisma.EnumPaperCreateModeFieldUpdateOperationsInput | $Enums.PaperCreateMode;
    rule_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    shuffle_questions?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    shuffle_options?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    total_score?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    status?: Prisma.EnumPaperStatusFieldUpdateOperationsInput | $Enums.PaperStatus;
    created_by?: Prisma.StringFieldUpdateOperationsInput | string;
    locked_by?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    locked_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    paper_questions_paper_id_rel?: Prisma.PaperQuestionsUncheckedUpdateManyWithoutPaper_id_relationNestedInput;
};
export type ExamPapersCreateManyCreated_by_relationInput = {
    id?: string;
    campaign_subject_id: string;
    title: string;
    create_mode: $Enums.PaperCreateMode;
    rule_id?: string | null;
    shuffle_questions?: boolean;
    shuffle_options?: boolean;
    total_score: runtime.Decimal | runtime.DecimalJsLike | number | string;
    status: $Enums.PaperStatus;
    locked_by?: string | null;
    locked_at?: Date | string | null;
};
export type ExamPapersCreateManyLocked_by_relationInput = {
    id?: string;
    campaign_subject_id: string;
    title: string;
    create_mode: $Enums.PaperCreateMode;
    rule_id?: string | null;
    shuffle_questions?: boolean;
    shuffle_options?: boolean;
    total_score: runtime.Decimal | runtime.DecimalJsLike | number | string;
    status: $Enums.PaperStatus;
    created_by: string;
    locked_at?: Date | string | null;
};
export type ExamPapersUpdateWithoutCreated_by_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    create_mode?: Prisma.EnumPaperCreateModeFieldUpdateOperationsInput | $Enums.PaperCreateMode;
    shuffle_questions?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    shuffle_options?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    total_score?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    status?: Prisma.EnumPaperStatusFieldUpdateOperationsInput | $Enums.PaperStatus;
    locked_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    campaign_subject_id_relation?: Prisma.CampaignSubjectsUpdateOneRequiredWithoutExam_papers_campaign_subject_id_relNestedInput;
    rule_id_relation?: Prisma.SelectionRulesUpdateOneWithoutExam_papers_rule_id_relNestedInput;
    locked_by_relation?: Prisma.UsersUpdateOneWithoutExam_papers_locked_by_relNestedInput;
    paper_questions_paper_id_rel?: Prisma.PaperQuestionsUpdateManyWithoutPaper_id_relationNestedInput;
    exam_attempts_paper_id_rel?: Prisma.ExamAttemptsUpdateManyWithoutPaper_id_relationNestedInput;
};
export type ExamPapersUncheckedUpdateWithoutCreated_by_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    campaign_subject_id?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    create_mode?: Prisma.EnumPaperCreateModeFieldUpdateOperationsInput | $Enums.PaperCreateMode;
    rule_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    shuffle_questions?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    shuffle_options?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    total_score?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    status?: Prisma.EnumPaperStatusFieldUpdateOperationsInput | $Enums.PaperStatus;
    locked_by?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    locked_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    paper_questions_paper_id_rel?: Prisma.PaperQuestionsUncheckedUpdateManyWithoutPaper_id_relationNestedInput;
    exam_attempts_paper_id_rel?: Prisma.ExamAttemptsUncheckedUpdateManyWithoutPaper_id_relationNestedInput;
};
export type ExamPapersUncheckedUpdateManyWithoutCreated_by_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    campaign_subject_id?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    create_mode?: Prisma.EnumPaperCreateModeFieldUpdateOperationsInput | $Enums.PaperCreateMode;
    rule_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    shuffle_questions?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    shuffle_options?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    total_score?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    status?: Prisma.EnumPaperStatusFieldUpdateOperationsInput | $Enums.PaperStatus;
    locked_by?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    locked_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type ExamPapersUpdateWithoutLocked_by_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    create_mode?: Prisma.EnumPaperCreateModeFieldUpdateOperationsInput | $Enums.PaperCreateMode;
    shuffle_questions?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    shuffle_options?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    total_score?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    status?: Prisma.EnumPaperStatusFieldUpdateOperationsInput | $Enums.PaperStatus;
    locked_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    campaign_subject_id_relation?: Prisma.CampaignSubjectsUpdateOneRequiredWithoutExam_papers_campaign_subject_id_relNestedInput;
    rule_id_relation?: Prisma.SelectionRulesUpdateOneWithoutExam_papers_rule_id_relNestedInput;
    created_by_relation?: Prisma.UsersUpdateOneRequiredWithoutExam_papers_created_by_relNestedInput;
    paper_questions_paper_id_rel?: Prisma.PaperQuestionsUpdateManyWithoutPaper_id_relationNestedInput;
    exam_attempts_paper_id_rel?: Prisma.ExamAttemptsUpdateManyWithoutPaper_id_relationNestedInput;
};
export type ExamPapersUncheckedUpdateWithoutLocked_by_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    campaign_subject_id?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    create_mode?: Prisma.EnumPaperCreateModeFieldUpdateOperationsInput | $Enums.PaperCreateMode;
    rule_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    shuffle_questions?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    shuffle_options?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    total_score?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    status?: Prisma.EnumPaperStatusFieldUpdateOperationsInput | $Enums.PaperStatus;
    created_by?: Prisma.StringFieldUpdateOperationsInput | string;
    locked_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    paper_questions_paper_id_rel?: Prisma.PaperQuestionsUncheckedUpdateManyWithoutPaper_id_relationNestedInput;
    exam_attempts_paper_id_rel?: Prisma.ExamAttemptsUncheckedUpdateManyWithoutPaper_id_relationNestedInput;
};
export type ExamPapersUncheckedUpdateManyWithoutLocked_by_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    campaign_subject_id?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    create_mode?: Prisma.EnumPaperCreateModeFieldUpdateOperationsInput | $Enums.PaperCreateMode;
    rule_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    shuffle_questions?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    shuffle_options?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    total_score?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    status?: Prisma.EnumPaperStatusFieldUpdateOperationsInput | $Enums.PaperStatus;
    created_by?: Prisma.StringFieldUpdateOperationsInput | string;
    locked_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type ExamPapersCreateManyRule_id_relationInput = {
    id?: string;
    campaign_subject_id: string;
    title: string;
    create_mode: $Enums.PaperCreateMode;
    shuffle_questions?: boolean;
    shuffle_options?: boolean;
    total_score: runtime.Decimal | runtime.DecimalJsLike | number | string;
    status: $Enums.PaperStatus;
    created_by: string;
    locked_by?: string | null;
    locked_at?: Date | string | null;
};
export type ExamPapersUpdateWithoutRule_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    create_mode?: Prisma.EnumPaperCreateModeFieldUpdateOperationsInput | $Enums.PaperCreateMode;
    shuffle_questions?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    shuffle_options?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    total_score?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    status?: Prisma.EnumPaperStatusFieldUpdateOperationsInput | $Enums.PaperStatus;
    locked_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    campaign_subject_id_relation?: Prisma.CampaignSubjectsUpdateOneRequiredWithoutExam_papers_campaign_subject_id_relNestedInput;
    created_by_relation?: Prisma.UsersUpdateOneRequiredWithoutExam_papers_created_by_relNestedInput;
    locked_by_relation?: Prisma.UsersUpdateOneWithoutExam_papers_locked_by_relNestedInput;
    paper_questions_paper_id_rel?: Prisma.PaperQuestionsUpdateManyWithoutPaper_id_relationNestedInput;
    exam_attempts_paper_id_rel?: Prisma.ExamAttemptsUpdateManyWithoutPaper_id_relationNestedInput;
};
export type ExamPapersUncheckedUpdateWithoutRule_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    campaign_subject_id?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    create_mode?: Prisma.EnumPaperCreateModeFieldUpdateOperationsInput | $Enums.PaperCreateMode;
    shuffle_questions?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    shuffle_options?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    total_score?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    status?: Prisma.EnumPaperStatusFieldUpdateOperationsInput | $Enums.PaperStatus;
    created_by?: Prisma.StringFieldUpdateOperationsInput | string;
    locked_by?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    locked_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    paper_questions_paper_id_rel?: Prisma.PaperQuestionsUncheckedUpdateManyWithoutPaper_id_relationNestedInput;
    exam_attempts_paper_id_rel?: Prisma.ExamAttemptsUncheckedUpdateManyWithoutPaper_id_relationNestedInput;
};
export type ExamPapersUncheckedUpdateManyWithoutRule_id_relationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    campaign_subject_id?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    create_mode?: Prisma.EnumPaperCreateModeFieldUpdateOperationsInput | $Enums.PaperCreateMode;
    shuffle_questions?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    shuffle_options?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    total_score?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    status?: Prisma.EnumPaperStatusFieldUpdateOperationsInput | $Enums.PaperStatus;
    created_by?: Prisma.StringFieldUpdateOperationsInput | string;
    locked_by?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    locked_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type ExamPapersCountOutputType = {
    paper_questions_paper_id_rel: number;
    exam_attempts_paper_id_rel: number;
};
export type ExamPapersCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    paper_questions_paper_id_rel?: boolean | ExamPapersCountOutputTypeCountPaper_questions_paper_id_relArgs;
    exam_attempts_paper_id_rel?: boolean | ExamPapersCountOutputTypeCountExam_attempts_paper_id_relArgs;
};
export type ExamPapersCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ExamPapersCountOutputTypeSelect<ExtArgs> | null;
};
export type ExamPapersCountOutputTypeCountPaper_questions_paper_id_relArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PaperQuestionsWhereInput;
};
export type ExamPapersCountOutputTypeCountExam_attempts_paper_id_relArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ExamAttemptsWhereInput;
};
export type ExamPapersSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    campaign_subject_id?: boolean;
    title?: boolean;
    create_mode?: boolean;
    rule_id?: boolean;
    shuffle_questions?: boolean;
    shuffle_options?: boolean;
    total_score?: boolean;
    status?: boolean;
    created_by?: boolean;
    locked_by?: boolean;
    locked_at?: boolean;
    campaign_subject_id_relation?: boolean | Prisma.CampaignSubjectsDefaultArgs<ExtArgs>;
    rule_id_relation?: boolean | Prisma.ExamPapers$rule_id_relationArgs<ExtArgs>;
    created_by_relation?: boolean | Prisma.UsersDefaultArgs<ExtArgs>;
    locked_by_relation?: boolean | Prisma.ExamPapers$locked_by_relationArgs<ExtArgs>;
    paper_questions_paper_id_rel?: boolean | Prisma.ExamPapers$paper_questions_paper_id_relArgs<ExtArgs>;
    exam_attempts_paper_id_rel?: boolean | Prisma.ExamPapers$exam_attempts_paper_id_relArgs<ExtArgs>;
    _count?: boolean | Prisma.ExamPapersCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["examPapers"]>;
export type ExamPapersSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    campaign_subject_id?: boolean;
    title?: boolean;
    create_mode?: boolean;
    rule_id?: boolean;
    shuffle_questions?: boolean;
    shuffle_options?: boolean;
    total_score?: boolean;
    status?: boolean;
    created_by?: boolean;
    locked_by?: boolean;
    locked_at?: boolean;
    campaign_subject_id_relation?: boolean | Prisma.CampaignSubjectsDefaultArgs<ExtArgs>;
    rule_id_relation?: boolean | Prisma.ExamPapers$rule_id_relationArgs<ExtArgs>;
    created_by_relation?: boolean | Prisma.UsersDefaultArgs<ExtArgs>;
    locked_by_relation?: boolean | Prisma.ExamPapers$locked_by_relationArgs<ExtArgs>;
}, ExtArgs["result"]["examPapers"]>;
export type ExamPapersSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    campaign_subject_id?: boolean;
    title?: boolean;
    create_mode?: boolean;
    rule_id?: boolean;
    shuffle_questions?: boolean;
    shuffle_options?: boolean;
    total_score?: boolean;
    status?: boolean;
    created_by?: boolean;
    locked_by?: boolean;
    locked_at?: boolean;
    campaign_subject_id_relation?: boolean | Prisma.CampaignSubjectsDefaultArgs<ExtArgs>;
    rule_id_relation?: boolean | Prisma.ExamPapers$rule_id_relationArgs<ExtArgs>;
    created_by_relation?: boolean | Prisma.UsersDefaultArgs<ExtArgs>;
    locked_by_relation?: boolean | Prisma.ExamPapers$locked_by_relationArgs<ExtArgs>;
}, ExtArgs["result"]["examPapers"]>;
export type ExamPapersSelectScalar = {
    id?: boolean;
    campaign_subject_id?: boolean;
    title?: boolean;
    create_mode?: boolean;
    rule_id?: boolean;
    shuffle_questions?: boolean;
    shuffle_options?: boolean;
    total_score?: boolean;
    status?: boolean;
    created_by?: boolean;
    locked_by?: boolean;
    locked_at?: boolean;
};
export type ExamPapersOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "campaign_subject_id" | "title" | "create_mode" | "rule_id" | "shuffle_questions" | "shuffle_options" | "total_score" | "status" | "created_by" | "locked_by" | "locked_at", ExtArgs["result"]["examPapers"]>;
export type ExamPapersInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    campaign_subject_id_relation?: boolean | Prisma.CampaignSubjectsDefaultArgs<ExtArgs>;
    rule_id_relation?: boolean | Prisma.ExamPapers$rule_id_relationArgs<ExtArgs>;
    created_by_relation?: boolean | Prisma.UsersDefaultArgs<ExtArgs>;
    locked_by_relation?: boolean | Prisma.ExamPapers$locked_by_relationArgs<ExtArgs>;
    paper_questions_paper_id_rel?: boolean | Prisma.ExamPapers$paper_questions_paper_id_relArgs<ExtArgs>;
    exam_attempts_paper_id_rel?: boolean | Prisma.ExamPapers$exam_attempts_paper_id_relArgs<ExtArgs>;
    _count?: boolean | Prisma.ExamPapersCountOutputTypeDefaultArgs<ExtArgs>;
};
export type ExamPapersIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    campaign_subject_id_relation?: boolean | Prisma.CampaignSubjectsDefaultArgs<ExtArgs>;
    rule_id_relation?: boolean | Prisma.ExamPapers$rule_id_relationArgs<ExtArgs>;
    created_by_relation?: boolean | Prisma.UsersDefaultArgs<ExtArgs>;
    locked_by_relation?: boolean | Prisma.ExamPapers$locked_by_relationArgs<ExtArgs>;
};
export type ExamPapersIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    campaign_subject_id_relation?: boolean | Prisma.CampaignSubjectsDefaultArgs<ExtArgs>;
    rule_id_relation?: boolean | Prisma.ExamPapers$rule_id_relationArgs<ExtArgs>;
    created_by_relation?: boolean | Prisma.UsersDefaultArgs<ExtArgs>;
    locked_by_relation?: boolean | Prisma.ExamPapers$locked_by_relationArgs<ExtArgs>;
};
export type $ExamPapersPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "ExamPapers";
    objects: {
        campaign_subject_id_relation: Prisma.$CampaignSubjectsPayload<ExtArgs>;
        rule_id_relation: Prisma.$SelectionRulesPayload<ExtArgs> | null;
        created_by_relation: Prisma.$UsersPayload<ExtArgs>;
        locked_by_relation: Prisma.$UsersPayload<ExtArgs> | null;
        paper_questions_paper_id_rel: Prisma.$PaperQuestionsPayload<ExtArgs>[];
        exam_attempts_paper_id_rel: Prisma.$ExamAttemptsPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        campaign_subject_id: string;
        title: string;
        create_mode: $Enums.PaperCreateMode;
        rule_id: string | null;
        shuffle_questions: boolean;
        shuffle_options: boolean;
        total_score: runtime.Decimal;
        status: $Enums.PaperStatus;
        created_by: string;
        locked_by: string | null;
        locked_at: Date | null;
    }, ExtArgs["result"]["examPapers"]>;
    composites: {};
};
export type ExamPapersGetPayload<S extends boolean | null | undefined | ExamPapersDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$ExamPapersPayload, S>;
export type ExamPapersCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<ExamPapersFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: ExamPapersCountAggregateInputType | true;
};
export interface ExamPapersDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['ExamPapers'];
        meta: {
            name: 'ExamPapers';
        };
    };
    findUnique<T extends ExamPapersFindUniqueArgs>(args: Prisma.SelectSubset<T, ExamPapersFindUniqueArgs<ExtArgs>>): Prisma.Prisma__ExamPapersClient<runtime.Types.Result.GetResult<Prisma.$ExamPapersPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends ExamPapersFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, ExamPapersFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__ExamPapersClient<runtime.Types.Result.GetResult<Prisma.$ExamPapersPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends ExamPapersFindFirstArgs>(args?: Prisma.SelectSubset<T, ExamPapersFindFirstArgs<ExtArgs>>): Prisma.Prisma__ExamPapersClient<runtime.Types.Result.GetResult<Prisma.$ExamPapersPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends ExamPapersFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, ExamPapersFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__ExamPapersClient<runtime.Types.Result.GetResult<Prisma.$ExamPapersPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends ExamPapersFindManyArgs>(args?: Prisma.SelectSubset<T, ExamPapersFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ExamPapersPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends ExamPapersCreateArgs>(args: Prisma.SelectSubset<T, ExamPapersCreateArgs<ExtArgs>>): Prisma.Prisma__ExamPapersClient<runtime.Types.Result.GetResult<Prisma.$ExamPapersPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends ExamPapersCreateManyArgs>(args?: Prisma.SelectSubset<T, ExamPapersCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends ExamPapersCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, ExamPapersCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ExamPapersPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends ExamPapersDeleteArgs>(args: Prisma.SelectSubset<T, ExamPapersDeleteArgs<ExtArgs>>): Prisma.Prisma__ExamPapersClient<runtime.Types.Result.GetResult<Prisma.$ExamPapersPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends ExamPapersUpdateArgs>(args: Prisma.SelectSubset<T, ExamPapersUpdateArgs<ExtArgs>>): Prisma.Prisma__ExamPapersClient<runtime.Types.Result.GetResult<Prisma.$ExamPapersPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends ExamPapersDeleteManyArgs>(args?: Prisma.SelectSubset<T, ExamPapersDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends ExamPapersUpdateManyArgs>(args: Prisma.SelectSubset<T, ExamPapersUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends ExamPapersUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, ExamPapersUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ExamPapersPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends ExamPapersUpsertArgs>(args: Prisma.SelectSubset<T, ExamPapersUpsertArgs<ExtArgs>>): Prisma.Prisma__ExamPapersClient<runtime.Types.Result.GetResult<Prisma.$ExamPapersPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends ExamPapersCountArgs>(args?: Prisma.Subset<T, ExamPapersCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], ExamPapersCountAggregateOutputType> : number>;
    aggregate<T extends ExamPapersAggregateArgs>(args: Prisma.Subset<T, ExamPapersAggregateArgs>): Prisma.PrismaPromise<GetExamPapersAggregateType<T>>;
    groupBy<T extends ExamPapersGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: ExamPapersGroupByArgs['orderBy'];
    } : {
        orderBy?: ExamPapersGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, ExamPapersGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetExamPapersGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: ExamPapersFieldRefs;
}
export interface Prisma__ExamPapersClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    campaign_subject_id_relation<T extends Prisma.CampaignSubjectsDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.CampaignSubjectsDefaultArgs<ExtArgs>>): Prisma.Prisma__CampaignSubjectsClient<runtime.Types.Result.GetResult<Prisma.$CampaignSubjectsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    rule_id_relation<T extends Prisma.ExamPapers$rule_id_relationArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.ExamPapers$rule_id_relationArgs<ExtArgs>>): Prisma.Prisma__SelectionRulesClient<runtime.Types.Result.GetResult<Prisma.$SelectionRulesPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    created_by_relation<T extends Prisma.UsersDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.UsersDefaultArgs<ExtArgs>>): Prisma.Prisma__UsersClient<runtime.Types.Result.GetResult<Prisma.$UsersPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    locked_by_relation<T extends Prisma.ExamPapers$locked_by_relationArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.ExamPapers$locked_by_relationArgs<ExtArgs>>): Prisma.Prisma__UsersClient<runtime.Types.Result.GetResult<Prisma.$UsersPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    paper_questions_paper_id_rel<T extends Prisma.ExamPapers$paper_questions_paper_id_relArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.ExamPapers$paper_questions_paper_id_relArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PaperQuestionsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    exam_attempts_paper_id_rel<T extends Prisma.ExamPapers$exam_attempts_paper_id_relArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.ExamPapers$exam_attempts_paper_id_relArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ExamAttemptsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface ExamPapersFieldRefs {
    readonly id: Prisma.FieldRef<"ExamPapers", 'String'>;
    readonly campaign_subject_id: Prisma.FieldRef<"ExamPapers", 'String'>;
    readonly title: Prisma.FieldRef<"ExamPapers", 'String'>;
    readonly create_mode: Prisma.FieldRef<"ExamPapers", 'PaperCreateMode'>;
    readonly rule_id: Prisma.FieldRef<"ExamPapers", 'String'>;
    readonly shuffle_questions: Prisma.FieldRef<"ExamPapers", 'Boolean'>;
    readonly shuffle_options: Prisma.FieldRef<"ExamPapers", 'Boolean'>;
    readonly total_score: Prisma.FieldRef<"ExamPapers", 'Decimal'>;
    readonly status: Prisma.FieldRef<"ExamPapers", 'PaperStatus'>;
    readonly created_by: Prisma.FieldRef<"ExamPapers", 'String'>;
    readonly locked_by: Prisma.FieldRef<"ExamPapers", 'String'>;
    readonly locked_at: Prisma.FieldRef<"ExamPapers", 'DateTime'>;
}
export type ExamPapersFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ExamPapersSelect<ExtArgs> | null;
    omit?: Prisma.ExamPapersOmit<ExtArgs> | null;
    include?: Prisma.ExamPapersInclude<ExtArgs> | null;
    where: Prisma.ExamPapersWhereUniqueInput;
};
export type ExamPapersFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ExamPapersSelect<ExtArgs> | null;
    omit?: Prisma.ExamPapersOmit<ExtArgs> | null;
    include?: Prisma.ExamPapersInclude<ExtArgs> | null;
    where: Prisma.ExamPapersWhereUniqueInput;
};
export type ExamPapersFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ExamPapersSelect<ExtArgs> | null;
    omit?: Prisma.ExamPapersOmit<ExtArgs> | null;
    include?: Prisma.ExamPapersInclude<ExtArgs> | null;
    where?: Prisma.ExamPapersWhereInput;
    orderBy?: Prisma.ExamPapersOrderByWithRelationInput | Prisma.ExamPapersOrderByWithRelationInput[];
    cursor?: Prisma.ExamPapersWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ExamPapersScalarFieldEnum | Prisma.ExamPapersScalarFieldEnum[];
};
export type ExamPapersFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ExamPapersSelect<ExtArgs> | null;
    omit?: Prisma.ExamPapersOmit<ExtArgs> | null;
    include?: Prisma.ExamPapersInclude<ExtArgs> | null;
    where?: Prisma.ExamPapersWhereInput;
    orderBy?: Prisma.ExamPapersOrderByWithRelationInput | Prisma.ExamPapersOrderByWithRelationInput[];
    cursor?: Prisma.ExamPapersWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ExamPapersScalarFieldEnum | Prisma.ExamPapersScalarFieldEnum[];
};
export type ExamPapersFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ExamPapersSelect<ExtArgs> | null;
    omit?: Prisma.ExamPapersOmit<ExtArgs> | null;
    include?: Prisma.ExamPapersInclude<ExtArgs> | null;
    where?: Prisma.ExamPapersWhereInput;
    orderBy?: Prisma.ExamPapersOrderByWithRelationInput | Prisma.ExamPapersOrderByWithRelationInput[];
    cursor?: Prisma.ExamPapersWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ExamPapersScalarFieldEnum | Prisma.ExamPapersScalarFieldEnum[];
};
export type ExamPapersCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ExamPapersSelect<ExtArgs> | null;
    omit?: Prisma.ExamPapersOmit<ExtArgs> | null;
    include?: Prisma.ExamPapersInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ExamPapersCreateInput, Prisma.ExamPapersUncheckedCreateInput>;
};
export type ExamPapersCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.ExamPapersCreateManyInput | Prisma.ExamPapersCreateManyInput[];
    skipDuplicates?: boolean;
};
export type ExamPapersCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ExamPapersSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.ExamPapersOmit<ExtArgs> | null;
    data: Prisma.ExamPapersCreateManyInput | Prisma.ExamPapersCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.ExamPapersIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type ExamPapersUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ExamPapersSelect<ExtArgs> | null;
    omit?: Prisma.ExamPapersOmit<ExtArgs> | null;
    include?: Prisma.ExamPapersInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ExamPapersUpdateInput, Prisma.ExamPapersUncheckedUpdateInput>;
    where: Prisma.ExamPapersWhereUniqueInput;
};
export type ExamPapersUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.ExamPapersUpdateManyMutationInput, Prisma.ExamPapersUncheckedUpdateManyInput>;
    where?: Prisma.ExamPapersWhereInput;
    limit?: number;
};
export type ExamPapersUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ExamPapersSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.ExamPapersOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ExamPapersUpdateManyMutationInput, Prisma.ExamPapersUncheckedUpdateManyInput>;
    where?: Prisma.ExamPapersWhereInput;
    limit?: number;
    include?: Prisma.ExamPapersIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type ExamPapersUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ExamPapersSelect<ExtArgs> | null;
    omit?: Prisma.ExamPapersOmit<ExtArgs> | null;
    include?: Prisma.ExamPapersInclude<ExtArgs> | null;
    where: Prisma.ExamPapersWhereUniqueInput;
    create: Prisma.XOR<Prisma.ExamPapersCreateInput, Prisma.ExamPapersUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.ExamPapersUpdateInput, Prisma.ExamPapersUncheckedUpdateInput>;
};
export type ExamPapersDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ExamPapersSelect<ExtArgs> | null;
    omit?: Prisma.ExamPapersOmit<ExtArgs> | null;
    include?: Prisma.ExamPapersInclude<ExtArgs> | null;
    where: Prisma.ExamPapersWhereUniqueInput;
};
export type ExamPapersDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ExamPapersWhereInput;
    limit?: number;
};
export type ExamPapers$rule_id_relationArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SelectionRulesSelect<ExtArgs> | null;
    omit?: Prisma.SelectionRulesOmit<ExtArgs> | null;
    include?: Prisma.SelectionRulesInclude<ExtArgs> | null;
    where?: Prisma.SelectionRulesWhereInput;
};
export type ExamPapers$locked_by_relationArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UsersSelect<ExtArgs> | null;
    omit?: Prisma.UsersOmit<ExtArgs> | null;
    include?: Prisma.UsersInclude<ExtArgs> | null;
    where?: Prisma.UsersWhereInput;
};
export type ExamPapers$paper_questions_paper_id_relArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type ExamPapers$exam_attempts_paper_id_relArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ExamAttemptsSelect<ExtArgs> | null;
    omit?: Prisma.ExamAttemptsOmit<ExtArgs> | null;
    include?: Prisma.ExamAttemptsInclude<ExtArgs> | null;
    where?: Prisma.ExamAttemptsWhereInput;
    orderBy?: Prisma.ExamAttemptsOrderByWithRelationInput | Prisma.ExamAttemptsOrderByWithRelationInput[];
    cursor?: Prisma.ExamAttemptsWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ExamAttemptsScalarFieldEnum | Prisma.ExamAttemptsScalarFieldEnum[];
};
export type ExamPapersDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ExamPapersSelect<ExtArgs> | null;
    omit?: Prisma.ExamPapersOmit<ExtArgs> | null;
    include?: Prisma.ExamPapersInclude<ExtArgs> | null;
};
