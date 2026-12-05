/**
 * Topbar
 *
 * Displays the current dashboard location, account identity, and backup actions.
 * App owns navigation, authentication, and import/export behavior.
 */
import type { View } from './Sidebar';

interface TopbarProps {
  currentView: View;
  userName: string;
  onMenuClick: () => void;
  onExport: () => void;
  onImport: () => void;
  onSignOut: () => void;
}

const pageLabels: Record<View, string> = {
  overview: 'Overview',
  stack: 'Tech Stack',
  roadmap: 'Roadmap',
  'my-roadmaps': 'My Roadmaps',
  projects: 'Projects',
  tracker: 'Topic Tracker',
};

export function Topbar({
  currentView,
  userName,
  onMenuClick,
  onExport,
  onImport,
  onSignOut,
}: TopbarProps) {
  const currentPageLabel = pageLabels[currentView];

  return (
    <header className="topbar">
      <div className="breadcrumb">
        <button
          className="mobile-menu"
          onClick={onMenuClick}
          aria-label="Toggle navigation"
        >
          ☰
        </button>

        <span>WORKSPACE</span>
        <i>/</i>
        <strong>{currentPageLabel}</strong>
      </div>

      <div className="top-actions">
        <span className="save-indicator">
          <span className="save-dot" />
          Legacy progress saved locally
        </span>

        <button className="secondary-btn" onClick={onExport}>
          Export backup
        </button>

        <button className="secondary-btn" onClick={onImport}>
          Import backup
        </button>

        <span className="account-name" title={userName}>
          {userName}
        </span>

        <button className="secondary-btn" onClick={onSignOut}>
          Sign out
        </button>
      </div>
    </header>
  );
}
