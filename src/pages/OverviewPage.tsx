import { getProjects } from '../api/projectsService';
import { ErrorMessage } from '../components/ErrorMessage';
import { withLoading } from '../hoc/withLoading';
import { useRequest } from '../hooks/useRequest';
import type { Project, ProjectStatus } from '../types';

function ProjectCounts({ projects }: { projects: Project[] }) {
  const counts: Record<ProjectStatus, number> = { active: 0, on_hold: 0, completed: 0 };
  for (const project of projects) counts[project.status]++;

  return (
    <div className="summary-grid">
      <article><h2>Active</h2><strong>{counts.active}</strong></article>
      <article><h2>On hold</h2><strong>{counts.on_hold}</strong></article>
      <article><h2>Completed</h2><strong>{counts.completed}</strong></article>
    </div>
  );
}

const LoadingProjectCounts = withLoading(ProjectCounts);

export function OverviewPage() {
  const { state, retry } = useRequest(getProjects);
  return (
    <>
      <h1>Overview</h1>
      {state.status === 'error' ? <ErrorMessage message={state.message} onRetry={retry} /> : (
        <LoadingProjectCounts isLoading={state.status === 'loading'} projects={state.status === 'ready' ? state.data : []} />
      )}
    </>
  );
}
