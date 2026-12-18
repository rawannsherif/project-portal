import { fetchProjects } from './mockApi';
import type { Project } from '../types';

const CACHE_TTL = 60_000;

let cachedProjects: Project[] | null = null;
let lastFetched = 0;
let pendingRequest: Promise<Project[]> | null = null;

export function getProjects(): Promise<Project[]> {
  const isCacheValid =
    cachedProjects !== null &&
    Date.now() - lastFetched < CACHE_TTL;

  if (cachedProjects !== null && isCacheValid) {
    return Promise.resolve(cachedProjects);
  }

  if (pendingRequest) {
    return pendingRequest;
  }

  pendingRequest = fetchProjects()
    .then((projects) => {
      cachedProjects = projects;
      lastFetched = Date.now();

      return projects;
    })
    .finally(() => {
      pendingRequest = null;
    });

  return pendingRequest;
}