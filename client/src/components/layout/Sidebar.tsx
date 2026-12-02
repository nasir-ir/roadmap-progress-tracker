export type View = 'overview' | 'stack' | 'roadmap' | 'projects' | 'tracker';

interface SidebarProps {
  currentView: View;
  progress: number;
  isOpen: boolean;
  onNavigate: (view: View) => void;
}

const navigation: { id: View; label: string; icon: string }[] = [
  { id: 'overview', label: 'Overview', icon: '◫' },
  { id: 'stack', label: 'Tech Stack', icon: '⌘' },
  { id: 'roadmap', label: 'Roadmap', icon: '⌁' },
  { id: 'projects', label: 'Projects', icon: '▣' },
  { id: 'tracker', label: 'Topic Tracker', icon: '✓' },
];

export function Sidebar({ currentView, progress, isOpen, onNavigate }: SidebarProps) {
  return (
    <aside className={`sidebar ${isOpen ? 'open' : ''}`} id="sidebar">
      <div className="brand">
        <div className="brand-mark">N</div>
        <div><div className="brand-name">ROADMAP TRACKER</div><div className="brand-sub">LEARNING WORKSPACE</div></div>
      </div>
      <div className="side-label">WORKSPACE</div>
      <nav className="nav-list" aria-label="Main navigation">
        {navigation.map((item) => (
          <button key={item.id} className={`nav-item ${currentView === item.id ? 'active' : ''}`}
            onClick={() => onNavigate(item.id)} aria-current={currentView === item.id ? 'page' : undefined}>
            <span className="nav-icon" aria-hidden="true">{item.icon}</span>
            <span>{item.label}</span>
            {item.id === 'tracker' && <span className="nav-count" id="nav-count">{progress}%</span>}
          </button>
        ))}
      </nav>
      <div className="sidebar-bottom">
        <div className="track-card"><span className="track-dot" /><div><strong>Progress saved locally</strong><small>Your browser · This device</small></div></div>
        <div className="version">ROADMAP TRACKER <span>·</span> V2.0</div>
      </div>
    </aside>
  );
}
