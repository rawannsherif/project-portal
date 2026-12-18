import { useCallback } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { fetchProject } from '../api/mockApi';
import { ErrorMessage } from '../components/ErrorMessage';
import { withLoading } from '../hoc/withLoading';
import { useRequest } from '../hooks/useRequest';
import type { Project } from '../types';

const formatter = new Intl.DateTimeFormat('en-GB', { dateStyle: 'medium', timeZone: 'UTC' });

function formatDate(date: string) {
  return formatter.format(new Date(date));
}

function ProjectDetails({ project }: { project: Project | null }) {
  if (!project) return <p>Project not found</p>;

  return (
    <article className="project-detail">
      <h1>{project.name}</h1>
      <p>{project.description}</p>
      <dl>
        <dt>Status</dt><dd>{project.status.replace('_', ' ')}</dd>
        <dt>Owner</dt><dd>{project.ownerName}</dd>
        <dt>Start date</dt><dd>{formatDate(project.startDate)}</dd>
        <dt>Due date</dt><dd>{formatDate(project.dueDate)}</dd>
      </dl>
    </article>
  );
}

const LoadingProjectDetails = withLoading(ProjectDetails);

function ProjectDetailsRequest({ projectId }: { projectId: string }) {
  const request = useCallback(() => fetchProject(projectId), [projectId]);
  const { state, retry } = useRequest(request);

  if (state.status === 'error') return <ErrorMessage message={state.message} onRetry={retry} />;

  return <LoadingProjectDetails isLoading={state.status === 'loading'} project={state.status === 'ready' ? state.data : null} />;
}

function arrivedFromList(state: unknown): boolean {
  return typeof state === 'object' && state !== null && 'fromProjectList' in state && state.fromProjectList === true;
}

export function ProjectDetailsPage() {
  const { projectId } = useParams<'projectId'>();
  const location = useLocation();
  const navigate = useNavigate();

  function goBack() {
    if (arrivedFromList(location.state)) navigate(-1);
    else navigate('/dashboard/projects');
  }

  return (
    <>
      <button type="button" className="back-button" onClick={goBack}>Back</button>
      {projectId ? <ProjectDetailsRequest key={projectId} projectId={projectId} /> : <p>Project not found</p>}
    </>
  );
}
