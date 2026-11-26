import { transform } from 'sucrase';

/**
 * Compiles user JSX code using Sucrase and returns a complete HTML document
 * that runs inside a sandboxed iframe. Works 100% offline.
 */
export function buildReactPreviewDocument(jsxCode, cssCode = '') {
  let compiledCode = '';
  let compileError = null;

  try {
    // Strip import lines for react/react-dom and provide React + hooks globally
    const cleanedJsx = jsxCode
      .replace(/^\s*import\s+.*?from\s+['"]react['"];?\s*$/gm, '')
      .replace(/^\s*import\s+.*?from\s+['"]react-dom.*?['"];?\s*$/gm, '')
      .replace(/export\s+default\s+function\s+/g, 'function ')
      .replace(/export\s+default\s+class\s+/g, 'class ')
      .replace(/export\s+default\s+/g, 'const __DefaultExport__ = ');

    const result = transform(cleanedJsx, {
      transforms: ['jsx'],
      jsxRuntime: 'classic',
      jsxPragma: 'React.createElement',
      jsxFragmentPragma: 'React.Fragment',
    });
    compiledCode = result.code;
  } catch (err) {
    compileError = err.message || String(err);
  }

  if (compileError) {
    return `<!doctype html>
<html>
  <body style="font-family: system-ui, sans-serif; padding: 20px; background: #fef2f2; color: #991b1b;">
    <h3 style="margin-top:0;">Syntax Error</h3>
    <pre style="white-space: pre-wrap; font-size: 13px;">${escapeHtml(compileError)}</pre>
  </body>
</html>`;
  }

  return `<!doctype html>
<html>
  <head>
    <meta charset="UTF-8" />
    <style>
      * { box-sizing: border-box; }
      body {
        margin: 0;
        padding: 16px;
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
        color: #0f172a;
        background: #ffffff;
      }
      ${cssCode}
    </style>
  </head>
  <body>
    <div id="preview-root"></div>
    <script>
      window.__renderError = function(msg) {
        document.getElementById('preview-root').innerHTML =
          '<div style="padding:14px;background:#fef2f2;color:#991b1b;border:1px solid #fecaca;border-radius:8px;font-family:monospace;font-size:13px;"><strong>Runtime Error:</strong><br/>' +
          String(msg).replace(/</g, '&lt;') + '</div>';
      };
    </script>
    <script type="module">
      try {
        const React = window.parent.__PREVIEW_REACT__;
        const ReactDOM = window.parent.__PREVIEW_REACT_DOM__;
        if (!React || !ReactDOM) {
          throw new Error('React runtime not ready in preview.');
        }
        const { useState, useEffect, useRef, useMemo, useCallback, useContext, createContext, Fragment } = React;

        ${compiledCode}

        const RootComponent =
          typeof App !== 'undefined' ? App :
          typeof __DefaultExport__ !== 'undefined' ? __DefaultExport__ : null;

        if (!RootComponent) {
          throw new Error('Please define a component named "App" (for example: function App() { ... }).');
        }

        const container = document.getElementById('preview-root');
        const root = ReactDOM.createRoot(container);
        root.render(React.createElement(RootComponent));
      } catch (err) {
        window.__renderError(err.message || err);
      }
    </script>
  </body>
</html>`;
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}
