"use client";
// JSX transcription of the original UHS structure; preserve DOM IDs for the shared workflow runtime.
import { memo } from "react";
import { usePortalRuntime } from "./usePortalRuntime";

function LanLoadingStrip() {
  return (
    <div aria-label={"Đang xử lý dữ liệu"} className={"loading-strip hidden"} id={"loading-strip"} role={"progressbar"} />
  );
}

function LanRoleGate() {
  return (
    <div aria-labelledby={"room-auth-title"} className={"auth-gate lan-auth auth-restoring"} id={"role-gate"} role={"region"}>
      {"\n        "}
      <div className={"auth-showcase lan-showcase"}>
        {"\n            "}
        <div className={"auth-logo"}>
          <span className={"brand-badge"}>
            <img alt={""} aria-hidden={"true"} src={"/ui/assets/uhs-emblem.png"} />
          </span>
          <span className={"uhs-lockup"}>
            <strong>
              {"UHS"}
            </strong>
            <small>
              {"TRƯỜNG ĐẠI HỌC KHOA HỌC SỨC KHỎE ·\n                        ĐHQG-HCM"}
            </small>
          </span>
        </div>
        {"\n            "}
        <div className={"lan-hero"}>
          <span className={"lan-hero-label"}>
            {"CỔNG THI NỘI BỘ UHS"}
          </span>
          {"\n                "}
          <h1>
            {"Phòng thi UHS"}
            <br />
            <span>
              {"trên mạng LAN."}
            </span>
          </h1>
          {"\n                "}
          <p className={"uhs-hero-lead"}>
            {"Admin đăng ký key kỳ thi và quản trị thiết bị. Chủ tịch điều hành kỳ thi; giám\n                    thị và sinh viên đăng nhập theo ca được phân công."}
          </p>
          {"\n                "}
          <div aria-hidden={"true"} className={"lan-hero-visual"}>
            {"\n                    "}
            <div className={"lan-visual-ring ring-outer"} />
            {"\n                    "}
            <div className={"lan-visual-ring ring-inner"} />
            {"\n                    "}
            <div className={"lan-visual-core"}>
              <img alt={""} aria-hidden={"true"} src={"/ui/assets/uhs-emblem.png"} />
            </div>
            {"\n                    "}
            <span className={"lan-visual-orb orb-one"} />
            <span className={"lan-visual-orb orb-two"} />
            {"\n                "}
          </div>
          {"\n            "}
        </div>
        {"\n            "}
        <div className={"lan-showcase-foot"}>
          <span className={"health-dot"} id={"login-connection-dot"} />
          <span id={"login-connection-state"}>
            {"Đang kiểm tra máy chủ"}
          </span>
        </div>
        {"\n        "}
      </div>
      {"\n        "}
      <div className={"auth-form-wrap lan-auth-form-wrap"}>
        {"\n            "}
        <div className={"lan-mobile-brand"}>
          <span className={"brand-badge"}>
            <img alt={""} aria-hidden={"true"} src={"/ui/assets/uhs-emblem.png"} />
          </span>
          <span>
            {"UHS · Thi LAN"}
          </span>
        </div>
        {"\n            "}
        <section aria-labelledby={"entry-heading"} className={"lan-entry"} id={"lan-entry"}>
          {"\n                "}
          <div className={"lan-entry-topbar"}>
            <span className={"auth-chip"}>
              {"CỔNG THI TRÊN MẠNG LAN"}
            </span>
            {"\n                    "}
            <button className={"btn secondary"} data-entry-action={"global"} type={"button"}>
              {"Đăng nhập với vai trò\n                        khác"}
            </button>
            {"\n                "}
          </div>
          {"\n                "}
          <div id={"entry-lobby"}>
            {"\n                    "}
            <h2 id={"entry-heading"}>
              {"Chọn phòng thi"}
            </h2>
            {"\n                    "}
            <p className={"lan-entry-intro"}>
              {"Chọn phòng được phân công để tiếp tục."}
            </p>
            {"\n                    "}
            <div aria-label={"Năm phòng thi"} className={"lan-room-grid"} id={"public-room-list"} />
            {"\n                "}
          </div>
          {"\n                "}
          <div className={"hidden"} id={"entry-room-roles"}>
            {"\n                    "}
            <button className={"lan-entry-back"} data-entry-action={"back-room"} type={"button"}>
              {"← Danh sách\n                        phòng"}
            </button>
            {"\n                    "}
            <span className={"lan-entry-kicker"}>
              {"PHÒNG ĐÃ CHỌN"}
            </span>
            {"\n                    "}
            <h2 id={"entry-room-title"}>
              {"Chọn vai trò"}
            </h2>
            {"\n                    "}
            <p className={"lan-entry-intro"} id={"entry-room-summary"} />
            {"\n                    "}
            <div className={"lan-role-grid"}>
              {"\n                        "}
              <button className={"lan-choice-card"} data-entry-action={"proctor"} type={"button"}>
                <span className={"lan-choice-icon"} aria-hidden={"true"}>
                  {"G"}
                </span>
                <strong>
                  {"Giảng\n                                viên"}
                </strong>
                <small>
                  {"Đăng nhập để giám sát phòng thi"}
                </small>
              </button>
              {"\n                        "}
              <button className={"lan-choice-card"} data-entry-action={"student"} type={"button"}>
                <span className={"lan-choice-icon"} aria-hidden={"true"}>
                  {"S"}
                </span>
                <strong>
                  {"Sinh viên"}
                </strong>
                <small>
                  {"Đăng\n                                nhập để vào làm bài"}
                </small>
              </button>
              {"\n                    "}
            </div>
            {"\n                "}
          </div>
          {"\n                "}
          <div className={"hidden"} id={"entry-global-roles"}>
            {"\n                    "}
            <button className={"lan-entry-back"} data-entry-action={"back-lobby"} type={"button"}>
              {"← Danh sách\n                        phòng"}
            </button>
            {"\n                    "}
            <span className={"lan-entry-kicker"}>
              {"TRUY CẬP HỆ THỐNG"}
            </span>
            {"\n                    "}
            <h2>
              {"Chọn vai trò đăng nhập"}
            </h2>
            {"\n                    "}
            <p className={"lan-entry-intro"}>
              {"Chọn tài khoản quản lý được cấp cho bạn."}
            </p>
            {"\n                    "}
            <div className={"lan-role-grid"}>
              {"\n                        "}
              <button className={"lan-choice-card"} data-entry-action={"admin"} type={"button"}>
                <span className={"lan-choice-icon"} aria-hidden={"true"}>
                  {"A"}
                </span>
                <strong>
                  {"Admin"}
                </strong>
                <small>
                  {"Đăng ký\n                                key kỳ thi và quản trị thiết bị"}
                </small>
              </button>
              {"\n                        "}
              <button className={"lan-choice-card"} data-entry-action={"chair"} type={"button"}>
                <span className={"lan-choice-icon"} aria-hidden={"true"}>
                  {"C"}
                </span>
                <strong>
                  {"Chủ tịch"}
                </strong>
                <small>
                  {"Theo\n                                dõi và điều hành kỳ thi"}
                </small>
              </button>
              {"\n                    "}
            </div>
            {"\n                "}
          </div>
          {"\n            "}
        </section>
        {"\n            "}
        <form aria-describedby={"room-auth-error"} autoComplete={"on"} className={"auth-card lan-login-card"} id={"room-login"}>
          {"\n                "}
          <span className={"auth-chip"}>
            {"CỔNG THI TRÊN MẠNG LAN"}
          </span>
          {"\n                "}
          <button className={"lan-entry-back"} data-entry-action={"back-login"} type={"button"}>
            {"← Quay lại chọn vai\n                    trò"}
          </button>
          {"\n                "}
          <h2 id={"room-auth-title"}>
            {"Đăng nhập phòng thi"}
          </h2>
          {"\n                "}
          <div className={"field"}>
            <label htmlFor={"room-login-code"}>
              {"Mã đăng nhập"}
            </label>
            <input autoComplete={"username"} autoFocus={true} id={"room-login-code"} maxLength={50} name={"code"} placeholder={"Nhập mã được cấp"} required={true} />
          </div>
          {"\n                "}
          <div className={"field"}>
            <label htmlFor={"room-login-pin"}>
              {"Mật khẩu / PIN"}
            </label>
            {"\n                    "}
            <div className={"lan-password-field"}>
              <input autoComplete={"current-password"} id={"room-login-pin"} maxLength={200} name={"pin"} placeholder={"Nhập mã truy cập"} required={true} type={"password"} />
              <button aria-label={"Hiện mã truy cập"} aria-pressed={"false"} className={"lan-pin-toggle"} id={"toggle-pin"} type={"button"}>
                {"Hiện"}
              </button>
            </div>
            {"\n                "}
          </div>
          {"\n                "}
          <div className={"field hidden"}>
            <label htmlFor={"room-login-role"}>
              {"Role"}
            </label>
            <select id={"room-login-role"} name={"role"}>
              {"\n                        "}
              <option value={"STUDENT"}>
                {"Student"}
              </option>
              {"\n                        "}
              <option value={"PROCTOR"}>
                {"Proctor"}
              </option>
              {"\n                        "}
              <option value={"CHAIR"}>
                {"Chair"}
              </option>
              {"\n                        "}
              <option value={"ADMIN"}>
                {"Admin"}
              </option>
              {"\n                    "}
            </select>
          </div>
          {"\n                "}
          <p aria-live={"polite"} className={"auth-error hidden"} id={"room-auth-error"} role={"alert"} />
          {"\n                "}
          <button className={"btn lan-login-submit"} type={"submit"}>
            <span>
              {"Vào hệ thống"}
            </span>
            <svg aria-hidden={"true"} className={"icon"}>
              {"\n                        "}
              <use href={"/icons.svg#arrow"} />
              {"\n                    "}
            </svg>
          </button>
          {"\n                "}
          <div className={"lan-login-footer"}>
            <span className={"health-dot"} id={"login-card-dot"} />
            <span>
              {"Xác thực nội bộ\n                        · UHS · ĐHQG-HCM"}
            </span>
          </div>
          {"\n            "}
        </form>
        {"\n        "}
      </div>
      {"\n    "}
    </div>
  );
}

