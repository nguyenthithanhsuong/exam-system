"use client";
import { useEffect, useState } from "react";
import { CatalogImport, QuestionImport } from "../../components/imports";
import type { FormEvent, ReactNode } from "react";
import { downloadJson, fileBase64, messageOf } from "../../lib/api";
import {
  date,
  Feedback,
  Field,
  Login,
  Shell,
  statusLabel,
  Table,
  usePortal,
} from "../../components/common";
import type {
  Campaign,
  Matrix,
  MatrixRow,
  OfficeState,
  Paper,
  Person,
  Question,
  Report,
  Schedule,
  StudentDetail,
  Subject,
} from "../../lib/office";
const text = (f: FormData, k: string) => String(f.get(k) || "");
const num = (f: FormData, k: string) => Number(f.get(k));
const id = (s: string) => encodeURIComponent(s);
const blank: OfficeState = {
  subjects: [],
  questions: [],
  matrices: [],
  campaigns: [],
  papers: [],
  imports: [],
  archivedCampaigns: [],
};
const vnLocal = (iso?: string) =>
  iso ? new Date(Date.parse(iso) + 7 * 3600000).toISOString().slice(0, 16) : "";
export default function Office() {
  const p = usePortal("khao-thi");
  const { client, session } = p;
  const [data, setData] = useState<OfficeState>(blank),
    [view, setView] = useState("dashboard"),
    [editSubject, setEditSubject] = useState<Subject | null>(null),
    [editQuestion, setEditQuestion] = useState<Question | null>(null),
    [editMatrix, setEditMatrix] = useState<Matrix | null>(null),
    [questionSubject, setQuestionSubject] = useState(""),
    [filter, setFilter] = useState(""),
    [search, setSearch] = useState(""),
    [page, setPage] = useState(0),
    [matrixSubject, setMatrixSubject] = useState(""),
    [matrixRows, setMatrixRows] = useState<MatrixRow[]>([]),
    [schedules, setSchedules] = useState<Schedule[]>([]),
    [editCampaign, setEditCampaign] = useState<Campaign | null>(null),
    [campaignId, setCampaignId] = useState(""),
    [paperSubject, setPaperSubject] = useState(""),
    [templateId, setTemplateId] = useState(""),
    [paperTitle, setPaperTitle] = useState(""),
    [selected, setSelected] = useState<string[]>([]),
    [paperEdit, setPaperEdit] = useState<Paper | null>(null),
    [roster, setRoster] = useState<{
      role: "students" | "proctors";
      items: Person[];
    } | null>(null),
    [report, setReport] = useState<Report | null>(null),
    [detail, setDetail] = useState<{
      roomId: string;
      studentCode: string;
      value: StudentDetail;
    } | null>(null),
    [resultPackage, setResultPackage] = useState<{
      body: unknown;
      preview: unknown;
    } | null>(null),
    [resultSubject, setResultSubject] = useState(""),
    [roomEdit, setRoomEdit] = useState<string | null>(null);
  async function refresh() {
    const d = await client.call<OfficeState>("/state");
    setData(d);
  }
  useEffect(() => {
    if (session) {
      if (!p.locked.current) void p.run(refresh);
    } else setData(blank);
  }, [session?.username]);
  const subject = (x: string) => data.subjects.find((s) => s.id === x);
  const campaign = data.campaigns.find((c) => c.id === campaignId);
  const names = (x: string) => subject(x)?.name || x;
  const mutate = (
    path: string,
    method: string,
    body?: unknown,
    after?: () => void,
  ) =>
    void p.run(async () => {
      await client.call(path, method, body);
      await refresh();
      after?.();
      p.setNotice("Đã lưu");
    });
  const form =
    (fn: (f: FormData) => void) => (e: FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      fn(new FormData(e.currentTarget));
    };
  const download = (
    path: string,
    file: string,
    method = "GET",
    body?: unknown,
  ) => void p.run(() => client.download(path, file, method, body));
  const filtered = data.questions.filter(
    (q) =>
      (!filter || q.subjectId === filter) &&
      (!search ||
        q.stem
          .toLocaleLowerCase("vi")
          .includes(search.toLocaleLowerCase("vi"))),
  );
  const subjectOptions = data.subjects.map((s) => (
    <option key={s.id} value={s.id}>
      {s.code} — {s.name}
    </option>
  ));
  const campaignOptions = (
    <>
      <option value="">Chọn kỳ thi</option>
      {data.campaigns.map((c) => (
        <option key={c.id} value={c.id}>
          {c.code} — {c.name}
        </option>
      ))}
    </>
  );
  const chooseCampaign = (
    <Field label="Kỳ thi">
      <select
        value={campaignId}
        onChange={(e) => {
          setCampaignId(e.target.value);
          setPaperSubject("");
          setSelected([]);
          setPaperEdit(null);
          setRoster(null);
          setReport(null);
          setDetail(null);
          setRoomEdit(null);
          setResultPackage(null);
          setResultSubject("");
        }}
      >
        {campaignOptions}
      </select>
    </Field>
  );
  function subjectForm(f: FormData) {
    const outcomes = text(f, "outcomes")
      .split("\n")
      .filter(Boolean)
      .map((line) => {
        const [code, ...title] = line.split("|");
        return { code: code.trim(), title: title.join("|").trim() };
      });
    mutate(
      "/subjects" + (editSubject ? "/" + id(editSubject.id) : ""),
      editSubject ? "PATCH" : "POST",
      { code: text(f, "code"), name: text(f, "name"), outcomes },
      () => setEditSubject(null),
    );
  }
  function questionForm(f: FormData) {
    mutate(
      "/questions" + (editQuestion ? "/" + id(editQuestion.id) : ""),
      editQuestion ? "PATCH" : "POST",
      {
        subjectId: questionSubject,
        outcomeCode: text(f, "outcome"),
        difficulty: num(f, "difficulty"),
        stem: text(f, "stem"),
        choices: [0, 1, 2, 3].map((i) => text(f, "choice" + i)),
        correctIndex: num(f, "correct"),
      },
      () => setEditQuestion(null),
    );
  }
  function matrixForm(f: FormData) {
    mutate(
      "/matrices" + (editMatrix ? "/" + id(editMatrix.id) : ""),
      editMatrix ? "PATCH" : "POST",
      {
        code: text(f, "code"),
        name: text(f, "name"),
        minCriterion: 5,
        rows: matrixRows.filter((r) => r.count > 0),
      },
      () => {
        setEditMatrix(null);
        setMatrixRows([]);
      },
    );
  }
  function matrixFor(sid: string) {
    setMatrixSubject(sid);
    setMatrixRows(
      (subject(sid)?.outcomes || []).flatMap((o) =>
        [1, 2, 3, 4, 5, 6].map((difficulty) => ({
          subjectId: sid,
          outcomeCode: o.code,
          difficulty,
          count: 0,
        })),
      ),
    );
  }
  function campaignForm(f: FormData) {
    const ss = schedules.map((s) => ({
      ...s,
      plannedStart: s.plannedStart + "+07:00",
    }));
    mutate(
      "/campaigns" + (editCampaign ? "/" + id(editCampaign.id) : ""),
      editCampaign ? "PATCH" : "POST",
      {
        ...(!editCampaign
          ? { code: text(f, "code"), subjectIds: ss.map((s) => s.subjectId) }
          : {}),
        name: text(f, "name"),
        plannedStartDate: text(f, "start"),
        plannedEndDate: text(f, "end"),
        subjectExams: ss,
      },
      () => {
        setEditCampaign(null);
        setSchedules([]);
      },
    );
  }
  async function openDetail(roomId: string, studentCode: string) {
    const value = await client.call<StudentDetail>(
      `/reports/${id(campaignId)}/rooms/${id(roomId)}/students/${id(studentCode)}`,
    );
    setDetail({ roomId, studentCode, value });
  }
  async function getReport() {
    setReport(await client.call<Report>("/reports/" + id(campaignId)));
  }
  function saveScore(f: FormData) {
    if (!detail) return;
    void p.run(async () => {
      const latest = detail.value.scoreVersions.at(-1);
      await client.call(
        `/reports/${id(campaignId)}/rooms/${id(detail.roomId)}/students/${id(detail.studentCode)}/score-versions`,
        "POST",
        {
          expectedVersion: latest?.version || 0,
          score: num(f, "score"),
          maxScore: num(f, "maxScore"),
          reason: text(f, "reason"),
        },
      );
      await openDetail(detail.roomId, detail.studentCode);
      await getReport();
      p.setNotice("Đã lưu phiên bản điểm");
    });
  }
  const action = (
    label: string,
    fn: () => void,
    disabled = false,
    kind = "secondary",
  ) => (
    <button
      type="button"
      className={kind}
      disabled={p.busy || disabled}
      onClick={fn}
    >
      {label}
    </button>
  );
  const pages = [
    ["dashboard", "Tổng quan"],
    ["subjects", "Môn học & CĐR"],
    ["questions", "Ngân hàng câu hỏi"],
    ["matrices", "Ma trận"],
    ["campaigns", "Kỳ thi"],
    ["papers", "Soạn đề"],
    ["rooms", "Phân phòng & gói thi"],
    ["results", "Kết quả & phúc khảo"],
  ];
  let content: ReactNode = null;
  if (view === "dashboard")
    content = (
      <>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["Môn học", data.subjects.length],
            ["Câu hỏi", data.questions.length],
            ["Ma trận", data.matrices.length],
            ["Kỳ thi", data.campaigns.length],
            ["Đề thi", data.papers.length],
            [
              "Phòng thi",
              data.campaigns.reduce((n, c) => n + c.rooms.length, 0),
            ],
            ["Đã nhận kết quả", data.imports.length],
          ].map(([label, n]) => (
            <div className="panel" key={label}>
              <p className="text-sm">{label}</p>
              <strong className="text-3xl">{n}</strong>
            </div>
          ))}
        </div>
        <Table
          headers={["Kỳ thi", "Môn", "Phòng"]}
          rows={data.campaigns.map((c) => [
            c.code + " — " + c.name,
            c.subjectIds.map(names).join(", "),
            c.rooms.length,
          ])}
        />
      </>
    );
  if (view === "subjects")
    content = (
      <>
        <CatalogImport
          kind="subjects"
          client={client}
          busy={p.busy}
          run={p.run}
          refresh={refresh}
        />
        <form
          key={editSubject?.id || "new"}
          className="panel grid gap-3"
          onSubmit={form(subjectForm)}
        >
          <h2 className="font-bold">
            {editSubject ? "Sửa môn học" : "Tạo môn học"}
          </h2>
          <div className="grid gap-3 md:grid-cols-2">
            <Field label="Mã môn">
              <input name="code" required defaultValue={editSubject?.code} />
            </Field>
            <Field label="Tên môn">
              <input name="name" required defaultValue={editSubject?.name} />
            </Field>
          </div>
          <Field label="CĐR — mỗi dòng Mã|Tên">
            <textarea
              name="outcomes"
              rows={5}
              required
              defaultValue={editSubject?.outcomes
                .map((o) => `${o.code}|${o.title}`)
                .join("\n")}
            />
          </Field>
          <div className="flex gap-2">
            <button className="btn" disabled={p.busy}>
              Lưu
            </button>
            {action("Tạo mới", () => setEditSubject(null))}
            {action("Mẫu Excel", () =>
              download("/subjects/template.xlsx", "mau-mon.xlsx"),
            )}
            {action("Xuất Excel", () =>
              download("/subjects/export.xlsx", "mon-hoc.xlsx"),
            )}
          </div>
        </form>
        <Table
          headers={["Mã", "Tên", "CĐR", "Số câu", "Thao tác"]}
          rows={data.subjects.map((s) => [
            s.code,
            s.name,
            s.outcomes.map((o) => o.code).join(", "),
            data.questions.filter((q) => q.subjectId === s.id).length,
            action("Sửa", () => setEditSubject(s)),
          ])}
        />
      </>
    );
  if (view === "questions")
    content = (
      <>
        <QuestionImport
          client={client}
          busy={p.busy}
          run={p.run}
          refresh={refresh}
          subjects={data.subjects}
        />
        <form
          key={editQuestion?.id || "new"}
          onSubmit={form(questionForm)}
          className="panel grid gap-3"
        >
          <h2 className="font-bold">
            {editQuestion ? "Sửa câu hỏi" : "Tạo MCQ Single"}
          </h2>
          <div className="grid gap-3 md:grid-cols-3">
            <Field label="Môn">
              <select
                required
                value={questionSubject}
                onChange={(e) => setQuestionSubject(e.target.value)}
              >
                <option value="">Chọn môn</option>
                {subjectOptions}
              </select>
            </Field>
            <Field label="CĐR">
              <select
                key={questionSubject}
                required
                name="outcome"
                defaultValue={editQuestion?.outcomeCode}
              >
                {subject(questionSubject)?.outcomes.map((o) => (
                  <option key={o.code}>{o.code}</option>
                ))}
              </select>
            </Field>
            <Field label="Độ khó">
              <input
                required
                type="number"
                min="1"
                max="6"
                name="difficulty"
                defaultValue={editQuestion?.difficulty || 1}
              />
            </Field>
          </div>
          <Field label="Nội dung">
            <textarea
              name="stem"
              required
              maxLength={1600}
              defaultValue={editQuestion?.stem}
            />
          </Field>
          <div className="grid gap-3 md:grid-cols-2">
            {[0, 1, 2, 3].map((i) => (
              <Field key={i} label={"Phương án " + "ABCD"[i]}>
                <input
                  name={"choice" + i}
                  required
                  maxLength={500}
                  defaultValue={editQuestion?.choices[i]}
                />
              </Field>
            ))}
          </div>
          <Field label="Đáp án đúng">
            <select
              name="correct"
              defaultValue={editQuestion?.correctIndex || 0}
            >
              {[0, 1, 2, 3].map((i) => (
                <option key={i} value={i}>
                  {"ABCD"[i]}
                </option>
              ))}
            </select>
          </Field>
          <div className="flex flex-wrap gap-2">
            <button className="btn" disabled={p.busy}>
              Lưu câu hỏi
            </button>
            {action("Tạo mới", () => setEditQuestion(null))}
            {action("Mẫu Word", () =>
              download("/questions/template.docx", "mau-cau-hoi.docx"),
            )}
            {action("Mẫu Excel", () =>
              download("/questions/template.xlsx", "mau-cau-hoi.xlsx"),
            )}
            {action("Xuất Excel", () =>
              download("/questions/export.xlsx", "ngan-hang.xlsx"),
            )}
          </div>
        </form>
        <section className="panel grid gap-3">
          <div className="grid gap-3 md:grid-cols-2">
            <Field label="Môn">
              <select
                value={filter}
                onChange={(e) => {
                  setFilter(e.target.value);
                  setPage(0);
                }}
              >
                <option value="">Tất cả</option>
                {subjectOptions}
              </select>
            </Field>
            <Field label="Tìm câu hỏi">
              <input
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(0);
                }}
              />
            </Field>
          </div>
          <Table
            headers={["Môn", "CĐR", "Độ khó", "Câu hỏi", "Thao tác"]}
            rows={filtered.slice(page * 25, page * 25 + 25).map((q) => [
              names(q.subjectId),
              q.outcomeCode,
              q.difficulty,
              q.stem,
              <div key={q.id} className="flex gap-2">
                {action("Sửa", () => {
                  setEditQuestion(q);
                  setQuestionSubject(q.subjectId);
                })}
                {action(
                  "Xóa",
                  () => {
                    if (window.confirm("Xóa câu hỏi chưa sử dụng?"))
                      mutate("/questions/" + id(q.id), "DELETE");
                  },
                  false,
                  "danger",
                )}
              </div>,
            ])}
          />
          <div className="flex items-center gap-2">
            {action("Trước", () => setPage((v) => v - 1), page === 0)}
            <span>
              {page + 1}/{Math.max(1, Math.ceil(filtered.length / 25))} ·{" "}
              {filtered.length} câu
            </span>
            {action(
              "Sau",
              () => setPage((v) => v + 1),
              (page + 1) * 25 >= filtered.length,
            )}
          </div>
        </section>
      </>
    );
  if (view === "matrices")
    content = (
      <>
        <CatalogImport
          kind="matrices"
          client={client}
          busy={p.busy}
          run={p.run}
          refresh={refresh}
        />
        <form
          key={editMatrix?.id || "new"}
          className="panel grid gap-3"
          onSubmit={form(matrixForm)}
        >
          <h2 className="font-bold">
            {editMatrix ? "Sửa ma trận" : "Tạo ma trận"}
          </h2>
          <div className="grid gap-3 md:grid-cols-3">
            <Field label="Mã">
              <input name="code" required defaultValue={editMatrix?.code} />
            </Field>
            <Field label="Tên">
              <input name="name" required defaultValue={editMatrix?.name} />
            </Field>
            <Field label="Môn">
              <select
                required
                value={matrixSubject}
                onChange={(e) => matrixFor(e.target.value)}
              >
                <option value="">Chọn môn</option>
                {subjectOptions}
              </select>
            </Field>
          </div>
          <Table
            headers={["CĐR", "Độ khó", "Câu hiện có", "Số câu chọn"]}
            rows={matrixRows.map((r, i) => [
              r.outcomeCode,
              r.difficulty,
              data.questions.filter(
                (q) =>
                  q.subjectId === r.subjectId &&
                  q.outcomeCode === r.outcomeCode &&
                  q.difficulty === r.difficulty,
              ).length,
              <input
                key={i}
                aria-label={`${r.outcomeCode} độ ${r.difficulty}`}
                type="number"
                min="0"
                max="200"
                value={r.count}
                onChange={(e) =>
                  setMatrixRows((rows) =>
                    rows.map((x, j) =>
                      i === j ? { ...x, count: Number(e.target.value) } : x,
                    ),
                  )
                }
              />,
            ])}
          />
          <p>
            Tổng: {matrixRows.reduce((n, r) => n + r.count, 0)} câu. Ô khác 0
            tối thiểu 5 câu.
          </p>
          <div className="flex gap-2">
            <button className="btn" disabled={p.busy}>
              Lưu
            </button>
            {action("Tạo mới", () => {
              setEditMatrix(null);
              matrixFor("");
            })}
            {action("Mẫu Excel", () =>
              download("/matrices/template.xlsx", "mau-ma-tran.xlsx"),
            )}
            {action("Xuất Excel", () =>
              download("/matrices/export.xlsx", "ma-tran.xlsx"),
            )}
          </div>
        </form>
        <Table
          headers={["Mã", "Tên", "Số câu", "Trạng thái", "Thao tác"]}
          rows={data.matrices.map((m) => [
            m.code,
            m.name,
            m.rows.reduce((n, r) => n + r.count, 0),
            m.archivedAt ? "Lưu trữ" : "Hoạt động",
            <div key={m.id} className="flex gap-2">
              {action(
                "Sửa",
                () => {
                  setEditMatrix(m);
                  setMatrixSubject(m.rows[0]?.subjectId || "");
                  setMatrixRows(m.rows);
                },
                !!m.archivedAt,
              )}
              {action(
                "Lưu trữ",
                () => {
                  if (window.confirm("Lưu trữ ma trận?"))
                    mutate(`/matrices/${id(m.id)}/archive`, "POST", {});
                },
                !!m.archivedAt,
              )}
            </div>,
          ])}
        />
      </>
    );
  if (view === "campaigns")
    content = (
      <>
        <form
          key={editCampaign?.id || "new"}
          className="panel grid gap-3"
          onSubmit={form(campaignForm)}
        >
          <h2 className="font-bold">
            {editCampaign ? "Sửa lịch" : "Tạo kỳ thi"}
          </h2>
          <div className="grid gap-3 md:grid-cols-2">
            <Field label="Mã kỳ thi">
              <input
                name="code"
                required
                disabled={!!editCampaign}
                defaultValue={editCampaign?.code}
              />
            </Field>
            <Field label="Tên kỳ thi">
              <input name="name" required defaultValue={editCampaign?.name} />
            </Field>
            <Field label="Ngày bắt đầu">
              <input
                name="start"
                type="date"
                required
                defaultValue={editCampaign?.plannedStartDate}
              />
            </Field>
            <Field label="Ngày kết thúc">
              <input
                name="end"
                type="date"
                required
                defaultValue={editCampaign?.plannedEndDate}
              />
            </Field>
          </div>
          <h3 className="font-semibold">Môn thi và lịch (UTC+7)</h3>
          {data.subjects.map((s) => {
            const ss = schedules.find((x) => x.subjectId === s.id);
            return (
              <div
                key={s.id}
                className="grid items-center gap-2 border-b border-slate-100 pb-2 md:grid-cols-3"
              >
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={!!ss}
                    onChange={(e) =>
                      setSchedules((old) =>
                        e.target.checked
                          ? [
                              ...old,
                              {
                                subjectId: s.id,
                                plannedStart: "",
                                durationMinutes: 45,
                              },
                            ]
                          : old.filter((x) => x.subjectId !== s.id),
                      )
                    }
                  />
                  {s.name}
                </label>
                {ss && (
                  <>
                    <input
                      type="datetime-local"
                      required
                      aria-label={`Lịch ${s.name}`}
                      value={ss.plannedStart}
                      onChange={(e) =>
                        setSchedules((old) =>
                          old.map((x) =>
                            x.subjectId === s.id
                              ? { ...x, plannedStart: e.target.value }
                              : x,
                          ),
                        )
                      }
                    />
                    <input
                      type="number"
                      min="1"
                      max="240"
                      required
                      aria-label={`Phút ${s.name}`}
                      value={ss.durationMinutes}
                      onChange={(e) =>
                        setSchedules((old) =>
                          old.map((x) =>
                            x.subjectId === s.id
                              ? {
                                  ...x,
                                  durationMinutes: Number(e.target.value),
                                }
                              : x,
                          ),
                        )
                      }
                    />
                  </>
                )}
              </div>
            );
          })}
          <div className="flex gap-2">
            <button className="btn" disabled={p.busy || !schedules.length}>
              Lưu
            </button>
            {action("Tạo mới", () => {
              setEditCampaign(null);
              setSchedules([]);
            })}
          </div>
        </form>
        <Table
          headers={["Mã", "Tên", "Môn & lịch", "Phòng", "Thao tác"]}
          rows={data.campaigns.map((c) => [
            c.code,
            c.name,
            c.subjectExams
              .map(
                (s) =>
                  `${names(s.subjectId)}: ${date(s.plannedStart)} (${s.durationMinutes} phút)`,
              )
              .join("\n"),
            c.rooms.length,
            <div key={c.id} className="flex flex-wrap gap-2">
              {action("Sửa", () => {
                setEditCampaign(c);
                setSchedules(
                  c.subjectExams.map((s) => ({
                    ...s,
                    plannedStart: vnLocal(s.plannedStart),
                  })),
                );
              })}
              {action("Phân phòng", () => {
                setCampaignId(c.id);
                setView("rooms");
              })}
              {action(
                "Lưu trữ",
                () => {
                  if (window.confirm("Lưu trữ kỳ thi?"))
                    mutate(`/campaigns/${id(c.id)}/archive`, "POST", {
                      confirm: `ARCHIVE_${c.code}`,
                    });
                },
                false,
                "danger",
              )}
            </div>,
          ])}
        />
      </>
    );
  if (view === "papers") {
    const matrix = data.matrices.find((m) => m.id === templateId);
    const candidates = data.questions.filter(
      (q) =>
        q.subjectId === paperSubject &&
        matrix?.rows.some(
          (r) =>
            r.outcomeCode === q.outcomeCode && r.difficulty === q.difficulty,
        ),
    );
    const body = {
      campaignId,
      subjectId: paperSubject,
      templateId,
      title: paperTitle,
      selectedIds: selected,
    };
    content = (
      <>
        <section className="panel grid gap-3">
          <h2 className="font-bold">Soạn đề / giỏ câu hỏi</h2>
          {chooseCampaign}
          <Field label="Môn thi">
            <select
              value={paperSubject}
              onChange={(e) => {
                setPaperSubject(e.target.value);
                setTemplateId("");
                setSelected([]);
                setPaperEdit(null);
              }}
            >
              <option value="">Chọn môn</option>
              {campaign?.subjectIds.map((s) => (
                <option key={s} value={s}>
                  {names(s)}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Ma trận">
            <select
              value={templateId}
              onChange={(e) => {
                setTemplateId(e.target.value);
                setSelected([]);
              }}
            >
              <option value="">Chọn ma trận</option>
              {data.matrices
                .filter(
                  (m) =>
                    !m.archivedAt &&
                    m.rows.every((r) => r.subjectId === paperSubject),
                )
                .map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.code} — {m.name}
                  </option>
                ))}
            </select>
          </Field>
          <Field label="Tên đề">
            <input
              value={paperTitle}
              onChange={(e) => setPaperTitle(e.target.value)}
            />
          </Field>
          <div className="flex flex-wrap gap-2">
            {action(
              "Chọn tự động",
              () =>
                void p.run(async () =>
                  setSelected(
                    (
                      await client.call<{ selectedIds: string[] }>(
                        "/papers/preview",
                        "POST",
                        body,
                      )
                    ).selectedIds,
                  ),
                ),
              !templateId || !campaignId,
            )}
            {action("Bỏ chọn hết", () => setSelected([]))}
            {action(
              "Lưu đề nháp",
              () =>
                mutate(
                  paperEdit ? `/papers/${id(paperEdit.id)}` : "/papers",
                  paperEdit ? "PATCH" : "POST",
                  body,
                  () => {
                    setSelected([]);
                    setPaperEdit(null);
                  },
                ),
              !selected.length || !paperTitle || !templateId,
              "btn",
            )}
          </div>
          <p>Giỏ câu hỏi: {selected.length} câu</p>
          <Table
            headers={["CĐR", "Độ khó", "Yêu cầu", "Đã chọn"]}
            rows={(matrix?.rows || []).map((r) => [
              r.outcomeCode,
              r.difficulty,
              r.count,
              candidates.filter(
                (q) =>
                  selected.includes(q.id) &&
                  q.outcomeCode === r.outcomeCode &&
                  q.difficulty === r.difficulty,
              ).length,
            ])}
          />
          <div className="max-h-96 overflow-auto">
            {candidates.map((q) => (
              <label
                key={q.id}
                className="flex gap-2 border-b border-slate-100 p-2"
              >
                <input
                  type="checkbox"
                  checked={selected.includes(q.id)}
                  onChange={(e) =>
                    setSelected((old) =>
                      e.target.checked
                        ? [...old, q.id]
                        : old.filter((x) => x !== q.id),
                    )
                  }
                />
                {q.stem}
              </label>
            ))}
          </div>
        </section>
        <Table
          headers={["Tên đề", "Môn", "Số câu", "Trạng thái", "Thao tác"]}
          rows={data.papers
            .filter((x) => !campaignId || x.campaignId === campaignId)
            .map((x) => [
              x.title,
              names(x.subjectId),
              x.selectedIds.length,
              statusLabel(x.status),
              <div key={x.id} className="flex gap-2">
                {action(
                  "Sửa",
                  () => {
                    setPaperEdit(x);
                    setCampaignId(x.campaignId);
                    setPaperSubject(x.subjectId);
                    setTemplateId(x.templateId);
                    setPaperTitle(x.title);
                    setSelected(x.selectedIds);
                  },
                  x.status !== "DRAFT",
                )}
                {action(
                  "Khóa đề",
                  () => {
                    if (window.confirm("Khóa đề chính thức?"))
                      mutate(`/papers/${id(x.id)}/lock`, "POST", {});
                  },
                  x.status !== "DRAFT",
                )}
                {action("Word", () =>
                  download(`/papers/${id(x.id)}.docx`, "de-thi.docx"),
                )}
              </div>,
            ])}
        />
      </>
    );
  }
  if (view === "rooms")
    content = (
      <>
        <section className="panel grid gap-3">
          {chooseCampaign}
          {campaign && (
            <>
              <p>
                {campaign.students.length} sinh viên ·{" "}
                {campaign.proctors.length} giám thị
              </p>
              {(["students", "proctors"] as const).map((role) => (
                <div key={role} className="grid gap-2">
                  <Field
                    label={`Import ${role === "students" ? "sinh viên" : "giám thị"} Excel (thay danh sách sau xác nhận)`}
                  >
                    <input
                      type="file"
                      accept=".xlsx"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file)
                          void p.run(async () => {
                            const r = await client.call<{
                              canApply: boolean;
                              errors: string[];
                              items: Person[];
                            }>("/excel/import/batch", "POST", {
                              kind: role,
                              files: [
                                {
                                  name: file.name,
                                  data: await fileBase64(file, 8_000_000),
                                },
                              ],
                            });
                            if (!r.canApply) throw Error(r.errors.join(" | "));
                            setRoster({ role, items: r.items });
                          });
                      }}
                    />
                  </Field>
                  {action("Mẫu Excel", () =>
                    download(`/${role}/template.xlsx`, `${role}.xlsx`),
                  )}
                </div>
              ))}
              {roster && (
                <>
                  <Table
                    headers={["Mã", "Họ tên", "Lớp"]}
                    rows={roster.items.map((s) => [
                      s.code,
                      s.name,
                      s.className,
                    ])}
                  />
                  {action(
                    "Xác nhận thay danh sách",
                    () => {
                      if (
                        window.confirm(
                          "Thay danh sách kỳ thi bằng danh sách xem trước?",
                        )
                      )
                        mutate(
                          `/campaigns/${id(campaignId)}/${roster.role}`,
                          "POST",
                          { [roster.role]: roster.items },
                          () => setRoster(null),
                        );
                    },
                    false,
                    "btn",
                  )}
                </>
              )}
              <form
                className="grid gap-3 md:grid-cols-2"
                onSubmit={form((f) =>
                  mutate(`/campaigns/${id(campaignId)}/rooms/auto`, "POST", {
                    subjectId: text(f, "subjectId"),
                    count: num(f, "count"),
                    physicalCodes: text(f, "rooms")
                      .split(",")
                      .map((x) => x.trim())
                      .filter(Boolean),
                  }),
                )}
              >
                <Field label="Môn thi">
                  <select name="subjectId">
                    {campaign.subjectIds.map((s) => (
                      <option key={s} value={s}>
                        {names(s)}
                      </option>
                    ))}
                  </select>
                </Field>
                <Field label="Số phòng">
                  <input name="count" type="number" min="1" max="50" required />
                </Field>
                <Field label="Mã phòng máy, cách nhau bằng dấu phẩy">
                  <input name="rooms" />
                </Field>
                <button className="btn self-end" disabled={p.busy}>
                  Phân phòng tự động
                </button>
              </form>
            </>
          )}
        </section>
        {campaign && (
          <section className="panel grid gap-3">
            <h3 className="font-bold">Quản lý phân công</h3>
            <div className="flex flex-wrap gap-2">
              {campaign.subjectIds.map((sid) => {
                const rooms = campaign.rooms.filter(
                  (r) =>
                    r.subjectId === sid && !r.lockedAt && !r.exports.length,
                );
                return (
                  <div key={sid} className="flex gap-2">
                    {action(
                      "Khóa nhanh " + names(sid),
                      () => {
                        if (
                          window.confirm(
                            "Khóa " + rooms.length + " phòng chưa khóa?",
                          )
                        )
                          mutate(
                            `/campaigns/${id(campaignId)}/subjects/${id(sid)}/rooms/lock`,
                            "POST",
                            { roomIds: rooms.map((r) => r.id) },
                          );
                      },
                      !rooms.length,
                    )}
                    {action(
                      "Hủy phân phòng " + names(sid),
                      () => {
                        if (
                          window.confirm(
                            "Hủy phân phòng chưa khóa của môn này?",
                          )
                        )
                          mutate(
                            `/campaigns/${id(campaignId)}/rooms/reset`,
                            "POST",
                            { subjectId: sid },
                          );
                      },
                      !rooms.length,
                      "danger",
                    )}
                  </div>
                );
              })}
            </div>
            <Table
              headers={["Môn", "Phòng", "SV/GT", "Trạng thái", "Thao tác"]}
              rows={campaign.rooms.map((r) => [
                names(r.subjectId),
                `${r.code} · ${r.physicalCode}`,
                `${r.students.length}/${r.proctorCodes.length}`,
                r.lockedAt ? "Đã khóa" : "Nháp",
                <div key={r.id} className="flex flex-wrap gap-2">
                  {action(
                    "Sửa phân công",
                    () => setRoomEdit(r.id),
                    !!r.lockedAt,
                  )}
                  {action(
                    "Khóa",
                    () => {
                      if (window.confirm(`Khóa phòng ${r.code}?`))
                        mutate(
                          `/campaigns/${id(campaignId)}/rooms/${id(r.id)}/lock`,
                          "POST",
                          {},
                        );
                    },
                    !!r.lockedAt,
                  )}
                  {action(
                    "PIN Excel",
                    () =>
                      download(
                        `/campaigns/${id(campaignId)}/rooms/${id(r.id)}/pins.xlsx`,
                        `pin-${r.code}.xlsx`,
                        "POST",
                        {},
                      ),
                    !r.lockedAt,
                  )}
                  {action(
                    "Xuất gói",
                    () =>
                      void p.run(async () => {
                        const preview = await client.call(
                          `/export/${id(campaignId)}/${id(r.id)}/preview`,
                        );
                        if (
                          !window.confirm(
                            "Xuất gói thi? " +
                              JSON.stringify(preview).slice(0, 500),
                          )
                        )
                          return;
                        const result = await client.call<{ envelope: unknown }>(
                          `/export/${id(campaignId)}/${id(r.id)}`,
                          "POST",
                          {},
                        );
                        await client.download(
                          "/secure/exchange.xlsx",
                          `goi-${r.code}.xlsx`,
                          "POST",
                          { kind: "package", envelope: result.envelope },
                        );
                        await refresh();
                      }),
                    !r.lockedAt,
                  )}
                </div>,
              ])}
            />
            {campaign.rooms
              .filter((r) => r.id === roomEdit)
              .map((r) => (
                <form
                  key={r.id}
                  className="grid gap-3 border-t pt-3"
                  onSubmit={form((f) =>
                    mutate(
                      `/campaigns/${id(campaignId)}/rooms/${id(r.id)}`,
                      "PATCH",
                      {
                        physicalCode: text(f, "physicalCode"),
                        paperId: text(f, "paperId") || null,
                        students: f.getAll("students").map(String),
                        proctorCodes: f.getAll("proctors").map(String),
                      },
                      () => setRoomEdit(null),
                    ),
                  )}
                >
                  <h3 className="font-bold">Phòng {r.code}</h3>
                  <Field label="Mã phòng máy">
                    <input
                      name="physicalCode"
                      defaultValue={r.physicalCode}
                      required
                    />
                  </Field>
                  <Field label="Đề thi">
                    <select name="paperId" defaultValue={r.paperId || ""}>
                      <option value="">Chưa gán</option>
                      {data.papers
                        .filter(
                          (x) =>
                            x.campaignId === campaignId &&
                            x.subjectId === r.subjectId,
                        )
                        .map((x) => (
                          <option key={x.id} value={x.id}>
                            {x.title}
                          </option>
                        ))}
                    </select>
                  </Field>
                  <Field label="Sinh viên (giữ Ctrl để chọn nhiều)">
                    <select
                      name="students"
                      multiple
                      size={10}
                      defaultValue={r.students}
                    >
                      {campaign.students.map((x) => (
                        <option key={x.code} value={x.code}>
                          {x.code} — {x.name}
                        </option>
                      ))}
                    </select>
                  </Field>
                  <Field label="Giám thị (2 người)">
                    <select
                      name="proctors"
                      multiple
                      size={6}
                      defaultValue={r.proctorCodes}
                    >
                      {campaign.proctors.map((x) => (
                        <option key={x.code} value={x.code}>
                          {x.code} — {x.name}
                        </option>
                      ))}
                    </select>
                  </Field>
                  <div className="flex gap-2">
                    <button className="btn" disabled={p.busy}>
                      Lưu phân công
                    </button>
                    {action("Đóng", () => setRoomEdit(null))}
                  </div>
                </form>
              ))}
            <div className="flex flex-wrap gap-2">
              {action("Danh sách thi Word", () =>
                download(
                  `/campaigns/${id(campaignId)}/public-roster.docx`,
                  "danh-sach-thi.docx",
                ),
              )}
              {action("Danh sách thi Excel", () =>
                download(
                  `/campaigns/${id(campaignId)}/public-roster.xlsx`,
                  "danh-sach-thi.xlsx",
                ),
              )}
            </div>
          </section>
        )}
      </>
    );
  if (view === "results")
    content = (
      <>
        <section className="panel grid gap-3">
          <Field label="Kỳ thi">
            <select
              value={campaignId}
              onChange={(e) => {
                setCampaignId(e.target.value);
                setReport(null);
                setDetail(null);
                setRoomEdit(null);
                setResultPackage(null);
                setResultSubject("");
              }}
            >
              {campaignOptions}
              {data.archivedCampaigns.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.code} — {c.name} (lưu trữ)
                </option>
              ))}
            </select>
          </Field>
          <div className="flex flex-wrap gap-2">
            {action("Xem kết quả", () => void p.run(getReport), !campaignId)}
            {action(
              "Excel nội bộ",
              () => download(`/reports/${id(campaignId)}.xlsx`, "ket-qua.xlsx"),
              !campaignId,
            )}
            {action(
              "Word công khai",
              () =>
                download(
                  `/reports/${id(campaignId)}/public.docx`,
                  "ket-qua-cong-khai.docx",
                ),
              !campaignId,
            )}
            {action(
              "Lịch sử điểm",
              () =>
                download(
                  `/reports/${id(campaignId)}/score-versions.xlsx`,
                  "lich-su-diem.xlsx",
                ),
              !campaignId,
            )}
          </div>
          <Field label="Nhập gói kết quả Excel / JSON">
            <input
              type="file"
              accept=".xlsx,.json"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file)
                  void p.run(async () => {
                    const body = file.name.toLowerCase().endsWith(".xlsx")
                      ? (
                          await client.call<{ envelope: unknown }>(
                            "/secure/exchange/decode",
                            "POST",
                            { kind: "result", base64: await fileBase64(file) },
                          )
                        ).envelope
                      : JSON.parse(await file.text());
                    setResultPackage({
                      body,
                      preview: await client.call(
                        "/results/import/preview",
                        "POST",
                        body,
                      ),
                    });
                  });
              }}
            />
          </Field>
          {resultPackage && (
            <>
              <pre className="max-h-64 overflow-auto bg-slate-100 p-3 text-xs">
                {JSON.stringify(resultPackage.preview, null, 2)}
              </pre>
              {action(
                "Xác nhận nhập và tải biên nhận",
                () =>
                  void p.run(async () => {
                    if (!window.confirm("Nhập kết quả đã xem trước?")) return;
                    const r = await client.call<{ receipt: unknown }>(
                      "/results/import",
                      "POST",
                      resultPackage.body,
                    );
                    await client.download(
                      "/secure/exchange.xlsx",
                      "bien-nhan.xlsx",
                      "POST",
                      { kind: "receipt", envelope: r.receipt },
                    );
                    setResultPackage(null);
                    await refresh();
                    if (campaignId) await getReport();
                  }),
                false,
                "btn",
              )}
            </>
          )}
        </section>
        {report && (
          <Field label="Lọc môn thi">
            <select
              value={resultSubject}
              onChange={(e) => {
                setResultSubject(e.target.value);
                setDetail(null);
              }}
            >
              <option value="">Tất cả</option>
              {[...new Set(report.rooms.map((r) => r.subjectId))].map((s) => (
                <option key={s} value={s}>
                  {names(s)}
                </option>
              ))}
            </select>
          </Field>
        )}
        {report?.rooms
          .filter((r) => !resultSubject || r.subjectId === resultSubject)
          .map((r) => (
            <section key={r.id} className="panel grid gap-3">
              <h2 className="font-bold">
                {r.code} — {names(r.subjectId)} —{" "}
                {r.imported ? "Đã nhận" : "Chưa nhận"}
              </h2>
              <Table
                headers={[
                  "MSSV",
                  "Trạng thái",
                  "Số đúng",
                  "Đã trả lời",
                  "Điểm ghi nhận",
                  "Thao tác",
                ]}
                rows={r.results.map((s) => [
                  s.studentCode,
                  statusLabel(s.status),
                  `${s.correct}/${s.total}`,
                  s.answered,
                  s.recordedScore
                    ? `${s.recordedScore.score}/${s.recordedScore.maxScore}`
                    : "—",
                  action(
                    "Chi tiết",
                    () => void p.run(() => openDetail(r.id, s.studentCode)),
                  ),
                ])}
              />
              <Table
                headers={["SV", "Loại", "Sự cố"]}
                rows={r.incidents.map((i) => [
                  i.studentCode,
                  i.category,
                  i.message,
                ])}
              />
            </section>
          ))}
        {detail && (
          <section className="panel grid gap-3">
            <h2 className="font-bold">Chi tiết {detail.studentCode}</h2>
            <p>
              Số câu đúng gốc: {detail.value.correct}/{detail.value.total}
            </p>
            <Table
              headers={["Version", "Điểm", "Lý do", "Thời điểm"]}
              rows={detail.value.scoreVersions.map((v) => [
                v.version,
                `${v.score}/${v.maxScore}`,
                v.reason,
                date(v.createdAt),
              ])}
            />
            <form
              onSubmit={form(saveScore)}
              className="grid gap-3 md:grid-cols-2"
            >
              <Field label="Điểm">
                <input
                  name="score"
                  type="number"
                  min="0"
                  max="1000"
                  step="0.01"
                  required
                />
              </Field>
              <Field label="Thang điểm">
                <input
                  name="maxScore"
                  type="number"
                  min="0.01"
                  max="1000"
                  step="0.01"
                  required
                  defaultValue={detail.value.scoreVersions.at(-1)?.maxScore}
                />
              </Field>
              <Field label="Lý do">
                <textarea
                  name="reason"
                  required
                  minLength={8}
                  maxLength={1000}
                />
              </Field>
              <button className="btn self-end" disabled={p.busy}>
                Ghi phiên bản mới
              </button>
            </form>
            <details>
              <summary>Hồ sơ bài làm và log</summary>
              <Table
                headers={["Câu", "Phương án"]}
                rows={detail.value.questions.map((q, i) => [
                  `${i + 1}. ${q.stem}`,
                  <div key={q.id} className="grid gap-1">
                    {q.options.map((o, j) => (
                      <p
                        key={j}
                        className={
                          o.correct
                            ? "text-green-700 font-bold"
                            : o.selected
                              ? "text-red-700"
                              : ""
                        }
                      >
                        {"ABCD"[j]}. {o.text} {o.selected ? " (đã chọn)" : ""}
                        {o.correct ? " (đúng)" : ""}
                      </p>
                    ))}
                  </div>,
                ])}
              />
              <Table
                headers={["Thời điểm", "Thao tác"]}
                rows={detail.value.events.map((e) => [date(e.at), e.action])}
              />
            </details>
            {action("Đóng chi tiết", () => setDetail(null))}
          </section>
        )}
      </>
    );
  return (
    <Shell
      title="Khảo thí"
      session={session}
      busy={p.busy}
      onLogout={() =>
        void p.run(async () => {
          await client.logout();
          setData(blank);
          setReport(null);
          setDetail(null);
          setResultPackage(null);
          setRoster(null);
        })
      }
    >
      <Feedback {...p} />
      {p.ready && !session && (
        <Login
          office
          busy={p.busy}
          onLogin={(username, password) =>
            void p.run(async () => {
              await client.login("/auth/login", { username, password });
              await refresh();
            })
          }
        />
      )}
      {session && (
        <div className="grid gap-4 lg:grid-cols-[220px_1fr]">
          <nav className="panel flex flex-wrap content-start gap-2 lg:flex-col">
            {pages.map(([key, label]) => (
              <button
                key={key}
                className={view === key ? "btn" : "secondary"}
                onClick={() => setView(key)}
              >
                {label}
              </button>
            ))}
            {action("Làm mới", () => void p.run(refresh))}
          </nav>
          <div className="grid min-w-0 gap-4">{content}</div>
        </div>
      )}
    </Shell>
  );
}
