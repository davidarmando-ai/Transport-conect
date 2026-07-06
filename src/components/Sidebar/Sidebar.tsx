import { NavLink } from 'react-router-dom';
import { Icon } from '../Icon/Icon';
import type { IconName } from '../Icon/Icon';
import type { User } from '../../types';

const links: { label: string; path: string; icon: IconName }[] = [
  { label: 'Dashboard', path: '/', icon: 'dashboard' },
  { label: 'Students', path: '/students', icon: 'users' },
  { label: 'Routes', path: '/routes', icon: 'map' },
  { label: 'Drivers', path: '/drivers', icon: 'user-circle' },
  { label: 'Vehicles', path: '/vehicles', icon: 'bus' },
  { label: 'Attendance', path: '/attendance', icon: 'clipboard-check' },
];

const bottomLinks: { label: string; path: string; icon: IconName }[] = [
  { label: 'Notifications', path: '/notifications', icon: 'bell' },
  { label: 'Settings', path: '/settings', icon: 'settings' },
];

interface SidebarProps {
  user: User;
}

export function Sidebar({ user }: SidebarProps) {
  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="sidebar-logo">
          <Icon name="bus" size={20} color="white" />
        </div>
        <div>
          <div className="sidebar-brand">SchoolBus</div>
          <div className="sidebar-sub">Transport Hub</div>
        </div>
      </div>
      <div className="sidebar-school">
        <div className="sidebar-school-inner">
          <Icon name="school" size={15} color="var(--color-amber-foreground)" />
          <span className="sidebar-school-name">{user.school}</span>
        </div>
      </div>

      <nav className="sidebar-nav">
        <div className="sidebar-section">Main Menu</div>
        {links.map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            end={link.path === '/'}
            className={({ isActive }) => `sidebar-link${isActive ? ' active' : ''}`}
          >
            <Icon name={link.icon} size={18} />
            {link.label}
            {link.path === '/' && <span className="sidebar-link-dot" />}
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer">
        {bottomLinks.map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            className={({ isActive }) => `sidebar-link${isActive ? ' active' : ''}`}
          >
            <Icon name={link.icon} size={18} />
            {link.label}
          </NavLink>
        ))}
        <NavLink to="/settings" className={({ isActive }) => `sidebar-user${isActive ? ' sidebar-user-active' : ''}`}>
          <img src={user.avatar} alt={user.name} className="sidebar-user-avatar" />
          <div className="sidebar-user-info">
            <div className="sidebar-user-name">{user.name}</div>
            <div className="sidebar-user-role">{user.role}</div>
          </div>
          <Icon name="chevron-right" size={14} color="var(--color-muted-foreground)" />
        </NavLink>
      </div>
    </aside>
  );
}
