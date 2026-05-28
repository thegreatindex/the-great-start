import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { AppShell } from './components/layout/AppShell';
import { AnalyticsPage } from './pages/AnalyticsPage';
import { CaloriesPage } from './pages/CaloriesPage';
import { DashboardPage } from './pages/DashboardPage';
import { GoalsPage } from './pages/GoalsPage';
import { GymPage } from './pages/GymPage';
import { ProfilePage } from './pages/ProfilePage';
import { ProgressPicturesPage } from './pages/ProgressPicturesPage';
import { SettingsPage } from './pages/SettingsPage';

function PageFrame({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export default function App() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route element={<AppShell />}>
          <Route path="/" element={<PageFrame><DashboardPage /></PageFrame>} />
          <Route path="/gym" element={<PageFrame><GymPage /></PageFrame>} />
          <Route path="/calories" element={<PageFrame><CaloriesPage /></PageFrame>} />
          <Route path="/goals" element={<PageFrame><GoalsPage /></PageFrame>} />
          <Route path="/progress" element={<PageFrame><ProgressPicturesPage /></PageFrame>} />
          <Route path="/analytics" element={<PageFrame><AnalyticsPage /></PageFrame>} />
          <Route path="/profile" element={<PageFrame><ProfilePage /></PageFrame>} />
          <Route path="/settings" element={<PageFrame><SettingsPage /></PageFrame>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </AnimatePresence>
  );
}
