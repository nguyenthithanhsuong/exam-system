"use client";

import { flushSync } from "react-dom";
import { createRoot, type Root } from "react-dom/client";
import type { ReactNode } from "react";

export type LanNavItem = readonly [view: string, label: string, icon: string];
export interface PublicRoom {
  code?: string;
  roomName?: string;
  active?: boolean;
  started?: boolean;
  retained?: boolean;
}
const roots = new WeakMap<HTMLElement, Root>();

function renderInto(host: HTMLElement, children: ReactNode) {
  let root = roots.get(host);
  if (!root) {
    root = createRoot(host);
    roots.set(host, root);
  }
  const target = root;
  // The workflow subsequently reads these native nodes and their attributes.
  flushSync(() => target.render(children));
}

export function LanRoleNavigation({items, onSelect}: {items: readonly LanNavItem[]; onSelect: (view: string) => void}) {
  return <>{items.map(([view,label,icon]) => (
    <button key={view} type="button" data-view={view} onClick={() => onSelect(view)}>
      <svg className="icon" aria-hidden="true"><use href={"/icons.svg#" + icon} /></svg><span>{label}</span>
      {view === "incidents" && <span id="incident-nav-badge" className="incident-nav-badge hidden">0</span>}
    </button>
  ))}</>;
}
export function mountLanNavigation(host: HTMLElement, items: readonly LanNavItem[], onSelect: (view: string) => void) {
  renderInto(host,<LanRoleNavigation items={items} onSelect={onSelect}/>);
}
export function clearLanNavigation(host: HTMLElement) {
  if (roots.has(host)) renderInto(host,null);
}

export function LanRoomCards({rooms,error}: {rooms: readonly PublicRoom[]; error?: boolean}) {
  if (error || rooms.length === 0)
    return <p className="lan-room-empty">{error ? "Không kết nối được máy chủ để tải danh sách phòng." : "Chưa có phòng thi được cấu hình."}</p>;
  return <>{rooms.map((room,index) => {
    const code = room.code || room.roomName || "M" + (index + 1);
    const status = room.active ? (room.started ? "Đang thi" : "Chưa bắt đầu") : room.retained ? "Có ca đã chốt · đăng nhập xem lại" : "Chưa có kỳ thi được phân vào phòng";
    return <button key={code+":"+index} aria-label={"Vào phòng "+code} className="lan-room-card" data-entry-action="room" data-room={code} type="button"><span className="lan-room-number">PHÒNG {code}</span><strong>{room.active ? "Có ca thi" : room.retained ? "Có ca đã chốt" : "Chưa có kỳ thi"}</strong><span className="lan-room-subject">{room.active || room.retained ? "Đăng nhập để xem" : "Phòng trống"}</span><small>{status}</small><span className="lan-room-open">Vào phòng <span aria-hidden="true">→</span></span></button>;
  })}</>;
}
export function mountLanRoomCards(host: HTMLElement, rooms: readonly PublicRoom[], error = false) {
  renderInto(host,<LanRoomCards rooms={rooms} error={error}/>);
}
