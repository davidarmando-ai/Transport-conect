import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { mockService } from '../../data/mockService';
import type { AttendanceData, Student } from '../../types';
import { AttendanceBar } from '../../components/AttendanceBar/AttendanceBar';
import { StudentRow } from '../../components/StudentRow/StudentRow';
import { Header } from '../../components/Header/Header';
import { AnimatedPage, itemVariants } from '../../components/AnimatedPage/AnimatedPage';
import { useToast } from '../../context/ToastContext';

export function Attendance() {
  const [att, setAtt] = useState<AttendanceData | null>(null);
  const [students, setStudents] = useState<Student[]>([]);
  const { addToast } = useToast();

  useEffect(() => {
    Promise.all([mockService.getAttendance(), mockService.getStudents()]).then(([a, s]) => {
      setAtt(a.data);
      setStudents(s.data.items);
    });
  }, []);

  if (!att) return <div className="loading-screen"><div className="spinner" /></div>;

  return (
    <AnimatedPage>
      <div className="dashboard-layout">
        <Header title="Attendance" subtitle={`${att.present} present · ${att.absent} absent · ${att.pending} pending`} liveCount={0} />
        <div className="dashboard-content">
          <div className="content-grid-2">
            <AttendanceBar data={att} />
            <motion.div className="panel-card" variants={itemVariants} initial="hidden" animate="visible" custom={0}>
              <div className="panel-header"><div className="panel-title">Check-in Summary</div></div>
              <div className="checkin-stats">
                <div className="checkin-stat">
                  <span className="checkin-label">Present</span>
                  <span className="checkin-value checkin-value-green">{att.present}</span>
                </div>
                <div className="checkin-stat">
                  <span className="checkin-label">Absent</span>
                  <span className="checkin-value checkin-value-red">{att.absent}</span>
                </div>
                <div className="checkin-stat">
                  <span className="checkin-label">Pending</span>
                  <span className="checkin-value checkin-value-amber">{att.pending}</span>
                </div>
                <div className="checkin-stat">
                  <span className="checkin-label">Total</span>
                  <span className="checkin-value">{att.total}</span>
                </div>
              </div>
            </motion.div>
          </div>
          <motion.div
            className="panel-card"
            style={{ gridColumn: '1 / -1' }}
            variants={itemVariants} initial="hidden" animate="visible" custom={1}
          >
            <div className="panel-header">
              <div className="panel-title">All Students</div>
              <button className="panel-view-all" onClick={() => addToast('Attendance report exported', 'success')}>Export</button>
            </div>
            {students.map((s, i) => (
              <motion.div key={s.id} variants={itemVariants} initial="hidden" animate="visible" custom={i}>
                <StudentRow student={s} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </AnimatedPage>
  );
}