function LanAppShell() {
  return (
    <div className={"shell is-locked"} id={"app-shell"} inert={true}>
      {"\n        "}
      <aside id={"sidebar"}>
        {"\n            "}
        <div className={"brand"}>
          <span className={"brand-badge"}>
            <img alt={""} aria-hidden={"true"} src={"/ui/assets/uhs-emblem.png"} />
          </span>
          <span className={"brand-copy"}>
            <span id={"role-brand"}>
              {"Thi\n                        LAN"}
            </span>
            <span className={"subtitle"}>
              {"UHS · ĐHQG-HCM"}
            </span>
          </span>
        </div>
        {"\n            "}
        <div className={"nav-kicker"}>
          {"CHỨC NĂNG"}
        </div>
        {"\n            "}
        <nav aria-label={"Điều hướng ứng dụng"} id={"role-nav"} />
        {"\n            "}
        <div className={"sidebar-foot"}>
          <span className={"health-dot"} id={"connection-dot"} />
          <span id={"connection-state"}>
            {"Máy chủ Thi LAN"}
          </span>
        </div>
        {"\n        "}
      </aside>
      <button aria-label={"Đóng menu"} className={"sidebar-scrim"} id={"sidebar-scrim"} type={"button"} />
      {"\n        "}
      <main>
        {"\n            "}
        <header className={"topbar"}>
          {"\n                "}
          <div style={{"display": "flex", "alignItems": "center", "gap": "13px"}}>
            <button aria-expanded={"false"} aria-label={"Mở menu"} className={"menu-toggle"} id={"sidebar-toggle"} type={"button"}>
              <svg aria-hidden={"true"} className={"icon"}>
                {"\n                            "}
                <use href={"/icons.svg#menu"} />
                {"\n                        "}
              </svg>
            </button>
            {"\n                    "}
            <div>
              {"\n                        "}
              <div className={"eyebrow"}>
                <span className={"dot"} />
                <span id={"room-headline"}>
                  {"UHS / PHÒNG THI\n                                LAN"}
                </span>
              </div>
              {"\n                        "}
              <h1 id={"headline"}>
                {"Phòng thi"}
              </h1>
              {"\n                    "}
            </div>
            {"\n                "}
          </div>
          {"\n                "}
          <div className={"header-actions"}>
            <span className={"user-chip hidden"} id={"active-role-badge"} aria-live={"polite"} />
            <button className={"btn secondary"} id={"refresh"} type={"button"}>
              <svg aria-hidden={"true"} className={"icon"}>
                {"\n                            "}
                <use href={"/icons.svg#refresh"} />
                {"\n                        "}
              </svg>
              {" Làm mới"}
            </button>
            <button aria-label={"Đăng xuất"} className={"btn secondary"} id={"switch-role"} type={"button"}>
              <svg aria-hidden={"true"} className={"icon"}>
                {"\n                            "}
                <use href={"/icons.svg#logout"} />
                {"\n                        "}
              </svg>
              {" Đăng xuất"}
            </button>
          </div>
          {"\n            "}
        </header>
        {"\n            "}
        <div className={"status hidden"} id={"notice"}>
          <span id={"notice-text"} />
          <button aria-label={"Đóng thông báo"} className={"notice-dismiss hidden"} id={"notice-dismiss"} type={"button"}>
            {"×"}
          </button>
        </div>
        {"\n            "}
        <LanPageStudent />
        {"\n            "}
        <LanPageExam />
        {"\n            "}
        <LanPageIncidents />
        {"\n            "}
        <LanPageTimeline />
        {"\n            "}
        <LanPageMonitor />
        {"\n            "}
        <LanPageIncidentActions />
        {"\n            "}
        <LanPageAdmin />
        {"\n            "}
        <LanPageAdminDevices />
        {"\n            "}
        <LanPageAdminNotices />
        {"\n            "}
        <div aria-live={"assertive"} className={"urgent-incident-toast hidden"} id={"urgent-incident-toast"} role={"alert"}>
          {"\n            "}
        </div>
        {"\n            "}
        <LanPageResults />
        {"\n            "}
        <LanIncidentDetailDialog />
        {"\n            "}
        <LanPageHelp />
        {"\n        "}
      </main>
      {"\n    "}
    </div>
  );
}

