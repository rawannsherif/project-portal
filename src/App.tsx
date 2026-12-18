import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import { withAuth } from './hoc/withAuth';
import { RootLayout } from './layouts/RootLayout';
import { DashboardLayout } from './layouts/DashboardLayout';
import { HomePage } from './pages/HomePage';
import { LoginPage } from './pages/LoginPage';
import { OverviewPage } from './pages/OverviewPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ProjectDetailsPage } from './pages/ProjectDetailsPage';
import { NotFoundPage } from './pages/NotFoundPage';

const LazySettingsPage = lazy(() => import('./pages/SettingsPage'));

function SettingsRoute() {
  return (
    <Suspense fallback={<p role="status">Loading settings...</p>}>
      <LazySettingsPage />
    </Suspense>
  );
}

const ProtectedDashboard = withAuth(DashboardLayout);
const AdminSettings = withAuth(SettingsRoute, { role: 'admin' });

export default function App() {
  return (
    <Routes>
      <Route element={<RootLayout />}>
        <Route index element={<HomePage />} />
        <Route path="login" element={<LoginPage />} />
        <Route path="dashboard" element={<ProtectedDashboard />}>
          <Route index element={<OverviewPage />} />
          <Route path="projects" element={<ProjectsPage />} />
          <Route path="projects/:projectId" element={<ProjectDetailsPage />} />
          <Route path="settings" element={<AdminSettings />} />
        </Route>
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
