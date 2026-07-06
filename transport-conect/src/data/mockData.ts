import type {
  Student, Driver, Vehicle, Route, LiveTrip,
  DashboardStats, User, AttendanceData
} from '../types';

export const currentUser: User = {
  name: 'Sarah Mitchell',
  role: 'Administrator',
  avatar: 'https://storage.googleapis.com/banani-avatars/avatar/female/35-50/North American/0',
  school: 'Maplewood Academy',
};

export const dashboardStats: DashboardStats = {
  totalStudents: 342,
  activeRoutes: 8,
  vehiclesOnRoad: 4,
  totalFleet: 12,
  attendanceRate: 91,
  checkedIn: 187,
  totalChecked: 210,
  presentCount: 187,
  absentCount: 8,
  pendingCount: 15,
  newStudentsThisWeek: 5,
  pendingRoutes: 2,
};

export const attendance: AttendanceData = {
  present: 187,
  absent: 8,
  pending: 15,
  total: 210,
  rate: 89,
};

export const liveTrips: LiveTrip[] = [
  { id: '1', busNumber: 'Bus #01', driverName: 'Marcus Lee', routeName: 'Route A – Northside', routeDescription: 'Northside Loop', stopsCompleted: 5, totalStops: 8, eta: '8:22 AM', studentsAboard: 28, completionPct: 63 },
  { id: '2', busNumber: 'Bus #04', driverName: 'Tom Rivera', routeName: 'Route B – Eastview', routeDescription: 'Eastview Drive', stopsCompleted: 3, totalStops: 6, eta: '8:42 AM', studentsAboard: 22, completionPct: 50 },
  { id: '3', busNumber: 'Bus #07', driverName: 'Diana Chen', routeName: 'Route C – Hillside', routeDescription: 'Hillside Circle', stopsCompleted: 7, totalStops: 7, eta: 'Arrived', studentsAboard: 19, completionPct: 100 },
  { id: '4', busNumber: 'Bus #09', driverName: 'James Park', routeName: 'Route D – Westend', routeDescription: 'Westend Run', stopsCompleted: 2, totalStops: 9, eta: '9:05 AM', studentsAboard: 31, completionPct: 22 },
];

export const students: Student[] = [
  { id: 's1', name: 'Emma Johnson', grade: 'Grade 5', route: 'A', routeName: 'Route A', avatar: 'https://storage.googleapis.com/banani-avatars/avatar/female/13-17/North American/1', status: 'present' },
  { id: 's2', name: 'Noah Williams', grade: 'Grade 3', route: 'B', routeName: 'Route B', avatar: 'https://storage.googleapis.com/banani-avatars/avatar/male/13-17/African/2', status: 'present' },
  { id: 's3', name: 'Sofia Ramirez', grade: 'Grade 6', route: 'C', routeName: 'Route C', avatar: 'https://storage.googleapis.com/banani-avatars/avatar/female/13-17/Hispanic/3', status: 'absent' },
  { id: 's4', name: 'Liam Patel', grade: 'Grade 4', route: 'A', routeName: 'Route A', avatar: 'https://storage.googleapis.com/banani-avatars/avatar/male/13-17/South Asian/4', status: 'pending' },
  { id: 's5', name: 'Chloe Kim', grade: 'Grade 2', route: 'D', routeName: 'Route D', avatar: 'https://storage.googleapis.com/banani-avatars/avatar/female/13-17/East Asian/5', status: 'present' },
  { id: 's6', name: 'Ethan Brown', grade: 'Grade 5', route: 'B', routeName: 'Route B', avatar: 'https://storage.googleapis.com/banani-avatars/avatar/male/13-17/North American/0', status: 'absent' },
  { id: 's7', name: 'Mia Garcia', grade: 'Grade 1', route: 'A', routeName: 'Route A', avatar: 'https://storage.googleapis.com/banani-avatars/avatar/female/13-17/Hispanic/1', status: 'present' },
  { id: 's8', name: 'Lucas Martinez', grade: 'Grade 3', route: 'D', routeName: 'Route D', avatar: 'https://storage.googleapis.com/banani-avatars/avatar/male/13-17/Hispanic/2', status: 'present' },
];

export const drivers: Driver[] = [
  { id: 'd1', name: 'Marcus Lee', busId: '1', busNumber: 'Bus #01', avatar: 'https://storage.googleapis.com/banani-avatars/avatar/male/35-50/African/0', status: 'on_duty', tripsToday: 2 },
  { id: 'd2', name: 'Tom Rivera', busId: '2', busNumber: 'Bus #04', avatar: 'https://storage.googleapis.com/banani-avatars/avatar/male/35-50/Hispanic/1', status: 'on_duty', tripsToday: 1 },
  { id: 'd3', name: 'Diana Chen', busId: '3', busNumber: 'Bus #07', avatar: 'https://storage.googleapis.com/banani-avatars/avatar/female/35-50/East Asian/2', status: 'on_duty', tripsToday: 3 },
  { id: 'd4', name: 'James Park', busId: '4', busNumber: 'Bus #09', avatar: 'https://storage.googleapis.com/banani-avatars/avatar/male/35-50/East Asian/3', status: 'on_duty', tripsToday: 1 },
  { id: 'd5', name: 'Karen Smith', busId: '5', busNumber: 'Bus #02', avatar: 'https://storage.googleapis.com/banani-avatars/avatar/female/35-50/North American/4', status: 'off_duty', tripsToday: 0 },
  { id: 'd6', name: 'Robert Chen', busId: '6', busNumber: 'Bus #05', avatar: 'https://storage.googleapis.com/banani-avatars/avatar/male/35-50/East Asian/0', status: 'off_duty', tripsToday: 0 },
];

