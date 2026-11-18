"use client";
import { MathText } from "./MathText";
import { useState } from "react";
export const API =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api/prototype";
// Prototype API uses heterogeneous JSON payloads; replace with endpoint DTOs as modules stabilize.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type D = Record<string, any>;
export const menuGroups: Record<string, { label?: string; items: [string, string][]; subheadings?: Record<string,string>; nested?: string[] }[]> = {
  KT: [
    { label: "Dashboard", items: [
      ["overview", "Tổng quan"],
      ["campaigns", "Kỳ thi"],
      ["papers", "Đề thi"],
      ["assignment", "Phòng thi"],
    ] },
    { label: "Live View", subheadings: { monitoring: "Coi thi" }, nested: ["monitoring", "incidents"], items: [
      ["monitoring", "Theo phòng thi"],
      ["incidents", "Sự cố"],
      ["grading-admin", "Chấm thi"],
      ["regrading", "Chấm phúc khảo"],
      ["results", "Kết quả thi"],
    ] },
    { label: "Library", items: [
      ["questions", "Ngân hàng câu hỏi"],
      ["barems", "Cấu trúc đề thi"],
      ["room-admin", "Phòng thi (vật lý)"],
      ["incident-catalog", "Danh mục sự cố"],
      ["help", "Trợ giúp"],
    ] },
  ],
  GT: [{ items: [["rooms", "Phòng thi"], ["history", "Lịch sử coi thi"], ["incidents", "Sự cố"]] }],
  ADM: [{ items: [["accounts", "Tài khoản và phân quyền"]] }],
  SV: [{ items: [["exams", "Kỳ thi"], ["history", "Lịch sử thi"]] }],
  GV: [{ items: [["grading", "Chấm tự luận"], ["history", "Lịch sử chấm tự luận"]] }],
};
// Breadcrumbs and mobile navigation share the desktop groups' IDs, labels and order.
export const menus: Record<string, [string, string][]> = Object.fromEntries(
  Object.entries(menuGroups).map(([role, groups]) => [role, groups.flatMap(group => group.items)]),
);
export const I =
  "w-full bg-white border border-slate-200/90 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 rounded-xl px-3.5 py-2.5 outline-none text-sm shadow-sm";
export const B =
  "px-4 py-2.5 bg-[#2558C8] hover:bg-[#1E4DB7] text-white rounded-xl text-sm font-semibold shadow-sm disabled:opacity-40 disabled:cursor-not-allowed";
export const C =
  "bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 lg:p-6 shadow-[0_8px_28px_rgba(15,23,42,.05)]";
