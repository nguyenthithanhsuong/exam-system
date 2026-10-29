"use client";
import { useEffect, useState } from "react";

type Item = Record<string, any>;
type Fetcher = (path: string, method?: string, body?: unknown) => Promise<any>;
const input = "w-full border border-slate-200 rounded-lg p-2 bg-white text-sm";
const btn = "rounded-lg bg-blue-700 text-white px-4 py-2 text-sm disabled:opacity-40";
const panel = "bg-white border rounded-2xl p-5 space-y-3";
const message = (error: unknown) => error instanceof Error ? error.message : String(error);

export function RulesPanel({ api, subjects }: { api: Fetcher; subjects: Item[] }) {
  const [subjectId, setSubjectId] = useState("");
  const [name, setName] = useState("");
  const [rules, setRules] = useState<Item[]>([]);
  const [items, setItems] = useState(Array.from({ length: 5 }, (_, i) => ({ difficulty: i + 1, quantity: 0, score: 1 })));
  const [status, setStatus] = useState("");
  const sid = subjectId || subjects[0]?.id || "";
  const reload = () => { void api("/selection-rules").then(setRules).catch(e => setStatus(message(e))); };
  useEffect(() => { reload(); }, [api]);
  const save = async () => {
    try {
      const conditions = items.filter(x => x.quantity > 0);
      if (!conditions.length || !name.trim()) throw Error("Nhập tên và số câu cho ít nhất một mức độ khó.");
      await api("/selection-rules", "POST", { name, subjectId: sid, items: conditions });
      setStatus("Đã tạo barem DRAFT. Kiểm tra nguồn câu trước khi ban hành."); setName(""); reload();
    } catch(e) { setStatus(message(e)); }
  };
  return <div className="space-y-5"><div className={panel}>
    <h2 className="text-xl font-bold">Barem / quy tắc chọn đề theo môn</h2>
    <p className="text-sm text-slate-600">Mỗi barem thuộc một môn; tổng số câu bằng tổng các dòng. Điểm theo từng mức độ khó là điểm tối đa mỗi câu trong đề.</p>
    <select className={input} value={sid} onChange={e=>setSubjectId(e.target.value)}>{subjects.map(s=><option value={s.id} key={s.id}>{s.code} — {s.name}</option>)}</select>
    <input className={input} placeholder="Tên barem (ví dụ: 50% dễ, 20% trung bình, 30% khó)" value={name} onChange={e=>setName(e.target.value)}/>
    <div className="overflow-auto"><table className="w-full text-sm"><thead><tr><th>Độ khó</th><th>Số câu</th><th>Điểm/câu</th><th>Tỷ lệ câu</th></tr></thead><tbody>{items.map((x,i)=>
      <tr key={x.difficulty} className="border-t"><td className="p-2">Mức {x.difficulty}</td><td><input aria-label={`Số câu mức ${x.difficulty}`} type="number" min="0" max="100" className={input} value={x.quantity} onChange={e=>setItems(old=>old.map((r,j)=>j===i?{...r,quantity:Number(e.target.value)}:r))}/></td>
      <td><input aria-label={`Điểm mức ${x.difficulty}`} type="number" min="0.01" step="0.25" className={input} value={x.score} onChange={e=>setItems(old=>old.map((r,j)=>j===i?{...r,score:Number(e.target.value)}:r))}/></td>
      <td className="p-2 text-center">{items.reduce((sum,t)=>sum+t.quantity,0)?(x.quantity/items.reduce((sum,t)=>sum+t.quantity,0)*100).toFixed(1):"0"}%</td></tr>)}</tbody></table></div>
    <p className="text-sm font-semibold">Tổng: {items.reduce((sum,x)=>sum+x.quantity,0)} câu, {items.reduce((sum,x)=>sum+x.quantity*x.score,0)} điểm</p>
    <button className={btn} onClick={save}>Lưu barem DRAFT</button>
    {status && <p role="status" className="text-sm text-blue-800">{status}</p>}
  </div><div className={panel}><h3 className="font-bold">Các barem đã tạo</h3>
    {(rules.filter(r=>r.subject_id===sid)).map(rule=><div key={rule.id} className="border-t py-3 flex items-center gap-4 justify-between">
      <div><p className="font-semibold">{rule.name} <span className="text-xs text-slate-500">({rule.status})</span></p>
      <p className="text-xs">{rule.selection_rule_items_rule_id_rel?.map((it:Item)=>`Độ ${it.difficulty_level}: ${it.quantity} câu`).join(' · ')}</p></div>
      {rule.status==='DRAFT' && <button className={btn} onClick={()=>{void api(`/selection-rules/${rule.id}/publish`,"POST").then(()=>{setStatus('Đã ban hành barem.');reload()}).catch(e=>setStatus(message(e)))}}>Ban hành</button>}
    </div>)}
  </div></div>;
}