function LanPageStudent() {
  return (
    <section data-page={"student"}>
      {"\n                "}
      <div className={"panel lan-student-launch"}>
        {"\n                    "}
        <div className={"panel-title-row"}>
          {"\n                        "}
          <div>
            <span className={"lan-section-kicker"}>
              {"BÀI THI"}
            </span>
            {"\n                            "}
            <h2>
              {"Kỳ thi của bạn"}
            </h2>
            {"\n                        "}
          </div>
          <button className={"btn"} id={"load-attempt"} type={"button"}>
            <svg aria-hidden={"true"} className={"icon"}>
              {"\n                                "}
              <use href={"/icons.svg#refresh"} />
              {"\n                            "}
            </svg>
            {" Vào bài thi"}
          </button>
          {"\n                    "}
        </div>
        {"\n                    "}
        <div className={"student-name-label"} id={"student-name"} />
        {"\n                    "}
        <div className={"lan-muted-row"} id={"student-exam-status"}>
          {"Đang chờ trạng thái phiên thi."}
        </div>
        {"\n                    "}
        <div aria-live={"off"} className={"lan-elapsed hidden"} id={"student-elapsed"} />
        {"\n                "}
      </div>
      {"\n                "}
      <div className={"panel lan-student-incident-panel"}>
        {"\n                    "}
        <div className={"panel-title-row"}>
          {"\n                        "}
          <div>
            {"\n                            "}
            <h2>
              {"Danh sách sự cố"}
            </h2>
            {"\n                        "}
          </div>
          <span className={"incident-report-state"} hidden={true} id={"student-report-availability"}>
            {"Chưa mở\n                            ca"}
          </span>
          {"\n                    "}
        </div>
        {"\n                    "}
        <form hidden={true} id={"student-incident-form"}>
          {"\n                        "}
          <div className={"fields qa-hidden"} hidden={true}>
            {"\n                            "}
            <div className={"field"}>
              <label htmlFor={"student-incident-category"}>
                {"Loại sự cố"}
              </label>
              <select id={"student-incident-category"} name={"category"}>
                {"\n                                    "}
                <option value={"Thiết bị"}>
                  {"Thiết bị"}
                </option>
                {"\n                                    "}
                <option value={"Mạng"}>
                  {"Mạng"}
                </option>
                {"\n                                    "}
                <option value={"Bài thi"}>
                  {"Bài thi"}
                </option>
                {"\n                                    "}
                <option value={"Khác"}>
                  {"Khác"}
                </option>
                {"\n                                "}
              </select>
            </div>
            {"\n                        "}
          </div>
          {"\n                        "}
          <div className={"field qa-hidden"} hidden={true}>
            <label htmlFor={"student-incident-message"}>
              {"Nội dung sự\n                                cố"}
            </label>
            <textarea id={"student-incident-message"} maxLength={1000} minLength={8} name={"message"} placeholder={"Mô tả sự cố đang gặp..."} />
          </div>
          {"\n                        "}
          <div className={"actions"}>
            <button className={"btn"} id={"student-report-submit"} type={"submit"}>
              {"Báo sự\n                                cố"}
            </button>
          </div>
          {"\n                    "}
        </form>
        {"\n                    "}
        <h3 className={"incident-subheading"}>
          {"Sự cố liên quan đến bạn"}
        </h3>
        {"\n                    "}
        <div aria-live={"polite"} className={"incident-mini-list"} id={"student-incident-list"} />
        {"\n                "}
      </div>
      {"\n            "}
    </section>
  );
}