// datetime-local represents Vietnam wall time, independent of the browser's timezone.
export function vietnamDateTimeToIso(value: string): string {
  if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(value)) throw Error('Chọn ngày và giờ bắt đầu (GMT+7).');
  const d = new Date(`${value}:00+07:00`);
  if (!Number.isFinite(d.getTime()) || new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Ho_Chi_Minh', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(d).replace(' ', 'T') !== value) throw Error('Ngày/giờ bắt đầu không hợp lệ.');
  return d.toISOString();
}
export function displayVietnamDateTime(value: string | Date | null | undefined): string {
  return value ? new Date(value).toLocaleString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh', hour12: false }) : '—';
}
// Shared FE visibility rule; the API independently enforces the same time window.
export function isLiveExamRoom(room: D, nowMs = Date.now()): boolean {
  const ss = room?.session_subject_id_relation;
  const session = ss?.session_id_relation;
  const campaign = session?.campaign_id_relation;
  const start = new Date(session?.start_time || '').getTime();
  const end = new Date(ss?.end_time || '').getTime();
  const opened = new Date(room?.opened_at || '').getTime();
  const released = new Date(room?.released_at || '').getTime();
  return Number.isFinite(start) && Number.isFinite(end) &&
    Number.isFinite(opened) && Number.isFinite(released) &&
    start <= nowMs && opened <= nowMs && released <= nowMs && nowMs < end &&
    !room?.closed_at && room?.status !== 'CLOSED' &&
    ss?.status !== 'CLOSED' && session?.status !== 'CLOSED' &&
    campaign?.status !== 'CLOSED' && ss?.campaign_subject_id_relation?.status !== 'CLOSED';
}
export const initQ = {
  id: "",
  type: "MCQ_SINGLE",
  content: "",
  difficulty: 1,
  score: 1,
  options: ["", "", "", ""],
  correct: ["A"],
};
export function errorMessage(e: unknown) {
  return e instanceof Error ? e.message : String(e);
}
export function formatScore(value: number) {
  return Number(value).toLocaleString("vi-VN", { maximumFractionDigits: 2 });
}
export function stateName(s: string) {
  return (
    (
      {
        WAITING: "Chờ mở đề",
        IN_PROGRESS: "Đang làm",
        SUBMITTED: "Đã nộp",
        AUTO_SUBMITTED: "Tự nộp",
        EXPELLED: "Đình chỉ",
        NOT_JOINED: "Chưa vào thi",
        ABSENT: "Vắng thi",
        NO_ANSWER: "Không có câu trả lời",
      } as D
    )[s] || s
  );
}
/** Shared density, typography and interaction for dashboard and role KPI cards. */
export function MetricTile({ label, value, onClick, selected = false }: {
  label: string; value: React.ReactNode; onClick?: () => void; selected?: boolean;
}) {
  const cls = `${C} min-h-[104px] text-left flex flex-col justify-center gap-1.5 ${onClick ? 'w-full transition-colors hover:border-blue-300 hover:bg-blue-50/30 focus-visible:ring-2 focus-visible:ring-blue-500' : ''} ${selected ? 'border-blue-300 ring-1 ring-blue-100' : ''}`;
  const content = <><span className="text-sm text-slate-600">{label}</span>
    <strong className="text-2xl font-bold tabular-nums tracking-tight text-slate-900">{value}</strong></>;
  return onClick ? <button type="button" className={cls} aria-pressed={selected} onClick={onClick}>{content}</button> :
    <div className={cls}>{content}</div>;
}

