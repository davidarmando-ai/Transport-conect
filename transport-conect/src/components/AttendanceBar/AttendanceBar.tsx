import type { AttendanceData } from '../../types';

interface AttendanceBarProps {
  data: AttendanceData;
}

export function AttendanceBar({ data }: AttendanceBarProps) {
  const pct = data.total > 0 ? Math.round((data.present / data.total) * 100) : 0;
  const absentPct = data.total > 0 ? Math.round((data.absent / data.total) * 100) : 0;
  const pendingPct = data.total > 0 ? Math.round((data.pending / data.total) * 100) : 0;

  return (
    <div className="attendance-card">
      <div className="attendance-header">
        <div>
          <div className="attendance-title">Today's Attendance</div>
          <div className="attendance-sub">Real-time check-in status</div>
        </div>
        <div className="attendance-pct">{data.rate}<small>%</small></div>
      </div>
      <div className="progress-bar">
        <div className="progress-green" style={{ width: `${pct}%` }} />
        <div className="progress-red" style={{ width: `${absentPct}%` }} />
        <div className="progress-amber" style={{ width: `${pendingPct}%` }} />
      </div>
      <div className="attendance-legend">
        <div className="legend-item">
          <span className="legend-dot green" />
          Present <strong>{data.present}</strong>
        </div>
        <div className="legend-item">
          <span className="legend-dot red" />
          Absent <strong>{data.absent}</strong>
        </div>
        <div className="legend-item">
          <span className="legend-dot amber" />
          Pending <strong>{data.pending}</strong>
        </div>
      </div>
    </div>
  );
}
