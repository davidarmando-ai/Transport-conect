import type { Student } from '../../types';
import { Icon } from '../Icon/Icon';

interface StudentRowProps {
  student: Student;
}

export function StudentRow({ student }: StudentRowProps) {
  const badgeClass = student.status === 'present' ? 'badge-green'
    : student.status === 'absent' ? 'badge-red'
    : 'badge-amber';

  return (
    <div className="student-row">
      <img src={student.avatar} alt={student.name} className="student-avatar" />
      <div className="student-info">
        <div className="student-name">{student.name}</div>
        <div className="student-grade">{student.grade}</div>
      </div>
      <div className="student-route">
        <Icon name="map-pin" size={11} />
        {student.routeName}
      </div>
      <span className={`badge ${badgeClass}`}>
        {student.status.charAt(0).toUpperCase() + student.status.slice(1)}
      </span>
    </div>
  );
}
