import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { mockService } from '../../data/mockService';
import type { Vehicle } from '../../types';
import { VehicleCard } from '../../components/VehicleCard/VehicleCard';
import { Header } from '../../components/Header/Header';
import { AnimatedPage, itemVariants } from '../../components/AnimatedPage/AnimatedPage';
import { useToast } from '../../context/ToastContext';

const filters = ['all', 'operational', 'maintenance', 'idle'] as const;

export function Vehicles() {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [filter, setFilter] = useState<string>('all');
  const { addToast } = useToast();

  useEffect(() => {
    mockService.getVehicles().then((res) => setVehicles(res.data));
  }, []);

  const filtered = filter === 'all' ? vehicles : vehicles.filter((v) => v.status === filter);

  const operational = vehicles.filter(v => v.status === 'operational').length;
  const maintenance = vehicles.filter(v => v.status === 'maintenance').length;

  return (
    <AnimatedPage>
      <div className="dashboard-layout">
        <Header title="Vehicles" subtitle={`${vehicles.length} vehicles · ${operational} operational · ${maintenance} in maintenance`} liveCount={operational} />
        <div className="dashboard-content">
          <div className="panel-card" style={{ gridColumn: '1 / -1' }}>
            <div className="page-toolbar">
              <div className="filter-group">
                {filters.map((f) => (
                  <button
                    key={f}
                    className={`filter-btn${filter === f ? ' filter-btn-active' : ''}`}
                    onClick={() => { setFilter(f); addToast(`Showing ${f} vehicles`, 'info'); }}
                  >
                    {f === 'all' ? 'All' : f.charAt(0).toUpperCase() + f.slice(1)}
                  </button>
                ))}
              </div>
            </div>
            <div className="fleet-full-grid">
              {filtered.length === 0
                ? <div className="empty-state" style={{ gridColumn: '1 / -1' }}>No vehicles in this category</div>
                : filtered.map((v, i) => (
                    <motion.div key={v.id} variants={itemVariants} initial="hidden" animate="visible" custom={i}>
                      <VehicleCard vehicle={v} />
                    </motion.div>
                  ))
              }
            </div>
          </div>
        </div>
      </div>
    </AnimatedPage>
  );
}
