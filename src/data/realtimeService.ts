import type { LiveTrip } from '../types';

const etaOptions = ['8:12 AM', '8:22 AM', '8:32 AM', '8:42 AM', '8:52 AM', '9:05 AM', '9:15 AM', 'Arrived'];

let tick = 0;

export function simulateRealtimeUpdate(trips: LiveTrip[]): LiveTrip[] {
  tick++;
  return trips.map((trip, i) => {
    const etaIndex = Math.floor((tick + i) % etaOptions.length);
    const pctDelta = Math.sin((tick + i) * 0.1) * 3;
    const newPct = Math.min(100, Math.max(5, trip.completionPct + pctDelta));
    const stopsDone = Math.max(1, Math.floor((newPct / 100) * trip.totalStops));

    return {
      ...trip,
      eta: etaOptions[etaIndex],
      completionPct: Math.round(newPct),
      stopsCompleted: stopsDone,
      studentsAboard: trip.studentsAboard + (Math.round(Math.sin(tick + i) * 2)),
    };
  });
}

export function simulateNewNotification(): { title: string; time: string } | null {
  const updates = [
    { title: 'Bus #01 completed Route A', time: 'Just now' },
    { title: 'Emma Johnson checked in', time: 'Just now' },
    { title: 'Route B is 5 min behind schedule', time: 'Just now' },
    { title: 'New student assigned to Route D', time: 'Just now' },
    { title: 'Bus #04 arrived at school', time: 'Just now' },
  ];
  if (Math.random() > 0.3) return null;
  return updates[Math.floor(Math.random() * updates.length)];
}
