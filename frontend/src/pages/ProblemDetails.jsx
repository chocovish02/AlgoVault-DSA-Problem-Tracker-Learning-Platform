import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { problemAPI } from '../services/api';
import ReactMarkdown from 'react-markdown';
import CodeEditor from '../components/CodeEditor';
import { runAPI } from '../services/api';


const ProblemDetails = () => {
  const { id } = useParams();
  const [problem, setProblem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showEditor, setShowEditor] = useState(false);
  const [editorLang, setEditorLang] = useState('javascript');
  const [code, setCode] = useState('');
  const [stdin, setStdin] = useState('');
  const [runOutput, setRunOutput] = useState(null);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await problemAPI.getOne(id);
        setProblem(res.data.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

  if (loading) return <div>Loading...</div>;
  if (!problem) return <div>Problem not found</div>;

  return (
    <div className="bg-white p-4 rounded shadow">
      <h2 className="text-xl mb-2">{problem.title}</h2>
      <p className="mb-2">Topic: {problem.topic} — Difficulty: {problem.difficulty}</p>
      <a className="text-blue-600" href={problem.link} target="_blank" rel="noreferrer">Problem Link</a>
      <h3 className="mt-4">Notes</h3>
      <div className="prose">
        <ReactMarkdown>{problem.notes || 'No notes yet.'}</ReactMarkdown>
      </div>
      <div className="mt-4 flex items-center gap-2">
        <button className="px-3 py-1 bg-blue-600 text-white rounded" onClick={() => setShowEditor(s => !s)}>
          {showEditor ? 'Close Editor' : 'Open Editor'}
        </button>
        <label className="text-sm">Language:</label>
        <select value={editorLang} onChange={(e) => setEditorLang(e.target.value)} className="border px-2 py-1 rounded">
          <option value="javascript">JavaScript</option>
          <option value="python">Python</option>
          <option value="java">Java</option>
          <option value="cpp">C++</option>
          <option value="c">C</option>
        </select>
      </div>

      {showEditor && (
        <div className="mt-4">
          <CodeEditor language={editorLang} value={code} onChange={setCode} />
          <div className="mt-2">
            <label className="block text-sm mb-1">Input (stdin)</label>
            <textarea value={stdin} onChange={(e) => setStdin(e.target.value)} className="w-full border rounded p-2" rows={3} />
          </div>
          <div className="mt-2 flex gap-2">
            <button className="px-3 py-1 bg-green-600 text-white rounded" onClick={async () => {
              setRunOutput('Running...');
              try {
                const res = await runAPI.run({ language: editorLang, source: code, stdin });
                setRunOutput(JSON.stringify(res.data.data || res.data, null, 2));
              } catch (err) {
                setRunOutput(err?.response?.data?.message || err.message);
              }
            }}>Run</button>
            <button className="px-3 py-1 bg-gray-200 rounded" onClick={() => { setCode(''); setRunOutput(null); setStdin(''); }}>Clear</button>
          </div>
          {runOutput !== null && (
            <pre className="mt-3 bg-black text-white p-3 rounded whitespace-pre-wrap">{runOutput}</pre>
          )}
        </div>
      )}
    </div>
  );
};

export default ProblemDetails;
