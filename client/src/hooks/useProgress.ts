/**
 * useProgress hook
 * Owns the learning progress state and derives completion statistics from roadmap data.
 * It keeps progress logic out of page components so every page reads and updates one shared state.
 */
import { useCallback, useEffect, useMemo, useState } from 'react';
import { dsa, modules, projects } from '../data/roadmap';
import { emptyProgress, loadProgress, saveProgress, type ProgressState } from '../utils/storage';

export function useProgress() {
  const [progress, setProgress] = useState<ProgressState>(loadProgress);
  useEffect(() => { saveProgress(progress); }, [progress]);

  const topics = useMemo(() => modules.flatMap((module, moduleIndex) =>
    Object.entries(module.groups).flatMap(([group, items], groupIndex) =>
      items.map((name, topicIndex) => ({ id: `${moduleIndex}:${groupIndex}:${topicIndex}`, name, module: moduleIndex, group })),
    ),
  ), []);

  const completedTopics = topics.filter((topic) => progress.topics[topic.id]).length;
  const totalTopics = topics.length;
  const totalPercent = totalTopics ? Math.round((completedTopics / totalTopics) * 100) : 0;
  const modulePercent = useCallback((moduleIndex: number) => {
    const list = topics.filter((topic) => topic.module === moduleIndex);
    const done = list.filter((topic) => progress.topics[topic.id]).length;
    return list.length ? Math.round((done / list.length) * 100) : 0;
  }, [progress.topics, topics]);

  const projectFeatureCount = projects.reduce((total, _project, index) => total + (progress.features[index] ?? []).filter(Boolean).length, 0);
  const totalFeatures = projects.reduce((total, project) => total + project.features.length, 0);
  const dsaCompleted = dsa.filter((_, index) => progress.dsa[index]).length;

  const toggleTopic = (id: string, checked: boolean) => setProgress((current) => {
    const completionDates = { ...current.completionDates };
    if (checked) completionDates[id] = new Date().toISOString(); else delete completionDates[id];
    return { ...current, topics: { ...current.topics, [id]: checked }, completionDates };
  });
  const toggleFeature = (projectIndex: number, featureIndex: number, checked: boolean) => setProgress((current) => {
    const features = [...(current.features[projectIndex] ?? [])]; features[featureIndex] = checked;
    return { ...current, features: { ...current.features, [projectIndex]: features } };
  });
  const toggleDsa = (index: number, checked: boolean) => setProgress((current) => ({ ...current, dsa: { ...current.dsa, [index]: checked } }));
  const importProgress = (incoming: Partial<ProgressState>) => setProgress({
    topics: incoming.topics ?? {}, features: incoming.features ?? {}, dsa: incoming.dsa ?? {}, notes: incoming.notes ?? {}, completionDates: incoming.completionDates ?? {},
  });
  const resetProgress = () => setProgress(emptyProgress);

  return { progress, topics, completedTopics, totalTopics, totalPercent, modulePercent, projectFeatureCount, totalFeatures, dsaCompleted, toggleTopic, toggleFeature, toggleDsa, importProgress, resetProgress };
}
