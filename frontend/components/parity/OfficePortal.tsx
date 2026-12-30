"use client";
// JSX transcription of the original UHS structure; preserve DOM IDs for the shared workflow runtime.
import { memo } from "react";
import { usePortalRuntime } from "./usePortalRuntime";

function OfficeLoadingStrip() {
  return (
    <div aria-label={"Đang xử lý dữ liệu"} className={"loading-strip hidden"} id={"loading-strip"} role={"progressbar"} />
  );
}

function OfficeAuthGate() {
  return (
    <div aria-labelledby={"auth-title"} className={"auth-gate auth-restoring"} id={"auth-gate"} role={"region"}>
      {"\n        "}
      <div className={"auth-showcase"}>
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
        <div className={"uhs-hero-content"}>
          <span className={"uhs-auth-eyebrow"}>
            {"NỀN TẢNG QUẢN LÝ KHẢO THÍ"}
          </span>
          {"\n                "}
          <h1>
            {"Quản lý khảo thí"}
            <br />
            <span>
              {"và tổ chức thi."}
            </span>
          </h1>
          {"\n                "}
          <p className={"uhs-hero-lead"}>
            {"Ngân hàng câu hỏi, ma trận đề, kỳ thi và kết quả được quản lý thống nhất."}
          </p>
          {"\n            "}
        </div>
        {"\n            "}
        <div className={"uhs-showcase-foot"}>
          {"Nền tảng nghiệp vụ · Bản thử nghiệm"}
        </div>
        {"\n        "}
      </div>
      {"\n        "}
      <div className={"auth-form-wrap"}>
        {"\n            "}
        <div aria-label={"UHS · Khảo thí"} className={"uhs-mobile-brand"}>
          <span className={"brand-badge"}>
            <img alt={""} aria-hidden={"true"} src={"/ui/assets/uhs-emblem.png"} />
          </span>
          <span>
            {"UHS · Khảo thí"}
            <small>
              {"Trường\n                        Đại học Khoa học Sức khỏe"}
            </small>
          </span>
        </div>
        {"\n            "}
        <form autoComplete={"off"} className={"auth-card"} id={"office-login"}>
          <span className={"auth-chip"}>
            {"CỔNG QUẢN TRỊ KHẢO\n                    THÍ"}
          </span>
          {"\n                "}
          <h2 id={"auth-title"}>
            {"Đăng nhập hệ thống"}
          </h2>
          {"\n                "}
          <p className={"uhs-card-intro"}>
            {"Dành cho cán bộ khảo thí được phân quyền."}
          </p>
          {"\n                "}
          <div className={"field"}>
            <label htmlFor={"office-user"}>
              {"Tên đăng nhập"}
            </label>
            <input aria-describedby={"auth-error"} autoComplete={"username"} id={"office-user"} name={"username"} required={true} type={"text"} defaultValue={"khaothi"} />
          </div>
          {"\n                "}
          <div className={"field"}>
            <label htmlFor={"office-password"}>
              {"Mật khẩu"}
            </label>
            <input aria-describedby={"auth-error"} autoComplete={"current-password"} id={"office-password"} name={"password"} placeholder={"Nhập mật khẩu"} required={true} type={"password"} />
          </div>
          {"\n                "}
          <button className={"btn"} id={"connect"} type={"button"}>
            {"Đăng nhập "}
            <svg aria-hidden={"true"} className={"icon"}>
              {"\n                        "}
              <use href={"/icons.svg#arrow"} />
              {"\n                    "}
            </svg>
          </button>
          {"\n                "}
          <p className={"auth-error hidden"} id={"auth-error"} role={"alert"} />
          {"\n                "}
          <div className={"uhs-login-footnote"}>
            {"Trường Đại học Khoa học Sức khỏe · ĐHQG-HCM"}
          </div>
          {"\n            "}
        </form>
        {"\n        "}
      </div>
      {"\n    "}
    </div>
  );
}

function OfficeAppShell() {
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
            {"Khảo thí"}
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
        <nav id={"nav"}>
          {"\n                "}
          <button aria-label={"Tổng quan"} className={"active"} data-view={"dashboard"}>
            <svg aria-hidden={"true"} className={"icon"}>
              {"\n                        "}
              <use href={"/icons.svg#layers"} />
              {"\n                    "}
            </svg>
            <span>
              {"Tổng quan"}
            </span>
          </button>
          <button aria-label={"Môn học & CĐR"} className={""} data-view={"subjects"}>
            <svg aria-hidden={"true"} className={"icon"}>
              {"\n                        "}
              <use href={"/icons.svg#book"} />
              {"\n                    "}
            </svg>
            <span>
              {"Môn học & CĐR"}
            </span>
          </button>
          <button aria-label={"Ngân hàng câu hỏi"} className={""} data-view={"questions"}>
            <svg aria-hidden={"true"} className={"icon"}>
              {"\n                        "}
              <use href={"/icons.svg#list"} />
              {"\n                    "}
            </svg>
            <span>
              {"Ngân hàng câu hỏi"}
            </span>
          </button>
          <button aria-label={"Ma trận đề thi"} data-view={"matrices"}>
            <svg aria-hidden={"true"} className={"icon"}>
              {"\n                        "}
              <use href={"/icons.svg#grid"} />
              {"\n                    "}
            </svg>
            <span>
              {"Ma trận đề thi"}
            </span>
          </button>
          <button aria-label={"Kỳ thi"} className={""} data-view={"campaigns"}>
            <svg aria-hidden={"true"} className={"icon"}>
              {"\n                        "}
              <use href={"/icons.svg#calendar"} />
              {"\n                    "}
            </svg>
            <span>
              {"Kỳ thi"}
            </span>
          </button>
          <button aria-label={"Soạn đề thi"} className={""} data-view={"papers"}>
            <svg aria-hidden={"true"} className={"icon"}>
              {"\n                        "}
              <use href={"/icons.svg#document"} />
              {"\n                    "}
            </svg>
            <span>
              {"Soạn đề thi"}
            </span>
          </button>
          <button aria-label={"Phân phòng"} className={""} data-view={"rooms"}>
            <svg aria-hidden={"true"} className={"icon"}>
              {"\n                        "}
              <use href={"/icons.svg#grid"} />
              {"\n                    "}
            </svg>
            <span>
              {"Phân phòng"}
            </span>
          </button>
          <button aria-label={"Gói thi"} className={""} data-view={"handoff"}>
            <svg aria-hidden={"true"} className={"icon"}>
              {"\n                        "}
              <use href={"/icons.svg#transfer"} />
              {"\n                    "}
            </svg>
            <span>
              {"Gói thi"}
            </span>
          </button>
          <button aria-label={"Kết quả thi"} className={""} data-view={"results"}>
            <svg aria-hidden={"true"} className={"icon"}>
              {"\n                        "}
              <use href={"/icons.svg#chart"} />
              {"\n                    "}
            </svg>
            <span>
              {"Kết quả thi"}
            </span>
          </button>
          <button aria-label={"Sự cố thi"} data-view={"incidents"} type={"button"}>
            <span aria-hidden={"true"}>
              {"⚑"}
            </span>
            <span>
              {"Sự cố thi"}
            </span>
          </button>
          {"\n                "}
          <button aria-label={"Trợ giúp"} data-view={"help"} type={"button"}>
            <svg aria-hidden={"true"} className={"icon"}>
              {"\n                        "}
              <use href={"/icons.svg#book"} />
              {"\n                    "}
            </svg>
            <span>
              {"Trợ giúp"}
            </span>
          </button>
          {"\n            "}
        </nav>
        {"\n            "}
        <div className={"sidebar-foot"}>
          <span className={"health-dot"} id={"connection-dot"} />
          <span id={"connection-state"}>
            {"Chưa kết nối"}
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
          <div className={"topbar-title"}>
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
                {" UHS / QUẢN LÝ KHẢO THÍ"}
              </div>
              {"\n                        "}
              <h1 id={"headline"}>
                {"Tổng quan"}
              </h1>
              {"\n                    "}
            </div>
            {"\n                "}
          </div>
          {"\n                "}
          <div className={"header-actions"}>
            <span aria-live={"polite"} className={"draft-indicator"} id={"draft-indicator"} title={"Bản nháp lưu trên máy chủ Khảo thí"}>
              {"Chưa có thay đổi"}
            </span>
            <span className={"user-chip"}>
              <svg aria-hidden={"true"} className={"icon"}>
                {"\n                            "}
                <use href={"/icons.svg#shield"} />
                {"\n                        "}
              </svg>
              {" Quản trị Khảo thí"}
            </span>
            <button className={"btn secondary"} id={"refresh"} type={"button"}>
              <svg aria-hidden={"true"} className={"icon"}>
                {"\n                            "}
                <use href={"/icons.svg#refresh"} />
                {"\n                        "}
              </svg>
              {" Làm mới"}
            </button>
            <button className={"btn secondary"} id={"office-logout"} type={"button"}>
              <svg aria-hidden={"true"} className={"icon"}>
                {"\n                            "}
                <use href={"/icons.svg#logout"} />
                {"\n                        "}
              </svg>
              {" Thoát"}
            </button>
          </div>
          {"\n            "}
        </header>
        {"\n            "}
        <div className={"status hidden"} id={"notice"} role={"status"}>
          <span id={"notice-text"} />
          <button aria-label={"Đóng thông báo"} className={"notice-dismiss hidden"} id={"notice-dismiss"} type={"button"}>
            {"×"}
          </button>
        </div>
        {"\n            "}
        <OfficePageDashboard />
        {"\n            "}
        <OfficePageSubjects />
        {"\n            "}
        <OfficePageMatrices />
        {"\n            "}
        <OfficePageQuestions />
        {"\n            "}
        <OfficePageCampaigns />
        {"\n            "}
        <OfficePagePapers />
        {"\n            "}
        <OfficePageRooms />
        {"\n            "}
        <OfficePageHandoff />
        {"\n            "}
        <OfficePageResults />
        {"\n            "}
        <OfficePageIncidents />
        {"\n            "}
        <OfficePageHelp />
        {"\n        "}
      </main>
      {"\n    "}
    </div>
  );
}

