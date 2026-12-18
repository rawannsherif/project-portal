import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import userEvent from '@testing-library/user-event';
import * as mockApi from '../api/mockApi';
import App from '../App';
import { AuthProvider } from '../context/AuthContext';
import { SettingsProvider } from '../context/SettingsContext';

function renderAt(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <AuthProvider><SettingsProvider><App /></SettingsProvider></AuthProvider>
    </MemoryRouter>,
  );
}

beforeEach(() => localStorage.clear());
afterEach(() => vi.restoreAllMocks());

describe('Project portal routing', () => {
  it('renders the Not found page for an unknown URL', () => {
    renderAt('/unknown');
    expect(screen.getByRole('heading', { name: 'Not found' })).toBeInTheDocument();
  });

  it('redirects a signed-out user to the login page', async () => {
    renderAt('/dashboard/projects');
    expect(await screen.findByRole('heading', { name: 'Sign in' })).toBeInTheDocument();
  });

  it('returns to the requested project list with its filters after login', async () => {
    vi.spyOn(mockApi, 'login').mockResolvedValue({ id: 'u1', username: 'sara', name: 'Sara Mahmoud', role: 'admin' });
    vi.spyOn(mockApi, 'fetchProjects').mockResolvedValue([]);
    const user = userEvent.setup();
    renderAt('/dashboard/projects?status=active&q=web');
    await user.type(await screen.findByRole('textbox', { name: 'Username' }), 'sara');
    await user.click(screen.getByRole('button', { name: 'Sign in' }));
    expect(await screen.findByRole('combobox', { name: 'Status' })).toHaveValue('active');
    expect(screen.getByRole('searchbox', { name: 'Search by name' })).toHaveValue('web');
  });

  it('denies settings access to a signed-in member', () => {
    localStorage.setItem('project-portal-session', JSON.stringify({ id: 'u2', username: 'youssef', name: 'Youssef Adel', role: 'member' }));
    renderAt('/dashboard/settings');
    expect(screen.getByText('You do not have access to this page.')).toBeInTheDocument();
  });

  it('handles a corrupted stored session', async () => {
    localStorage.setItem('project-portal-user', '{invalid');
    renderAt('/dashboard');
    expect(await screen.findByRole('heading', { name: 'Sign in' })).toBeInTheDocument();
  });
});
