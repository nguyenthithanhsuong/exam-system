"use client";
import { useEffect } from "react";

// The canonical LAN Admin portal is role-scoped at /admin.
export default function Lan() {
  useEffect(() => { window.location.replace("/admin"); }, []);
  return <main><h1>Quản trị kỹ thuật Thi LAN</h1><p>Giao diện quản trị đã chuyển sang cổng Admin.</p><a href="/admin">Mở cổng Admin</a></main>;
}
