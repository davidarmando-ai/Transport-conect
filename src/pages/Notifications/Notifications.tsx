import { Header } from '../../components/Header/Header';
import { AnimatedPage, itemVariants } from '../../components/AnimatedPage/AnimatedPage';
import { motion } from 'framer-motion';
import { useToast } from '../../context/ToastContext';

const initialNotifications = [
  { id: 'n1', title: 'Bus #04 arrived at school', time: '2 min ago', type: 'info' as const },
  { id: 'n2', title: 'Emma Johnson marked absent', time: '15 min ago', type: 'warning' as const },
  { id: 'n3', title: 'Route C completed all stops', time: '32 min ago', type: 'success' as const },
  { id: 'n4', title: 'Maintenance scheduled for Bus #02', time: '1 hour ago', type: 'info' as const },
  { id: 'n5', title: 'New student enrolled: Oliver Brown', time: '2 hours ago', type: 'success' as const },
  { id: 'n6', title: 'Fuel level low on Bus #09', time: '3 hours ago', type: 'warning' as const },
];

export function Notifications() {
  const { addToast } = useToast();

  return (
    <AnimatedPage>
      <div className="dashboard-layout">
        <Header title="Notifications" subtitle="Stay updated with real-time alerts" liveCount={0} />
        <div className="dashboard-content">
          <motion.div className="panel-card" style={{ gridColumn: '1 / -1' }} variants={itemVariants} initial="hidden" animate="visible" custom={0}>
            <div className="panel-header">
              <div className="panel-title">Recent Alerts</div>
              <button className="panel-view-all" onClick={() => addToast('All notifications marked as read', 'success')}>Mark all read</button>
            </div>
            <div className="notification-list">
              {initialNotifications.map((n, i) => (
                <motion.div
                  key={n.id}
                  className={`notification-item notification-${n.type}`}
                  variants={itemVariants}
                  initial="hidden"
                  animate="visible"
                  custom={i}
                  onClick={() => addToast(n.title, 'info')}
                  style={{ cursor: 'pointer' }}
                >
                  <div className="notification-content">
                    <div>
                      <div className="notification-title">{n.title}</div>
                      <div className="notification-time">{n.time}</div>
                    </div>
                    <span className={`badge ${n.type === 'success' ? 'badge-green' : n.type === 'warning' ? 'badge-amber' : 'badge-muted'}`}>
                      {n.type}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </AnimatedPage>
  );
}
