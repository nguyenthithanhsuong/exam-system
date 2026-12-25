import type { Metadata } from "next";
import { OfficePortal } from "../../components/parity/OfficePortal";

export const metadata: Metadata = { title: "Khảo thí | UHS · ĐHQG-HCM", description: "Hệ thống quản lý khảo thí của Trường Đại học Khoa học Sức khỏe, ĐHQG-HCM." };

export default function OfficePage() { return <OfficePortal />; }
