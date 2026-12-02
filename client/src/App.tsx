/**
 * App
 * Owns top-level navigation, shared progress state, and backup import/export.
 * It connects the page components while keeping each page's UI in its own file.
 */
import { useRef, useState } from 'react';
import type { ProgressState } from './utils/storage';
import { Sidebar, type View } from './components/layout/Sidebar';
import { Topbar } from './components/layout/Topbar';
import { Overview } from './pages/Overview';
import { TechStack } from './pages/TechStack';
import { Roadmap } from './pages/Roadmap';
import { Projects } from './pages/Projects';
import { TopicTracker } from './pages/TopicTracker';
import { useProgress } from './hooks/useProgress';

function App() {
  const [currentView, setCurrentView] = useState<View>('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const importInput = useRef<HTMLInputElement>(null);
  const progress = useProgress();

  // Navigation closes the mobile drawer so the selected page is immediately visible.
  const navigate = (view: View) => {
    setCurrentView(view);
    setSidebarOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Backups remain portable JSON so progress can be moved between browsers manually.
  const exportBackup = () => {
    const backup = { app: 'Project NOVA Tracker', version: 1, exportedAt: new Date().toISOString(), state: progress.progress };
    const blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'project-nova-backup.json';
    anchor.click();
    URL.revokeObjectURL(url);
  };

  const importBackup = async (file?: File) => {
    if (!file) return;
    try {
      const data: unknown = JSON.parse(await file.text());
      if (!data || typeof data !== 'object' || Array.isArray(data)) throw new Error('Invalid backup');
      const incoming = ('state' in data ? data.state : data) as Partial<ProgressState>;
      if (!incoming || typeof incoming !== 'object' || Array.isArray(incoming)) throw new Error('Invalid state');
      progress.importProgress(incoming);
    } catch {
      window.alert('Could not read that backup file. Please choose a valid Roadmap Tracker JSON backup.');
    }
  };

  const pageTitle: Record<View, string> = {
    overview: 'Overview', stack: 'Tech Stack', roadmap: 'Roadmap', projects: 'Projects', tracker: 'Topic Tracker',
  };

  return <div className="app-shell">
    <Sidebar currentView={currentView} progress={progress.totalPercent} isOpen={sidebarOpen} onNavigate={navigate} />
    <div className="main-area">
      <Topbar currentView={currentView} onMenuClick={() => setSidebarOpen((open) => !open)} onExport={exportBackup} onImport={() => importInput.current?.click()} />
      <main className="content" id="content">
        {currentView === 'overview' && <Overview {...progress} onNavigate={navigate} />}
        {currentView === 'stack' && <TechStack />}
        {currentView === 'roadmap' && <Roadmap modulePercent={progress.modulePercent} onOpenTracker={() => navigate('tracker')} />}
        {currentView === 'projects' && <Projects features={progress.progress.features} toggleFeature={progress.toggleFeature} />}
        {currentView === 'tracker' && <TopicTracker topics={progress.topics} completedTopics={progress.completedTopics} totalTopics={progress.totalTopics} progress={progress.progress} toggleTopic={progress.toggleTopic} modulePercent={progress.modulePercent} />}
      </main>
      <footer className="footer">Your learning progress stays in your browser until account sync is implemented.<span>BUILT TO KEEP YOU MOVING</span></footer>
    </div>
    <input ref={importInput} type="file" accept="application/json,.json" hidden onChange={(event) => { void importBackup(event.target.files?.[0]); event.target.value = ''; }} />
  </div>;
}

export default App;
