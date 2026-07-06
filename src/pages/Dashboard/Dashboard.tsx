import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { mockService } from '../../data/mockService';
import { simulateRealtimeUpdate } from '../../data/realtimeService';
import type { DashboardStats, AttendanceData, LiveTrip, Student, Driver, Vehicle, Route, User } from '../../types';
import { Header } from '../../components/Header/Header';
import { StatCard } from '../../components/StatCard/StatCard';
import { AttendanceBar } from '../../components/AttendanceBar/AttendanceBar';
import { QuickActions } from '../../components/QuickActions/QuickActions';
import { LiveTripCard } from '../../components/LiveTripCard/LiveTripCard';
import { StudentRow } from '../../components/StudentRow/StudentRow';
import { DriverCard } from '../../components/DriverCard/DriverCard';
import { VehicleCard } from '../../components/VehicleCard/VehicleCard';
import { RouteCard } from '../../components/RouteCard/RouteCard';
import { MapView } from '../../components/Map/MapView';
import { AnimatedPage, itemVariants, fadeIn, scaleIn } from '../../components/AnimatedPage/AnimatedPage';
import { StatCardSkeleton, TripCardSkeleton } from '../../components/Skeleton/Skeleton';

export function Dashboard() {
  const navigate = useNavigate();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [att, setAtt] = useState<AttendanceData | null>(null);
  const [trips, setTrips] = useState<LiveTrip[]>([]);
  const [students, setStudents] = useState<Student[]>([]);
  const [drivers, setDrivers] = useState<Driver[]>([]);
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [routes, setRoutes] = useState<Route[]>([]);
  const [user, setUser] = useState<User | null>(null);
  const [mapOpen, setMapOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  const fetchData = useCallback(async () => {
    const [s, a, t, st, d, v, r, u] = await Promise.all([
      mockService.getDashboardStats(),
      mockService.getAttendance(),
      mockService.getLiveTrips(),
      mockService.getStudents(),
      mockService.getDrivers(),
      mockService.getVehicles(),
      mockService.getRoutes(),
      mockService.getUser(),
    ]);
    setStats(s.data);
    setAtt(a.data);
    setTrips(t.data);
    setStudents(st.data.items);
    setDrivers(d.data);
    setVehicles(v.data);
    setRoutes(r.data);
    setUser(u.data);
    setLoading(false);
  }, []);

  useEffect(() => { fetchData(); }, [fetchData]);

  // Real-time simulation
  useEffect(() => {
    const interval = setInterval(() => {
      setTrips((prev) => {
        const updated = simulateRealtimeUpdate(prev);
        mockService.updateLiveTrips(updated);
        return updated;
      });
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const handleViewMap = () => setMapOpen(true);

  if (loading || !stats || !att || !user) {
    return (
      <div className="dashboard-layout">
        <Header title="Loading..." subtitle="Fetching latest data" liveCount={0} />
        <div className="dashboard-content">
          <div className="stats-grid">
            {[1, 2, 3, 4].map((i) => <StatCardSkeleton key={i} />)}
          </div>
          <div className="content-grid-3">
            <div className="col-left">
              <div className="attendance-card"><div className="skeleton" style={{ height: 120, width: '100%' }} /></div>
              <div className="quick-actions-card"><div className="skeleton" style={{ height: 140, width: '100%' }} /></div>
            </div>
            <div className="live-tracker-card">
              <div className="skeleton" style={{ height: 24, width: 200, marginBottom: 16 }} />
              <div className="trip-grid">
                {[1, 2, 3, 4].map((i) => <TripCardSkeleton key={i} />)}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <AnimatedPage>
      <div className="dashboard-layout">
        <Header
          title={`Good morning, ${user.name.split(' ')[0]}! 👋`}
          subtitle={`Monday, June 9 · ${trips.filter((t) => t.completionPct < 100).length} buses en route`}
          liveCount={trips.filter((t) => t.completionPct < 100).length}
        />
        <div className="dashboard-content">
          <motion.div className="stats-grid" variants={itemVariants} initial="hidden" animate="visible">
            {[
              { icon: 'users' as const, iconBg: 'blue' as const, iconColor: 'var(--color-primary)', value: stats.totalStudents, label: 'Total Students', footer: `+${stats.newStudentsThisWeek} enrolled this week` },
              { icon: 'route' as const, iconBg: 'green' as const, iconColor: 'var(--color-green-foreground)', value: stats.activeRoutes, label: 'Active Routes Today', footer: `${stats.pendingRoutes} routes pending` },
              { icon: 'bus' as const, iconBg: 'amber' as const, iconColor: 'var(--color-amber-foreground)', value: trips.filter((t) => t.completionPct < 100).length, label: 'Vehicles On Road', footer: `of ${stats.totalFleet} in fleet` },
              { icon: 'clipboard-check' as const, iconBg: 'white' as const, iconColor: 'white', value: `${stats.attendanceRate}%`, label: 'Attendance Rate', footer: `${stats.checkedIn} of ${stats.totalChecked} checked in`, primary: true },
            ].map((card, i) => (
              <motion.div key={i} variants={itemVariants} custom={i}>
                <StatCard {...card} />
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            className="content-grid-3"
            variants={fadeIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <div className="col-left">
              <AttendanceBar data={att} />
              <QuickActions />
            </div>
            <motion.div
              className="live-tracker-card"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.4, ease: 'easeOut' }}
            >
              <div className="live-tracker-header">
                <div>
                  <div className="live-tracker-title">Live Trip Tracker</div>
                  <div className="live-tracker-sub">Real-time positions · Auto-updating every 3s</div>
                </div>
                <button className="view-map-link" onClick={handleViewMap}>
                  View Map
                  <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3.69} strokeLinecap="round" strokeLinejoin="round">
                    <path d="M15 3h6v6m-11 5L21 3m-3 10v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                  </svg>
                </button>
              </div>
              <div className="trip-grid">
                {trips.map((trip, i) => (
                  <motion.div
                    key={trip.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.35 + i * 0.08, duration: 0.25 }}
                  >
                    <LiveTripCard trip={trip} />
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            className="content-grid-4"
            variants={fadeIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.div className="panel-card" variants={scaleIn} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <div className="panel-header">
                <div className="panel-title">Students</div>
                <button className="panel-view-all" onClick={() => navigate('/students')}>View all</button>
              </div>
              {students.slice(0, 5).map((s, i) => (
                <motion.div key={s.id} variants={itemVariants} initial="hidden" animate="visible" custom={i}>
                  <StudentRow student={s} />
                </motion.div>
              ))}
            </motion.div>

            <motion.div className="panel-card" variants={scaleIn} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <div className="panel-header">
                <div className="panel-title">Drivers</div>
                <button className="panel-view-all" onClick={() => navigate('/drivers')}>View all</button>
              </div>
              {drivers.slice(0, 5).map((d, i) => (
                <motion.div key={d.id} variants={itemVariants} initial="hidden" animate="visible" custom={i}>
                  <DriverCard driver={d} />
                </motion.div>
              ))}
            </motion.div>

            <motion.div className="panel-card" variants={scaleIn} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <div className="panel-header">
                <div className="panel-title">Fleet</div>
                <button className="panel-view-all" onClick={() => navigate('/vehicles')}>View all</button>
              </div>
              <div className="fleet-grid">
                {vehicles.slice(0, 4).map((v, i) => (
                  <motion.div key={v.id} variants={itemVariants} initial="hidden" animate="visible" custom={i}>
                    <VehicleCard vehicle={v} />
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div className="panel-card" variants={scaleIn} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <div className="panel-header">
                <div className="panel-title">Routes</div>
                <button className="panel-view-all" onClick={() => navigate('/routes')}>View all</button>
              </div>
              <div className="routes-list">
                {routes.map((r, i) => (
                  <motion.div key={r.id} variants={itemVariants} initial="hidden" animate="visible" custom={i}>
                    <RouteCard route={r} />
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
        <MapView trips={trips} visible={mapOpen} onClose={() => setMapOpen(false)} />
      </div>
    </AnimatedPage>
  );
}
