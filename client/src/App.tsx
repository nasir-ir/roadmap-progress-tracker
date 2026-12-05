/**
 * App
 *
 * The root component for the Roadmap Progress Tracker.
 * It checks the Better Auth session before rendering the existing dashboard.
 */
import { useRef, useState } from 'react';
import type { ChangeEvent } from 'react';

import { AuthScreen } from './components/auth/AuthScreen';
import { Sidebar, type View } from './components/layout/Sidebar';
import { Topbar } from './components/layout/Topbar';
import { Overview } from './pages/Overview';
import { TechStack } from './pages/TechStack';
import { Roadmap } from './pages/Roadmap';
import { RoadmapLibrary } from './pages/RoadmapLibrary';
import { Projects } from './pages/Projects';
import { TopicTracker } from './pages/TopicTracker';
import { useProgress } from './hooks/useProgress';
import { authClient } from './lib/auth-client';
import type { ProgressState } from './utils/storage';

function App() {
  const [currentView, setCurrentView] = useState<View>('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const importInput = useRef<HTMLInputElement>(null);
  const session = authClient.useSession();
  const progress = useProgress();

  if (session.isPending) {
    return (
      <main className="auth-loading">
        <div className="brand-mark">R</div>
        <p>Checking your session...</p>
      </main>
    );
  }

  if (!session.data) {
    return <AuthScreen />;
  }

  /**
   * Changes the visible page and closes the mobile navigation drawer.
   */
  function navigateTo(view: View) {
    setCurrentView(view);
    setSidebarOpen(false);

    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  }

  /**
   * Creates a JSON file containing the user's current progress.
   */
  function exportBackup() {
    const backup = {
      app: 'Roadmap Progress Tracker',
      version: 1,
      exportedAt: new Date().toISOString(),
      state: progress.progress,
    };

    const backupJson = JSON.stringify(backup, null, 2);
    const backupBlob = new Blob([backupJson], {
      type: 'application/json',
    });

    const downloadUrl = URL.createObjectURL(backupBlob);
    const downloadLink = document.createElement('a');

    downloadLink.href = downloadUrl;
    downloadLink.download = 'roadmap-progress-backup.json';
    downloadLink.click();

    URL.revokeObjectURL(downloadUrl);
  }

  /**
   * Reads a backup file and passes its progress data to the progress hook.
   */
  async function importBackup(file?: File) {
    if (!file) {
      return;
    }

    try {
      const fileContents = await file.text();
      const parsedData: unknown = JSON.parse(fileContents);

      if (!isObjectRecord(parsedData)) {
        throw new Error('Backup file must contain a JSON object.');
      }

      // New backups wrap progress in a "state" property.
      // The fallback also accepts older backups containing progress directly.
      const importedProgress = 'state' in parsedData
        ? parsedData.state
        : parsedData;

      if (!isObjectRecord(importedProgress)) {
        throw new Error('Backup progress is not valid.');
      }

      progress.importProgress(importedProgress as Partial<ProgressState>);
    } catch {
      window.alert(
        'Could not read that backup file. Please choose a valid Roadmap Progress Tracker JSON backup.',
      );
    }
  }

  /**
   * Handles the file input change and clears it so the same file can be selected again.
   */
  function handleBackupFileChange(event: ChangeEvent<HTMLInputElement>) {
    const selectedFile = event.target.files?.[0];

    void importBackup(selectedFile);
    event.target.value = '';
  }

  function openImportPicker() {
    importInput.current?.click();
  }

  function toggleSidebar() {
    setSidebarOpen((isOpen) => !isOpen);
  }

  async function signOut() {
    const result = await authClient.signOut();

    if (result.error) {
      window.alert(result.error.message || 'Could not sign out. Please try again.');
    }
  }

  return (
    <div className="app-shell">
      <Sidebar
        currentView={currentView}
        progress={progress.totalPercent}
        isOpen={sidebarOpen}
        onNavigate={navigateTo}
      />

      <div className="main-area">
        <Topbar
          currentView={currentView}
          userName={session.data.user.name || session.data.user.email}
          onMenuClick={toggleSidebar}
          onExport={exportBackup}
          onImport={openImportPicker}
          onSignOut={signOut}
        />

        <main className="content" id="content">
          {currentView === 'overview' && (
            <Overview
              {...progress}
              onNavigate={navigateTo}
            />
          )}

          {currentView === 'stack' && <TechStack />}

          {currentView === 'roadmap' && (
            <Roadmap
              modulePercent={progress.modulePercent}
              onOpenTracker={() => navigateTo('tracker')}
            />
          )}

          {currentView === 'my-roadmaps' && (
            <RoadmapLibrary userId={session.data.user.id} />
          )}

          {currentView === 'projects' && (
            <Projects
              features={progress.progress.features}
              toggleFeature={progress.toggleFeature}
            />
          )}

          {currentView === 'tracker' && (
            <TopicTracker
              topics={progress.topics}
              completedTopics={progress.completedTopics}
              totalTopics={progress.totalTopics}
              progress={progress.progress}
              toggleTopic={progress.toggleTopic}
              modulePercent={progress.modulePercent}
            />
          )}
        </main>

        <footer className="footer">
          Your legacy learning tracker is saved in this browser. My Roadmaps are synced to your account.
          <span>BUILT TO KEEP YOU MOVING</span>
        </footer>
      </div>

      <input
        ref={importInput}
        type="file"
        accept="application/json,.json"
        hidden
        onChange={handleBackupFileChange}
      />
    </div>
  );
}

/**
 * Checks whether an unknown JSON value is a plain object-like record.
 * This prevents arrays and null from being treated as backup objects.
 */
function isObjectRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export default App;
