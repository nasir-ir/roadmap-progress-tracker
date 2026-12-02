import type { View } from './Sidebar';
interface TopbarProps { currentView: View; onMenuClick: () => void; onExport: () => void; onImport: () => void; }
const labels: Record<View, string> = { overview: 'Overview', stack: 'Tech Stack', roadmap: 'Roadmap', projects: 'Projects', tracker: 'Topic Tracker' };
export function Topbar({ currentView, onMenuClick, onExport, onImport }: TopbarProps) {
  return <header className="topbar"><div className="breadcrumb"><button className="mobile-menu" onClick={onMenuClick} aria-label="Toggle navigation">☰</button><span>WORKSPACE</span><i>/</i><strong>{labels[currentView]}</strong></div><div className="top-actions"><span className="save-indicator"><span className="save-dot" /> Saved on this device</span><button className="secondary-btn" onClick={onExport}>Export backup</button><button className="secondary-btn" onClick={onImport}>Import backup</button></div></header>;
}
