import { Link, useSearchParams } from 'react-router-dom';
import { getProjects } from '../api/projectsService';
import { ErrorMessage } from '../components/ErrorMessage';
import { useSettings } from '../context/SettingsContext';
import { withLoading } from '../hoc/withLoading';
import { useRequest } from '../hooks/useRequest';
import type { Project } from '../types';
import { useMemo } from 'react';

interface ProjectListProps {
  projects: Project[];
}

function ProjectList({ projects }: ProjectListProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const { compact } = useSettings();
  const rawStatus = searchParams.get('status') ?? '';
  const status = ['active', 'on_hold', 'completed'].includes(rawStatus) ? rawStatus : '';
  const query = searchParams.get('q') ?? '';

  function updateFilter(key: 'status' | 'q', value: string) {
    setSearchParams((previous) => {
      const next = new URLSearchParams(previous);
      if (value) next.set(key, value);
      else next.delete(key);
      return next;
    }, { replace: true });
  }

  const filteredProjects = useMemo(() => {
    return projects.filter((project) =>
      (!status || project.status === status)
      && project.name.toLowerCase().includes(query.trim().toLowerCase())
    );
  }, [projects, status, query]);

  return (
    <>
      <div className="filters">
        <label>Status
          <select value={status} onChange={(event) => updateFilter('status', event.target.value)}>
            <option value="">All statuses</option>
            <option value="active">Active</option>
            <option value="on_hold">On hold</option>
            <option value="completed">Completed</option>
          </select>
        </label>
        <label>Search by name
          <input type="search" value={query} onChange={(event) => updateFilter('q', event.target.value)} />
        </label>
      </div>
      {filteredProjects.length === 0 ? <p>No matching projects.</p> : (
        <ul className={compact ? 'project-list compact' : 'project-list'}>
          {filteredProjects.map((project) => (
            <li key={project.id}>
              <Link to={`/dashboard/projects/${project.id}`} state={{ fromProjectList: true }}>{project.name}</Link>
              <span className="status">{project.status.replace('_', ' ')}</span>
              {!compact && <p>{project.description}</p>}
              {!compact && <small>Owner: {project.ownerName}</small>}
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

const LoadingProjectList = withLoading(ProjectList);

export function ProjectsPage() {
  const { state, retry } = useRequest(getProjects);

  return (
    <>
      <h1>Projects</h1>
      {state.status === 'error' ? <ErrorMessage message={state.message} onRetry={retry} /> : (
        <LoadingProjectList isLoading={state.status === 'loading'} projects={state.status === 'ready' ? state.data : []} />
      )}
    </>
  );
}
