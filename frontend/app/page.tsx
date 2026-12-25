import type { Metadata } from "next";
import { LanPortal } from "../components/parity/LanPortal";

export const metadata: Metadata = { title: "Thi LAN | UHS · ĐHQG-HCM", description: "Cổng thi qua mạng LAN – Trường Đại học Khoa học Sức khỏe, ĐHQG-HCM." };
export default function LanHome() { return <LanPortal />; }