function OfficePageDashboard() {
  return (
    <section data-page={"dashboard"}>
      {"\n                "}
      <div className={"grid"} id={"stats"} />
      {"\n                "}
      <section className={"panel live-panel"}>
        {"\n                    "}
        <div className={"section-inline"}>
          {"\n                        "}
          <h2>
            {"Kỳ thi theo lịch"}
          </h2>
          <span className={"field-inline"} id={"dashboard-updated"} />
          {"\n                    "}
        </div>
        {"\n                    "}
        <div className={"live-campaigns"} id={"live-campaigns"} />
        {"\n                "}
      </section>
      {"\n                "}
      <div className={"insight-grid"}>
        {"\n                    "}
        <section className={"panel"}>
          {"\n                        "}
          <h2>
            {"Phân bố câu hỏi theo độ khó"}
          </h2>
          {"\n                        "}
          <div className={"chart-list"} id={"difficulty-chart"}>
            {"\n                            "}
            <div className={"chart-empty"}>
              {"Chưa có dữ liệu câu hỏi."}
            </div>
            {"\n                        "}
          </div>
          {"\n                    "}
        </section>
        {"\n                    "}
        <section className={"panel"}>
          {"\n                        "}
          <h2>
            {"Trạng thái đề thi"}
          </h2>
          {"\n                        "}
          <div className={"chart-list"} id={"paper-chart"}>
            {"\n                            "}
            <div className={"chart-empty"}>
              {"Chưa có dữ liệu đề thi."}
            </div>
            {"\n                        "}
          </div>
          {"\n                    "}
        </section>
        {"\n                    "}
        <section className={"panel"}>
          {"\n                        "}
          <h2>
            {"Câu hỏi theo môn"}
          </h2>
          {"\n                        "}
          <div className={"chart-list"} id={"subject-chart"} />
          {"\n                    "}
        </section>
        {"\n                    "}
        <section className={"panel"}>
          {"\n                        "}
          <h2>
            {"Tiến độ nhận kết quả"}
          </h2>
          {"\n                        "}
          <div className={"chart-list"} id={"result-progress"} />
          {"\n                    "}
        </section>
        {"\n                "}
      </div>
      {"\n                "}
      <div className={"panel"}>
        {"\n                    "}
        <h2>
          {"Kỳ thi gần đây"}
        </h2>
        {"\n                    "}
        <div id={"dash-campaigns"} />
        {"\n                "}
      </div>
      {"\n            "}
    </section>
  );
}

function OfficePageSubjects() {
  return (
    <section className={"hidden"} data-page={"subjects"}>
      {"\n                "}
      <div className={"panel"}>
        {"\n                    "}
        <div className={"actions qa-hidden"} hidden={true}>
          <button className={"btn secondary"} id={"subject-open-create"} type={"button"}>
            {"+ Tạo môn học mới"}
          </button>
        </div>
        {"\n                    "}
        <details className={"editor-fold"}>
          {"\n                        "}
          <summary className={"editor-summary"}>
            {"\n                            "}
            <h2 id={"subject-form-title"}>
              {"Tạo môn học"}
            </h2>
            <span className={"fold-hint"}>
              {"Thu gọn / mở rộng"}
            </span>
            {"\n                        "}
          </summary>
          {"\n                        "}
          <form id={"form-subject"}>
            {"\n                            "}
            <div className={"fields"}>
              {"\n                                "}
              <div className={"field"}>
                <label>
                  {"Mã môn"}
                </label>
                <input name={"code"} placeholder={"LTP"} required={true} />
              </div>
              {"\n                                "}
              <div className={"field"}>
                <label>
                  {"Tên môn"}
                </label>
                <input name={"name"} placeholder={"Kỹ thuật lập trình"} required={true} />
              </div>
              {"\n                            "}
            </div>
            {"\n                            "}
            <div className={"field subject-outcomes-field"}>
              {"\n                                "}
              <div className={"section-inline"}>
                {"\n                                    "}
                <h3>
                  {"Chuẩn đầu ra / Chương"}
                </h3>
                <button className={"btn secondary"} id={"subject-add-outcome"} type={"button"}>
                  {"+ Thêm dòng"}
                </button>
                {"\n                                "}
              </div>
              {"\n                                "}
              <div className={"outcome-header"}>
                <span>
                  {"Mã CĐR / Chương"}
                </span>
                <span>
                  {"Tên chuẩn đầu ra /\n                                        chương"}
                </span>
                <span />
              </div>
              {"\n                                "}
              <div className={"outcome-rows"} id={"subject-outcome-rows"} />
              {"\n                            "}
            </div>
            {"\n                            "}
            <div className={"actions"}>
              <button className={"btn"}>
                {"Lưu môn học"}
              </button>
              <button className={"btn secondary"} id={"subject-new"} type={"button"}>
                {"Tạo môn mới"}
              </button>
            </div>
            {"\n                        "}
          </form>
          {"\n                        "}
          <details className={"inline-subfold"}>
            {"\n                            "}
            <summary>
              {"Nhập môn học & CĐR từ Excel"}
            </summary>
            {"\n                            "}
            <div className={"subject-import-bar"}>
              <label htmlFor={"subject-import-file"}>
                {"Nhập Excel môn học &\n                                    CĐR"}
              </label>
              <input accept={".xlsx,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"} id={"subject-import-file"} multiple={true} type={"file"} />
              <button className={"btn"} id={"subject-import-preview"} type={"button"}>
                {"Kiểm tra các file"}
              </button>
            </div>
            {"\n                        "}
          </details>
          {"\n                    "}
        </details>
        {"\n                "}
      </div>
      {"\n                "}
      <div className={"panel"}>
        {"\n                    "}
        <div className={"panel-title-row"}>
          {"\n                        "}
          <h2>
            {"Danh sách môn học"}
          </h2>
          {"\n                        "}
          <div className={"actions compact-actions"}>
            <button className={"btn secondary"} id={"subject-template"} type={"button"}>
              {"Tải mẫu Excel"}
            </button>
            <button className={"btn secondary"} id={"subject-export"} type={"button"}>
              {"Xuất Excel"}
            </button>
          </div>
          {"\n                    "}
        </div>
        {"\n                    "}
        <div className={"field-note"}>
          {"Cột bắt buộc: Mã | Tên Môn | CDR | Tên CDR. File được kiểm tra toàn bộ trước\n                        khi nhập."}
        </div>
        {"\n                    "}
        <div className={"sort-toolbar"}>
          <label htmlFor={"sort-subjects"}>
            {"Sắp xếp môn học"}
          </label>
          <select aria-label={"Sắp xếp môn học"} data-sort-control={""} id={"sort-subjects"}>
            {"\n                            "}
            <option value={"new"}>
              {"Mới nhất trước"}
            </option>
            {"\n                            "}
            <option value={"old"}>
              {"Cũ nhất trước"}
            </option>
            {"\n                            "}
            <option value={"name"}>
              {"Tên / mã A–Z"}
            </option>
            {"\n                        "}
          </select>
          <input aria-label={"Tìm môn học"} id={"subject-search"} placeholder={"Tìm mã, tên môn"} type={"search"} />
          <select aria-label={"Trạng thái môn"} id={"subject-archive-filter"}>
            {"\n                            "}
            <option value={"ACTIVE"}>
              {"Đang sử dụng"}
            </option>
            {"\n                            "}
            <option value={"ARCHIVED"}>
              {"Đã lưu trữ"}
            </option>
            {"\n                        "}
          </select>
        </div>
        {"\n                    "}
        <div id={"list-subjects"} />
        {"\n                "}
      </div>
      {"\n            "}
    </section>
  );
}

function OfficePageMatrices() {
  return (
    <section className={"hidden"} data-page={"matrices"}>
      {"\n                "}
      <div className={"panel"}>
        {"\n                    "}
        <details className={"editor-fold"}>
          {"\n                        "}
          <summary className={"editor-summary"}>
            {"\n                            "}
            <h2 id={"matrix-form-title"}>
              {"Tạo ma trận đề"}
            </h2>
            <span className={"fold-hint"}>
              {"Thu gọn / mở\n                                rộng"}
            </span>
            {"\n                        "}
          </summary>
          {"\n                        "}
          <form id={"form-matrix"}>
            {"\n                            "}
            <div className={"fields matrix-meta-fields"}>
              {"\n                                "}
              <div className={"field matrix-subject-picker"}>
                <label htmlFor={"matrix-subject"}>
                  {"Môn\n                                        học"}
                </label>
                <select id={"matrix-subject"} />
              </div>
              {"\n                                "}
              <div className={"field matrix-barem-select"}>
                <label htmlFor={"matrix-barem"}>
                  {"Barem / mẫu phân bổ của\n                                        môn"}
                </label>
                <select id={"matrix-barem"}>
                  {"\n                                        "}
                  <option value={""}>
                    {"Tạo ma trận mới theo môn"}
                  </option>
                  {"\n                                    "}
                </select>
              </div>
              {"\n                                "}
              <div className={"field"}>
                <label htmlFor={"matrix-code"}>
                  {"Mã ma trận"}
                </label>
                <input id={"matrix-code"} maxLength={50} name={"code"} placeholder={"MT-LTP-01"} required={true} />
              </div>
              {"\n                                "}
              <div className={"field"}>
                <label htmlFor={"matrix-name"}>
                  {"Tên ma trận"}
                </label>
                <input id={"matrix-name"} maxLength={250} name={"name"} placeholder={"Kiểm tra cuối kỳ · Lập trình"} required={true} />
              </div>
              {"\n                            "}
            </div>
            {"\n                            "}
            <div className={"matrix-builder"}>
              {"\n                                "}
              <div className={"section-inline"}>
                {"\n                                    "}
                <h3>
                  {"Phân bổ theo CĐR × độ khó"}
                </h3>
                <span className={"field-inline"} id={"matrix-grid-count"}>
                  {"0 câu"}
                </span>
                {"\n                                "}
              </div>
              {"\n                                "}
              <div hidden={true} id={"matrix-outcome"} />
              <select hidden={true} id={"matrix-difficulty"} />
              <input hidden={true} id={"matrix-count"} type={"number"} defaultValue={"5"} />
              <button hidden={true} id={"matrix-add-row"} type={"button"} />
              {"\n                            "}
            </div>
            {"\n                            "}
            <div className={"tablewrap"} id={"matrix-edit-rows"} />
            {"\n                            "}
            <div aria-live={"polite"} className={"matrix-total"} id={"matrix-edit-total"}>
              {"0 câu"}
            </div>
            {"\n                            "}
            <div className={"actions align-end"}>
              <button className={"btn secondary"} id={"matrix-new"} type={"button"}>
                {"Hủy tạo ma trận"}
              </button>
              <button className={"btn"} type={"submit"}>
                {"Lưu ma trận\n                                    đề"}
              </button>
            </div>
            {"\n                        "}
          </form>
          {"\n                        "}
          <details className={"inline-subfold"}>
            {"\n                            "}
            <summary>
              {"Nhập ma trận bằng Excel"}
            </summary>
            {"\n                            "}
            <div className={"file-import-row"}>
              {"\n                                "}
              <div className={"file-import-heading"}>
                {"\n                                    "}
                <div>
                  {"\n                                        "}
                  <h3>
                    {"Nhập ma trận từ Excel"}
                  </h3>
                  {"\n                                    "}
                </div>
                <button className={"btn secondary"} id={"matrix-template-excel"} type={"button"}>
                  <span aria-hidden={"true"}>
                    {"↓"}
                  </span>
                  {" Tải mẫu nhập (.xlsx)"}
                </button>
                {"\n                                "}
              </div>
              {"\n                                "}
              <div className={"field"}>
                <label htmlFor={"matrix-import-excel"}>
                  {"Chọn tệp ma trận đã\n                                        điền"}
                </label>
                <input accept={".xlsx"} id={"matrix-import-excel"} multiple={true} type={"file"} />
              </div>
              {"\n                            "}
            </div>
            {"\n                        "}
          </details>
          {"\n                    "}
        </details>
        {"\n                "}
      </div>
      {"\n                "}
      <div className={"panel"}>
        {"\n                    "}
        <div className={"panel-title-row"}>
          {"\n                        "}
          <h2>
            {"Thư viện ma trận đề "}
            <span className={"tag"} id={"matrix-library-count"} />
          </h2>
          {"\n                        "}
          <div className={"actions"}>
            <button className={"btn secondary"} id={"matrix-export-excel"} title={"Tải toàn bộ ma trận đã lưu thành tệp Excel"} type={"button"}>
              <span aria-hidden={"true"}>
                {"↓"}
              </span>
              {" Xuất thư viện Excel"}
            </button>
          </div>
          {"\n                    "}
        </div>
        {"\n                    "}
        <div className={"fields"}>
          {"\n                        "}
          <div className={"field"}>
            <label htmlFor={"matrix-search"}>
              {"Tìm ma trận"}
            </label>
            <input id={"matrix-search"} placeholder={"Mã hoặc tên ma trận"} />
          </div>
          {"\n                        "}
          <div className={"field"}>
            <label htmlFor={"matrix-filter"}>
              {"Trạng thái"}
            </label>
            <select id={"matrix-filter"}>
              {"\n                                "}
              <option value={"ACTIVE"}>
                {"Đang sử dụng"}
              </option>
              {"\n                                "}
              <option value={"ALL"}>
                {"Tất cả"}
              </option>
              {"\n                                "}
              <option value={"ARCHIVED"}>
                {"Đã lưu trữ"}
              </option>
              {"\n                            "}
            </select>
          </div>
          {"\n                        "}
          <div className={"field"}>
            <label htmlFor={"matrix-subject-filter"}>
              {"Môn học"}
            </label>
            <select id={"matrix-subject-filter"}>
              {"\n                                "}
              <option value={"ALL"}>
                {"Tất cả môn"}
              </option>
              {"\n                            "}
            </select>
          </div>
          {"\n                    "}
        </div>
        {"\n                    "}
        <div className={"sort-toolbar"}>
          <label htmlFor={"sort-matrices"}>
            {"Sắp xếp ma trận"}
          </label>
          <select aria-label={"Sắp xếp ma trận"} data-sort-control={""} id={"sort-matrices"}>
            {"\n                            "}
            <option value={"new"}>
              {"Mới nhất trước"}
            </option>
            {"\n                            "}
            <option value={"old"}>
              {"Cũ nhất trước"}
            </option>
            {"\n                            "}
            <option value={"name"}>
              {"Tên / mã A–Z"}
            </option>
            {"\n                        "}
          </select>
        </div>
        {"\n                    "}
        <div id={"list-matrices"} />
        {"\n                "}
      </div>
      {"\n            "}
    </section>
  );
}

