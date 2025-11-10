import React, { useEffect, useState } from 'react';
import { problemAPI } from '../services/api';
import ProblemCard from '../components/ProblemCard';

const ProblemList = () => {
  const [problems, setProblems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');
  const [topic, setTopic] = useState('');
  const [difficulty, setDifficulty] = useState('');
  const [status, setStatus] = useState('');

  const load = async (params = {}) => {
    setLoading(true);
    try {
      let res;
      if (Object.keys(params).length) res = await problemAPI.search(params);
      else res = await problemAPI.getAll();
      setProblems(res.data.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSearch = async (e) => {
    e && e.preventDefault();
    await load({ query, topic, difficulty, status });
  };

  const handleClear = async () => {
    setQuery(''); setTopic(''); setDifficulty(''); setStatus('');
    await load();
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this problem?')) return;
    try {
      await problemAPI.delete(id);
      setProblems(prev => prev.filter(p => p._id !== id));
    } catch (err) {
      console.error(err);
      alert('Failed to delete');
    }
  };

  const handleToggleStatus = async (problem) => {
    const newStatus = problem.status === 'Solved' ? 'Unsolved' : 'Solved';
    const payload = { status: newStatus };
    if (newStatus === 'Solved') payload.dateSolved = new Date().toISOString();
    else payload.dateSolved = null;
    try {
      const res = await problemAPI.update(problem._id, payload);
      setProblems(prev => prev.map(p => p._id === problem._id ? res.data.data : p));
    } catch (err) {
      console.error(err);
      alert('Failed to update status');
    }
  };

  return (
    <div>
      <h1 className="text-2xl mb-4">Problems</h1>

      <form onSubmit={handleSearch} className="mb-4 bg-white p-4 rounded shadow flex flex-col md:flex-row gap-2 items-end">
        <div className="flex-1">
          <label className="block text-sm">Search</label>
          <input value={query} onChange={e => setQuery(e.target.value)} className="w-full p-2 border rounded" placeholder="Search by title" />
        </div>
        <div>
          <label className="block text-sm">Topic</label>
          <select value={topic} onChange={e => setTopic(e.target.value)} className="p-2 border rounded">
            <option value="">All</option>
            <option>Arrays</option>
            <option>Strings</option>
            <option>LinkedList</option>
            <option>Stack</option>
            <option>Queue</option>
            <option>Tree</option>
            <option>Graph</option>
            <option>Dynamic Programming</option>
            <option>Recursion</option>
            <option>Sorting</option>
            <option>Searching</option>
            <option>Other</option>
          </select>
        </div>
        <div>
          <label className="block text-sm">Difficulty</label>
          <select value={difficulty} onChange={e => setDifficulty(e.target.value)} className="p-2 border rounded">
            <option value="">All</option>
            <option>Easy</option>
            <option>Medium</option>
            <option>Hard</option>
          </select>
        </div>
        <div>
          <label className="block text-sm">Status</label>
          <select value={status} onChange={e => setStatus(e.target.value)} className="p-2 border rounded">
            <option value="">All</option>
            <option>Solved</option>
            <option>Unsolved</option>
            <option>In Progress</option>
          </select>
        </div>
        <div className="flex gap-2">
          <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">Search</button>
          <button type="button" onClick={handleClear} className="bg-gray-200 px-4 py-2 rounded">Clear</button>
        </div>
      </form>

      {loading ? (
        <div>Loading...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {problems.map(p => (
            <ProblemCard key={p._id} problem={p} onDelete={handleDelete} onToggleStatus={handleToggleStatus} />
          ))}
        </div>
      )}
    </div>
  );
};

export default ProblemList;
