import type { Student, Driver, Vehicle, Route, LiveTrip, DashboardStats, User, AttendanceData } from '../types';
import { currentUser, dashboardStats, liveTrips, students, drivers, vehicles, routes } from './mockData';

export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
}

function delay<T>(data: T, ms = 250 + Math.random() * 250): Promise<ApiResponse<T>> {
  return new Promise((resolve) => setTimeout(() => resolve({ data, success: true }), ms));
}

let studentStore = [...students];
let driverStore = [...drivers];
let vehicleStore = [...vehicles];
let routeStore = [...routes];
let tripStore = [...liveTrips];

export const mockService = {
  getUser: (): Promise<ApiResponse<User>> => delay(currentUser),

  getDashboardStats: (): Promise<ApiResponse<DashboardStats>> => {
    const active = routeStore.filter(r => r.status === 'active').length;
    return delay({
      ...dashboardStats,
      activeRoutes: active,
      vehiclesOnRoad: tripStore.filter(t => t.completionPct < 100).length,
    });
  },

  getAttendance: (): Promise<ApiResponse<AttendanceData>> => {
    const present = studentStore.filter(s => s.status === 'present').length;
    const absent = studentStore.filter(s => s.status === 'absent').length;
    const pending = studentStore.filter(s => s.status === 'pending').length;
    const total = studentStore.length;
    return delay({
      present, absent, pending, total,
      rate: total > 0 ? Math.round((present / total) * 100) : 0,
    });
  },

  getLiveTrips: (): Promise<ApiResponse<LiveTrip[]>> => delay(tripStore),

  updateLiveTrips: (updated: LiveTrip[]): void => { tripStore = updated; },

  getStudents: (_page = 1, _limit = 100): Promise<ApiResponse<{ items: Student[]; total: number }>> =>
    delay({ items: studentStore, total: studentStore.length }),

  addStudent: (data: { name: string; grade: string; route: string }): Promise<ApiResponse<Student>> => {
    const newStudent: Student = {
      id: `s${Date.now()}`,
      name: data.name,
      grade: data.grade,
      route: data.route,
      routeName: `Route ${data.route}`,
      avatar: `https://storage.googleapis.com/banani-avatars/avatar/${Math.random() > 0.5 ? 'female' : 'male'}/13-17/North American/${Math.floor(Math.random() * 6)}`,
      status: 'pending',
    };
    studentStore = [newStudent, ...studentStore];
    return delay(newStudent, 500);
  },

  updateStudentStatus: (id: string, status: Student['status']): Promise<ApiResponse<Student>> => {
    const student = studentStore.find(s => s.id === id)!;
    student.status = status;
    return delay(student);
  },

  getDrivers: (): Promise<ApiResponse<Driver[]>> => delay(driverStore),

  getVehicles: (): Promise<ApiResponse<Vehicle[]>> => delay(vehicleStore),

  getRoutes: (): Promise<ApiResponse<Route[]>> => delay(routeStore),

  addNotification: (title: string): void => {
    console.log(`[Notification] ${title}`);
  },
};
