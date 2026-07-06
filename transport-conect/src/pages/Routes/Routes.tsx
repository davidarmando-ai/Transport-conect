import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { mockService } from '../../data/mockService';
import type { Route } from '../../types';
import { RouteCard } from '../../components/RouteCard/RouteCard';
import { Header } from '../../components/Header/Header';
import { AnimatedPage, itemVariants } from '../../components/AnimatedPage/AnimatedPage';
import { useToast } from '../../context/ToastContext';

export function RoutesPage() {
  const [routes, setRoutes] = useState<Route[]>([]);
  const [expanded, setExpanded] = useState<string | null>(null);
  const { addToast } = useToast();

  useEffect(() => {
    mockService.getRoutes().then((res) => setRoutes(res.data));
  }, []);

  const active = routes.filter((r) => r.status === 'active');
  const inactive = routes.filter((r) => r.status === 'inactive');

  const toggleRoute = (id: string) => {
    addToast(`Route details ${expanded === id ? 'closed' : 'opened'}`, 'info');
    setExpanded(expanded === id ? null : id);
  };

  return (
    <AnimatedPage>
      <div className="dashboard-layout">
        <Header title="Routes" subtitle={`${routes.length} total · ${active.length} active`} liveCount={0} />
        <div className="dashboard-content">
          <div className="content-grid-2">
            <motion.div className="panel-card" variants={itemVariants} initial="hidden" animate="visible" custom={0}>
              <div className="panel-header"><div className="panel-title">Active Routes</div></div>
              <div className="routes-list">
                {active.map((r, i) => (
                  <motion.div key={r.id} variants={itemVariants} initial="hidden" animate="visible" custom={i} onClick={() => toggleRoute(r.id)}>
                    <RouteCard route={r} />
                    {expanded === r.id && (
                      <motion.div
                        className="route-detail"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                      >
                        <div className="route-detail-header">Stops ({r.stopsList.length})</div>
                        {r.stopsList.map((stop) => (
                          <div key={stop.id} className={`stop-item${stop.completed ? ' stop-completed' : ''}`}>
                            <span className={`stop-dot${stop.completed ? ' stop-dot-done' : ''}`} />
                            {stop.name}
                            {stop.completed && <span className="stop-check">✓</span>}
                          </div>
                        ))}
                      </motion.div>
                    )}
                  </motion.div>
                ))}
              </div>
            </motion.div>
            <motion.div className="panel-card" variants={itemVariants} initial="hidden" animate="visible" custom={1}>
              <div className="panel-header"><div className="panel-title">Inactive Routes</div></div>
              {inactive.length === 0
                ? <div className="empty-state">No inactive routes</div>
                : <div className="routes-list">{inactive.map((r, i) => (
                    <motion.div key={r.id} variants={itemVariants} initial="hidden" animate="visible" custom={i}>
                      <RouteCard route={r} />
                    </motion.div>
                  ))}</div>
              }
            </motion.div>
          </div>
        </div>
      </div>
    </AnimatedPage>
  );
}