function LanPageExam() {
  return (
    <section className={"hidden"} data-page={"exam"}>
      {"\n                "}
      <div className={"panel hidden"} id={"student-exam"}>
        {"\n                    "}
        <div style={{"display": "flex", "justifyContent": "space-between", "gap": "10px", "alignItems": "center"}}>
          {"\n                        "}
          <h2 id={"exam-title"}>
            {"Bài thi"}
          </h2>
          <span className={"tag"} id={"exam-deadline"} />
          <span aria-live={"off"} className={"lan-exam-timer"} id={"exam-countdown"}>
            {"—"}
          </span>
          {"\n                    "}
        </div>
        {"\n                    "}
        <p className={"status hidden"} id={"exam-time-warning"} role={"status"} />
        {"\n                    "}
        <div className={"lan-student-exam-layout"}>
          {"\n                        "}
          <aside className={"lan-student-question-map"}>
            {"\n                            "}
            <h3>
              {"Bảng câu hỏi"}
            </h3>
            {"\n                            "}
            <div id={"student-answer-count"}>
              {"0 câu đã trả lời"}
            </div>
            {"\n                            "}
            <div id={"student-question-grid"} />
            {"\n                        "}
          </aside>
          {"\n                        "}
          <div className={"lan-student-question-work"}>
            {"\n                            "}
            <div data-question-media-settings="lan" />
            <div id={"questions"} />
            {"\n                            "}
            <div aria-label={"Chuyển câu hỏi"} className={"lan-exam-nav"} role={"group"}>
              <button className={"btn secondary"} id={"question-prev"} type={"button"}>
                {"Câu trước"}
              </button>
              <strong id={"question-position"}>
                {"Câu 1/1"}
              </strong>
              <button className={"btn secondary"} id={"question-next"} type={"button"}>
                {"Câu sau"}
              </button>
            </div>
            {"\n                        "}
          </div>
          {"\n                    "}
        </div>
        {"\n                    "}
        <div className={"actions exam-submit-actions"}>
          <button className={"btn secondary"} id={"exam-report-incident"} type={"button"}>
            {"Báo sự cố"}
          </button>
          <button className={"btn"} id={"submit-exam"}>
            {"Nộp bài"}
          </button>
        </div>
        {"\n                "}
      </div>
      {"\n            "}
    </section>
  );
}

