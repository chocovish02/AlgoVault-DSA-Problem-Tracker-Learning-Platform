import React, { useState } from 'react';
import { problemAPI } from '../services/api';

const ProblemForm = ({ onCreated }) => {
  const [title, setTitle] = useState('');
  const [topic, setTopic] = useState('Arrays');
  const [difficulty, setDifficulty] = useState('Easy');
  const [link, setLink] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      const res = await problemAPI.create({ title, topic, difficulty, link, notes });
      onCreated && onCreated(res.data.data);
      setTitle(''); setLink(''); setNotes('');
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.errors || 'Failed to create problem');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-4 rounded shadow">
      {error && <div className="bg-red-100 text-red-800 p-2 mb-3">{JSON.stringify(error)}</div>}
      <label className="block mb-1">Title</label>
      <input value={title} onChange={e => setTitle(e.target.value)} className="w-full p-2 border rounded mb-2" />
      <label className="block mb-1">Topic</label>
      <select value={topic} onChange={e => setTopic(e.target.value)} className="w-full p-2 border rounded mb-2">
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
      <label className="block mb-1">Difficulty</label>
      <select value={difficulty} onChange={e => setDifficulty(e.target.value)} className="w-full p-2 border rounded mb-2">
        <option>Easy</option>
        <option>Medium</option>
        <option>Hard</option>
      </select>
      <label className="block mb-1">Problem Link</label>
      <input value={link} onChange={e => setLink(e.target.value)} className="w-full p-2 border rounded mb-2" />
      <label className="block mb-1">Notes (Markdown)</label>
      <textarea value={notes} onChange={e => setNotes(e.target.value)} className="w-full p-2 border rounded mb-2" rows={6} />
      <button className="bg-blue-600 text-white p-2 rounded">Add Problem</button>
    </form>
  );
};

export default ProblemForm;