function OfficePageQuestions() {
  return (
    <section className={"hidden"} data-page={"questions"}>
      {"\n                "}
      <div className={"panel question-editor question-zone question-zone-create"}>
        {"\n                    "}
        <details className={"editor-fold question-create-fold"} id={"question-create-fold"}>
          {"\n                        "}
          <summary className={"editor-summary"}>
            <span>
              {"\n                                "}
              <h2 id={"question-form-title"}>
                {"Tạo câu hỏi trắc nghiệm"}
              </h2>
              {"\n                            "}
            </span>
            <span className={"fold-hint"}>
              {"Thu gọn / mở rộng"}
            </span>
          </summary>
          {"\n                        "}
          <form id={"form-question"}>
            {"\n                            "}
            <div className={"question-editor-section"}>
              {"\n                                "}
              <h3>
                {"01 · Phân loại câu hỏi"}
              </h3>
              {"\n                                "}
              <div className={"fields three-fields"}>
                {"\n                                    "}
                <div className={"field"}>
                  <label>
                    {"Môn học"}
                  </label>
                  <select id={"question-subject"} name={"subjectId"} required={true} />
                </div>
                {"\n                                    "}
                <div className={"field"}>
                  <label>
                    {"Chuẩn đầu ra"}
                  </label>
                  <select id={"question-outcome"} name={"outcomeCode"} required={true} />
                </div>
                {"\n                                    "}
                <div className={"field"}>
                  <label>
                    {"Độ khó"}
                  </label>
                  <select name={"difficulty"}>
                    {"\n                                            "}
                    <option>
                      {"1"}
                    </option>
                    {"\n                                            "}
                    <option>
                      {"2"}
                    </option>
                    {"\n                                            "}
                    <option>
                      {"3"}
                    </option>
                    {"\n                                            "}
                    <option>
                      {"4"}
                    </option>
                    {"\n                                            "}
                    <option>
                      {"5"}
                    </option>
                    {"\n                                            "}
                    <option>
                      {"6"}
                    </option>
                    {"\n                                        "}
                  </select>
                </div>
                {"\n                                "}
              </div>
              {"\n                                "}
              <div className={"question-editor-section"}>
                {"\n                                    "}
                <h3>
                  {"02 · Nội dung câu hỏi"}
                </h3>
                {"\n                                    "}
                <div className={"field"} style={{"marginTop": "12px"}}>
                  <label>
                    {"Nội dung câu hỏi"}
                  </label>
                  <textarea name={"stem"} required={true} />
                </div>
                {"\n                                    "}
                <div className={"field"}>
                  <label htmlFor={"question-attachments"}>
                    {"Ảnh câu hỏi (PNG, JPEG, GIF, WebP) hoặc PDF: tối đa 5 tệp, 3 MiB/tệp, tổng 5 MiB"}
                  </label>
                  <input accept={"image/png,image/jpeg,image/gif,image/webp,application/pdf"} id={"question-attachments"} multiple={true} type={"file"} />
                  <div data-question-media-editor="" />
                  <p className="field-note">Xóa ảnh cũ rồi chọn ảnh mới để thay thế. Ảnh mới chỉ được lưu khi bấm lưu câu hỏi.</p>
                </div>
                {"\n                                "}
              </div>
              {"\n                                "}
              <div className={"question-editor-section"}>
                {"\n                                    "}
                <h3>
                  {"03 · Phương án và đáp án đúng"}
                </h3>
                {"\n                                    "}
                <div className={"fields"}>
                  {"\n                                        "}
                  <div className={"field"}>
                    <label>
                      {"Phương án A"}
                    </label>
                    {"\n                                            "}
                    <div className={"choice-input-row"}>
                      <input name={"a"} required={true} />
                      <input aria-label={"Phương án A đúng"} defaultChecked={true} name={"uiCorrectIndex"} type={"radio"} defaultValue={"0"} />
                    </div>
                    {"\n                                        "}
                  </div>
                  {"\n                                        "}
                  <div className={"field"}>
                    <label>
                      {"Phương án B"}
                    </label>
                    {"\n                                            "}
                    <div className={"choice-input-row"}>
                      <input name={"b"} required={true} />
                      <input aria-label={"Phương án B đúng"} name={"uiCorrectIndex"} type={"radio"} defaultValue={"1"} />
                    </div>
                    {"\n                                        "}
                  </div>
                  {"\n                                        "}
                  <div className={"field"}>
                    <label>
                      {"Phương án C"}
                    </label>
                    {"\n                                            "}
                    <div className={"choice-input-row"}>
                      <input name={"c"} required={true} />
                      <input aria-label={"Phương án C đúng"} name={"uiCorrectIndex"} type={"radio"} defaultValue={"2"} />
                    </div>
                    {"\n                                        "}
                  </div>
                  {"\n                                        "}
                  <div className={"field"}>
                    <label>
                      {"Phương án D"}
                    </label>
                    {"\n                                            "}
                    <div className={"choice-input-row"}>
                      <input name={"d"} required={true} />
                      <input aria-label={"Phương án D đúng"} name={"uiCorrectIndex"} type={"radio"} defaultValue={"3"} />
                    </div>
                    {"\n                                        "}
                  </div>
                  {"\n                                        "}
                  <div className={"field qa-hidden"} hidden={true}>
                    <label>
                      {"Đáp án đúng"}
                    </label>
                    <select name={"correctIndex"}>
                      {"\n                                                "}
                      <option value={"0"}>
                        {"A"}
                      </option>
                      {"\n                                                "}
                      <option value={"1"}>
                        {"B"}
                      </option>
                      {"\n                                                "}
                      <option value={"2"}>
                        {"C"}
                      </option>
                      {"\n                                                "}
                      <option value={"3"}>
                        {"D"}
                      </option>
                      {"\n                                            "}
                    </select>
                  </div>
                  {"\n                                    "}
                </div>
                {"\n                                "}
              </div>
              {"\n                                "}
              <div className={"actions align-end"}>
                <button className={"btn secondary"} id={"cancel-question-edit"} type={"button"}>
                  {"Hủy tạo câu hỏi"}
                </button>
                <button className={"btn"} id={"question-save"} type={"submit"}>
                  {"Thêm câu hỏi"}
                </button>
              </div>
              {"\n                        "}
            </div>
            {"\n                        "}
          </form>
          {"\n                        "}
          <details className={"inline-subfold"} id={"question-import-fold"}>
            {"\n                            "}
            <summary>
              {"Nhập câu hỏi từ Excel / Word"}
            </summary>
            {"\n                            "}
            <div className={"question-zone-import"}>
              {"\n                                "}
              <h2>
                {"Nhập câu hỏi bằng Excel / Word"}
              </h2>
              {"\n                                "}
              <div className={"actions"}>
                <button className={"btn secondary"} id={"question-template-excel"} type={"button"}>
                  {"Tải mẫu Excel"}
                </button>
                <button className={"btn secondary"} id={"question-template-word"} type={"button"}>
                  {"Tải mẫu Word"}
                </button>
                <button className={"btn secondary"} id={"question-export-excel"} type={"button"}>
                  {"Xuất\n                                        Excel"}
                </button>
                <button className={"btn secondary"} id={"question-export-word"} type={"button"}>
                  {"Xuất Word"}
                </button>
              </div>
              {"\n                                "}
              <div className={"fields"}>
                {"\n                                    "}
                <div className={"field"}>
                  <label htmlFor={"question-import-subject"}>
                    {"Môn học cho Word (không bắt\n                                            buộc)"}
                  </label>
                  <select id={"question-import-subject"}>
                    {"\n                                            "}
                    <option value={""}>
                      {"Tự nhận từ Word / tên file"}
                    </option>
                    {"\n                                        "}
                  </select>
                </div>
                {"\n                                    "}
                <div className={"field"}>
                  <label>
                    {"Chọn nhiều file Excel (.xlsx) / Word (.docx), tối đa 300\n                                            câu/file"}
                  </label>
                  <input accept={".xlsx,.docx"} id={"question-import-file"} multiple={true} type={"file"} />
                </div>
                {"\n                                "}
              </div>
              {"\n                                "}
              <div className={"actions"}>
                <button className={"btn secondary"} id={"question-import"}>
                  {"Xem trước các\n                                        file đã chọn"}
                </button>
              </div>
              {"\n                            "}
            </div>
            {"\n                        "}
          </details>
          {"\n                    "}
        </details>
        {"\n                "}
      </div>
      {"\n                "}
      <div className={"panel question-bank-panel question-zone question-zone-list"}>
        {"\n                    "}
        <div className={"section-inline question-media-page-toolbar"}>
          <h2>{"Ngân hàng câu hỏi"}</h2>
          <div data-question-media-settings="bank" />
        </div>
        {"\n                    "}
        <div className={"fields question-filter-grid"}>
          {"\n                        "}
          <div className={"field"}>
            <label>
              {"Tìm nội dung"}
            </label>
            <input id={"qsearch"} placeholder={"Tên câu hỏi, CLO..."} />
          </div>
          {"\n                        "}
          <div className={"field"}>
            <label>
              {"Môn"}
            </label>
            <select id={"qfilter"} />
          </div>
          {"\n                        "}
          <div className={"field hidden"} id={"qoutcome-field"}>
            <label>
              {"CĐR / Chương"}
            </label>
            <select id={"qoutcome-filter"}>
              {"\n                                "}
              <option value={"ALL"}>
                {"Tất cả"}
              </option>
              {"\n                            "}
            </select>
          </div>
          {"\n                        "}
          <div className={"field"}>
            <label>
              {"Độ khó"}
            </label>
            <select id={"qdifficulty-filter"}>
              {"\n                                "}
              <option value={"ALL"}>
                {"Tất cả"}
              </option>
              {"\n                                "}
              <option value={"1"}>
                {"1"}
              </option>
              {"\n                                "}
              <option value={"2"}>
                {"2"}
              </option>
              {"\n                                "}
              <option value={"3"}>
                {"3"}
              </option>
              {"\n                                "}
              <option value={"4"}>
                {"4"}
              </option>
              {"\n                                "}
              <option value={"5"}>
                {"5"}
              </option>
              {"\n                                "}
              <option value={"6"}>
                {"6"}
              </option>
              {"\n                            "}
            </select>
          </div>
          {"\n                        "}
          <div className={"field"}>
            <label htmlFor={"question-archive-filter"}>
              {"Trạng thái"}
            </label>
            <select id={"question-archive-filter"}>
              {"\n                                "}
              <option value={"ACTIVE"}>
                {"Đang sử dụng"}
              </option>
              {"\n                                "}
              <option value={"ARCHIVED"}>
                {"Đã lưu trữ"}
              </option>
              {"\n                            "}
            </select>
          </div>
          {"\n                    "}
        </div>
        {"\n                    "}
        <div className={"sort-toolbar"}>
          <label htmlFor={"sort-questions"}>
            {"Sắp xếp câu hỏi"}
          </label>
          <select aria-label={"Sắp xếp câu hỏi"} data-sort-control={""} id={"sort-questions"}>
            {"\n                            "}
            <option value={"new"}>
              {"Mới nhất trước"}
            </option>
            {"\n                            "}
            <option value={"old"}>
              {"Cũ nhất trước"}
            </option>
            {"\n                            "}
            <option value={"name"}>
              {"Tên / mã A–Z"}
            </option>
            {"\n                        "}
          </select>
        </div>
        {"\n                    "}
        <div className={"tablewrap question-scroll-region"} id={"list-questions"} />
        {"\n                    "}
        <div aria-label={"Phân trang ngân hàng câu hỏi"} className={"question-pagination"}>
          <label htmlFor={"question-page-size"}>
            {"Số câu / trang "}
            <select id={"question-page-size"} defaultValue={"20"}>
              {"\n                                "}
              <option value={"10"}>
                {"10"}
              </option>
              {"\n                                "}
              <option value={"20"}>
                {"20"}
              </option>
              {"\n                                "}
              <option value={"50"}>
                {"50"}
              </option>
              {"\n                                "}
              <option value={"100"}>
                {"100"}
              </option>
              {"\n                            "}
            </select>
          </label>
          <span aria-live={"polite"} id={"question-page-info"}>
            {"0 câu"}
          </span>
          {"\n                        "}
          <div className={"actions"}>
            <button className={"btn secondary"} id={"question-prev"} type={"button"}>
              {"Trang\n                                trước"}
            </button>
            <button className={"btn secondary"} id={"question-next"} type={"button"}>
              {"Trang\n                                sau"}
            </button>
          </div>
          {"\n                    "}
        </div>
        {"\n                "}
      </div>
      {"\n            "}
    </section>
  );
}