function LanPageIncidents() {
  return (
    <section className={"hidden"} data-page={"incidents"}>
      {"\n                "}
      <div className={"panel incident-board"}>
        {"\n                    "}
        <div className={"panel-title-row"}>
          {"\n                        "}
          <div>
            {"\n                            "}
            <h2>
              {"Sự cố phòng thi"}
            </h2>
            {"\n                        "}
          </div>
          {"\n                        "}
          <div className={"incident-board-tools"}>
            <label className={"sr-only"} htmlFor={"incident-filter"}>
              {"Lọc trạng thái sự\n                                cố"}
            </label>
            <select id={"incident-filter"}>
              {"\n                                "}
              <option value={"ALL"}>
                {"Tất cả"}
              </option>
              {"\n                                "}
              <option value={"NEW"}>
                {"Chưa tiếp nhận"}
              </option>
              {"\n                                "}
              <option value={"ACKNOWLEDGED"}>
                {"Đang xử lý"}
              </option>
              {"\n                                "}
              <option value={"RESOLVED"}>
                {"Đã xử lý"}
              </option>
              {"\n                            "}
            </select>
            <button className={"btn secondary"} id={"incidents-refresh"} type={"button"}>
              <svg aria-hidden={"true"} className={"icon"}>
                {"\n                                    "}
                <use href={"/icons.svg#refresh"} />
                {"\n                                "}
              </svg>
              {" Làm mới"}
            </button>
          </div>
          {"\n                    "}
        </div>
        {"\n                    "}
        <div className={"incident-summary"} id={"incident-summary"} />
        {"\n                    "}
        <div aria-live={"polite"} className={"incident-list"} id={"incident-list"} />
        {"\n                    "}
        <section id={"incident-inline"} className={"incident-inline hidden"} aria-label={"Chi tiết sự cố"} />
        {"\n                "}
      </div>
      {"\n            "}
    </section>
  );
}

function LanPageTimeline() {
  return (
    <section className={"hidden"} data-page={"timeline"}>
      {"\n                "}
      <div className={"panel"}>
        {"\n                    "}
        <h2>
          {"Nhật ký sự cố và quyết định"}
        </h2>
        {"\n                    "}
        <div id={"audit-log"} />
        {"\n                "}
      </div>
      {"\n            "}
    </section>
  );
}

function LanPageMonitor() {
  return (
    <section className={"hidden"} data-page={"monitor"}>
      {"\n                "}
      <div className={"panel"}>
        {"\n                    "}
        <div className={"panel-title-row"}>
          {"\n                        "}
          <div>
            <span className={"lan-section-kicker"}>
              {"GIÁM SÁT PHÒNG THI"}
            </span>
            {"\n                            "}
            <h2>
              {"Theo dõi sinh viên"}
            </h2>
            {"\n                        "}
          </div>
          <button className={"btn hidden"} id={"room-start"} type={"button"}>
            {"Mở phòng thi"}
          </button>
          {"\n                    "}
        </div>
        {"\n                    "}
        <div className={"fields"}>
          {"\n                        "}
          <div className={"field"}>
            <label htmlFor={"monitor-search"}>
              {"Tìm sinh viên"}
            </label>
            <input id={"monitor-search"} placeholder={"MSSV, họ tên..."} type={"search"} />
          </div>
          {"\n                        "}
          <div className={"field"}>
            <label htmlFor={"monitor-sort"}>
              {"Sắp xếp sinh viên"}
            </label>
            <select id={"monitor-sort"}>
              {"\n                                "}
              <option value={"code"}>
                {"MSSV"}
              </option>
              {"\n                                "}
              <option value={"name"}>
                {"Họ tên"}
              </option>
              {"\n                                "}
              <option value={"status"}>
                {"Trạng thái bài thi"}
              </option>
              {"\n                                "}
              <option value={"connection"}>
                {"Kết nối"}
              </option>
              {"\n                                "}
              <option value={"answered"}>
                {"Số câu đã làm"}
              </option>
              {"\n                                "}
              <option value={"visibility"}>
                {"Số lần chuyển hiển thị"}
              </option>
              {"\n                            "}
            </select>
          </div>
          {"\n                    "}
        </div>
        {"\n                    "}
        <button
          aria-controls={"chair-proctor-credentials-panel"}
          aria-expanded={"false"}
          className={"btn secondary lan-credential-toggle hidden"}
          id={"chair-proctor-pins-toggle"}
          type={"button"}
        >
          {"Danh sách PIN giám thị đã cấp cho kỳ thi này"}
        </button>
        <section aria-label={"PIN giám thị của kỳ thi"} className={"lan-credential-panel hidden"} id={"chair-proctor-credentials-panel"}>
          <div className={"lan-credential-panel-actions"}>
            <strong>PIN giám thị · Kỳ thi của Chủ tịch</strong>
            <div className={"lan-credential-panel-buttons"}>
              <button className={"btn secondary"} id={"download-proctor-pins"} type={"button"}>
                {"Tải xuống PIN"}
              </button>
              <button className={"btn secondary"} id={"refresh-proctor-pins"} type={"button"}>
                {"Tải lại PIN giám thị"}
              </button>
            </div>
          </div>
          <div aria-live={"polite"} id={"chair-proctor-credentials"}>
            <p className={"lan-credential-placeholder"}>PIN được lưu an toàn và có thể xem lại bất cứ lúc nào theo quyền truy cập.</p>
          </div>
        </section>
        {"\n                    "}
        <div id={"monitor-room"} />
        {"\n                "}
      </div>
      {"\n            "}
    </section>
  );
}

