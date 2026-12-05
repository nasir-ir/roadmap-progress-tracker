/**
 * Sidebar
 *
 * Renders dashboard navigation and the local-save indicator for the legacy tracker.
 * It receives the active page and navigation callback from App.
 */
export type View = 'overview' | 'stack' | 'roadmap' | 'my-roadmaps' | 'projects' | 'tracker';

interface SidebarProps {
  currentView: View;
  progress: number;
  isOpen: boolean;
  onNavigate: (view: View) => void;
}

interface NavigationItem {
  id: View;
  label: string;
  icon: string;
}

// Keep navigation labels and IDs in one place so the menu stays consistent.
const navigationItems: NavigationItem[] = [
  { id: 'overview', label: 'Overview', icon: '◫' },
  { id: 'stack', label: 'Tech Stack', icon: '⌘' },
  { id: 'roadmap', label: 'Roadmap', icon: '⌁' },
  { id: 'my-roadmaps', label: 'My Roadmaps', icon: '▤' },
  { id: 'projects', label: 'Projects', icon: '▣' },
  { id: 'tracker', label: 'Topic Tracker', icon: '✓' },
];

export function Sidebar({
  currentView,
  progress,
  isOpen,
  onNavigate,
}: SidebarProps) {
  const sidebarClassName = isOpen ? 'sidebar open' : 'sidebar';

  return (
    <aside className={sidebarClassName} id="sidebar">
      <div className="brand">
        <div className="brand-mark">R</div>

        <div>
          <div className="brand-name">ROADMAP TRACKER</div>
          <div className="brand-sub">LEARNING WORKSPACE</div>
        </div>
      </div>

      <div className="side-label">WORKSPACE</div>

      <nav className="nav-list" aria-label="Main navigation">
        {navigationItems.map((item) => {
          const isActive = currentView === item.id;
          const itemClassName = isActive ? 'nav-item active' : 'nav-item';

          return (
            <button
              key={item.id}
              className={itemClassName}
              onClick={() => onNavigate(item.id)}
              aria-current={isActive ? 'page' : undefined}
            >
              <span className="nav-icon" aria-hidden="true">
                {item.icon}
              </span>

              <span>{item.label}</span>

              {item.id === 'tracker' && (
                <span className="nav-count" id="nav-count">
                  {progress}%
                </span>
              )}
            </button>
          );
        })}
      </nav>

      <div className="sidebar-bottom">
        <div className="track-card">
          <span className="track-dot" />

          <div>
            <strong>Legacy tracker saved locally</strong>
            <small>Your browser · This device</small>
          </div>
        </div>

        <div className="version">
          ROADMAP TRACKER <span>·</span> V2.0
        </div>
      </div>
    </aside>
  );
}
