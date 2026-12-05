/** Small shared browser components; all stateful work stays with each app. */
export const escapeHtml = (value) =>
  String(value ?? "").replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
export function bar(value, max = 100, label = "") {
  const total = Math.max(1, Number(max) || 1),
    amount = Math.max(0, Math.min(total, Number(value) || 0));
  return `<progress class="uhs-progress" max="${total}" value="${amount}" aria-label="${escapeHtml(label || "Tiến độ")}"></progress>`;
}
export function allocationStatus(available, allocated) {
  const total = Number.isFinite(Number(available))
    ? Math.max(0, Number(available))
    : 0;
  const selected = Number.isFinite(Number(allocated))
    ? Math.max(0, Number(allocated))
    : 0;
  return {
    total,
    selected,
    remaining: Math.max(0, total - selected),
    shortage: Math.max(0, selected - total),
  };
}

/** Keep one viewport action bar and reserve its measured height in its page. */
export function mountActionBar(bar) {
  const page = bar.closest("[data-page]");
  page.classList.add("has-action-bar");
  bar.setAttribute("role", "region");
  bar.setAttribute("aria-label", "Giỏ câu hỏi và lưu đề");
  const measure = () => {
    const height =
      bar.getClientRects().length && getComputedStyle(bar).position === "fixed"
        ? Math.ceil(bar.getBoundingClientRect().height)
        : 0;
    page.style.setProperty("--action-bar-height", `${height}px`);
    document.documentElement.style.setProperty(
      "--action-bar-space",
      height ? `${height + 32}px` : "24px",
    );
  };
  const observer = new ResizeObserver(measure);
  observer.observe(bar);
  window.addEventListener("resize", measure);
  measure();
}
export function initializeUi(root = document) {
  let next = 0;
  for (const field of root.querySelectorAll(".field")) {
    const label = field.querySelector(":scope > label");
    const control = field.querySelector(
      "input:not([type=hidden]),select,textarea",
    );
    if (!label || !control || label.htmlFor || label.contains(control))
      continue;
    if (!control.id) {
      do {
        control.id = `uhs-field-${++next}`;
      } while (root.querySelectorAll(`#${control.id}`).length > 1);
    }
    label.htmlFor = control.id;
  }
  const main = root.querySelector(".shell>main");
  if (main && !root.querySelector(".skip-link")) {
    main.id = "main-content";
    main.tabIndex = -1;
    const link = document.createElement("a");
    link.className = "skip-link";
    link.href = "#main-content";
    link.textContent = "Đến nội dung chính";
    root.body.prepend(link);
  }
  root.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    const shell = root.getElementById("app-shell");
    if (shell?.classList.contains("sidebar-open")) {
      shell.classList.remove("sidebar-open");
      const toggle = root.getElementById("sidebar-toggle");
      toggle?.setAttribute("aria-expanded", "false");
      toggle?.focus();
    }
  });
}

/** One editable picker for searching AND choosing an existing option.
 * The original select owns the value so application validation/drafts keep working.
 * Typing filters choices; only an explicit choice changes the committed value.
 */