function LanPageIncidentActions() {
  return (
    <section className={"hidden"} data-page={"incident-actions"}>
      {"\n                "}
      <div className={"panel qa-hidden"}>
        {"\n                    "}
        <h2>
          {"Điều chỉnh thời gian"}
        </h2>
        {"\n                    "}
        <form id={"extend-form"}>
          {"\n                        "}
          <div className={"fields"}>
            {"\n                            "}
            <div className={"field"}>
              <label>
                {"Mã sinh viên"}
              </label>
              <input name={"studentCode"} placeholder={"SV001"} required={true} />
            </div>
            {"\n                            "}
            <div className={"field"}>
              <label>
                {"Gia hạn (phút)"}
              </label>
              <input max={"60"} min={"1"} name={"minutes"} required={true} type={"number"} defaultValue={"5"} />
            </div>
            {"\n                        "}
          </div>
          {"\n                        "}
          <div className={"field"}>
            <label>
              {"Lý do"}
            </label>
            <textarea name={"reason"} required={true} />
          </div>
          {"\n                        "}
          <div className={"actions"}>
            <button className={"btn"}>
              {"Xác nhận cộng giờ"}
            </button>
          </div>
          {"\n                    "}
        </form>
        {"\n                "}
      </div>
      {"\n                "}
      <div className={"panel"}>
        {"\n                    "}
        <details className={"editor-fold"} open={true}>
          {"\n                        "}
          <summary>
            {"\n                            "}
            <h2>
              {"Sự cố - Sinh viên"}
            </h2>
            {"\n                        "}
          </summary>
          {"\n                        "}
          <form id={"incident-form"}>
            {"\n                            "}
            <div className={"field"}>
              <label>
                {"Mã sinh viên"}
              </label>
              <input list={"incident-student-options"} name={"studentCode"} placeholder={"SV001"} required={true} />
            </div>
            {"\n                            "}
            <div className={"lan-detail-metrics"} id={"incident-student-info"} />
            {"\n                            "}
            <div className={"fields"}>
              {"\n                                "}
              <div className={"field"}>
                <label>
                  {"Loại sự cố"}
                </label>
                <select name={"category"}>
                  {"\n                                        "}
                  <option>
                    {"Thiết bị"}
                  </option>
                  {"\n                                        "}
                  <option>
                    {"Mạng"}
                  </option>
                  {"\n                                        "}
                  <option>
                    {"Mất kết nối"}
                  </option>
                  {"\n                                        "}
                  <option>
                    {"Bài thi"}
                  </option>
                  {"\n                                        "}
                  <option>
                    {"Thời gian"}
                  </option>
                  {"\n                                        "}
                  <option>
                    {"Sức khỏe"}
                  </option>
                  {"\n                                        "}
                  <option>
                    {"Vi phạm quy chế"}
                  </option>
                  {"\n                                        "}
                  <option>
                    {"Nhắc nhở"}
                  </option>
                  {"\n                                        "}
                  <option>
                    {"Cảnh cáo"}
                  </option>
                  {"\n                                        "}
                  <option>
                    {"Khác"}
                  </option>
                  {"\n                                    "}
                </select>
              </div>
              <datalist id={"incident-student-options"} />
              {"\n                                "}
              <div className={"field"}>
                <label>
                  {"Minh chứng (tối đa 5 ảnh/PDF/TXT/Word, tổng 2\n                                        MB)"}
                </label>
                <input accept={".png,.jpg,.jpeg,.pdf,.txt,.docx"} id={"incident-file"} multiple={true} type={"file"} />
              </div>
              {"\n                            "}
            </div>
            {"\n                            "}
            <div className={"field"}>
              <label>
                {"Nội dung"}
              </label>
              <textarea name={"message"} required={true} />
              {"\n                            "}
            </div>
            {"\n                            "}
            <div className={"field"}>
              <label htmlFor={"incident-decision"}>
                {"Hướng giải quyết"}
              </label>
              <select id={"incident-decision"}>
                {"\n                                    "}
                <option value={"record"}>
                  {"Chỉ ghi nhận"}
                </option>
                {"\n                                    "}
                <option value={"extend"}>
                  {"Cộng giờ"}
                </option>
                {"\n                                    "}
                <option value={"disqualify"}>
                  {"Đình chỉ"}
                </option>
                {"\n                                    "}
                <option value={"release"}>
                  {"Thu hồi phiên"}
                </option>
                {"\n                                "}
              </select>
            </div>
            {"\n                            "}
            <div className={"field hidden"} id={"incident-extra-time"}>
              <label htmlFor={"incident-extra-minutes"}>
                {"Số\n                                    phút cộng"}
              </label>
              <input id={"incident-extra-minutes"} max={"60"} min={"1"} type={"number"} defaultValue={"5"} />
            </div>
            {"\n                            "}
            <div className={"actions"}>
              <button className={"btn"}>
                {"Ghi nhận sự cố"}
              </button>
            </div>
            {"\n                        "}
          </form>
          {"\n                    "}
        </details>
        {"\n                "}
      </div>
      {"\n                "}
      <div className={"panel"}>
        {"\n                    "}
        <h2>
          {"Quyết định toàn phòng"}
        </h2>
        {"\n                    "}
        <div className={"fields"}>
          {"\n                        "}
          <div className={"field"}>
            <label htmlFor={"room-decision-category"}>
              {"Loại sự cố"}
            </label>
            <select id={"room-decision-category"}>
              {"\n                                "}
              <option>
                {"Thiết bị"}
              </option>
              {"\n                                "}
              <option>
                {"Mạng"}
              </option>
              {"\n                                "}
              <option>
                {"Thời gian"}
              </option>
              {"\n                                "}
              <option>
                {"Vi phạm quy chế"}
              </option>
              {"\n                                "}
              <option>
                {"Khác"}
              </option>
              {"\n                            "}
            </select>
          </div>
          {"\n                        "}
          <div className={"field"}>
            <label htmlFor={"room-decision-kind"}>
              {"Hướng giải quyết"}
            </label>
            <select id={"room-decision-kind"}>
              {"\n                                "}
              <option value={"extend"}>
                {"Cộng giờ toàn phòng"}
              </option>
              {"\n                                "}
              <option value={"stop"}>
                {"Buộc kết thúc ca thi"}
              </option>
              {"\n                            "}
            </select>
          </div>
          {"\n                    "}
        </div>
        {"\n                    "}
        <form id={"extend-room-form"}>
          {"\n                        "}
          <div className={"fields"}>
            {"\n                            "}
            <div className={"field"}>
              <label>
                {"Số phút cộng cho tất cả sinh viên còn thi"}
              </label>
              <input max={"60"} min={"1"} name={"minutes"} required={true} type={"number"} defaultValue={"5"} />
            </div>
            {"\n                        "}
          </div>
          <label>
            {"Lý do"}
          </label>
          <textarea minLength={8} name={"reason"} required={true} />
          <button className={"btn"} type={"submit"}>
            {"Cộng giờ toàn phòng"}
          </button>
          {"\n                    "}
        </form>
        {"\n                    "}
        <div id={"room-stop-fields"} className={"hidden"}>
          {"\n                        "}
          <h3>
            {"Buộc kết thúc ca thi"}
          </h3>
          <label>
            {"Lý do quyết định"}
          </label>
          <textarea id={"force-stop-reason"} minLength={8} />
          <label>
            {"Mã xác nhận STOP_MÃ_PHÒNG"}
          </label>
          <input id={"force-stop-confirm"} />
          <button className={"btn danger"} id={"force-stop"} type={"button"}>
            {"Ngừng thi\n                            toàn phòng"}
          </button>
          {"\n                    "}
        </div>
        {"\n                "}
      </div>
      {"\n                "}
      <div className={"panel"}>
        {"\n                    "}
        <details>
          {"\n                        "}
          <summary>
            {"Trợ giúp xử lý sự cố"}
          </summary>
          {"\n                        "}
          <p>
            {"Chọn sinh viên, ghi nhận sự cố và minh chứng. Cộng giờ hoặc đình chỉ cần xác nhận; quyết định\n                            toàn phòng ảnh hưởng đến tất cả sinh viên đang thi."}
          </p>
          {"\n                    "}
        </details>
        {"\n                "}
      </div>
      {"\n            "}
    </section>
  );
}