function OfficePageCampaigns() {
  return (
    <section className={"hidden"} data-page={"campaigns"}>
      {"\n                "}
      <div className={"panel campaign-editor"}>
        {"\n                    "}
        <details className={"editor-fold"}>
          {"\n                        "}
          <summary className={"editor-summary"}>
            {"\n                            "}
            <h2 id={"campaign-form-heading"}>
              {"Tạo kỳ thi"}
            </h2>
            <span className={"fold-hint"}>
              {"Thu gọn / mở\n                                rộng"}
            </span>
            {"\n                        "}
          </summary>
          {"\n                        "}
          <form id={"form-campaign"}>
            {"\n                            "}
            <div className={"fields campaign-meta-grid"}>
              {"\n                                "}
              <div className={"field"}>
                <label>
                  {"Mã kỳ thi"}
                </label>
                <input name={"code"} required={true} />
              </div>
              {"\n                                "}
              <div className={"field"}>
                <label>
                  {"Tên kỳ thi"}
                </label>
                <input name={"name"} required={true} />
              </div>
              {"\n                                "}
              <div className={"field"}>
                <label htmlFor={"campaign-planned-start"}>
                  {"Dự kiến bắt đầu"}
                </label>
                <input id={"campaign-planned-start"} name={"plannedStartDate"} required={true} type={"date"} />
                {"\n                                "}
              </div>
              {"\n                                "}
              <div className={"field"}>
                <label htmlFor={"campaign-planned-end"}>
                  {"Dự kiến kết thúc"}
                </label>
                <input id={"campaign-planned-end"} name={"plannedEndDate"} required={true} type={"date"} />
              </div>
              {"\n                            "}
            </div>
            {"\n                            "}
            <section className={"campaign-subject-section"}>
              {"\n                                "}
              <h3>
                {"Môn học tham gia kỳ thi"}
              </h3>
              {"\n                                "}
              <p className={"field-note"}>
                {"Một kỳ thi có nhiều môn. Mỗi môn có lịch và thời lượng riêng; mỗi\n                                    môn có đúng một đề thi."}
              </p>
              {"\n                                "}
              <div className={"field campaign-subjects-field"}>
                <label>
                  {"Các môn trong kỳ thi"}
                </label>
                {"\n                                    "}
                <details className={"subject-pick-dropdown"}>
                  {"\n                                        "}
                  <summary>
                    <span id={"campaign-subject-summary"}>
                      {"Chọn môn trong kỳ thi"}
                    </span>
                    {"\n                                        "}
                  </summary>
                  {"\n                                        "}
                  <div className={"subject-pick-options"} id={"campaign-subject-checkboxes"} />
                  {"\n                                    "}
                </details>
                <select hidden={true} id={"campaign-subjects"} multiple={true} name={"subjectIds"} size={4} />
                {"\n                                "}
              </div>
              {"\n                                "}
              <div className={"tablewrap"} id={"campaign-session-rows"} />
              {"\n                            "}
            </section>
            {"\n                            "}
            <div className={"actions align-end campaign-save-actions"}>
              <button className={"btn"} id={"campaign-save"}>
                {"Lưu kỳ thi"}
              </button>
              <button className={"btn secondary"} id={"campaign-new"} type={"button"}>
                {"Tạo kỳ thi khác"}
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
          {"Danh sách kỳ thi"}
        </h2>
        {"\n                    "}
        <div className={"sort-toolbar"}>
          <label htmlFor={"sort-campaigns"}>
            {"Sắp xếp kỳ thi"}
          </label>
          <select aria-label={"Sắp xếp kỳ thi"} data-sort-control={""} id={"sort-campaigns"}>
            {"\n                            "}
            <option value={"new"}>
              {"Mới nhất trước"}
            </option>
            {"\n                            "}
            <option value={"old"}>
              {"Cũ nhất trước"}
            </option>
            {"\n                            "}
            <option value={"name"}>
              {"Tên / mã A–Z"}
            </option>
            {"\n                        "}
          </select>
        </div>
        {"\n                    "}
        <div id={"list-campaigns"} />
        {"\n                    "}
        <details id={"past-campaigns-fold"}>
          {"\n                        "}
          <summary>
            {"Kỳ thi trong quá khứ "}
            <span id={"past-campaign-count"} />
          </summary>
          {"\n                        "}
          <div id={"past-campaigns"} />
          {"\n                    "}
        </details>
        {"\n                "}
      </div>
      {"\n                "}
      <OfficeCampaignDetailDialog />
      {"\n            "}
    </section>
  );
}

function OfficeCampaignDetailDialog() {
  return (
    <dialog className={"confirm-dialog"} id={"campaign-detail-dialog"}>
      {"\n                    "}
      <div className={"section-inline"}>
        {"\n                        "}
        <h2 id={"campaign-detail-heading"}>
          {"Các môn thi trong kỳ"}
        </h2>
        <button className={"btn secondary"} id={"campaign-detail-close"} type={"button"}>
          {"Đóng"}
        </button>
        {"\n                    "}
      </div>
      {"\n                    "}
      <div id={"campaign-detail-body"} />
      {"\n                "}
    </dialog>
  );
}

