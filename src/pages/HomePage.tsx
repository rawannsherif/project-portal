import { Link } from 'react-router-dom';

export function HomePage() {
  return (
    <section className="home-page">
      <h1>Welcome to Project Portal</h1>
      <p>Browse team projects, check their progress and view project details.</p>
      <Link className="button-link" to="/dashboard">Open dashboard</Link>
    </section>
  );
}