export function AccountsPanel({api,isAdmin=false}: {api:Fetcher; isAdmin?:boolean}) {
  const [accounts,setAccounts]=useState<Item[]>([]);
  const [choices,setChoices]=useState<Record<string,string[]>>({});
  const [error,setError]=useState('');
  const [notice,setNotice]=useState('');
  const [creating,setCreating]=useState(false);
  const [form,setForm]=useState({email:'',fullName:'',role:'SV',phone:'',studentCode:'',className:'DEMO01'});
  const reload=()=>{void api('/accounts').then((rows:Item[])=>{setAccounts(rows);setChoices(Object.fromEntries(rows.map(a=>[a.id,(a.user_roles_user_id_rel||[]).map((r:Item)=>r.role_id_relation.code)])))}).catch(e=>setError(message(e)))};
  useEffect(reload,[api]);
  const ordinary=isAdmin?['SV','GT','GV','QLD','TK','KT','ADM']:['SV','GT','GV','QLD','TK'];
  const createDemo = async () => {
    setError('');setNotice('');setCreating(true);
    try {
      const created = await api('/accounts/demo','POST',form);
      setNotice(`${created.notice}${created.studentCode?` MSSV: ${created.studentCode}.`:''}`);
      setForm({email:'',fullName:'',role:'SV',phone:'',studentCode:'',className:'DEMO01'});
      reload();
    } catch(e) { setError(message(e)); } finally { setCreating(false); }
  };
  return <div className="space-y-5">
    <div className={panel}>
      <h2 className="text-xl font-bold">{isAdmin?'Quản lý tài khoản — Admin':'Quản lý tài khoản — Khảo thí'}</h2>
      <p className="text-sm text-slate-600">Tạo tài khoản demo và phân quyền. Khảo thí được cấp SV, GT, GV, QLD, TK; chỉ Admin được cấp KT hoặc ADM.</p>
      <div className="border rounded-xl bg-slate-50 p-4 space-y-3">
        <h3 className="font-semibold">Tạo tài khoản demo mới</h3>
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="text-sm space-y-1">Email <input className={input} type="email" placeholder="demo@email.com" value={form.email} onChange={e=>setForm(v=>({...v,email:e.target.value}))}/></label>
          <label className="text-sm space-y-1">Họ và tên <input className={input} placeholder="Nguyễn Văn A" value={form.fullName} onChange={e=>setForm(v=>({...v,fullName:e.target.value}))}/></label>
          <label className="text-sm space-y-1">Vai trò <select className={input} value={form.role} onChange={e=>setForm(v=>({...v,role:e.target.value}))}>{ordinary.map(code=><option key={code} value={code}>{code}</option>)}</select></label>
          <label className="text-sm space-y-1">Số điện thoại (không bắt buộc) <input className={input} type="tel" placeholder="0900000000" value={form.phone} onChange={e=>setForm(v=>({...v,phone:e.target.value}))}/></label>
          {form.role==='SV'&&<>
            <label className="text-sm space-y-1">MSSV (để trống sẽ tự tạo) <input className={input} value={form.studentCode} onChange={e=>setForm(v=>({...v,studentCode:e.target.value}))}/></label>
            <label className="text-sm space-y-1">Lớp demo <input className={input} value={form.className} onChange={e=>setForm(v=>({...v,className:e.target.value}))}/></label>
          </>}
        </div>
        <p className="text-xs text-amber-700">Mật khẩu mặc định của tài khoản vừa tạo: <b>password</b>. Chức năng này chỉ khả dụng trong môi trường development/demo, không dùng cho production.</p>
        <button type="button" className={btn} disabled={creating||!form.email.trim()||!form.fullName.trim()} onClick={createDemo}>{creating?'Đang tạo...':'Tạo tài khoản demo'}</button>
      </div>
      {error&&<p role="alert" className="text-rose-700 text-sm">{error}</p>}
      {notice&&<p role="status" className="text-emerald-800 text-sm">{notice}</p>}
      <h3 className="font-semibold">Danh sách tài khoản và phân quyền</h3>
      <div className="space-y-3">{accounts.map(a=>{const privileged=a.user_roles_user_id_rel?.some((r:Item)=>['KT','ADM'].includes(r.role_id_relation.code));return <div key={a.id} className="border-t pt-3 space-y-2">
        <b>{a.email||a.username}</b> — {a.full_name} <span className="text-xs">({a.status})</span>
        <div className="flex flex-wrap gap-4">{ordinary.map(code=><label key={code} className="text-xs flex items-center gap-1"><input type="checkbox" disabled={privileged&&!isAdmin} checked={(choices[a.id]||[]).includes(code)} onChange={e=>setChoices(old=>({...old,[a.id]:e.target.checked?[...(old[a.id]||[]),code]:(old[a.id]||[]).filter(x=>x!==code)}))}/>{code}</label>)}</div>
        {(!privileged||isAdmin)?<button type="button" className={btn} onClick={()=>{setError('');void api(`/accounts/${a.id}/roles`,'PATCH',{roles:choices[a.id]}).then(()=>{setNotice('Đã cập nhật quyền và ghi audit.');reload()}).catch(e=>setError(message(e)))}}>Lưu phân quyền</button>:<span className="text-xs">Tài khoản được bảo vệ — chỉ Admin quản lý</span>}
      </div>})}</div>
    </div>
  </div>;
}