export function Heading({
  title,
  sub,
  action,
}: {
  title: string;
  sub?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex flex-wrap justify-between items-center gap-3 mb-5">
      <div>
        <h2 className="text-xl font-bold tracking-tight text-slate-900">
          {title}
        </h2>
        {sub && <p className="text-sm text-slate-500 mt-1">{sub}</p>}
      </div>
      {action}
    </div>
  );
}
export function Chip({
  children,
  tone = "blue",
}: {
  children: React.ReactNode;
  tone?: "blue" | "green" | "amber" | "gray";
}) {
  const cls = {
    blue: "bg-blue-50 text-blue-700",
    green: "bg-emerald-50 text-emerald-700",
    amber: "bg-amber-50 text-amber-700",
    gray: "bg-slate-100 text-slate-600",
  };
  return (
    <span
      className={"px-2.5 py-1 rounded-lg text-xs font-semibold " + cls[tone]}
    >
      {children}
    </span>
  );
}
export function CampaignDetail({
  campaign,
  paper,
  onClose,
}: {
  campaign?: D;
  paper: D | null;
  onClose: () => void;
}) {
  const [search, setSearch] = useState(""),
    [diff, setDiff] = useState("ALL"),
    [type, setType] = useState("ALL");
  const cs = campaign?.campaign_subjects_campaign_id_rel?.[0];
  const sessions: D[] = campaign?.exam_sessions_campaign_id_rel || [];
  const roomCount = sessions.reduce(
    (n: number, s: D) =>
      n +
      (s.session_subjects_session_id_rel || []).reduce(
        (m: number, ss: D) =>
          m + (ss.session_rooms_session_subject_id_rel?.length || 0),
        0,
      ),
    0,
  );
  const rows: D[] = (paper?.paper_questions_paper_id_rel || []).map((pq: D) => {
    const v = pq.question_version_id_relation || {};
    const q = v.question_id_relation || {};
    const subject = q.pool_id_relation?.subject_id_relation;
    const subjectId = typeof subject?.id === "string" && subject.id.trim()
      && typeof subject.name === "string" && subject.name.trim() ? subject.id : null;
    return {
      id: pq.id,
      subjectId,
      subjectName: subjectId ? subject.name : "Chưa xác định môn",
      no: pq.original_sort_no,
      section: pq.section,
      score: Number(pq.score),
      version: v.version,
      content: v.content || "",
      options: Array.isArray(v.options_snapshot) ? v.options_snapshot : [],
      type: q.type,
      difficulty: q.difficulty_level,
      status: q.status,
      currentVersion: q.current_version,
      currentScore: Number(q.default_score),
    };
  });
  const byDiff = [1, 2, 3, 4, 5].map((d) => ({
    d,
    n: rows.filter((r) => r.difficulty === d).length,
  }));
  const single = rows.filter((r) => r.type === "MCQ_SINGLE").length;
  const multi = rows.filter((r) => r.type === "MCQ_MULTI").length;
  const essay = rows.filter((r) => r.type === "ESSAY").length;
  const other = rows.length - single - multi - essay;
  const outdated = rows.filter((r) => r.currentVersion !== r.version).length,
    archived = rows.filter((r) => r.status === "ARCHIVED").length;
  const needle = search.trim().toLocaleLowerCase("vi");
  const shown = rows.filter(
    (r) =>
      (diff === "ALL" || String(r.difficulty) === diff) &&
      (type === "ALL" || r.type === type) &&
      `${r.content} ${r.options.map((o: D) => o.text).join(" ")}`
        .toLocaleLowerCase("vi")
        .includes(needle),
  );
  const filtersActive = needle !== "" || diff !== "ALL" || type !== "ALL";
  const subjectTotals = new Map<string | null, { name: string; count: number }>();
  for (const row of rows) {
    const subject = subjectTotals.get(row.subjectId);
    if (subject) subject.count += 1;
    else subjectTotals.set(row.subjectId, { name: row.subjectName, count: 1 });
  }
  const shownBySubject = new Map<string | null, D[]>();
  for (const row of shown) {
    const subjectRows = shownBySubject.get(row.subjectId);
    if (subjectRows) subjectRows.push(row);
    else shownBySubject.set(row.subjectId, [row]);
  }
  const groups = [...subjectTotals].flatMap(([subjectId, subject]) => {
    const subjectRows = shownBySubject.get(subjectId);
    return subjectRows ? [{ subjectId, name: subject.name, total: subject.count, rows: subjectRows }] : [];
  });
  return (
    <section className={`${C} mt-5 space-y-4`}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="font-bold text-lg">
            Chi tiết đợt thi: {campaign?.name || "—"}
          </h3>
          <p className="text-sm text-slate-500 mt-1">
            {(paper?.exam_paper_subjects_paper_id_rel || []).map((link:D)=>link.campaign_subject_id_relation?.subject_id_relation?.name).filter(Boolean).join(' + ') || cs?.subject_id_relation?.name} ·{" "}
            {sessions.length} phiên thi · {roomCount} phòng
          </p>
        </div>
        <button
          className="border rounded-xl px-4 py-2 text-sm"
          onClick={onClose}
        >
          Đóng
        </button>
      </div>
      {!paper ? (
        <p className="text-sm bg-amber-50 text-amber-800 rounded-xl p-4">
          Đợt thi này chưa có bộ đề. Vào mục &quot;Chọn câu hỏi cho bộ đề&quot;
          để chọn câu và khóa đề.
        </p>
      ) : (
        <>
          <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-3">
            <div className="rounded-xl bg-slate-50 border border-slate-100 p-4">
              <div className="text-xs text-slate-500">Bộ đề</div>
              <div className="font-semibold mt-1 break-words">
                {paper.title}
              </div>
              <div className="mt-2">
                <Chip tone={paper.status === "LOCKED" ? "green" : "amber"}>
                  {paper.status === "LOCKED" ? "Đã khóa" : paper.status}
                </Chip>
              </div>
            </div>
            <div className="rounded-xl bg-slate-50 border border-slate-100 p-4">
              <div className="text-xs text-slate-500">Số câu / Tổng điểm</div>
              <div className="text-2xl font-bold mt-1">
                {rows.length} câu · {formatScore(Number(paper.total_score))}{" "}
                điểm
              </div>
            </div>
            <div className="rounded-xl bg-slate-50 border border-slate-100 p-4">
              <div className="text-xs text-slate-500">Loại câu hỏi</div>
              <div className="mt-2 flex flex-wrap gap-2">
                <Chip>Single: {single}</Chip>
                <Chip tone="gray">Multiple: {multi}</Chip>
                <Chip tone="green">Tự luận: {essay}</Chip>
                {other > 0 && <Chip tone="amber">Chưa xác định: {other}</Chip>}
              </div>
            </div>
            <div className="rounded-xl bg-slate-50 border border-slate-100 p-4">
              <div className="text-xs text-slate-500">Cấu hình</div>
              <div className="text-sm mt-1">
                Hoán vị câu: {paper.shuffle_questions ? "Có" : "Không"} · Hoán
                vị đáp án: {paper.shuffle_options ? "Có" : "Không"}
              </div>
              <div className="text-xs text-slate-500 mt-1">
                Khóa lúc:{" "}
                {paper.locked_at
                  ? new Date(paper.locked_at).toLocaleString("vi-VN")
                  : "—"}
              </div>
            </div>
          </div>
          <div>
            <div className="text-sm font-semibold mb-2">Phân bố độ khó</div>
            <div className="flex flex-wrap gap-2">
              {byDiff.map((x) => (
                <Chip key={x.d} tone={x.n ? "blue" : "gray"}>
                  Độ khó {x.d}: {x.n} câu
                </Chip>
              ))}
            </div>
          </div>
          {(outdated > 0 || archived > 0) && (
            <p className="text-xs bg-amber-50 text-amber-800 rounded-lg p-3">
              Độ khó và trạng thái hiển thị là giá trị hiện tại của câu hỏi.
              Điểm và nội dung là bản đã khóa trong đề.
              {outdated > 0 &&
                ` ${outdated} câu đã có phiên bản mới hơn trong ngân hàng.`}
              {archived > 0 && ` ${archived} câu đã được lưu trữ.`}
            </p>
          )}
          <div className="flex flex-wrap gap-2">
            <input
              aria-label="Tìm trong đề"
              className={`${I} min-w-[200px] flex-1`}
              placeholder="Tìm nội dung câu hỏi hoặc đáp án..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <select
              aria-label="Lọc độ khó"
              className={`${I} w-auto`}
              value={diff}
              onChange={(e) => setDiff(e.target.value)}
            >
              <option value="ALL">Mọi độ khó</option>
              {[1, 2, 3, 4, 5].map((d) => (
                <option key={d} value={String(d)}>
                  Độ khó {d}
                </option>
              ))}
            </select>
            <select
              aria-label="Lọc loại câu"
              className={`${I} w-auto`}
              value={type}
              onChange={(e) => setType(e.target.value)}
            >
              <option value="ALL">Mọi loại</option>
              <option value="MCQ_SINGLE">Single choice</option>
              <option value="MCQ_MULTI">Multiple choice</option>
              <option value="ESSAY">Tự luận</option>
            </select>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 text-left text-slate-600">
                <tr>
                  {[
                    "Câu trong đề",
                    "Nội dung & đáp án",
                    "Loại",
                    "Độ khó",
                    "Điểm",
                    "Phiên bản",
                  ].map((h) => (
                    <th key={h} className="p-3 whitespace-nowrap">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              {groups.map((group) => (
                <tbody key={group.subjectId ?? "__unknown_subject__"}>
                  <tr className="border-t bg-slate-50">
                    <th scope="rowgroup" colSpan={6} className="p-3 text-left font-semibold text-slate-700">
                      {group.name} — {filtersActive
                        ? `Hiển thị ${group.rows.length}/${group.total} câu`
                        : `${group.total} câu`}
                    </th>
                  </tr>
                {group.rows.map((r) => (
                  <tr key={r.id} className="border-t align-top">
                    <td className="p-3 font-semibold">{r.no}</td>
                    <td className="p-3 min-w-[320px]">
                      <p className="font-medium"><MathText text={r.content}/></p>
                      <ul className="mt-2 space-y-1 text-xs">
                        {r.options.map((o: D) => (
                          <li
                            key={o.key}
                            className={
                              o.correct
                                ? "text-emerald-700 font-semibold"
                                : "text-slate-500"
                            }
                          >
                            {o.key}. <MathText text={o.text}/>
                            {o.correct ? " ✓" : ""}
                          </li>
                        ))}
                      </ul>
                    </td>
                    <td className="p-3 whitespace-nowrap">
                      <Chip tone="gray">
                        {r.type === "MCQ_SINGLE" ? "Single" : r.type === "MCQ_MULTI" ? "Multiple" : r.type === "ESSAY" ? "Tự luận" : "Chưa xác định"}
                      </Chip>
                    </td>
                    <td className="p-3">{r.difficulty ?? "—"}</td>
                    <td className="p-3 font-semibold">
                      {formatScore(r.score)}
                    </td>
                    <td className="p-3 whitespace-nowrap">
                      v{r.version}
                      {r.currentVersion !== r.version && (
                        <span className="ml-1">
                          <Chip tone="amber">hiện v{r.currentVersion}</Chip>
                        </span>
                      )}
                      {r.status === "ARCHIVED" && (
                        <span className="ml-1">
                          <Chip tone="amber">Đã lưu trữ</Chip>
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
                </tbody>
              ))}
            </table>
            {!shown.length && (
              <div className="text-center text-sm text-slate-500 py-8">
                Không có câu hỏi phù hợp bộ lọc.
              </div>
            )}
          </div>
          <p className="text-xs text-slate-500">
            Hiển thị {shown.length}/{rows.length} câu.
          </p>
        </>
      )}
    </section>
  );
}
export type BankQuestion = {
  id: string;
  type: string;
  status: string;
  difficulty_level: number;
  default_score: number | string;
  current_version?: number;
  pool_id_relation?: { subject_id?: string };
  question_versions_question_id_rel?: { content?: string; options_snapshot?: { key: string; text: string; correct: boolean }[] }[];
};

export type SubjectOption = { id: string; code?: string; name: string };

export function PaperQuestionPicker({ questions, subjects, campaignSubjectId, campaignSubjectIds, selected, onSelectionChange, onDifficultyChange, disabled }: {
  questions: BankQuestion[];
  subjects: SubjectOption[];
  campaignSubjectId: string | null;
  campaignSubjectIds?: string[];
  selected: string[];
  onSelectionChange: (ids: string[]) => void;
  onDifficultyChange: (id: string, difficulty: number) => Promise<void>;
  disabled: boolean;
}) {
  const [query, setQuery] = useState('');
  const [subjectId, setSubjectId] = useState('ALL');
  const [difficulty, setDifficulty] = useState('ALL');
  const [type, setType] = useState('ALL');
  const [scoreFrom, setScoreFrom] = useState('');
  const [scoreTo, setScoreTo] = useState('');
  const [sort, setSort] = useState('difficulty-asc');
  const [onlySelected, setOnlySelected] = useState(false);
  const [expanded, setExpanded] = useState<string[]>([]);
  const [savingId, setSavingId] = useState('');
  const [localError, setLocalError] = useState('');

  const allowedSubjects = campaignSubjectIds?.length ? campaignSubjectIds : campaignSubjectId ? [campaignSubjectId] : [];
  const isMultiSubject = (campaignSubjectIds?.length||0)>1;
  const effectiveSubjectId = isMultiSubject && subjectId !== 'ALL' && !allowedSubjects.includes(subjectId) ? 'ALL' : subjectId;
  const allowed = questions.filter(q => q.status === 'ACTIVE' && allowedSubjects.includes(q.pool_id_relation?.subject_id ?? ''));
  const selectedSet = new Set(selected);
  const from = scoreFrom.trim() === '' ? null : Number(scoreFrom);
  const to = scoreTo.trim() === '' ? null : Number(scoreTo);
  const badRange = (from !== null && (!Number.isFinite(from) || from < 0)) || (to !== null && (!Number.isFinite(to) || to < 0)) || (from !== null && to !== null && from > to);
  const normalized = query.trim().toLocaleLowerCase('vi');
  const visible = (badRange ? [] : allowed.filter(q => {
    const v = q.question_versions_question_id_rel?.[0];
    const text = [v?.content || '', ...(v?.options_snapshot || []).map(o => o.text)].join(' ').toLocaleLowerCase('vi');
    const score = Number(q.default_score);
    return (effectiveSubjectId === 'ALL' || q.pool_id_relation?.subject_id === effectiveSubjectId)
      && (difficulty === 'ALL' || String(q.difficulty_level) === difficulty)
      && (type === 'ALL' || q.type === type)
      && (from === null || score >= from)
      && (to === null || score <= to)
      && (!onlySelected || selectedSet.has(q.id))
      && text.includes(normalized);
  })).sort((a, b) => {
    const ac = a.question_versions_question_id_rel?.[0]?.content || '';
    const bc = b.question_versions_question_id_rel?.[0]?.content || '';
    switch (sort) {
      case 'difficulty-desc': return b.difficulty_level - a.difficulty_level || ac.localeCompare(bc, 'vi');
      case 'score-asc': return Number(a.default_score) - Number(b.default_score) || ac.localeCompare(bc, 'vi');
      case 'score-desc': return Number(b.default_score) - Number(a.default_score) || ac.localeCompare(bc, 'vi');
      case 'name-asc': return ac.localeCompare(bc, 'vi');
      case 'name-desc': return bc.localeCompare(ac, 'vi');
      default: return a.difficulty_level - b.difficulty_level || ac.localeCompare(bc, 'vi');
    }
  });
  const visibleIds = visible.map(q => q.id);
  const visibleSelected = visibleIds.filter(id => selectedSet.has(id)).length;
  const allowedIds = new Set(allowed.map(q => q.id));
  const usableSelected = selected.filter(id => allowedIds.has(id));
  const totalScore = allowed.filter(q => selectedSet.has(q.id)).reduce((sum, q) => sum + Number(q.default_score), 0);

  const resetFilters = () => { setQuery(''); setSubjectId('ALL'); setDifficulty('ALL'); setType('ALL'); setScoreFrom(''); setScoreTo(''); setSort('difficulty-asc'); setOnlySelected(false); };
  const toggleVisible = (checked: boolean) => onSelectionChange(checked ? [...new Set([...usableSelected, ...visibleIds])] : usableSelected.filter(id => !visibleIds.includes(id)));

  return (
    <details className="group space-y-4">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 marker:hidden [&::-webkit-details-marker]:hidden">
        <div>
          <h3 className="font-bold text-lg">Chọn câu hỏi cho bộ đề</h3>
          <p className="text-xs text-slate-500 mt-1">Lọc theo nhiều tiêu chí đồng thời, xem đáp án, chỉnh độ khó và chọn câu hàng loạt.</p>
          <p className="text-xs font-semibold text-blue-700 mt-2">{usableSelected.length} câu đã chọn · {formatScore(totalScore)} điểm</p>
        </div>
        <span className="shrink-0 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-blue-700">
          <span className="group-open:hidden">Mở rộng ▾</span>
          <span className="hidden group-open:inline">Thu gọn ▴</span>
        </span>
      </summary>
      <div className="space-y-4 pt-3">
      <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4">
        <label className="text-xs font-semibold">Tìm nội dung / đáp án
          <input className={`${I} mt-1`} value={query} onChange={e => setQuery(e.target.value)} placeholder="Nhập từ khóa..." />
        </label>
        <label className="text-xs font-semibold">Môn học
          <select className={`${I} mt-1`} value={isMultiSubject?effectiveSubjectId:(campaignSubjectId||'ALL')} disabled={!isMultiSubject} onChange={e => setSubjectId(e.target.value)}>
            <option value="ALL">{isMultiSubject?'Tất cả môn trong đợt':'-- Chọn đợt thi trước --'}</option>
            {subjects.filter(s => allowedSubjects.includes(s.id)).map(s => <option key={s.id} value={s.id}>{s.code ? `${s.code} · ` : ''}{s.name}</option>)}
          </select>
        </label>
        <label className="text-xs font-semibold">Độ khó
          <select className={`${I} mt-1`} value={difficulty} onChange={e => setDifficulty(e.target.value)}>
            <option value="ALL">Mọi độ khó</option>
            {[1, 2, 3, 4, 5].map(n => <option key={n} value={String(n)}>Độ khó {n}</option>)}
          </select>
        </label>
        <label className="text-xs font-semibold">Loại câu
          <select className={`${I} mt-1`} value={type} onChange={e => setType(e.target.value)}>
            <option value="ALL">Mọi loại</option><option value="MCQ_SINGLE">Một đáp án</option><option value="MCQ_MULTI">Nhiều đáp án</option><option value="ESSAY">Tự luận</option>
          </select>
        </label>
        <label className="text-xs font-semibold">Điểm từ
          <input className={`${I} mt-1`} type="number" step="0.25" min="0" placeholder="Không giới hạn" value={scoreFrom} onChange={e => setScoreFrom(e.target.value)} />
        </label>
        <label className="text-xs font-semibold">Điểm đến
          <input className={`${I} mt-1`} type="number" step="0.25" min="0" placeholder="Không giới hạn" value={scoreTo} onChange={e => setScoreTo(e.target.value)} />
        </label>
        <label className="text-xs font-semibold">Sắp xếp
          <select className={`${I} mt-1`} value={sort} onChange={e => setSort(e.target.value)}>
            <option value="difficulty-asc">Độ khó tăng dần</option><option value="difficulty-desc">Độ khó giảm dần</option>
            <option value="score-asc">Điểm tăng dần</option><option value="score-desc">Điểm giảm dần</option>
            <option value="name-asc">Nội dung A–Z</option><option value="name-desc">Nội dung Z–A</option>
          </select>
        </label>
        <label className="flex items-center gap-2 text-sm self-end pb-2"><input type="checkbox" checked={onlySelected} onChange={e => setOnlySelected(e.target.checked)} /> Chỉ hiện câu đã chọn</label>
        <button type="button" className="text-blue-700 text-sm font-semibold justify-self-start self-end pb-2" onClick={resetFilters}>Xóa bộ lọc</button>
      </div>
      {allowedSubjects.length ? <p className="text-xs text-blue-700">{isMultiSubject?'Có thể lọc và chọn câu của từng môn trong đề tổng hợp, hoặc chọn tất cả môn.':'Chỉ hiển thị câu hỏi thuộc môn đang chọn trong đợt thi.'}</p> : <p className="text-sm text-amber-700">Hãy chọn một đợt thi ở cột bên trái để xem các câu hỏi đúng môn.</p>}
      {badRange && <p className="text-sm text-rose-700">Khoảng điểm không hợp lệ: điểm phải ≥ 0 và điểm từ không lớn hơn điểm đến.</p>}
      {localError && <p role="alert" className="text-sm text-rose-700">{localError}</p>}
      <div className="flex flex-wrap gap-3 items-center justify-between text-sm">
        <div><strong>{visible.length}</strong> / {allowed.length} câu phù hợp · <strong>{usableSelected.length}</strong> đã chọn · <strong>{formatScore(totalScore)}</strong> điểm</div>
        <div className="flex flex-wrap gap-3">
          <button disabled={disabled || !visible.length} className="text-blue-700 font-semibold disabled:opacity-40" onClick={() => toggleVisible(true)}>Chọn tất cả kết quả lọc ({visible.length})</button>
          <button disabled={disabled || !visibleSelected} className="text-rose-700 font-semibold disabled:opacity-40" onClick={() => toggleVisible(false)}>Bỏ chọn kết quả lọc ({visibleSelected})</button>
          <button disabled={disabled || !usableSelected.length} className="text-slate-600 font-semibold disabled:opacity-40" onClick={() => onSelectionChange([])}>Bỏ chọn tất cả</button>
        </div>
      </div>
      <div className="space-y-2 max-h-[610px] overflow-y-auto pr-1">
        {visible.map((q, index) => {
          const checked = selectedSet.has(q.id);
          const details = expanded.includes(q.id);
          const v = q.question_versions_question_id_rel?.[0];
          return <div key={q.id} className={`rounded-xl border p-3 ${checked ? 'border-blue-300 bg-blue-50' : 'border-slate-200'}`}>
            <div className="flex items-start gap-3">
              <input aria-label={`Chọn câu ${index + 1}`} className="mt-1" disabled={disabled} type="checkbox" checked={checked} onChange={e => onSelectionChange(e.target.checked ? [...new Set([...usableSelected, q.id])] : usableSelected.filter(id => id !== q.id))} />
              <div className="flex-1 min-w-0 space-y-2">
                <p className="text-sm font-medium break-words">{v?.content || '(Chưa có nội dung)'}</p>
                <div className="flex flex-wrap gap-2 text-xs items-center text-slate-600">
                  <span>{q.type === 'MCQ_SINGLE' ? 'Một đáp án' : q.type === 'MCQ_MULTI' ? 'Nhiều đáp án' : 'Tự luận'}</span>
                  <span>· {formatScore(Number(q.default_score))} điểm</span>
                  <span>· v{q.current_version || 1}</span>
                  <span>· Độ khó</span>
                  <select aria-label="Chỉnh độ khó câu hỏi" className="border bg-white rounded-md px-1 py-1" value={q.difficulty_level} disabled={disabled || savingId === q.id} onChange={async e => {
                    const value = Number(e.target.value);
                    setSavingId(q.id); setLocalError('');
                    try { await onDifficultyChange(q.id, value); } catch (error) { setLocalError(error instanceof Error ? error.message : 'Không cập nhật được độ khó'); } finally { setSavingId(''); }
                  }}>{[1, 2, 3, 4, 5].map(d => <option key={d} value={d}>{d}</option>)}</select>
                  {savingId === q.id && <span>Đang lưu...</span>}
                  <button className="text-blue-700 font-semibold ml-auto" type="button" onClick={() => setExpanded(old => details ? old.filter(id => id !== q.id) : [...old, q.id])}>{details ? 'Ẩn đáp án' : 'Xem đáp án'}</button>
                </div>
                {details && <ul className="text-xs space-y-1 rounded-lg bg-white p-3 border">{(v?.options_snapshot || []).map(o => <li key={o.key} className={o.correct ? 'font-semibold text-emerald-700' : 'text-slate-600'}>{o.key}. <MathText text={o.text}/>{o.correct ? ' ✓' : ''}</li>)}{!(v?.options_snapshot?.length) && <li>Không có đáp án trắc nghiệm.</li>}</ul>}
              </div>
            </div>
          </div>;
        })}
        {!visible.length && <p className="py-10 text-center text-sm text-slate-500">Không tìm thấy câu phù hợp. Thử xóa bớt bộ lọc.</p>}
      </div>
      </div>
    </details>
  );
}

export const DEMO_LOGIN_EMAILS = [
  "admin@example.test",
  "khaothi@email.com",
  "giamthia@email.com",
  "giamthib@email.com",
  "giamthic@email.com",
  "tuluana@email.com",
  "tuluanb@email.com",
  "tuluanc@email.com",
  "tuluand@email.com",
] as const;

