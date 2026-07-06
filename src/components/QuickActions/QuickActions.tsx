import { useNavigate } from 'react-router-dom';
import { useToast } from '../../context/ToastContext';
import { Icon, type IconName } from '../Icon/Icon';

const actions: { label: string; icon: IconName; color: 'blue' | 'amber' | 'green'; path?: string }[] = [
  { label: 'Add New Student', icon: 'user-plus', color: 'blue', path: '/students' },
  { label: 'Create Route', icon: 'map-plus', color: 'amber', path: '/routes' },
  { label: 'Export Report', icon: 'download', color: 'green' },
];

export function QuickActions() {
  const navigate = useNavigate();
  const { addToast } = useToast();

  return (
    <div className="quick-actions-card">
      <div className="quick-actions-title">Quick Actions</div>
      <div className="quick-actions-list">
        {actions.map((a) => (
          <button
            key={a.label}
            className={`quick-action-btn quick-action-${a.color}`}
            onClick={() => {
              if (a.path) navigate(a.path);
              else addToast('Report exported successfully', 'success');
            }}
          >
            <Icon name={a.icon} size={16} />
            {a.label}
          </button>
        ))}
      </div>
    </div>
  );
}