function LanPageAdmin() {
  return (
    <section className={"hidden"} data-page={"admin"}>
      {"\n                "}
      <div className={"panel"}>
        {"\n                    "}
        <h2>
          {"Đăng ký key kỳ thi"}
        </h2>
        {"\n                    "}
        <p>
          {"Nhập file .key mã hóa do Khảo thí cấp để đăng ký kỳ thi và tạo tài khoản Chủ tịch. Admin không\n                        nhập gói đề thi."}
        </p>
        {"\n                    "}
        <div className={"field"}>
          <label htmlFor={"campaign-key-file"}>
            {"Key kỳ thi (.key)"}
          </label>
          <input id={"campaign-key-file"} type={"file"} accept={".key"} />
        </div>
        {"\n                    "}
        <div className={"actions"}>
          <button className={"btn"} id={"register-campaign-key"} type={"button"}>
            {"Đăng ký key và cấp\n                            tài khoản Chủ tịch"}
          </button>
        </div>
        {"\n                    "}
        <section aria-label={"Các kỳ thi đã đăng ký và PIN Chủ tịch"} className={"lan-credential-panel"}>
          <div className={"lan-credential-panel-actions"}>
            <span>Các kỳ thi đã đăng ký · Có thể xem lại PIN Chủ tịch bất cứ lúc nào</span>
            <div className={"lan-credential-panel-buttons"}>
              <button className={"btn secondary"} id={"download-chair-pins"} type={"button"}>
                Tải xuống PIN Chủ tịch
              </button>
              <button className={"btn secondary"} id={"refresh-chair-pins"} type={"button"}>
                Tải lại danh sách PIN
              </button>
            </div>
          </div>
          <div aria-live={"polite"} id={"issued-role-credentials"}>
            <p className={"lan-credential-placeholder"}>Đăng nhập với vai trò Admin để xem các kỳ thi đã đăng ký và PIN Chủ tịch.</p>
          </div>
        </section>
        {"\n                "}
      </div>
      {"\n            "}
    </section>
  );
}

