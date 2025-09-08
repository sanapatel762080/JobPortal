import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import ApplicantDashboard from './pages/ApplicantDashboard';
import EmployerDashboard from './pages/EmployerDashboard';
import './App.css';
function App() {
  const role = localStorage.getItem('role');

  const ProtectedRoute = ({ children, allowedRole }) => {
    if (!role || role !== allowedRole) return <Navigate to="/login" />;
    return children;
  };

  return (
    <>
      <Navbar />
      <div className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/applicant" element={<ApplicantDashboard />} />
          <Route path="/employer" element={<EmployerDashboard />} />
        </Routes>
      </div>
    </>
  );
}

export default App;
