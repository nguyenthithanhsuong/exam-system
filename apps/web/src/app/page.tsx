"use client";
import { useCallback, useEffect, useRef, useState } from "react";
const API =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api/prototype";
// Prototype API uses heterogeneous JSON payloads; replace with endpoint DTOs as modules stabilize.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type D = Record<string, any>;
const roles = [
  ["khaothi", "Khảo thí"],
  ["giamthi", "Giám thị"],
  ["sv001", "Sinh viên 001"],
  ["sv002", "Sinh viên 002"],
];
const menus: Record<string, [string, string][]> = {
  KT: [
    ["overview", "Tổng quan"],
    ["questions", "Ngân hàng câu hỏi"],
    ["import", "Import câu hỏi"],
    ["campaigns", "Đợt thi & bộ đề"],
    ["room-admin", "Quản lý phòng"],
    ["assignment", "Phân phòng & phân công"],
    ["results", "Kết quả thi"],
  ],
  GT: [["rooms", "Phòng thi được phân công"]],
  SV: [["exams", "Kỳ thi của tôi"]],
};
const I =
  "w-full bg-white border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 rounded-xl px-3.5 py-2.5 outline-none text-sm";
const B =
  "px-4 py-2.5 bg-[#1E4DB7] hover:bg-blue-800 text-white rounded-xl text-sm font-semibold disabled:opacity-40 disabled:cursor-not-allowed";
const C =
  "bg-white border border-slate-200 rounded-2xl p-5 shadow-[0_2px_12px_rgba(31,41,55,.035)]";
