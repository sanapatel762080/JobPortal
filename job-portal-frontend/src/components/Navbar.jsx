import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const role = localStorage.getItem('role');

  const logout = () => {
    localStorage.clear();
    navigate('/login');
  };

  const isAuthPage = location.pathname === '/login' || location.pathname === '/register';

  return (
    <nav className="navbar navbar-expand-lg mb-4 sticky-top">
      <div className="container">
        <Link className="navbar-brand" to="/">JobPortal</Link>
        <div className="collapse navbar-collapse">
          <ul className="navbar-nav ms-auto">
            {!role && !isAuthPage && (
              <>
                <li className="nav-item">
                  <Link className="nav-link" to="/login">Login</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/register">Register</Link>
                </li>
              </>
            )}
            {role === 'APPLICANT' && (
              <>
                <li className="nav-item">
                  <Link className="nav-link" to="/">Dashboard</Link>
                </li>
                <li className="nav-item">
                  <button className="btn btn-link nav-link" onClick={logout}>Logout</button>
                </li>
              </>
            )}
            {role === 'EMPLOYER' && (
              <>
                <li className="nav-item">
                  <Link className="nav-link" to="/employer">Dashboard</Link>
                </li>
                <li className="nav-item">
                  <button className="btn btn-link nav-link" onClick={logout}>Logout</button>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
}
