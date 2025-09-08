import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../services/api';

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('APPLICANT');
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      await API.post('/auth/register', { name, email, password, role });
      alert('Registration successful');
      navigate('/login');
    } catch (err) {
      alert(err.response ? err.response.data : 'Registration failed');
    }
  };

  return (
    <div className="d-flex align-items-center justify-content-center vh-100 bg-light">
      <div className="card shadow-lg p-4 rounded-4" style={{ width: '420px' }}>
        <h2 className="text-center mb-4 text-primary">Create Account</h2>
        <form onSubmit={handleRegister}>
          <div className="mb-3">
            <label className="form-label fw-semibold">Name</label>
            <input
              type="text"
              className="form-control rounded-3"
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="Enter your name"
              required
            />
          </div>
          <div className="mb-3">
            <label className="form-label fw-semibold">Email</label>
            <input
              type="email"
              className="form-control rounded-3"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
            />
          </div>
          <div className="mb-3">
            <label className="form-label fw-semibold">Password</label>
            <input
              type="password"
              className="form-control rounded-3"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
            />
          </div>
          <div className="mb-3">
            <label className="form-label fw-semibold">Role</label>
            <select
              className="form-select rounded-3"
              value={role}
              onChange={e => setRole(e.target.value)}
            >
              <option value="APPLICANT">Applicant</option>
              <option value="EMPLOYER">Employer</option>
            </select>
          </div>
          <button
            type="submit"
            className="btn btn-primary w-100 rounded-3 fw-semibold"
          >
            Register
          </button>
        </form>

        <div className="text-center mt-3">
          <p className="mb-0">
            Already have an account?{' '}
            <button
              className="btn btn-link text-decoration-none text-primary fw-semibold"
              onClick={() => navigate('/login')}
            >
              Login here
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
