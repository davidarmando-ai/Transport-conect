import type { ReactNode } from 'react';
import { Icon, type IconName } from '../Icon/Icon';

interface StatCardProps {
  icon: IconName;
  iconBg: 'blue' | 'green' | 'amber' | 'white';
  iconColor: string;
  value: string | number;
  label: string;
  footer: string;
  primary?: boolean;
  trend?: ReactNode;
}

export function StatCard({ icon, iconBg, iconColor, value, label, footer, primary, trend }: StatCardProps) {
  return (
    <div className={`stat-card${primary ? ' stat-card-primary' : ''}`}>
      <div className="stat-header">
        <div className={`stat-icon-box stat-icon-${iconBg}`}>
          <Icon name={icon} size={20} color={iconColor} />
        </div>
        {trend ?? <Icon name="trending-up" size={15} color={primary ? 'rgba(255,255,255,0.6)' : 'var(--color-muted-foreground)'} />}
      </div>
      <div>
        <div className={`stat-value${primary ? ' stat-value-primary' : ''}`}>{value}</div>
        <div className={`stat-label${primary ? ' stat-label-primary' : ''}`}>{label}</div>
      </div>
      <div className={`stat-footer${primary ? ' stat-footer-primary' : ''}`}>{footer}</div>
    </div>
  );
}