function LanPageAdminDevices() {
  return (
    <section className={"hidden"} data-page={"admin-devices"}>
      {"\n                "}
      <div className={"panel"}>
        {"\n                    "}
        <h2>
          {"Tổng quan ca thi và thiết bị"}
        </h2>
        {"\n                    "}
        <p>
          {"Thông tin theo dõi kỹ thuật, không có chức năng điều hành ca thi."}
        </p>
        {"\n                    "}
        <div id={"admin-devices-summary"} aria-live={"polite"}>
          {"Đang tải…"}
        </div>
        {"\n                "}
      </div>
      {"\n            "}
    </section>
  );
}

function LanPageAdminNotices() {
  return (
    <section className={"hidden"} data-page={"admin-notices"}>
      {"\n                "}
      <div className={"panel"}>
        {"\n                    "}
        <h2>
          {"Thông báo thiết bị từ Chủ tịch/Giám thị"}
        </h2>
        {"\n                    "}
        <p>
          {"Chỉ hiển thị các thông báo kỹ thuật được chuyển trực tiếp cho Admin."}
        </p>
        {"\n                    "}
        <div id={"admin-device-notices"} aria-live={"polite"}>
          {"Đang tải…"}
        </div>
        {"\n                "}
      </div>
      {"\n            "}
    </section>
  );
}

function LanPageResults() {
  return (
    <section className={"hidden"} data-page={"results"} />
  );
}

function LanIncidentDetailDialog() {
  return (
    <dialog aria-labelledby={"incident-detail-heading"} id={"incident-detail-dialog"}>
      {"\n                "}
      <div className={"incident-dialog-heading"}>
        {"\n                    "}
        <div>
          {"\n                        "}
          <h2 id={"incident-detail-heading"}>
            {"Sự cố phòng thi"}
          </h2>
          {"\n                    "}
        </div>
        <button aria-label={"Đóng chi tiết"} className={"btn secondary"} id={"incident-detail-close"} type={"button"}>
          {"Đóng"}
        </button>
        {"\n                "}
      </div>
      {"\n                "}
      <div id={"incident-details"} />
      {"\n                "}
      <div id={"incident-actions"} />
      {"\n            "}
    </dialog>
  );
}

function LanPageHelp() {
  return (
    <section className={"hidden"} data-page={"help"}>
      {"\n                "}
      <div className={"panel"}>
        {"\n                    "}
        <h2>
          {"Trợ giúp Thi LAN"}
        </h2>
        {"\n                    "}
        <p>
          {"Nhập gói thi, kiểm tra sinh viên, mở ca và theo dõi. Sự cố có thể ghi nhận từ trang điều hành.\n                        Chỉ xuất kết quả và đóng ca sau khi tất cả bài thi kết thúc."}
        </p>
        {"\n                "}
      </div>
      {"\n            "}
    </section>
  );
}

function LanLanImportPreview() {
  return (
    <dialog aria-labelledby={"lan-import-title"} className={"lan-preview-dialog"} id={"lan-import-preview"}>
      {"\n        "}
      <div className={"panel-title-row"}>
        {"\n            "}
        <h2 id={"lan-import-title"}>
          {"Xem trước gói thi"}
        </h2>
        <button className={"btn secondary"} id={"lan-import-cancel"} type={"button"}>
          {"Đóng"}
        </button>
        {"\n        "}
      </div>
      {"\n        "}
      <div id={"lan-import-summary"} />
      {"\n        "}
      <div className={"actions"}>
        <button className={"btn"} id={"lan-import-confirm"} type={"button"}>
          {"Nhập các gói vào danh sách\n                chờ"}
        </button>
        {"\n        "}
      </div>
      {"\n    "}
    </dialog>
  );
}

function LanLanStudentDetail() {
  return (
    <dialog aria-labelledby={"lan-student-detail-title"} className={"lan-preview-dialog"} id={"lan-student-detail"}>
      {"\n        "}
      <div className={"panel-title-row"}>
        {"\n            "}
        <h2 id={"lan-student-detail-title"}>
          {"Chi tiết sinh viên"}
        </h2>
        <button className={"btn secondary"} id={"lan-student-detail-close"} type={"button"}>
          {"Đóng"}
        </button>
        {"\n        "}
      </div>
      {"\n        "}
      <div id={"lan-student-detail-body"} />
      {"\n        "}
      <div className={"field"}>
        <label htmlFor={"lan-student-release-reason"}>
          {"Lý do thu hồi phiên đăng nhập (khi\n                cần)"}
        </label>
        <textarea id={"lan-student-release-reason"} placeholder={"Nêu lý do ít nhất 8 ký tự"} rows={2} />
      </div>
      <button className={"btn secondary"} id={"lan-student-release"} type={"button"}>
        {"Thu hồi\n            phiên đăng nhập sinh viên"}
      </button>
      {"\n    "}
    </dialog>
  );
}

export const LanPortal = memo(function LanPortal() {
  usePortalRuntime("thi");
  return (
    <>
      {"\n    "}
      <LanLoadingStrip />
      {"\n    "}
      <LanRoleGate />
      {"\n    "}
      <LanAppShell />
      {"\n    "}
      {"\n    "}
      <LanLanImportPreview />
      {"\n    "}
      <LanLanStudentDetail />
      {"\n"}
    </>
  );
});