export function mountSearchableSelect(select) {
  const root = document.createElement("div");
  root.className = "searchable-select";
  const control = document.createElement("div");
  control.className = "searchable-select-control";
  const input = document.createElement("input");
  input.id = `${select.id}-input`;
  input.type = "text";
  input.autocomplete = "off";
  input.spellcheck = false;
  input.setAttribute("role", "combobox");
  input.setAttribute("aria-autocomplete", "list");
  input.setAttribute("aria-haspopup", "listbox");
  input.setAttribute("aria-expanded", "false");
  const toggle = document.createElement("button");
  toggle.type = "button";
  toggle.className = "searchable-select-toggle";
  toggle.textContent = "▾";
  toggle.setAttribute("aria-label", "Mở danh sách lựa chọn");
  const list = document.createElement("ul");
  list.id = `${select.id}-options`;
  list.className = "searchable-select-options";
  list.setAttribute("role", "listbox");
  list.hidden = true;
  input.setAttribute("aria-controls", list.id);
  toggle.setAttribute("aria-controls", list.id);
  const label = document.querySelector(`label[for="${select.id}"]`);
  if (label) {
    label.htmlFor = input.id;
    list.setAttribute("aria-label", label.textContent.trim());
  }
  const status = document.createElement("span");
  status.className = "sr-only";
  status.setAttribute("role", "status");
  control.append(input, toggle);
  root.append(control, list, status);
  select.insertAdjacentElement("afterend", root);
  select.hidden = true;
  let opened = false,
    active = -1,
    matches = [];
  const normalize = (text) =>
    text
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d")
      .replace(/Đ/g, "D")
      .toLocaleLowerCase("vi");
  const labelForValue = () => select.selectedOptions[0]?.textContent || "";
  function refresh() {
    input.disabled = select.disabled;
    toggle.disabled = select.disabled;
    root.classList.toggle("is-disabled", select.disabled);
    input.placeholder =
      select.options[0]?.value === ""
        ? select.options[0].textContent
        : "Gõ để tìm hoặc mở danh sách";
    if (!opened) input.value = select.value ? labelForValue() : "";
    if (select.disabled && opened) close();
  }
  function highlight(index) {
    active = index;
    for (const [i, node] of [...list.children].entries()) {
      node.classList.toggle("is-active", i === active);
      if (node.getAttribute("role") === "option")
        node.setAttribute(
          "aria-selected",
          String(matches[i]?.value === select.value),
        );
    }
    if (active >= 0) {
      input.setAttribute("aria-activedescendant", list.children[active].id);
      list.children[active].scrollIntoView({ block: "nearest" });
    } else input.removeAttribute("aria-activedescendant");
  }
  function render(query) {
    const text = normalize(query.trim());
    matches = [...select.options].filter(
      (option) =>
        !option.disabled &&
        !option.hidden &&
        (!text || normalize(option.textContent).includes(text)),
    );
    list.replaceChildren();
    for (const [i, option] of matches.entries()) {
      const item = document.createElement("li");
      item.id = `${list.id}-${i}`;
      item.setAttribute("role", "option");
      item.textContent = option.textContent;
      item.addEventListener("pointerdown", (event) => event.preventDefault());
      item.addEventListener("click", () => choose(i));
      list.append(item);
    }
    if (!matches.length) {
      const empty = document.createElement("li");
      empty.className = "searchable-select-empty";
      empty.textContent = "Không có lựa chọn phù hợp";
      empty.setAttribute("role", "presentation");
      list.append(empty);
    }
    status.textContent = `${matches.length} lựa chọn`;
    highlight(
      matches.length
        ? Math.max(
            0,
            matches.findIndex((option) => option.value === select.value),
          )
        : -1,
    );
  }
  function open(query = "") {
    if (select.disabled) return;
    opened = true;
    list.hidden = false;
    input.setAttribute("aria-expanded", "true");
    toggle.setAttribute("aria-label", "Đóng danh sách lựa chọn");
    render(query);
  }
  function close() {
    opened = false;
    list.hidden = true;
    input.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Mở danh sách lựa chọn");
    input.removeAttribute("aria-activedescendant");
    refresh();
  }
  function choose(index) {
    const option = matches[index];
    if (!option) return;
    select.value = option.value;
    close();
    select.dispatchEvent(new Event("input", { bubbles: true }));
    select.dispatchEvent(new Event("change", { bubbles: true }));
    input.focus();
  }
  input.addEventListener("click", () => {
    if (!opened) open();
  });
  input.addEventListener("input", () => open(input.value));
  input.addEventListener("focus", () => input.select());
  toggle.addEventListener("click", () => {
    input.focus();
    if (opened) close();
    else open();
  });
  input.addEventListener("keydown", (event) => {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (!opened) open();
      else if (matches.length)
        highlight(
          Math.max(
            0,
            Math.min(
              matches.length - 1,
              active + (event.key === "ArrowDown" ? 1 : -1),
            ),
          ),
        );
    } else if (event.key === "Enter" && opened) {
      event.preventDefault();
      choose(active);
    } else if (event.key === "Escape" && opened) {
      event.preventDefault();
      event.stopPropagation();
      close();
    } else if (event.key === "Tab") close();
  });
  root.addEventListener("focusout", (event) => {
    if (!root.contains(event.relatedTarget)) close();
  });
  document.addEventListener("pointerdown", (event) => {
    if (opened && !root.contains(event.target)) close();
  });
  select.addEventListener("change", () => {
    if (opened) close();
    else refresh();
  });
  new MutationObserver(() => {
    if (opened) close();
    else refresh();
  }).observe(select, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ["disabled", "selected"],
  });
  refresh();
  return { refresh, close, input, root };
}
export function mountSplitter(
  container,
  { key, initial = 32, label = "Độ rộng vùng bên trái" } = {},
) {
  if (!container || container.dataset.resizable) return;
  container.dataset.resizable = "true";
  container.classList.add("resizable-workspace");
  const divider = document.createElement("div");
  divider.className = "workspace-divider";
  divider.tabIndex = 0;
  divider.setAttribute("role", "separator");
  divider.setAttribute("aria-orientation", "vertical");
  divider.setAttribute(
    "aria-label",
    `${label}. Dùng phím mũi tên để điều chỉnh, Home để khôi phục.`,
  );
  divider.setAttribute("aria-valuemin", "22");
  divider.setAttribute("aria-valuemax", "55");
  let percentage = initial;
  try {
    const saved = Number(localStorage.getItem(`uhs.split.${key}`));
    if (saved >= 22 && saved <= 55) percentage = saved;
  } catch {}
  const apply = (next, persist = true) => {
    percentage = Math.max(22, Math.min(55, next));
    // CSSOM property assignment is compatible with style-src 'self'; no style attribute template.
    container.style.setProperty("--workspace-split", `${percentage}%`);
    divider.setAttribute("aria-valuenow", String(Math.round(percentage)));
    if (persist)
      try {
        localStorage.setItem(`uhs.split.${key}`, String(percentage));
      } catch {}
  };
  apply(percentage, false);
  container.insertBefore(divider, container.children[1] || null);
  const reset = document.createElement("button");
  reset.type = "button";
  reset.className = "workspace-reset";
  reset.textContent = "Khôi phục bố cục";
  reset.addEventListener("click", () => apply(initial));
  container.insertAdjacentElement("beforebegin", reset);
  divider.addEventListener("keydown", (event) => {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    apply(
      event.key === "Home"
        ? initial
        : event.key === "End"
          ? 55
          : percentage + (event.key === "ArrowLeft" ? -2 : 2),
    );
  });
  divider.addEventListener("dblclick", () => apply(initial));
  divider.addEventListener("pointerdown", (event) => {
    if (event.button !== 0) return;
    event.preventDefault();
    divider.setPointerCapture(event.pointerId);
    divider.classList.add("is-resizing");
  });
  divider.addEventListener("pointermove", (event) => {
    if (!divider.hasPointerCapture(event.pointerId)) return;
    const rect = container.getBoundingClientRect();
    apply(((event.clientX - rect.left) / rect.width) * 100);
  });
  const stop = (event) => {
    if (divider.hasPointerCapture(event.pointerId))
      divider.releasePointerCapture(event.pointerId);
    divider.classList.remove("is-resizing");
  };
  divider.addEventListener("pointerup", stop);
  divider.addEventListener("pointercancel", stop);
}
