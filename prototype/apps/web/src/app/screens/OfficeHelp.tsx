"use client";
import { useState } from "react";
import { C, Heading } from "../ExamUI";

type GuideSection = {
  title: string;
  bullets: string[];
};

const sections: GuideSection[] = [
  {
    title: "Tổng quan",
    bullets: [
      "Theo dõi nhanh số đợt thi, số phòng đang thi và khối lượng chấm còn lại.",
      "Dùng Làm mới dữ liệu khi cần cập nhật số liệu mới nhất.",
    ],
  },
  {
    title: "Kỳ thi",
    bullets: [
      "Tạo đợt thi mới và gắn các học phần thuộc đợt.",
      "Đổi tên hoặc kiểm tra chi tiết đợt trước khi sang bước soạn đề.",
    ],
  },
  {
    title: "Đề thi",
    bullets: [
      "Chọn đợt thi, nhập số câu cho từng môn và áp dụng Barem phù hợp.",
      "Soát lại giỏ câu hỏi trước khi khóa đề chính thức.",
    ],
  },
  {
    title: "Phòng thi",
    bullets: [
      "Phân sinh viên vào phòng theo đợt, sau đó mới phân giám thị.",
      "Kiểm tra thời gian mở phòng và sĩ số trước giờ thi.",
    ],
  },
  {
    title: "Coi thi & sự cố",
    bullets: [
      "Theo dõi trạng thái phòng trong thời gian thi từ Live View.",
      "Giám thị có thể gửi minh chứng PDF, PNG, JPG hoặc TXT (tối đa 2 MB) khi ghi nhận sự cố.",
      "Khảo thí có thể xem hoặc tải minh chứng và cập nhật trạng thái xử lý trong mục Sự cố.",
    ],
  },
  {
    title: "Chấm thi & phúc khảo",
    bullets: [
      "Khảo thí phân bài tự luận cho giảng viên trong mục Chấm thi.",
      "Mục Chấm phúc khảo dùng để mở hồ sơ phúc khảo, xem bài và cập nhật điểm sau khi chấm lại.",
    ],
  },
  {
    title: "Quản lý tài khoản",
    bullets: [
      "Tạo tài khoản demo, cập nhật thông tin và phân quyền theo vai trò.",
      "Tài khoản Khảo thí và Admin chỉ nên thay đổi tại nhóm Admin.",
    ],
  },
];

export function OfficeHelp() {
  const [search,setSearch]=useState('');
  const [category,setCategory]=useState('ALL');
  const normalize=(value:string)=>value.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
  const visible=sections.filter(s=>(category==='ALL'||category===s.title)&&normalize(`${s.title} ${s.bullets.join(' ')}`).includes(normalize(search.trim())));
  return (
    <div className="space-y-5">
      <Heading title="Trợ giúp" />
      <section className={C}>
        <div className="flex flex-col gap-3 sm:flex-row mb-5">
          <input type="search" aria-label="Tìm trợ giúp" className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm" placeholder="Tìm hướng dẫn theo chức năng hoặc từ khóa..." value={search} onChange={e=>setSearch(e.target.value)}/>
          <select aria-label="Danh mục trợ giúp" className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm" value={category} onChange={e=>setCategory(e.target.value)}><option value="ALL">Tất cả danh mục</option>{sections.map(s=><option key={s.title} value={s.title}>{s.title}</option>)}</select>
        </div>
        <div className="grid gap-4 lg:grid-cols-2">
        {visible.map((section) => (
          <article key={section.title} className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5">
            <h3 className="text-base font-semibold text-slate-900">{section.title}</h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              {section.bullets.map((bullet) => (
                <li key={bullet} className="flex gap-2">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
        {!visible.length&&<p className="text-sm text-slate-500">Không tìm thấy hướng dẫn phù hợp.</p>}
        </div>
      </section>
    </div>
  );
}
