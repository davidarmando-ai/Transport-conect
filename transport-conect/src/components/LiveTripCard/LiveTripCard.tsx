import type { LiveTrip } from '../../types';
import { Icon } from '../Icon/Icon';

interface LiveTripCardProps {
  trip: LiveTrip;
}

export function LiveTripCard({ trip }: LiveTripCardProps) {
  return (
    <div className="trip-card">
      <div className="trip-row">
        <div className="trip-driver">
          <div className="trip-avatar">
            <Icon name="bus" size={16} color="var(--color-amber-foreground)" />
          </div>
          <div>
            <div className="trip-name">{trip.busNumber}</div>
            <div className="trip-driver-name">{trip.driverName}</div>
          </div>
        </div>
        <span className="trip-status">
          <span className="trip-status-dot" />
          On Route
        </span>
      </div>
      <div className="trip-route-name">{trip.routeName}</div>
      <div>
        <div className="trip-progress-header">
          <span>{trip.stopsCompleted}/{trip.totalStops} stops</span>
          <span>ETA {trip.eta}</span>
        </div>
        <div className="trip-progress-bar">
          <div className="trip-progress-fill" style={{ width: `${trip.completionPct}%` }} />
        </div>
      </div>
      <div className="trip-students">
        <Icon name="users" size={13} />
        {trip.studentsAboard} students aboard
      </div>
    </div>
  );
}
