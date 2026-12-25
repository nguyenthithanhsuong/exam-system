import { escapeHtml, mountSplitter } from "./components.js";

const collator = new Intl.Collator("vi", {
  numeric: true,
  sensitivity: "base",
});
const keyOf = (subjectId, outcomeCode, difficulty) =>
  JSON.stringify([subjectId, outcomeCode, difficulty]);
/** One pass over the bank; CLO codes are scoped to the subject. */
export function indexQuestionBank(subjects, questions) {
  const groups = new Map();
  for (const subject of subjects)
    groups.set(subject.id, {
      subject,
      count: 0,
      outcomes: new Map(
        (subject.outcomes || []).map((o) => [
          o.code,
          { ...o, count: 0, levels: new Map() },
        ]),
      ),
    });
  for (const q of questions) {
    const group = groups.get(q.subjectId);
    if (!group) continue;
    let outcome = group.outcomes.get(q.outcomeCode);
    if (!outcome) {
      outcome = {
        code: q.outcomeCode,
        title: q.outcomeCode,
        count: 0,
        levels: new Map(),
      };
      group.outcomes.set(q.outcomeCode, outcome);
    }
    group.count++;
    outcome.count++;
    const level = Number(q.difficulty);
    outcome.levels.set(level, (outcome.levels.get(level) || 0) + 1);
  }
  return [...groups.values()].sort((a, b) =>
    collator.compare(a.subject.code, b.subject.code),
  );
}

export class QuestionTree {
  constructor(host, { label = "Ngân hàng câu hỏi", onSelect } = {}) {
    this.host = host;
    this.onSelect = onSelect;
    this.label = label;
    this.expanded = new Set();
    this.selected = "all";
    this.nodes = new Map();
    this.list = document.createElement("ul");
    this.list.className = "question-tree";
    this.list.setAttribute("role", "tree");
    this.list.setAttribute("aria-label", label);
    host.replaceChildren(this.list);
    this.list.addEventListener("click", (event) => {
      const item = event.target.closest("[role=treeitem]");
      if (!item || !this.list.contains(item)) return;
      event.stopPropagation();
      this.activate(item, true);
    });
    this.list.addEventListener("keydown", (event) => this.keydown(event));
    this.list.addEventListener("focusin", (event) => {
      const item = event.target.closest("[role=treeitem]");
      if (item) this.rove(item);
    });
  }
  update(groups, selection = {}) {
    const filter = {
      subjectId: selection.subjectId || "ALL",
      outcomeCode: selection.outcomeCode || "ALL",
      difficulty: String(selection.difficulty || "ALL"),
    };
    const signature = JSON.stringify(filter);
    if (this.groups === groups && this.signature === signature) return;
    const hadFocus = this.list.contains(document.activeElement);
    this.groups = groups;
    this.signature = signature;
    this.nodes.clear();
    this.selected =
      filter.subjectId === "ALL"
        ? "all"
        : keyOf(filter.subjectId, filter.outcomeCode, filter.difficulty);
    const make = (key, label, count, value, children = []) => {
      this.nodes.set(key, value);
      const active = key === this.selected,
        open =
          this.expanded.has(key) ||
          (filter.subjectId === value.subjectId &&
            children.length > 0 &&
            (value.outcomeCode === "ALL" ||
              value.outcomeCode === filter.outcomeCode));
      return `<li role="treeitem" tabindex="${active ? 0 : -1}" aria-selected="${active}" ${children.length ? `aria-expanded="${open}"` : ""} data-tree-key="${escapeHtml(key)}"><span class="tree-row"><span class="tree-chevron" aria-hidden="true">${children.length ? (open ? "▾" : "▸") : "·"}</span><span class="tree-label">${escapeHtml(label)}</span><span class="tree-count">${count.toLocaleString("vi-VN")}</span></span>${children.length ? `<ul role="group" ${open ? "" : "hidden"}>${children.join("")}</ul>` : ""}</li>`;
    };
    const nodes = groups.map((group) => {
      const sid = group.subject.id;
      const outcomes = [...group.outcomes.values()]
        .sort((a, b) => collator.compare(a.code, b.code))
        .map((o) => {
          const levels = [1, 2, 3, 4, 5, 6].map((level) =>
            make(
              keyOf(sid, o.code, String(level)),
              `Mức ${level}`,
              o.levels.get(level) || 0,
              {
                subjectId: sid,
                outcomeCode: o.code,
                difficulty: String(level),
              },
            ),
          );
          return make(
            keyOf(sid, o.code, "ALL"),
            `${o.code} · ${o.title}`,
            o.count,
            { subjectId: sid, outcomeCode: o.code, difficulty: "ALL" },
            levels,
          );
        });
      return make(
        keyOf(sid, "ALL", "ALL"),
        `${group.subject.code} · ${group.subject.name}`,
        group.count,
        { subjectId: sid, outcomeCode: "ALL", difficulty: "ALL" },
        outcomes,
      );
    });
    this.list.innerHTML =
      make(
        "all",
        "Tất cả câu hỏi",
        groups.reduce((n, g) => n + g.count, 0),
        { subjectId: "ALL", outcomeCode: "ALL", difficulty: "ALL" },
      ) + nodes.join("");
    if (!this.list.querySelector('[tabindex="0"]'))
      this.list.firstElementChild.tabIndex = 0;
    if (hadFocus) this.list.querySelector('[tabindex="0"]').focus();
  }
  rove(item) {
    for (const node of this.list.querySelectorAll('[tabindex="0"]'))
      node.tabIndex = -1;
    item.tabIndex = 0;
  }
  expand(item, open) {
    const group = item.querySelector(":scope > [role=group]");
    if (!group) return;
    item.setAttribute("aria-expanded", String(open));
    group.hidden = !open;
    item.querySelector(":scope > .tree-row .tree-chevron").textContent = open
      ? "▾"
      : "▸";
    if (open) this.expanded.add(item.dataset.treeKey);
    else this.expanded.delete(item.dataset.treeKey);
  }
  activate(item, toggle = false) {
    if (toggle && item.hasAttribute("aria-expanded"))
      this.expand(item, item.getAttribute("aria-expanded") !== "true");
    for (const node of this.list.querySelectorAll("[aria-selected=true]"))
      node.setAttribute("aria-selected", "false");
    this.selected = item.dataset.treeKey;
    item.setAttribute("aria-selected", "true");
    this.rove(item);
    item.focus();
    this.onSelect?.(this.nodes.get(this.selected));
  }
  keydown(event) {
    const item = event.target.closest("[role=treeitem]");
    if (!item) return;
    const visible = [...this.list.querySelectorAll("[role=treeitem]")].filter(
      (node) => !node.closest("[hidden]"),
    );
    let next;
    const i = visible.indexOf(item);
    switch (event.key) {
      case "ArrowDown":
        next = visible[Math.min(i + 1, visible.length - 1)];
        break;
      case "ArrowUp":
        next = visible[Math.max(i - 1, 0)];
        break;
      case "Home":
        next = visible[0];
        break;
      case "End":
        next = visible.at(-1);
        break;
      case "ArrowRight":
        if (item.getAttribute("aria-expanded") === "false")
          this.expand(item, true);
        else next = item.querySelector("[role=group] > [role=treeitem]");
        break;
      case "ArrowLeft":
        if (item.getAttribute("aria-expanded") === "true")
          this.expand(item, false);
        else next = item.parentElement.closest("[role=treeitem]");
        break;
      case "Enter":
      case " ":
        this.activate(item);
        break;
      default:
        return;
    }
    event.preventDefault();
    event.stopPropagation();
    if (next) {
      this.rove(next);
      next.focus();
    }
  }
}