function OfficePagePapers() {
  return (
    <section className={"hidden"} data-page={"papers"}>
      {"\n                "}
      <div className={"panel paper-config-panel"}>
        {"\n                    "}
        <details className={"editor-fold"}>
          {"\n                        "}
          <summary className={"editor-summary"}>
            {"\n                            "}
            <h2>
              {"Soạn đề thi"}
            </h2>
            <span className={"fold-hint"}>
              {"Thu gọn / mở rộng"}
            </span>
            {"\n                        "}
          </summary>
          {"\n                        "}
          <form id={"form-paper"}>
            {"\n                            "}
            <div className={"fields paper-identity-row"}>
              {"\n                                "}
              <div className={"field"}>
                <label>
                  {"Kỳ thi"}
                </label>
                <select id={"paper-campaign"} name={"campaignId"} required={true} />
              </div>
              {"\n                                "}
              <div className={"field"}>
                <label htmlFor={"paper-subject"}>
                  {"Môn chưa khóa đề"}
                </label>
                <select id={"paper-subject"} name={"subjectId"} required={true} />
              </div>
              {"\n                                "}
              <div className={"field"}>
                <label>
                  {"Tên đề thi"}
                </label>
                <input name={"title"} required={true} defaultValue={"Đề kiểm tra"} />
              </div>
              {"\n                            "}
            </div>
            {"\n                            "}
            <div className={"paper-matrix-toolbar"}>
              {"\n                                "}
              <div className={"field"}>
                <label htmlFor={"paper-template"}>
                  {"Ma trận đề đã lưu"}
                </label>
                <select id={"paper-template"}>
                  {"\n                                        "}
                  <option value={""}>
                    {"Chọn ma trận đề thi"}
                  </option>
                  {"\n                                    "}
                </select>
              </div>
              <button className={"btn secondary hidden"} id={"paper-next-unfinished"} type={"button"}>
                {"Soạn môn chưa khóa tiếp theo"}
              </button>
              {"\n                            "}
            </div>
            {"\n                            "}
            <details className={"matrix-advanced hidden"} hidden={true} id={"paper-manual-matrix"}>
              {"\n                                "}
              <summary>
                {"Nhập ma trận riêng cho đề"}
              </summary>
              {"\n                                "}
              <div className={"field"}>
                <label htmlFor={"matrix"}>
                  {"Mã môn, CĐR, Độ khó, Số câu (mỗi\n                                        dòng)"}
                </label>
                <textarea id={"matrix"} placeholder={"LTP,CLO1,1,2\nLTP,CLO2,3,3"} />
              </div>
              {"\n                            "}
            </details>
            {"\n                            "}
            <div className={"actions"}>
              <button className={"btn secondary"} id={"preview"} type={"button"}>
                {"Máy chọn ngẫu\n                                    nhiên theo ma trận"}
              </button>
            </div>
            {"\n                        "}
          </form>
          {"\n                    "}
        </details>
        {"\n                    "}
        <div className={"paper-preview-status"} id={"matrix-preview"} />
        {"\n                    "}
        <div className={"question-media-page-toolbar paper-media-toolbar"}>
          <div data-question-media-settings="paper" />
        </div>
        <div className={"paper-workspace"}>
          {"\n                        "}
          <details className={"paper-section-fold"} open={true}>
            {"\n                            "}
            <summary>
              {"Ma trận và giỏ câu hỏi — Thu gọn / Mở rộng"}
            </summary>
            {"\n                            "}
            <aside className={"paper-side"}>
              {"\n                                "}
              <div className={"paper-side-inner"}>
                {"\n                                    "}
                <div className={"section-inline"}>
                  {"\n                                        "}
                  <h3>
                    {"Đối chiếu ma trận thực tế"}
                  </h3>
                  <span className={"tag"} id={"paper-basket-count"}>
                    {"0"}
                  </span>
                  {"\n                                    "}
                </div>
                {"\n                                    "}
                <div id={"paper-matrix-comparison"} />
                {"\n                                    "}
                <div className={"paper-basket-list"} id={"paper-basket"} />
                {"\n                                    "}
                <div className={"field-note"}>
                  {"Giỏ câu được giữ khi lọc và chuyển trang."}
                </div>
                {"\n                                "}
              </div>
              {"\n                            "}
            </aside>
            {"\n                        "}
          </details>
          {"\n                        "}
          <details className={"paper-section-fold"} open={true}>
            {"\n                            "}
            <summary>
              {"Chọn từ ngân hàng câu hỏi — Thu gọn / Mở rộng"}
            </summary>
            {"\n                            "}
            <section className={"paper-bank"}>
              {"\n                                "}
              <div className={"section-inline"}>
                {"\n                                    "}
                <h3>
                  {"Ngân hàng câu hỏi"}
                </h3>
                <span className={"tag"} id={"paper-bank-count"}>
                  {"0 câu"}
                </span>
                {"\n                                "}
              </div>
              {"\n                                "}
              <div className={"paper-filters"}>
                {"\n                                    "}
                <div className={"field full-row"}>
                  <label htmlFor={"manual-search"}>
                    {"Tìm câu hỏi"}
                  </label>
                  <input id={"manual-search"} placeholder={"Nội dung câu hỏi..."} type={"search"} />
                </div>
                {"\n                                    "}
                <div className={"field qa-hidden"}>
                  <label htmlFor={"manual-subject"}>
                    {"Môn"}
                  </label>
                  <select id={"manual-subject"} />
                </div>
                {"\n                                    "}
                <div className={"field"}>
                  <label htmlFor={"manual-outcome"}>
                    {"CĐR / Chương"}
                  </label>
                  <select id={"manual-outcome"} />
                </div>
                {"\n                                    "}
                <div className={"field"}>
                  <label htmlFor={"manual-difficulty"}>
                    {"Độ khó"}
                  </label>
                  <select id={"manual-difficulty"}>
                    {"\n                                            "}
                    <option value={"ALL"}>
                      {"Tất cả mức"}
                    </option>
                    {"\n                                            "}
                    <option value={"1"}>
                      {"1"}
                    </option>
                    {"\n                                            "}
                    <option value={"2"}>
                      {"2"}
                    </option>
                    {"\n                                            "}
                    <option value={"3"}>
                      {"3"}
                    </option>
                    {"\n                                            "}
                    <option value={"4"}>
                      {"4"}
                    </option>
                    {"\n                                            "}
                    <option value={"5"}>
                      {"5"}
                    </option>
                    {"\n                                            "}
                    <option value={"6"}>
                      {"6"}
                    </option>
                    {"\n                                        "}
                  </select>
                </div>
                {"\n                                "}
              </div>
              {"\n                                "}
              <div className={"paper-question-list"} id={"manual-questions"} />
              {"\n                                "}
              <div className={"question-pagination"}>
                <span aria-live={"polite"} id={"manual-page-info"}>
                  {"0\n                                        câu"}
                </span>
                {"\n                                    "}
                <div className={"actions"}>
                  <button className={"btn secondary"} id={"manual-prev"} type={"button"}>
                    {"Trước"}
                  </button>
                  <button className={"btn secondary"} id={"manual-next"} type={"button"}>
                    {"Sau"}
                  </button>
                </div>
                {"\n                                "}
              </div>
              {"\n                            "}
            </section>
            {"\n                        "}
          </details>
          {"\n                    "}
        </div>
        {"\n                    "}
        <div className={"paper-commit-bar"}>
          {"\n                        "}
          <div>
            <strong id={"paper-commit-count"}>
              {"Chưa chọn câu"}
            </strong>
            <small id={"paper-commit-help"}>
              {"Chọn ma\n                                trận để xác định chỉ tiêu."}
            </small>
          </div>
          {"\n                        "}
          <div className={"actions"}>
            <button className={"btn secondary"} form={"form-paper"} id={"save-paper"} type={"submit"}>
              {"Lưu đề nháp"}
            </button>
            <button className={"btn"} id={"finalize-paper"} type={"button"}>
              {"Giỏ câu hỏi"}
            </button>
          </div>
          {"\n                    "}
        </div>
        {"\n                "}
      </div>
      {"\n                "}
      <div className={"panel"}>
        {"\n                    "}
        <h2>
          {"Danh sách đề thi"}
        </h2>
        {"\n                    "}
        <div className={"fields"}>
          {"\n                        "}
          <div className={"field"}>
            <label htmlFor={"paper-search"}>
              {"Tìm đề"}
            </label>
            <input id={"paper-search"} />
          </div>
          {"\n                        "}
          <div className={"field"}>
            <label htmlFor={"paper-list-campaign"}>
              {"Kỳ thi"}
            </label>
            <select id={"paper-list-campaign"}>
              {"\n                                "}
              <option value={""}>
                {"Tất cả kỳ thi"}
              </option>
              {"\n                            "}
            </select>
          </div>
          {"\n                        "}
          <div className={"field"}>
            <label htmlFor={"paper-status"}>
              {"Trạng thái"}
            </label>
            <select id={"paper-status"}>
              {"\n                                "}
              <option value={"ALL"}>
                {"Tất cả"}
              </option>
              {"\n                                "}
              <option value={"DRAFT"}>
                {"Đang soạn"}
              </option>
              {"\n                                "}
              <option value={"LOCKED"}>
                {"Đã khóa"}
              </option>
              {"\n                                "}
              <option value={"PAST"}>
                {"Đã qua lịch thi"}
              </option>
              {"\n                                "}
              <option value={"ARCHIVED"}>
                {"Đã lưu trữ"}
              </option>
              {"\n                            "}
            </select>
          </div>
          {"\n                    "}
        </div>
        {"\n                    "}
        <div className={"sort-toolbar"}>
          <label htmlFor={"sort-papers"}>
            {"Sắp xếp đề thi"}
          </label>
          <select aria-label={"Sắp xếp đề thi"} data-sort-control={""} id={"sort-papers"}>
            {"\n                            "}
            <option value={"new"}>
              {"Mới nhất trước"}
            </option>
            {"\n                            "}
            <option value={"old"}>
              {"Cũ nhất trước"}
            </option>
            {"\n                            "}
            <option value={"name"}>
              {"Tên / mã A–Z"}
            </option>
            {"\n                            "}
            <option value={"campaign"}>
              {"Kỳ thi A–Z"}
            </option>
            {"\n                        "}
          </select>
        </div>
        {"\n                    "}
        <div id={"list-papers"} />
        {"\n                "}
      </div>
      <button aria-label={"Mở giỏ câu và rà soát đề"} className={"paper-floating-cart"} id={"paper-review-open"} type={"button"}>
        <span aria-hidden={"true"}>
          {"▣"}
        </span>
        <span>
          {"Giỏ câu hỏi"}
        </span>
        <strong id={"floating-basket-count"}>
          {"0"}
        </strong>
      </button>
      {"\n                "}
      <OfficePaperReviewDialog />
      {"\n            "}
    </section>
  );
}

function OfficePaperReviewDialog() {
  return (
    <dialog aria-labelledby={"paper-review-heading"} className={"paper-review-dialog"} id={"paper-review-dialog"}>
      {"\n                    "}
      <div className={"section-inline"}>
        {"\n                        "}
        <h2 id={"paper-review-heading"}>
          {"Rà soát đề thi"}
        </h2>
        <button className={"btn secondary"} id={"paper-review-close"} type={"button"}>
          {"Đóng"}
        </button>
        {"\n                    "}
      </div>
      {"\n                    "}
      <div className={"question-media-page-toolbar paper-media-toolbar"}>
        <div data-question-media-settings="paper" />
      </div>
      <div id={"paper-review-body"} />
      {"\n                    "}
      <div className={"actions align-end paper-review-actions"}>
        <button className={"btn secondary"} id={"paper-review-clear"} type={"button"}>
          {"Bỏ chọn tất cả"}
        </button>
        <button className={"btn secondary"} id={"paper-review-save"} type={"button"}>
          {"Lưu đề nháp"}
        </button>
        <button className={"btn"} id={"paper-review-finalize"} type={"button"}>
          {"Lưu chính thức & khóa đề"}
        </button>
      </div>
      {"\n                "}
    </dialog>
  );
}

