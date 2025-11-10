import React, { useRef, useEffect } from 'react';
import Editor, { useMonaco } from '@monaco-editor/react';

const languageMap = {
  javascript: 'javascript',
  js: 'javascript',
  python: 'python',
  py: 'python',
  java: 'java',
  c: 'c',
  cpp: 'cpp',
  cplusplus: 'cpp'
};

const defaultValueFor = (lang) => {
  switch (lang) {
    case 'python':
      return '# Write your Python solution here\n';
    case 'java':
      return '// Write your Java solution here\npublic class Solution {\n  public static void main(String[] args) {\n    // ...\n  }\n}\n';
    case 'cpp':
    case 'c':
      return '// Write your C/C++ solution here\n#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n  return 0;\n}\n';
    default:
      return '// Write your JavaScript solution here\nconsole.log("hello");\n';
  }
};

const CodeEditor = ({ language = 'javascript', value = '', onChange }) => {
  const monaco = useMonaco();
  const lang = languageMap[language.toLowerCase()] || 'javascript';
  const initial = value || defaultValueFor(lang);
  const editorRef = useRef(null);

  useEffect(() => {
    if (!monaco) return;
    // Optional: configure basic compiler options for TS/JS if needed
  }, [monaco]);

  return (
    <div className="w-full h-[60vh] bg-white rounded shadow overflow-hidden">
      <Editor
        height="100%"
        defaultLanguage={lang}
        defaultValue={initial}
        onMount={(editor) => (editorRef.current = editor)}
        onChange={(val) => onChange && onChange(val)}
        theme="vs-dark"
        options={{ automaticLayout: true, fontSize: 14 }}
      />
    </div>
  );
};

export default CodeEditor;
