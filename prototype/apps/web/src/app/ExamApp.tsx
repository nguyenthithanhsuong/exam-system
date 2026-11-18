"use client";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { routeFor, viewFromPath, homeForRole } from "./route-map";
import { ResultDetailModal } from "./ResultDetailModal";
import { API, menuGroups, menus, I, B, vietnamDateTimeToIso, displayVietnamDateTime, initQ, errorMessage, DEMO_LOGIN_EMAILS } from "./ExamUI";
import type { D } from "./ExamUI";
import { StudentExam } from "./screens/StudentExam";
import { StudentExams } from "./screens/StudentExams";
import { GraderWorkspace } from "./screens/GraderWorkspace";
import { ProctorRooms } from "./screens/ProctorRooms";
import { ProctorHistory } from "./screens/ProctorHistory";
import { ProctorIncidents } from "./screens/ProctorIncidents";
import { GraderHistory } from "./screens/GraderHistory";
import { StudentHistory } from "./screens/StudentHistory";
import { AdminAccounts } from "./screens/AdminAccounts";
import { OfficeResults } from "./screens/OfficeResults";
import { OfficeSettings } from "./screens/OfficeSettings";
import { OfficeIncidents } from "./screens/OfficeIncidents";
import { OfficeGradingAssignments } from "./screens/OfficeGradingAssignments";
import { OfficeAssignments } from "./screens/OfficeAssignments";
import { OfficeCampaigns } from "./screens/OfficeCampaigns";
import { OfficeMonitoring } from "./screens/OfficeMonitoring";
import { OfficeExamSessions } from "./screens/OfficeExamSessions";
import { OfficeBarems } from "./screens/OfficeBarems";
import { OfficeRooms } from "./screens/OfficeRooms";
import { OfficeImport } from "./screens/OfficeImport";
import { OfficeQuestions, questionScoreBound } from "./screens/OfficeQuestions";
import { OfficeDashboard } from "./screens/OfficeDashboard";
import { OfficeNotifications } from "./OfficeNotifications";
import { OfficeHelp } from "./screens/OfficeHelp";
import { OfficeIncidentCatalog } from "./screens/OfficeIncidentCatalog";
import { OfficeRegrading } from "./screens/OfficeRegrading";
function useExamController() {

  const pathname = usePathname();
  const [auth, setAuth] = useState<{ token: string; user: D } | null>(null),
    [login, setLogin] = useState({
      email: "",
      password: "password",
    }),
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
  const [difficultyFrom, setDifficultyFrom] = useState("ALL");
  const [difficultyTo, setDifficultyTo] = useState("ALL");
  const [scoreFrom, setScoreFrom] = useState("ALL");
  const [scoreTo, setScoreTo] = useState("ALL");
  const [searchQ, setSearchQ] = useState(""),
    [sortQ, setSortQ] = useState("az"),
    [filterQ, setFilterQ] = useState("ACTIVE"),
    [selectedBank, setSelectedBank] = useState<string[]>([]);
  const [resultCampaignFilter, setResultCampaignFilter] = useState("ALL"),
    [resultRoomFilter, setResultRoomFilter] = useState("ALL"),
    [resultSubjectFilter, setResultSubjectFilter] = useState("ALL"),
    [resultSearch, setResultSearch] = useState(""),
    [resultSort, setResultSort] = useState("name-asc");
  const [subjectModalOpen, setSubjectModalOpen] = useState(false);
  const [structureOpen, setStructureOpen] = useState(false);
  const [resultDetailId, setResultDetailId] = useState<string | null>(null);
  const [questionFormOpen, setQuestionFormOpen] = useState(false),
    [questionSubjectFilter, setQuestionSubjectFilter] = useState("ALL");
  const [editingCampaignId, setEditingCampaignId] = useState("");
  const [newCampaignSubjectIds, setNewCampaignSubjectIds] = useState<string[]>([]);
  const [selectedCampaignSubjectId, setSelectedCampaignSubjectId] = useState("");
  const [autoRoomIds, setAutoRoomIds] = useState<string[]>([]);
  const [autoAssignProctors, setAutoAssignProctors] = useState(false);
  const [sheetPreview, setSheetPreview] = useState<D[]>([]);
  const [sheetFileBase64, setSheetFileBase64] = useState("");
  const [sheetExamName, setSheetExamName] = useState("");
  const [selectedRuleId, setSelectedRuleId] = useState("");
  const [compositeRuleIds, setCompositeRuleIds] = useState<Record<string,string>>({});
  const [baremPlans, setBaremPlans] = useState<Record<string, { baremId: string; questionCount: number }>>({});
  const [basketOpen, setBasketOpen] = useState(false);
  const [draftPaperId, setDraftPaperId] = useState('');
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
      roomType: "COMPUTER",
    });
  const [newSubjectCode, setNewSubjectCode] = useState(""),
    [newSubjectName, setNewSubjectName] = useState("");
  const [editingSubject, setEditingSubject] = useState("");
  const [importValidated, setImportValidated] = useState(false),
    [importIssues, setImportIssues] = useState<
      { row: number; issues: string[] }[]
    >([]),
    [advancedJson, setAdvancedJson] = useState(false);
  const seqRef = useRef<Record<string, number>>({});
  const [essayDrafts, setEssayDrafts] = useState<Record<string, string>>({});
  const [docErrors, setDocErrors] = useState<
    { block: number; message: string }[]
  >([]);
  const importRevision = useRef(0), importRequest = useRef(0);
  const [importBusy, setImportBusy] = useState(false);
  const [importValidationKey, setImportValidationKey] = useState<string | null>(null);
  const canImport = importValidated && !!subject && importRows.length > 0 &&
    !docErrors.length && !importIssues.length &&
    importValidationKey === JSON.stringify([subject, advancedJson, importRows]);
  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const raw = window.sessionStorage.getItem('exam_prototype_session');
        if (raw) {
          const saved = JSON.parse(raw);
          if (typeof saved?.token === 'string' && Array.isArray(saved?.user?.roles)) setAuth(saved);
        }
      } catch { window.sessionStorage.removeItem('exam_prototype_session'); }
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);
  const cancelSubjectEdit = () => {
    setEditingSubject("");
    setNewSubjectCode("");
    setNewSubjectName("");
  };
  const [chosenRole, setChosenRole] = useState("");
  // The URL is the single source of truth for role/view. Do not mirror it in
  // mutable tab state: that caused pushState/usePathname feedback and flicker.
  const currentRoute = viewFromPath(pathname);
  const authorizedPath = Boolean(
    auth && currentRoute && auth.user.roles?.includes(currentRoute.role),
  );
  const role =
    (authorizedPath ? currentRoute?.role : null) ||
    ((auth?.user.roles || []).includes(chosenRole) ? chosenRole : auth?.user.roles?.[0]) ||
    "";
  const tab = authorizedPath && currentRoute ? currentRoute.view : homeForRole(role);
  useEffect(() => () => { importRevision.current++; }, [subject, auth, tab]);

  const goTo = useCallback((view: string, targetRole = role, replace = false) => {
    const href = routeFor(targetRole, view);
    if (window.location.pathname !== href) {
      if (replace) window.history.replaceState(null, "", href);
      else window.history.pushState(null, "", href);
    }
  }, [role]);
  // Preserve the setTab contract in legacy screens, while routing via URL.
  const setTab = (view: string) => goTo(view);

  useEffect(() => {
    if (!auth || !role || authorizedPath) return;
    const destination = routeFor(role, homeForRole(role));
    if (pathname !== destination) {
      window.history.replaceState(null, "", destination);
    }
  }, [auth, role, pathname, authorizedPath]);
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
        rules,
        barems,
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
          "/selection-rules",
          "/barems",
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
        rules,
        barems,
      });
      setSubject((v) => v || subjects[0]?.id || "");
      setSelectedProctor((v) => v || proctors[0]?.id || "");
    } else if (role === "ADM") {
      setData({});
    } else if (role === "GT") {
      setData({ rooms: await api("/rooms") });
    } else if (role === "GV") {
      setData({}); // GradingWorkspace fetches only assigned essays.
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
    const timer = window.setTimeout(() => {
      void refresh().catch((e) => setError(errorMessage(e)));
    }, 0);
    return () => window.clearTimeout(timer);
  }, [tab, role, refresh]);
  useEffect(() => {
    const interval = role === "SV" && (tab === "exam" || tab === "exams") || role === "GT"
      ? 1000
      : role === "KT" && (tab === "overview" || tab === "assignment" || tab === "monitoring")
        ? 5000
        : 30000;
    const initialTick = window.setTimeout(() => setNow(Date.now()), 0);
    const timer = window.setInterval(() => setNow(Date.now()), interval);
    return () => { window.clearTimeout(initialTick); window.clearInterval(timer); };
  }, [role, tab]);
  useEffect(() => {
    if (role !== 'GT' || (tab !== 'rooms' && tab !== 'history')) return;
    const timer = window.setInterval(() => { void refresh().catch(() => {}); }, 20_000);
    return () => window.clearInterval(timer);
  }, [role, tab, refresh]);
  useEffect(() => {
    if (role !== 'SV' || (tab !== 'exams' && tab !== 'history')) return;
    const timer = setInterval(() => { void refresh().catch(() => {}); }, 15_000);
    return () => clearInterval(timer);
  }, [role, tab, refresh]);
  useEffect(() => {
    if (role !== "GT" || !monitorRoom) return;
    let alive = true;
    const load = async () => {
      try {
        const v = await api(`/rooms/${monitorRoom}/monitor`);
        if (alive) setMonitor(v);
      } catch (e: unknown) {
        if (alive) {
          setError(errorMessage(e));
          setMonitorRoom("");
          setMonitor([]);
          void refresh().catch(() => {});
        }
      }
    };
    load();
    const timer = setInterval(load, 2500);
    return () => {
      alive = false;
      clearInterval(timer);
    };
  }, [role, monitorRoom, api, refresh]);
  // Preserve the attempt identifier when the student opens /student/exam directly or refreshes.
  useEffect(() => {
    if (role !== 'SV' || tab !== 'exam' || attemptId) return;
    const saved = window.sessionStorage.getItem('exam_prototype_attempt');
    if (!saved) { goTo('exams'); return; }
    let alive = true;
    void api(`/student/attempt/${encodeURIComponent(saved)}`).then(a => {
      if (alive) { setAttemptId(saved); setExam(a); }
    }).catch(() => {
      if (alive) { window.sessionStorage.removeItem('exam_prototype_attempt'); goTo('exams'); }
    });
    return () => { alive = false; };
  }, [role, tab, attemptId, api, goTo]);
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
                questions: !a.active ? [] : a.questions,
              }
            : a,
        );
      } catch {}
    }, 1000);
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
      window.sessionStorage.setItem('exam_prototype_session', JSON.stringify(j));
      const requested = viewFromPath(window.location.pathname);
      const landingRole = requested && j.user.roles.includes(requested.role) ? requested.role : j.user.roles[0];
      setChosenRole(landingRole);
      goTo(requested && requested.role===landingRole ? requested.view : homeForRole(landingRole), landingRole, true);
      setExam(null);
      setAttemptId("");
      setData({});
    });
  const logout = () => {
    window.sessionStorage.removeItem('exam_prototype_session');
    window.sessionStorage.removeItem('exam_prototype_attempt');
    window.history.replaceState(null, '', '/');
    setChosenRole('');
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
    options: question.type === "ESSAY" ? [] : question.options.map((text, i) => ({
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
    goTo("questions");
    setSubject(q.pool_id_relation?.subject_id || subject);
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
  const invalidateImport = () => {
    const revision = ++importRevision.current;
    setImportValidated(false);
    setImportValidationKey(null);
    setImportIssues([]);
    setInfo("");
    setError("");
    return revision;
  };
  const runImport = async (work: (revision: number) => Promise<void>) => {
    const revision = invalidateImport(), request = ++importRequest.current;
    setImportBusy(true);
    try { await work(revision); }
    catch (e: unknown) { if (revision === importRevision.current) setError(errorMessage(e)); }
    finally { if (request === importRequest.current) setImportBusy(false); }
  };
  const changeImportSubject = (value: string) => { invalidateImport(); setSubject(value); };
  const changeImportSource = (json: boolean) => {
    invalidateImport();
    setAdvancedJson(json);
    setImportRows([]);
    setDocErrors([]);
  };
  const changeImportText = (text: string) => {
    invalidateImport();
    setImportText(text);
    setImportRows([]);
    setDocErrors([]);
  };
  const loadImportJsonFile = (file: File) => runImport(async revision => {
    setImportRows([]);
    setDocErrors([]);
    setImportText("");
    const text = await file.text();
    if (revision === importRevision.current) setImportText(text);
  });
  const applyImportCheck = (result: D, rows: D[], revision: number, blockErrors: number, jsonSource = advancedJson) => {
    if (revision !== importRevision.current) return;
    if (!Array.isArray(result.rows) || result.rows.length !== rows.length ||
      result.rows.some((r: D, i: number) => r.row !== i + 1 || typeof r.valid !== "boolean" ||
        !Array.isArray(r.issues) || r.valid !== (r.issues.length === 0)) ||
      result.errorCount !== result.rows.filter((r: D) => !r.valid).length ||
      result.validCount !== result.rows.filter((r: D) => r.valid).length) {
      throw Error("Phản hồi kiểm tra câu hỏi không đầy đủ hoặc không hợp lệ. Chưa thể xác nhận import.");
    }
    setImportIssues(result.rows.filter((r: D) => !r.valid).map((r: D) => ({ row: r.row, issues: r.issues })));
    const valid = result.errorCount === 0 && blockErrors === 0;
    setImportValidated(valid);
    setImportValidationKey(valid ? JSON.stringify([subject, jsonSource, rows]) : null);
    setInfo(`Đã kiểm tra ${rows.length} câu đã đọc; ${result.errorCount} câu cần sửa.${blockErrors ? ` Còn ${blockErrors} lỗi đọc Word; cần sửa file và tải lại trước khi import.` : ""}`);
  };
  const parseDocx = (file: File) =>
    runImport(async revision => {
      setAdvancedJson(false);
      setImportRows([]);
      setDocErrors([]);
      if (!file.name.toLowerCase().endsWith(".docx"))
        throw Error("Chỉ hỗ trợ file Word .docx.");
      if (file.size > 4 * 1024 * 1024)
        throw Error("Tệp .docx phải nhỏ hơn hoặc bằng 4 MB.");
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
      if (revision !== importRevision.current) return;
      const parsed = await api("/questions/import-docx/preview", "POST", {
        base64,
      });
      if (revision !== importRevision.current) return;
      if (!Array.isArray(parsed.items) || !Array.isArray(parsed.errors))
        throw Error("Phản hồi đọc Word không hợp lệ. Hãy thử tải lại file.");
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
        applyImportCheck(check, items, revision, 0, false);
      } else {
        setInfo(`Đọc được ${items.length} câu hỏi; ${issues.length} lỗi.${issues.length ? " Cần sửa file Word và tải lại trước khi import." : " Chưa có câu hỏi để import."}`);
      }
    });
  const parseImport = () =>
    runImport(async revision => {
      setImportRows([]);
      setDocErrors([]);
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
      applyImportCheck(result, rows, revision, 0);
    });
  const updateImportRow = (index: number, update: (row: D) => D) => {
    invalidateImport();
    setImportRows((rows) =>
      rows.map((row, i) => (i === index ? update(row) : row)),
    );
  };
  const removeImportRow = (index: number) => {
    invalidateImport();
    setImportRows(rows => rows.filter((_, i) => i !== index));
  };
  const validateImportRows = () =>
    runImport(async revision => {
      if (!importRows.length) throw Error("Chưa có câu hỏi để kiểm tra.");
      const result = await api("/questions/import/preview", "POST", {
        subjectId: subject,
        items: importRows,
      });
      applyImportCheck(result, importRows, revision, docErrors.length);
    });
  const importSubmit = () =>
    run(async () => {
      if (!canImport || importBusy)
        throw Error("Cần kiểm tra và xử lý tất cả cảnh báo trước khi xác nhận");
      invalidateImport();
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
      goTo("questions");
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
          `XÓA VĨNH VIỄN ${ids.length} câu hỏi chưa từng dùng trong đề thi? Hệ thống từ chối xóa những câu đã tham gia đề/bài làm lịch sử. Không thể hoàn tác.`,
        )
      )
        return;
      const result = await api("/questions/permanent-delete", "POST", { ids });
      setSelectedBank((old) => old.filter((id) => !ids.includes(id)));
      await refresh();
      setInfo(
        `Đã xóa ${result.deleted} câu hỏi chưa từng được đưa vào đề thi. Hồ sơ thi được giữ nguyên.`,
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
  const minQuestionScore = questionScoreBound(scoreFrom), maxQuestionScore = questionScoreBound(scoreTo);
  const validQuestionScoreRange = minQuestionScore !== null && maxQuestionScore !== null &&
    (minQuestionScore === undefined || maxQuestionScore === undefined || minQuestionScore <= maxQuestionScore);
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
        (difficultyFrom === "ALL" || Number(q.difficulty_level) >= Number(difficultyFrom)) &&
        (difficultyTo === "ALL" || Number(q.difficulty_level) <= Number(difficultyTo)) &&
        validQuestionScoreRange &&
        (minQuestionScore === undefined || (minQuestionScore !== null && Number(q.default_score) >= minQuestionScore)) &&
        (maxQuestionScore === undefined || (maxQuestionScore !== null && Number(q.default_score) <= maxQuestionScore)) &&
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
  const { options: resultRoomOptions, missingCount: resultMissingRoomCount } = useMemo(() => {
    const rooms = new Map<string, { id: string; label: string }>();
    let missingCount = 0;
    for (const result of data.results || []) {
      const room = result.attempt_id_relation?.registration_id_relation?.session_room_id_relation;
      const ss = room?.session_subject_id_relation, session = ss?.session_id_relation;
      const campaign = session?.campaign_id_relation;
      if (resultCampaignFilter !== "ALL" && campaign?.id !== resultCampaignFilter) continue;
      if (typeof room?.id !== "string" || !room.id.trim()) { missingCount++; continue; }
      rooms.set(room.id, { id: room.id, label: [room.room_id_relation?.code || "Chưa rõ mã phòng",
        campaign?.name || campaign?.code || "Chưa rõ đợt",
        `Phiên ${session?.code || session?.id || "chưa xác định"}`,
        ss?.campaign_subject_id_relation?.subject_id_relation?.name || ss?.paper_id_relation?.title || "Chưa rõ môn/đề",
      ].join(" — ") });
    }
    return { options: [...rooms.values()].sort((a, b) => a.label.localeCompare(b.label, "vi")), missingCount };
  }, [data.results, resultCampaignFilter]);
  const effectiveResultRoomFilter = resultRoomOptions.some(room => room.id === resultRoomFilter) ? resultRoomFilter : "ALL";
  // Reset only this dependent selection when its campaign/data no longer contains the room.
  if (resultRoomFilter !== effectiveResultRoomFilter) setResultRoomFilter(effectiveResultRoomFilter);
  const filteredResults = (data.results || [])
    .filter((r: D) => {
      const reg = r.attempt_id_relation?.registration_id_relation;
      const room = reg?.session_room_id_relation;
      const ss = room?.session_subject_id_relation;
      const campaign = ss?.session_id_relation?.campaign_id_relation;
      const course = ss?.campaign_subject_id_relation?.subject_id_relation;
      const paperSubjects: D[] = r.attempt_id_relation?.paper_id_relation?.exam_paper_subjects_paper_id_rel || [];
      const student = reg?.student_id_relation;
      const name = student?.user_id_relation?.full_name || "";
      const code = student?.student_code || "";
      return (
        (resultCampaignFilter === "ALL" ||
          campaign?.id === resultCampaignFilter) &&
        (effectiveResultRoomFilter === "ALL" || room?.id === effectiveResultRoomFilter) &&
        (resultSubjectFilter === "ALL" || course?.id === resultSubjectFilter ||
          paperSubjects.some((link: D) => link.campaign_subject_id_relation?.subject_id === resultSubjectFilter)) &&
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
  const buildPaper = (auto = false, saveDraft = false) => run(async () => {
    if (!selectedCampaign) throw Error('Chọn đợt thi trước khi soạn đề');
    const campaign = (data.campaigns || []).find((c:D) => c.id === selectedCampaign);
    const all: D[] = campaign?.campaign_subjects_campaign_id_rel || [];
    if (!all.length) throw Error('Đợt thi chưa có môn học');
    const included: D[] = all;
    const plans = included.map(cs => ({ campaignSubjectId: String(cs.id),
      baremId: baremPlans[cs.id]?.baremId || '', questionCount: baremPlans[cs.id]?.questionCount }));
    if (plans.some(p => !p.baremId || !(data.barems || []).some((b:D) => b.id === p.baremId && b.status === 'PUBLISHED')
      || !Number.isInteger(p.questionCount) || p.questionCount < 1 || p.questionCount > 200))
      throw Error('Nhập số câu nguyên 1–200 và chọn Barem đã ban hành cho từng môn');
    const target = plans.reduce((sum, plan) => sum + plan.questionCount, 0);
    if (target > 200) throw Error('Đề không được vượt quá 200 câu');
    if (!auto) {
      if (!selectedQuestions.length) throw Error('Giỏ câu hỏi đang trống');
      const discrepancies = plans.map(p => {
        const cs = included.find(x => x.id === p.campaignSubjectId);
        const actual = selectedQuestions.filter(id => (data.questions || []).find((q:D) => q.id === id)?.pool_id_relation?.subject_id === cs?.subject_id).length;
        return actual !== p.questionCount ? `${cs?.subject_id_relation?.name || 'Môn'}: ${actual}/${p.questionCount} câu` : '';
      }).filter(Boolean);
      if (!saveDraft && !window.confirm(`Xác nhận tạo và KHÓA đề ${selectedQuestions.length} câu?\nMục tiêu theo Barem: ${target} câu.${discrepancies.length ? `\nLỆCH SỐ CÂU: ${discrepancies.join(' · ')}` : ''}\nTỷ lệ độ khó và loại câu cũng có thể chênh mục tiêu. Xem báo cáo trong giỏ trước khi đồng ý.\nSau khóa không thể chỉnh sửa.`)) return;
    }
    const requestBody = {
      campaignSubjectIds: included.map(x => x.id),
      baremPlans: plans, questionIds: auto ? [] : selectedQuestions,
      suggestOnly: auto, confirmLock: !auto && !saveDraft && !draftPaperId,
      allowManualDeviation: !auto, shuffleQuestions: true, shuffleOptions: true,
    };
    const result = !auto && draftPaperId
      ? await api(`/campaigns/${selectedCampaign}/papers/${draftPaperId}`, 'PATCH', requestBody)
      : await api(`/campaigns/${selectedCampaign}/paper`, 'POST', requestBody);
    if (auto) {
      const ids: string[] = Array.isArray(result?.questionIds) ? result.questionIds : [];
      if (!ids.length) throw Error('Không tìm được câu hỏi cho cấu trúc đã chọn');
      setSelectedQuestions(ids); setBasketOpen(true);
      setInfo(`Đã gợi ý ${ids.length} câu cho ${included.length} môn vào giỏ. Chưa tạo hoặc khóa đề; có thể bỏ, thay câu, rồi xác nhận.`);
    } else if (saveDraft) {
      setDraftPaperId(String(result.id));
      setInfo(`Đã lưu đề NHÁP ${selectedQuestions.length} câu (${included.length} môn). Bạn có thể sửa giỏ rồi lưu tiếp, hoặc khóa khi hoàn tất.`);
      setBasketOpen(false); await refresh();
    } else {
      if (draftPaperId) await api(`/campaigns/${selectedCampaign}/papers/${draftPaperId}/lock`, 'POST');
      setDraftPaperId('');
      setInfo(`Đã khóa đề tổng hợp ${selectedQuestions.length} câu (${included.length} môn). Đề có thể sử dụng tại nhiều phòng trong đợt thi.`);
      setSelectedQuestions([]); setBasketOpen(false); await refresh();
    }
  });
  const resumeDraftPaper = (campaignId: string) => run(async () => {
    const paper = await api(`/campaigns/${campaignId}/paper`);
    if (!paper?.id || paper.status !== 'DRAFT') throw Error('Đợt này không có đề nháp để tiếp tục');
    const ids: string[] = (paper.paper_questions_paper_id_rel || []).map((entry:D) =>
      String(entry.question_version_id_relation?.question_id || '')).filter(Boolean);
    if (!ids.length) throw Error('Đề nháp không có danh sách câu hỏi để tiếp tục');
    const plans = Array.isArray(paper.barem_snapshot) ? paper.barem_snapshot : [];
    setSelectedCampaign(campaignId);
    setDraftPaperId(String(paper.id));
    setSelectedQuestions(ids);
    setBaremPlans(Object.fromEntries(plans.map((plan:D) => [String(plan.campaignSubjectId), {
      baremId: String(plan.baremId), questionCount: Number(plan.questionCount),
    }])));
    setBasketOpen(false);
    setInfo('Đã khôi phục đề nháp. Chỉnh sửa giỏ câu hỏi hoặc Barem rồi bấm Lưu nháp / Khóa đề.');
  });
  const lockDraftPaper = (campaignId:string, subjectId?:string) => run(async()=>{
    const p=await api(`/campaigns/${campaignId}/paper${subjectId?`?campaignSubjectId=${encodeURIComponent(subjectId)}`:''}`);
    if (!p?.id || p.status!=='DRAFT') throw Error('Không có đề chưa khóa để xác nhận');
    if (!confirm(`Khóa đề ${p.paper_questions_paper_id_rel?.length||0} câu? Sau khóa không được sửa.`))return;
    await api(`/campaigns/${campaignId}/papers/${p.id}/lock`,'POST');
    setInfo('Đã khóa đề. Có thể lập phiên thi theo lịch tự động.');await refresh();
  });
  const previewStudentXlsx = (file: File) => run(async () => {
    if (!file.name.toLowerCase().endsWith('.xlsx') || file.size > 5_000_000) throw Error('Chỉ nhận .xlsx tối đa 5MB.');
    const base64 = await new Promise<string>((resolve,reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(Error('Không đọc được file Excel'));
      reader.onload = () => resolve(String(reader.result).split(',')[1]||'');
      reader.readAsDataURL(file);
    });
    setSheetFileBase64(""); setSheetPreview([]); setSelectedStudents([]);
    const result = await api('/students/import-xlsx/preview','POST',{base64});
    setSheetPreview(result.rows || []);
    setSheetFileBase64(base64);
    setSheetExamName(result.examName || "");
    const validIds: string[] = (result.rows || []).filter((r:D)=>typeof r.studentId === 'string' && !r.issue).map((r:D)=>r.studentId as string);
    setSelectedStudents([...new Set(validIds)]);
    setStudentsExpanded(true);
    setInfo(`Xem trước ${result.rows?.length || 0} sinh viên: ${result.createCount} tài khoản cần tạo, ${result.errorCount} dòng lỗi. Chưa ghi vào DB; bấm Xác nhận import để tạo tài khoản.`);
  });
  const confirmStudentXlsx = () => run(async () => {
    if (!sheetFileBase64 || sheetPreview.some((r:D)=>r.issue)) throw Error('Cần xem trước file hợp lệ trước khi xác nhận.');
    if (!confirm(`Xác nhận nhập ${sheetPreview.length} sinh viên? Tài khoản chưa có sẽ được tạo với mật khẩu mặc định password (chỉ dùng demo).`)) return;
    const result = await api('/students/import-xlsx/confirm','POST',{base64:sheetFileBase64,campaignId:selectedCampaign||undefined});
    setSelectedStudents(result.studentIds || []);
    setSheetPreview([]); setSheetFileBase64("");
    setInfo(result.notice);
    await refresh();
  });
  const autoSchedule = () => run(async () => {
    if (!selectedCampaign || !selectedStudents.length || !autoRoomIds.length) throw Error('Chọn đợt, danh sách SV và phòng vật lý');
    const campaign=(data.campaigns||[]).find((c:D)=>c.id===selectedCampaign);
    const cs=campaign?.campaign_subjects_campaign_id_rel?.find((x:D)=>x.id===(selectedCampaignSubjectId||campaign?.campaign_subjects_campaign_id_rel?.[0]?.id));
    if (!cs) throw Error('Chọn môn để phân phòng');
    const result = await api(`/campaigns/${selectedCampaign}/auto-schedule`,'POST',{
      campaignSubjectId:cs.id,roomIds:autoRoomIds,studentIds:selectedStudents,startTime:vietnamDateTimeToIso(startTimeVN),minutes,autoStart:true,autoProctors:autoAssignProctors,
    });
    setInfo(`Đã phân ${result.registered} SV vào ${result.distribution.length} phòng: ${result.distribution.map((r:D)=>`${r.virtualCode} (${r.students})`).join('; ')}`);
    await refresh();
  });
  const exportResultsXlsx=()=>run(async()=>{
    const output=await api('/results/export-xlsx');
    const bytes=Uint8Array.from(atob(output.base64),(c:string)=>c.charCodeAt(0));
    const url=URL.createObjectURL(new Blob([bytes],{type:output.mime}));
    const link=document.createElement('a');link.href=url;link.download=output.filename||'ket-qua-thi.xlsx';link.click();
    URL.revokeObjectURL(url);setInfo('Đã xuất XLSX kết quả thi.');
  });
  const finalizeResult=(id:string)=>run(async()=>{
    await api(`/results/${id}/finalize`,'POST');await refresh();setInfo('Đã chốt kết quả, tạo version INITIAL.');
  });
  const exportResultsCsv = () => {
    const rows = [['MSSV','Họ tên','Đợt thi','Học phần','Phòng thi','Điểm TN','Điểm TL','Điểm cuối','Trạng thái']];
    for(const r of filteredResults){ const reg=r.attempt_id_relation?.registration_id_relation;const sr=reg?.session_room_id_relation;const cs=sr?.session_subject_id_relation;
      rows.push([reg?.student_id_relation?.student_code||'',reg?.student_id_relation?.user_id_relation?.full_name||'',cs?.session_id_relation?.campaign_id_relation?.name||'',cs?.paper_id_relation?.title||r.attempt_id_relation?.paper_id_relation?.title||cs?.campaign_subject_id_relation?.subject_id_relation?.name||'',sr?.room_id_relation?.code||'',r.mcq_score??'',r.essay_score??'',r.final_score??'',r.status||'']);
    }
    const csv='\uFEFF'+rows.map(row=>row.map(value=>`"${String(value).replaceAll('"','""')}"`).join(',')).join('\r\n');
    const url=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));
    const a=document.createElement('a');a.href=url;a.download='ket-qua-thi-doi-soat.csv';a.click();URL.revokeObjectURL(url);
  };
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
        campaignSubjectId: selectedCampaignSubjectId || undefined,
        autoStart:true,
        studentIds: selectedStudents,
        proctorId: selectedProctor,
        roomId: selectedRoom || undefined,
        minutes,
      });
      setInfo(`Đã tạo phiên thi lúc ${displayVietnamDateTime(a.startTime)} (GMT+7), phân ${a.registered} sinh viên. Đề tự mở theo lịch.`);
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
      window.sessionStorage.setItem('exam_prototype_attempt', id);
      setExam(a);
      goTo("exam");
      setActiveQuestion(0);
    });
  const enter = (regId: string) =>
    run(async () => {
      const a = await api(`/student/enter/${regId}`, "POST");
      const detail = await api(`/student/attempt/${a.attemptId}`);
      setAttemptId(a.attemptId);
      window.sessionStorage.setItem('exam_prototype_attempt', a.attemptId);
      setExam(detail);
      goTo("exam");
      setActiveQuestion(0);
    });
  const answer = (q: D, selected: string[], flagged = q.flagged, essay?: string) =>
    run(async () => {
      setSaveState("Đang lưu lên server…");
      const seq = Math.max(seqRef.current[q.id] || 0, q.version || 0) + 1;
      seqRef.current[q.id] = seq;
      const result = await api(
        `/student/attempt/${attemptId}/answers/${q.id}`,
        "PATCH",
        { selected, flagged, seq, essay: essay ?? q.essay },
      );
      if (result.stale) {
        setSaveState("Phiên bản cũ đã bỏ qua; đang dùng cập nhật mới hơn");
        return;
      }
      setExam((v: D | null) =>
        v
          ? {
              ...v,
              questions: v.questions.map((x: D) =>
                x.id === q.id ? { ...x, selected, flagged, essay: essay ?? q.essay, version: seq } : x,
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
  
return { resultRoomFilter: effectiveResultRoomFilter, setResultRoomFilter, resultRoomOptions, resultMissingRoomCount, importBusy, canImport, changeImportSubject, changeImportSource, changeImportText, loadImportJsonFile, removeImportRow, difficultyFrom, setDifficultyFrom, difficultyTo, setDifficultyTo, scoreFrom, setScoreFrom, scoreTo, setScoreTo, pathname, auth, setAuth, login, setLogin, tab, setTab, data, setData, error, setError, info, setInfo, busy, setBusy, subject, setSubject, question, setQuestion, importText, setImportText, importRows, setImportRows, campaignName, setCampaignName, selectedCampaign, setSelectedCampaign, selectedQuestions, setSelectedQuestions, selectedStudents, setSelectedStudents, studentsExpanded, setStudentsExpanded, selectedProctor, setSelectedProctor, selectedRoom, setSelectedRoom, minutes, setMinutes, startTimeVN, setStartTimeVN, autoStart, setAutoStart, monitorRoom, setMonitorRoom, monitor, setMonitor, attemptId, setAttemptId, exam, setExam, activeQuestion, setActiveQuestion, saveState, setSaveState, now, setNow, searchQ, setSearchQ, sortQ, setSortQ, filterQ, setFilterQ, selectedBank, setSelectedBank, resultCampaignFilter, setResultCampaignFilter, resultSubjectFilter, setResultSubjectFilter, resultSearch, setResultSearch, resultSort, setResultSort, subjectModalOpen, setSubjectModalOpen, structureOpen, setStructureOpen, resultDetailId, setResultDetailId, questionFormOpen, setQuestionFormOpen, questionSubjectFilter, setQuestionSubjectFilter, editingCampaignId, setEditingCampaignId, newCampaignSubjectIds, setNewCampaignSubjectIds, selectedCampaignSubjectId, setSelectedCampaignSubjectId, autoRoomIds, setAutoRoomIds, autoAssignProctors, setAutoAssignProctors, sheetPreview, setSheetPreview, sheetFileBase64, setSheetFileBase64, sheetExamName, setSheetExamName, selectedRuleId, setSelectedRuleId, compositeRuleIds, setCompositeRuleIds, baremPlans, setBaremPlans, basketOpen, setBasketOpen, draftPaperId, setDraftPaperId, detail, setDetail, editingRoomId, setEditingRoomId, roomForm, setRoomForm, newSubjectCode, setNewSubjectCode, newSubjectName, setNewSubjectName, editingSubject, setEditingSubject, importValidated, setImportValidated, importIssues, setImportIssues, advancedJson, setAdvancedJson, seqRef, essayDrafts, setEssayDrafts, docErrors, setDocErrors, cancelSubjectEdit, chosenRole, setChosenRole, role, goTo, questionPaneRef, api, run, refresh, examStatus, signIn, logout, setQ, serializeQ, saveQuestion, editQuestion, archiveQuestion, restoreQuestion, parseDocx, parseImport, updateImportRow, validateImportRows, importSubmit, addSubject, deleteSubject, deleteArchivedQuestions, batchBank, filteredBank, filteredResults, buildPaper, resumeDraftPaper, lockDraftPaper, previewStudentXlsx, confirmStudentXlsx, autoSchedule, exportResultsXlsx, finalizeResult, exportResultsCsv, schedule, viewCampaign, getExam, enter, answer, current, remaining };
}
export type ScreenModel = ReturnType<typeof useExamController>;

export default function ExamApp() {
  const model = useExamController();
  const { auth, login, setLogin, tab, error, setError, info, setInfo, busy, exam, resultDetailId, setResultDetailId, role, goTo, api, signIn, logout, setChosenRole } = model;
  const [libraryExpanded, setLibraryExpanded] = useState(true);
  const desktopNavigationRef = useRef<HTMLElement>(null);
  const mobileNavigationRef = useRef<HTMLDivElement>(null);
  const hasCurrentExam = role === "SV" && Boolean(exam);
  const mobileMenuItems: [string, string][] = [
    ...(menus[role] || []),
    ...(hasCurrentExam ? [["exam", "Bài thi hiện tại"] as [string, string]] : []),
  ];
  useEffect(() => {
    // Scroll only the navigation containers, never the page content.
    const revealActive = () => {
      for (const container of [desktopNavigationRef.current, mobileNavigationRef.current]) {
        if (!container || !container.clientWidth || !container.clientHeight) continue;
        const active = container.querySelector<HTMLElement>('[aria-current="page"]');
        if (!active) continue;
        const bounds = container.getBoundingClientRect();
        const item = active.getBoundingClientRect();
        if (container === desktopNavigationRef.current) {
          if (item.top < bounds.top) container.scrollTop += item.top - bounds.top;
          else if (item.bottom > bounds.bottom) container.scrollTop += item.bottom - bounds.bottom;
        } else {
          if (item.left < bounds.left) container.scrollLeft += item.left - bounds.left;
          else if (item.right > bounds.right) container.scrollLeft += item.right - bounds.right;
        }
      }
    };
    revealActive();
    window.addEventListener("resize", revealActive);
    return () => {
      window.removeEventListener("resize", revealActive);
    };
  }, [role, tab, hasCurrentExam, auth]);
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
            <label htmlFor="demo-account-select" className="text-sm font-semibold">Chọn tài khoản demo</label>
            <select id="demo-account-select" className={`${I} mt-2 mb-4`} value={DEMO_LOGIN_EMAILS.find(email => email === login.email) || ""} onChange={(e) => setLogin(v => ({ ...v, email: e.target.value }))}>
              <option value="">-- Chọn email có sẵn hoặc nhập bên dưới --</option>
              {DEMO_LOGIN_EMAILS.map(email => <option value={email} key={email}>{email}</option>)}
            </select>
            <label className="text-sm font-semibold">Email đăng nhập</label>
            <input type="email" autoComplete="username" placeholder="vidu@example.test"
              className={`${I} mt-2 mb-5`}
              value={login.email}
              onChange={(e) => setLogin((v) => ({ ...v, email: e.target.value }))}
              onKeyDown={(e) => e.key === "Enter" && signIn()}
            />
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
        <div className="shrink-0 p-6 border-b border-white/10">
          <div className="text-xl font-bold tracking-wide">
            EXAM<span className="text-blue-300">SYSTEM</span>
          </div>
          <p className="text-[11px] text-slate-300 mt-1">
            Hệ thống quản lý thi
          </p>
        </div>
        <nav ref={desktopNavigationRef} aria-label="Điều hướng chính" className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 py-4 space-y-4">
          {(menuGroups[role] || []).map((group, index) => (
            <div key={group.label || index} role="group" aria-label={group.label} className="space-y-1">
              {group.label === 'Library' ? <button type="button" aria-expanded={libraryExpanded} aria-controls="office-library-items" onClick={() => setLibraryExpanded(value => !value)} className="flex w-full items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold text-slate-100 hover:bg-white/10"><span>Library</span><span aria-hidden="true">{libraryExpanded ? '⌄' : '›'}</span></button> : group.label ? <h2 className="px-4 pt-2 pb-1 text-[11px] uppercase tracking-widest text-slate-400">{group.label}</h2> : null}
              <div id={group.label === 'Library' ? 'office-library-items' : undefined} className="space-y-1" hidden={group.label === 'Library' && !libraryExpanded}>
              {group.items.map(([id, label]) => (
                <div key={id}>
                  {group.subheadings?.[id] && <div className="px-4 pt-3 pb-1 text-xs font-semibold text-slate-200">{group.subheadings[id]}</div>}
                <button
                  aria-current={tab === id ? "page" : undefined}
                  onClick={() => goTo(id)}
                  className={`w-full text-left rounded-xl py-3 text-sm transition ${group.nested?.includes(id) ? "pl-7 pr-3" : "px-4"} ${tab === id ? "bg-[#4777cf] text-white font-semibold" : "hover:bg-white/10 text-slate-200"}`}
                >
                  {label}
                </button>
                </div>
              ))}
              </div>
            </div>
          ))}
          {hasCurrentExam && (
            <button
              aria-current={tab === "exam" ? "page" : undefined}
              onClick={() => goTo("exam")}
              className={`w-full text-left rounded-xl px-4 py-3 text-sm ${tab === "exam" ? "bg-[#4777cf]" : "hover:bg-white/10"}`}
            >
              Bài thi hiện tại
            </button>
          )}
        </nav>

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
                  : role === "ADM" ? "Quản trị hệ thống" : role === "GV" ? "Chấm tự luận" : "Không gian làm bài thi"}
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-right hidden sm:block">
              <div className="text-sm font-semibold">{auth.user.full_name}</div>
              {auth.user.roles?.length>1 && <select className="border text-sm rounded px-2 py-1" value={role} onChange={e=>{setChosenRole(e.target.value);goTo(homeForRole(e.target.value),e.target.value)}}>{auth.user.roles.map((code:string)=><option value={code} key={code}>{code}</option>)}</select>}
              <div className="text-xs text-slate-500">
                {role === "KT"
                  ? "Cán bộ khảo thí"
                  : role === "GT"
                    ? "Giám thị"
                    : role === "GV"
                      ? "Giảng viên chấm"
                      : role === "ADM"
                        ? "Quản trị hệ thống"
                        : "Sinh viên"}
              </div>
            </div>
            {role === "KT" && <OfficeNotifications model={model} />}
            <button
              onClick={logout}
              className="rounded-xl px-3.5 py-2 border border-slate-200 text-sm hover:bg-slate-50"
            >
              Đăng xuất
            </button>
          </div>
        </header>
        <div ref={mobileNavigationRef} role="navigation" aria-label="Điều hướng trên thiết bị di động" className="lg:hidden flex gap-2 overflow-x-auto px-4 py-3">
          {mobileMenuItems.map(([id, label]) => (
            <button
              key={id}
              aria-current={tab === id ? "page" : undefined}
              onClick={() => goTo(id)}
              className={`whitespace-nowrap px-3 py-2 rounded-lg text-xs ${tab === id ? "bg-blue-700 text-white" : "bg-white border"}`}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="mx-auto w-full max-w-[1720px] space-y-5 px-4 py-4 sm:px-5 lg:px-8 lg:py-6 2xl:px-10">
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
              {tab === "overview" && <OfficeDashboard model={model} />}
              {tab === "questions" && <OfficeQuestions model={model} />}
              {tab === "import" && <OfficeImport model={model} />}
              {tab === "room-admin" && <OfficeRooms model={model} />}{" "}
              {tab === "campaigns" && <OfficeExamSessions model={model} />}
              {tab === "barems" && <OfficeBarems model={model} />}
              {tab === "papers" && <OfficeCampaigns model={model} />}
              {tab === "assignment" && <OfficeAssignments model={model} />}
              {tab === "monitoring" && <OfficeMonitoring model={model} />}
              
              {tab === "grading-admin" && <OfficeGradingAssignments model={model} />}
              {tab === "incidents" && <OfficeIncidents model={model} />}
              {tab === "settings" && <OfficeSettings model={model} />}
              {tab === "results" && <OfficeResults model={model} />}
              {tab === "regrading" && <OfficeRegrading model={model} />}
              {tab === "incident-catalog" && <OfficeIncidentCatalog model={model} />}
              {tab === "help" && <OfficeHelp />}
            </>
          )}
          {resultDetailId && <ResultDetailModal key={resultDetailId} api={api} resultId={resultDetailId} onClose={()=>setResultDetailId(null)}/>}
          {role === "ADM" && <AdminAccounts model={model} />}
          {role === "GT" && tab === "rooms" && <ProctorRooms model={model} />}
          {role === "GT" && tab === "history" && <ProctorHistory model={model} />}
          {role === "GT" && tab === "incidents" && <ProctorIncidents model={model} />}
          {role === "GV" && tab === "grading" && <GraderWorkspace model={model} />}
          {role === "GV" && tab === "history" && <GraderHistory model={model} />}
          {role === "SV" && (
            <>
              {tab === "exams" && <StudentExams model={model} />}
              {tab === "history" && <StudentHistory model={model} />}
              {tab === "exam" && exam && <StudentExam model={model} />}
            </>
          )}
        </div>
      </div>
    </main>
  );

}
