import React from 'react';
import ProblemForm from '../components/ProblemForm';
import { useNavigate } from 'react-router-dom';

const AddProblem = () => {
  const navigate = useNavigate();

  const handleCreated = (p) => {
    // Simple feedback then navigate to problems list
    alert('Problem added');
    navigate('/problems');
  };

  return (
    <div>
      <h1 className="text-2xl mb-4">Add Problem</h1>
      <ProblemForm onCreated={handleCreated} />
    </div>
  );
};

export default AddProblem;
