import { useNavigate } from 'react-router-dom';
import { Icon } from '../Icon/Icon';

interface HeaderProps {
  title: string;
  subtitle: string;
  liveCount?: number;
}

export function Header({ title, subtitle, liveCount = 4 }: HeaderProps) {
  const navigate = useNavigate();

  return (
    <header className="header">
      <div>
        <h1 className="header-title">{title}</h1>
        <p className="header-sub">{subtitle}</p>
      </div>
      <div className="header-actions">
        <div className="live-badge">
          <span className="live-dot" />
          <span>{liveCount} buses live</span>
        </div>
        <button className="icon-btn" aria-label="Notifications" onClick={() => navigate('/notifications')}>
          <Icon name="bell" size={17} color="var(--color-muted-foreground)" />
        </button>
        <button className="icon-btn" aria-label="Search" onClick={() => navigate('/students')}>
          <Icon name="search" size={17} color="var(--color-muted-foreground)" />
        </button>
      </div>
    </header>
  );
}
