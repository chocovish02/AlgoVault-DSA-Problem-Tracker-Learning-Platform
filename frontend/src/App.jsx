import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import ProblemList from './pages/ProblemList';
import ProblemDetails from './pages/ProblemDetails';
import AddProblem from './pages/AddProblem';
import EditProblem from './pages/EditProblem';
import Navbar from './components/Navbar';
import { useAuth } from './services/auth.context';

function App() {
  const { user, loading } = useAuth();

  if (loading) return <div className="p-8">Loading...</div>;

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="container mx-auto p-4">
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={user ? <Dashboard /> : <Navigate to="/login" />} />
          <Route path="/problems" element={user ? <ProblemList /> : <Navigate to="/login" />} />
          <Route path="/problems/new" element={user ? <AddProblem /> : <Navigate to="/login" />} />
          <Route path="/problems/:id/edit" element={user ? <EditProblem /> : <Navigate to="/login" />} />
          <Route path="/problems/:id" element={user ? <ProblemDetails /> : <Navigate to="/login" />} />
          <Route path="/" element={<Navigate to={user ? '/dashboard' : '/login'} />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
