import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { problemAPI } from '../services/api';

const EditProblem = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ title: '', topic: 'Arrays', difficulty: 'Easy', link: '', notes: '', status: 'Unsolved' });

  useEffect(() => {
    const load = async () => {
      try {
        const res = await problemAPI.getOne(id);
        setForm({
          title: res.data.data.title || '',
          topic: res.data.data.topic || 'Arrays',
          difficulty: res.data.data.difficulty || 'Easy',
          link: res.data.data.link || '',
          notes: res.data.data.notes || '',
          status: res.data.data.status || 'Unsolved'
        });
      } catch (err) {
        console.error(err);
        alert('Failed to load problem');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

  const handleChange = (e) => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await problemAPI.update(id, form);
      alert('Problem updated');
      navigate('/problems');
    } catch (err) {
      console.error(err);
      alert('Failed to update');
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <h1 className="text-2xl mb-4">Edit Problem</h1>
      <form onSubmit={handleSubmit} className="bg-white p-4 rounded shadow">
        <label className="block mb-1">Title</label>
        <input name="title" value={form.title} onChange={handleChange} className="w-full p-2 border rounded mb-2" />
        <label className="block mb-1">Topic</label>
        <select name="topic" value={form.topic} onChange={handleChange} className="w-full p-2 border rounded mb-2">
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
        <select name="difficulty" value={form.difficulty} onChange={handleChange} className="w-full p-2 border rounded mb-2">
          <option>Easy</option>
          <option>Medium</option>
          <option>Hard</option>
        </select>
        <label className="block mb-1">Problem Link</label>
        <input name="link" value={form.link} onChange={handleChange} className="w-full p-2 border rounded mb-2" />
        <label className="block mb-1">Notes (Markdown)</label>
        <textarea name="notes" value={form.notes} onChange={handleChange} className="w-full p-2 border rounded mb-2" rows={6} />
        <label className="block mb-1">Status</label>
        <select name="status" value={form.status} onChange={handleChange} className="w-full p-2 border rounded mb-2">
          <option>Unsolved</option>
          <option>In Progress</option>
          <option>Solved</option>
        </select>
        <div className="flex gap-2">
          <button className="bg-blue-600 text-white p-2 rounded">Save</button>
          <button type="button" onClick={() => navigate('/problems')} className="bg-gray-200 p-2 rounded">Cancel</button>
        </div>
      </form>
    </div>
  );
};

export default EditProblem;