// datetime-local represents Vietnam wall time, independent of the browser's timezone.
function vietnamDateTimeToIso(value: string): string {
  if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(value)) throw Error('Chọn ngày và giờ bắt đầu (GMT+7).');
  const d = new Date(`${value}:00+07:00`);
  if (!Number.isFinite(d.getTime()) || new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Ho_Chi_Minh', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(d).replace(' ', 'T') !== value) throw Error('Ngày/giờ bắt đầu không hợp lệ.');
  return d.toISOString();
}
function displayVietnamDateTime(value: string | Date | null | undefined): string {
  return value ? new Date(value).toLocaleString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh', hour12: false }) : '—';
}
const initQ = {
  id: "",
  type: "MCQ_SINGLE",
  content: "",
  difficulty: 1,
  score: 1,
  options: ["", "", "", ""],
  correct: ["A"],
};
function errorMessage(e: unknown) {
  return e instanceof Error ? e.message : String(e);
}
function formatScore(value: number) {
  return Number(value).toLocaleString("vi-VN", { maximumFractionDigits: 2 });
}
function stateName(s: string) {
  return (
    (
      {
        WAITING: "Chờ mở đề",
        IN_PROGRESS: "Đang làm",
        SUBMITTED: "Đã nộp",
        AUTO_SUBMITTED: "Tự nộp",
        EXPELLED: "Đình chỉ",
        NOT_JOINED: "Chưa đăng nhập",
      } as D
    )[s] || s
  );
}
function Heading({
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
function Chip({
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
function CampaignDetail({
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
    return {
      id: pq.id,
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
  const single = rows.filter((r) => r.type === "MCQ_SINGLE").length,
    multi = rows.filter((r) => r.type === "MCQ_MULTI").length;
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
  return (
    <section className={`${C} mt-5 space-y-4`}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="font-bold text-lg">
            Chi tiết đợt thi: {campaign?.name || "—"}
          </h3>
          <p className="text-sm text-slate-500 mt-1">
            {cs?.subject_id_relation?.code} · {cs?.subject_id_relation?.name} ·{" "}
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
            </select>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 text-left text-slate-600">
                <tr>
                  {[
                    "STT",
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
              <tbody>
                {shown.map((r) => (
                  <tr key={r.id} className="border-t align-top">
                    <td className="p-3 font-semibold">{r.no}</td>
                    <td className="p-3 min-w-[320px]">
                      <p className="font-medium">{r.content}</p>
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
                            {o.key}. {o.text}
                            {o.correct ? " ✓" : ""}
                          </li>
                        ))}
                      </ul>
                    </td>
                    <td className="p-3 whitespace-nowrap">
                      <Chip tone="gray">
                        {r.type === "MCQ_MULTI" ? "Multiple" : "Single"}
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
type BankQuestion = {
  id: string;
  type: string;
  status: string;
  difficulty_level: number;
  default_score: number | string;
  current_version?: number;
  pool_id_relation?: { subject_id?: string };
  question_versions_question_id_rel?: { content?: string; options_snapshot?: { key: string; text: string; correct: boolean }[] }[];
};

type SubjectOption = { id: string; code?: string; name: string };

function PaperQuestionPicker({ questions, subjects, campaignSubjectId, selected, onSelectionChange, onDifficultyChange, disabled }: {
  questions: BankQuestion[];
  subjects: SubjectOption[];
  campaignSubjectId: string | null;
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

  const allowed = questions.filter(q => q.status === 'ACTIVE' && !!campaignSubjectId && q.pool_id_relation?.subject_id === campaignSubjectId);
  const selectedSet = new Set(selected);
  const from = scoreFrom.trim() === '' ? null : Number(scoreFrom);
  const to = scoreTo.trim() === '' ? null : Number(scoreTo);
  const badRange = (from !== null && (!Number.isFinite(from) || from < 0)) || (to !== null && (!Number.isFinite(to) || to < 0)) || (from !== null && to !== null && from > to);
  const normalized = query.trim().toLocaleLowerCase('vi');
  const visible = (badRange ? [] : allowed.filter(q => {
    const v = q.question_versions_question_id_rel?.[0];
    const text = [v?.content || '', ...(v?.options_snapshot || []).map(o => o.text)].join(' ').toLocaleLowerCase('vi');
    const score = Number(q.default_score);
    return (subjectId === 'ALL' || q.pool_id_relation?.subject_id === subjectId)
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
          <select className={`${I} mt-1`} value={campaignSubjectId || subjectId} disabled={!!campaignSubjectId} onChange={e => setSubjectId(e.target.value)}>
            <option value="ALL">-- Chọn đợt thi trước --</option>
            {subjects.filter(s => s.id === campaignSubjectId).map(s => <option key={s.id} value={s.id}>{s.code ? `${s.code} · ` : ''}{s.name}</option>)}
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
      {campaignSubjectId ? <p className="text-xs text-blue-700">Chỉ hiển thị câu hỏi thuộc môn của đợt thi đang được chọn ở mục 'Chọn đợt để thiết kế đề'.</p> : <p className="text-sm text-amber-700">Hãy chọn một đợt thi ở cột bên trái để xem các câu hỏi đúng môn.</p>}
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
                {details && <ul className="text-xs space-y-1 rounded-lg bg-white p-3 border">{(v?.options_snapshot || []).map(o => <li key={o.key} className={o.correct ? 'font-semibold text-emerald-700' : 'text-slate-600'}>{o.key}. {o.text}{o.correct ? ' ✓' : ''}</li>)}{!(v?.options_snapshot?.length) && <li>Không có đáp án trắc nghiệm.</li>}</ul>}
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

export default function Home() {
  const [auth, setAuth] = useState<{ token: string; user: D } | null>(null),
    [login, setLogin] = useState({
      username: "khaothi",
      password: "Demo12345!",
    }),
    [tab, setTab] = useState("overview"),
    [data, setData] = useState<D>({}),
    [error, setError] = useState(""),
    [info, setInfo] = useState(""),
    [busy, setBusy] = useState(false),
    [subject, setSubject] = useState("");
  const [question, setQuestion] = useState({ ...initQ }),
    [importText, setImportText] = useState(""),
    [importRows, setImportRows] = useState<D[]>([]),
    [campaignName, setCampaignName] = useState(""),
    [selectedCampaign, setSelectedCampaign] = useState(""),
    [selectedQuestions, setSelectedQuestions] = useState<string[]>([]),
    [selectedStudents, setSelectedStudents] = useState<string[]>([]),
    [studentsExpanded, setStudentsExpanded] = useState(false),
    [selectedProctor, setSelectedProctor] = useState(""),
    [selectedRoom, setSelectedRoom] = useState(""),
    [minutes, setMinutes] = useState(30),
    [startTimeVN, setStartTimeVN] = useState(""),
    [autoStart, setAutoStart] = useState(true),
    [monitorRoom, setMonitorRoom] = useState(""),
    [monitor, setMonitor] = useState<D[]>([]),
    [attemptId, setAttemptId] = useState(""),
    [exam, setExam] = useState<D | null>(null),
    [activeQuestion, setActiveQuestion] = useState(0),
    [saveState, setSaveState] = useState(""),
    [now, setNow] = useState(0);
  const [searchQ, setSearchQ] = useState(""),
    [sortQ, setSortQ] = useState("az"),
    [filterQ, setFilterQ] = useState("ALL"),
    [selectedBank, setSelectedBank] = useState<string[]>([]);
  const [resultCampaignFilter, setResultCampaignFilter] = useState("ALL"),
    [resultSubjectFilter, setResultSubjectFilter] = useState("ALL"),
    [resultSearch, setResultSearch] = useState(""),
    [resultSort, setResultSort] = useState("name-asc");
  const [questionFormOpen, setQuestionFormOpen] = useState(false),
    [questionSubjectFilter, setQuestionSubjectFilter] = useState("ALL");
  const [editingCampaignId, setEditingCampaignId] = useState("");
  const [detail, setDetail] = useState<{
    campaignId: string;
    paper: D | null;
  } | null>(null);
  const [editingRoomId, setEditingRoomId] = useState(""),
    [roomForm, setRoomForm] = useState({
      code: "",
      name: "",
      location: "",
      capacity: "",
    });
  const [newSubjectCode, setNewSubjectCode] = useState(""),
    [newSubjectName, setNewSubjectName] = useState("");
  const [editingSubject, setEditingSubject] = useState("");
  const [importValidated, setImportValidated] = useState(false),
    [importIssues, setImportIssues] = useState<
      { row: number; issues: string[] }[]
    >([]),
    [advancedJson, setAdvancedJson] = useState(false);
  const [seqs, setSeqs] = useState<Record<string, number>>({});
  const [docErrors, setDocErrors] = useState<
    { block: number; message: string }[]
  >([]);
  const cancelSubjectEdit = () => {
    setEditingSubject("");
    setNewSubjectCode("");
    setNewSubjectName("");
  };
  const role = auth?.user?.roles?.[0] || "";
  const questionPaneRef = useRef<HTMLElement | null>(null);
  const api = useCallback(
    async (path: string, method = "GET", body?: unknown) => {
      const r = await fetch(`${API}${path}`, {
        method,
        headers: {
          ...(auth ? { Authorization: `Bearer ${auth.token}` } : {}),
          ...(body !== undefined ? { "Content-Type": "application/json" } : {}),
        },
        body: body === undefined ? undefined : JSON.stringify(body),
        cache: "no-store",
      });
      const j = await r.json().catch(() => ({}));
      if (!r.ok)
        throw Error(
          Array.isArray(j.message)
            ? j.message.join("; ")
            : j.message || `HTTP ${r.status}`,
        );
      return j;
    },
    [auth],
  );
  const run = async (f: () => Promise<void>) => {
    setBusy(true);
    setError("");
    setInfo("");
    try {
      await f();
    } catch (e: unknown) {
      setError(errorMessage(e));
    } finally {
      setBusy(false);
    }
  };
  const refresh = useCallback(async () => {
    if (!auth) return;
    if (role === "KT") {
      const [
        overview,
        subjects,
        questions,
        campaigns,
        rooms,
        examRooms,
        results,
        students,
        proctors,
      ] = await Promise.all(
        [
          "/overview",
          "/subjects",
          "/questions",
          "/campaigns",
          "/rooms",
          "/exam-rooms",
          "/results",
          "/students",
          "/proctors",
        ].map((x) => api(x)),
      );
      setData({
        overview,
        subjects,
        questions,
        campaigns,
        rooms,
        examRooms,
        results,
        students,
        proctors,
      });
      setSubject((v) => v || subjects[0]?.id || "");
      setSelectedProctor((v) => v || proctors[0]?.id || "");
    } else if (role === "GT") {
      setData({ rooms: await api("/rooms") });
    } else {
      setData({ registrations: await api("/student/exams") });
    }
  }, [auth, api, role]);
  useEffect(() => {
    const timer = setTimeout(() => {
      void refresh().catch((e) => setError(errorMessage(e)));
    }, 0);
    return () => clearTimeout(timer);
  }, [refresh]);
  useEffect(() => {
    if (tab !== "questions" || role !== "KT") return;
    void refresh().catch((e) => setError(errorMessage(e)));
  }, [tab, role, refresh]);
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  useEffect(() => {
    if (role !== "GT" || !monitorRoom) return;
    let alive = true;
    const load = async () => {
      try {
        const v = await api(`/rooms/${monitorRoom}/monitor`);
        if (alive) setMonitor(v);
      } catch (e: unknown) {
        if (alive) setError(errorMessage(e));
      }
    };
    load();
    const timer = setInterval(load, 2500);
    return () => {
      alive = false;
      clearInterval(timer);
    };
  }, [role, monitorRoom, api]);
  const examStatus = exam?.status;
  useEffect(() => {
    if (tab === "exam" && exam?.active)
      questionPaneRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
  }, [activeQuestion, tab, exam?.active]);
  useEffect(() => {
    if (
      role !== "SV" ||
      !attemptId ||
      !["IN_PROGRESS", "WAITING"].includes(examStatus)
    )
      return;
    const t = setInterval(async () => {
      try {
        const a = await api(`/student/attempt/${attemptId}`);
        setExam((old) =>
          old
            ? {
                ...a,
                questions: a.questions.length ? a.questions : old.questions,
              }
            : a,
        );
      } catch {}
    }, 4000);
    return () => clearInterval(t);
  }, [api, role, attemptId, examStatus]);
  const signIn = () =>
    run(async () => {
      const r = await fetch(`${API}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(login),
      });
      const j = await r.json();
      if (!r.ok) throw Error(j.message || "Login failed");
      setAuth(j);
      setTab(
        j.user.roles[0] === "SV"
          ? "exams"
          : j.user.roles[0] === "GT"
            ? "rooms"
            : "overview",
      );
      setExam(null);
      setAttemptId("");
      setData({});
    });
  const logout = () => {
    setAuth(null);
    setData({});
    setExam(null);
    setAttemptId("");
    setMonitorRoom("");
    setError("");
  };
  const setQ = (k: string, v: unknown) =>
    setQuestion((q) => ({ ...q, [k]: v }));
  const serializeQ = () => ({
    subjectId: subject,
    type: question.type,
    content: question.content,
    difficulty: Number(question.difficulty),
    score: Number(question.score),
    options: question.options.map((text, i) => ({
      key: String.fromCharCode(65 + i),
      text,
      correct: question.correct.includes(String.fromCharCode(65 + i)),
    })),
  });
  const saveQuestion = () =>
    run(async () => {
      if (question.id)
        await api(`/questions/${question.id}`, "PATCH", serializeQ());
      else await api("/questions", "POST", serializeQ());
      setQuestion({ ...initQ });
      setInfo("Câu hỏi đã được lưu theo phiên bản.");
      await refresh();
    });
  const editQuestion = (q: D) => {
    const v = q.question_versions_question_id_rel?.[0] || {};
    const opts = Array.isArray(v.options_snapshot) ? v.options_snapshot : [];
    setQuestion({
      id: q.id,
      type: q.type,
      content: v.content || "",
      difficulty: q.difficulty_level,
      score: Number(q.default_score),
      options: Array.from({ length: 4 }, (_, i) => opts[i]?.text || ""),
      correct: opts.filter((o: D) => o.correct).map((o: D) => o.key),
    });
    setTab("questions");
    setQuestionFormOpen(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const archiveQuestion = (q: D) =>
    run(async () => {
      if (
        !window.confirm(
          `Lưu trữ câu hỏi này? Câu hỏi đã sử dụng trong đề thi vẫn được giữ lại.`,
        )
      )
        return;
      await api(`/questions/${q.id}`, "DELETE");
      setInfo("Đã lưu trữ câu hỏi.");
      await refresh();
    });
  const restoreQuestion = (q: D) =>
    run(async () => {
      await api(`/questions/${q.id}/restore`, "POST");
      setInfo("Đã khôi phục câu hỏi.");
      await refresh();
    });
  const parseDocx = (file: File) =>
    run(async () => {
      setImportValidated(false);
      setImportIssues([]);
      if (!file.name.toLowerCase().endsWith(".docx"))
        throw Error("Chỉ hỗ trợ file Word .docx.");
      if (file.size > 4 * 1024 * 1024)
        throw Error("Tệp .docx phải nhỏ hơn hoặc bằng 4 MB.");
      setImportRows([]);
      setDocErrors([]);
      const base64 = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onerror = () => reject(Error("Không thể đọc tệp Word."));
        reader.onload = () => {
          if (typeof reader.result !== "string")
            return reject(Error("Định dạng dữ liệu tệp không hợp lệ."));
          const encoded = reader.result.split(",")[1];
          if (!encoded) return reject(Error("Tệp Word không có dữ liệu."));
          resolve(encoded);
        };
        reader.readAsDataURL(file);
      });
      const parsed = await api("/questions/import-docx/preview", "POST", {
        base64,
      });
      const items: Array<D> = Array.isArray(parsed.items) ? parsed.items : [];
      const issues: Array<{ block: number; message: string }> = Array.isArray(
        parsed.errors,
      )
        ? parsed.errors
        : [];
      setImportRows(items);
      setDocErrors(issues);
      if (!issues.length && items.length) {
        const check = await api("/questions/import/preview", "POST", {
          subjectId: subject,
          items,
        });
        setImportIssues(
          check.rows
            .filter((r: D) => !r.valid)
            .map((r: D) => ({ row: r.row, issues: r.issues })),
        );
        setImportValidated(check.errorCount === 0);
      }
      setInfo(
        `Đọc được ${items.length} câu hỏi; ${issues.length} lỗi. Kiểm tra bản xem trước trước khi lưu.`,
      );
    });
  const parseImport = () =>
    run(async () => {
      setImportValidated(false);
      setImportIssues([]);
      const source = importText.trim();
      if (!source)
        throw Error(
          "JSON đang trống. Hãy chọn tệp có dữ liệu hoặc dán nội dung JSON trước khi kiểm tra.",
        );
      let parsed: D | D[];
      try {
        parsed = JSON.parse(source);
      } catch {
        throw Error(
          "JSON không hợp lệ hoặc bị thiếu dữ liệu. Hãy kiểm tra tệp/nội dung JSON rồi thử lại.",
        );
      }
      const rows = Array.isArray(parsed) ? parsed : parsed?.items;
      if (!Array.isArray(rows))
        throw Error(
          "JSON phải là một mảng câu hỏi hoặc object có trường items",
        );
      if (!rows.length) throw Error("JSON không có câu hỏi nào để kiểm tra");
      setImportRows(rows);
      setDocErrors([]);
      const result = await api("/questions/import/preview", "POST", {
        subjectId: subject,
        items: rows,
      });
      setImportIssues(
        result.rows
          .filter((r: D) => !r.valid)
          .map((r: D) => ({ row: r.row, issues: r.issues })),
      );
      setImportValidated(result.errorCount === 0);
      setInfo(
        `Đã kiểm tra ${rows.length} câu hỏi; ${result.errorCount} câu cần sửa.`,
      );
    });
  const updateImportRow = (index: number, update: (row: D) => D) => {
    setImportRows((rows) =>
      rows.map((row, i) => (i === index ? update(row) : row)),
    );
    setImportValidated(false);
    setImportIssues([]);
  };
  const validateImportRows = () =>
    run(async () => {
      if (!importRows.length) throw Error("Chưa có câu hỏi để kiểm tra.");
      const result = await api("/questions/import/preview", "POST", {
        subjectId: subject,
        items: importRows,
      });
      setImportIssues(
        result.rows
          .filter((r: D) => !r.valid)
          .map((r: D) => ({ row: r.row, issues: r.issues })),
      );
      setImportValidated(result.errorCount === 0);
      setInfo(
        `Đã kiểm tra ${importRows.length} câu hỏi; ${result.errorCount} câu cần sửa.`,
      );
    });
  const importSubmit = () =>
    run(async () => {
      if (!importValidated || docErrors.length || importIssues.length)
        throw Error("Cần kiểm tra và xử lý tất cả cảnh báo trước khi xác nhận");
      const rows = await api("/questions/import", "POST", {
        subjectId: subject,
        items: importRows,
      });
      const ok = rows.filter((x: D) => x.success).length;
      setInfo(`Import thành công ${ok}/${rows.length}.`);
      setImportRows([]);
      setImportValidated(false);
      setImportIssues([]);
      setImportText("");
      setDocErrors([]);
      setSelectedBank([]);
      setSearchQ("");
      setSortQ("az");
      setFilterQ("ALL");
      setQuestionSubjectFilter(subject);
      await refresh();
      setTab("questions");
    });
  const addSubject = () =>
    run(async () => {
      if (editingSubject) {
        await api(`/subjects/${editingSubject}`, "PATCH", {
          code: newSubjectCode,
          name: newSubjectName,
        });
        setEditingSubject("");
        setNewSubjectCode("");
        setNewSubjectName("");
        await refresh();
        setInfo("Đã cập nhật học phần.");
        return;
      }
      const created = await api("/subjects", "POST", {
        code: newSubjectCode,
        name: newSubjectName,
      });
      setNewSubjectCode("");
      setNewSubjectName("");
      await refresh();
      setSubject(created.id);
      setInfo("Đã tạo học phần và ngân hàng câu hỏi.");
    });
  const deleteSubject = (s: D) =>
    run(async () => {
      if (
        !window.confirm(
          `Xóa học phần ${s.code} — ${s.name}? Chỉ học phần chưa được dùng trong ngân hàng câu hỏi, cấu trúc kiến thức, quy tắc chọn đề hoặc đợt thi mới được xóa.`,
        )
      )
        return;
      await api(`/subjects/${s.id}`, "DELETE");
      if (subject === s.id) {
        const replacement = (data.subjects || []).find((item: D) => item.id !== s.id);
        setSubject(replacement?.id || "");
      }
      if (questionSubjectFilter === s.id) setQuestionSubjectFilter("ALL");
      if (editingSubject === s.id) {
        setEditingSubject("");
        setNewSubjectCode("");
        setNewSubjectName("");
      }
      await refresh();
      setInfo("Đã xóa học phần.");
    });
  const deleteArchivedQuestions = () =>
    run(async () => {
      const ids = selectedBank.filter((id) =>
        (data.questions || []).some(
          (q: D) => q.id === id && q.status === "ARCHIVED",
        ),
      );
      if (!ids.length) return;
      if (
        !window.confirm(
          `XÓA VĨNH VIỄN ${ids.length} câu hỏi đã lưu trữ? Thao tác này sẽ xóa các phiên bản, nguồn import, câu trong đề thi, lượt làm liên quan, câu trả lời, điểm tự luận và kết quả/phiên bản kết quả của các lượt làm liên quan. Đề thi và bài làm sẽ bị ảnh hưởng. Không thể hoàn tác.`,
        )
      )
        return;
      const result = await api("/questions/permanent-delete", "POST", { ids });
      setSelectedBank((old) => old.filter((id) => !ids.includes(id)));
      await refresh();
      setInfo(
        `Đã xóa ${result.deleted} câu hỏi; ${result.removedPaperQuestions} câu khỏi đề thi và ${result.removedAttemptQuestions} câu khỏi lượt làm; ${result.invalidatedResults} kết quả bị vô hiệu hóa.`,
      );
    });
  const batchBank = (action: "archive" | "restore") =>
    run(async () => {
      if (!selectedBank.length) return;
      if (
        !confirm(
          `${action === "archive" ? "Lưu trữ" : "Khôi phục"} ${selectedBank.length} câu hỏi?`,
        )
      )
        return;
      await api("/questions/batch", "POST", { action, ids: selectedBank });
      setSelectedBank([]);
      await refresh();
      setInfo("Đã cập nhật câu hỏi.");
    });
  const filteredBank = (data.questions || [])
    .filter((q: D) => {
      const version = q.question_versions_question_id_rel?.[0] || {};
      const searchable = [
        version.content,
        ...(version.options_snapshot || []).map((o: D) => o.text),
      ]
        .join(" ")
        .toLocaleLowerCase("vi");
      return (
        (questionSubjectFilter === "ALL" ||
          q.pool_id_relation?.subject_id === questionSubjectFilter) &&
        (filterQ === "ALL" || q.status === filterQ) &&
        searchable.includes(searchQ.toLocaleLowerCase("vi"))
      );
    })
    .sort((a: D, b: D) => {
      const va = a.question_versions_question_id_rel?.[0]?.content || "",
        vb = b.question_versions_question_id_rel?.[0]?.content || "";
      return sortQ === "az"
        ? va.localeCompare(vb, "vi")
        : sortQ === "za"
          ? vb.localeCompare(va, "vi")
          : sortQ === "hard"
            ? b.difficulty_level - a.difficulty_level
            : a.difficulty_level - b.difficulty_level;
    });
  const filteredResults = (data.results || [])
    .filter((r: D) => {
      const reg = r.attempt_id_relation?.registration_id_relation;
      const room = reg?.session_room_id_relation;
      const ss = room?.session_subject_id_relation;
      const campaign = ss?.session_id_relation?.campaign_id_relation;
      const course = ss?.campaign_subject_id_relation?.subject_id_relation;
      const student = reg?.student_id_relation;
      const name = student?.user_id_relation?.full_name || "";
      const code = student?.student_code || "";
      return (
        (resultCampaignFilter === "ALL" ||
          campaign?.id === resultCampaignFilter) &&
        (resultSubjectFilter === "ALL" || course?.id === resultSubjectFilter) &&
        `${name} ${code}`
          .toLocaleLowerCase("vi")
          .includes(resultSearch.trim().toLocaleLowerCase("vi"))
      );
    })
    .sort((a: D, b: D) => {
      const regA = a.attempt_id_relation?.registration_id_relation;
      const regB = b.attempt_id_relation?.registration_id_relation;
      const nameA =
        regA?.student_id_relation?.user_id_relation?.full_name || "";
      const nameB =
        regB?.student_id_relation?.user_id_relation?.full_name || "";
      const scoreA = Number(a.mcq_score ?? -1),
        scoreB = Number(b.mcq_score ?? -1);
      return resultSort === "name-desc"
        ? nameB.localeCompare(nameA, "vi")
        : resultSort === "score-desc"
          ? scoreB - scoreA
          : resultSort === "score-asc"
            ? scoreA - scoreB
            : resultSort === "oldest"
              ? new Date(a.attempt_id_relation?.generated_at || 0).getTime() -
                new Date(b.attempt_id_relation?.generated_at || 0).getTime()
              : resultSort === "newest"
                ? new Date(b.attempt_id_relation?.generated_at || 0).getTime() -
                  new Date(a.attempt_id_relation?.generated_at || 0).getTime()
                : nameA.localeCompare(nameB, "vi");
    });
  const buildPaper = () =>
    run(async () => {
      if (!selectedCampaign) throw Error("Chọn đợt thi");
      const campaign = (data.campaigns || []).find((c: D) => c.id === selectedCampaign);
      const targetSubject = campaign?.campaign_subjects_campaign_id_rel?.[0]?.subject_id;
      if (!targetSubject) throw Error("Không xác định được môn học của đợt thi.");
      const validIds = new Set((data.questions || []).filter((q: D) => q.status === "ACTIVE" && q.pool_id_relation?.subject_id === targetSubject).map((q: D) => q.id));
      if (!selectedQuestions.length || selectedQuestions.some(id => !validIds.has(id))) {
        throw Error("Danh sách chọn chứa câu ngoài môn học hoặc đã không còn hợp lệ. Hãy chọn lại câu hỏi.");
      }
      const x = await api(`/campaigns/${selectedCampaign}/paper`, "POST", {
        questionIds: selectedQuestions,
        shuffleQuestions: true,
        shuffleOptions: true,
      });
      setInfo(
        `Đã khóa đề ${x.paper_questions_paper_id_rel?.length || selectedQuestions.length} câu.`,
      );
      await refresh();
    });
  const schedule = () =>
    run(async () => {
      if (!selectedCampaign) throw Error("Chọn đợt thi");
      if (!selectedStudents.length) {
        setStudentsExpanded(true);
        throw Error("Phải chọn ít nhất một sinh viên trước khi tạo phiên thi.");
      }
      const isoStart = vietnamDateTimeToIso(startTimeVN);
      if (new Date(isoStart).getTime() <= Date.now()) throw Error('Giờ bắt đầu phải ở tương lai (GMT+7).');
      const a = await api(`/campaigns/${selectedCampaign}/schedule`, "POST", {
        startTime: isoStart,
        autoStart,
        studentIds: selectedStudents,
        proctorId: selectedProctor,
        roomId: selectedRoom || undefined,
        minutes,
      });
      setInfo(`Đã tạo phiên thi lúc ${displayVietnamDateTime(a.startTime)} (GMT+7), phân ${a.registered} sinh viên. ${autoStart ? "Đề tự động mở theo lịch." : "Giám thị phát đề sau giờ đã đặt."}`);
      await refresh();
    });
  const viewCampaign = (id: string) =>
    run(async () => {
      const p = await api(`/campaigns/${id}/paper`);
      setDetail({ campaignId: id, paper: p?.id ? p : null });
    });
  const getExam = (id: string) =>
    run(async () => {
      const a = await api(`/student/attempt/${id}`);
      setAttemptId(id);
      setExam(a);
      setTab("exam");
      setActiveQuestion(0);
    });
  const enter = (regId: string) =>
    run(async () => {
      const a = await api(`/student/enter/${regId}`, "POST");
      const detail = await api(`/student/attempt/${a.attemptId}`);
      setAttemptId(a.attemptId);
      setExam(detail);
      setTab("exam");
      setActiveQuestion(0);
    });
  const answer = (q: D, selected: string[], flagged = q.flagged) =>
    run(async () => {
      setSaveState("Đang lưu lên server…");
      const seq = Math.max(seqs[q.id] || 0, q.version || 0) + 1;
      setSeqs((v) => ({ ...v, [q.id]: seq }));
      const result = await api(
        `/student/attempt/${attemptId}/answers/${q.id}`,
        "PATCH",
        { selected, flagged, seq },
      );
      if (result.stale) throw Error("Phiên bản lưu cũ bị từ chối");
      setExam((v: D | null) =>
        v
          ? {
              ...v,
              questions: v.questions.map((x: D) =>
                x.id === q.id ? { ...x, selected, flagged, version: seq } : x,
              ),
            }
          : v,
      );
      setSaveState(
        `Đã lưu trên server · ${new Date().toLocaleTimeString("vi-VN")}`,
      );
    });
  const current = exam?.questions?.[activeQuestion];
  const remaining = exam
    ? Math.max(0, Math.floor((new Date(exam.deadline).getTime() - now) / 1000))
    : 0;
  if (!auth)
    return (
      <main className="min-h-screen bg-[#F5F7FA] grid lg:grid-cols-2">
        <div className="hidden lg:flex bg-[#2E3F62] text-white p-14 flex-col justify-between">
          <div className="text-sm font-bold tracking-[.22em]">EXAM SYSTEM</div>
          <div>
            <div className="w-16 h-1 rounded bg-blue-300 mb-7" />
            <h1 className="text-5xl font-bold leading-tight">
              Nền tảng tổ chức
              <br />
              thi trên máy tính
            </h1>
            <p className="text-slate-200 mt-6 max-w-lg leading-8">
              Quản lý ngân hàng câu hỏi, tổ chức kỳ thi, giám sát tiến độ trực
              tiếp và tổng hợp kết quả — một hệ thống thống nhất.
            </p>
          </div>
          <p className="text-sm text-slate-300">
            PROTOTYPE · PHÒNG KHẢO THÍ & ĐẢM BẢO CHẤT LƯỢNG
          </p>
        </div>
        <div className="grid place-items-center p-6">
          <section className="w-full max-w-md bg-white border border-slate-200 rounded-3xl p-8 shadow-sm">
            <div className="flex items-center gap-3 mb-8">
              <div className="bg-blue-700 text-white rounded-xl p-3 font-bold">
                ES
              </div>
              <div>
                <h2 className="font-bold text-xl">Đăng nhập</h2>
                <p className="text-xs text-slate-500">
                  Hệ thống thi trên máy tính · Demo
                </p>
              </div>
            </div>
            <label className="text-sm font-semibold">Vai trò / tài khoản</label>
            <select
              className={`${I} mt-2 mb-5`}
              value={login.username}
              onChange={(e) =>
                setLogin((v) => ({ ...v, username: e.target.value }))
              }
            >
              {roles.map(([id, name]) => (
                <option key={id} value={id}>
                  {name} — {id}
                </option>
              ))}
            </select>
            <label className="text-sm font-semibold">Mật khẩu</label>
            <input
              type="password"
              className={`${I} mt-2 mb-5`}
              value={login.password}
              onChange={(e) =>
                setLogin((v) => ({ ...v, password: e.target.value }))
              }
              onKeyDown={(e) => e.key === "Enter" && signIn()}
            />
            <button className={`${B} w-full`} disabled={busy} onClick={signIn}>
              Đăng nhập vào hệ thống
            </button>
            {error && (
              <p className="bg-red-50 text-red-700 rounded-lg p-3 text-sm mt-4">
                {error}
              </p>
            )}
            <p className="text-xs text-slate-400 mt-6 leading-5">
              Môi trường trình diễn nội bộ. Không sử dụng dữ liệu thí sinh thật.
            </p>
          </section>
        </div>
      </main>
    );
  return (
    <main className="min-h-screen bg-[#F5F7FA] text-[#1F2937] flex">
      <aside className="hidden lg:flex fixed left-0 top-0 bottom-0 w-[248px] bg-[#2E3F62] text-white flex-col">
        <div className="p-6 border-b border-white/10">
          <div className="text-xl font-bold tracking-wide">
            EXAM<span className="text-blue-300">SYSTEM</span>
          </div>
          <p className="text-[11px] text-slate-300 mt-1">
            Hệ thống quản lý thi
          </p>
        </div>
        <div className="px-3 pt-7 pb-3 text-[11px] uppercase tracking-widest text-slate-400">
          Điều hướng
        </div>
        <nav className="px-3 space-y-1">
          {(menus[role] || []).map(([id, label]) => (
            <button
              key={id}
              onClick={() => setTab(id)}
              className={`w-full text-left rounded-xl px-4 py-3 text-sm transition ${tab === id ? "bg-[#4777cf] text-white font-semibold" : "hover:bg-white/10 text-slate-200"}`}
            >
              {label}
            </button>
          ))}
          {role === "SV" && exam && (
            <button
              onClick={() => setTab("exam")}
              className={`w-full text-left rounded-xl px-4 py-3 text-sm ${tab === "exam" ? "bg-[#4777cf]" : "hover:bg-white/10"}`}
            >
              Bài thi hiện tại
            </button>
          )}
        </nav>
        <div className="mt-auto p-5 text-xs text-slate-400 border-t border-white/10">
          University Examination Prototype
          <br />
          Version 2.0
        </div>
      </aside>
      <div className="flex-1 lg:ml-[248px] min-w-0">
        <header className="bg-white border-b border-slate-200 px-5 lg:px-9 py-4 sticky top-0 z-20 flex items-center justify-between gap-4">
          <div>
            <p className="text-xs text-slate-500">
              Trang chủ /{" "}
              {menus[role]?.find((m) => m[0] === tab)?.[1] || "Bài thi"}
            </p>
            <h1 className="text-lg font-bold mt-1">
              {role === "KT"
                ? "Hệ thống khảo thí"
                : role === "GT"
                  ? "Giám sát phòng thi"
                  : "Không gian làm bài thi"}
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-right hidden sm:block">
              <div className="text-sm font-semibold">{auth.user.full_name}</div>
              <div className="text-xs text-slate-500">
                {role === "KT"
                  ? "Cán bộ khảo thí"
                  : role === "GT"
                    ? "Giám thị"
                    : "Sinh viên"}
              </div>
            </div>
            <button
              onClick={logout}
              className="rounded-xl px-3.5 py-2 border border-slate-200 text-sm hover:bg-slate-50"
            >
              Đăng xuất
            </button>
          </div>
        </header>
        <div className="lg:hidden flex gap-2 overflow-x-auto px-4 py-3">
          {(menus[role] || []).map(([id, label]) => (
            <button
              key={id}
              onClick={() => setTab(id)}
              className={`whitespace-nowrap px-3 py-2 rounded-lg text-xs ${tab === id ? "bg-blue-700 text-white" : "bg-white border"}`}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="p-4 lg:p-9 max-w-[1450px] mx-auto space-y-5">
          {error && (
            <div className="rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm p-4 flex justify-between gap-3">
              {error}
              <button onClick={() => setError("")}>✕</button>
            </div>
          )}
          {info && (
            <div className="rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm p-4 flex justify-between gap-3">
              {info}
              <button onClick={() => setInfo("")}>✕</button>
            </div>
          )}
          {role === "KT" && (
            <>
              {tab === "overview" && (
                <>
                  <Heading
                    title="Tổng quan hoạt động"
                    sub="Thống kê tổng hợp dữ liệu đang lưu trong PostgreSQL"
                    action={
                      <button className={B} onClick={() => run(refresh)}>
                        Làm mới dữ liệu
                      </button>
                    }
                  />
                  <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4">
                    {[
                      ["questions", "Câu hỏi trong ngân hàng"],
                      ["campaigns", "Đợt thi đã tạo"],
                      ["rooms", "Phòng thi trong phiên"],
                      ["attempts", "Lượt thi"],
                    ].map(([key, label]) => (
                      <section className={C} key={key}>
                        <div className="text-slate-500 text-sm">{label}</div>
                        <div className="text-4xl mt-5 font-bold text-slate-900">
                          {data.overview?.[key] ?? "—"}
                        </div>
                        <div className="h-1 rounded bg-blue-100 mt-5" />
                      </section>
                    ))}
                  </div>
                  <section className={C}>
                    <Heading title="Quy trình vận hành" />
                    <div className="grid md:grid-cols-5 gap-3 text-sm">
                      {[
                        "1. Nhập câu hỏi",
                        "2. Tạo đợt & đề",
                        "3. Phân công",
                        "4. Giám thị mở đề",
                        "5. Xem kết quả",
                      ].map((x, i) => (
                        <div
                          key={x}
                          className="rounded-xl bg-slate-50 border border-slate-100 p-4"
                        >
                          <Chip>{`Giai đoạn ${i + 1}`}</Chip>
                          <p className="font-semibold mt-3">{x}</p>
                        </div>
                      ))}
                    </div>
                  </section>
                </>
              )}
              {tab === "questions" && (
                <>
                  <Heading
                    title="Ngân hàng câu hỏi"
                    sub="Thêm mới và chỉnh sửa theo phiên bản; hỗ trợ một đáp án hoặc nhiều đáp án đúng"
                    action={
                      <div className="flex items-center gap-3">
                        <Chip>{data.questions?.length || 0} câu hỏi</Chip>
                        <button type="button" className="rounded-xl border border-slate-200 px-3 py-2 text-sm font-semibold text-blue-700 disabled:opacity-40" disabled={busy} onClick={() => run(refresh)}>
                          Làm mới danh sách
                        </button>
                      </div>
                    }
                  />
                  <section className={`${C} mb-4`}>
                    <h3 className="font-semibold mb-3">
                      {editingSubject
                        ? "Chỉnh sửa học phần"
                        : "Tạo học phần mới"}
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      <input
                        className={`${I} max-w-[170px]`}
                        placeholder="Mã học phần"
                        value={newSubjectCode}
                        onChange={(e) => setNewSubjectCode(e.target.value)}
                      />
                      <input
                        className={`${I} max-w-[320px]`}
                        placeholder="Tên học phần"
                        value={newSubjectName}
                        onChange={(e) => setNewSubjectName(e.target.value)}
                      />
                      <button
                        className={B}
                        disabled={
                          busy ||
                          !newSubjectCode.trim() ||
                          !newSubjectName.trim()
                        }
                        onClick={addSubject}
                      >
                        {editingSubject ? "Lưu thay đổi" : "Tạo học phần"}
                      </button>
                      {editingSubject && (
                        <button
                          className="border rounded-xl px-4 text-sm"
                          onClick={cancelSubjectEdit}
                        >
                          Hủy
                        </button>
                      )}
                    </div>
                  </section>
                  <section className={`${C} mb-4`}>
                    <h3 className="font-semibold mb-3">
                      Danh sách học phần ({data.subjects?.length || 0})
                    </h3>
                    <div className="divide-y">
                      {(data.subjects || []).map((item: D) => (
                        <div
                          key={item.id}
                          className="flex flex-wrap items-center gap-3 py-3"
                        >
                          <div className="min-w-48 flex-1">
                            <span className="font-semibold">{item.code}</span>
                            <span className="ml-3 text-slate-600">
                              {item.name}
                            </span>
                          </div>
                          <Chip
                            tone={item.status === "ACTIVE" ? "green" : "gray"}
                          >
                            {item.status}
                          </Chip>
                          <button
                            className="text-blue-700 text-sm font-semibold"
                            onClick={() => {
                              setEditingSubject(item.id);
                              setNewSubjectCode(item.code);
                              setNewSubjectName(item.name);
                            }}
                          >
                            Sửa
                          </button>
                          <button
                            type="button"
                            className="text-rose-700 text-sm font-semibold disabled:opacity-40"
                            disabled={busy}
                            onClick={() => deleteSubject(item)}
                          >
                            Xóa
                          </button>
                        </div>
                      ))}
                    </div>
                  </section>
                  <div className="grid xl:grid-cols-[420px_1fr] gap-5">
                    <section className={`${C} space-y-4`}>
                      <button
                        type="button"
                        className="w-full flex justify-between items-center text-left font-bold text-lg"
                        aria-expanded={questionFormOpen}
                        onClick={() => setQuestionFormOpen((open) => !open)}
                      >
                        {question.id ? "Chỉnh sửa câu hỏi" : "Tạo câu hỏi mới"}
                        <span>{questionFormOpen ? "−" : "+"}</span>
                      </button>
                      {questionFormOpen && (
                        <div className="space-y-4">
                          <div>
                            <label className="text-sm font-semibold">
                              Học phần
                            </label>
                            <select
                              className={`${I} mt-2`}
                              value={subject}
                              onChange={(e) => setSubject(e.target.value)}
                            >
                              {(data.subjects || []).map((x: D) => (
                                <option key={x.id} value={x.id}>
                                  {x.name}
                                </option>
                              ))}
                            </select>
                          </div>
                          <div>
                            <label className="text-sm font-semibold">
                              Loại câu hỏi
                            </label>
                            <select
                              disabled={!!question.id}
                              className={`${I} mt-2`}
                              value={question.type}
                              onChange={(e) => {
                                setQ("type", e.target.value);
                                setQ("correct", ["A"]);
                              }}
                            >
                              <option value="MCQ_SINGLE">
                                Single choice — 1 đáp án đúng
                              </option>
                              <option value="MCQ_MULTI">
                                Multiple choice — nhiều đáp án đúng
                              </option>
                            </select>
                          </div>
                          <div>
                            <label className="text-sm font-semibold">
                              Nội dung câu hỏi
                            </label>
                            <textarea
                              className={`${I} mt-2 min-h-28`}
                              value={question.content}
                              onChange={(e) => setQ("content", e.target.value)}
                              placeholder="Nhập nội dung câu hỏi..."
                            />
                          </div>
                          <div className="grid grid-cols-2 gap-3">
                            <label className="text-sm font-semibold">
                              Độ khó (1–5)
                              <input
                                className={`${I} mt-2`}
                                type="number"
                                min={1}
                                max={5}
                                value={question.difficulty}
                                onChange={(e) =>
                                  setQ("difficulty", Number(e.target.value))
                                }
                              />
                            </label>
                            <label className="text-sm font-semibold">
                              Điểm mỗi câu
                              <input
                                className={`${I} mt-2`}
                                type="number"
                                min={0}
                                step="0.25"
                                value={question.score}
                                onChange={(e) =>
                                  setQ("score", Number(e.target.value))
                                }
                              />
                            </label>
                          </div>
                          <div className="space-y-2">
                            <label className="text-sm font-semibold">
                              Phương án trả lời{" "}
                              <span className="text-slate-400 font-normal">
                                (chọn đáp án đúng)
                              </span>
                            </label>
                            {question.options.map((text, i) => {
                              const key = String.fromCharCode(65 + i);
                              return (
                                <div
                                  className="flex gap-2 items-center"
                                  key={key}
                                >
                                  <input
                                    type={
                                      question.type === "MCQ_MULTI"
                                        ? "checkbox"
                                        : "radio"
                                    }
                                    name="correct"
                                    checked={question.correct.includes(key)}
                                    onChange={(e) =>
                                      setQ(
                                        "correct",
                                        question.type === "MCQ_SINGLE"
                                          ? [key]
                                          : e.target.checked
                                            ? [...question.correct, key]
                                            : question.correct.filter(
                                                (v) => v !== key,
                                              ),
                                      )
                                    }
                                  />
                                  <span className="text-sm font-bold w-5">
                                    {key}
                                  </span>
                                  <input
                                    className={I}
                                    value={text}
                                    placeholder={`Phương án ${key}`}
                                    onChange={(e) =>
                                      setQ(
                                        "options",
                                        question.options.map((o, j) =>
                                          i === j ? e.target.value : o,
                                        ),
                                      )
                                    }
                                  />
                                </div>
                              );
                            })}
                          </div>
                          <div className="flex gap-2">
                            <button
                              disabled={busy}
                              className={B}
                              onClick={saveQuestion}
                            >
                              {question.id
                                ? "Lưu phiên bản mới"
                                : "Thêm vào ngân hàng"}
                            </button>
                            <button
                              className="border rounded-xl px-4 text-sm"
                              onClick={() => setQuestion({ ...initQ })}
                            >
                              Làm mới
                            </button>
                          </div>
                        </div>
                      )}
                    </section>
                    <section className={C}>
                      <h3 className="font-bold mb-4">Danh sách câu hỏi</h3>
                      <div className="flex flex-wrap gap-2 mb-3">
                        <select
                          aria-label="Lọc theo môn học"
                          className={`${I} min-w-[180px]`}
                          value={questionSubjectFilter}
                          onChange={(e) =>
                            setQuestionSubjectFilter(e.target.value)
                          }
                        >
                          <option value="ALL">Tất cả môn học</option>
                          {(data.subjects || []).map((x: D) => (
                            <option key={x.id} value={x.id}>
                              {x.name}
                            </option>
                          ))}
                        </select>
                        <input
                          aria-label="Tìm câu hỏi"
                          className={`${I} min-w-[170px] flex-1`}
                          placeholder="Tìm câu hỏi hoặc đáp án..."
                          value={searchQ}
                          onChange={(e) => setSearchQ(e.target.value)}
                        />
                        <select
                          aria-label="Sắp xếp câu hỏi"
                          className={`${I} w-auto`}
                          value={sortQ}
                          onChange={(e) => setSortQ(e.target.value)}
                        >
                          <option value="az">A–Z</option>
                          <option value="za">Z–A</option>
                          <option value="hard">Độ khó giảm dần</option>
                          <option value="easy">Độ khó tăng dần</option>
                        </select>
                        <select
                          aria-label="Lọc trạng thái"
                          className={`${I} w-auto`}
                          value={filterQ}
                          onChange={(e) => setFilterQ(e.target.value)}
                        >
                          <option value="ALL">Tất cả</option>
                          <option value="ACTIVE">Đang dùng</option>
                          <option value="ARCHIVED">Đã lưu trữ</option>
                        </select>
                      </div>
                      <div className="flex flex-wrap items-center gap-3 mb-3 text-sm">
                        <label className="flex items-center gap-2">
                          <input
                            type="checkbox"
                            checked={
                              filteredBank.length > 0 &&
                              filteredBank.every((q: D) =>
                                selectedBank.includes(q.id),
                              )
                            }
                            onChange={(e) =>
                              setSelectedBank((old) =>
                                e.target.checked
                                  ? [
                                      ...new Set([
                                        ...old,
                                        ...filteredBank.map((q: D) => q.id),
                                      ]),
                                    ]
                                  : old.filter(
                                      (id) =>
                                        !filteredBank.some(
                                          (q: D) => q.id === id,
                                        ),
                                    ),
                              )
                            }
                          />{" "}
                          Chọn tất cả kết quả ({filteredBank.length})
                        </label>
                        <button
                          disabled={!selectedBank.length || busy}
                          className="text-rose-700 font-semibold"
                          onClick={() => batchBank("archive")}
                        >
                          Lưu trữ ({selectedBank.length})
                        </button>
                        <button
                          disabled={!selectedBank.length || busy}
                          className="text-blue-700 font-semibold"
                          onClick={() => batchBank("restore")}
                        >
                          Khôi phục
                        </button>
                        {filterQ === "ARCHIVED" && (
                          <button
                            disabled={
                              !selectedBank.some((id) =>
                                (data.questions || []).some(
                                  (q: D) =>
                                    q.id === id && q.status === "ARCHIVED",
                                ),
                              ) || busy
                            }
                            className="text-rose-800 font-bold"
                            onClick={deleteArchivedQuestions}
                          >
                            Xóa vĩnh viễn (
                            {
                              selectedBank.filter((id) =>
                                (data.questions || []).some(
                                  (q: D) =>
                                    q.id === id && q.status === "ARCHIVED",
                                ),
                              ).length
                            }
                            )
                          </button>
                        )}
                        {questionSubjectFilter !== "ALL" && (
                          <button
                            disabled={!selectedBank.length}
                            className="text-emerald-700 font-semibold"
                            onClick={() => {
                              setSelectedQuestions(selectedBank);
                              setTab("campaigns");
                            }}
                          >
                            Chọn vào đề ({selectedBank.length})
                          </button>
                        )}
                      </div>
                      <div className="space-y-3 max-h-[800px] overflow-y-auto">
                        {filteredBank.map((q: D, i: number) => (
                          <div
                            className="p-4 rounded-xl border border-slate-200"
                            key={q.id}
                          >
                            <div className="flex flex-wrap gap-2 mb-2">
                              <input
                                aria-label="Chọn câu hỏi"
                                type="checkbox"
                                checked={selectedBank.includes(q.id)}
                                onChange={(e) =>
                                  setSelectedBank((v) =>
                                    e.target.checked
                                      ? [...v, q.id]
                                      : v.filter((id) => id !== q.id),
                                  )
                                }
                              />
                              <Chip>
                                {q.type === "MCQ_MULTI"
                                  ? "Multiple choice"
                                  : "Single choice"}
                              </Chip>
                              <Chip tone="gray">
                                Độ khó {q.difficulty_level}
                              </Chip>
                              <Chip tone="gray">v{q.current_version}</Chip>
                              <Chip
                                tone={
                                  q.status === "ARCHIVED" ? "amber" : "green"
                                }
                              >
                                {q.status === "ARCHIVED"
                                  ? "Đã lưu trữ"
                                  : "Đang dùng"}
                              </Chip>
                              <span className="text-slate-400 text-xs ml-auto">
                                #{i + 1}
                              </span>
                            </div>
                            <p className="font-semibold mb-2">
                              {
                                q.question_versions_question_id_rel?.[0]
                                  ?.content
                              }
                            </p>
                            <div className="text-xs text-slate-500">
                              {(
                                q.question_versions_question_id_rel?.[0]
                                  ?.options_snapshot || []
                              )
                                .map(
                                  (o: D) =>
                                    `${o.key}. ${o.text}${o.correct ? " ✓" : ""}`,
                                )
                                .join(" · ")}
                            </div>
                            <button
                              className="mt-3 text-sm font-semibold text-blue-700"
                              onClick={() => editQuestion(q)}
                            >
                              Chỉnh sửa câu hỏi →
                            </button>
                            <button
                              className="mt-3 ml-3 text-sm font-semibold text-rose-700"
                              onClick={() =>
                                q.status === "ARCHIVED"
                                  ? restoreQuestion(q)
                                  : archiveQuestion(q)
                              }
                            >
                              {q.status === "ARCHIVED"
                                ? "Khôi phục"
                                : "Lưu trữ"}
                            </button>
                          </div>
                        ))}
                      </div>
                    </section>
                  </div>
                </>
              )}
              {tab === "import" && (
                <>
                  <Heading
                    title="Import câu hỏi"
                    sub="Tải tệp Word .docx, nhận biết đáp án đúng bằng gạch chân, kiểm tra trước khi nhập"
                  />
                  <div className="grid xl:grid-cols-[1fr_380px] gap-5">
                    <section className={`${C} space-y-4`}>
                      <div>
                        <label className="font-semibold text-sm">
                          Học phần đích
                        </label>
                        <select
                          className={`${I} mt-2`}
                          value={subject}
                          onChange={(e) => setSubject(e.target.value)}
                        >
                          {(data.subjects || []).map((x: D) => (
                            <option key={x.id} value={x.id}>
                              {x.name}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="rounded-xl border-2 border-dashed border-blue-200 bg-blue-50/70 p-4 space-y-2">
                        <label className="block font-semibold text-sm">
                          Nhập file Word (.docx)
                        </label>
                        <input
                          type="file"
                          accept=".docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                          className="block w-full text-sm"
                          onChange={(e) => {
                            const f = e.target.files?.[0];
                            if (f) void parseDocx(f);
                          }}
                        />
                        <p className="text-xs text-slate-600">
                          Mỗi câu: Câu N. Nội dung, A./B./C. đáp án, dòng
                          &lt;end&gt;. Gạch chân phần chữ của đáp án đúng trong
                          Word. Gạch chân 2 đáp án trở lên → Multiple choice.
                          Tối đa 4 MB và 100 câu.
                        </p>
                        <p className="text-xs text-amber-800">
                          Hãy xem trước và đối chiếu dấu ✓ trước khi ghi vào
                          ngân hàng. Tệp Word .doc (định dạng cũ) chưa được hỗ
                          trợ.
                        </p>
                      </div>
                      <label className="flex items-center gap-2 rounded-xl border p-3 text-sm font-semibold cursor-pointer">
                        <input
                          type="checkbox"
                          checked={advancedJson}
                          onChange={(e) => {
                            setAdvancedJson(e.target.checked);
                            setImportValidated(false);
                          }}
                        />{" "}
                        Hoặc nhập JSON (nâng cao)
                      </label>
                      {advancedJson && (
                        <div className="space-y-2">
                          <textarea
                            className={`${I} min-h-[220px] font-mono text-xs`}
                            value={importText}
                            onChange={(e) => {
                              setImportText(e.target.value);
                              setImportRows([]);
                              setImportValidated(false);
                              setImportIssues([]);
                            }}
                            placeholder='[{"type":"MCQ_SINGLE","content":"2+2?","options":[{"key":"A","text":"3","correct":false},{"key":"B","text":"4","correct":true}],"difficulty":1,"score":1}]'
                          />
                          <input
                            type="file"
                            accept=".json,application/json"
                            className="block text-sm w-full"
                            onChange={async (e) => {
                              const f = e.target.files?.[0];
                              if (f) {
                                setImportRows([]);
                                setImportValidated(false);
                                setImportIssues([]);
                                setDocErrors([]);
                                setImportText(await f.text());
                              }
                            }}
                          />
                          <p className="text-xs text-slate-500">
                            Dán JSON hoặc chọn tệp .json, sau đó nhấn Kiểm tra
                            để xem trước.
                          </p>
                        </div>
                      )}
                      <div className="flex gap-2">
                        {advancedJson && (
                          <button
                            className={B}
                            onClick={
                              importRows.length
                                ? validateImportRows
                                : parseImport
                            }
                          >
                            {importRows.length
                              ? "Kiểm tra lại"
                              : "Kiểm tra & xem trước"}
                          </button>
                        )}
                        <button
                          className={B}
                          disabled={
                            !importRows.length ||
                            busy ||
                            docErrors.length > 0 ||
                            importIssues.length > 0 ||
                            !importValidated
                          }
                          onClick={importSubmit}
                        >
                          Xác nhận import {importRows.length} câu
                        </button>
                      </div>
                    </section>
                    <section className={`${C} max-h-[650px] overflow-y-auto`}>
                      <h3 className="font-bold mb-4">
                        Xem trước ({importRows.length})
                      </h3>
                      {importValidated && (
                        <p className="bg-emerald-50 text-emerald-800 rounded p-2 text-sm mb-2">
                          Đã kiểm tra hợp lệ. Có thể xác nhận import.
                        </p>
                      )}
                      {importIssues.length > 0 && (
                        <div className="rounded-lg bg-rose-50 p-3 text-sm text-rose-800 mb-3">
                          {importIssues.map((x) => (
                            <p key={x.row}>
                              Câu {x.row}: {x.issues.join("; ")}
                            </p>
                          ))}
                        </div>
                      )}
                      {docErrors.length > 0 && (
                        <div className="rounded-lg bg-rose-50 p-3 text-sm text-rose-800">
                          {docErrors.map((x, i) => (
                            <p key={i}>
                              Khối {x.block}: {x.message}
                            </p>
                          ))}
                          <p className="mt-2 font-semibold">
                            Sửa file và tải lại trước khi import.
                          </p>
                        </div>
                      )}
                      {importRows.length ? (
                        importRows.map((q: D, i: number) => (
                          <div className="border rounded-xl p-3 mb-3" key={i}>
                            <div className="flex justify-between items-center mb-2">
                              <Chip tone="gray">
                                Câu {i + 1} · {q.type}
                              </Chip>
                              <button
                                type="button"
                                className="text-sm text-rose-700 font-semibold"
                                onClick={() => {
                                  setImportRows((rows) =>
                                    rows.filter((_, j) => j !== i),
                                  );
                                  setImportValidated(false);
                                  setImportIssues([]);
                                }}
                              >
                                Xóa câu
                              </button>
                            </div>
                            <label className="block text-xs font-semibold text-slate-600">
                              Nội dung
                            </label>
                            <textarea
                              className={`${I} mt-1`}
                              rows={2}
                              value={q.content || ""}
                              onChange={(e) =>
                                updateImportRow(i, (row) => ({
                                  ...row,
                                  content: e.target.value,
                                }))
                              }
                            />
                            <div className="mt-3 space-y-2">
                              {(q.options || []).map((o: D, j: number) => (
                                <div
                                  className="flex items-center gap-2"
                                  key={j}
                                >
                                  <span className="w-6 text-xs font-bold">
                                    {o.key || String.fromCharCode(65 + j)}.
                                  </span>
                                  <input
                                    className={I}
                                    value={o.text || ""}
                                    onChange={(e) =>
                                      updateImportRow(i, (row) => ({
                                        ...row,
                                        options: row.options.map(
                                          (opt: D, k: number) =>
                                            k === j
                                              ? { ...opt, text: e.target.value }
                                              : opt,
                                        ),
                                      }))
                                    }
                                  />
                                  <label className="flex items-center gap-1 whitespace-nowrap text-xs">
                                    <input
                                      type="checkbox"
                                      checked={!!o.correct}
                                      onChange={(e) =>
                                        updateImportRow(i, (row) => ({
                                          ...row,
                                          options: row.options.map(
                                            (opt: D, k: number) => ({
                                              ...opt,
                                              correct:
                                                k === j
                                                  ? e.target.checked
                                                  : row.type === "MCQ_SINGLE" &&
                                                      e.target.checked
                                                    ? false
                                                    : opt.correct,
                                            }),
                                          ),
                                        }))
                                      }
                                    />
                                    Đúng
                                  </label>
                                </div>
                              ))}
                            </div>
                            <div className="grid grid-cols-2 gap-2 mt-3">
                              <label className="text-xs">
                                Độ khó
                                <input
                                  type="number"
                                  min={1}
                                  max={5}
                                  className={`${I} mt-1`}
                                  value={q.difficulty ?? 1}
                                  onChange={(e) =>
                                    updateImportRow(i, (row) => ({
                                      ...row,
                                      difficulty: Number(e.target.value),
                                    }))
                                  }
                                />
                              </label>
                              <label className="text-xs">
                                Điểm
                                <input
                                  type="number"
                                  min={0}
                                  step="0.25"
                                  className={`${I} mt-1`}
                                  value={q.score ?? 1}
                                  onChange={(e) =>
                                    updateImportRow(i, (row) => ({
                                      ...row,
                                      score: Number(e.target.value),
                                    }))
                                  }
                                />
                              </label>
                            </div>
                          </div>
                        ))
                      ) : (
                        <p className="text-sm text-slate-500">
                          Chọn tệp JSON hoặc dán dữ liệu rồi nhấn xem trước.
                        </p>
                      )}
                      <p className="text-xs text-amber-700 mt-5">
                        Parser hỗ trợ mẫu Word .docx nêu trên; không phải bộ
                        giải mã mọi định dạng McMix Pro.
                      </p>
                    </section>
                  </div>
                </>
              )}
              {tab === "room-admin" && (
                <>
                  <Heading
                    title="Quản lý phòng thi"
                    sub="Tạo và cập nhật phòng; phòng đã gán vào phiên thi không thể xóa."
                  />
                  <div className="grid lg:grid-cols-[360px_1fr] gap-5">
                    <section className={`${C} space-y-3`}>
                      <h3 className="font-bold">
                        {editingRoomId ? "Sửa phòng" : "Thêm phòng mới"}
                      </h3>
                      <label className="block text-sm font-semibold">
                        Mã phòng
                        <input
                          className={`${I} mt-1`}
                          value={roomForm.code}
                          onChange={(e) =>
                            setRoomForm((v) => ({ ...v, code: e.target.value }))
                          }
                        />
                      </label>
                      <label className="block text-sm font-semibold">
                        Tên phòng
                        <input
                          className={`${I} mt-1`}
                          value={roomForm.name}
                          onChange={(e) =>
                            setRoomForm((v) => ({ ...v, name: e.target.value }))
                          }
                        />
                      </label>
                      <label className="block text-sm font-semibold">
                        Vị trí
                        <input
                          className={`${I} mt-1`}
                          value={roomForm.location}
                          onChange={(e) =>
                            setRoomForm((v) => ({
                              ...v,
                              location: e.target.value,
                            }))
                          }
                        />
                      </label>
                      <label className="block text-sm font-semibold">
                        Sức chứa
                        <input
                          className={`${I} mt-1`}
                          type="number"
                          min="1"
                          step="1"
                          value={roomForm.capacity}
                          onChange={(e) =>
                            setRoomForm((v) => ({
                              ...v,
                              capacity: e.target.value,
                            }))
                          }
                        />
                      </label>
                      <button
                        className={`${B} w-full`}
                        disabled={
                          busy || !roomForm.code.trim() || !roomForm.name.trim()
                        }
                        onClick={() =>
                          run(async () => {
                            const payload = {
                              ...roomForm,
                              capacity: roomForm.capacity || null,
                            };
                            if (editingRoomId)
                              await api(
                                `/exam-rooms/${editingRoomId}`,
                                "PATCH",
                                payload,
                              );
                            else await api("/exam-rooms", "POST", payload);
                            setRoomForm({
                              code: "",
                              name: "",
                              location: "",
                              capacity: "",
                            });
                            setEditingRoomId("");
                            await refresh();
                            setInfo(
                              editingRoomId
                                ? "Đã cập nhật phòng."
                                : "Đã thêm phòng.",
                            );
                          })
                        }
                      >
                        {editingRoomId ? "Lưu thay đổi" : "Thêm phòng"}
                      </button>
                      {editingRoomId && (
                        <button
                          className="w-full border rounded-xl px-4 py-2 text-sm"
                          onClick={() => {
                            setEditingRoomId("");
                            setRoomForm({
                              code: "",
                              name: "",
                              location: "",
                              capacity: "",
                            });
                          }}
                        >
                          Hủy sửa
                        </button>
                      )}
                    </section>
                    <section className={C}>
                      <h3 className="font-bold mb-4">
                        Danh sách phòng ({data.examRooms?.length || 0})
                      </h3>
                      <div className="space-y-2">
                        {(data.examRooms || []).map((r: D) => (
                          <div
                            className="flex flex-wrap items-center justify-between gap-3 border rounded-xl p-3"
                            key={r.id}
                          >
                            <div>
                              <p className="font-semibold">
                                {r.code} · {r.name}
                              </p>
                              <p className="text-xs text-slate-500">
                                {r.location || "Chưa có vị trí"} · Sức chứa:{" "}
                                {r.capacity ?? "—"} ·{" "}
                                {r.session_rooms_room_id_rel?.length || 0} phiên
                              </p>
                            </div>
                            <div className="flex items-center gap-3">
                              <Chip
                                tone={r.status === "ACTIVE" ? "green" : "gray"}
                              >
                                {r.status === "ACTIVE"
                                  ? "Đang hoạt động"
                                  : "Ngừng hoạt động"}
                              </Chip>
                              <button
                                className="text-sm text-blue-700 font-semibold"
                                onClick={() => {
                                  setEditingRoomId(r.id);
                                  setRoomForm({
                                    code: r.code,
                                    name: r.name,
                                    location: r.location || "",
                                    capacity:
                                      r.capacity == null
                                        ? ""
                                        : String(r.capacity),
                                  });
                                }}
                              >
                                Sửa
                              </button>
                              <button
                                className="text-sm text-rose-700 font-semibold"
                                onClick={() => {
                                  if (
                                    confirm(`Xóa phòng ${r.code} — ${r.name}?`)
                                  )
                                    run(async () => {
                                      await api(
                                        `/exam-rooms/${r.id}`,
                                        "DELETE",
                                      );
                                      await refresh();
                                      setInfo("Đã xóa phòng.");
                                    });
                                }}
                              >
                                Xóa
                              </button>
                            </div>
                          </div>
                        ))}
                        {!data.examRooms?.length && (
                          <p className="text-sm text-slate-500">
                            Chưa có phòng nào.
                          </p>
                        )}
                      </div>
                    </section>
                  </div>
                </>
              )}{" "}
              {tab === "campaigns" && (
                <>
                  <Heading
                    title="Đợt thi & bộ đề"
                    sub="Tạo đợt, chọn tập câu hỏi gốc cố định rồi khóa đề"
                  />
                  <div className="grid lg:grid-cols-[360px_1fr] gap-5">
                    <section className={`${C} space-y-3`}>
                      <h3 className="font-bold">
                        {editingCampaignId ? "Sửa đợt thi" : "Tạo đợt thi mới"}
                      </h3>
                      <input
                        className={I}
                        placeholder="Ví dụ: Kiểm tra giữa kỳ Toán cơ bản"
                        value={campaignName}
                        onChange={(e) => setCampaignName(e.target.value)}
                      />
                      <select
                        className={I}
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                      >
                        {(data.subjects || []).map((x: D) => (
                          <option key={x.id} value={x.id}>
                            {x.name}
                          </option>
                        ))}
                      </select>
                      <button
                        className={`${B} w-full`}
                        disabled={busy || !campaignName.trim()}
                        onClick={() =>
                          run(async () => {
                            if (editingCampaignId) {
                              await api(
                                `/campaigns/${editingCampaignId}`,
                                "PATCH",
                                { name: campaignName, subjectId: subject },
                              );
                              setInfo("Đã cập nhật đợt thi.");
                            } else {
                              const c = await api("/campaigns", "POST", {
                                name: campaignName,
                                subjectId: subject,
                              });
                              setSelectedCampaign(c.id);
                              setSelectedQuestions([]);
                              setInfo("Đợt thi đã được tạo.");
                            }
                            setCampaignName("");
                            setEditingCampaignId("");
                            await refresh();
                          })
                        }
                      >
                        {editingCampaignId ? "Lưu thay đổi" : "Tạo đợt thi"}
                      </button>
                      {editingCampaignId && (
                        <button
                          className="w-full border rounded-xl px-4 py-2"
                          onClick={() => {
                            setEditingCampaignId("");
                            setCampaignName("");
                          }}
                        >
                          Hủy sửa
                        </button>
                      )}
                      <h3 className="font-bold pt-4">
                        Chọn đợt để thiết kế đề
                      </h3>
                      <select
                        className={I}
                        value={selectedCampaign}
                        onChange={(e) => {
                          setSelectedCampaign(e.target.value);
                          setSelectedQuestions([]);
                        }}
                      >
                        <option value="">-- Chọn đợt thi --</option>
                        {(data.campaigns || []).map((x: D) => (
                          <option key={x.id} value={x.id}>
                            {x.name}
                          </option>
                        ))}
                      </select>
                      <p className="text-xs text-slate-500">
                        Chọn các câu trong ngân hàng. Hệ thống vẫn hoán vị thứ
                        tự riêng cho mỗi SV khi đăng nhập.
                      </p>
                      <button
                        className={`${B} w-full`}
                        disabled={
                          busy ||
                          !selectedQuestions.length ||
                          !!data.campaigns?.find(
                            (x: D) => x.id === selectedCampaign,
                          )?.campaign_subjects_campaign_id_rel?.[0]
                            ?.exam_papers_campaign_subject_id_rel
                        }
                        onClick={buildPaper}
                      >
                        Tạo & khóa bộ đề ({selectedQuestions.length} câu)
                      </button>
                    </section>
                    <section className={C}>
                      <PaperQuestionPicker
                        questions={data.questions || []}
                        subjects={data.subjects || []}
                        campaignSubjectId={data.campaigns?.find((c: D) => c.id === selectedCampaign)?.campaign_subjects_campaign_id_rel?.[0]?.subject_id || null}
                        selected={selectedQuestions}
                        onSelectionChange={setSelectedQuestions}
                        disabled={busy || !selectedCampaign || !!data.campaigns?.find((c: D) => c.id === selectedCampaign)?.campaign_subjects_campaign_id_rel?.[0]?.exam_papers_campaign_subject_id_rel}
                        onDifficultyChange={async (id, difficulty) => {
                          await api(`/questions/${id}/difficulty`, 'PATCH', { difficulty });
                          await refresh();
                        }}
                      />
                      <div className="mt-5 border-t pt-4">
                        <h3 className="font-bold mb-3">Các đợt đã tạo</h3>
                        {(data.campaigns || []).map((c: D) => (
                          <div
                            key={c.id}
                            className="flex justify-between items-center py-2 gap-3 border-b"
                          >
                            <div>
                              <p className="text-sm font-semibold">{c.name}</p>
                              <p className="text-xs text-slate-500">
                                {
                                  c.campaign_subjects_campaign_id_rel?.[0]
                                    ?.subject_id_relation?.name
                                }
                              </p>
                            </div>
                            <div className="flex flex-wrap items-center gap-2">
                              <button
                                className="text-sm text-indigo-700 font-semibold"
                                disabled={busy}
                                onClick={() => viewCampaign(c.id)}
                              >
                                Xem chi tiết
                              </button>
                              <button
                                className="text-sm text-blue-700 font-semibold"
                                onClick={() => {
                                  setEditingCampaignId(c.id);
                                  setCampaignName(c.name);
                                  setSubject(
                                    c.campaign_subjects_campaign_id_rel?.[0]
                                      ?.subject_id || "",
                                  );
                                  setSelectedCampaign(c.id);
                                }}
                              >
                                Sửa
                              </button>
                              <button
                                className="text-sm text-rose-700 font-semibold"
                                onClick={() => {
                                  if (
                                    confirm(
                                      "Xóa đợt thi này? Chỉ đợt chưa có bộ đề hoặc phiên thi mới xóa được.",
                                    )
                                  )
                                    run(async () => {
                                      await api(`/campaigns/${c.id}`, "DELETE");
                                      if (selectedCampaign === c.id)
                                        setSelectedCampaign("");
                                      if (editingCampaignId === c.id) {
                                        setEditingCampaignId("");
                                        setCampaignName("");
                                      }
                                      await refresh();
                                      setInfo("Đã xóa đợt thi.");
                                    });
                                }}
                              >
                                Xóa
                              </button>
                            </div>
                            <Chip
                              tone={
                                c.campaign_subjects_campaign_id_rel?.[0]
                                  ?.exam_papers_campaign_subject_id_rel
                                  ? "green"
                                  : "amber"
                              }
                            >
                              {c.campaign_subjects_campaign_id_rel?.[0]
                                ?.exam_papers_campaign_subject_id_rel
                                ? "Đề đã khóa"
                                : "Chưa có đề"}
                            </Chip>
                          </div>
                        ))}
                      </div>
                    </section>
                  </div>
                  {detail && (
                    <CampaignDetail
                      key={detail.campaignId}
                      campaign={(data.campaigns || []).find(
                        (c: D) => c.id === detail.campaignId,
                      )}
                      paper={detail.paper}
                      onClose={() => setDetail(null)}
                    />
                  )}
                </>
              )}
              {tab === "assignment" && (
                <>
                  <Heading
                    title="Phân phòng & phân công"
                    sub="Đặt lịch thi theo giờ Việt Nam (GMT+7), phân phòng và phân công giám thị"
                  />
                  <div className="grid xl:grid-cols-[420px_1fr] gap-5">
                    <section className={`${C} space-y-4`}>
                      <label className="block font-semibold text-sm">
                        Đợt thi
                        <select
                          className={`${I} mt-2`}
                          value={selectedCampaign}
                          onChange={(e) => setSelectedCampaign(e.target.value)}
                        >
                          <option value="">-- Chọn đợt --</option>
                          {(data.campaigns || []).map((c: D) => (
                            <option key={c.id} value={c.id}>
                              {c.name}
                            </option>
                          ))}
                        </select>
                      </label>
                      <label className="block font-semibold text-sm">
                        Giám thị được phân công
                        <select
                          className={`${I} mt-2`}
                          value={selectedProctor}
                          onChange={(e) => setSelectedProctor(e.target.value)}
                        >
                          {(data.proctors || []).map((p: D) => (
                            <option key={p.id} value={p.id}>
                              {p.user_id_relation.full_name}
                            </option>
                          ))}
                        </select>
                      </label>
                      <label className="block font-semibold text-sm">
                        Phòng vật lý
                        <select
                          className={`${I} mt-2`}
                          value={selectedRoom}
                          onChange={(e) => setSelectedRoom(e.target.value)}
                        >
                          <option value="">Phòng mặc định</option>
                          {(data.examRooms || [])
                            .filter((r: D) => r.status === "ACTIVE")
                            .map((r: D) => (
                              <option key={r.id} value={r.id}>
                                {r.name}
                              </option>
                            ))}
                        </select>
                      </label>
                      <label className="block font-semibold text-sm">
                        Thời gian làm bài (phút)
                        <input
                          className={`${I} mt-2`}
                          type="number"
                          min="5"
                          max="180"
                          value={minutes}
                          onChange={(e) => setMinutes(Number(e.target.value))}
                        />
                      </label>
                      <label className="block font-semibold text-sm">
                        Ngày và giờ bắt đầu thi (GMT+7 · Asia/Ho_Chi_Minh)
                        <input
                          className={`${I} mt-2`}
                          type="datetime-local"
                          step="60"
                          value={startTimeVN}
                          onChange={(e) => setStartTimeVN(e.target.value)}
                        />
                      </label>
                      <fieldset className="space-y-2 rounded-xl border border-slate-200 p-3 text-sm">
                        <legend className="px-1 font-semibold">Cách bắt đầu thi</legend>
                        <label className="flex items-start gap-2">
                          <input type="radio" name="exam-start-mode" checked={autoStart} onChange={() => setAutoStart(true)} />
                          <span>Tự động bắt đầu đúng giờ đã đặt (không cần giám thị phát đề)</span>
                        </label>
                        <label className="flex items-start gap-2">
                          <input type="radio" name="exam-start-mode" checked={!autoStart} onChange={() => setAutoStart(false)} />
                          <span>Giám thị phát đề thủ công sau giờ bắt đầu đã đặt</span>
                        </label>
                      </fieldset>
                      <p className="text-xs text-slate-500">Thời gian được hiểu cố định là GMT+7, kể cả khi máy đang ở múi giờ khác. Sinh viên không thể vào làm bài trước giờ bắt đầu.</p>
                      {selectedStudents.length === 0 && <p className="text-sm font-semibold text-amber-700">Chưa chọn sinh viên. Mở rộng danh sách sinh viên bên phải để chọn trước khi tạo phiên.</p>}
                      <button
                        className={`${B} w-full`}
                        disabled={busy || !selectedCampaign || !startTimeVN || selectedStudents.length === 0}
                        onClick={schedule}
                      >
                        Tạo phiên & phân công (
                        {selectedStudents.length} SV)
                      </button>
                      <p className="text-xs text-slate-500">
                        Bắt buộc chọn ít nhất 1 sinh viên trước khi phân phòng. Hệ thống kiểm tra trùng lịch phòng, giám thị và sinh viên tại API.
                      </p>
                    </section>
                    <section className={C}>
                      <button
                        type="button"
                        className="mb-4 flex w-full items-center justify-between gap-3 text-left"
                        aria-expanded={studentsExpanded}
                        aria-controls="assignment-student-list"
                        onClick={() => setStudentsExpanded((expanded) => !expanded)}
                      >
                        <span className="font-bold">
                          Danh sách sinh viên ({selectedStudents.length} đã chọn)
                        </span>
                        <span className="flex shrink-0 items-center gap-2 text-sm font-semibold text-blue-700">
                          {studentsExpanded ? "Thu gọn" : "Mở rộng"}
                          <span aria-hidden="true">{studentsExpanded ? "▴" : "▾"}</span>
                        </span>
                      </button>
                      {studentsExpanded && (
                        <div id="assignment-student-list">
                        <div className="flex gap-2 mb-3">
                          <button
                            className="text-sm text-blue-700 font-semibold"
                            onClick={() =>
                              setSelectedStudents(
                                (data.students || []).map((x: D) => x.id),
                              )
                            }
                          >
                            Chọn tất cả
                          </button>
                          <button
                            className="text-sm text-slate-500"
                            onClick={() => setSelectedStudents([])}
                          >
                            Bỏ chọn
                          </button>
                        </div>
                        <div className="space-y-2">
                          {(data.students || []).map((s: D) => (
                            <label
                              key={s.id}
                              className="flex items-center gap-3 border rounded-xl p-3 cursor-pointer"
                            >
                              <input
                                type="checkbox"
                                checked={selectedStudents.includes(s.id)}
                                onChange={(e) =>
                                  setSelectedStudents((a) =>
                                    e.target.checked
                                      ? [...a, s.id]
                                      : a.filter((x) => x !== s.id),
                                  )
                                }
                              />
                              <div>
                                <p className="text-sm font-semibold">
                                  {s.user_id_relation.full_name}
                                </p>
                                <p className="text-xs text-slate-500">
                                  {s.student_code} · {s.user_id_relation.username}
                                </p>
                              </div>
                            </label>
                          ))}
                        </div>
                        </div>
                      )}
                      <div className="mt-6">
                        <h3 className="font-bold mb-3">Phiên đã phân phòng</h3>
                        {(data.rooms || []).map((r: D) => (
                          <div className="border-b py-3 text-sm" key={r.id}>
                            <strong>{r.room_id_relation?.name}</strong> ·{" "}
                            {r.exam_registrations_session_room_id_rel?.length ||
                              0}{" "}
                            SV <Chip tone="gray">{r.status}</Chip>
                            <p className="text-xs text-slate-500 mt-1">
                              {r.session_subject_id_relation?.session_id_relation?.campaign_id_relation?.name || '—'}
                              {' · '}{r.session_subject_id_relation?.campaign_subject_id_relation?.subject_id_relation?.name || '—'}
                            </p>
                            <p className="text-xs text-slate-500 mt-1">
                              Bắt đầu: {displayVietnamDateTime(r.session_subject_id_relation?.session_id_relation?.start_time)} (GMT+7)
                              {' · '}{r.released_at ? (new Date(r.released_at).getTime() > Date.now() ? 'Tự động theo lịch' : 'Đề đã phát') : 'Chờ giám thị phát đề'}
                            </p>
                          </div>
                        ))}
                      </div>
                    </section>
                  </div>
                </>
              )}
              {tab === "results" && (
                <>
                  <Heading
                    title="Kết quả thi"
                    sub="Lọc, sắp xếp và đối soát kết quả theo đợt thi, môn học và sinh viên"
                    action={
                      <button className={B} onClick={() => run(refresh)}>
                        Cập nhật điểm
                      </button>
                    }
                  />
                  <section className={`${C} space-y-4`}>
                    <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-3">
                      <select
                        aria-label="Lọc đợt thi"
                        className={I}
                        value={resultCampaignFilter}
                        onChange={(e) =>
                          setResultCampaignFilter(e.target.value)
                        }
                      >
                        <option value="ALL">Tất cả đợt thi</option>
                        {(data.campaigns || []).map((c: D) => (
                          <option key={c.id} value={c.id}>
                            {c.name}
                          </option>
                        ))}
                      </select>
                      <select
                        aria-label="Lọc môn học"
                        className={I}
                        value={resultSubjectFilter}
                        onChange={(e) => setResultSubjectFilter(e.target.value)}
                      >
                        <option value="ALL">Tất cả môn học</option>
                        {(data.subjects || []).map((x: D) => (
                          <option key={x.id} value={x.id}>
                            {x.name}
                          </option>
                        ))}
                      </select>
                      <input
                        aria-label="Tìm sinh viên"
                        className={I}
                        placeholder="Tìm tên hoặc mã sinh viên..."
                        value={resultSearch}
                        onChange={(e) => setResultSearch(e.target.value)}
                      />
                      <select
                        aria-label="Sắp xếp kết quả"
                        className={I}
                        value={resultSort}
                        onChange={(e) => setResultSort(e.target.value)}
                      >
                        <option value="name-asc">Sinh viên: A–Z</option>
                        <option value="name-desc">Sinh viên: Z–A</option>
                        <option value="score-desc">Điểm: cao đến thấp</option>
                        <option value="score-asc">Điểm: thấp đến cao</option>
                        <option value="newest">Lượt thi: mới nhất</option>
                        <option value="oldest">Lượt thi: cũ nhất</option>
                      </select>
                    </div>
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead className="bg-slate-50 text-left text-slate-600">
                          <tr>
                            {[
                              "Sinh viên",
                              "Đợt thi",
                              "Môn học",
                              "Điểm trắc nghiệm",
                              "Điểm cuối",
                              "Trạng thái",
                            ].map((x) => (
                              <th key={x} className="p-3 whitespace-nowrap">
                                {x}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {filteredResults.map((r: D) => {
                            const reg =
                              r.attempt_id_relation?.registration_id_relation;
                            const room = reg?.session_room_id_relation;
                            const ss = room?.session_subject_id_relation;
                            const total = Number(
                              r.attempt_id_relation?.paper_id_relation
                                ?.total_score || 0,
                            );
                            return (
                              <tr key={r.id} className="border-t">
                                <td className="p-3">
                                  <div className="font-medium">
                                    {reg?.student_id_relation?.user_id_relation
                                      ?.full_name || "—"}
                                  </div>
                                  <div className="text-xs text-slate-500">
                                    {reg?.student_id_relation?.student_code ||
                                      reg?.student_id_relation?.user_id_relation
                                        ?.username ||
                                      ""}
                                  </div>
                                </td>
                                <td className="p-3">
                                  {ss?.session_id_relation?.campaign_id_relation
                                    ?.name || "—"}
                                </td>
                                <td className="p-3">
                                  {ss?.campaign_subject_id_relation
                                    ?.subject_id_relation?.name || "—"}
                                </td>
                                <td className="p-3 font-semibold">
                                  {r.mcq_score === null
                                    ? "—"
                                    : `${formatScore(Number(r.mcq_score))}/${formatScore(total)}`}
                                </td>
                                <td className="p-3 font-semibold text-blue-700">
                                  {r.final_score === null
                                    ? "Chờ chấm"
                                    : `${formatScore(Number(r.final_score))}/${formatScore(total)}`}
                                </td>
                                <td className="p-3">
                                  <Chip
                                    tone={
                                      r.status === "PENDING_ESSAY"
                                        ? "amber"
                                        : "green"
                                    }
                                  >
                                    {r.status}
                                  </Chip>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                      {!data.results?.length ? (
                        <div className="text-center text-sm text-slate-500 py-10">
                          Chưa có bài thi đã nộp.
                        </div>
                      ) : (
                        !filteredResults.length && (
                          <div className="text-center text-sm text-slate-500 py-10">
                            Không tìm thấy kết quả phù hợp bộ lọc.
                          </div>
                        )
                      )}
                    </div>
                  </section>
                </>
              )}
            </>
          )}
          {role === "GT" && (
            <>
              <Heading
                title="Phòng thi được phân công"
                sub="Theo dõi trạng thái và số câu đã lưu; không hiển thị đáp án hoặc điểm"
                action={
                  <button className={B} onClick={() => run(refresh)}>
                    Làm mới phòng
                  </button>
                }
              />
              {(data.rooms || []).map((r: D) => (
                <section className={`${C} space-y-4`} key={r.id}>
                  <div className="flex justify-between items-center gap-3">
                    <div>
                      <h3 className="text-lg font-bold">
                        {r.room_id_relation?.name}
                      </h3>
                      <p className="text-sm text-slate-500">
                        {
                          r.session_subject_id_relation
                            ?.campaign_subject_id_relation?.subject_id_relation
                            ?.name
                        }{" "}
                        ·{" "}
                        {r.exam_registrations_session_room_id_rel?.length || 0}{" "}
                        thí sinh
                      </p>
                    </div>
                    <Chip
                      tone={
                        r.released_at ? "green" : r.opened_at ? "amber" : "gray"
                      }
                    >
                      {r.released_at
                        ? new Date(r.released_at).getTime() > now ? "Đã hẹn giờ tự động" : "Đề đã mở"
                        : r.opened_at
                          ? "Phòng đã mở"
                          : "Chưa mở"}
                    </Chip>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      className={B}
                      disabled={busy || !!r.opened_at}
                      onClick={() =>
                        run(async () => {
                          await api(`/rooms/${r.id}/open`, "POST");
                          await refresh();
                        })
                      }
                    >
                      Mở phòng
                    </button>
                    <button
                      className={`${B} !bg-emerald-700`}
                      disabled={busy || !r.opened_at || !!r.released_at}
                      onClick={() =>
                        run(async () => {
                          await api(`/rooms/${r.id}/release`, "POST");
                          await refresh();
                        })
                      }
                    >
                      Phát đề / Bắt đầu
                    </button>
                    <button
                      className="rounded-xl border px-4 py-2 text-sm font-semibold"
                      onClick={() => setMonitorRoom(r.id)}
                    >
                      Theo dõi thời gian thực
                    </button>
                  </div>
                  {monitorRoom === r.id && (
                    <div className="border-t pt-4">
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="font-semibold">Giám sát thí sinh</h4>
                        <div className="flex gap-2 items-center text-xs text-emerald-700">
                          <span className="animate-pulse h-2 w-2 bg-emerald-500 rounded-full" />
                          Tự cập nhật mỗi 2.5 giây
                        </div>
                      </div>
                      <div className="overflow-x-auto">
                        <table className="text-sm w-full">
                          <thead className="bg-slate-50 text-left">
                            <tr>
                              {[
                                "MSSV",
                                "Họ tên",
                                "Trạng thái",
                                "Số câu đã trả lời",
                                "Lưu gần nhất",
                              ].map((t) => (
                                <th className="p-3" key={t}>
                                  {t}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody>
                            {monitor.map((m: D) => (
                              <tr key={m.registrationId} className="border-t">
                                <td className="p-3">{m.studentCode}</td>
                                <td className="p-3 font-medium">{m.name}</td>
                                <td className="p-3">
                                  <Chip
                                    tone={
                                      m.status === "IN_PROGRESS"
                                        ? "blue"
                                        : m.status === "SUBMITTED"
                                          ? "green"
                                          : "gray"
                                    }
                                  >
                                    {stateName(m.status)}
                                  </Chip>
                                </td>
                                <td className="p-3">
                                  <div className="flex items-center gap-2">
                                    <div className="w-20 bg-slate-100 h-2 rounded">
                                      <div
                                        className="bg-blue-600 h-2 rounded"
                                        style={{
                                          width: `${m.total ? (100 * m.progress) / m.total : 0}%`,
                                        }}
                                      />
                                    </div>
                                    {m.progress}/{m.total}
                                  </div>
                                </td>
                                <td className="p-3 text-slate-500">
                                  {m.lastSave
                                    ? new Date(m.lastSave).toLocaleTimeString(
                                        "vi-VN",
                                      )
                                    : "—"}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                      <p className="text-xs text-slate-500 mt-3">
                        Giám thị không có API xem điểm, nội dung đáp án hay đáp
                        án đúng của SV.
                      </p>
                    </div>
                  )}
                </section>
              ))}
            </>
          )}
          {role === "SV" && (
            <>
              {tab !== "exam" && (
                <>
                  <Heading
                    title="Kỳ thi của tôi"
                    sub="Đăng nhập phòng được phân công và chờ giám thị mở đề"
                    action={
                      <button className={B} onClick={() => run(refresh)}>
                        Làm mới
                      </button>
                    }
                  />
                  {(data.registrations || []).map((r: D) => (
                    <section
                      className={`${C} flex flex-wrap justify-between gap-4 items-center`}
                      key={r.id}
                    >
                      <div>
                        <h3 className="font-bold text-lg">
                          {
                            r.session_room_id_relation
                              ?.session_subject_id_relation
                              ?.campaign_subject_id_relation
                              ?.subject_id_relation?.name
                          }
                        </h3>
                        <p className="text-sm text-slate-500 mt-1">
                          {r.session_room_id_relation?.room_id_relation?.name} ·{" "}
                          {stateName(
                            r.exam_attempts_registration_id_rel?.status ||
                              "NOT_JOINED",
                          )}
                        </p>
                      </div>
                      <button className={B} onClick={() => enter(r.id)}>
                        Vào phòng / Tiếp tục
                      </button>
                    </section>
                  ))}
                </>
              )}
              {tab === "exam" && exam && (
                <>
                  <Heading
                    title="Bài thi trên máy tính"
                    sub="Đề được hoán vị cố định cho từng thí sinh"
                    action={
                      <button
                        className="border rounded-xl px-4 py-2 text-sm"
                        onClick={() => {
                          setTab("exams");
                          setExam(null);
                        }}
                      >
                        Quay lại
                      </button>
                    }
                  />
                  <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-2xl bg-[#2E3F62] text-white">
                    <div>
                      <div className="text-xs text-blue-200">THÍ SINH</div>
                      <div className="font-semibold">{auth.user.full_name}</div>
                    </div>
                    <div className="text-center">
                      <div className="text-xs text-slate-300">Trạng thái</div>
                      <div className="font-semibold">
                        {stateName(exam.status)}
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-blue-200">
                        THỜI GIAN CÒN LẠI
                      </div>
                      <div
                        className={`font-bold text-2xl tabular-nums ${remaining <= 900 ? "text-amber-300" : ""}`}
                      >
                        {String(Math.floor(remaining / 3600)).padStart(2, "0")}:
                        {String(Math.floor((remaining % 3600) / 60)).padStart(
                          2,
                          "0",
                        )}
                        :{String(remaining % 60).padStart(2, "0")}
                      </div>
                    </div>
                  </div>
                  {!exam.active ? (
                    <section className={`${C} py-14 text-center`}>
                      <div className="text-4xl mb-3">
                        {exam.result ? "✓" : "◷"}
                      </div>
                      <h3 className="text-xl font-bold">
                        {exam.result ? "Đã nộp bài thành công" : "Phòng chờ"}
                      </h3>
                      {exam.result ? (
                        <p className="text-3xl font-bold text-blue-700 mt-3">
                          {formatScore(exam.result.mcqScore)}/
                          {formatScore(exam.result.mcqTotal)}
                        </p>
                      ) : (
                        <p className="text-sm text-slate-500 mt-2">
                          Giám thị chưa phát đề hoặc bài đã hết hạn.
                        </p>
                      )}
                      {/* <button
                        className={`${B} mt-5`}
                        onClick={() => getExam(attemptId)}
                      >
                        Kiểm tra lại
                      </button> */}
                    </section>
                  ) : (
                    <div className="grid lg:grid-cols-[265px_1fr] gap-5">
                      <aside
                        className={`${C} lg:sticky lg:top-28 lg:self-start`}
                      >
                        <h3 className="font-bold">Danh sách câu hỏi</h3>
                        <p className="text-sm text-slate-500 mt-1">
                          {
                            exam.questions.filter((q: D) => q.selected?.length)
                              .length
                          }
                          /{exam.questions.length} câu đã trả lời
                        </p>
                        <div className="grid grid-cols-5 gap-2 mt-5">
                          {exam.questions.map((q: D, i: number) => (
                            <button
                              key={q.id}
                              onClick={() => setActiveQuestion(i)}
                              className={`aspect-square rounded-lg border text-sm font-bold ${activeQuestion === i ? "ring-2 ring-blue-600" : q.selected?.length ? "bg-blue-600 text-white" : "bg-white"} ${q.flagged ? "border-amber-500" : "border-slate-200"}`}
                            >
                              {i + 1}
                            </button>
                          ))}
                        </div>
                        <div className="text-xs text-slate-500 mt-5 space-y-2">
                          <p>■ Xanh: đã trả lời</p>
                          <p>□ Trắng: chưa trả lời</p>
                          <p>Viền cam: câu được đánh dấu</p>
                        </div>
                      </aside>
                      <section
                        className={`${C} min-w-0 min-h-[370px] scroll-mt-28`}
                        ref={(el) => {
                          questionPaneRef.current = el;
                        }}
                      >
                        <div className="flex justify-between gap-2">
                          <Chip>
                            Câu {activeQuestion + 1}/{exam.questions.length}
                          </Chip>
                          <Chip tone="gray">{current?.score} điểm</Chip>
                        </div>
                        <h3 className="text-xl font-semibold mt-6 mb-6">
                          {current?.content}
                        </h3>
                        <div className="space-y-3">
                          {(current?.options || []).map((o: D) => (
                            <label
                              key={o.key}
                              className={`flex min-w-0 items-start sm:items-center gap-3 border rounded-xl px-3 sm:px-4 py-3 sm:py-4 cursor-pointer ${current?.selected?.includes(o.key) ? "bg-blue-50 border-blue-400" : "hover:bg-slate-50"}`}
                            >
                              <input
                                className="mt-1 shrink-0 sm:mt-0"
                                type={
                                  current?.type === "MCQ_MULTI"
                                    ? "checkbox"
                                    : "radio"
                                }
                                name={`q-${current?.id}`}
                                checked={
                                  current?.selected?.includes(o.key) || false
                                }
                                onChange={(e) => {
                                  const next =
                                    current?.type === "MCQ_MULTI"
                                      ? e.target.checked
                                        ? [...(current.selected || []), o.key]
                                        : (current.selected || []).filter(
                                            (x: string) => x !== o.key,
                                          )
                                      : [o.key];
                                  answer(current, next);
                                }}
                              />
                              <span className="min-w-0 flex-1 break-words text-sm leading-relaxed">
                                <strong className="mr-2">{o.key}.</strong>
                                {o.text}
                              </span>
                            </label>
                          ))}
                        </div>
                        <div className="flex flex-wrap justify-between gap-3 mt-7">
                          <button
                            className="text-sm text-amber-700 font-semibold"
                            onClick={() =>
                              answer(
                                current,
                                current.selected || [],
                                !current.flagged,
                              )
                            }
                          >
                            {current?.flagged
                              ? "Bỏ đánh dấu"
                              : "⚑ Đánh dấu câu này"}
                          </button>
                          <div className="flex flex-wrap items-center gap-3">
                            <button
                              type="button"
                              className="text-sm font-semibold text-rose-700 disabled:opacity-40"
                              disabled={busy || !current?.selected?.length}
                              onClick={() => answer(current, [])}
                            >
                              Xóa lựa chọn
                            </button>
                            <p className="text-xs text-slate-500">
                              {saveState || "Chưa có cập nhật mới"}
                            </p>
                          </div>
                        </div>
                        <div className="border-t mt-7 pt-5 flex flex-wrap justify-between gap-3">
                          <button
                            className="border rounded-xl px-4 py-2 text-sm"
                            disabled={activeQuestion === 0}
                            onClick={() => setActiveQuestion((i) => i - 1)}
                          >
                            ← Câu trước
                          </button>
                          <div className="flex gap-2">
                            <button
                              className="border rounded-xl px-4 py-2 text-sm"
                              disabled={
                                activeQuestion >= exam.questions.length - 1
                              }
                              onClick={() => setActiveQuestion((i) => i + 1)}
                            >
                              Câu tiếp →
                            </button>
                            <button
                              className="bg-rose-700 text-white rounded-xl px-5 py-2 text-sm font-semibold"
                              disabled={busy}
                              onClick={() => {
                                if (
                                  confirm(
                                    "Xác nhận nộp bài? Sau khi nộp bạn không thể sửa đáp án.",
                                  )
                                )
                                  run(async () => {
                                    const a = await api(
                                      `/student/attempt/${attemptId}/submit`,
                                      "POST",
                                    );
                                    setExam(a);
                                  });
                              }}
                            >
                              Nộp bài
                            </button>
                          </div>
                        </div>
                        {remaining <= 900 && (
                          <p className="mt-4 text-sm bg-amber-50 text-amber-800 p-3 rounded-lg">
                            Còn dưới 15 phút, hãy rà soát câu chưa làm.
                          </p>
                        )}
                      </section>
                    </div>
                  )}
                </>
              )}
            </>
          )}
        </div>
      </div>
    </main>
  );
}
