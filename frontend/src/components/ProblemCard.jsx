import React from 'react';
import { Link } from 'react-router-dom';

const ProblemCard = ({ problem, onDelete, onToggleStatus }) => {
  const toggleLabel = problem.status === 'Solved' ? 'Mark Unsolved' : 'Mark Solved';

  return (
    <div className="bg-white p-4 rounded shadow">
      <h3 className="text-lg font-semibold mb-1">{problem.title}</h3>
      <p className="text-sm text-gray-600 mb-2">{problem.topic} • {problem.difficulty} • {problem.status}</p>
      <div className="flex justify-between items-center space-x-2">
        <div className="flex gap-3">
          <Link to={`/problems/${problem._id}`} className="text-blue-600">View</Link>
          <Link to={`/problems/${problem._id}/edit`} className="text-sm text-gray-600">Edit</Link>
          <a href={problem.link} target="_blank" rel="noreferrer" className="text-sm text-gray-500">Open</a>
        </div>
        <div className="flex gap-2">
          <button onClick={() => onToggleStatus && onToggleStatus(problem)} className="text-sm px-2 py-1 bg-green-100 rounded">{toggleLabel}</button>
          <button onClick={() => onDelete && onDelete(problem._id)} className="text-sm px-2 py-1 bg-red-100 rounded">Delete</button>
        </div>
      </div>
    </div>
  );
};

export default ProblemCard;
