import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Sidebar } from './components/Sidebar/Sidebar';
import { Dashboard } from './pages/Dashboard/Dashboard';
import { Students } from './pages/Students/Students';
import { Drivers } from './pages/Drivers/Drivers';
import { RoutesPage } from './pages/Routes/Routes';
import { Vehicles } from './pages/Vehicles/Vehicles';
import { Attendance } from './pages/Attendance/Attendance';
import { Notifications } from './pages/Notifications/Notifications';
import { Settings } from './pages/Settings/Settings';
import { ToastProvider } from './context/ToastContext';
import { mockService } from './data/mockService';
import type { User } from './types';

function AppLayout({ user }: { user: User }) {
  const location = useLocation();

  return (
    <div className="app-layout">
      <Sidebar user={user} />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/students" element={<Students />} />
          <Route path="/drivers" element={<Drivers />} />
          <Route path="/routes" element={<RoutesPage />} />
          <Route path="/vehicles" element={<Vehicles />} />
          <Route path="/attendance" element={<Attendance />} />
          <Route path="/notifications" element={<Notifications />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </AnimatePresence>
    </div>
  );
}

export default function App() {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    mockService.getUser().then((res) => setUser(res.data));
  }, []);

  if (!user) return <div className="loading-screen"><div className="spinner" /></div>;

  return (
    <BrowserRouter>
      <ToastProvider>
        <AppLayout user={user} />
      </ToastProvider>
    </BrowserRouter>
  );
}
