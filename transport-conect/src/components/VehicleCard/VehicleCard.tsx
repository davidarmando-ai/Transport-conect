import type { Vehicle } from '../../types';
import { Icon } from '../Icon/Icon';

interface VehicleCardProps {
  vehicle: Vehicle;
}

const statusBadge: Record<string, string> = {
  operational: 'badge-green',
  maintenance: 'badge-red',
  idle: 'badge-muted',
};

const statusLabel: Record<string, string> = {
  operational: 'Operational',
  maintenance: 'Maintenance',
  idle: 'Idle',
};

export function VehicleCard({ vehicle }: VehicleCardProps) {
  return (
    <div className="vehicle-card">
      <img src={vehicle.imageUrl} alt={vehicle.busNumber} loading="lazy" />
      <div className="vehicle-info">
        <div className="vehicle-header">
          <div className="vehicle-name">{vehicle.busNumber}</div>
          <span className={`badge ${statusBadge[vehicle.status]}`}>
            {statusLabel[vehicle.status]}
          </span>
        </div>
        <div className="vehicle-plate">{vehicle.plate}</div>
        <div className="vehicle-seats">
          <Icon name="users" size={11} />
          {vehicle.seats} seats
        </div>
      </div>
    </div>
  );
}
