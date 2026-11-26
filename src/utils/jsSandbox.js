/**
 * Runs user JavaScript code inside an isolated Web Worker with a timeout.
 * Never executes arbitrary user code on the main thread.
 */
export function runJsInSandbox(userCode, functionName, testCases, timeoutMs = 2000) {
  return new Promise((resolve) => {
    const workerSource = `
      self.onmessage = function(e) {
        const { userCode, functionName, testCases } = e.data;
        const logs = [];
        const customConsole = {
          log: (...args) => logs.push(args.map((a) => {
            try { return typeof a === 'object' ? JSON.stringify(a) : String(a); }
            catch { return String(a); }
          }).join(' ')),
          error: (...args) => logs.push('ERROR: ' + args.join(' ')),
          warn: (...args) => logs.push('WARN: ' + args.join(' ')),
        };

        try {
          const factory = new Function('console', userCode + '\\n; return typeof ' + functionName + ' !== "undefined" ? ' + functionName + ' : null;');
          const fn = factory(customConsole);

          if (typeof fn !== 'function') {
            self.postMessage({
              ok: false,
              error: 'Could not find a function named "' + functionName + '". Please keep the function name unchanged.',
              logs,
              results: [],
            });
            return;
          }

          const deepEqual = (a, b) => {
            if (Object.is(a, b)) return true;
            if (typeof a !== typeof b || a === null || b === null) return false;
            if (typeof a !== 'object') return false;
            if (Array.isArray(a) !== Array.isArray(b)) return false;
            const keysA = Object.keys(a);
            const keysB = Object.keys(b);
            if (keysA.length !== keysB.length) return false;
            return keysA.every((k) => deepEqual(a[k], b[k]));
          };

          const results = testCases.map((tc, index) => {
            try {
              // Clone inputs so user code cannot mutate shared test case data
              const clonedArgs = JSON.parse(JSON.stringify(tc.input));
              const actual = fn(...clonedArgs);
              const passed = deepEqual(actual, tc.expected);
              return {
                index: index + 1,
                passed,
                input: tc.input,
                expected: tc.expected,
                actual,
                error: null,
              };
            } catch (err) {
              return {
                index: index + 1,
                passed: false,
                input: tc.input,
                expected: tc.expected,
                actual: undefined,
                error: err.message || String(err),
              };
            }
          });

          self.postMessage({ ok: true, results, logs, error: null });
        } catch (err) {
          self.postMessage({
            ok: false,
            error: err.message || String(err),
            logs,
            results: [],
          });
        }
      };
    `;

    const blob = new Blob([workerSource], { type: 'application/javascript' });
    const workerUrl = URL.createObjectURL(blob);
    const worker = new Worker(workerUrl);

    const timer = setTimeout(() => {
      worker.terminate();
      URL.revokeObjectURL(workerUrl);
      resolve({
        ok: false,
        error: 'Execution timed out (took longer than 2 seconds). Check for infinite loops.',
        logs: [],
        results: [],
      });
    }, timeoutMs);

    worker.onmessage = (event) => {
      clearTimeout(timer);
      worker.terminate();
      URL.revokeObjectURL(workerUrl);
      resolve(event.data);
    };

    worker.onerror = (err) => {
      clearTimeout(timer);
      worker.terminate();
      URL.revokeObjectURL(workerUrl);
      resolve({
        ok: false,
        error: err.message || 'Runtime error in code.',
        logs: [],
        results: [],
      });
    };

    worker.postMessage({ userCode, functionName, testCases });
  });
}
