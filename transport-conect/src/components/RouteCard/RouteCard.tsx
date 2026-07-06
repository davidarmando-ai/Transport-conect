import type { Route } from '../../types';
import { Icon } from '../Icon/Icon';

interface RouteCardProps {
  route: Route;
}

const iconColorMap: Record<string, string> = {
  primary: 'primary',
  green: 'green',
  amber: 'amber',
  blue: 'blue',
};

export function RouteCard({ route }: RouteCardProps) {
  const colorKey = iconColorMap[route.color] || 'primary';
  return (
    <div className="route-item">
      <div className={`route-icon route-icon-${colorKey}`}>
        <Icon name="route" size={18} color="white" />
      </div>
      <div className="route-info">
        <div className="route-name-row">
          <span className="route-name">{route.name}</span>
          <span className={`badge ${route.status === 'active' ? 'badge-green' : 'badge-muted'}`}>
            {route.status === 'active' ? 'Active' : 'Inactive'}
          </span>
        </div>
        <div className="route-desc">{route.description}</div>
        <div className="route-stats">
          <span className="route-stat">
            <Icon name="map-pin" size={11} />
            {route.stops} stops
          </span>
          <span className="route-stat">
            <Icon name="navigation" size={11} />
            {route.distance}
          </span>
          <span className="route-stat">
            <Icon name="users" size={11} />
            {route.students}
          </span>
        </div>
      </div>
      <button className="route-chevron" aria-label="View route">
        <Icon name="chevron-right" size={15} color="var(--color-muted-foreground)" />
      </button>
    </div>
  );
}
