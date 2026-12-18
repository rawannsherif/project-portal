import { useState } from 'react';
import type { FormEvent } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function getDestination(state: unknown): string {
  if (typeof state === 'object' && state !== null && 'from' in state
    && typeof state.from === 'string' && state.from.startsWith('/dashboard')
    && !state.from.startsWith('//')) {
    return state.from;
  }
  return '/dashboard';
}

export function LoginPage() {
  const { user, signIn } = useAuth();
  const location = useLocation();
  const [wasSignedIn] = useState(() => user !== null);
  const [username, setUsername] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  // The context update triggers this redirect once authentication succeeds.
  if (user) return <Navigate to={wasSignedIn ? '/dashboard' : getDestination(location.state)} replace />;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setError('');
    try {
      await signIn(username);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Sign in failed.');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="login-page">
      <h1>Sign in</h1>
      <form onSubmit={handleSubmit}>
        <label htmlFor="username">Username</label>
        <input id="username" autoComplete="username" value={username} onChange={(event) => setUsername(event.target.value)} required />
        {error && <p role="alert" className="error-text">{error}</p>}
        <button disabled={isSubmitting || !username.trim()}>{isSubmitting ? 'Signing in...' : 'Sign in'}</button>
      </form>
    </section>
  );
}