function OfficePageRooms() {
  return (
    <section className={"hidden"} data-page={"rooms"}>
      {"\n                "}
      <div className={"panel"}>
        {"\n                    "}
        <details className={"editor-fold"}>
          {"\n                        "}
          <summary className={"editor-summary"}>
            {"\n                            "}
            <h2>
              {"Phân phòng"}
            </h2>
            <span className={"fold-hint"}>
              {"Thu gọn / mở rộng"}
            </span>
            {"\n                        "}
          </summary>
          {"\n                        "}
          <div className={"fields"}>
            {"\n                            "}
            <div className={"field"}>
              <label>
                {"Kỳ thi"}
              </label>
              <select id={"room-campaign"} />
            </div>
            {"\n                            "}
            <div className={"field"}>
              <label htmlFor={"room-subject"}>
                {"Môn thi / ca cần phân phòng"}
              </label>
              <select id={"room-subject"} />
              <small>
                {"Phân phòng riêng cho từng môn. Có thể dùng lại\n                                    phòng máy, sinh viên và giám thị ở những ngày/ca không trùng giờ."}
              </small>
            </div>
            {"\n                        "}
          </div>
          {"\n                        "}
          <details open={true}>
            {"\n                            "}
            <summary>
              {"Danh sách sinh viên"}
            </summary>
            {"\n                            "}
            <div className={"field"}>
              <label>
                {"Danh sách sinh viên Excel"}
              </label>
              <input accept={".xlsx"} id={"students-file"} multiple={true} type={"file"} />
            </div>
            {"\n                            "}
            <div className={"actions"}>
              <button className={"btn secondary"} id={"students-template"} type={"button"}>
                {"Tải\n                                    mẫu Excel sinh viên"}
              </button>
              <button className={"btn secondary"} id={"load-csv"}>
                {"Kiểm tra và\n                                    nhập các file Excel"}
              </button>
            </div>
            {"\n                        "}
          </details>
          {"\n                        "}
          <details open={true}>
            {"\n                            "}
            <summary>
              {"Phân giám thị"}
            </summary>
            {"\n                            "}
            <div className={"field"}>
              <label>
                {"Danh sách giám thị Excel"}
              </label>
              <input accept={".xlsx"} id={"proctors-file"} multiple={true} type={"file"} />
            </div>
            {"\n                            "}
            <div className={"actions"}>
              <button className={"btn secondary"} id={"proctors-template"} type={"button"}>
                {"Tải\n                                    mẫu Excel giám thị"}
              </button>
              <button className={"btn secondary"} id={"load-proctors"}>
                {"Kiểm tra\n                                    và nhập các file Excel"}
              </button>
            </div>
            {"\n                        "}
          </details>
          {"\n                        "}
          <details open={true}>
            {"\n                            "}
            <summary>
              {"Phân phòng theo môn/ca"}
            </summary>
            {"\n                            "}
            <div className={"fields"}>
              {"\n                                "}
              <div className={"field"}>
                <label>
                  {"Số phòng"}
                </label>
                <input id={"room-count"} max={"50"} min={"1"} type={"number"} defaultValue={"3"} />
              </div>
              {"\n                                "}
              <div className={"field qa-hidden"}>
                <label>
                  {"Giám thị/phòng"}
                </label>
                <select id={"proctors-per-room"} defaultValue={"2"}>
                  {"\n                                        "}
                  <option value={"2"}>
                    {"2 giám thị / phòng"}
                  </option>
                  {"\n                                    "}
                </select>
              </div>
              {"\n                                "}
              <div className={"field qa-hidden"}>
                <label>
                  {"Mã phòng vật lý (cách nhau bởi dấu\n                                        phẩy)"}
                </label>
                <input id={"physical-codes"} defaultValue={"LAB101,LAB102,LAB103"} />
              </div>
              {"\n                                "}
              <div className={"fields"} id={"physical-room-inputs"} />
              {"\n                            "}
            </div>
            {"\n                            "}
            <div className={"actions"}>
              <button className={"btn"} id={"auto-rooms"}>
                {"Phân phòng cho môn đã chọn"}
              </button>
              {"\n                            "}
            </div>
            {"\n                        "}
          </details>
          {"\n                        "}
          <div id={"roster-output"} />
          {"\n                        "}
          <div className={"actions"}>
            <button className={"btn secondary"} id={"review-roster-students"} type={"button"}>
              {"Xem\n                                danh sách sinh viên"}
            </button>
            <button className={"btn secondary"} id={"review-roster-proctors"} type={"button"}>
              {"Xem danh sách giám thị"}
            </button>
          </div>
          {"\n                    "}
        </details>
        {"\n                "}
      </div>
      {"\n                "}
      <div className={"panel"}>
        {"\n                    "}
        <h2>
          {"Phòng đã phân"}
        </h2>
        {"\n                    "}
        <div className={"actions"}>
          <button className={"btn secondary"} id={"download-roster"}>
            {"Danh sách nội bộ (có giám\n                            thị)"}
          </button>
          <button className={"btn secondary"} id={"download-public-roster"}>
            {"Danh sách dự thi Word\n                            (theo môn/phòng)"}
          </button>
        </div>
        {"\n                    "}
        <div className={"sort-toolbar"}>
          <label htmlFor={"sort-rooms"}>
            {"Sắp xếp phòng"}
          </label>
          <select aria-label={"Sắp xếp phòng"} data-sort-control={""} id={"sort-rooms"}>
            {"\n                            "}
            <option value={"new"}>
              {"Mới nhất trước"}
            </option>
            {"\n                            "}
            <option value={"old"}>
              {"Cũ nhất trước"}
            </option>
            {"\n                            "}
            <option value={"name"}>
              {"Tên / mã A–Z"}
            </option>
            {"\n                            "}
            <option value={"date-asc"}>
              {"Ngày thi tăng dần"}
            </option>
            {"\n                            "}
            <option value={"date-desc"}>
              {"Ngày thi giảm dần"}
            </option>
            {"\n                        "}
          </select>
        </div>
        {"\n                    "}
        <div id={"list-rooms"} />
        {"\n                "}
      </div>
      {"\n            "}
    </section>
  );
}

function OfficePageHandoff() {
  return (
    <section className={"hidden"} data-page={"handoff"}>
      {"\n                "}
      <div className={"panel package-toolbar"}>
        {"\n                    "}
        <div className={"field"}>
          <label htmlFor={"handoff-search"}>
            {"Tìm gói thi"}
          </label>
          <input id={"handoff-search"} placeholder={"Kỳ thi, môn, phòng..."} type={"search"} />
        </div>
        {"\n                    "}
        <div className={"package-import package-import-campaign"}>
          {"\n                        "}
          <div className={"field"}>
            <label htmlFor={"handoff-campaign-zip"}>
              {"Xuất nhiều gói theo kỳ thi"}
            </label>
            <select id={"handoff-campaign-zip"} />
          </div>
          {"\n                        "}
          <button className={"btn secondary"} id={"export-campaign-key"} type={"button"}>
            {"Xuất key kỳ thi\n                            (.key)"}
          </button>
          {"\n                        "}
          <button className={"btn secondary"} data-export-campaign-pins={"true"} type={"button"}>
            {"Tải ZIP PIN sinh viên"}
          </button>
          {"\n                        "}
          <button className={"btn"} id={"export-campaign-zip"} type={"button"}>
            {"Tải ZIP các gói thi"}
          </button>
          {"\n                    "}
        </div>
        {"\n                    "}
        <div className={"package-import package-import-receipts"}>
          <div className={"field"}>
            <label htmlFor={"receipt-campaign"}>Xuất ZIP biên nhận của một kỳ thi</label>
            <select id={"receipt-campaign"} />
          </div>
          <button className={"btn secondary"} id={"export-campaign-receipts-zip"} type={"button"}>
            Tải ZIP biên nhận Khảo thí
          </button>
        </div>
        {"\n                    "}
        <div className={"package-import package-import-results"}>
          {"\n                        "}
          <div className={"field"}>
            {"\n                            "}
            <label htmlFor={"result-file"}>
              {"Nhập kết quả phòng/kỳ thi (.exam / JSON / Excel / ZIP)"}
            </label>
            {"\n                            "}
            <input accept={".exam,.json,.ketqua,.xlsx,.zip"} id={"result-file"} multiple={true} type={"file"} />
            {"\n                        "}
          </div>
          <button className={"btn"} id={"import-results"} type={"button"}>
            {"Nhập kết quả\n                            thi"}
          </button>
          {"\n                    "}
        </div>
        {"\n                "}
      </div>
      {"\n                "}
      <div className={"panel package-list"}>
        {"\n                    "}
        <h2>
          {"Danh sách gói thi"}
        </h2>
        {"\n                    "}
        <div className={"sort-toolbar"}>
          <label htmlFor={"sort-export"}>
            {"Sắp xếp theo"}
          </label>
          <select aria-label={"Sắp xếp gói thi"} data-sort-control={""} id={"sort-export"}>
            {"\n                            "}
            <option value={"campaign"}>
              {"Kỳ thi"}
            </option>
            {"\n                            "}
            <option value={"subject"}>
              {"Môn thi"}
            </option>
            {"\n                            "}
            <option value={"room"}>
              {"Phòng thi"}
            </option>
            {"\n                            "}
            <option value={"time"}>
              {"Thời gian thi"}
            </option>
            {"\n                            "}
            <option value={"status"}>
              {"Tình trạng thi"}
            </option>
            {"\n                            "}
            <option value={"export"}>
              {"Tình trạng xuất gói"}
            </option>
            {"\n                            "}
            <option value={"result"}>
              {"Tình trạng nhập kết quả"}
            </option>
            {"\n                        "}
          </select>
          <select aria-label={"Chiều sắp xếp"} id={"sort-export-direction"}>
            {"\n                            "}
            <option value={"asc"}>
              {"Tăng dần"}
            </option>
            {"\n                            "}
            <option value={"desc"}>
              {"Giảm dần"}
            </option>
            {"\n                        "}
          </select>
        </div>
        <input type={"file"} id={"receipt-recovery-file"} accept={".json,.ketqua,.xlsx"} hidden={true} />
        {"\n                    "}
        <div id={"export-rooms"} />
        {"\n                "}
      </div>
      {"\n            "}
    </section>
  );
}

