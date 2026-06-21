import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { AdminShell } from "../layouts/AdminShell";
import { MerchantShell } from "../layouts/MerchantShell";
import { AdminCasesPage } from "../pages/admin/AdminCasesPage";
import { AdminDashboardPage } from "../pages/admin/AdminDashboardPage";
import { AdminPromptsPage } from "../pages/admin/AdminPromptsPage";
import { AdminSubmissionsPage } from "../pages/admin/AdminSubmissionsPage";
import { AdminTemplatesPage } from "../pages/admin/AdminTemplatesPage";
import { AssetsPage } from "../pages/merchant/AssetsPage";
import { ContentGeneratorPage } from "../pages/merchant/ContentGeneratorPage";
import { HomePage } from "../pages/merchant/HomePage";
import { ImageStudioPage } from "../pages/merchant/ImageStudioPage";
import { InspirationPage } from "../pages/merchant/InspirationPage";
import { ProfilePage } from "../pages/merchant/ProfilePage";
import { TodayPage } from "../pages/merchant/TodayPage";

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MerchantShell />}>
          <Route index element={<HomePage />} />
          <Route path="today" element={<TodayPage />} />
          <Route path="content" element={<ContentGeneratorPage />} />
          <Route path="images" element={<ImageStudioPage />} />
          <Route path="inspiration" element={<InspirationPage />} />
          <Route path="assets" element={<AssetsPage />} />
          <Route path="profile" element={<ProfilePage />} />
        </Route>

        <Route path="admin" element={<AdminShell />}>
          <Route index element={<AdminDashboardPage />} />
          <Route path="prompts" element={<AdminPromptsPage />} />
          <Route path="templates" element={<AdminTemplatesPage />} />
          <Route path="cases" element={<AdminCasesPage />} />
          <Route path="submissions" element={<AdminSubmissionsPage />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
