import * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "./prismaNamespace.js";
export type LogOptions<ClientOptions extends Prisma.PrismaClientOptions> = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never;
export interface PrismaClientConstructor {
    new <Options extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions, LogOpts extends LogOptions<Options> = LogOptions<Options>, OmitOpts extends Prisma.PrismaClientOptions['omit'] = Options extends {
        omit: infer U;
    } ? U : Prisma.PrismaClientOptions['omit'], ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs>(options: Prisma.PrismaClientConstructorArgs<Options>): PrismaClient<LogOpts, OmitOpts, ExtArgs>;
}
export interface PrismaClient<in LogOpts extends Prisma.LogLevel = never, in out OmitOpts extends Prisma.PrismaClientOptions['omit'] = Prisma.PrismaClientOptions['omit'], in out ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['other'];
    };
    $on<V extends LogOpts>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;
    $connect(): runtime.Types.Utils.JsPromise<void>;
    $disconnect(): runtime.Types.Utils.JsPromise<void>;
    $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;
    $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;
    $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;
    $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;
    $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: {
        maxWait?: number;
        timeout?: number;
        isolationLevel?: Prisma.TransactionIsolationLevel;
    }): runtime.Types.Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>;
    $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => runtime.Types.Utils.JsPromise<R>, options?: {
        maxWait?: number;
        timeout?: number;
        isolationLevel?: Prisma.TransactionIsolationLevel;
    }): runtime.Types.Utils.JsPromise<R>;
    $extends: runtime.Types.Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<OmitOpts>, ExtArgs, runtime.Types.Utils.Call<Prisma.TypeMapCb<OmitOpts>, {
        extArgs: ExtArgs;
    }>>;
    get users(): Prisma.UsersDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get roles(): Prisma.RolesDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get userRoles(): Prisma.UserRolesDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get authSessions(): Prisma.AuthSessionsDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get auditLogs(): Prisma.AuditLogsDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get files(): Prisma.FilesDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get importJobs(): Prisma.ImportJobsDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get importJobItems(): Prisma.ImportJobItemsDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get faculties(): Prisma.FacultiesDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get classes(): Prisma.ClassesDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get students(): Prisma.StudentsDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get lecturers(): Prisma.LecturersDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get lecturerClasses(): Prisma.LecturerClassesDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get subjects(): Prisma.SubjectsDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get knowledgeUnits(): Prisma.KnowledgeUnitsDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get questionPools(): Prisma.QuestionPoolsDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get questions(): Prisma.QuestionsDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get questionVersions(): Prisma.QuestionVersionsDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get questionImportSources(): Prisma.QuestionImportSourcesDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get selectionRules(): Prisma.SelectionRulesDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get selectionRuleItems(): Prisma.SelectionRuleItemsDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get examCampaigns(): Prisma.ExamCampaignsDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get campaignSubjects(): Prisma.CampaignSubjectsDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get examSessions(): Prisma.ExamSessionsDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get sessionSubjects(): Prisma.SessionSubjectsDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get examPapers(): Prisma.ExamPapersDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get paperQuestions(): Prisma.PaperQuestionsDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get examRooms(): Prisma.ExamRoomsDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get sessionRooms(): Prisma.SessionRoomsDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get roomProctors(): Prisma.RoomProctorsDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get examRegistrations(): Prisma.ExamRegistrationsDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get examAttempts(): Prisma.ExamAttemptsDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get attemptQuestions(): Prisma.AttemptQuestionsDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get attemptAnswers(): Prisma.AttemptAnswersDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get attemptAnswerOptions(): Prisma.AttemptAnswerOptionsDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get attemptEvents(): Prisma.AttemptEventsDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get roomEvents(): Prisma.RoomEventsDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get timeAdjustmentRequests(): Prisma.TimeAdjustmentRequestsDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get gradingAssignments(): Prisma.GradingAssignmentsDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get essayGrades(): Prisma.EssayGradesDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get gradingReviews(): Prisma.GradingReviewsDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get examResults(): Prisma.ExamResultsDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get resultVersions(): Prisma.ResultVersionsDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
}
export declare function getPrismaClientClass(): PrismaClientConstructor;