function OfficePageResults() {
  return (
    <section className={"hidden"} data-page={"results"}>
      {"\n                "}
      <div className={"panel"}>
        {"\n                    "}
        <details className={"editor-fold"} id={"result-progress-fold"} open={true}>
          <summary className={"editor-summary"}>
            <h2>{"Tiến độ nhận kết quả theo kỳ thi và môn"}</h2>
            <span className={"fold-hint"}>{"Thu gọn / mở rộng"}</span>
          </summary>
          <div className={"sort-toolbar result-progress-tools"}>
            <input id={"result-progress-search"} type={"search"} aria-label={"Tìm kết quả thi"} placeholder={"Tìm kỳ thi, môn thi..."} />
            <select id={"result-progress-filter"} aria-label={"Lọc trạng thái"}>
              {"\n                            "}
              <option value={""}>
                {"Tất cả trạng thái"}
              </option>
              {"\n                            "}
              <option>
                {"Chưa có đề"}
              </option>
              {"\n                            "}
              <option>
                {"Đang soạn đề"}
              </option>
              {"\n                            "}
              <option>
                {"Đề đã khóa"}
              </option>
              {"\n                            "}
              <option>
                {"Đang Phân Phòng"}
              </option>
              {"\n                            "}
              <option>
                {"Đã phân phòng"}
              </option>
              {"\n                            "}
              <option>
                {"Đã xuất gói thi"}
              </option>
              {"\n                            "}
              <option>
                {"Đã nhận kết quả"}
              </option>
              {"\n                        "}
            </select>
            <select id={"result-progress-sort"} aria-label={"Sắp xếp kết quả"}>
              {"\n                            "}
              <option value={"campaign"}>
                {"Kỳ thi"}
              </option>
              {"\n                            "}
              <option value={"subject"}>
                {"Môn thi"}
              </option>
              {"\n                            "}
              <option value={"date"}>
                {"Ngày thi"}
              </option>
              {"\n                            "}
              <option value={"progress"}>
                {"Tiến độ"}
              </option>
              {"\n                            "}
              <option value={"status"}>
                {"Trạng thái"}
              </option>
              {"\n                        "}
            </select>
            <select id={"result-progress-direction"} aria-label={"Chiều sắp xếp"}>
              {"\n                            "}
              <option value={"asc"}>
                {"Tăng dần"}
              </option>
              {"\n                            "}
              <option value={"desc"}>
                {"Giảm dần"}
              </option>
              {"\n                        "}
            </select>
          </div>
          {"\n                    "}
          <div id={"result-progress-table"} />
        </details>
        {"\n                "}
      </div>
      {"\n                "}
      <div className={"panel"}>
        {"\n                    "}
        <h2>
          {"Kết quả thi"}
        </h2>
        {"\n                    "}
        <div className={"result-filters"}>
          {"\n                        "}
          <div className={"field"}>
            <label htmlFor={"result-campaign"}>
              {"Kỳ thi"}
            </label>
            <select id={"result-campaign"} />
          </div>
          {"\n                        "}
          <div className={"field"}>
            <label htmlFor={"result-subject"}>
              {"Môn thi"}
            </label>
            <select disabled={true} id={"result-subject"}>
              {"\n                                "}
              <option value={""}>
                {"Tất cả môn thi"}
              </option>
              {"\n                            "}
            </select>
          </div>
          {"\n                    "}
        </div>
        {"\n                    "}
        <div className={"actions"}>
          <button className={"btn secondary"} id={"show-results"}>
            {"Xem kết quả"}
          </button>
          <button className={"btn secondary"} id={"download-results-excel"} title={"Xuất kết quả toàn kỳ thi"} type={"button"}>
            {"Xuất kết quả nội bộ Excel"}
          </button>
          <button className={"btn secondary"} id={"download-public-results"} title={"Xuất kết quả toàn kỳ thi"} type={"button"}>
            {"Xuất kết quả\n                            công khai Word"}
          </button>
          <button className={"btn secondary"} id={"archive-campaign"}>
            {"Lưu trữ kỳ thi (giữ hồ sơ)"}
          </button>
        </div>
        {"\n                    "}
        <div data-result-student-search className="panel">
          <h3>Tìm kết quả theo sinh viên</h3>
          <form data-result-student-form className="result-filters">
            <label className="field">MSSV<input name="studentCode" required type="text" placeholder="Nhập đúng MSSV" /></label>
            <label className="field">Họ tên<input name="studentName" required type="text" placeholder="Nhập đầy đủ họ tên" /></label>
            <button type="submit" className="btn">Tìm tất cả bài thi</button>
          </form>
          <div data-result-student-matches aria-live="polite" />
        </div>
        <div id={"result-display"} />
        {"\n                "}
      </div>
      {"\n            "}
    </section>
  );
}

function OfficePageIncidents() {
  return (
    <section className={"hidden"} data-page={"incidents"}>
      {"\n                "}
      <div className={"panel"}>
        {"\n                    "}
        <h2>
          {"Sự cố thi đã nhận"}
        </h2>
        {"\n                    "}
        <p className={"field-help"}>
          {"Các sự cố và biên bản được trích từ gói kết quả phòng thi đã nhập vào Khảo\n                        thí."}
        </p>
        {"\n                    "}
        <div className={"field"}>
          <label htmlFor={"office-incident-search"}>
            {"Tìm theo kỳ thi, sinh viên, loại hoặc nội\n                            dung"}
          </label>
          <input id={"office-incident-search"} placeholder={"Tìm sự cố..."} type={"search"} />
          {"\n                        "}
          <div className={"fields"}>
            <select aria-label={"Kỳ thi"} id={"incident-campaign-filter"} />
            <select aria-label={"Môn thi"} id={"incident-subject-filter"} />
            <select aria-label={"Phòng thi"} id={"incident-room-filter"} />
          </div>
          {"\n                    "}
        </div>
        {"\n                    "}
        <div id={"office-incident-list"} />
        {"\n                "}
      </div>
      {"\n            "}
    </section>
  );
}

function OfficePageHelp() {
  return (
    <section className={"hidden"} data-page={"help"}>
      {"\n                "}
      <div className={"help-hero panel"}>
        {"\n                    "}
        <div>
          <span className={"tag"}>
            {"TRUNG TÂM TRỢ GIÚP"}
          </span>
          {"\n                        "}
          <h2>
            {"Hướng dẫn theo nghiệp vụ"}
          </h2>
          {"\n                        "}
          <p>
            {"Chọn một chức năng để xem quy trình và mở trang tương ứng."}
          </p>
          {"\n                    "}
        </div>
        <svg aria-label={"Minh họa quy trình: ngân hàng câu hỏi, ma trận, soạn đề, tổ chức thi"} role={"img"} viewBox={"0 0 260 130"} xmlns={"http://www.w3.org/2000/svg"}>
          {"\n                        "}
          <rect fill={"#e2f5fa"} height={"80"} rx={"12"} stroke={"#69b8cd"} width={"73"} x={"9"} y={"25"} />
          {"\n                        "}
          <rect fill={"#d9edf7"} height={"97"} rx={"12"} stroke={"#468eaf"} width={"73"} x={"94"} y={"8"} />
          {"\n                        "}
          <rect fill={"#e3f7f0"} height={"80"} rx={"12"} stroke={"#4caa91"} width={"73"} x={"179"} y={"25"} />
          {"\n                        "}
          <path d={"M36 52h27m-27 13h27m-27 13h17M119 40h23m-23 12h23m-23 12h23m-23 12h23M195 60l13 14 26-28"} fill={"none"} stroke={"#226b87"} strokeLinecap={"round"} strokeWidth={"4"} />
          {"\n                    "}
        </svg>
        {"\n                "}
      </div>
      {"\n                "}
      <div className={"help-topic-grid"}>
        {"\n                    "}
        <article className={"help-topic"}>
          {"\n                        "}
          <div className={"help-topic-icon"}>
            {"01"}
          </div>
          {"\n                        "}
          <h3>
            {"Môn học & Chuẩn đầu ra"}
          </h3>
          {"\n                        "}
          <p>
            {"Tạo môn, thêm mã và tên CĐR theo từng dòng. Mã đã dùng trong đề không thể xóa."}
          </p>
          <button className={"btn secondary"} data-help-view={"subjects"} type={"button"}>
            {"Đến Môn học"}
          </button>
          {"\n                    "}
        </article>
        {"\n                    "}
        <article className={"help-topic"}>
          {"\n                        "}
          <div className={"help-topic-icon"}>
            {"02"}
          </div>
          {"\n                        "}
          <h3>
            {"Ngân hàng câu hỏi"}
          </h3>
          {"\n                        "}
          <p>
            {"Nhập Word / Excel, lọc theo môn rồi theo CĐR và độ khó 1–6. Mỗi câu có bốn phương án, một đáp\n                            án đúng."}
          </p>
          <button className={"btn secondary"} data-help-view={"questions"} type={"button"}>
            {"Đến Ngân\n                            hàng"}
          </button>
          {"\n                    "}
        </article>
        {"\n                    "}
        <article className={"help-topic"}>
          {"\n                        "}
          <div className={"help-topic-icon"}>
            {"03"}
          </div>
          {"\n                        "}
          <h3>
            {"Ma trận đề thi"}
          </h3>
          {"\n                        "}
          <p>
            {"Chọn môn, nhập số câu vào bảng CĐR × độ khó. Những ô thiếu câu được đánh dấu để bổ sung ngân\n                            hàng."}
          </p>
          <button className={"btn secondary"} data-help-view={"matrices"} type={"button"}>
            {"Đến Ma\n                            trận"}
          </button>
          {"\n                    "}
        </article>
        {"\n                    "}
        <article className={"help-topic"}>
          {"\n                        "}
          <div className={"help-topic-icon"}>
            {"04"}
          </div>
          {"\n                        "}
          <h3>
            {"Kỳ thi"}
          </h3>
          {"\n                        "}
          <p>
            {"Chọn môn, đặt lịch và thời lượng, sau đó lưu trước khi soạn đề và phân phòng."}
          </p>
          <button className={"btn secondary"} data-help-view={"campaigns"} type={"button"}>
            {"Đến Kỳ thi"}
          </button>
          {"\n                    "}
        </article>
        {"\n                    "}
        <article className={"help-topic"}>
          {"\n                        "}
          <div className={"help-topic-icon"}>
            {"05"}
          </div>
          {"\n                        "}
          <h3>
            {"Soạn đề thi"}
          </h3>
          {"\n                        "}
          <p>
            {"Chọn ma trận có sẵn, tìm câu theo bộ lọc và cho vào giỏ. Đối chiếu số câu trước khi khóa đề.\n                        "}
          </p>
          <button className={"btn secondary"} data-help-view={"papers"} type={"button"}>
            {"Đến Soạn đề"}
          </button>
          {"\n                    "}
        </article>
        {"\n                    "}
        <article className={"help-topic"}>
          {"\n                        "}
          <div className={"help-topic-icon"}>
            {"06"}
          </div>
          {"\n                        "}
          <h3>
            {"Phân phòng"}
          </h3>
          {"\n                        "}
          <p>
            {"Nhập danh sách Excel, phân phòng và chỉ định giám thị. Cần xuất gói trước khi Thi LAN có thể\n                            chạy."}
          </p>
          <button className={"btn secondary"} data-help-view={"rooms"} type={"button"}>
            {"Đến Phân\n                            phòng"}
          </button>
          {"\n                    "}
        </article>
        {"\n                    "}
        <article className={"help-topic"}>
          {"\n                        "}
          <div className={"help-topic-icon"}>
            {"07"}
          </div>
          {"\n                        "}
          <h3>
            {"Gói thi"}
          </h3>
          {"\n                        "}
          <p>
            {"Xuất gói mã hóa từng phòng qua USB hoặc IP:port bảo vệ. Nhập gói kết quả, lưu kèm sự cố và\n                            nhật ký quyết định. Không yêu cầu biên nhận để đóng ca Thi LAN."}
          </p>
          <button className={"btn secondary"} data-help-view={"handoff"} type={"button"}>
            {"Đến Gói thi"}
          </button>
          {"\n                    "}
        </article>
        {"\n                    "}
        <article className={"help-topic"}>
          {"\n                        "}
          <div className={"help-topic-icon"}>
            {"08"}
          </div>
          {"\n                        "}
          <h3>
            {"Kết quả thi"}
          </h3>
          {"\n                        "}
          <p>
            {"Theo dõi các phòng đã trả kết quả và báo cáo đúng/sai. Chỉ đóng kỳ thi sau khi nhận đủ dữ\n                            liệu."}
          </p>
          <button className={"btn secondary"} data-help-view={"results"} type={"button"}>
            {"Đến Kết\n                            quả"}
          </button>
          {"\n                    "}
        </article>
        {"\n                "}
      </div>
      {"\n                "}
      <div className={"panel help-flow"}>
        {"\n                    "}
        <h2>
          {"Quy trình bàn giao"}
        </h2>
        {"\n                    "}
        <div className={"flow-steps"}>
          <span>
            {"Ngân hàng câu hỏi"}
          </span>
          <span>
            {"Ma trận đề"}
          </span>
          <span>
            {"Soạn\n                            đề"}
          </span>
          <span>
            {"Phân phòng"}
          </span>
          <span>
            {"Thi LAN"}
          </span>
          <span>
            {"Nhận kết quả"}
          </span>
        </div>
        {"\n                    "}
        <p className={"field-note"}>
          {"Khảo thí không nhận trạng thái trực tiếp từ phòng máy khi Thi LAN đang hoạt\n                        động offline. Dashboard chỉ hiển thị tiến độ theo lịch và những kết quả đã được nhập."}
        </p>
        {"\n                "}
      </div>
      {"\n                "}
      <div className={"panel"}>
        {"\n                    "}
        <h2>
          {"Tất cả mẫu tài liệu"}
        </h2>
        {"\n                    "}
        <div className={"actions"} id={"all-template-links"} />
        {"\n                "}
      </div>
      {"\n            "}
    </section>
  );
}

