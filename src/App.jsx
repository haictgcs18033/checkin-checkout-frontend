import "./App.scss";
import LoginPage from "./pages/user/LoginPage";
import { Route, Routes } from "react-router-dom";
import Homepage from "./pages/user/Homepage";
import RecordDetail from "./pages/user/RecordDetail";
import AccountDetail from "./pages/user/AccountDetail";
import PhotoUpload from "./pages/user/PhotoUpload";
import EmailSentPage from "./pages/user/EmailSentPage";
import ResetPassword from "./pages/user/ResetPassword";
import AdminUserPage from "./pages/admin/AdminUserPage";
import AdminReportPage from "./pages/admin/AdminReportPage";
import AdminAccountPage from "./pages/admin/AdminAccountPage";
import AdminHomePage from "./pages/admin/AdminHomePage";
import AdminUserDetailPage from "./pages/admin/AdminUserDetailPage";
import ErrorPage from "./pages/user/ErrorPage";
import AdminProtect from "./AdminProtect";
import AdminReportDetail from "./pages/admin/AdminReportDetail";
function App() {
  return (
    <>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/record-detail/:id" element={<RecordDetail />} />
        <Route path="/account-detail" element={<AccountDetail />} />
        <Route path="/photo-upload" element={<PhotoUpload />} />
        <Route path="/email-sent" element={<EmailSentPage />} />
        <Route path="/reset-password/:uid/:token" element={<ResetPassword />} />
        <Route path="" element={<Homepage />} />
        {/* Admin Route */}
        <Route element={<AdminProtect />}>
          <Route path="/admin/user" element={<AdminUserPage />} />
          <Route path="/admin/user/:userId" element={<AdminUserDetailPage />} />
          <Route path="/admin/report" element={<AdminReportPage />} />
          <Route path="/admin/report/:id" element={<AdminReportDetail />} ></Route>
          <Route path="/admin/account" element={<AdminAccountPage />} />
          <Route path="/admin/homepage" element={<AdminHomePage />} />
        </Route>
        <Route path="/not-authorized" element={<ErrorPage />} />
        <Route path="/*" element={<ErrorPage />} />
      </Routes>
    </>
  );
}

export default App;
