import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { mockService } from '../../data/mockService';
import type { Driver } from '../../types';
import { DriverCard } from '../../components/DriverCard/DriverCard';
import { Header } from '../../components/Header/Header';
import { AnimatedPage, itemVariants } from '../../components/AnimatedPage/AnimatedPage';
import { useToast } from '../../context/ToastContext';

export function Drivers() {
  const [drivers, setDrivers] = useState<Driver[]>([]);
  const { addToast } = useToast();

  useEffect(() => {
    mockService.getDrivers().then((res) => setDrivers(res.data));
  }, []);

  const onDuty = drivers.filter((d) => d.status === 'on_duty');
  const offDuty = drivers.filter((d) => d.status === 'off_duty');

  const toggleStatus = (driver: Driver) => {
    addToast(`${driver.name} ${driver.status === 'on_duty' ? 'signed off' : 'signed on'}`, 'info');
  };

  return (
    <AnimatedPage>
      <div className="dashboard-layout">
        <Header title="Drivers" subtitle={`${onDuty.length} on duty · ${offDuty.length} off duty`} liveCount={onDuty.length} />
        <div className="dashboard-content">
          <div className="content-grid-2">
            <motion.div className="panel-card" variants={itemVariants} initial="hidden" animate="visible" custom={0}>
              <div className="panel-header"><div className="panel-title">On Duty</div></div>
              {onDuty.length === 0
                ? <div className="empty-state">No drivers on duty</div>
                : onDuty.map((d, i) => (
                    <motion.div key={d.id} variants={itemVariants} initial="hidden" animate="visible" custom={i} onClick={() => toggleStatus(d)} style={{ cursor: 'pointer' }}>
                      <DriverCard driver={d} />
                    </motion.div>
                  ))
              }
            </motion.div>
            <motion.div className="panel-card" variants={itemVariants} initial="hidden" animate="visible" custom={1}>
              <div className="panel-header"><div className="panel-title">Off Duty</div></div>
              {offDuty.length === 0
                ? <div className="empty-state">All drivers are on duty</div>
                : offDuty.map((d, i) => (
                    <motion.div key={d.id} variants={itemVariants} initial="hidden" animate="visible" custom={i} onClick={() => toggleStatus(d)} style={{ cursor: 'pointer' }}>
                      <DriverCard driver={d} />
                    </motion.div>
                  ))
              }
            </motion.div>
          </div>
        </div>
      </div>
    </AnimatedPage>
  );
}
