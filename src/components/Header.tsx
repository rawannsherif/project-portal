import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export function Header() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    signOut();
    navigate('/', { replace: true });
  }

  return (
    <header className="header">
      <span className="brand">Project Portal</span>
      <nav aria-label="Main navigation">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/dashboard">Dashboard</NavLink>
      </nav>
      {user && <div className="user-menu"><span>{user.name}</span><button onClick={handleLogout}>Log out</button></div>}
    </header>
  );
}
