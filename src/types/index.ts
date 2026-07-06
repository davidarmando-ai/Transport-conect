export interface Student {
  id: string;
  name: string;
  grade: string;
  route: string;
  routeName: string;
  avatar: string;
  status: 'present' | 'absent' | 'pending';
}

export interface Driver {
  id: string;
  name: string;
  busId: string;
  busNumber: string;
  avatar: string;
  status: 'on_duty' | 'off_duty';
  tripsToday: number;
}

export interface Vehicle {
  id: string;
  busNumber: string;
  plate: string;
  status: 'operational' | 'maintenance' | 'idle';
  seats: number;
  imageUrl: string;
}

export interface RouteStop {
  id: string;
  name: string;
  completed: boolean;
}

export interface Route {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'inactive';
  stops: number;
  distance: string;
  students: number;
  color: 'primary' | 'green' | 'amber' | 'blue';
  stopsList: RouteStop[];
}

export interface LiveTrip {
  id: string;
  busNumber: string;
  driverName: string;
  routeName: string;
  routeDescription: string;
  stopsCompleted: number;
  totalStops: number;
  eta: string;
  studentsAboard: number;
  completionPct: number;
}

export interface DashboardStats {
  totalStudents: number;
  activeRoutes: number;
  vehiclesOnRoad: number;
  totalFleet: number;
  attendanceRate: number;
  checkedIn: number;
  totalChecked: number;
  presentCount: number;
  absentCount: number;
  pendingCount: number;
  newStudentsThisWeek: number;
  pendingRoutes: number;
}

export interface User {
  name: string;
  role: string;
  avatar: string;
  school: string;
}

export interface AttendanceData {
  present: number;
  absent: number;
  pending: number;
  total: number;
  rate: number;
}

export interface SidebarLink {
  label: string;
  path: string;
  icon: string;
  badge?: string;
}