export function GradingAdminPanel({api}: {api:Fetcher}) {
  const [data,setData]=useState<Item>({attempts:[],graders:[]}); const [selected,setSelected]=useState<Record<string,string[]>>({}); const [notice,setNotice]=useState('');
  const reload=()=>{void api('/grading/candidates').then(setData).catch(e=>setNotice(message(e)))};
  useEffect(()=>{reload()},[api]);
  return <div className={panel}><h2 className="text-xl font-bold">Phân chấm tự luận — Khảo thí</h2>
    <p className="text-sm text-slate-600">Chọn đúng 2 GV độc lập. Hệ thống chặn người chấm lớp mình và không tiết lộ điểm chấm chéo.</p>
    {data.attempts?.map((a:Item)=><div className="border-t pt-3 space-y-2" key={a.id}><h3 className="font-semibold">{a.student} {a.assigned?'— Đã phân chấm':'— Chưa phân'}</h3>
      {!a.assigned && <div className="flex gap-3 flex-wrap items-center">{[0,1].map(i=><select key={i} aria-label={`Giảng viên ${i+1}`} className={`${input} max-w-72`} value={selected[a.id]?.[i]||''} onChange={e=>setSelected(old=>({...old,[a.id]:[0,1].map(j=>j===i?e.target.value:(old[a.id]?.[j]||''))}))}>
        <option value="">-- GV chấm {i+1} --</option>{data.graders?.map((g:Item)=><option key={g.id} value={g.id}>{g.user_id_relation?.full_name}</option>)}
      </select>)} <button className={btn} onClick={()=>{void api(`/grading/assign/${a.id}`,'POST',{graderIds:selected[a.id]}).then(()=>{setNotice('Đã phân chấm');reload()}).catch(e=>setNotice(message(e)))}}>Phân chấm</button></div>}
    </div>)}
    {!data.attempts?.length && <p className="text-sm text-slate-500">Chưa có bài đã nộp có phần tự luận.</p>}{notice && <p role="status" className="text-sm">{notice}</p>}
  </div>;
}

