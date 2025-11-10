import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../services/auth.context';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-white shadow mb-6">
      <div className="container mx-auto p-4 flex justify-between items-center">
        <div>
          <Link to="/" className="font-bold text-lg">AlgoVault</Link>
        </div>
        <div className="space-x-4">
          {user ? (
            <>
              <Link to="/dashboard" className="text-sm">Dashboard</Link>
              <Link to="/problems" className="text-sm">Problems</Link>
              <Link to="/problems/new" className="text-sm">Add</Link>
              <button onClick={handleLogout} className="text-sm text-red-600">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-sm">Login</Link>
              <Link to="/register" className="text-sm">Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