export const vehicles: Vehicle[] = [
  { id: 'v1', busNumber: 'Bus #01', plate: 'SCH-1042', status: 'operational', seats: 42, imageUrl: 'https://storage.googleapis.com/banani-generated-images/generated-images/889e4908-02cd-424e-82b2-2bb0b9a4dd4b.jpg' },
  { id: 'v2', busNumber: 'Bus #02', plate: 'SCH-1051', status: 'maintenance', seats: 38, imageUrl: 'https://storage.googleapis.com/banani-generated-images/generated-images/1d93b0ea-594e-4927-8923-a10c43c90064.jpg' },
  { id: 'v3', busNumber: 'Bus #04', plate: 'SCH-1063', status: 'operational', seats: 44, imageUrl: 'https://storage.googleapis.com/banani-generated-images/generated-images/48cfd3f5-8e3f-4264-8829-b5d279937a6b.jpg' },
  { id: 'v4', busNumber: 'Bus #09', plate: 'SCH-1078', status: 'idle', seats: 36, imageUrl: 'https://storage.googleapis.com/banani-generated-images/generated-images/01b41c79-83bf-4b06-b8f3-5e0840cd2e01.jpg' },
  { id: 'v5', busNumber: 'Bus #05', plate: 'SCH-1085', status: 'operational', seats: 40, imageUrl: 'https://storage.googleapis.com/banani-generated-images/generated-images/889e4908-02cd-424e-82b2-2bb0b9a4dd4b.jpg' },
  { id: 'v6', busNumber: 'Bus #07', plate: 'SCH-1092', status: 'operational', seats: 42, imageUrl: 'https://storage.googleapis.com/banani-generated-images/generated-images/48cfd3f5-8e3f-4264-8829-b5d279937a6b.jpg' },
];

export const routes: Route[] = [
  {
    id: 'r1', name: 'Route A', description: 'Northside Loop', status: 'active',
    stops: 8, distance: '14.2 km', students: 28, color: 'primary',
    stopsList: [
      { id: 'rs1', name: 'Oak Street', completed: true },
      { id: 'rs2', name: 'Maple Avenue', completed: true },
      { id: 'rs3', name: 'Pine Road', completed: true },
      { id: 'rs4', name: 'Cedar Lane', completed: true },
      { id: 'rs5', name: 'Birch Drive', completed: true },
      { id: 'rs6', name: 'Elm Street', completed: false },
      { id: 'rs7', name: 'Walnut Way', completed: false },
      { id: 'rs8', name: 'Cherry Blossom', completed: false },
    ],
  },
  {
    id: 'r2', name: 'Route B', description: 'Eastview Drive', status: 'active',
    stops: 6, distance: '9.8 km', students: 22, color: 'green',
    stopsList: [
      { id: 'rs9', name: 'Sunset Blvd', completed: true },
      { id: 'rs10', name: 'Lakeview Dr', completed: true },
      { id: 'rs11', name: 'Hillcrest Ave', completed: true },
      { id: 'rs12', name: 'River Rd', completed: false },
      { id: 'rs13', name: 'Park Lane', completed: false },
      { id: 'rs14', name: 'Garden St', completed: false },
    ],
  },
  {
    id: 'r3', name: 'Route C', description: 'Hillside Circle', status: 'inactive',
    stops: 7, distance: '11.4 km', students: 19, color: 'amber',
    stopsList: [
      { id: 'rs15', name: 'Mountain View', completed: true },
      { id: 'rs16', name: 'Valley Rd', completed: true },
      { id: 'rs17', name: 'Ridge Way', completed: true },
      { id: 'rs18', name: 'Peak Dr', completed: true },
      { id: 'rs19', name: 'Summit Ave', completed: true },
      { id: 'rs20', name: 'Crest Ln', completed: true },
      { id: 'rs21', name: 'Highland Blvd', completed: true },
    ],
  },
  {
    id: 'r4', name: 'Route D', description: 'Westend Run', status: 'active',
    stops: 9, distance: '16.1 km', students: 31, color: 'blue',
    stopsList: [
      { id: 'rs22', name: 'West Gate', completed: true },
      { id: 'rs23', name: 'Broadway', completed: true },
      { id: 'rs24', name: 'Main St', completed: false },
      { id: 'rs25', name: 'Church Rd', completed: false },
      { id: 'rs26', name: 'School Ln', completed: false },
      { id: 'rs27', name: 'Park Ave', completed: false },
      { id: 'rs28', name: 'College Dr', completed: false },
      { id: 'rs29', name: 'Liberty St', completed: false },
      { id: 'rs30', name: 'Union Sq', completed: false },
    ],
  },
];