export function mountBankExplorer(panel, options) {
  panel.parentElement.prepend(panel);
  const results = document.createElement("div");
  results.className = "bank-results";
  for (const child of [...panel.children])
    if (child.tagName !== "H2") results.append(child);
  const button = document.createElement("button");
  button.type = "button";
  button.className = "btn secondary bank-tree-mobile";
  button.textContent = "Ẩn/hiện cây câu hỏi";
  button.setAttribute("aria-expanded", "true");
  const aside = document.createElement("aside");
  aside.className = "bank-tree-panel";
  aside.innerHTML =
    '<h3>Duyệt ngân hàng</h3><p class="field-note">Môn học → CĐR → Mức độ. Số câu tính trên toàn ngân hàng.</p>';
  const host = document.createElement("div");
  aside.append(host);
  const grid = document.createElement("div");
  grid.className = "bank-browser";
  grid.append(aside, results);
  panel.append(button, grid);
  mountSplitter(grid, {
    key: "question-bank",
    initial: 30,
    label: "Độ rộng cây ngân hàng",
  });
  button.addEventListener("click", () => {
    const hidden = aside.classList.toggle("mobile-collapsed");
    button.setAttribute("aria-expanded", String(!hidden));
  });
  return new QuestionTree(host, options);
}

let previewDialog;
export function showQuestionPreview(question, subjectName) {
  if (!previewDialog) {
    previewDialog = document.createElement("dialog");
    previewDialog.className = "question-preview-dialog";
    previewDialog.setAttribute("aria-labelledby", "uhs-question-preview-title");
    document.body.append(previewDialog);
  }
  previewDialog.innerHTML = `<div class="panel-title-row"><h2 id="uhs-question-preview-title">Chi tiết câu hỏi</h2><form method="dialog"><button type="submit" class="btn secondary">Đóng</button></form></div><p class="field-note">${escapeHtml(subjectName)} · ${escapeHtml(question.outcomeCode)} · Mức ${escapeHtml(question.difficulty)} · Phiên bản ${Number(question.version) || 1}</p><p class="question-preview-stem">${escapeHtml(question.stem)}</p>${(question.attachments || []).map((a) => (a.mime.startsWith("image/") ? `<figure><img class="exam-question-media" src="data:${escapeHtml(a.mime)};base64,${a.data}" alt="${escapeHtml(a.name)}"><figcaption>${escapeHtml(a.name)}</figcaption></figure>` : `<a href="data:application/pdf;base64,${a.data}" download="${escapeHtml(a.name)}">${escapeHtml(a.name)}</a>`)).join("")}<ol type="A" class="question-preview-choices">${question.choices.map((choice, index) => `<li class="${index === question.correctIndex ? "correct" : ""}">${escapeHtml(choice)}${index === question.correctIndex ? " <strong>— Đáp án đúng</strong>" : ""}</li>`).join("")}</ol>${question.author ? `<p class="field-note">Người soạn: ${escapeHtml(question.author)}</p>` : ""}`;
  if (!previewDialog.open) previewDialog.showModal();
}
