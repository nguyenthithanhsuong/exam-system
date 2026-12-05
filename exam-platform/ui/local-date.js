// Keep ISO native fields as the authoritative form payload; display school-local dates in Vietnamese order.
export function displaySchoolDate(value) {
  const m = String(value || "").match(
    /^(\d{4})-(\d{2})-(\d{2})(?:T(\d{2}:\d{2}(?::\d{2}(?:\.\d{1,3})?)?))?$/,
  );
  return m ? `${m[3]}-${m[2]}-${m[1]}${m[4] ? " " + m[4] : ""}` : "";
}
export function parseSchoolDate(value, datetime = false) {
  const m = String(value || "")
    .trim()
    .match(
      /^(\d{2})-(\d{2})-(\d{4})(?:\s+(\d{2}:\d{2}(?::\d{2}(?:\.\d{1,3})?)?))?$/,
    );
  if (!m || !!m[4] !== datetime || Number(m[3]) < 1000) return null;
  const date = `${m[3]}-${m[2]}-${m[1]}`,
    iso = date + (datetime ? `T${m[4]}` : "");
  const check = new Date(date + "T00:00:00Z");
  if (!Number.isFinite(+check) || check.toISOString().slice(0, 10) !== date)
    return null;
  if (datetime) {
    const [h, min, sec = "0"] = m[4].split(":").map(Number);
    if (h > 23 || min > 59 || Number(sec) >= 60) return null;
  }
  return iso;
}
const mounted = new WeakMap();
export function syncLocalDates(root) {
  for (const native of root.querySelectorAll(
    "input[type=date],input[type=datetime-local]",
  )) {
    let rec = mounted.get(native);
    if (!rec) {
      const datetime = native.type === "datetime-local",
        wrap = document.createElement("div"),
        text = document.createElement("input"),
        button = document.createElement("button");
      wrap.className = "local-date-field";
      text.type = "text";
      text.autocomplete = "off";
      text.placeholder = datetime ? "DD-MM-YYYY HH:mm" : "DD-MM-YYYY";
      text.className = "local-date-text";
      text.setAttribute(
        "aria-label",
        (native.getAttribute("aria-label") ||
          native.labels?.[0]?.textContent ||
          "Ngày") +
          " (" +
          text.placeholder +
          ")",
      );
      if (native.id) {
        text.id = native.id + "-display";
        for (const label of native.labels || []) label.htmlFor = text.id;
      }
      for (const attr of ["data-session-start", "data-session-end"])
        if (native.hasAttribute(attr)) text.setAttribute(attr + "-display", "");
      button.type = "button";
      button.className = "btn secondary local-date-picker";
      button.textContent = "▦";
      button.setAttribute("aria-label", "Mở lịch");
      native.before(wrap);
      wrap.append(text, button, native);
      native.classList.add("local-date-native");
      native.tabIndex = -1;
      native.setAttribute("aria-hidden", "true");
      rec = { text, button, editing: false };
      mounted.set(native, rec);
      const update = () => {
        const value = parseSchoolDate(text.value, datetime);
        rec.editing = true;
        native.value = value || "";
        text.setCustomValidity(
          text.value.trim() && !value ? "Nhập đúng " + text.placeholder : "",
        );
        native.dispatchEvent(new Event("input", { bubbles: true }));
        rec.editing = false;
      };
      text.addEventListener("input", update);
      text.addEventListener("change", () => {
        update();
        native.dispatchEvent(new Event("change", { bubbles: true }));
      });
      native.addEventListener("input", () => {
        if (!rec.editing) {
          text.value = displaySchoolDate(native.value);
          text.setCustomValidity("");
        }
      });
      native.addEventListener("change", () => {
        if (!rec.editing) {
          text.value = displaySchoolDate(native.value);
          text.setCustomValidity("");
        }
      });
      native.addEventListener("invalid", () => {
        text.setCustomValidity(native.validationMessage);
        text.focus();
      });
      button.onclick = () => {
        try {
          native.showPicker();
        } catch {
          text.focus();
        }
      };
    }
    rec.text.readOnly = native.readOnly;
    rec.text.disabled = native.disabled;
    rec.button.disabled = native.disabled || native.readOnly;
    rec.text.required = native.required && !native.readOnly;
    if (!rec.editing && document.activeElement !== rec.text) {
      rec.text.value = displaySchoolDate(native.value);
      rec.text.setCustomValidity("");
    }
  }
}
