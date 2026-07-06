import type { Driver } from '../../types';
import { Icon } from '../Icon/Icon';

interface DriverCardProps {
  driver: Driver;
}

export function DriverCard({ driver }: DriverCardProps) {
  const isOnDuty = driver.status === 'on_duty';
  return (
    <div className="driver-row">
      <img src={driver.avatar} alt={driver.name} className="driver-avatar" />
      <div className="driver-info">
        <div className="driver-name">{driver.name}</div>
        <div className="driver-bus">
          <Icon name="bus" size={11} />
          {driver.busNumber}
        </div>
      </div>
      <div className="driver-right">
        <span className={`badge ${isOnDuty ? 'badge-green' : 'badge-muted'}`}>
          {isOnDuty ? 'On Duty' : 'Off Duty'}
        </span>
        <div className="driver-trips">{driver.tripsToday} trips today</div>
      </div>
    </div>
  );
}