export function GradingWorkspace({api}: {api:Fetcher}) {
  const [rows,setRows]=useState<Item[]>([]); const [values,setValues]=useState<Record<string,{score:string;comment:string}>>({}); const [notice,setNotice]=useState('');
  const reload=()=>{void api('/grading/mine').then(setRows).catch(e=>setNotice(message(e)))};
  useEffect(()=>{reload()},[api]);
  return <div className="space-y-4"><h2 className="font-bold text-xl">Chấm tự luận được phân công</h2>
    <p className="text-sm text-slate-600">Có thể sửa điểm bao nhiêu lần tùy ý trước khi chốt. Sau khi cả hai GV chốt, nếu chênh tổng tự luận &gt; 1 sẽ tạo lượt chấm lại độc lập; nếu ≤ 1 sẽ lấy trung bình và làm tròn theo bước 0,25.</p>
    {rows.map(a=><div className={panel} key={a.id}><h3 className="font-bold">{a.student} — Lượt {a.round} ({a.status})</h3>
      {a.questions.map((q:Item)=><div key={q.answerId} className="border-t py-3 space-y-2"><p className="font-semibold">{q.content}</p><p className="whitespace-pre-wrap text-sm border p-3 rounded">{q.response||'(Sinh viên không trả lời)'}</p>
        <div className="grid sm:grid-cols-[140px_1fr_auto] gap-2 items-end"><label className="text-sm">Điểm (tối đa {q.maxScore})<input className={input} type="number" min="0" max={q.maxScore} step="0.25" value={values[q.answerId]?.score ?? (q.myGrade ?? '')} disabled={a.status==='LOCKED'} onChange={e=>setValues(old=>({...old,[q.answerId]:{score:e.target.value,comment:old[q.answerId]?.comment||''}}))}/></label>
        <label className="text-sm">Nhận xét<textarea className={input} rows={1} value={values[q.answerId]?.comment??''} disabled={a.status==='LOCKED'} onChange={e=>setValues(old=>({...old,[q.answerId]:{score:old[q.answerId]?.score??String(q.myGrade??''),comment:e.target.value}}))}/></label>
        <button className={btn} disabled={a.status==='LOCKED'||!q.answerId} onClick={()=>{void api(`/grading/${a.id}/score`,'POST',{answerId:q.answerId,score:Number(values[q.answerId]?.score??q.myGrade),comment:values[q.answerId]?.comment||''}).then(()=>{setNotice('Đã lưu điểm');reload()}).catch(e=>setNotice(message(e)))}}>Lưu điểm</button></div></div>)}
      {a.status!=='LOCKED'&&<button className={btn} onClick={()=>{if(!confirm('Khóa lượt chấm? Sau khi chốt không được sửa.'))return; void api(`/grading/${a.id}/finish`,'POST').then(x=>{setNotice(`Kết quả: ${x.status}`);reload()}).catch(e=>setNotice(message(e)))}}>Hoàn tất và khóa lượt chấm</button>}
    </div>)}
    {!rows.length && <div className={panel}>Chưa có bài được phân công.</div>}{notice&&<p role="status" className="text-sm text-blue-700">{notice}</p>}
  </div>;
}