function OfficeResultRoomDialog() {
  return (
    <dialog aria-labelledby={"result-room-title"} className={"result-modal"} id={"result-room-dialog"}>
      {"\n        "}
      <div className={"result-modal-heading"}>
        {"\n            "}
        <h2 id={"result-room-title"}>
          {"Kết quả phòng thi"}
        </h2>
        <button className={"btn secondary"} id={"result-room-close"} type={"button"}>
          {"Đóng"}
        </button>
        {"\n        "}
      </div>
      {"\n        "}
      <div className={"result-modal-body"} id={"result-room-body"} />
      {"\n    "}
    </dialog>
  );
}

function OfficeResultStudentDialog() {
  return (
    <dialog aria-labelledby={"result-student-title"} className={"result-modal"} id={"result-student-dialog"}>
      {"\n        "}
      <div className={"result-modal-heading"}>
        {"\n            "}
        <h2 id={"result-student-title"}>
          {"Chi tiết bài làm"}
        </h2>
        <button className={"btn secondary"} id={"result-student-close"} type={"button"}>
          {"Đóng"}
        </button>
        {"\n        "}
      </div>
      {"\n        "}
      <div className={"result-modal-body"} id={"result-student-body"} />
      {"\n    "}
    </dialog>
  );
}

function OfficeIncidentDialog() {
  return (
    <dialog id={"incident-dialog"}>
      {"\n        "}
      <div style={{"display": "flex", "justifyContent": "space-between", "gap": "16px", "alignItems": "center"}}>
        {"\n            "}
        <h2 id={"incident-heading"}>
          {"Minh chứng sự cố"}
        </h2>
        <button className={"btn secondary"} id={"incident-close"}>
          {"Đóng"}
        </button>
        {"\n        "}
      </div>
      {"\n        "}
      <div id={"incident-preview"} />
      {"\n        "}
      <div className={"actions"}>
        <button className={"btn"} id={"incident-download"}>
          {"Tải file"}
        </button>
      </div>
      {"\n    "}
    </dialog>
  );
}

function OfficeSubjectDetailDialog() {
  return (
    <dialog aria-labelledby={"subject-detail-heading"} className={"side-drawer"} id={"subject-detail-dialog"}>
      {"\n        "}
      <div className={"drawer-header"}>
        {"\n            "}
        <div>
          <span className={"form-eyebrow"}>
            {"HỒ SƠ MÔN HỌC"}
          </span>
          {"\n                "}
          <h2 id={"subject-detail-heading"}>
            {"Chi tiết môn học"}
          </h2>
          {"\n            "}
        </div>
        <button className={"btn secondary"} id={"subject-detail-close"} type={"button"}>
          {"Đóng"}
        </button>
        {"\n        "}
      </div>
      {"\n        "}
      <div className={"drawer-content"} id={"subject-detail-body"} />
      {"\n    "}
    </dialog>
  );
}

function OfficeExcelBatchDialog() {
  return (
    <dialog aria-labelledby={"excel-batch-heading"} className={"confirm-dialog excel-batch-dialog"} id={"excel-batch-dialog"}>
      {"\n        "}
      <div className={"section-inline"}>
        {"\n            "}
        <div>
          <span className={"form-eyebrow"}>
            {"XEM TRƯỚC CÁC FILE EXCEL"}
          </span>
          {"\n                "}
          <h2 id={"excel-batch-heading"}>
            {"Kiểm tra dữ liệu trước khi nhập"}
          </h2>
          {"\n            "}
        </div>
        <button className={"btn secondary"} id={"excel-batch-cancel"} type={"button"}>
          {"Đóng"}
        </button>
        {"\n        "}
      </div>
      {"\n        "}
      <div aria-label={"Các file Excel đã chọn"} className={"question-import-tabs"} id={"excel-batch-tabs"} role={"tablist"}>
        {"\n        "}
      </div>
      {"\n        "}
      <div id={"excel-batch-preview"} />
      {"\n        "}
      <div className={"question-pagination"} id={"excel-batch-pagination"}>
        <button className={"btn secondary"} id={"excel-batch-prev"} type={"button"}>
          {"Trang trước"}
        </button>
        <span id={"excel-batch-page"}>
          {"Trang 1/1"}
        </span>
        <button className={"btn secondary"} id={"excel-batch-next"} type={"button"}>
          {"Trang sau"}
        </button>
      </div>
      {"\n        "}
      <div className={"actions align-end"}>
        <button className={"btn"} id={"excel-batch-apply"} type={"button"}>
          {"Xác nhận nhập tất cả\n                file hợp lệ"}
        </button>
      </div>
      {"\n    "}
    </dialog>
  );
}

function OfficeSubjectImportDialog() {
  return (
    <dialog aria-labelledby={"subject-import-heading"} className={"confirm-dialog"} id={"subject-import-dialog"}>
      {"\n        "}
      <h2 id={"subject-import-heading"}>
        {"Kiểm tra file Excel"}
      </h2>
      {"\n        "}
      <div id={"subject-import-report"} />
      {"\n        "}
      <div className={"actions align-end"}>
        <button className={"btn secondary"} id={"subject-import-cancel"} type={"button"}>
          {"Hủy"}
        </button>
        <button className={"btn"} disabled={true} id={"subject-import-apply"} type={"button"}>
          {"Xác\n                nhận nhập"}
        </button>
      </div>
      {"\n    "}
    </dialog>
  );
}

function OfficeRoomDetailDialog() {
  return (
    <dialog aria-labelledby={"room-detail-heading"} className={"side-drawer room-review-dialog"} id={"room-detail-dialog"}>
      {"\n        "}
      <div className={"drawer-header"}>
        {"\n            "}
        <h2 id={"room-detail-heading"}>
          {"Phòng thi"}
        </h2>
        <button className={"btn secondary"} id={"room-detail-close"} type={"button"}>
          {"Đóng"}
        </button>
        {"\n        "}
      </div>
      {"\n        "}
      <div className={"drawer-content"} id={"room-detail-body"} />
      {"\n    "}
    </dialog>
  );
}

function OfficeHandoffConfirmDialog() {
  return (
    <dialog aria-labelledby={"handoff-heading"} className={"confirm-dialog"} id={"handoff-confirm-dialog"}>
      {"\n        "}
      <h2 id={"handoff-heading"}>
        {"Xác nhận dữ liệu thi"}
      </h2>
      {"\n        "}
      <div id={"handoff-preview"} />
      {"\n        "}
      <div className={"actions align-end"}>
        <button className={"btn secondary"} id={"handoff-cancel"} type={"button"}>
          {"Hủy"}
        </button>
        <button className={"btn"} id={"handoff-accept"} type={"button"}>
          {"Xác nhận"}
        </button>
      </div>
      {"\n    "}
    </dialog>
  );
}

function OfficeQuestionImportDialog() {
  return (
    <dialog aria-labelledby={"question-import-heading"} className={"confirm-dialog question-import-dialog"} id={"question-import-dialog"}>
      {"\n        "}
      <div className={"section-inline"}>
        {"\n            "}
        <div>
          <span className={"form-eyebrow"}>
            {"XEM TRƯỚC NGÂN HÀNG CÂU HỎI"}
          </span>
          {"\n                "}
          <h2 id={"question-import-heading"}>
            {"Chọn câu hỏi cần nhập"}
          </h2>
          {"\n            "}
        </div>
        <button className={"btn secondary"} id={"question-import-close"} type={"button"}>
          {"Đóng"}
        </button>
        {"\n        "}
      </div>
      {"\n        "}
      <div className={"question-import-toolbar"}>
        <button className={"btn secondary"} id={"question-import-all"} type={"button"}>
          {"Chọn\n                toàn bộ file này"}
        </button>
        <button className={"btn secondary"} id={"question-import-none"} type={"button"}>
          {"Bỏ chọn\n                file này"}
        </button>
        <button className={"btn secondary"} id={"question-import-remove-file"} type={"button"}>
          {"Bỏ file đã\n                chọn"}
        </button>
        <span aria-live={"polite"} id={"question-import-status"}>
          {"Chưa có câu hỏi"}
        </span>
      </div>
      {"\n        "}
      <div aria-label={"Các file câu hỏi đã chọn"} className={"question-import-tabs"} id={"question-import-tabs"} role={"tablist"} />
      {"\n        "}
      <div className={"question-import-file-summary"} id={"question-import-file-summary"} />
      {"\n        "}
      <div className={"question-import-list"} id={"question-import-list"} />
      {"\n        "}
      <div className={"question-pagination"}>
        <button className={"btn secondary"} id={"question-import-prev"} type={"button"}>
          {"Trước"}
        </button>
        <span id={"question-import-pagination"}>
          {"Trang 1/1"}
        </span>
        <button className={"btn secondary"} id={"question-import-next"} type={"button"}>
          {"Sau"}
        </button>
      </div>
      {"\n        "}
      <div className={"actions align-end"}>
        <button className={"btn secondary"} id={"question-import-clear"} type={"button"}>
          {"Hủy lượt\n                nhập"}
        </button>
        <button className={"btn"} id={"question-import-commit"} type={"button"}>
          {"Nhập câu đã chọn"}
        </button>
        {"\n        "}
      </div>
      {"\n    "}
    </dialog>
  );
}

export const OfficePortal = memo(function OfficePortal() {
  usePortalRuntime("khao-thi");
  return (
    <>
      {"\n    "}
      <OfficeLoadingStrip />
      {"\n    "}
      <OfficeAuthGate />
      {"\n    "}
      <OfficeAppShell />
      {"\n    "}
      <OfficeResultRoomDialog />
      {"\n    "}
      <OfficeResultStudentDialog />
      {"\n    "}
      <OfficeIncidentDialog />
      {"\n    "}
      <OfficeSubjectDetailDialog />
      {"\n    "}
      <OfficeExcelBatchDialog />
      {"\n    "}
      <OfficeSubjectImportDialog />
      {"\n    "}
      <OfficeRoomDetailDialog />
      {"\n    "}
      <OfficeHandoffConfirmDialog />
      {"\n    "}
      {"\n    "}
      <OfficeQuestionImportDialog />
      {"\n"}
    </>
  );
});
