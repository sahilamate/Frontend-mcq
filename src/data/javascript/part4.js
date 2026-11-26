export const part4 = [
  {
    id: 'JS-091',
    subject: 'JavaScript',
    topic: 'Promises',
    difficulty: 'Easy',
    type: 'Conceptual',
    question: 'What are the three possible states of a JavaScript `Promise`?',
    options: [
      'start, running, finished',
      'pending, fulfilled, rejected',
      'waiting, resolved, stopped',
      'open, closed, failed'
    ],
    correctAnswer: 1,
    explanation: 'A Promise starts in the `pending` state and settles into either `fulfilled` (resolved with a value) or `rejected` (failed with a reason).',
    optionExplanations: [
      'These are not the standard Promise states.',
      'Correct: A Promise is either `pending`, `fulfilled`, or `rejected`.',
      'The settled success state is officially called `fulfilled`.',
      'These are not Promise states.'
    ]
  },
  {
    id: 'JS-092',
    subject: 'JavaScript',
    topic: 'Async/Await',
    difficulty: 'Easy',
    type: 'Conceptual',
    question: 'What does an `async` function always return?',
    options: [
      'A plain string',
      'A `Promise`',
      'A callback function',
      '`undefined` unless `await` is used'
    ],
    correctAnswer: 1,
    explanation: 'Any function marked `async` automatically wraps its return value in a `Promise` (or returns a rejected Promise if an error is thrown inside).',
    optionExplanations: [
      'Even if it returns a string, `async` wraps it in a resolved `Promise`.',
      'Correct: `async` functions always return a `Promise`.',
      'It returns a `Promise`, not a callback.',
      'Even without `await`, an `async` function returns a `Promise`.'
    ]
  },
  {
    id: 'JS-093',
    subject: 'JavaScript',
    topic: 'Event Loop',
    difficulty: 'Easy',
    type: 'Conceptual',
    question: 'What is the primary job of the JavaScript Event Loop?',
    options: [
      'To compile JavaScript into machine code',
      'To monitor the Call Stack and push queued callbacks onto it when the stack is empty',
      'To create multiple OS threads for every `for` loop',
      'To automatically fix syntax errors at runtime'
    ],
    correctAnswer: 1,
    explanation: 'JavaScript is single-threaded. The Event Loop continuously checks if the Call Stack is empty and, when it is, moves callbacks from the task queues onto the Call Stack to run.',
    optionExplanations: [
      'Compilation is handled by the JS engine (like V8), not the Event Loop.',
      'Correct: The Event Loop coordinates the Call Stack and callback queues.',
      '`for` loops run synchronously on the single main thread.',
      'Syntax errors are caught at parse time.'
    ]
  },
  {
    id: 'JS-094',
    subject: 'JavaScript',
    topic: 'Call Stack',
    difficulty: 'Easy',
    type: 'Conceptual',
    question: 'What data structure order does the JavaScript Call Stack follow?',
    options: [
      'FIFO (First-In, First-Out)',
      'LIFO (Last-In, First-Out)',
      'Random access',
      'Priority-based alphabetical order'
    ],
    correctAnswer: 1,
    explanation: 'The Call Stack is a Last-In, First-Out (LIFO) stack: the most recently called function is pushed on top and must finish and pop off before the caller resumes.',
    optionExplanations: [
      'FIFO is used by queues (like the task queue), not the Call Stack.',
      'Correct: Stacks operate in LIFO order.',
      'Function execution frames are strictly stacked.',
      'Execution order is based on function calls, not names.'
    ]
  },
  {
    id: 'JS-095',
    subject: 'JavaScript',
    topic: 'Microtasks and Macrotasks',
    difficulty: 'Easy',
    type: 'Conceptual',
    question: 'Which of the following callbacks goes into the **microtask** queue?',
    options: [
      '`setTimeout` callback',
      '`Promise.then()` callback',
      '`setInterval` callback',
      'DOM `click` event handler'
    ],
    correctAnswer: 1,
    explanation: 'Promise reactions (`.then`, `.catch`, `.finally`) and `queueMicrotask` callbacks are queued as microtasks, which run before the next macrotask.',
    optionExplanations: [
      '`setTimeout` schedules a macrotask (task).',
      'Correct: Promise callbacks are microtasks.',
      '`setInterval` schedules macrotasks.',
      'DOM events are macrotasks.'
    ]
  },
  {
    id: 'JS-096',
    subject: 'JavaScript',
    topic: 'JSON',
    difficulty: 'Easy',
    type: 'Code Output',
    question: 'Which method converts a JavaScript object into a JSON string?',
    options: ['JSON.parse()', 'JSON.stringify()', 'JSON.toObject()', 'Object.toJSON()'],
    correctAnswer: 1,
    explanation: '`JSON.stringify(obj)` serializes a JavaScript value into a JSON-formatted string, while `JSON.parse(str)` converts a JSON string back into a JavaScript value.',
    optionExplanations: [
      '`JSON.parse()` converts a JSON string into a JS value.',
      'Correct: `JSON.stringify()` produces a JSON string.',
      '`JSON.toObject()` does not exist.',
      '`Object.toJSON()` does not exist.'
    ]
  },
  {
    id: 'JS-097',
    subject: 'JavaScript',
    topic: 'Error Handling',
    difficulty: 'Easy',
    type: 'Code Output',
    question: 'When does the `finally` block in a `try...catch...finally` statement execute?',
    options: [
      'Only when an error is thrown',
      'Only when no error is thrown',
      'Always, whether an error was thrown or not',
      'Only if `catch` rethrows the error'
    ],
    correctAnswer: 2,
    explanation: 'The `finally` block always runs after `try` (and `catch`, if an error occurred) completes, making it ideal for cleanup code.',
    optionExplanations: [
      'That describes the `catch` block, not `finally`.',
      '`finally` runs even if an error occurs.',
      'Correct: `finally` executes unconditionally.',
      '`finally` runs regardless of whether `catch` runs or rethrows.'
    ]
  },
  {
    id: 'JS-098',
    subject: 'JavaScript',
    topic: 'Fetch API',
    difficulty: 'Easy',
    type: 'Conceptual',
    question: 'What does `fetch(url)` return immediately when called?',
    options: [
      'The parsed JSON data',
      'A `Promise` that resolves to a `Response` object',
      'A raw HTML string',
      'An `XMLHttpRequest` instance'
    ],
    correctAnswer: 1,
    explanation: '`fetch()` is asynchronous and returns a `Promise` that resolves to a `Response` object. You then call `response.json()` (which also returns a Promise) to read the body.',
    optionExplanations: [
      'You must call `response.json()` to parse JSON.',
      'Correct: `fetch()` returns a `Promise<Response>`.',
      'It returns a `Promise` wrapping a `Response` object, not raw HTML.',
      '`fetch()` is a modern replacement for `XMLHttpRequest`.'
    ]
  },
  {
    id: 'JS-099',
    subject: 'JavaScript',
    topic: 'Promises',
    difficulty: 'Medium',
    type: 'Interview-based',
    question: 'What is the difference between `Promise.all()` and `Promise.allSettled()`?',
    options: [
      '`Promise.all` rejects immediately if any promise rejects; `Promise.allSettled` waits for all promises to finish and returns their status/results',
      '`Promise.allSettled` rejects on the first failure; `Promise.all` ignores rejections',
      'Both reject as soon as the fastest promise settles',
      '`Promise.all` only accepts 2 promises'
    ],
    correctAnswer: 0,
    explanation: '`Promise.all()` fails fast on the first rejection. `Promise.allSettled()` never short-circuits and resolves with an array of `{ status: "fulfilled" | "rejected", ... }` objects once all settle.',
    optionExplanations: [
      'Correct: `Promise.all` is all-or-nothing; `Promise.allSettled` reports every outcome.',
      'This reverses their behaviors.',
      'Waiting for the fastest settled promise is `Promise.race()`.',
      'Both accept any iterable of promises of any length.'
    ]
  },
  {
    id: 'JS-100',
    subject: 'JavaScript',
    topic: 'Async/Await',
    difficulty: 'Medium',
    type: 'Debugging',
    question: 'How do you handle errors when using `await` inside an `async` function?',
    options: [
      'By wrapping the `await` call in a `try...catch` block',
      'By using `if (error)` around `await`',
      'Errors in `await` are automatically ignored',
      'By replacing `await` with `return`'
    ],
    correctAnswer: 0,
    explanation: 'When an awaited Promise rejects, `await` throws the rejection reason as an exception, which can be caught cleanly using `try...catch`.',
    optionExplanations: [
      'Correct: `try...catch` catches rejected promises inside `async` functions.',
      '`await` does not return an error tuple by default.',
      'Unhandled rejections cause uncaught promise rejection errors.',
      'Removing `await` returns the Promise without resolving it inside the function.'
    ]
  },
  {
    id: 'JS-101',
    subject: 'JavaScript',
    topic: 'Fetch API',
    difficulty: 'Medium',
    type: 'Debugging',
    question: 'Why does `fetch()` NOT enter the `.catch()` block when the server responds with HTTP `404 Not Found`?',
    options: [
      '`fetch()` only rejects on network failures or aborted requests, not on HTTP error status codes like 404 or 500',
      '404 means the request succeeded with empty data',
      '`.catch()` only works with `async/await`',
      '`fetch()` automatically retries 404 responses until they return 200'
    ],
    correctAnswer: 0,
    explanation: '`fetch()` considers any valid HTTP response from the server (even 404 or 500) a fulfilled Promise. Always check `if (!response.ok) throw new Error(...)`.',
    optionExplanations: [
      'Correct: Check `response.ok` (true for 200–299) to handle HTTP errors.',
      '404 is a client error status, not success.',
      '`.catch()` works with any Promise.',
      '`fetch()` does not automatically retry failed requests.'
    ]
  },
  {
    id: 'JS-102',
    subject: 'JavaScript',
    topic: 'Microtasks and Macrotasks',
    difficulty: 'Medium',
    type: 'Code Output',
    question: 'What is the output order of this code?',
    code: `console.log("1");
setTimeout(() => console.log("2"), 0);
Promise.resolve().then(() => console.log("3"));
console.log("4");`,
    options: ['1, 2, 3, 4', '1, 4, 3, 2', '1, 4, 2, 3', '3, 1, 4, 2'],
    correctAnswer: 1,
    explanation: 'Synchronous logs (`"1"`, `"4"`) run first. Next, the microtask queue is drained (`"3"` from `Promise.then`). Finally, the macrotask (`"2"` from `setTimeout`) runs.',
    optionExplanations: [
      'Asynchronous callbacks wait until synchronous code finishes.',
      'Correct: Sync (`1`, `4`) -> Microtask (`3`) -> Macrotask (`2`).',
      'Microtasks (`3`) always run before the next macrotask (`2`).',
      'Synchronous code always runs before Promise microtasks.'
    ]
  },
  {
    id: 'JS-103',
    subject: 'JavaScript',
    topic: 'JSON',
    difficulty: 'Medium',
    type: 'Code Output',
    question: 'What happens to properties with `undefined` values or functions when passed to `JSON.stringify()`?',
    code: `const obj = { a: 1, b: undefined, c: () => 2 };
console.log(JSON.stringify(obj));`,
    options: [
      `'{"a":1,"b":undefined,"c":"() => 2"}'`,
      `'{"a":1}'`,
      `'{"a":1,"b":null,"c":null}'`,
      'Throws a TypeError'
    ],
    correctAnswer: 1,
    explanation: '`JSON.stringify()` omits object properties whose values are `undefined`, functions, or symbols because JSON only supports strings, numbers, booleans, `null`, arrays, and plain objects.',
    optionExplanations: [
      'JSON has no `undefined` or function type.',
      'Correct: Both `b` (`undefined`) and `c` (function) are dropped, leaving `{"a":1}`.',
      'In arrays they become `null`, but in objects those keys are omitted.',
      '`JSON.stringify` does not throw on `undefined` or functions (it only throws on circular references or BigInt).'
    ]
  },
  {
    id: 'JS-104',
    subject: 'JavaScript',
    topic: 'Call Stack',
    difficulty: 'Medium',
    type: 'Debugging',
    question: 'What causes a `RangeError: Maximum call stack size exceeded` error?',
    options: [
      'Creating an array with 100 elements',
      'Infinite or overly deep recursion without a proper base case',
      'Using too many `setTimeout` calls',
      'Declaring more than 10 variables in one function'
    ],
    correctAnswer: 1,
    explanation: 'Each recursive call pushes a new frame onto the Call Stack. Without a reachable base case, the stack overflows and throws `RangeError: Maximum call stack size exceeded`.',
    optionExplanations: [
      'Arrays are stored on the heap, not as stack frames.',
      'Correct: Unbounded recursion exhausts the Call Stack.',
      '`setTimeout` callbacks run in separate event loop turns, not nested on the stack.',
      'Local variables in a single call do not cause stack overflow.'
    ]
  },
  {
    id: 'JS-105',
    subject: 'JavaScript',
    topic: 'Error Handling',
    difficulty: 'Medium',
    type: 'Code Output',
    question: 'What does this function return?',
    code: `function test() {
  try {
    return "from try";
  } finally {
    return "from finally";
  }
}
console.log(test());`,
    options: ['"from try"', '"from finally"', 'undefined', 'SyntaxError'],
    correctAnswer: 1,
    explanation: 'A `return` statement inside a `finally` block overrides any pending `return` (or thrown error) from the `try` or `catch` block.',
    optionExplanations: [
      '`finally` runs before `test()` exits, and its `return` overrides `"from try"`.',
      'Correct: `finally`\'s return value wins.',
      'The function explicitly returns a string.',
      '`return` in `finally` is syntactically valid (though generally discouraged).'
    ]
  },
  {
    id: 'JS-106',
    subject: 'JavaScript',
    topic: 'Promises',
    difficulty: 'Medium',
    type: 'Code Output',
    question: 'What is logged by this Promise chain?',
    code: `Promise.resolve(2)
  .then(n => n * 3)
  .then(n => { throw new Error("Oops"); })
  .then(n => console.log("After:", n))
  .catch(err => console.log("Caught:", err.message));`,
    options: [
      '"After: 6" then "Caught: Oops"',
      '"Caught: Oops"',
      '"After: undefined"',
      'Uncaught Error: Oops'
    ],
    correctAnswer: 1,
    explanation: 'When the second `.then()` throws an error, the chain skips all subsequent `.then()` handlers and jumps straight to the `.catch()` handler.',
    optionExplanations: [
      'The `.then()` after the throw is skipped.',
      'Correct: Execution jumps directly to `.catch()`, logging `"Caught: Oops"`.',
      'The third `.then()` is bypassed on rejection.',
      '`.catch()` handles the thrown error.'
    ]
  },
  {
    id: 'JS-107',
    subject: 'JavaScript',
    topic: 'Async/Await',
    difficulty: 'Medium',
    type: 'Scenario-based',
    question: 'You need to fetch `user` and `posts` independently from an API. Which pattern is faster?',
    options: [
      'Awaiting `fetchUser()` and then awaiting `fetchPosts()` sequentially',
      'Starting both promises together with `await Promise.all([fetchUser(), fetchPosts()])`',
      'Using `for...of` with `await` inside',
      'Calling `JSON.parse()` before `fetch()`'
    ],
    correctAnswer: 1,
    explanation: 'Running independent `await` statements one after another waits for the first request to finish before starting the second. `Promise.all()` fires both requests concurrently.',
    optionExplanations: [
      'Sequential `await` doubles total wait time when requests do not depend on each other.',
      'Correct: `Promise.all()` runs independent requests in parallel.',
      '`await` inside `for...of` is sequential.',
      'You cannot parse before fetching.'
    ]
  },
  {
    id: 'JS-108',
    subject: 'JavaScript',
    topic: 'Event Loop',
    difficulty: 'Medium',
    type: 'Conceptual',
    question: 'Why does a `setTimeout(fn, 0)` callback not run immediately at 0 milliseconds if heavy synchronous code follows it?',
    options: [
      'Because `setTimeout` always rounds 0ms up to 1000ms',
      'Because the Event Loop cannot push `fn` onto the Call Stack until the current synchronous script finishes',
      'Because `setTimeout` runs on a background thread that waits for user input',
      'Because `0` disables the timer'
    ],
    correctAnswer: 1,
    explanation: 'The delay in `setTimeout(fn, 0)` is a *minimum* delay. The callback is queued as a macrotask and must wait until the Call Stack is completely empty (and microtasks are drained).',
    optionExplanations: [
      'Browsers may clamp nested timers to ~4ms, not 1000ms.',
      'Correct: Callbacks only run after synchronous execution clears the Call Stack.',
      'JS callbacks still execute on the single main thread.',
      '`0` schedules it as soon as the queue allows.'
    ]
  },
  {
    id: 'JS-109',
    subject: 'JavaScript',
    topic: 'JSON',
    difficulty: 'Medium',
    type: 'Debugging',
    question: 'Why does `JSON.parse("{ name: \'Ali\' }")` throw a `SyntaxError`?',
    options: [
      'JSON requires double quotes `"` around both property keys and string values',
      'JSON does not support objects',
      '`JSON.parse` only works on arrays',
      'Spaces are not allowed inside JSON strings'
    ],
    correctAnswer: 0,
    explanation: 'Unlike JavaScript object literals, valid JSON strictly requires double-quoted keys and double-quoted strings (e.g., `\'{"name": "Ali"}\'`).',
    optionExplanations: [
      'Correct: Unquoted keys and single-quoted strings are invalid in JSON.',
      'JSON supports objects.',
      '`JSON.parse` works on objects, arrays, strings, numbers, booleans, and `null`.',
      'Whitespace around tokens is allowed in JSON.'
    ]
  },
  {
    id: 'JS-110',
    subject: 'JavaScript',
    topic: 'Error Handling',
    difficulty: 'Medium',
    type: 'Interview-based',
    question: 'Why should you throw `new Error("message")` instead of a plain string like `throw "message"`?',
    options: [
      'Throwing a string causes a syntax error',
      '`Error` objects capture a stack trace and provide standard `.message` and `.name` properties for debugging',
      'Strings cannot be caught by `catch` blocks',
      '`new Error()` automatically fixes the bug'
    ],
    correctAnswer: 1,
    explanation: 'While JavaScript allows throwing any value, `new Error()` attaches a `.stack` trace showing where the error occurred, plus `.name` and `.message`.',
    optionExplanations: [
      '`throw "message"` is valid syntax, just poor practice.',
      'Correct: `Error` instances include stack traces and standard properties.',
      '`catch` can catch any thrown value.',
      '`Error` objects report problems; they do not fix them.'
    ]
  },
  {
    id: 'JS-111',
    subject: 'JavaScript',
    topic: 'Fetch API',
    difficulty: 'Medium',
    type: 'Code Output',
    question: 'What is the standard way to send JSON data in a `POST` request using `fetch`?',
    options: [
      'Pass the object directly to `body: data`',
      'Set `method: "POST"`, `headers: { "Content-Type": "application/json" }`, and `body: JSON.stringify(data)`',
      'Pass `data` as the third argument to `fetch(url, options, data)`',
      'Use `fetch.post(url, data)`'
    ],
    correctAnswer: 1,
    explanation: '`fetch` expects `body` to be a string (or FormData/Blob/etc.), so you must serialize the object with `JSON.stringify(data)` and set the `Content-Type` header.',
    optionExplanations: [
      'Passing a plain object to `body` converts it to `"[object Object]"`.',
      'Correct: Specify `POST`, the JSON header, and `JSON.stringify(data)`.',
      '`fetch` only takes two arguments: `(resource, options)`.',
      '`fetch.post` is not a built-in method (that is Axios syntax).'
    ]
  },
  {
    id: 'JS-112',
    subject: 'JavaScript',
    topic: 'Microtasks and Macrotasks',
    difficulty: 'Hard',
    type: 'Code Output',
    question: 'What is the exact console output of this code?',
    code: `console.log("A");
setTimeout(() => console.log("B"), 0);
Promise.resolve()
  .then(() => {
    console.log("C");
    return Promise.resolve();
  })
  .then(() => console.log("D"));
console.log("E");`,
    options: [
      'A, E, C, B, D',
      'A, E, C, D, B',
      'A, C, D, E, B',
      'A, E, B, C, D'
    ],
    correctAnswer: 1,
    explanation: 'All microtasks queued during microtask processing are drained before the Event Loop moves to the next macrotask (`setTimeout`). So both `"C"` and `"D"` run before `"B"`.',
    optionExplanations: [
      'The Event Loop drains the entire microtask queue (including `"D"`) before running macrotask `"B"`.',
      'Correct: Sync (`A`, `E`) -> all microtasks (`C`, `D`) -> macrotask (`B`).',
      'Synchronous `"E"` runs before microtask `"C"`.',
      'Microtasks run before `setTimeout`.'
    ]
  },
  {
    id: 'JS-113',
    subject: 'JavaScript',
    topic: 'Async/Await',
    difficulty: 'Hard',
    type: 'Code Output',
    question: 'What is the exact output order of this `async/await` snippet?',
    code: `async function foo() {
  console.log("1");
  await Promise.resolve();
  console.log("2");
}
console.log("3");
foo();
console.log("4");`,
    options: ['3, 1, 2, 4', '3, 1, 4, 2', '1, 2, 3, 4', '3, 4, 1, 2'],
    correctAnswer: 1,
    explanation: 'Code in `foo()` before `await` runs synchronously (`"1"`). At `await`, `foo()` suspends and schedules the rest (`"2"`) as a microtask. `"4"` runs synchronously, and then `"2"` runs.',
    optionExplanations: [
      '`await` pauses `foo()`, letting `"4"` execute before `"2"`.',
      'Correct: `"3"` -> `"1"` (sync inside `foo`) -> `"4"` -> `"2"` (microtask).',
      '`"3"` runs before `foo()` is called.',
      '`foo()` runs synchronously up to the `await` keyword, so `"1"` logs before `"4"`.'
    ]
  },
  {
    id: 'JS-114',
    subject: 'JavaScript',
    topic: 'Promises',
    difficulty: 'Hard',
    type: 'Code Output',
    question: 'What does `Promise.race` resolve/reject with here?',
    code: `const p1 = new Promise((_, reject) => setTimeout(() => reject("Err"), 50));
const p2 = new Promise(resolve => setTimeout(() => resolve("OK"), 100));
Promise.race([p1, p2])
  .then(val => console.log("Then:", val))
  .catch(err => console.log("Catch:", err));`,
    options: ['"Then: OK"', '"Catch: Err"', 'Both run', 'Hangs forever'],
    correctAnswer: 1,
    explanation: '`Promise.race()` settles as soon as the *first* promise settles—whether fulfilled or rejected. Since `p1` rejects at 50ms before `p2` resolves at 100ms, `.catch()` runs with `"Err"`.',
    optionExplanations: [
      '`Promise.any()` waits for the first fulfilled promise, whereas `Promise.race()` settles on the first settled one (including rejections).',
      'Correct: `p1` settles first (at 50ms) by rejecting, so `.catch()` receives `"Err"`.',
      'A Promise can only settle once.',
      '`p1` settles at 50ms.'
    ]
  },
  {
    id: 'JS-115',
    subject: 'JavaScript',
    topic: 'Promises',
    difficulty: 'Hard',
    type: 'Tricky',
    question: 'What is logged by this Promise constructor?',
    code: `const p = new Promise(resolve => {
  console.log("Inside");
  resolve("Done");
});
console.log("Outside");
p.then(v => console.log(v));`,
    options: [
      '"Outside", "Inside", "Done"',
      '"Inside", "Outside", "Done"',
      '"Inside", "Done", "Outside"',
      '"Done", "Inside", "Outside"'
    ],
    correctAnswer: 1,
    explanation: 'The executor function passed to `new Promise(...)` runs **synchronously** and immediately! Only the `.then()` callback is deferred to the microtask queue.',
    optionExplanations: [
      'The Promise executor runs synchronously, so `"Inside"` logs before `"Outside"`.',
      'Correct: `"Inside"` (sync) -> `"Outside"` (sync) -> `"Done"` (microtask).',
      '`.then()` always runs asynchronously as a microtask, after `"Outside"`.',
      '`.then()` cannot run before synchronous code finishes.'
    ]
  },
  {
    id: 'JS-116',
    subject: 'JavaScript',
    topic: 'Event Loop',
    difficulty: 'Hard',
    type: 'Tricky',
    question: 'What happens if a function recursively schedules `queueMicrotask` infinitely?',
    code: `function loop() {
  queueMicrotask(loop);
}
loop();`,
    options: [
      'It runs smoothly in the background without affecting the UI',
      'It starves the macrotask queue and freezes the browser tab (UI renders and timers never run)',
      'It immediately throws a `Maximum call stack size exceeded` error',
      'JavaScript limits microtasks to 10 per second'
    ],
    correctAnswer: 1,
    explanation: 'Because the Event Loop drains the microtask queue completely before moving to macrotasks or rendering, infinite microtasks starve the event loop and freeze the page (unlike infinite recursion, it does not overflow the Call Stack).',
    optionExplanations: [
      'Macrotasks and rendering are blocked until the microtask queue is empty.',
      'Correct: Infinite microtasks starve macrotasks and UI rendering.',
      'Each microtask runs in a fresh stack, so it does not cause a stack overflow.',
      'There is no 10-per-second limit on microtasks.'
    ]
  },
  {
    id: 'JS-117',
    subject: 'JavaScript',
    topic: 'Error Handling',
    difficulty: 'Hard',
    type: 'Debugging',
    question: 'Why does `try...catch` fail to catch the error in this code?',
    code: `try {
  setTimeout(() => {
    throw new Error("Boom");
  }, 100);
} catch (err) {
  console.log("Caught:", err.message);
}`,
    options: [
      '`setTimeout` callbacks cannot throw errors',
      'The `try...catch` block finishes before the `setTimeout` callback executes in a future event loop turn',
      '`err.message` is undefined on `Error` objects',
      'You must use `finally` for `catch` to work'
    ],
    correctAnswer: 1,
    explanation: '`try...catch` only catches synchronous errors thrown while it is on the Call Stack. By the time the `setTimeout` callback runs 100ms later, the `try...catch` has already exited.',
    optionExplanations: [
      'Callbacks can throw errors, which become uncaught unless handled inside the callback.',
      'Correct: Asynchronous callbacks run after `try...catch` has already finished.',
      '`Error` objects have `.message`.',
      '`finally` is optional and does not change what `catch` catches.'
    ]
  },
  {
    id: 'JS-118',
    subject: 'JavaScript',
    topic: 'Async/Await',
    difficulty: 'Hard',
    type: 'Code Output',
    question: 'What is logged when `.catch()` returns a normal value in a Promise chain?',
    code: `Promise.reject("Fail")
  .catch(err => "Recovered")
  .then(val => console.log(val));`,
    options: ['"Fail"', '"Recovered"', 'Nothing is logged', 'UnhandledRejection'],
    correctAnswer: 1,
    explanation: 'If a `.catch()` handler returns a non-rejected value (`"Recovered"`), the Promise chain recovers and fulfills with that value, passing it to the next `.then()`.',
    optionExplanations: [
      '`.catch()` handled `"Fail"` and returned `"Recovered"`.',
      'Correct: Returning a value from `.catch()` resolves the chain with `"Recovered"`.',
      'The `.then()` after `.catch()` runs with the recovered value.',
      'The rejection was handled by `.catch()`.'
    ]
  },
  {
    id: 'JS-119',
    subject: 'JavaScript',
    topic: 'Fetch API',
    difficulty: 'Hard',
    type: 'Scenario-based',
    question: 'How do you cancel an in-flight `fetch()` request if the user navigates away or types a new search query?',
    options: [
      'Call `fetch.cancel()`',
      'Create an `AbortController`, pass `controller.signal` to `fetch(url, { signal })`, and call `controller.abort()`',
      'Set the `fetch` Promise variable to `null`',
      'Use `clearTimeout()` on the `fetch` return value'
    ],
    correctAnswer: 1,
    explanation: '`AbortController` is the standard web API for cancelling `fetch` requests. Calling `controller.abort()` rejects the `fetch` Promise with an `AbortError`.',
    optionExplanations: [
      '`fetch.cancel()` does not exist.',
      'Correct: Pass `signal: controller.signal` and call `controller.abort()`.',
      'Setting the variable to `null` does not stop the network request.',
      '`clearTimeout` only cancels timers.'
    ]
  },
  {
    id: 'JS-120',
    subject: 'JavaScript',
    topic: 'Call Stack',
    difficulty: 'Hard',
    type: 'Code Output',
    question: 'What is the order of execution when `first()` calls `second()`?',
    code: `function second() {
  console.log("2");
}
function first() {
  console.log("1");
  second();
  console.log("3");
}
first();`,
    options: ['1, 3, 2', '1, 2, 3', '2, 1, 3', '3, 2, 1'],
    correctAnswer: 1,
    explanation: '`first()` is pushed to the Call Stack, logs `"1"`, pushes `second()` onto the stack (which logs `"2"` and pops), and then `first()` resumes to log `"3"` and pops.',
    optionExplanations: [
      '`first()` pauses at `second()` until `second()` finishes.',
      'Correct: `"1"`, then `"2"` inside `second()`, then `"3"` after `second()` pops.',
      '`first()` runs `"1"` before calling `second()`.',
      'Execution is top-down within each stack frame.'
    ]
  }
];
