#!/usr/bin/env node
// Deterministic, entirely fictitious roster examples. Never include real PINs.
import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root=resolve(fileURLToPath(new URL('../examples/operations-demo/', import.meta.url)));
const faculty=resolve(fileURLToPath(new URL('../examples/faculty-7500/manifest.json', import.meta.url)));
const subjects=JSON.parse(readFileSync(faculty,'utf8')).subjects;
const f=(name,data)=>{mkdirSync(root,{recursive:true});writeFileSync(join(root,name),data,'utf8');};
const csv=(items,fields)=> '\uFEFF'+items.map(o=>fields.map(k=>String(o[k]).includes(',')?`"${String(o[k]).replaceAll('"','""')}"`:o[k]).join(',')).join('\r\n')+'\r\n';
const students=n=>Array.from({length:n},(_,i)=>({code:`DEMO-SV${String(i+1).padStart(3,'0')}`,name:`Sinh viên mô phỏng ${String(i+1).padStart(3,'0')}`,className:`DEMO-KH${String(Math.floor(i/30)+1).padStart(2,'0')}`}));
const proctors=n=>Array.from({length:n},(_,i)=>({code:`DEMO-GT${String(i+1).padStart(2,'0')}`,name:`Giám thị mô phỏng ${String(i+1).padStart(2,'0')}`}));
for(const [slug,n] of [['01phong',12],['03phong',60],['05phong',150]]) {
 const rooms=slug==='01phong'?1:slug==='03phong'?3:5;
 f(`sinh-vien-${slug}.csv`,csv(students(n),['code','name','className']));
 f(`giam-thi-${slug}.csv`,csv(proctors(rooms*2),['code','name']));
 f(`phan-phong-${slug}.json`,JSON.stringify({kind:'reference-only-not-importable',rooms:Array.from({length:rooms},(_,i)=>({roomCode:`P${i+1}`,physicalCode:`UHS-LAB${101+i}`,studentCodes:students(n).slice(Math.floor(i*n/rooms),Math.floor((i+1)*n/rooms)).map(s=>s.code),proctorCodes:proctors(rooms*2).slice(i*2,i*2+2).map(p=>p.code)}))},null,2)+'\n');
}
f('mon-hoc-5-mon-25-cdr.json',JSON.stringify({kind:'reference-only-import-xlsx-instead',subjects:subjects.map(s=>({code:s.code,name:s.name,outcomes:s.outcomes}))},null,2)+'\n');
f('ky-thi-05phong.json',JSON.stringify({kind:'reference-only-use-create-exam-form-or-CLI',code:'DEMO-UHS-LTP-05PHONG',name:'[DEMO] Kỳ thi Kỹ thuật lập trình (5 phòng)',instructorName:'Giảng viên mô phỏng',subjectCodes:['DEMO-LTP'],durationMinutes:45,plannedStart:'Tự tính khi áp dụng (hiện tại +30 phút)',templateCode:'DEMO-MT-LTP-01',studentsFile:'sinh-vien-05phong.csv',proctorsFile:'giam-thi-05phong.csv',operator:{code:'DEMO-VH01',name:'Cán bộ vận hành mô phỏng'},roomCount:5,proctorsPerRoom:2,physicalCodes:['UHS-LAB101','UHS-LAB102','UHS-LAB103','UHS-LAB104','UHS-LAB105']},null,2)+'\n');
f('su-co-minh-hoa.json',JSON.stringify({kind:'reference-only-not-importable',cases:[{role:'STUDENT',category:'CONNECTION',message:'Không thể lưu đáp án khi kết nối LAN gián đoạn',expected:'Giám thị thấy báo cáo và xác nhận xử lý'},{role:'STUDENT',category:'DEVICE',message:'Bàn phím không phản hồi',expected:'Giám thị ghi nhận và phối hợp vận hành'},{role:'PROCTOR',category:'OTHER',message:'Sinh viên cần hỗ trợ truy cập',expected:'Quản trị phòng theo dõi trạng thái'}]},null,2)+'\n');
console.log(`Đã tạo bộ CSV cho 1/3/5 phòng, mỗi phòng 2 giám thị; 5 môn từ faculty-7500. Mọi danh tính đều giả lập; KHÔNG có PIN.`);