export function RoomEventPanel({api,roomId,students,initialRegistrationId,onSaved}: {api:Fetcher; roomId:string; students:Item[]; initialRegistrationId?:string; onSaved?:()=>void}) {
 const [registrationId,setRegistrationId]=useState(initialRegistrationId||'');
 const [kind,setKind]=useState('NOTE');
 const [note,setNote]=useState('');
 const [notice,setNotice]=useState('');
 const [pending,setPending]=useState(false);
 const selectedStudent=students.find(s=>s.registrationId===registrationId);
 const save=async()=>{
   if(!registrationId || !note.trim() || pending)return;
   if(kind==='EXPEL'&&!confirm('Đình chỉ sẽ khóa bài thi của thí sinh. Xác nhận?'))return;
   setPending(true);
   try {
     await api(`/rooms/${roomId}/events`,'POST',{registrationId,type:kind,note});
     setNotice('Đã lưu sự kiện; Khảo thí có thể xem trong mục Quản lý sự cố.');
     setNote('');
     onSaved?.();
   } catch(e) {setNotice(message(e));} finally {setPending(false);}
 };
 return <div className="space-y-4">
   <h3 className="font-bold">Quản lý thí sinh / Ghi nhận sự cố</h3>
   {initialRegistrationId ? <div className="rounded-xl bg-slate-50 border p-3 text-sm"><b>{selectedStudent?.studentCode}</b> — {selectedStudent?.name}</div> :
     <select aria-label="Chọn thí sinh" className={input} value={registrationId} onChange={e=>setRegistrationId(e.target.value)}><option value="">-- Chọn thí sinh --</option>{students.map(s=><option value={s.registrationId} key={s.registrationId}>{s.studentCode} — {s.name}</option>)}</select>}
   <label className="block text-sm font-semibold">Hành động
     <select className={`${input} mt-1`} value={kind} onChange={e=>setKind(e.target.value)}><option value="NOTE">Ghi chú</option><option value="INCIDENT">Báo sự cố</option><option value="CHEATING">Nghi ngờ gian lận</option><option value="EXPEL">Đình chỉ làm bài</option></select>
   </label>
   <label className="block text-sm font-semibold">Nội dung / lý do<textarea rows={3} className={`${input} mt-1`} value={note} onChange={e=>setNote(e.target.value)} placeholder="Mô tả sự việc và hướng xử lý"/></label>
   <button className={btn} disabled={!registrationId||!note.trim()||pending} onClick={()=>void save()}>{pending?'Đang lưu...':'Xác nhận hành động'}</button>
   {notice&&<p role="status" className="text-sm text-blue-700">{notice}</p>}
 </div>;
}

export function IncidentDashboard({api}: {api:Fetcher}) {
 const [rows,setRows]=useState<Item[]>([]); const [notice,setNotice]=useState('');
 const load=()=>{void api('/room-events').then(setRows).catch(e=>setNotice(message(e)))};
 useEffect(()=>{load(); const timer=setInterval(load,5000); return()=>clearInterval(timer)},[api]);
 return <div className={panel}><h2 className="font-bold text-xl">Sự cố và báo cáo từ giám thị</h2><p className="text-sm">Cập nhật mỗi 5 giây; quyết định bù giờ hoặc chuyển máy phải theo quy trình phê duyệt riêng.</p>
 {rows.map(e=><div className="border-t py-2 text-sm" key={e.id}><b>{e.type}</b> — {e.detail?.note} <span className="text-slate-400">({new Date(e.created_at).toLocaleString('vi-VN')})</span></div>)}{notice&&<p>{notice}</p>}</div>;
}

export function SettingsPanel() {
 return <div className={panel}><h2 className="font-bold text-xl">Cài đặt — Quy trình vận hành (tạm)</h2>
 <ol className="list-decimal pl-5 text-sm space-y-2"><li>Nhập hoặc import câu hỏi; kiểm tra nội dung, độ khó và điểm.</li><li>Tạo đợt thi, môn thi, barem và khóa đề gốc.</li><li>Phân phòng, phân công giám thị và chuẩn bị tài khoản.</li><li>Giám thị mở phòng; sinh viên nhận đề cố định và làm bài.</li><li>Thu bài, chấm trắc nghiệm/tự luận, tổng hợp kết quả, lưu hồ sơ.</li></ol>
 <p className="text-xs text-amber-700">Offline, kiosk/khóa tab và session/device exclusivity ngoài phạm vi prototype lần này. Phát đề tự động đúng giờ; người dùng không phát thủ công.</p></div>;
}
