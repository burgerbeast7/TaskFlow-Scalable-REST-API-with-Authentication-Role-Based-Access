import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogOut, LayoutDashboard } from 'lucide-react';

export default function Navbar() {
  const { user, logout, isAdmin } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const getInitials = (name) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <nav className="navbar">
      <Link to="/dashboard" className="navbar-brand">
        <span className="logo-icon">
          <LayoutDashboard size={18} />
        </span>
        TaskFlow
      </Link>

      <div className="navbar-right">
        <div className="navbar-user">
          <div className="navbar-user-info">
            <div className="navbar-user-name">{user?.name}</div>
            <div className="navbar-user-role">
              <span className={`badge badge-${user?.role}`}>{user?.role}</span>
            </div>
          </div>
          <div className="user-avatar">{getInitials(user?.name || 'U')}</div>
        </div>

        <button
          className="btn btn-ghost"
          onClick={handleLogout}
          title="Logout"
          id="logout-btn"
        >
          <LogOut size={18} />
        </button>
      </div>
    </nav>
  );
}
