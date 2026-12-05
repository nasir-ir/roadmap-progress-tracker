/**
 * My Roadmaps
 *
 * Lists roadmaps saved to the signed-in user's account and provides the first cloud creation flow.
 * The page stays separate from the legacy tracker so existing browser progress remains untouched.
 */

import { useState } from 'react';

import './RoadmapLibrary.css';
import type { FormEvent } from 'react';

import { PageHeading } from '../components/common/PageHeading';
import { useRoadmaps } from '../hooks/useRoadmaps';
import type { Roadmap } from '../types/roadmap';
import { createRoadmap as buildRoadmap } from '../utils/roadmapOperations';
import { getRoadmapProgress } from '../utils/roadmapProgress';

interface RoadmapLibraryProps {
  userId: string;
}

export function RoadmapLibrary({ userId }: RoadmapLibraryProps) {
  const {
    roadmaps,
    isLoading,
    error,
    createRoadmap,
    deleteRoadmap,
  } = useRoadmaps();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('General');
  const [isCreating, setIsCreating] = useState(false);
  const [formError, setFormError] = useState('');

  async function handleCreateRoadmap(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError('');

    const trimmedTitle = title.trim();

    if (!trimmedTitle) {
      setFormError('Give your roadmap a title before creating it.');
      return;
    }

    const newRoadmap = buildRoadmap({
      userId,
      title: trimmedTitle,
      description: description.trim(),
      category: category.trim() || 'General',
    });

    setIsCreating(true);

    try {
      await createRoadmap(newRoadmap);
      setTitle('');
      setDescription('');
      setCategory('General');
    } catch (creationError) {
      const message = creationError instanceof Error
        ? creationError.message
        : 'Could not create your roadmap.';

      setFormError(message);
    } finally {
      setIsCreating(false);
    }
  }

  async function handleDeleteRoadmap(roadmap: Roadmap) {
    const shouldDelete = window.confirm(
      `Delete "${roadmap.title}"? This will permanently remove its phases, modules and tasks.`,
    );

    if (!shouldDelete) {
      return;
    }

    try {
      await deleteRoadmap(roadmap.id);
    } catch (deletionError) {
      const message = deletionError instanceof Error
        ? deletionError.message
        : 'Could not delete this roadmap.';

      window.alert(message);
    }
  }

  return (
    <>
      <PageHeading
        kicker="YOUR CLOUD WORKSPACE"
        title="My Roadmaps"
        description="Create and organize learning plans for any goal. Your roadmaps are saved to your account and available when you sign in."
      />

      <section className="card roadmap-create-card">
        <div className="roadmap-section-heading">
          <div>
            <h2 className="card-title">Create a roadmap</h2>
            <p className="card-subtitle">
              Start with the basics. You can add phases, modules and tasks as the editor takes shape.
            </p>
          </div>
        </div>

        <form className="roadmap-create-form" onSubmit={handleCreateRoadmap}>
          <label className="auth-field">
            <span>Roadmap title</span>
            <input
              type="text"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="e.g. Become a full-stack developer"
              maxLength={160}
              required
            />
          </label>

          <label className="auth-field">
            <span>Description</span>
            <textarea
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              placeholder="What do you want to achieve?"
              rows={3}
              maxLength={5000}
            />
          </label>

          <label className="auth-field">
            <span>Category</span>
            <input
              type="text"
              value={category}
              onChange={(event) => setCategory(event.target.value)}
              placeholder="e.g. Software Development"
              maxLength={100}
            />
          </label>

          {formError && (
            <p className="auth-error" role="alert">
              {formError}
            </p>
          )}

          <div>
            <button className="primary-btn" type="submit" disabled={isCreating}>
              {isCreating ? 'Creating roadmap...' : 'Create roadmap'}
            </button>
          </div>
        </form>
      </section>

      <div className="roadmap-section-heading roadmap-list-heading">
        <div>
          <h2 className="section-title">Your roadmaps</h2>
          <p className="card-subtitle">
            {roadmaps.length} {roadmaps.length === 1 ? 'roadmap' : 'roadmaps'} in your account
          </p>
        </div>
      </div>

      {isLoading && (
        <div className="card roadmap-message">
          Loading your roadmaps...
        </div>
      )}

      {!isLoading && error && (
        <div className="card roadmap-message roadmap-message-error" role="alert">
          <strong>We couldn't load your roadmaps.</strong>
          <p>{error}</p>
        </div>
      )}

      {!isLoading && !error && roadmaps.length === 0 && (
        <div className="card empty-state roadmap-empty-state">
          <strong>No roadmaps yet</strong>
          <p>Create your first roadmap above. It will be saved to your account.</p>
        </div>
      )}

      {!isLoading && !error && roadmaps.length > 0 && (
        <div className="roadmap-library-grid">
          {roadmaps.map((roadmap) => {
            const progress = getRoadmapProgress(roadmap);
            const phaseCount = roadmap.phases.length;
            const moduleCount = roadmap.phases.reduce((total, phase) => {
              return total + phase.modules.length;
            }, 0);
            const taskCount = roadmap.phases.reduce((total, phase) => {
              return total + phase.modules.reduce((moduleTotal, module) => {
                return moduleTotal + module.tasks.length;
              }, 0);
            }, 0);

            return (
              <article className="card roadmap-library-card" key={roadmap.id}>
                <div className="roadmap-card-topline">
                  <span className="tag">{roadmap.category}</span>
                  <span className={`roadmap-status status-${roadmap.status}`}>
                    {roadmap.status.replace('_', ' ')}
                  </span>
                </div>

                <h3>{roadmap.title}</h3>
                <p className="roadmap-card-description">
                  {roadmap.description || 'No description added yet.'}
                </p>

                <div className="roadmap-card-counts">
                  <span>{phaseCount} phases</span>
                  <span>{moduleCount} modules</span>
                  <span>{taskCount} tasks</span>
                </div>

                <div className="roadmap-card-progress">
                  <div className="progress-meta">
                    <span>Progress</span>
                    <strong>{progress.percentage}%</strong>
                  </div>
                  <div className="progress-track">
                    <div
                      className="progress-fill"
                      style={{ width: `${progress.percentage}%` }}
                    />
                  </div>
                  <small>
                    {progress.completed} of {progress.total} work items completed
                  </small>
                </div>

                <div className="roadmap-card-actions">
                  <span>
                    Updated {new Date(roadmap.updatedAt).toLocaleDateString()}
                  </span>
                  <button
                    className="secondary-btn danger-btn"
                    type="button"
                    onClick={() => void handleDeleteRoadmap(roadmap)}
                  >
                    Delete
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </>
  );
}
