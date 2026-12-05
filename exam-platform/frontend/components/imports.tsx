"use client";
import { useState } from "react";
import type { ApiClient } from "../lib/api";
import { fileBase64 } from "../lib/api";
import { Field, Table } from "./common";
import type { Question, Subject } from "../lib/office";
type Run = (fn: () => Promise<void>) => Promise<void>;
interface Encoded {
  name: string;
  data: string;
  subjectCode?: string;
}
async function encodeFiles(list: FileList) {
  const files = Array.from(list);
  if (
    !files.length ||
    files.length > 200 ||
    files.reduce((n, f) => n + f.size, 0) > 24_000_000
  )
    throw Error("Chọn 1–200 tệp, tổng tối đa 24 MB");
  return Promise.all(
    files.map(async (f) => ({
      name: f.name,
      data: await fileBase64(f, 8_000_000),
    })),
  );
}
export function CatalogImport({
  kind,
  client,
  busy,
  run,
  refresh,
}: {
  kind: "subjects" | "matrices";
  client: ApiClient;
  busy: boolean;
  run: Run;
  refresh: () => Promise<void>;
}) {
  const [draft, setDraft] = useState<{
    files: Encoded[];
    summary: unknown;
    errors: string[];
    canApply: boolean;
    checksum: string;
  } | null>(null);
  return (
    <section className="panel grid gap-3">
      <h3 className="font-bold">
        Import Excel — {kind === "subjects" ? "Môn học & CĐR" : "Ma trận"}
      </h3>
      <input
        type="file"
        accept=".xlsx"
        multiple
        disabled={busy}
        onChange={(e) => {
          const files = e.target.files;
          if (files?.length)
            void run(async () => {
              setDraft(null);
              const encoded = await encodeFiles(files);
              const r = await client.call<{
                summary: unknown;
                errors: string[];
                canApply: boolean;
                checksum: string;
              }>("/excel/import/batch", "POST", { kind, files: encoded });
              setDraft({ ...r, files: encoded });
            });
        }}
      />
      {draft && (
        <>
          <pre className="max-h-52 overflow-auto bg-slate-100 p-2 text-xs">
            {JSON.stringify(draft.summary, null, 2)}
          </pre>
          {draft.errors.length > 0 && (
            <p role="alert" className="error">
              {draft.errors.join("\n")}
            </p>
          )}
          <div className="flex gap-2">
            <button
              className="btn"
              disabled={busy || !draft.canApply}
              onClick={() =>
                void run(async () => {
                  if (!window.confirm("Xác nhận nhập đúng tệp đã kiểm tra?"))
                    return;
                  await client.call("/excel/import/batch", "POST", {
                    kind,
                    files: draft.files,
                    apply: true,
                    checksum: draft.checksum,
                  });
                  setDraft(null);
                  await refresh();
                })
              }
            >
              Xác nhận import
            </button>
            <button
              className="secondary"
              disabled={busy}
              onClick={() => setDraft(null)}
            >
              Hủy xem trước
            </button>
          </div>
        </>
      )}
    </section>
  );
}
interface DraftRow {
  rowId: string;
  sourceId: string;
  sourceFile: string;
  selected: boolean;
  duplicate?: boolean;
  question: Question;
}
interface Draft {
  updatedAt: string | null;
  items: DraftRow[];
}
export function QuestionImport({
  client,
  busy,
  run,
  refresh,
  subjects,
}: {
  client: ApiClient;
  busy: boolean;
  run: Run;
  refresh: () => Promise<void>;
  subjects: Subject[];
}) {
  const [draft, setDraft] = useState<Draft | null>(null),
    [subject, setSubject] = useState(""),
    [page, setPage] = useState(0),
    [dirty, setDirty] = useState(false),
    [mode, setMode] = useState<"append" | "replace">("append");
  async function reload() {
    setDraft(await client.call<Draft>("/questions/import/draft"));
    setPage(0);
    setDirty(false);
  }
  function choose(rowId: string, selected: boolean) {
    setDraft((d) =>
      d
        ? {
            ...d,
            items: d.items.map((x) =>
              x.rowId === rowId ? { ...x, selected } : x,
            ),
          }
        : d,
    );
    setDirty(true);
  }
  async function save() {
    if (!draft) return null;
    const r = await client.call<Draft>("/questions/import/draft", "PUT", draft);
    setDraft(r);
    setDirty(false);
    return r;
  }
  return (
    <section className="panel grid gap-3">
      <h3 className="font-bold">Import câu hỏi Word / Excel / McMix Pro</h3>
      <div className="flex flex-wrap gap-2">
        <button
          className="secondary"
          disabled={busy}
          onClick={() => void run(reload)}
        >
          Tải bản nháp
        </button>
        <button
          className="secondary"
          disabled={busy}
          onClick={() =>
            void run(async () => {
              if (window.confirm("Xóa bản nháp import, không xóa ngân hàng?")) {
                await client.call("/questions/import/draft", "DELETE");
                await reload();
              }
            })
          }
        >
          Xóa bản nháp
        </button>
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        <Field label="Môn áp dụng cho Word">
          <select value={subject} onChange={(e) => setSubject(e.target.value)}>
            <option value="">Nhận dạng từ tên file / nội dung</option>
            {subjects.map((s) => (
              <option key={s.id} value={s.code}>
                {s.code} — {s.name}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Chế độ">
          <select
            value={mode}
            onChange={(e) =>
              setMode(e.target.value === "replace" ? "replace" : "append")
            }
          >
            <option value="append">Nối thêm</option>
            <option value="replace">Thay bản nháp</option>
          </select>
        </Field>
      </div>
      <input
        type="file"
        accept=".docx,.xlsx"
        multiple
        disabled={busy || dirty}
        onChange={(e) => {
          const files = e.target.files;
          if (files?.length)
            void run(async () => {
              const old =
                draft || (await client.call<Draft>("/questions/import/draft"));
              if (
                mode === "replace" &&
                old.items.length &&
                !window.confirm("Thay toàn bộ bản nháp import?")
              )
                return;
              const encoded = await encodeFiles(files);
              const r = await client.call<Draft>(
                "/questions/import/batch",
                "POST",
                {
                  files: encoded,
                  subjectCode: subject,
                  mode,
                  updatedAt: old.updatedAt,
                },
              );
              setDraft(r);
              setPage(0);
              setDirty(false);
            });
        }}
      />
      {draft && (
        <>
          <p>
            {draft.items.filter((x) => x.selected).length}/{draft.items.length}{" "}
            câu được chọn · Hệ thống bỏ qua câu trùng khi xác nhận.
          </p>
          <div className="flex flex-wrap gap-2">
            {[true, false].map((value) => (
              <button
                className="secondary"
                key={String(value)}
                disabled={busy}
                onClick={() => {
                  setDraft({
                    ...draft,
                    items: draft.items.map((x) => ({ ...x, selected: value })),
                  });
                  setDirty(true);
                }}
              >
                {value ? "Chọn tất cả" : "Bỏ chọn tất cả"}
              </button>
            ))}
            <button
              className="secondary"
              disabled={busy || !dirty}
              onClick={() =>
                void run(async () => {
                  await save();
                })
              }
            >
              Lưu lựa chọn
            </button>
            <button
              className="btn"
              disabled={busy || !draft.items.some((x) => x.selected)}
              onClick={() =>
                void run(async () => {
                  if (
                    !window.confirm("Nhập các câu đã chọn, bỏ qua câu trùng?")
                  )
                    return;
                  const current = dirty ? await save() : draft;
                  if (!current) return;
                  await client.call("/questions/import/draft/commit", "POST", {
                    updatedAt: current.updatedAt,
                  });
                  await reload();
                  await refresh();
                })
              }
            >
              Xác nhận nhập
            </button>
          </div>
          <Table
            headers={["Chọn", "Nguồn", "CĐR / độ khó", "Câu hỏi"]}
            rows={draft.items
              .slice(page * 25, page * 25 + 25)
              .map((row) => [
                <input
                  key={row.rowId}
                  type="checkbox"
                  aria-label={`Chọn ${row.rowId}`}
                  checked={row.selected}
                  onChange={(e) => choose(row.rowId, e.target.checked)}
                />,
                row.sourceFile,
                `${row.question.outcomeCode} / ${row.question.difficulty}`,
                row.question.stem,
              ])}
          />
          <div className="flex items-center gap-2">
            <button
              className="secondary"
              disabled={page === 0}
              onClick={() => setPage((p) => p - 1)}
            >
              Trước
            </button>
            <span>
              {page + 1}/{Math.max(1, Math.ceil(draft.items.length / 25))}
            </span>
            <button
              className="secondary"
              disabled={(page + 1) * 25 >= draft.items.length}
              onClick={() => setPage((p) => p + 1)}
            >
              Sau
            </button>
          </div>
        </>
      )}
    </section>
  );
}
