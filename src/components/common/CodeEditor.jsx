import React from 'react';
import Editor, { loader } from '@monaco-editor/react';
import * as monaco from 'monaco-editor';
import { useApp } from '../../context/AppContext';

// Configure Monaco to use the local npm package so it works 100% offline
loader.config({ monaco });

export function CodeEditor({
  value,
  onChange,
  language = 'javascript',
  height = '380px',
  readOnly = false,
}) {
  const { state } = useApp();
  const monacoTheme = state.theme === 'dark' ? 'vs-dark' : 'vs-light';

  return (
    <div
      style={{
        border: '1px solid var(--border-color)',
        borderRadius: 'var(--radius-md)',
        overflow: 'hidden',
        height,
      }}
    >
      <Editor
        height="100%"
        language={language}
        theme={monacoTheme}
        value={value}
        onChange={(val) => onChange?.(val ?? '')}
        options={{
          minimap: { enabled: false },
          fontSize: 14,
          lineNumbers: 'on',
          scrollBeyondLastLine: false,
          automaticLayout: true,
          tabSize: 2,
          readOnly,
          wordWrap: 'on',
          padding: { top: 12, bottom: 12 },
        }}
      />
    </div>
  );
}
