import * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../models.js";
import { type PrismaClient } from "./class.js";
export type * from '../models.js';
export type DMMF = typeof runtime.DMMF;
export type PrismaPromise<T> = runtime.Types.Public.PrismaPromise<T>;
export declare const PrismaClientKnownRequestError: typeof runtime.PrismaClientKnownRequestError;
export type PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError;
export declare const PrismaClientUnknownRequestError: typeof runtime.PrismaClientUnknownRequestError;
export type PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError;
export declare const PrismaClientRustPanicError: typeof runtime.PrismaClientRustPanicError;
export type PrismaClientRustPanicError = runtime.PrismaClientRustPanicError;
export declare const PrismaClientInitializationError: typeof runtime.PrismaClientInitializationError;
export type PrismaClientInitializationError = runtime.PrismaClientInitializationError;
export declare const PrismaClientValidationError: typeof runtime.PrismaClientValidationError;
export type PrismaClientValidationError = runtime.PrismaClientValidationError;
export declare const sql: typeof runtime.sqltag;
export declare const empty: runtime.Sql;
export declare const join: typeof runtime.join;
export declare const raw: typeof runtime.raw;
export declare const Sql: typeof runtime.Sql;
export type Sql = runtime.Sql;
export declare const Decimal: typeof runtime.Decimal;
export type Decimal = runtime.Decimal;
export type DecimalJsLike = runtime.DecimalJsLike;
export type Extension = runtime.Types.Extensions.UserArgs;
export declare const getExtensionContext: typeof runtime.Extensions.getExtensionContext;
export type Args<T, F extends runtime.Operation> = runtime.Types.Public.Args<T, F>;
export type Payload<T, F extends runtime.Operation = never> = runtime.Types.Public.Payload<T, F>;
export type Result<T, A, F extends runtime.Operation> = runtime.Types.Public.Result<T, A, F>;
export type Exact<A, W> = runtime.Types.Public.Exact<A, W>;
export type PrismaVersion = {
    client: string;
    engine: string;
};
export declare const prismaVersion: PrismaVersion;
export type Bytes = runtime.Bytes;
export type JsonObject = runtime.JsonObject;
export type JsonArray = runtime.JsonArray;
export type JsonValue = runtime.JsonValue;
export type InputJsonObject = runtime.InputJsonObject;
export type InputJsonArray = runtime.InputJsonArray;
export type InputJsonValue = runtime.InputJsonValue;
export declare const NullTypes: {
    DbNull: (new (secret: never) => typeof runtime.DbNull);
    JsonNull: (new (secret: never) => typeof runtime.JsonNull);
    AnyNull: (new (secret: never) => typeof runtime.AnyNull);
};
export declare const DbNull: runtime.DbNullClass;
export declare const JsonNull: runtime.JsonNullClass;
export declare const AnyNull: runtime.AnyNullClass;
type SelectAndInclude = {
    select: any;
    include: any;
};
type SelectAndOmit = {
    select: any;
    omit: any;
};
type Prisma__Pick<T, K extends keyof T> = {
    [P in K]: T[P];
};
export type Enumerable<T> = T | Array<T>;
export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
};
export type PrismaClientConstructorArgs<Options extends PrismaClientOptions> = [
    PrismaClientOptions
] extends [Options] ? PrismaClientOptions : Subset<Options, PrismaClientOptions>;
export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
} & (T extends SelectAndInclude ? 'Please either choose `select` or `include`.' : T extends SelectAndOmit ? 'Please either choose `select` or `omit`.' : {});
export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
} & K;
type Without<T, U> = {
    [P in Exclude<keyof T, keyof U>]?: never;
};
export type XOR<T, U> = T extends object ? U extends object ? ((Without<T, U> & U) | (Without<U, T> & T)) & object : U : T;
type IsObject<T extends any> = T extends Array<any> ? False : T extends Date ? False : T extends Uint8Array ? False : T extends BigInt ? False : T extends object ? True : False;
export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T;
type __Either<O extends object, K extends Key> = Omit<O, K> & {
    [P in K]: Prisma__Pick<O, P & keyof O>;
}[K];
type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>;
type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>;
type _Either<O extends object, K extends Key, strict extends Boolean> = {
    1: EitherStrict<O, K>;
    0: EitherLoose<O, K>;
}[strict];
export type Either<O extends object, K extends Key, strict extends Boolean = 1> = O extends unknown ? _Either<O, K, strict> : never;
export type Union = any;
export type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K];
} & {};
export type IntersectOf<U extends Union> = (U extends unknown ? (k: U) => void : never) extends (k: infer I) => void ? I : never;
export type Overwrite<O extends object, O1 extends object> = {
    [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
} & {};
type _Merge<U extends object> = IntersectOf<Overwrite<U, {
    [K in keyof U]-?: At<U, K>;
}>>;
type Key = string | number | symbol;
type AtStrict<O extends object, K extends Key> = O[K & keyof O];
type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
    1: AtStrict<O, K>;
    0: AtLoose<O, K>;
}[strict];
export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
} & {};
export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
} & {};
type _Record<K extends keyof any, T> = {
    [P in K]: T;
};
type NoExpand<T> = T extends unknown ? T : never;
export type AtLeast<O extends object, K extends string> = NoExpand<O extends unknown ? (K extends keyof O ? {
    [P in K]: O[P];
} & O : O) | {
    [P in keyof O as P extends K ? P : never]-?: O[P];
} & O : never>;
type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;
export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;
export type Boolean = True | False;
export type True = 1;
export type False = 0;
export type Not<B extends Boolean> = {
    0: 1;
    1: 0;
}[B];
export type Extends<A1 extends any, A2 extends any> = [A1] extends [never] ? 0 : A1 extends A2 ? 1 : 0;
export type Has<U extends Union, U1 extends Union> = Not<Extends<Exclude<U1, U>, U1>>;
export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
        0: 0;
        1: 1;
    };
    1: {
        0: 1;
        1: 1;
    };
}[B1][B2];
export type Keys<U extends Union> = U extends unknown ? keyof U : never;
export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O ? O[P] : never;
} : never;
type FieldPaths<T, U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>> = IsObject<T> extends True ? U : T;
export type GetHavingFields<T> = {
    [K in keyof T]: Or<Or<Extends<'OR', K>, Extends<'AND', K>>, Extends<'NOT', K>> extends True ? T[K] extends infer TK ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never> : never : {} extends FieldPaths<T[K]> ? never : K;
}[keyof T];
type _TupleToUnion<T> = T extends (infer E)[] ? E : never;
type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>;
export type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T;
export type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>;
export type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T;
export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>;
type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>;
export declare const ModelName: {
    readonly Users: "Users";
    readonly Roles: "Roles";
    readonly UserRoles: "UserRoles";
    readonly AuthSessions: "AuthSessions";
    readonly AuditLogs: "AuditLogs";
    readonly Files: "Files";
    readonly ImportJobs: "ImportJobs";
    readonly ImportJobItems: "ImportJobItems";
    readonly Faculties: "Faculties";
    readonly Classes: "Classes";
    readonly Students: "Students";
    readonly Lecturers: "Lecturers";
    readonly LecturerClasses: "LecturerClasses";
    readonly Subjects: "Subjects";
    readonly KnowledgeUnits: "KnowledgeUnits";
    readonly QuestionPools: "QuestionPools";
    readonly Questions: "Questions";
    readonly QuestionVersions: "QuestionVersions";
    readonly QuestionImportSources: "QuestionImportSources";
    readonly SelectionRules: "SelectionRules";
    readonly SelectionRuleItems: "SelectionRuleItems";
    readonly ExamCampaigns: "ExamCampaigns";
    readonly CampaignSubjects: "CampaignSubjects";
    readonly ExamSessions: "ExamSessions";
    readonly SessionSubjects: "SessionSubjects";
    readonly ExamPapers: "ExamPapers";
    readonly PaperQuestions: "PaperQuestions";
    readonly ExamRooms: "ExamRooms";
    readonly SessionRooms: "SessionRooms";
    readonly RoomProctors: "RoomProctors";
    readonly ExamRegistrations: "ExamRegistrations";
    readonly ExamAttempts: "ExamAttempts";
    readonly AttemptQuestions: "AttemptQuestions";
    readonly AttemptAnswers: "AttemptAnswers";
    readonly AttemptAnswerOptions: "AttemptAnswerOptions";
    readonly AttemptEvents: "AttemptEvents";
    readonly RoomEvents: "RoomEvents";
    readonly TimeAdjustmentRequests: "TimeAdjustmentRequests";
    readonly GradingAssignments: "GradingAssignments";
    readonly EssayGrades: "EssayGrades";
    readonly GradingReviews: "GradingReviews";
    readonly ExamResults: "ExamResults";
    readonly ResultVersions: "ResultVersions";
};
export type ModelName = (typeof ModelName)[keyof typeof ModelName];
export interface TypeMapCb<GlobalOmitOptions = {}> extends runtime.Types.Utils.Fn<{
    extArgs: runtime.Types.Extensions.InternalArgs;
}, runtime.Types.Utils.Record<string, any>> {
    returns: TypeMap<this['params']['extArgs'], GlobalOmitOptions>;
}
export type TypeMap<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
        omit: GlobalOmitOptions;
    };
    meta: {
        modelProps: "users" | "roles" | "userRoles" | "authSessions" | "auditLogs" | "files" | "importJobs" | "importJobItems" | "faculties" | "classes" | "students" | "lecturers" | "lecturerClasses" | "subjects" | "knowledgeUnits" | "questionPools" | "questions" | "questionVersions" | "questionImportSources" | "selectionRules" | "selectionRuleItems" | "examCampaigns" | "campaignSubjects" | "examSessions" | "sessionSubjects" | "examPapers" | "paperQuestions" | "examRooms" | "sessionRooms" | "roomProctors" | "examRegistrations" | "examAttempts" | "attemptQuestions" | "attemptAnswers" | "attemptAnswerOptions" | "attemptEvents" | "roomEvents" | "timeAdjustmentRequests" | "gradingAssignments" | "essayGrades" | "gradingReviews" | "examResults" | "resultVersions";
        txIsolationLevel: TransactionIsolationLevel;
    };
    model: {
        Users: {
            payload: Prisma.$UsersPayload<ExtArgs>;
            fields: Prisma.UsersFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.UsersFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UsersPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.UsersFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UsersPayload>;
                };
                findFirst: {
                    args: Prisma.UsersFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UsersPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.UsersFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UsersPayload>;
                };
                findMany: {
                    args: Prisma.UsersFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UsersPayload>[];
                };
                create: {
                    args: Prisma.UsersCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UsersPayload>;
                };
                createMany: {
                    args: Prisma.UsersCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.UsersCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UsersPayload>[];
                };
                delete: {
                    args: Prisma.UsersDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UsersPayload>;
                };
                update: {
                    args: Prisma.UsersUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UsersPayload>;
                };
                deleteMany: {
                    args: Prisma.UsersDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.UsersUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.UsersUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UsersPayload>[];
                };
                upsert: {
                    args: Prisma.UsersUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UsersPayload>;
                };
                aggregate: {
                    args: Prisma.UsersAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateUsers>;
                };
                groupBy: {
                    args: Prisma.UsersGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.UsersGroupByOutputType>[];
                };
                count: {
                    args: Prisma.UsersCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.UsersCountAggregateOutputType> | number;
                };
            };
        };
        Roles: {
            payload: Prisma.$RolesPayload<ExtArgs>;
            fields: Prisma.RolesFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.RolesFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RolesPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.RolesFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RolesPayload>;
                };
                findFirst: {
                    args: Prisma.RolesFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RolesPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.RolesFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RolesPayload>;
                };
                findMany: {
                    args: Prisma.RolesFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RolesPayload>[];
                };
                create: {
                    args: Prisma.RolesCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RolesPayload>;
                };
                createMany: {
                    args: Prisma.RolesCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.RolesCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RolesPayload>[];
                };
                delete: {
                    args: Prisma.RolesDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RolesPayload>;
                };
                update: {
                    args: Prisma.RolesUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RolesPayload>;
                };
                deleteMany: {
                    args: Prisma.RolesDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.RolesUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.RolesUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RolesPayload>[];
                };
                upsert: {
                    args: Prisma.RolesUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RolesPayload>;
                };
                aggregate: {
                    args: Prisma.RolesAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateRoles>;
                };
                groupBy: {
                    args: Prisma.RolesGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.RolesGroupByOutputType>[];
                };
                count: {
                    args: Prisma.RolesCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.RolesCountAggregateOutputType> | number;
                };
            };
        };
        UserRoles: {
            payload: Prisma.$UserRolesPayload<ExtArgs>;
            fields: Prisma.UserRolesFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.UserRolesFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UserRolesPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.UserRolesFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UserRolesPayload>;
                };
                findFirst: {
                    args: Prisma.UserRolesFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UserRolesPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.UserRolesFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UserRolesPayload>;
                };
                findMany: {
                    args: Prisma.UserRolesFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UserRolesPayload>[];
                };
                create: {
                    args: Prisma.UserRolesCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UserRolesPayload>;
                };
                createMany: {
                    args: Prisma.UserRolesCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.UserRolesCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UserRolesPayload>[];
                };
                delete: {
                    args: Prisma.UserRolesDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UserRolesPayload>;
                };
                update: {
                    args: Prisma.UserRolesUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UserRolesPayload>;
                };
                deleteMany: {
                    args: Prisma.UserRolesDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.UserRolesUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.UserRolesUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UserRolesPayload>[];
                };
                upsert: {
                    args: Prisma.UserRolesUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UserRolesPayload>;
                };
                aggregate: {
                    args: Prisma.UserRolesAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateUserRoles>;
                };
                groupBy: {
                    args: Prisma.UserRolesGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.UserRolesGroupByOutputType>[];
                };
                count: {
                    args: Prisma.UserRolesCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.UserRolesCountAggregateOutputType> | number;
                };
            };
        };
        AuthSessions: {
            payload: Prisma.$AuthSessionsPayload<ExtArgs>;
            fields: Prisma.AuthSessionsFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.AuthSessionsFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AuthSessionsPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.AuthSessionsFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AuthSessionsPayload>;
                };
                findFirst: {
                    args: Prisma.AuthSessionsFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AuthSessionsPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.AuthSessionsFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AuthSessionsPayload>;
                };
                findMany: {
                    args: Prisma.AuthSessionsFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AuthSessionsPayload>[];
                };
                create: {
                    args: Prisma.AuthSessionsCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AuthSessionsPayload>;
                };
                createMany: {
                    args: Prisma.AuthSessionsCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.AuthSessionsCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AuthSessionsPayload>[];
                };
                delete: {
                    args: Prisma.AuthSessionsDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AuthSessionsPayload>;
                };
                update: {
                    args: Prisma.AuthSessionsUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AuthSessionsPayload>;
                };
                deleteMany: {
                    args: Prisma.AuthSessionsDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.AuthSessionsUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.AuthSessionsUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AuthSessionsPayload>[];
                };
                upsert: {
                    args: Prisma.AuthSessionsUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AuthSessionsPayload>;
                };
                aggregate: {
                    args: Prisma.AuthSessionsAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateAuthSessions>;
                };
                groupBy: {
                    args: Prisma.AuthSessionsGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AuthSessionsGroupByOutputType>[];
                };
                count: {
                    args: Prisma.AuthSessionsCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AuthSessionsCountAggregateOutputType> | number;
                };
            };
        };
        AuditLogs: {
            payload: Prisma.$AuditLogsPayload<ExtArgs>;
            fields: Prisma.AuditLogsFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.AuditLogsFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AuditLogsPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.AuditLogsFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AuditLogsPayload>;
                };
                findFirst: {
                    args: Prisma.AuditLogsFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AuditLogsPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.AuditLogsFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AuditLogsPayload>;
                };
                findMany: {
                    args: Prisma.AuditLogsFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AuditLogsPayload>[];
                };
                create: {
                    args: Prisma.AuditLogsCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AuditLogsPayload>;
                };
                createMany: {
                    args: Prisma.AuditLogsCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.AuditLogsCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AuditLogsPayload>[];
                };
                delete: {
                    args: Prisma.AuditLogsDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AuditLogsPayload>;
                };
                update: {
                    args: Prisma.AuditLogsUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AuditLogsPayload>;
                };
                deleteMany: {
                    args: Prisma.AuditLogsDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.AuditLogsUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.AuditLogsUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AuditLogsPayload>[];
                };
                upsert: {
                    args: Prisma.AuditLogsUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AuditLogsPayload>;
                };
                aggregate: {
                    args: Prisma.AuditLogsAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateAuditLogs>;
                };
                groupBy: {
                    args: Prisma.AuditLogsGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AuditLogsGroupByOutputType>[];
                };
                count: {
                    args: Prisma.AuditLogsCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AuditLogsCountAggregateOutputType> | number;
                };
            };
        };
        Files: {
            payload: Prisma.$FilesPayload<ExtArgs>;
            fields: Prisma.FilesFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.FilesFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FilesPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.FilesFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FilesPayload>;
                };
                findFirst: {
                    args: Prisma.FilesFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FilesPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.FilesFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FilesPayload>;
                };
                findMany: {
                    args: Prisma.FilesFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FilesPayload>[];
                };
                create: {
                    args: Prisma.FilesCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FilesPayload>;
                };
                createMany: {
                    args: Prisma.FilesCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.FilesCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FilesPayload>[];
                };
                delete: {
                    args: Prisma.FilesDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FilesPayload>;
                };
                update: {
                    args: Prisma.FilesUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FilesPayload>;
                };
                deleteMany: {
                    args: Prisma.FilesDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.FilesUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.FilesUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FilesPayload>[];
                };
                upsert: {
                    args: Prisma.FilesUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FilesPayload>;
                };
                aggregate: {
                    args: Prisma.FilesAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateFiles>;
                };
                groupBy: {
                    args: Prisma.FilesGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.FilesGroupByOutputType>[];
                };
                count: {
                    args: Prisma.FilesCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.FilesCountAggregateOutputType> | number;
                };
            };
        };
        ImportJobs: {
            payload: Prisma.$ImportJobsPayload<ExtArgs>;
            fields: Prisma.ImportJobsFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.ImportJobsFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ImportJobsPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.ImportJobsFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ImportJobsPayload>;
                };
                findFirst: {
                    args: Prisma.ImportJobsFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ImportJobsPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.ImportJobsFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ImportJobsPayload>;
                };
                findMany: {
                    args: Prisma.ImportJobsFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ImportJobsPayload>[];
                };
                create: {
                    args: Prisma.ImportJobsCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ImportJobsPayload>;
                };
                createMany: {
                    args: Prisma.ImportJobsCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.ImportJobsCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ImportJobsPayload>[];
                };
                delete: {
                    args: Prisma.ImportJobsDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ImportJobsPayload>;
                };
                update: {
                    args: Prisma.ImportJobsUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ImportJobsPayload>;
                };
                deleteMany: {
                    args: Prisma.ImportJobsDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.ImportJobsUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.ImportJobsUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ImportJobsPayload>[];
                };
                upsert: {
                    args: Prisma.ImportJobsUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ImportJobsPayload>;
                };
                aggregate: {
                    args: Prisma.ImportJobsAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateImportJobs>;
                };
                groupBy: {
                    args: Prisma.ImportJobsGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.ImportJobsGroupByOutputType>[];
                };
                count: {
                    args: Prisma.ImportJobsCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.ImportJobsCountAggregateOutputType> | number;
                };
            };
        };
        ImportJobItems: {
            payload: Prisma.$ImportJobItemsPayload<ExtArgs>;
            fields: Prisma.ImportJobItemsFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.ImportJobItemsFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ImportJobItemsPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.ImportJobItemsFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ImportJobItemsPayload>;
                };
                findFirst: {
                    args: Prisma.ImportJobItemsFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ImportJobItemsPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.ImportJobItemsFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ImportJobItemsPayload>;
                };
                findMany: {
                    args: Prisma.ImportJobItemsFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ImportJobItemsPayload>[];
                };
                create: {
                    args: Prisma.ImportJobItemsCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ImportJobItemsPayload>;
                };
                createMany: {
                    args: Prisma.ImportJobItemsCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.ImportJobItemsCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ImportJobItemsPayload>[];
                };
                delete: {
                    args: Prisma.ImportJobItemsDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ImportJobItemsPayload>;
                };
                update: {
                    args: Prisma.ImportJobItemsUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ImportJobItemsPayload>;
                };
                deleteMany: {
                    args: Prisma.ImportJobItemsDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.ImportJobItemsUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.ImportJobItemsUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ImportJobItemsPayload>[];
                };
                upsert: {
                    args: Prisma.ImportJobItemsUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ImportJobItemsPayload>;
                };
                aggregate: {
                    args: Prisma.ImportJobItemsAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateImportJobItems>;
                };
                groupBy: {
                    args: Prisma.ImportJobItemsGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.ImportJobItemsGroupByOutputType>[];
                };
                count: {
                    args: Prisma.ImportJobItemsCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.ImportJobItemsCountAggregateOutputType> | number;
                };
            };
        };
        Faculties: {
            payload: Prisma.$FacultiesPayload<ExtArgs>;
            fields: Prisma.FacultiesFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.FacultiesFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FacultiesPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.FacultiesFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FacultiesPayload>;
                };
                findFirst: {
                    args: Prisma.FacultiesFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FacultiesPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.FacultiesFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FacultiesPayload>;
                };
                findMany: {
                    args: Prisma.FacultiesFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FacultiesPayload>[];
                };
                create: {
                    args: Prisma.FacultiesCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FacultiesPayload>;
                };
                createMany: {
                    args: Prisma.FacultiesCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.FacultiesCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FacultiesPayload>[];
                };
                delete: {
                    args: Prisma.FacultiesDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FacultiesPayload>;
                };
                update: {
                    args: Prisma.FacultiesUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FacultiesPayload>;
                };
                deleteMany: {
                    args: Prisma.FacultiesDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.FacultiesUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.FacultiesUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FacultiesPayload>[];
                };
                upsert: {
                    args: Prisma.FacultiesUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FacultiesPayload>;
                };
                aggregate: {
                    args: Prisma.FacultiesAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateFaculties>;
                };
                groupBy: {
                    args: Prisma.FacultiesGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.FacultiesGroupByOutputType>[];
                };
                count: {
                    args: Prisma.FacultiesCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.FacultiesCountAggregateOutputType> | number;
                };
            };
        };
        Classes: {
            payload: Prisma.$ClassesPayload<ExtArgs>;
            fields: Prisma.ClassesFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.ClassesFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ClassesPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.ClassesFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ClassesPayload>;
                };
                findFirst: {
                    args: Prisma.ClassesFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ClassesPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.ClassesFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ClassesPayload>;
                };
                findMany: {
                    args: Prisma.ClassesFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ClassesPayload>[];
                };
                create: {
                    args: Prisma.ClassesCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ClassesPayload>;
                };
                createMany: {
                    args: Prisma.ClassesCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.ClassesCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ClassesPayload>[];
                };
                delete: {
                    args: Prisma.ClassesDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ClassesPayload>;
                };
                update: {
                    args: Prisma.ClassesUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ClassesPayload>;
                };
                deleteMany: {
                    args: Prisma.ClassesDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.ClassesUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.ClassesUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ClassesPayload>[];
                };
                upsert: {
                    args: Prisma.ClassesUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ClassesPayload>;
                };
                aggregate: {
                    args: Prisma.ClassesAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateClasses>;
                };
                groupBy: {
                    args: Prisma.ClassesGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.ClassesGroupByOutputType>[];
                };
                count: {
                    args: Prisma.ClassesCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.ClassesCountAggregateOutputType> | number;
                };
            };
        };
        Students: {
            payload: Prisma.$StudentsPayload<ExtArgs>;
            fields: Prisma.StudentsFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.StudentsFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$StudentsPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.StudentsFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$StudentsPayload>;
                };
                findFirst: {
                    args: Prisma.StudentsFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$StudentsPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.StudentsFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$StudentsPayload>;
                };
                findMany: {
                    args: Prisma.StudentsFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$StudentsPayload>[];
                };
                create: {
                    args: Prisma.StudentsCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$StudentsPayload>;
                };
                createMany: {
                    args: Prisma.StudentsCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.StudentsCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$StudentsPayload>[];
                };
                delete: {
                    args: Prisma.StudentsDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$StudentsPayload>;
                };
                update: {
                    args: Prisma.StudentsUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$StudentsPayload>;
                };
                deleteMany: {
                    args: Prisma.StudentsDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.StudentsUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.StudentsUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$StudentsPayload>[];
                };
                upsert: {
                    args: Prisma.StudentsUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$StudentsPayload>;
                };
                aggregate: {
                    args: Prisma.StudentsAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateStudents>;
                };
                groupBy: {
                    args: Prisma.StudentsGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.StudentsGroupByOutputType>[];
                };
                count: {
                    args: Prisma.StudentsCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.StudentsCountAggregateOutputType> | number;
                };
            };
        };
        Lecturers: {
            payload: Prisma.$LecturersPayload<ExtArgs>;
            fields: Prisma.LecturersFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.LecturersFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LecturersPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.LecturersFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LecturersPayload>;
                };
                findFirst: {
                    args: Prisma.LecturersFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LecturersPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.LecturersFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LecturersPayload>;
                };
                findMany: {
                    args: Prisma.LecturersFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LecturersPayload>[];
                };
                create: {
                    args: Prisma.LecturersCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LecturersPayload>;
                };
                createMany: {
                    args: Prisma.LecturersCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.LecturersCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LecturersPayload>[];
                };
                delete: {
                    args: Prisma.LecturersDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LecturersPayload>;
                };
                update: {
                    args: Prisma.LecturersUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LecturersPayload>;
                };
                deleteMany: {
                    args: Prisma.LecturersDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.LecturersUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.LecturersUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LecturersPayload>[];
                };
                upsert: {
                    args: Prisma.LecturersUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LecturersPayload>;
                };
                aggregate: {
                    args: Prisma.LecturersAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateLecturers>;
                };
                groupBy: {
                    args: Prisma.LecturersGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.LecturersGroupByOutputType>[];
                };
                count: {
                    args: Prisma.LecturersCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.LecturersCountAggregateOutputType> | number;
                };
            };
        };
        LecturerClasses: {
            payload: Prisma.$LecturerClassesPayload<ExtArgs>;
            fields: Prisma.LecturerClassesFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.LecturerClassesFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LecturerClassesPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.LecturerClassesFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LecturerClassesPayload>;
                };
                findFirst: {
                    args: Prisma.LecturerClassesFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LecturerClassesPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.LecturerClassesFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LecturerClassesPayload>;
                };
                findMany: {
                    args: Prisma.LecturerClassesFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LecturerClassesPayload>[];
                };
                create: {
                    args: Prisma.LecturerClassesCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LecturerClassesPayload>;
                };
                createMany: {
                    args: Prisma.LecturerClassesCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.LecturerClassesCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LecturerClassesPayload>[];
                };
                delete: {
                    args: Prisma.LecturerClassesDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LecturerClassesPayload>;
                };
                update: {
                    args: Prisma.LecturerClassesUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LecturerClassesPayload>;
                };
                deleteMany: {
                    args: Prisma.LecturerClassesDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.LecturerClassesUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.LecturerClassesUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LecturerClassesPayload>[];
                };
                upsert: {
                    args: Prisma.LecturerClassesUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LecturerClassesPayload>;
                };
                aggregate: {
                    args: Prisma.LecturerClassesAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateLecturerClasses>;
                };
                groupBy: {
                    args: Prisma.LecturerClassesGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.LecturerClassesGroupByOutputType>[];
                };
                count: {
                    args: Prisma.LecturerClassesCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.LecturerClassesCountAggregateOutputType> | number;
                };
            };
        };
        Subjects: {
            payload: Prisma.$SubjectsPayload<ExtArgs>;
            fields: Prisma.SubjectsFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.SubjectsFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SubjectsPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.SubjectsFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SubjectsPayload>;
                };
                findFirst: {
                    args: Prisma.SubjectsFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SubjectsPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.SubjectsFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SubjectsPayload>;
                };
                findMany: {
                    args: Prisma.SubjectsFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SubjectsPayload>[];
                };
                create: {
                    args: Prisma.SubjectsCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SubjectsPayload>;
                };
                createMany: {
                    args: Prisma.SubjectsCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.SubjectsCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SubjectsPayload>[];
                };
                delete: {
                    args: Prisma.SubjectsDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SubjectsPayload>;
                };
                update: {
                    args: Prisma.SubjectsUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SubjectsPayload>;
                };
                deleteMany: {
                    args: Prisma.SubjectsDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.SubjectsUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.SubjectsUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SubjectsPayload>[];
                };
                upsert: {
                    args: Prisma.SubjectsUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SubjectsPayload>;
                };
                aggregate: {
                    args: Prisma.SubjectsAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateSubjects>;
                };
                groupBy: {
                    args: Prisma.SubjectsGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.SubjectsGroupByOutputType>[];
                };
                count: {
                    args: Prisma.SubjectsCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.SubjectsCountAggregateOutputType> | number;
                };
            };
        };
        KnowledgeUnits: {
            payload: Prisma.$KnowledgeUnitsPayload<ExtArgs>;
            fields: Prisma.KnowledgeUnitsFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.KnowledgeUnitsFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$KnowledgeUnitsPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.KnowledgeUnitsFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$KnowledgeUnitsPayload>;
                };
                findFirst: {
                    args: Prisma.KnowledgeUnitsFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$KnowledgeUnitsPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.KnowledgeUnitsFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$KnowledgeUnitsPayload>;
                };
                findMany: {
                    args: Prisma.KnowledgeUnitsFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$KnowledgeUnitsPayload>[];
                };
                create: {
                    args: Prisma.KnowledgeUnitsCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$KnowledgeUnitsPayload>;
                };
                createMany: {
                    args: Prisma.KnowledgeUnitsCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.KnowledgeUnitsCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$KnowledgeUnitsPayload>[];
                };
                delete: {
                    args: Prisma.KnowledgeUnitsDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$KnowledgeUnitsPayload>;
                };
                update: {
                    args: Prisma.KnowledgeUnitsUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$KnowledgeUnitsPayload>;
                };
                deleteMany: {
                    args: Prisma.KnowledgeUnitsDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.KnowledgeUnitsUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.KnowledgeUnitsUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$KnowledgeUnitsPayload>[];
                };
                upsert: {
                    args: Prisma.KnowledgeUnitsUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$KnowledgeUnitsPayload>;
                };
                aggregate: {
                    args: Prisma.KnowledgeUnitsAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateKnowledgeUnits>;
                };
                groupBy: {
                    args: Prisma.KnowledgeUnitsGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.KnowledgeUnitsGroupByOutputType>[];
                };
                count: {
                    args: Prisma.KnowledgeUnitsCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.KnowledgeUnitsCountAggregateOutputType> | number;
                };
            };
        };
        QuestionPools: {
            payload: Prisma.$QuestionPoolsPayload<ExtArgs>;
            fields: Prisma.QuestionPoolsFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.QuestionPoolsFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$QuestionPoolsPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.QuestionPoolsFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$QuestionPoolsPayload>;
                };
                findFirst: {
                    args: Prisma.QuestionPoolsFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$QuestionPoolsPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.QuestionPoolsFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$QuestionPoolsPayload>;
                };
                findMany: {
                    args: Prisma.QuestionPoolsFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$QuestionPoolsPayload>[];
                };
                create: {
                    args: Prisma.QuestionPoolsCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$QuestionPoolsPayload>;
                };
                createMany: {
                    args: Prisma.QuestionPoolsCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.QuestionPoolsCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$QuestionPoolsPayload>[];
                };
                delete: {
                    args: Prisma.QuestionPoolsDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$QuestionPoolsPayload>;
                };
                update: {
                    args: Prisma.QuestionPoolsUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$QuestionPoolsPayload>;
                };
                deleteMany: {
                    args: Prisma.QuestionPoolsDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.QuestionPoolsUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.QuestionPoolsUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$QuestionPoolsPayload>[];
                };
                upsert: {
                    args: Prisma.QuestionPoolsUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$QuestionPoolsPayload>;
                };
                aggregate: {
                    args: Prisma.QuestionPoolsAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateQuestionPools>;
                };
                groupBy: {
                    args: Prisma.QuestionPoolsGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.QuestionPoolsGroupByOutputType>[];
                };
                count: {
                    args: Prisma.QuestionPoolsCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.QuestionPoolsCountAggregateOutputType> | number;
                };
            };
        };
        Questions: {
            payload: Prisma.$QuestionsPayload<ExtArgs>;
            fields: Prisma.QuestionsFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.QuestionsFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$QuestionsPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.QuestionsFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$QuestionsPayload>;
                };
                findFirst: {
                    args: Prisma.QuestionsFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$QuestionsPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.QuestionsFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$QuestionsPayload>;
                };
                findMany: {
                    args: Prisma.QuestionsFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$QuestionsPayload>[];
                };
                create: {
                    args: Prisma.QuestionsCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$QuestionsPayload>;
                };
                createMany: {
                    args: Prisma.QuestionsCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.QuestionsCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$QuestionsPayload>[];
                };
                delete: {
                    args: Prisma.QuestionsDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$QuestionsPayload>;
                };
                update: {
                    args: Prisma.QuestionsUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$QuestionsPayload>;
                };
                deleteMany: {
                    args: Prisma.QuestionsDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.QuestionsUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.QuestionsUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$QuestionsPayload>[];
                };
                upsert: {
                    args: Prisma.QuestionsUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$QuestionsPayload>;
                };
                aggregate: {
                    args: Prisma.QuestionsAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateQuestions>;
                };
                groupBy: {
                    args: Prisma.QuestionsGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.QuestionsGroupByOutputType>[];
                };
                count: {
                    args: Prisma.QuestionsCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.QuestionsCountAggregateOutputType> | number;
                };
            };
        };
        QuestionVersions: {
            payload: Prisma.$QuestionVersionsPayload<ExtArgs>;
            fields: Prisma.QuestionVersionsFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.QuestionVersionsFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$QuestionVersionsPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.QuestionVersionsFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$QuestionVersionsPayload>;
                };
                findFirst: {
                    args: Prisma.QuestionVersionsFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$QuestionVersionsPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.QuestionVersionsFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$QuestionVersionsPayload>;
                };
                findMany: {
                    args: Prisma.QuestionVersionsFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$QuestionVersionsPayload>[];
                };
                create: {
                    args: Prisma.QuestionVersionsCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$QuestionVersionsPayload>;
                };
                createMany: {
                    args: Prisma.QuestionVersionsCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.QuestionVersionsCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$QuestionVersionsPayload>[];
                };
                delete: {
                    args: Prisma.QuestionVersionsDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$QuestionVersionsPayload>;
                };
                update: {
                    args: Prisma.QuestionVersionsUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$QuestionVersionsPayload>;
                };
                deleteMany: {
                    args: Prisma.QuestionVersionsDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.QuestionVersionsUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.QuestionVersionsUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$QuestionVersionsPayload>[];
                };
                upsert: {
                    args: Prisma.QuestionVersionsUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$QuestionVersionsPayload>;
                };
                aggregate: {
                    args: Prisma.QuestionVersionsAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateQuestionVersions>;
                };
                groupBy: {
                    args: Prisma.QuestionVersionsGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.QuestionVersionsGroupByOutputType>[];
                };
                count: {
                    args: Prisma.QuestionVersionsCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.QuestionVersionsCountAggregateOutputType> | number;
                };
            };
        };
        QuestionImportSources: {
            payload: Prisma.$QuestionImportSourcesPayload<ExtArgs>;
            fields: Prisma.QuestionImportSourcesFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.QuestionImportSourcesFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$QuestionImportSourcesPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.QuestionImportSourcesFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$QuestionImportSourcesPayload>;
                };
                findFirst: {
                    args: Prisma.QuestionImportSourcesFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$QuestionImportSourcesPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.QuestionImportSourcesFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$QuestionImportSourcesPayload>;
                };
                findMany: {
                    args: Prisma.QuestionImportSourcesFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$QuestionImportSourcesPayload>[];
                };
                create: {
                    args: Prisma.QuestionImportSourcesCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$QuestionImportSourcesPayload>;
                };
                createMany: {
                    args: Prisma.QuestionImportSourcesCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.QuestionImportSourcesCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$QuestionImportSourcesPayload>[];
                };
                delete: {
                    args: Prisma.QuestionImportSourcesDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$QuestionImportSourcesPayload>;
                };
                update: {
                    args: Prisma.QuestionImportSourcesUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$QuestionImportSourcesPayload>;
                };
                deleteMany: {
                    args: Prisma.QuestionImportSourcesDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.QuestionImportSourcesUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.QuestionImportSourcesUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$QuestionImportSourcesPayload>[];
                };
                upsert: {
                    args: Prisma.QuestionImportSourcesUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$QuestionImportSourcesPayload>;
                };
                aggregate: {
                    args: Prisma.QuestionImportSourcesAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateQuestionImportSources>;
                };
                groupBy: {
                    args: Prisma.QuestionImportSourcesGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.QuestionImportSourcesGroupByOutputType>[];
                };
                count: {
                    args: Prisma.QuestionImportSourcesCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.QuestionImportSourcesCountAggregateOutputType> | number;
                };
            };
        };
        SelectionRules: {
            payload: Prisma.$SelectionRulesPayload<ExtArgs>;
            fields: Prisma.SelectionRulesFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.SelectionRulesFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SelectionRulesPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.SelectionRulesFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SelectionRulesPayload>;
                };
                findFirst: {
                    args: Prisma.SelectionRulesFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SelectionRulesPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.SelectionRulesFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SelectionRulesPayload>;
                };
                findMany: {
                    args: Prisma.SelectionRulesFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SelectionRulesPayload>[];
                };
                create: {
                    args: Prisma.SelectionRulesCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SelectionRulesPayload>;
                };
                createMany: {
                    args: Prisma.SelectionRulesCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.SelectionRulesCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SelectionRulesPayload>[];
                };
                delete: {
                    args: Prisma.SelectionRulesDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SelectionRulesPayload>;
                };
                update: {
                    args: Prisma.SelectionRulesUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SelectionRulesPayload>;
                };
                deleteMany: {
                    args: Prisma.SelectionRulesDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.SelectionRulesUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.SelectionRulesUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SelectionRulesPayload>[];
                };
                upsert: {
                    args: Prisma.SelectionRulesUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SelectionRulesPayload>;
                };
                aggregate: {
                    args: Prisma.SelectionRulesAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateSelectionRules>;
                };
                groupBy: {
                    args: Prisma.SelectionRulesGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.SelectionRulesGroupByOutputType>[];
                };
                count: {
                    args: Prisma.SelectionRulesCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.SelectionRulesCountAggregateOutputType> | number;
                };
            };
        };
        SelectionRuleItems: {
            payload: Prisma.$SelectionRuleItemsPayload<ExtArgs>;
            fields: Prisma.SelectionRuleItemsFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.SelectionRuleItemsFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SelectionRuleItemsPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.SelectionRuleItemsFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SelectionRuleItemsPayload>;
                };
                findFirst: {
                    args: Prisma.SelectionRuleItemsFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SelectionRuleItemsPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.SelectionRuleItemsFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SelectionRuleItemsPayload>;
                };
                findMany: {
                    args: Prisma.SelectionRuleItemsFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SelectionRuleItemsPayload>[];
                };
                create: {
                    args: Prisma.SelectionRuleItemsCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SelectionRuleItemsPayload>;
                };
                createMany: {
                    args: Prisma.SelectionRuleItemsCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.SelectionRuleItemsCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SelectionRuleItemsPayload>[];
                };
                delete: {
                    args: Prisma.SelectionRuleItemsDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SelectionRuleItemsPayload>;
                };
                update: {
                    args: Prisma.SelectionRuleItemsUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SelectionRuleItemsPayload>;
                };
                deleteMany: {
                    args: Prisma.SelectionRuleItemsDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.SelectionRuleItemsUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.SelectionRuleItemsUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SelectionRuleItemsPayload>[];
                };
                upsert: {
                    args: Prisma.SelectionRuleItemsUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SelectionRuleItemsPayload>;
                };
                aggregate: {
                    args: Prisma.SelectionRuleItemsAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateSelectionRuleItems>;
                };
                groupBy: {
                    args: Prisma.SelectionRuleItemsGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.SelectionRuleItemsGroupByOutputType>[];
                };
                count: {
                    args: Prisma.SelectionRuleItemsCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.SelectionRuleItemsCountAggregateOutputType> | number;
                };
            };
        };
        ExamCampaigns: {
            payload: Prisma.$ExamCampaignsPayload<ExtArgs>;
            fields: Prisma.ExamCampaignsFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.ExamCampaignsFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ExamCampaignsPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.ExamCampaignsFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ExamCampaignsPayload>;
                };
                findFirst: {
                    args: Prisma.ExamCampaignsFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ExamCampaignsPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.ExamCampaignsFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ExamCampaignsPayload>;
                };
                findMany: {
                    args: Prisma.ExamCampaignsFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ExamCampaignsPayload>[];
                };
                create: {
                    args: Prisma.ExamCampaignsCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ExamCampaignsPayload>;
                };
                createMany: {
                    args: Prisma.ExamCampaignsCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.ExamCampaignsCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ExamCampaignsPayload>[];
                };
                delete: {
                    args: Prisma.ExamCampaignsDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ExamCampaignsPayload>;
                };
                update: {
                    args: Prisma.ExamCampaignsUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ExamCampaignsPayload>;
                };
                deleteMany: {
                    args: Prisma.ExamCampaignsDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.ExamCampaignsUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.ExamCampaignsUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ExamCampaignsPayload>[];
                };
                upsert: {
                    args: Prisma.ExamCampaignsUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ExamCampaignsPayload>;
                };
                aggregate: {
                    args: Prisma.ExamCampaignsAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateExamCampaigns>;
                };
                groupBy: {
                    args: Prisma.ExamCampaignsGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.ExamCampaignsGroupByOutputType>[];
                };
                count: {
                    args: Prisma.ExamCampaignsCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.ExamCampaignsCountAggregateOutputType> | number;
                };
            };
        };
        CampaignSubjects: {
            payload: Prisma.$CampaignSubjectsPayload<ExtArgs>;
            fields: Prisma.CampaignSubjectsFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.CampaignSubjectsFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CampaignSubjectsPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.CampaignSubjectsFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CampaignSubjectsPayload>;
                };
                findFirst: {
                    args: Prisma.CampaignSubjectsFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CampaignSubjectsPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.CampaignSubjectsFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CampaignSubjectsPayload>;
                };
                findMany: {
                    args: Prisma.CampaignSubjectsFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CampaignSubjectsPayload>[];
                };
                create: {
                    args: Prisma.CampaignSubjectsCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CampaignSubjectsPayload>;
                };
                createMany: {
                    args: Prisma.CampaignSubjectsCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.CampaignSubjectsCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CampaignSubjectsPayload>[];
                };
                delete: {
                    args: Prisma.CampaignSubjectsDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CampaignSubjectsPayload>;
                };
                update: {
                    args: Prisma.CampaignSubjectsUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CampaignSubjectsPayload>;
                };
                deleteMany: {
                    args: Prisma.CampaignSubjectsDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.CampaignSubjectsUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.CampaignSubjectsUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CampaignSubjectsPayload>[];
                };
                upsert: {
                    args: Prisma.CampaignSubjectsUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CampaignSubjectsPayload>;
                };
                aggregate: {
                    args: Prisma.CampaignSubjectsAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateCampaignSubjects>;
                };
                groupBy: {
                    args: Prisma.CampaignSubjectsGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.CampaignSubjectsGroupByOutputType>[];
                };
                count: {
                    args: Prisma.CampaignSubjectsCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.CampaignSubjectsCountAggregateOutputType> | number;
                };
            };
        };
        ExamSessions: {
            payload: Prisma.$ExamSessionsPayload<ExtArgs>;
            fields: Prisma.ExamSessionsFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.ExamSessionsFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ExamSessionsPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.ExamSessionsFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ExamSessionsPayload>;
                };
                findFirst: {
                    args: Prisma.ExamSessionsFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ExamSessionsPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.ExamSessionsFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ExamSessionsPayload>;
                };
                findMany: {
                    args: Prisma.ExamSessionsFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ExamSessionsPayload>[];
                };
                create: {
                    args: Prisma.ExamSessionsCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ExamSessionsPayload>;
                };
                createMany: {
                    args: Prisma.ExamSessionsCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.ExamSessionsCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ExamSessionsPayload>[];
                };
                delete: {
                    args: Prisma.ExamSessionsDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ExamSessionsPayload>;
                };
                update: {
                    args: Prisma.ExamSessionsUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ExamSessionsPayload>;
                };
                deleteMany: {
                    args: Prisma.ExamSessionsDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.ExamSessionsUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.ExamSessionsUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ExamSessionsPayload>[];
                };
                upsert: {
                    args: Prisma.ExamSessionsUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ExamSessionsPayload>;
                };
                aggregate: {
                    args: Prisma.ExamSessionsAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateExamSessions>;
                };
                groupBy: {
                    args: Prisma.ExamSessionsGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.ExamSessionsGroupByOutputType>[];
                };
                count: {
                    args: Prisma.ExamSessionsCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.ExamSessionsCountAggregateOutputType> | number;
                };
            };
        };
        SessionSubjects: {
            payload: Prisma.$SessionSubjectsPayload<ExtArgs>;
            fields: Prisma.SessionSubjectsFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.SessionSubjectsFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SessionSubjectsPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.SessionSubjectsFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SessionSubjectsPayload>;
                };
                findFirst: {
                    args: Prisma.SessionSubjectsFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SessionSubjectsPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.SessionSubjectsFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SessionSubjectsPayload>;
                };
                findMany: {
                    args: Prisma.SessionSubjectsFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SessionSubjectsPayload>[];
                };
                create: {
                    args: Prisma.SessionSubjectsCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SessionSubjectsPayload>;
                };
                createMany: {
                    args: Prisma.SessionSubjectsCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.SessionSubjectsCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SessionSubjectsPayload>[];
                };
                delete: {
                    args: Prisma.SessionSubjectsDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SessionSubjectsPayload>;
                };
                update: {
                    args: Prisma.SessionSubjectsUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SessionSubjectsPayload>;
                };
                deleteMany: {
                    args: Prisma.SessionSubjectsDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.SessionSubjectsUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.SessionSubjectsUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SessionSubjectsPayload>[];
                };
                upsert: {
                    args: Prisma.SessionSubjectsUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SessionSubjectsPayload>;
                };
                aggregate: {
                    args: Prisma.SessionSubjectsAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateSessionSubjects>;
                };
                groupBy: {
                    args: Prisma.SessionSubjectsGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.SessionSubjectsGroupByOutputType>[];
                };
                count: {
                    args: Prisma.SessionSubjectsCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.SessionSubjectsCountAggregateOutputType> | number;
                };
            };
        };
        ExamPapers: {
            payload: Prisma.$ExamPapersPayload<ExtArgs>;
            fields: Prisma.ExamPapersFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.ExamPapersFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ExamPapersPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.ExamPapersFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ExamPapersPayload>;
                };
                findFirst: {
                    args: Prisma.ExamPapersFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ExamPapersPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.ExamPapersFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ExamPapersPayload>;
                };
                findMany: {
                    args: Prisma.ExamPapersFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ExamPapersPayload>[];
                };
                create: {
                    args: Prisma.ExamPapersCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ExamPapersPayload>;
                };
                createMany: {
                    args: Prisma.ExamPapersCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.ExamPapersCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ExamPapersPayload>[];
                };
                delete: {
                    args: Prisma.ExamPapersDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ExamPapersPayload>;
                };
                update: {
                    args: Prisma.ExamPapersUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ExamPapersPayload>;
                };
                deleteMany: {
                    args: Prisma.ExamPapersDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.ExamPapersUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.ExamPapersUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ExamPapersPayload>[];
                };
                upsert: {
                    args: Prisma.ExamPapersUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ExamPapersPayload>;
                };
                aggregate: {
                    args: Prisma.ExamPapersAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateExamPapers>;
                };
                groupBy: {
                    args: Prisma.ExamPapersGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.ExamPapersGroupByOutputType>[];
                };
                count: {
                    args: Prisma.ExamPapersCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.ExamPapersCountAggregateOutputType> | number;
                };
            };
        };
        PaperQuestions: {
            payload: Prisma.$PaperQuestionsPayload<ExtArgs>;
            fields: Prisma.PaperQuestionsFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.PaperQuestionsFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PaperQuestionsPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.PaperQuestionsFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PaperQuestionsPayload>;
                };
                findFirst: {
                    args: Prisma.PaperQuestionsFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PaperQuestionsPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.PaperQuestionsFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PaperQuestionsPayload>;
                };
                findMany: {
                    args: Prisma.PaperQuestionsFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PaperQuestionsPayload>[];
                };
                create: {
                    args: Prisma.PaperQuestionsCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PaperQuestionsPayload>;
                };
                createMany: {
                    args: Prisma.PaperQuestionsCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.PaperQuestionsCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PaperQuestionsPayload>[];
                };
                delete: {
                    args: Prisma.PaperQuestionsDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PaperQuestionsPayload>;
                };
                update: {
                    args: Prisma.PaperQuestionsUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PaperQuestionsPayload>;
                };
                deleteMany: {
                    args: Prisma.PaperQuestionsDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.PaperQuestionsUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.PaperQuestionsUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PaperQuestionsPayload>[];
                };
                upsert: {
                    args: Prisma.PaperQuestionsUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PaperQuestionsPayload>;
                };
                aggregate: {
                    args: Prisma.PaperQuestionsAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregatePaperQuestions>;
                };
                groupBy: {
                    args: Prisma.PaperQuestionsGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.PaperQuestionsGroupByOutputType>[];
                };
                count: {
                    args: Prisma.PaperQuestionsCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.PaperQuestionsCountAggregateOutputType> | number;
                };
            };
        };
        ExamRooms: {
            payload: Prisma.$ExamRoomsPayload<ExtArgs>;
            fields: Prisma.ExamRoomsFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.ExamRoomsFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ExamRoomsPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.ExamRoomsFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ExamRoomsPayload>;
                };
                findFirst: {
                    args: Prisma.ExamRoomsFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ExamRoomsPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.ExamRoomsFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ExamRoomsPayload>;
                };
                findMany: {
                    args: Prisma.ExamRoomsFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ExamRoomsPayload>[];
                };
                create: {
                    args: Prisma.ExamRoomsCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ExamRoomsPayload>;
                };
                createMany: {
                    args: Prisma.ExamRoomsCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.ExamRoomsCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ExamRoomsPayload>[];
                };
                delete: {
                    args: Prisma.ExamRoomsDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ExamRoomsPayload>;
                };
                update: {
                    args: Prisma.ExamRoomsUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ExamRoomsPayload>;
                };
                deleteMany: {
                    args: Prisma.ExamRoomsDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.ExamRoomsUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.ExamRoomsUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ExamRoomsPayload>[];
                };
                upsert: {
                    args: Prisma.ExamRoomsUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ExamRoomsPayload>;
                };
                aggregate: {
                    args: Prisma.ExamRoomsAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateExamRooms>;
                };
                groupBy: {
                    args: Prisma.ExamRoomsGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.ExamRoomsGroupByOutputType>[];
                };
                count: {
                    args: Prisma.ExamRoomsCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.ExamRoomsCountAggregateOutputType> | number;
                };
            };
        };
        SessionRooms: {
            payload: Prisma.$SessionRoomsPayload<ExtArgs>;
            fields: Prisma.SessionRoomsFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.SessionRoomsFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SessionRoomsPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.SessionRoomsFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SessionRoomsPayload>;
                };
                findFirst: {
                    args: Prisma.SessionRoomsFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SessionRoomsPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.SessionRoomsFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SessionRoomsPayload>;
                };
                findMany: {
                    args: Prisma.SessionRoomsFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SessionRoomsPayload>[];
                };
                create: {
                    args: Prisma.SessionRoomsCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SessionRoomsPayload>;
                };
                createMany: {
                    args: Prisma.SessionRoomsCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.SessionRoomsCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SessionRoomsPayload>[];
                };
                delete: {
                    args: Prisma.SessionRoomsDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SessionRoomsPayload>;
                };
                update: {
                    args: Prisma.SessionRoomsUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SessionRoomsPayload>;
                };
                deleteMany: {
                    args: Prisma.SessionRoomsDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.SessionRoomsUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.SessionRoomsUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SessionRoomsPayload>[];
                };
                upsert: {
                    args: Prisma.SessionRoomsUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SessionRoomsPayload>;
                };
                aggregate: {
                    args: Prisma.SessionRoomsAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateSessionRooms>;
                };
                groupBy: {
                    args: Prisma.SessionRoomsGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.SessionRoomsGroupByOutputType>[];
                };
                count: {
                    args: Prisma.SessionRoomsCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.SessionRoomsCountAggregateOutputType> | number;
                };
            };
        };
        RoomProctors: {
            payload: Prisma.$RoomProctorsPayload<ExtArgs>;
            fields: Prisma.RoomProctorsFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.RoomProctorsFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RoomProctorsPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.RoomProctorsFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RoomProctorsPayload>;
                };
                findFirst: {
                    args: Prisma.RoomProctorsFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RoomProctorsPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.RoomProctorsFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RoomProctorsPayload>;
                };
                findMany: {
                    args: Prisma.RoomProctorsFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RoomProctorsPayload>[];
                };
                create: {
                    args: Prisma.RoomProctorsCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RoomProctorsPayload>;
                };
                createMany: {
                    args: Prisma.RoomProctorsCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.RoomProctorsCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RoomProctorsPayload>[];
                };
                delete: {
                    args: Prisma.RoomProctorsDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RoomProctorsPayload>;
                };
                update: {
                    args: Prisma.RoomProctorsUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RoomProctorsPayload>;
                };
                deleteMany: {
                    args: Prisma.RoomProctorsDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.RoomProctorsUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.RoomProctorsUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RoomProctorsPayload>[];
                };
                upsert: {
                    args: Prisma.RoomProctorsUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RoomProctorsPayload>;
                };
                aggregate: {
                    args: Prisma.RoomProctorsAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateRoomProctors>;
                };
                groupBy: {
                    args: Prisma.RoomProctorsGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.RoomProctorsGroupByOutputType>[];
                };
                count: {
                    args: Prisma.RoomProctorsCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.RoomProctorsCountAggregateOutputType> | number;
                };
            };
        };
        ExamRegistrations: {
            payload: Prisma.$ExamRegistrationsPayload<ExtArgs>;
            fields: Prisma.ExamRegistrationsFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.ExamRegistrationsFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ExamRegistrationsPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.ExamRegistrationsFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ExamRegistrationsPayload>;
                };
                findFirst: {
                    args: Prisma.ExamRegistrationsFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ExamRegistrationsPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.ExamRegistrationsFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ExamRegistrationsPayload>;
                };
                findMany: {
                    args: Prisma.ExamRegistrationsFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ExamRegistrationsPayload>[];
                };
                create: {
                    args: Prisma.ExamRegistrationsCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ExamRegistrationsPayload>;
                };
                createMany: {
                    args: Prisma.ExamRegistrationsCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.ExamRegistrationsCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ExamRegistrationsPayload>[];
                };
                delete: {
                    args: Prisma.ExamRegistrationsDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ExamRegistrationsPayload>;
                };
                update: {
                    args: Prisma.ExamRegistrationsUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ExamRegistrationsPayload>;
                };
                deleteMany: {
                    args: Prisma.ExamRegistrationsDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.ExamRegistrationsUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.ExamRegistrationsUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ExamRegistrationsPayload>[];
                };
                upsert: {
                    args: Prisma.ExamRegistrationsUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ExamRegistrationsPayload>;
                };
                aggregate: {
                    args: Prisma.ExamRegistrationsAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateExamRegistrations>;
                };
                groupBy: {
                    args: Prisma.ExamRegistrationsGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.ExamRegistrationsGroupByOutputType>[];
                };
                count: {
                    args: Prisma.ExamRegistrationsCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.ExamRegistrationsCountAggregateOutputType> | number;
                };
            };
        };
        ExamAttempts: {
            payload: Prisma.$ExamAttemptsPayload<ExtArgs>;
            fields: Prisma.ExamAttemptsFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.ExamAttemptsFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ExamAttemptsPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.ExamAttemptsFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ExamAttemptsPayload>;
                };
                findFirst: {
                    args: Prisma.ExamAttemptsFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ExamAttemptsPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.ExamAttemptsFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ExamAttemptsPayload>;
                };
                findMany: {
                    args: Prisma.ExamAttemptsFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ExamAttemptsPayload>[];
                };
                create: {
                    args: Prisma.ExamAttemptsCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ExamAttemptsPayload>;
                };
                createMany: {
                    args: Prisma.ExamAttemptsCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.ExamAttemptsCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ExamAttemptsPayload>[];
                };
                delete: {
                    args: Prisma.ExamAttemptsDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ExamAttemptsPayload>;
                };
                update: {
                    args: Prisma.ExamAttemptsUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ExamAttemptsPayload>;
                };
                deleteMany: {
                    args: Prisma.ExamAttemptsDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.ExamAttemptsUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.ExamAttemptsUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ExamAttemptsPayload>[];
                };
                upsert: {
                    args: Prisma.ExamAttemptsUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ExamAttemptsPayload>;
                };
                aggregate: {
                    args: Prisma.ExamAttemptsAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateExamAttempts>;
                };
                groupBy: {
                    args: Prisma.ExamAttemptsGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.ExamAttemptsGroupByOutputType>[];
                };
                count: {
                    args: Prisma.ExamAttemptsCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.ExamAttemptsCountAggregateOutputType> | number;
                };
            };
        };
        AttemptQuestions: {
            payload: Prisma.$AttemptQuestionsPayload<ExtArgs>;
            fields: Prisma.AttemptQuestionsFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.AttemptQuestionsFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AttemptQuestionsPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.AttemptQuestionsFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AttemptQuestionsPayload>;
                };
                findFirst: {
                    args: Prisma.AttemptQuestionsFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AttemptQuestionsPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.AttemptQuestionsFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AttemptQuestionsPayload>;
                };
                findMany: {
                    args: Prisma.AttemptQuestionsFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AttemptQuestionsPayload>[];
                };
                create: {
                    args: Prisma.AttemptQuestionsCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AttemptQuestionsPayload>;
                };
                createMany: {
                    args: Prisma.AttemptQuestionsCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.AttemptQuestionsCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AttemptQuestionsPayload>[];
                };
                delete: {
                    args: Prisma.AttemptQuestionsDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AttemptQuestionsPayload>;
                };
                update: {
                    args: Prisma.AttemptQuestionsUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AttemptQuestionsPayload>;
                };
                deleteMany: {
                    args: Prisma.AttemptQuestionsDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.AttemptQuestionsUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.AttemptQuestionsUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AttemptQuestionsPayload>[];
                };
                upsert: {
                    args: Prisma.AttemptQuestionsUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AttemptQuestionsPayload>;
                };
                aggregate: {
                    args: Prisma.AttemptQuestionsAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateAttemptQuestions>;
                };
                groupBy: {
                    args: Prisma.AttemptQuestionsGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AttemptQuestionsGroupByOutputType>[];
                };
                count: {
                    args: Prisma.AttemptQuestionsCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AttemptQuestionsCountAggregateOutputType> | number;
                };
            };
        };
        AttemptAnswers: {
            payload: Prisma.$AttemptAnswersPayload<ExtArgs>;
            fields: Prisma.AttemptAnswersFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.AttemptAnswersFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AttemptAnswersPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.AttemptAnswersFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AttemptAnswersPayload>;
                };
                findFirst: {
                    args: Prisma.AttemptAnswersFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AttemptAnswersPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.AttemptAnswersFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AttemptAnswersPayload>;
                };
                findMany: {
                    args: Prisma.AttemptAnswersFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AttemptAnswersPayload>[];
                };
                create: {
                    args: Prisma.AttemptAnswersCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AttemptAnswersPayload>;
                };
                createMany: {
                    args: Prisma.AttemptAnswersCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.AttemptAnswersCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AttemptAnswersPayload>[];
                };
                delete: {
                    args: Prisma.AttemptAnswersDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AttemptAnswersPayload>;
                };
                update: {
                    args: Prisma.AttemptAnswersUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AttemptAnswersPayload>;
                };
                deleteMany: {
                    args: Prisma.AttemptAnswersDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.AttemptAnswersUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.AttemptAnswersUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AttemptAnswersPayload>[];
                };
                upsert: {
                    args: Prisma.AttemptAnswersUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AttemptAnswersPayload>;
                };
                aggregate: {
                    args: Prisma.AttemptAnswersAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateAttemptAnswers>;
                };
                groupBy: {
                    args: Prisma.AttemptAnswersGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AttemptAnswersGroupByOutputType>[];
                };
                count: {
                    args: Prisma.AttemptAnswersCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AttemptAnswersCountAggregateOutputType> | number;
                };
            };
        };
        AttemptAnswerOptions: {
            payload: Prisma.$AttemptAnswerOptionsPayload<ExtArgs>;
            fields: Prisma.AttemptAnswerOptionsFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.AttemptAnswerOptionsFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AttemptAnswerOptionsPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.AttemptAnswerOptionsFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AttemptAnswerOptionsPayload>;
                };
                findFirst: {
                    args: Prisma.AttemptAnswerOptionsFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AttemptAnswerOptionsPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.AttemptAnswerOptionsFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AttemptAnswerOptionsPayload>;
                };
                findMany: {
                    args: Prisma.AttemptAnswerOptionsFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AttemptAnswerOptionsPayload>[];
                };
                create: {
                    args: Prisma.AttemptAnswerOptionsCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AttemptAnswerOptionsPayload>;
                };
                createMany: {
                    args: Prisma.AttemptAnswerOptionsCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.AttemptAnswerOptionsCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AttemptAnswerOptionsPayload>[];
                };
                delete: {
                    args: Prisma.AttemptAnswerOptionsDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AttemptAnswerOptionsPayload>;
                };
                update: {
                    args: Prisma.AttemptAnswerOptionsUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AttemptAnswerOptionsPayload>;
                };
                deleteMany: {
                    args: Prisma.AttemptAnswerOptionsDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.AttemptAnswerOptionsUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.AttemptAnswerOptionsUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AttemptAnswerOptionsPayload>[];
                };
                upsert: {
                    args: Prisma.AttemptAnswerOptionsUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AttemptAnswerOptionsPayload>;
                };
                aggregate: {
                    args: Prisma.AttemptAnswerOptionsAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateAttemptAnswerOptions>;
                };
                groupBy: {
                    args: Prisma.AttemptAnswerOptionsGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AttemptAnswerOptionsGroupByOutputType>[];
                };
                count: {
                    args: Prisma.AttemptAnswerOptionsCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AttemptAnswerOptionsCountAggregateOutputType> | number;
                };
            };
        };
        AttemptEvents: {
            payload: Prisma.$AttemptEventsPayload<ExtArgs>;
            fields: Prisma.AttemptEventsFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.AttemptEventsFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AttemptEventsPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.AttemptEventsFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AttemptEventsPayload>;
                };
                findFirst: {
                    args: Prisma.AttemptEventsFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AttemptEventsPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.AttemptEventsFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AttemptEventsPayload>;
                };
                findMany: {
                    args: Prisma.AttemptEventsFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AttemptEventsPayload>[];
                };
                create: {
                    args: Prisma.AttemptEventsCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AttemptEventsPayload>;
                };
                createMany: {
                    args: Prisma.AttemptEventsCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.AttemptEventsCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AttemptEventsPayload>[];
                };
                delete: {
                    args: Prisma.AttemptEventsDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AttemptEventsPayload>;
                };
                update: {
                    args: Prisma.AttemptEventsUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AttemptEventsPayload>;
                };
                deleteMany: {
                    args: Prisma.AttemptEventsDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.AttemptEventsUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.AttemptEventsUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AttemptEventsPayload>[];
                };
                upsert: {
                    args: Prisma.AttemptEventsUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AttemptEventsPayload>;
                };
                aggregate: {
                    args: Prisma.AttemptEventsAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateAttemptEvents>;
                };
                groupBy: {
                    args: Prisma.AttemptEventsGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AttemptEventsGroupByOutputType>[];
                };
                count: {
                    args: Prisma.AttemptEventsCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AttemptEventsCountAggregateOutputType> | number;
                };
            };
        };
        RoomEvents: {
            payload: Prisma.$RoomEventsPayload<ExtArgs>;
            fields: Prisma.RoomEventsFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.RoomEventsFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RoomEventsPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.RoomEventsFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RoomEventsPayload>;
                };
                findFirst: {
                    args: Prisma.RoomEventsFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RoomEventsPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.RoomEventsFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RoomEventsPayload>;
                };
                findMany: {
                    args: Prisma.RoomEventsFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RoomEventsPayload>[];
                };
                create: {
                    args: Prisma.RoomEventsCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RoomEventsPayload>;
                };
                createMany: {
                    args: Prisma.RoomEventsCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.RoomEventsCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RoomEventsPayload>[];
                };
                delete: {
                    args: Prisma.RoomEventsDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RoomEventsPayload>;
                };
                update: {
                    args: Prisma.RoomEventsUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RoomEventsPayload>;
                };
                deleteMany: {
                    args: Prisma.RoomEventsDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.RoomEventsUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.RoomEventsUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RoomEventsPayload>[];
                };
                upsert: {
                    args: Prisma.RoomEventsUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RoomEventsPayload>;
                };
                aggregate: {
                    args: Prisma.RoomEventsAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateRoomEvents>;
                };
                groupBy: {
                    args: Prisma.RoomEventsGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.RoomEventsGroupByOutputType>[];
                };
                count: {
                    args: Prisma.RoomEventsCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.RoomEventsCountAggregateOutputType> | number;
                };
            };
        };
        TimeAdjustmentRequests: {
            payload: Prisma.$TimeAdjustmentRequestsPayload<ExtArgs>;
            fields: Prisma.TimeAdjustmentRequestsFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.TimeAdjustmentRequestsFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TimeAdjustmentRequestsPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.TimeAdjustmentRequestsFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TimeAdjustmentRequestsPayload>;
                };
                findFirst: {
                    args: Prisma.TimeAdjustmentRequestsFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TimeAdjustmentRequestsPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.TimeAdjustmentRequestsFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TimeAdjustmentRequestsPayload>;
                };
                findMany: {
                    args: Prisma.TimeAdjustmentRequestsFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TimeAdjustmentRequestsPayload>[];
                };
                create: {
                    args: Prisma.TimeAdjustmentRequestsCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TimeAdjustmentRequestsPayload>;
                };
                createMany: {
                    args: Prisma.TimeAdjustmentRequestsCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.TimeAdjustmentRequestsCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TimeAdjustmentRequestsPayload>[];
                };
                delete: {
                    args: Prisma.TimeAdjustmentRequestsDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TimeAdjustmentRequestsPayload>;
                };
                update: {
                    args: Prisma.TimeAdjustmentRequestsUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TimeAdjustmentRequestsPayload>;
                };
                deleteMany: {
                    args: Prisma.TimeAdjustmentRequestsDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.TimeAdjustmentRequestsUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.TimeAdjustmentRequestsUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TimeAdjustmentRequestsPayload>[];
                };
                upsert: {
                    args: Prisma.TimeAdjustmentRequestsUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TimeAdjustmentRequestsPayload>;
                };
                aggregate: {
                    args: Prisma.TimeAdjustmentRequestsAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateTimeAdjustmentRequests>;
                };
                groupBy: {
                    args: Prisma.TimeAdjustmentRequestsGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.TimeAdjustmentRequestsGroupByOutputType>[];
                };
                count: {
                    args: Prisma.TimeAdjustmentRequestsCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.TimeAdjustmentRequestsCountAggregateOutputType> | number;
                };
            };
        };
        GradingAssignments: {
            payload: Prisma.$GradingAssignmentsPayload<ExtArgs>;
            fields: Prisma.GradingAssignmentsFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.GradingAssignmentsFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$GradingAssignmentsPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.GradingAssignmentsFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$GradingAssignmentsPayload>;
                };
                findFirst: {
                    args: Prisma.GradingAssignmentsFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$GradingAssignmentsPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.GradingAssignmentsFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$GradingAssignmentsPayload>;
                };
                findMany: {
                    args: Prisma.GradingAssignmentsFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$GradingAssignmentsPayload>[];
                };
                create: {
                    args: Prisma.GradingAssignmentsCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$GradingAssignmentsPayload>;
                };
                createMany: {
                    args: Prisma.GradingAssignmentsCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.GradingAssignmentsCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$GradingAssignmentsPayload>[];
                };
                delete: {
                    args: Prisma.GradingAssignmentsDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$GradingAssignmentsPayload>;
                };
                update: {
                    args: Prisma.GradingAssignmentsUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$GradingAssignmentsPayload>;
                };
                deleteMany: {
                    args: Prisma.GradingAssignmentsDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.GradingAssignmentsUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.GradingAssignmentsUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$GradingAssignmentsPayload>[];
                };
                upsert: {
                    args: Prisma.GradingAssignmentsUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$GradingAssignmentsPayload>;
                };
                aggregate: {
                    args: Prisma.GradingAssignmentsAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateGradingAssignments>;
                };
                groupBy: {
                    args: Prisma.GradingAssignmentsGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.GradingAssignmentsGroupByOutputType>[];
                };
                count: {
                    args: Prisma.GradingAssignmentsCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.GradingAssignmentsCountAggregateOutputType> | number;
                };
            };
        };
        EssayGrades: {
            payload: Prisma.$EssayGradesPayload<ExtArgs>;
            fields: Prisma.EssayGradesFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.EssayGradesFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EssayGradesPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.EssayGradesFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EssayGradesPayload>;
                };
                findFirst: {
                    args: Prisma.EssayGradesFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EssayGradesPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.EssayGradesFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EssayGradesPayload>;
                };
                findMany: {
                    args: Prisma.EssayGradesFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EssayGradesPayload>[];
                };
                create: {
                    args: Prisma.EssayGradesCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EssayGradesPayload>;
                };
                createMany: {
                    args: Prisma.EssayGradesCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.EssayGradesCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EssayGradesPayload>[];
                };
                delete: {
                    args: Prisma.EssayGradesDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EssayGradesPayload>;
                };
                update: {
                    args: Prisma.EssayGradesUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EssayGradesPayload>;
                };
                deleteMany: {
                    args: Prisma.EssayGradesDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.EssayGradesUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.EssayGradesUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EssayGradesPayload>[];
                };
                upsert: {
                    args: Prisma.EssayGradesUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EssayGradesPayload>;
                };
                aggregate: {
                    args: Prisma.EssayGradesAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateEssayGrades>;
                };
                groupBy: {
                    args: Prisma.EssayGradesGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.EssayGradesGroupByOutputType>[];
                };
                count: {
                    args: Prisma.EssayGradesCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.EssayGradesCountAggregateOutputType> | number;
                };
            };
        };
        GradingReviews: {
            payload: Prisma.$GradingReviewsPayload<ExtArgs>;
            fields: Prisma.GradingReviewsFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.GradingReviewsFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$GradingReviewsPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.GradingReviewsFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$GradingReviewsPayload>;
                };
                findFirst: {
                    args: Prisma.GradingReviewsFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$GradingReviewsPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.GradingReviewsFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$GradingReviewsPayload>;
                };
                findMany: {
                    args: Prisma.GradingReviewsFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$GradingReviewsPayload>[];
                };
                create: {
                    args: Prisma.GradingReviewsCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$GradingReviewsPayload>;
                };
                createMany: {
                    args: Prisma.GradingReviewsCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.GradingReviewsCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$GradingReviewsPayload>[];
                };
                delete: {
                    args: Prisma.GradingReviewsDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$GradingReviewsPayload>;
                };
                update: {
                    args: Prisma.GradingReviewsUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$GradingReviewsPayload>;
                };
                deleteMany: {
                    args: Prisma.GradingReviewsDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.GradingReviewsUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.GradingReviewsUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$GradingReviewsPayload>[];
                };
                upsert: {
                    args: Prisma.GradingReviewsUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$GradingReviewsPayload>;
                };
                aggregate: {
                    args: Prisma.GradingReviewsAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateGradingReviews>;
                };
                groupBy: {
                    args: Prisma.GradingReviewsGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.GradingReviewsGroupByOutputType>[];
                };
                count: {
                    args: Prisma.GradingReviewsCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.GradingReviewsCountAggregateOutputType> | number;
                };
            };
        };
        ExamResults: {
            payload: Prisma.$ExamResultsPayload<ExtArgs>;
            fields: Prisma.ExamResultsFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.ExamResultsFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ExamResultsPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.ExamResultsFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ExamResultsPayload>;
                };
                findFirst: {
                    args: Prisma.ExamResultsFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ExamResultsPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.ExamResultsFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ExamResultsPayload>;
                };
                findMany: {
                    args: Prisma.ExamResultsFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ExamResultsPayload>[];
                };
                create: {
                    args: Prisma.ExamResultsCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ExamResultsPayload>;
                };
                createMany: {
                    args: Prisma.ExamResultsCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.ExamResultsCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ExamResultsPayload>[];
                };
                delete: {
                    args: Prisma.ExamResultsDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ExamResultsPayload>;
                };
                update: {
                    args: Prisma.ExamResultsUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ExamResultsPayload>;
                };
                deleteMany: {
                    args: Prisma.ExamResultsDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.ExamResultsUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.ExamResultsUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ExamResultsPayload>[];
                };
                upsert: {
                    args: Prisma.ExamResultsUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ExamResultsPayload>;
                };
                aggregate: {
                    args: Prisma.ExamResultsAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateExamResults>;
                };
                groupBy: {
                    args: Prisma.ExamResultsGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.ExamResultsGroupByOutputType>[];
                };
                count: {
                    args: Prisma.ExamResultsCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.ExamResultsCountAggregateOutputType> | number;
                };
            };
        };
        ResultVersions: {
            payload: Prisma.$ResultVersionsPayload<ExtArgs>;
            fields: Prisma.ResultVersionsFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.ResultVersionsFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ResultVersionsPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.ResultVersionsFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ResultVersionsPayload>;
                };
                findFirst: {
                    args: Prisma.ResultVersionsFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ResultVersionsPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.ResultVersionsFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ResultVersionsPayload>;
                };
                findMany: {
                    args: Prisma.ResultVersionsFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ResultVersionsPayload>[];
                };
                create: {
                    args: Prisma.ResultVersionsCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ResultVersionsPayload>;
                };
                createMany: {
                    args: Prisma.ResultVersionsCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.ResultVersionsCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ResultVersionsPayload>[];
                };
                delete: {
                    args: Prisma.ResultVersionsDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ResultVersionsPayload>;
                };
                update: {
                    args: Prisma.ResultVersionsUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ResultVersionsPayload>;
                };
                deleteMany: {
                    args: Prisma.ResultVersionsDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.ResultVersionsUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.ResultVersionsUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ResultVersionsPayload>[];
                };
                upsert: {
                    args: Prisma.ResultVersionsUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ResultVersionsPayload>;
                };
                aggregate: {
                    args: Prisma.ResultVersionsAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateResultVersions>;
                };
                groupBy: {
                    args: Prisma.ResultVersionsGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.ResultVersionsGroupByOutputType>[];
                };
                count: {
                    args: Prisma.ResultVersionsCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.ResultVersionsCountAggregateOutputType> | number;
                };
            };
        };
    };
} & {
    other: {
        payload: any;
        operations: {
            $executeRaw: {
                args: [query: TemplateStringsArray | Sql, ...values: any[]];
                result: any;
            };
            $executeRawUnsafe: {
                args: [query: string, ...values: any[]];
                result: any;
            };
            $queryRaw: {
                args: [query: TemplateStringsArray | Sql, ...values: any[]];
                result: any;
            };
            $queryRawUnsafe: {
                args: [query: string, ...values: any[]];
                result: any;
            };
        };
    };
};
export declare const TransactionIsolationLevel: {
    readonly ReadUncommitted: "ReadUncommitted";
    readonly ReadCommitted: "ReadCommitted";
    readonly RepeatableRead: "RepeatableRead";
    readonly Serializable: "Serializable";
};
export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel];
export declare const UsersScalarFieldEnum: {
    readonly id: "id";
    readonly username: "username";
    readonly password_hash: "password_hash";
    readonly full_name: "full_name";
    readonly email: "email";
    readonly status: "status";
    readonly created_at: "created_at";
    readonly updated_at: "updated_at";
};
export type UsersScalarFieldEnum = (typeof UsersScalarFieldEnum)[keyof typeof UsersScalarFieldEnum];
export declare const RolesScalarFieldEnum: {
    readonly id: "id";
    readonly code: "code";
    readonly name: "name";
};
export type RolesScalarFieldEnum = (typeof RolesScalarFieldEnum)[keyof typeof RolesScalarFieldEnum];
export declare const UserRolesScalarFieldEnum: {
    readonly user_id: "user_id";
    readonly role_id: "role_id";
};
export type UserRolesScalarFieldEnum = (typeof UserRolesScalarFieldEnum)[keyof typeof UserRolesScalarFieldEnum];
export declare const AuthSessionsScalarFieldEnum: {
    readonly id: "id";
    readonly user_id: "user_id";
    readonly token_hash: "token_hash";
    readonly device_identifier: "device_identifier";
    readonly ip_address: "ip_address";
    readonly device_info: "device_info";
    readonly is_active: "is_active";
    readonly expires_at: "expires_at";
    readonly revoked_at: "revoked_at";
    readonly last_seen_at: "last_seen_at";
};
export type AuthSessionsScalarFieldEnum = (typeof AuthSessionsScalarFieldEnum)[keyof typeof AuthSessionsScalarFieldEnum];
export declare const AuditLogsScalarFieldEnum: {
    readonly id: "id";
    readonly actor_user_id: "actor_user_id";
    readonly action: "action";
    readonly entity_type: "entity_type";
    readonly entity_id: "entity_id";
    readonly before_data: "before_data";
    readonly after_data: "after_data";
    readonly reason: "reason";
    readonly created_at: "created_at";
};
export type AuditLogsScalarFieldEnum = (typeof AuditLogsScalarFieldEnum)[keyof typeof AuditLogsScalarFieldEnum];
export declare const FilesScalarFieldEnum: {
    readonly id: "id";
    readonly file_type: "file_type";
    readonly storage_key: "storage_key";
    readonly filename: "filename";
    readonly mime_type: "mime_type";
    readonly size_bytes: "size_bytes";
    readonly checksum: "checksum";
    readonly uploaded_by: "uploaded_by";
    readonly created_at: "created_at";
    readonly retention_status: "retention_status";
};
export type FilesScalarFieldEnum = (typeof FilesScalarFieldEnum)[keyof typeof FilesScalarFieldEnum];
export declare const ImportJobsScalarFieldEnum: {
    readonly id: "id";
    readonly type: "type";
    readonly file_id: "file_id";
    readonly parser_version: "parser_version";
    readonly status: "status";
    readonly total_count: "total_count";
    readonly success_count: "success_count";
    readonly error_count: "error_count";
    readonly created_by: "created_by";
    readonly accepted_at: "accepted_at";
};
export type ImportJobsScalarFieldEnum = (typeof ImportJobsScalarFieldEnum)[keyof typeof ImportJobsScalarFieldEnum];
export declare const ImportJobItemsScalarFieldEnum: {
    readonly id: "id";
    readonly import_job_id: "import_job_id";
    readonly source_position: "source_position";
    readonly raw_data: "raw_data";
    readonly status: "status";
    readonly target_id: "target_id";
    readonly error_detail: "error_detail";
};
export type ImportJobItemsScalarFieldEnum = (typeof ImportJobItemsScalarFieldEnum)[keyof typeof ImportJobItemsScalarFieldEnum];
export declare const FacultiesScalarFieldEnum: {
    readonly id: "id";
    readonly code: "code";
    readonly name: "name";
    readonly dean_user_id: "dean_user_id";
};
export type FacultiesScalarFieldEnum = (typeof FacultiesScalarFieldEnum)[keyof typeof FacultiesScalarFieldEnum];
export declare const ClassesScalarFieldEnum: {
    readonly id: "id";
    readonly faculty_id: "faculty_id";
    readonly code: "code";
    readonly name: "name";
};
export type ClassesScalarFieldEnum = (typeof ClassesScalarFieldEnum)[keyof typeof ClassesScalarFieldEnum];
export declare const StudentsScalarFieldEnum: {
    readonly id: "id";
    readonly user_id: "user_id";
    readonly student_code: "student_code";
    readonly class_id: "class_id";
};
export type StudentsScalarFieldEnum = (typeof StudentsScalarFieldEnum)[keyof typeof StudentsScalarFieldEnum];
export declare const LecturersScalarFieldEnum: {
    readonly id: "id";
    readonly user_id: "user_id";
    readonly lecturer_code: "lecturer_code";
    readonly faculty_id: "faculty_id";
};
export type LecturersScalarFieldEnum = (typeof LecturersScalarFieldEnum)[keyof typeof LecturersScalarFieldEnum];
export declare const LecturerClassesScalarFieldEnum: {
    readonly lecturer_id: "lecturer_id";
    readonly class_id: "class_id";
};
export type LecturerClassesScalarFieldEnum = (typeof LecturerClassesScalarFieldEnum)[keyof typeof LecturerClassesScalarFieldEnum];
export declare const SubjectsScalarFieldEnum: {
    readonly id: "id";
    readonly code: "code";
    readonly name: "name";
    readonly faculty_id: "faculty_id";
    readonly status: "status";
};
export type SubjectsScalarFieldEnum = (typeof SubjectsScalarFieldEnum)[keyof typeof SubjectsScalarFieldEnum];
export declare const KnowledgeUnitsScalarFieldEnum: {
    readonly id: "id";
    readonly subject_id: "subject_id";
    readonly parent_id: "parent_id";
    readonly code: "code";
    readonly name: "name";
};
export type KnowledgeUnitsScalarFieldEnum = (typeof KnowledgeUnitsScalarFieldEnum)[keyof typeof KnowledgeUnitsScalarFieldEnum];
export declare const QuestionPoolsScalarFieldEnum: {
    readonly id: "id";
    readonly subject_id: "subject_id";
    readonly name: "name";
    readonly status: "status";
};
export type QuestionPoolsScalarFieldEnum = (typeof QuestionPoolsScalarFieldEnum)[keyof typeof QuestionPoolsScalarFieldEnum];
export declare const QuestionsScalarFieldEnum: {
    readonly id: "id";
    readonly pool_id: "pool_id";
    readonly knowledge_unit_id: "knowledge_unit_id";
    readonly type: "type";
    readonly difficulty_level: "difficulty_level";
    readonly default_score: "default_score";
    readonly current_version: "current_version";
    readonly status: "status";
    readonly created_by: "created_by";
    readonly created_at: "created_at";
};
export type QuestionsScalarFieldEnum = (typeof QuestionsScalarFieldEnum)[keyof typeof QuestionsScalarFieldEnum];
export declare const QuestionVersionsScalarFieldEnum: {
    readonly id: "id";
    readonly question_id: "question_id";
    readonly version: "version";
    readonly content: "content";
    readonly options_snapshot: "options_snapshot";
    readonly rubric_snapshot: "rubric_snapshot";
    readonly created_at: "created_at";
};
export type QuestionVersionsScalarFieldEnum = (typeof QuestionVersionsScalarFieldEnum)[keyof typeof QuestionVersionsScalarFieldEnum];
export declare const QuestionImportSourcesScalarFieldEnum: {
    readonly id: "id";
    readonly question_id: "question_id";
    readonly import_job_id: "import_job_id";
    readonly fingerprint: "fingerprint";
    readonly source_identifier: "source_identifier";
};
export type QuestionImportSourcesScalarFieldEnum = (typeof QuestionImportSourcesScalarFieldEnum)[keyof typeof QuestionImportSourcesScalarFieldEnum];
export declare const SelectionRulesScalarFieldEnum: {
    readonly id: "id";
    readonly subject_id: "subject_id";
    readonly name: "name";
    readonly status: "status";
    readonly proposed_by: "proposed_by";
    readonly published_by: "published_by";
};
export type SelectionRulesScalarFieldEnum = (typeof SelectionRulesScalarFieldEnum)[keyof typeof SelectionRulesScalarFieldEnum];
export declare const SelectionRuleItemsScalarFieldEnum: {
    readonly id: "id";
    readonly rule_id: "rule_id";
    readonly pool_id: "pool_id";
    readonly knowledge_unit_id: "knowledge_unit_id";
    readonly difficulty_level: "difficulty_level";
    readonly question_type: "question_type";
    readonly quantity: "quantity";
    readonly score_each: "score_each";
};
export type SelectionRuleItemsScalarFieldEnum = (typeof SelectionRuleItemsScalarFieldEnum)[keyof typeof SelectionRuleItemsScalarFieldEnum];
export declare const ExamCampaignsScalarFieldEnum: {
    readonly id: "id";
    readonly code: "code";
    readonly name: "name";
    readonly status: "status";
    readonly created_by: "created_by";
    readonly created_at: "created_at";
    readonly closed_at: "closed_at";
};
export type ExamCampaignsScalarFieldEnum = (typeof ExamCampaignsScalarFieldEnum)[keyof typeof ExamCampaignsScalarFieldEnum];
export declare const CampaignSubjectsScalarFieldEnum: {
    readonly id: "id";
    readonly campaign_id: "campaign_id";
    readonly subject_id: "subject_id";
    readonly pass_score: "pass_score";
    readonly has_essay: "has_essay";
    readonly status: "status";
};
export type CampaignSubjectsScalarFieldEnum = (typeof CampaignSubjectsScalarFieldEnum)[keyof typeof CampaignSubjectsScalarFieldEnum];
export declare const ExamSessionsScalarFieldEnum: {
    readonly id: "id";
    readonly campaign_id: "campaign_id";
    readonly code: "code";
    readonly name: "name";
    readonly start_time: "start_time";
    readonly status: "status";
};
export type ExamSessionsScalarFieldEnum = (typeof ExamSessionsScalarFieldEnum)[keyof typeof ExamSessionsScalarFieldEnum];
export declare const SessionSubjectsScalarFieldEnum: {
    readonly id: "id";
    readonly session_id: "session_id";
    readonly campaign_subject_id: "campaign_subject_id";
    readonly end_time: "end_time";
    readonly status: "status";
};
export type SessionSubjectsScalarFieldEnum = (typeof SessionSubjectsScalarFieldEnum)[keyof typeof SessionSubjectsScalarFieldEnum];
export declare const ExamPapersScalarFieldEnum: {
    readonly id: "id";
    readonly campaign_subject_id: "campaign_subject_id";
    readonly title: "title";
    readonly create_mode: "create_mode";
    readonly rule_id: "rule_id";
    readonly shuffle_questions: "shuffle_questions";
    readonly shuffle_options: "shuffle_options";
    readonly total_score: "total_score";
    readonly status: "status";
    readonly created_by: "created_by";
    readonly locked_by: "locked_by";
    readonly locked_at: "locked_at";
};
export type ExamPapersScalarFieldEnum = (typeof ExamPapersScalarFieldEnum)[keyof typeof ExamPapersScalarFieldEnum];
export declare const PaperQuestionsScalarFieldEnum: {
    readonly id: "id";
    readonly paper_id: "paper_id";
    readonly question_version_id: "question_version_id";
    readonly section: "section";
    readonly original_sort_no: "original_sort_no";
    readonly score: "score";
};
export type PaperQuestionsScalarFieldEnum = (typeof PaperQuestionsScalarFieldEnum)[keyof typeof PaperQuestionsScalarFieldEnum];
export declare const ExamRoomsScalarFieldEnum: {
    readonly id: "id";
    readonly code: "code";
    readonly name: "name";
    readonly location: "location";
    readonly capacity: "capacity";
    readonly status: "status";
};
export type ExamRoomsScalarFieldEnum = (typeof ExamRoomsScalarFieldEnum)[keyof typeof ExamRoomsScalarFieldEnum];
export declare const SessionRoomsScalarFieldEnum: {
    readonly id: "id";
    readonly session_subject_id: "session_subject_id";
    readonly room_id: "room_id";
    readonly status: "status";
    readonly opened_at: "opened_at";
    readonly released_at: "released_at";
    readonly closed_at: "closed_at";
};
export type SessionRoomsScalarFieldEnum = (typeof SessionRoomsScalarFieldEnum)[keyof typeof SessionRoomsScalarFieldEnum];
export declare const RoomProctorsScalarFieldEnum: {
    readonly id: "id";
    readonly session_room_id: "session_room_id";
    readonly lecturer_id: "lecturer_id";
    readonly assigned_by: "assigned_by";
    readonly status: "status";
};
export type RoomProctorsScalarFieldEnum = (typeof RoomProctorsScalarFieldEnum)[keyof typeof RoomProctorsScalarFieldEnum];
export declare const ExamRegistrationsScalarFieldEnum: {
    readonly id: "id";
    readonly session_room_id: "session_room_id";
    readonly student_id: "student_id";
    readonly attendance: "attendance";
    readonly status: "status";
    readonly import_job_id: "import_job_id";
};
export type ExamRegistrationsScalarFieldEnum = (typeof ExamRegistrationsScalarFieldEnum)[keyof typeof ExamRegistrationsScalarFieldEnum];
export declare const ExamAttemptsScalarFieldEnum: {
    readonly id: "id";
    readonly registration_id: "registration_id";
    readonly paper_id: "paper_id";
    readonly shuffle_seed: "shuffle_seed";
    readonly generated_at: "generated_at";
    readonly started_at: "started_at";
    readonly deadline_at: "deadline_at";
    readonly submitted_at: "submitted_at";
    readonly submit_type: "submit_type";
    readonly status: "status";
    readonly active_session_id: "active_session_id";
};
export type ExamAttemptsScalarFieldEnum = (typeof ExamAttemptsScalarFieldEnum)[keyof typeof ExamAttemptsScalarFieldEnum];
export declare const AttemptQuestionsScalarFieldEnum: {
    readonly id: "id";
    readonly attempt_id: "attempt_id";
    readonly paper_question_id: "paper_question_id";
    readonly display_sort_no: "display_sort_no";
    readonly option_order: "option_order";
};
export type AttemptQuestionsScalarFieldEnum = (typeof AttemptQuestionsScalarFieldEnum)[keyof typeof AttemptQuestionsScalarFieldEnum];
export declare const AttemptAnswersScalarFieldEnum: {
    readonly id: "id";
    readonly attempt_question_id: "attempt_question_id";
    readonly essay_text: "essay_text";
    readonly answer_file_id: "answer_file_id";
    readonly is_flagged: "is_flagged";
    readonly client_seq: "client_seq";
    readonly answer_version: "answer_version";
    readonly updated_at: "updated_at";
};
export type AttemptAnswersScalarFieldEnum = (typeof AttemptAnswersScalarFieldEnum)[keyof typeof AttemptAnswersScalarFieldEnum];
export declare const AttemptAnswerOptionsScalarFieldEnum: {
    readonly answer_id: "answer_id";
    readonly option_key: "option_key";
};
export type AttemptAnswerOptionsScalarFieldEnum = (typeof AttemptAnswerOptionsScalarFieldEnum)[keyof typeof AttemptAnswerOptionsScalarFieldEnum];
export declare const AttemptEventsScalarFieldEnum: {
    readonly id: "id";
    readonly attempt_id: "attempt_id";
    readonly event_type: "event_type";
    readonly data: "data";
    readonly created_at: "created_at";
};
export type AttemptEventsScalarFieldEnum = (typeof AttemptEventsScalarFieldEnum)[keyof typeof AttemptEventsScalarFieldEnum];
export declare const RoomEventsScalarFieldEnum: {
    readonly id: "id";
    readonly session_room_id: "session_room_id";
    readonly registration_id: "registration_id";
    readonly proctor_id: "proctor_id";
    readonly type: "type";
    readonly detail: "detail";
    readonly created_at: "created_at";
};
export type RoomEventsScalarFieldEnum = (typeof RoomEventsScalarFieldEnum)[keyof typeof RoomEventsScalarFieldEnum];
export declare const TimeAdjustmentRequestsScalarFieldEnum: {
    readonly id: "id";
    readonly session_room_id: "session_room_id";
    readonly attempt_id: "attempt_id";
    readonly requested_by: "requested_by";
    readonly requested_minutes: "requested_minutes";
    readonly reason: "reason";
    readonly status: "status";
    readonly reviewed_by: "reviewed_by";
    readonly reviewed_at: "reviewed_at";
    readonly applied_at: "applied_at";
};
export type TimeAdjustmentRequestsScalarFieldEnum = (typeof TimeAdjustmentRequestsScalarFieldEnum)[keyof typeof TimeAdjustmentRequestsScalarFieldEnum];
export declare const GradingAssignmentsScalarFieldEnum: {
    readonly id: "id";
    readonly attempt_id: "attempt_id";
    readonly grader_id: "grader_id";
    readonly slot: "slot";
    readonly round: "round";
    readonly status: "status";
    readonly assigned_by: "assigned_by";
    readonly assigned_at: "assigned_at";
    readonly done_at: "done_at";
};
export type GradingAssignmentsScalarFieldEnum = (typeof GradingAssignmentsScalarFieldEnum)[keyof typeof GradingAssignmentsScalarFieldEnum];
export declare const EssayGradesScalarFieldEnum: {
    readonly id: "id";
    readonly assignment_id: "assignment_id";
    readonly answer_id: "answer_id";
    readonly score: "score";
    readonly comment: "comment";
    readonly graded_at: "graded_at";
};
export type EssayGradesScalarFieldEnum = (typeof EssayGradesScalarFieldEnum)[keyof typeof EssayGradesScalarFieldEnum];
export declare const GradingReviewsScalarFieldEnum: {
    readonly id: "id";
    readonly attempt_id: "attempt_id";
    readonly round: "round";
    readonly grader1_total: "grader1_total";
    readonly grader2_total: "grader2_total";
    readonly score_gap: "score_gap";
    readonly average_score: "average_score";
    readonly status: "status";
    readonly evaluated_at: "evaluated_at";
};
export type GradingReviewsScalarFieldEnum = (typeof GradingReviewsScalarFieldEnum)[keyof typeof GradingReviewsScalarFieldEnum];
export declare const ExamResultsScalarFieldEnum: {
    readonly id: "id";
    readonly attempt_id: "attempt_id";
    readonly mcq_score: "mcq_score";
    readonly essay_score: "essay_score";
    readonly final_score: "final_score";
    readonly passed: "passed";
    readonly status: "status";
    readonly finalized_by: "finalized_by";
    readonly finalized_at: "finalized_at";
    readonly published_at: "published_at";
};
export type ExamResultsScalarFieldEnum = (typeof ExamResultsScalarFieldEnum)[keyof typeof ExamResultsScalarFieldEnum];
export declare const ResultVersionsScalarFieldEnum: {
    readonly id: "id";
    readonly result_id: "result_id";
    readonly version: "version";
    readonly reason: "reason";
    readonly mcq_score: "mcq_score";
    readonly essay_score: "essay_score";
    readonly final_score: "final_score";
    readonly previous_version_id: "previous_version_id";
    readonly created_by: "created_by";
    readonly reason_note: "reason_note";
    readonly created_at: "created_at";
};
export type ResultVersionsScalarFieldEnum = (typeof ResultVersionsScalarFieldEnum)[keyof typeof ResultVersionsScalarFieldEnum];
export declare const SortOrder: {
    readonly asc: "asc";
    readonly desc: "desc";
};
export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder];
export declare const NullableJsonNullValueInput: {
    readonly DbNull: runtime.DbNullClass;
    readonly JsonNull: runtime.JsonNullClass;
};
export type NullableJsonNullValueInput = (typeof NullableJsonNullValueInput)[keyof typeof NullableJsonNullValueInput];
export declare const JsonNullValueInput: {
    readonly JsonNull: runtime.JsonNullClass;
};
export type JsonNullValueInput = (typeof JsonNullValueInput)[keyof typeof JsonNullValueInput];
export declare const QueryMode: {
    readonly default: "default";
    readonly insensitive: "insensitive";
};
export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode];
export declare const NullsOrder: {
    readonly first: "first";
    readonly last: "last";
};
export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder];
export declare const JsonNullValueFilter: {
    readonly DbNull: runtime.DbNullClass;
    readonly JsonNull: runtime.JsonNullClass;
    readonly AnyNull: runtime.AnyNullClass;
};
export type JsonNullValueFilter = (typeof JsonNullValueFilter)[keyof typeof JsonNullValueFilter];
export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>;
export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>;
export type EnumUserStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'UserStatus'>;
export type ListEnumUserStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'UserStatus[]'>;
export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>;
export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>;
export type JsonFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Json'>;
export type EnumQueryModeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'QueryMode'>;
export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>;
export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>;
export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>;
export type EnumQuestionTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'QuestionType'>;
export type ListEnumQuestionTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'QuestionType[]'>;
export type DecimalFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Decimal'>;
export type ListDecimalFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Decimal[]'>;
export type EnumSelectionRuleStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'SelectionRuleStatus'>;
export type ListEnumSelectionRuleStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'SelectionRuleStatus[]'>;
export type EnumCampaignStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'CampaignStatus'>;
export type ListEnumCampaignStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'CampaignStatus[]'>;
export type EnumPaperCreateModeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'PaperCreateMode'>;
export type ListEnumPaperCreateModeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'PaperCreateMode[]'>;
export type EnumPaperStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'PaperStatus'>;
export type ListEnumPaperStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'PaperStatus[]'>;
export type EnumPaperSectionFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'PaperSection'>;
export type ListEnumPaperSectionFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'PaperSection[]'>;
export type EnumAttemptStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'AttemptStatus'>;
export type ListEnumAttemptStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'AttemptStatus[]'>;
export type EnumTimeAdjustmentStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'TimeAdjustmentStatus'>;
export type ListEnumTimeAdjustmentStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'TimeAdjustmentStatus[]'>;
export type EnumGradingAssignmentStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'GradingAssignmentStatus'>;
export type ListEnumGradingAssignmentStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'GradingAssignmentStatus[]'>;
export type EnumGradingReviewStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'GradingReviewStatus'>;
export type ListEnumGradingReviewStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'GradingReviewStatus[]'>;
export type EnumResultVersionReasonFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ResultVersionReason'>;
export type ListEnumResultVersionReasonFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ResultVersionReason[]'>;
export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>;
export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>;
export type BatchPayload = {
    count: number;
};
export declare const defineExtension: runtime.Types.Extensions.ExtendsHook<"define", TypeMapCb, runtime.Types.Extensions.DefaultArgs>;
export type DefaultPrismaClient = PrismaClient;
export type ErrorFormat = 'pretty' | 'colorless' | 'minimal';
export interface PrismaClientBaseOptions {
    errorFormat?: ErrorFormat;
    log?: (LogLevel | LogDefinition)[];
    transactionOptions?: {
        maxWait?: number;
        timeout?: number;
        isolationLevel?: TransactionIsolationLevel;
    };
    omit?: GlobalOmitConfig;
    comments?: runtime.SqlCommenterPlugin[];
    queryPlanCacheMaxSize?: number;
}
export interface PrismaClientOptionsWithAccelerateUrl extends PrismaClientBaseOptions {
    accelerateUrl: string;
    adapter?: never;
}
export interface PrismaClientOptionsWithAdapter extends PrismaClientBaseOptions {
    adapter: runtime.SqlDriverAdapterFactory;
    accelerateUrl?: never;
}
export type PrismaClientOptions = PrismaClientOptionsWithAccelerateUrl | PrismaClientOptionsWithAdapter;
export type GlobalOmitConfig = {
    users?: Prisma.UsersOmit;
    roles?: Prisma.RolesOmit;
    userRoles?: Prisma.UserRolesOmit;
    authSessions?: Prisma.AuthSessionsOmit;
    auditLogs?: Prisma.AuditLogsOmit;
    files?: Prisma.FilesOmit;
    importJobs?: Prisma.ImportJobsOmit;
    importJobItems?: Prisma.ImportJobItemsOmit;
    faculties?: Prisma.FacultiesOmit;
    classes?: Prisma.ClassesOmit;
    students?: Prisma.StudentsOmit;
    lecturers?: Prisma.LecturersOmit;
    lecturerClasses?: Prisma.LecturerClassesOmit;
    subjects?: Prisma.SubjectsOmit;
    knowledgeUnits?: Prisma.KnowledgeUnitsOmit;
    questionPools?: Prisma.QuestionPoolsOmit;
    questions?: Prisma.QuestionsOmit;
    questionVersions?: Prisma.QuestionVersionsOmit;
    questionImportSources?: Prisma.QuestionImportSourcesOmit;
    selectionRules?: Prisma.SelectionRulesOmit;
    selectionRuleItems?: Prisma.SelectionRuleItemsOmit;
    examCampaigns?: Prisma.ExamCampaignsOmit;
    campaignSubjects?: Prisma.CampaignSubjectsOmit;
    examSessions?: Prisma.ExamSessionsOmit;
    sessionSubjects?: Prisma.SessionSubjectsOmit;
    examPapers?: Prisma.ExamPapersOmit;
    paperQuestions?: Prisma.PaperQuestionsOmit;
    examRooms?: Prisma.ExamRoomsOmit;
    sessionRooms?: Prisma.SessionRoomsOmit;
    roomProctors?: Prisma.RoomProctorsOmit;
    examRegistrations?: Prisma.ExamRegistrationsOmit;
    examAttempts?: Prisma.ExamAttemptsOmit;
    attemptQuestions?: Prisma.AttemptQuestionsOmit;
    attemptAnswers?: Prisma.AttemptAnswersOmit;
    attemptAnswerOptions?: Prisma.AttemptAnswerOptionsOmit;
    attemptEvents?: Prisma.AttemptEventsOmit;
    roomEvents?: Prisma.RoomEventsOmit;
    timeAdjustmentRequests?: Prisma.TimeAdjustmentRequestsOmit;
    gradingAssignments?: Prisma.GradingAssignmentsOmit;
    essayGrades?: Prisma.EssayGradesOmit;
    gradingReviews?: Prisma.GradingReviewsOmit;
    examResults?: Prisma.ExamResultsOmit;
    resultVersions?: Prisma.ResultVersionsOmit;
};
export type LogLevel = 'info' | 'query' | 'warn' | 'error';
export type LogDefinition = {
    level: LogLevel;
    emit: 'stdout' | 'event';
};
export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;
export type GetLogType<T> = CheckIsLogLevel<T extends LogDefinition ? T['level'] : T>;
export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition> ? GetLogType<T[number]> : never;
export type QueryEvent = {
    timestamp: Date;
    query: string;
    params: string;
    duration: number;
    target: string;
};
export type LogEvent = {
    timestamp: Date;
    message: string;
    target: string;
};
export type PrismaAction = 'findUnique' | 'findUniqueOrThrow' | 'findMany' | 'findFirst' | 'findFirstOrThrow' | 'create' | 'createMany' | 'createManyAndReturn' | 'update' | 'updateMany' | 'updateManyAndReturn' | 'upsert' | 'delete' | 'deleteMany' | 'executeRaw' | 'queryRaw' | 'aggregate' | 'count' | 'runCommandRaw' | 'findRaw' | 'groupBy';
export type TransactionClient = Omit<DefaultPrismaClient, runtime.ITXClientDenyList>;
