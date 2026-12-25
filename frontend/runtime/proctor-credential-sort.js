const roomCollator = new Intl.Collator("vi", {
  numeric: true,
  sensitivity: "base",
});

function getSortFields(entry = {}) {
  const label = String(entry.label || "");
  const separator = label.indexOf(" · ");
  const roomLabel =
    separator >= 0
      ? label.slice(0, separator)
      : String(entry.roomCodes?.join(", ") || entry.roomCode || "Phòng");
  const nameLabel =
    separator >= 0
      ? label.slice(separator + 3)
      : String(entry.name || entry.code || "");
  const firstRoom = roomLabel
    .split(",")[0]
    .trim()
    .replace(/\s*\([^)]*\)\s*$/, "");

  return {
    room: firstRoom || "Phòng",
    name: nameLabel.trim() || String(entry.code || ""),
    code: String(entry.code || ""),
  };
}

/** Sort chair-visible proctor PINs by room name, then proctor name. */
export function sortProctorCredentialEntries(entries = []) {
  return [...entries].sort((left, right) => {
    const a = getSortFields(left);
    const b = getSortFields(right);
    return (
      roomCollator.compare(a.room, b.room) ||
      roomCollator.compare(a.name, b.name) ||
      roomCollator.compare(a.code, b.code)
    );
  });
}
