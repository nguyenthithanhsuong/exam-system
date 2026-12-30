const escape = value => String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const images = new Set(["image/png","image/jpeg","image/gif","image/webp"]);
export function safeMediaUri(item) {
  if (!item || ![...images,"application/pdf"].includes(item.mime) ||
      typeof item.data !== "string" || !item.data.length || item.data.length > 4_194_304 ||
      !/^[A-Za-z0-9+/]+={0,2}$/.test(item.data) || item.data.length % 4) return "";
  return `data:${item.mime};base64,${item.data}`;
}
export function questionMediaMarkup(items, { editor = false, scope = "bank" } = {}) {
  if (!Array.isArray(items) || !items.length) return "";
  return `<div class="question-media-group" data-question-media-scope="${escape(scope)}">${items.map((a,i) => {
    const uri = safeMediaUri(a);
    if (!uri) return "<p>Ảnh/tệp không hợp lệ</p>";
    const name = escape(a.name);
    return `<figure class="question-media-figure${editor ? " question-media-editor" : ""}">${images.has(a.mime) ? `<img src="${uri}" alt="${name}" loading="lazy"><button class="btn secondary" type="button" data-question-media-open${editor ? "" : " hidden"}>Xem ảnh: ${name}</button>` : `<a href="${uri}" download="${name}">Tải PDF: ${name}</a>`}${editor ? `<button type="button" class="btn secondary" data-question-media-remove="${i}">Xóa ảnh/tệp</button>` : ""}</figure>`;
  }).join("")}</div>`;
}
const mediaModes = Object.freeze([
  { value: "full", label: "Full ảnh", title: "Hiển thị ảnh toàn chiều rộng" },
  { value: "half", label: "50% ảnh", title: "Hiển thị ảnh nửa chiều rộng" },
  { value: "popup", label: "Popup", title: "Chỉ hiện nút mở ảnh" },
]);
const validModes = mediaModes.map(mode => mode.value);
export function questionMediaToolbarMarkup(active = "full") {
  const selected = validModes.includes(active) ? active : "full";
  return `<div class="question-media-control"><span class="question-media-label">Hiển thị ảnh</span><div class="question-media-mode-buttons" role="group" aria-label="Chế độ hiển thị tất cả ảnh">${mediaModes.map(mode => `<button type="button" class="btn${mode.value === selected ? "" : " secondary"}" data-question-media-mode="${mode.value}" aria-pressed="${mode.value === selected}" title="${mode.title}">${mode.label}</button>`).join("")}</div></div>`;
}
export function installQuestionMedia({ allowNewTab = false } = {}) {
  const modes = new Map();
  let dialog, currentUrl;
  const modeFor = scope => {
    if (!modes.has(scope)) {
      let stored;
      try { stored = localStorage.getItem("exam-question-media-mode:"+scope); } catch {}
      modes.set(scope, validModes.includes(stored) ? stored : "full");
    }
    return modes.get(scope);
  };
  const sync = () => {
    for (const host of document.querySelectorAll("[data-question-media-settings]")) {
      const scope = host.dataset.questionMediaSettings;
      const mode = modeFor(scope);
      if (!host.querySelector("button[data-question-media-mode]")) {
        host.innerHTML = questionMediaToolbarMarkup(mode);
      }
      for (const button of host.querySelectorAll("button[data-question-media-mode]")) {
        const selected = button.dataset.questionMediaMode === mode;
        button.setAttribute("aria-pressed", String(selected));
        button.classList.toggle("secondary", !selected);
      }
    }
    for (const group of document.querySelectorAll("[data-question-media-scope]")) {
      const mode = modeFor(group.dataset.questionMediaScope);
      group.dataset.mediaMode = mode;
      for (const button of group.querySelectorAll("[data-question-media-open]")) {
        button.hidden = mode !== "popup" && !button.closest(".question-media-editor");
      }
    }
  };
  const observer = new MutationObserver(sync);
  observer.observe(document.body,{childList:true,subtree:true});
  sync();
  document.addEventListener("click", e => {
    const modeButton = e.target.closest("button[data-question-media-mode]");
    if (modeButton) {
      const scope = modeButton.closest("[data-question-media-settings]")?.dataset.questionMediaSettings;
      const mode = modeButton.dataset.questionMediaMode;
      if (!scope || !validModes.includes(mode)) return;
      e.preventDefault();
      modes.set(scope,mode);
      try { localStorage.setItem("exam-question-media-mode:"+scope,mode); } catch {}
      sync();
      return;
    }
    const button = e.target.closest("[data-question-media-open], .question-media-figure img");
    if (!button) return;
    e.preventDefault();
    const image = button.closest("figure")?.querySelector("img");
    if (!image) return;
    if (!dialog) {
      dialog = document.createElement("dialog");
      dialog.className = "question-media-dialog";
      dialog.innerHTML = '<form method="dialog"><button class="btn secondary">Đóng</button></form><img alt="">';
      if (allowNewTab) {
        const link = document.createElement("a");
        link.className = "btn secondary"; link.target = "_blank"; link.rel = "noopener noreferrer"; link.textContent = "Mở ảnh trong tab mới";
        dialog.append(link);
      }
      document.body.append(dialog);
      dialog.addEventListener("close", () => { dialog.querySelector("img").removeAttribute("src"); if (currentUrl) { URL.revokeObjectURL(currentUrl); currentUrl = null; } });
    }
    const target = dialog.querySelector("img"); target.src = image.src; target.alt = image.alt;
    if (allowNewTab) {
      const match = /^data:(image\/(?:png|jpeg|gif|webp));base64,([A-Za-z0-9+/=]+)$/.exec(image.src);
      if (match) {
        if (currentUrl) URL.revokeObjectURL(currentUrl);
        currentUrl = URL.createObjectURL(new Blob([Uint8Array.from(atob(match[2]), c => c.charCodeAt(0))], {type:match[1]}));
        dialog.querySelector("a").href = currentUrl;
      }
    }
    dialog.showModal();
  });
}
