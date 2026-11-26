export const part5 = [
  {
    id: 'JS-121',
    subject: 'JavaScript',
    topic: 'DOM Manipulation',
    difficulty: 'Easy',
    type: 'Conceptual',
    question: 'Which method selects the **first** element in the document that matches a CSS selector?',
    options: [
      'document.querySelectorAll()',
      'document.querySelector()',
      'document.getElementsByClassName()',
      'document.getElementsByTagName()'
    ],
    correctAnswer: 1,
    explanation: '`document.querySelector(selector)` returns the first matching `Element` (or `null` if none matches), whereas `querySelectorAll()` returns a `NodeList` of all matches.',
    optionExplanations: [
      '`querySelectorAll()` returns a NodeList of all matching elements, not just the first.',
      'Correct: `querySelector()` returns the first matching element.',
      '`getElementsByClassName()` returns an HTMLCollection of all elements with that class.',
      '`getElementsByTagName()` returns an HTMLCollection of all elements with that tag.'
    ]
  },
  {
    id: 'JS-122',
    subject: 'JavaScript',
    topic: 'Event Handling',
    difficulty: 'Easy',
    type: 'Conceptual',
    question: 'What is the recommended way to attach multiple click listeners to the same button without overwriting earlier ones?',
    options: [
      'btn.onclick = handler',
      'btn.addEventListener("click", handler)',
      'btn.on("click", handler)',
      'btn.listen("click", handler)'
    ],
    correctAnswer: 1,
    explanation: '`addEventListener()` allows attaching multiple independent listeners for the same event type, whereas assigning `btn.onclick = ...` overwrites any previous `onclick` handler.',
    optionExplanations: [
      'Assigning `btn.onclick` replaces any existing `onclick` handler.',
      'Correct: `addEventListener()` supports multiple handlers and options like `once` or `capture`.',
      '`.on()` is jQuery syntax, not native DOM.',
      '`.listen()` is not a DOM method.'
    ]
  },
  {
    id: 'JS-123',
    subject: 'JavaScript',
    topic: 'Event Bubbling',
    difficulty: 'Easy',
    type: 'Conceptual',
    question: 'What is event bubbling in the DOM?',
    options: [
      'An event starts on the target element and then propagates upward through its ancestor elements to `document`',
      'An event starts at `window` and stops at the target element without going back up',
      'An event triggers only on sibling elements',
      'An event repeats every 100ms until handled'
    ],
    correctAnswer: 0,
    explanation: 'During the bubbling phase, an event triggered on a child element (like a `<button>`) bubbles up through its parent, grandparent, and up to `document`/`window`.',
    optionExplanations: [
      'Correct: Bubbling travels from the innermost target element upward through ancestors.',
      'Going downward from `window` to the target is the **capturing** phase.',
      'Events do not bubble sideways to siblings.',
      'Bubbling refers to DOM tree propagation, not timing.'
    ]
  },
  {
    id: 'JS-124',
    subject: 'JavaScript',
    topic: 'Event Delegation',
    difficulty: 'Easy',
    type: 'Conceptual',
    question: 'What is event delegation?',
    options: [
      'Attaching one event listener to a parent element to handle events from its child elements using bubbling',
      'Attaching a separate listener to every single child element in a list',
      'Preventing all events from reaching the DOM',
      'Moving event listeners into `localStorage`'
    ],
    correctAnswer: 0,
    explanation: 'Event delegation leverages event bubbling: instead of adding listeners to 100 list items, you add one listener to the parent `<ul>` and inspect `event.target`.',
    optionExplanations: [
      'Correct: One parent listener handles events for current and future child elements.',
      'Attaching listeners to every child is what event delegation avoids.',
      'Event delegation uses bubbling rather than blocking events.',
      'Event listeners cannot be stored in `localStorage`.'
    ]
  },
  {
    id: 'JS-125',
    subject: 'JavaScript',
    topic: 'LocalStorage',
    difficulty: 'Easy',
    type: 'Conceptual',
    question: 'What data type does `localStorage` store for both keys and values?',
    options: ['Objects directly', 'Strings only', 'Numbers and booleans without conversion', 'Functions'],
    correctAnswer: 1,
    explanation: 'The Web Storage API (`localStorage` and `sessionStorage`) only stores strings. Objects or arrays must be serialized with `JSON.stringify()` and parsed back with `JSON.parse()`.',
    optionExplanations: [
      'Storing a raw object converts it to `"[object Object]"`.',
      'Correct: Both keys and values are stored as strings.',
      'Numbers and booleans are converted to strings (e.g., `true` becomes `"true"`).',
      'Functions cannot be stored in `localStorage`.'
    ]
  },
  {
    id: 'JS-126',
    subject: 'JavaScript',
    topic: 'SessionStorage',
    difficulty: 'Easy',
    type: 'Conceptual',
    question: 'When is data stored in `sessionStorage` cleared?',
    options: [
      'Never, unless deleted by code',
      'When the browser tab or window is closed',
      'Every time `fetch()` is called',
      'After exactly 60 seconds'
    ],
    correctAnswer: 1,
    explanation: '`sessionStorage` persists across page reloads within the same tab, but is cleared as soon as that browser tab or window is closed.',
    optionExplanations: [
      'Persisting across browser restarts describes `localStorage`, not `sessionStorage`.',
      'Correct: `sessionStorage` is scoped to the tab\'s session lifetime.',
      'Network requests do not clear `sessionStorage`.',
      'There is no 60-second expiration.'
    ]
  },
  {
    id: 'JS-127',
    subject: 'JavaScript',
    topic: 'Debouncing',
    difficulty: 'Easy',
    type: 'Scenario-based',
    question: 'Which UI scenario is the best fit for **debouncing**?',
    options: [
      'A search input that should only call the API after the user stops typing for 300ms',
      'Immediately submitting a form on button click',
      'Running a `for` loop over 10 items',
      'Storing a user token in `localStorage`'
    ],
    correctAnswer: 0,
    explanation: 'Debouncing delays a function until a specified quiet period has passed since the last call, making it ideal for search-as-you-type inputs.',
    optionExplanations: [
      'Correct: Debouncing waits until the user pauses typing before firing the API call.',
      'Form submission should happen immediately on click.',
      'Synchronous loops do not need debouncing.',
      'Storage writes are one-off operations.'
    ]
  },
  {
    id: 'JS-128',
    subject: 'JavaScript',
    topic: 'Throttling',
    difficulty: 'Easy',
    type: 'Conceptual',
    question: 'How does **throttling** differ from debouncing?',
    options: [
      'Throttling ensures a function runs at most once every N milliseconds during continuous events, while debouncing waits until events stop',
      'Throttling cancels the function permanently after one call',
      'Throttling and debouncing are identical',
      'Throttling only works on `click` events'
    ],
    correctAnswer: 0,
    explanation: 'Throttling limits execution to a steady interval (e.g., once every 200ms while scrolling). Debouncing resets the timer on every event and only runs after events pause.',
    optionExplanations: [
      'Correct: Throttling enforces a maximum execution rate; debouncing waits for inactivity.',
      'Throttling allows repeated executions spaced by the interval.',
      'They solve different timing problems.',
      'Throttling works with any event (commonly `scroll`, `resize`, `mousemove`).'
    ]
  },
  {
    id: 'JS-129',
    subject: 'JavaScript',
    topic: 'DOM Manipulation',
    difficulty: 'Medium',
    type: 'Interview-based',
    question: 'Why should you prefer `textContent` over `innerHTML` when inserting user-provided text into the DOM?',
    options: [
      '`textContent` parses HTML tags faster',
      '`textContent` treats the value as plain text, preventing Cross-Site Scripting (XSS) attacks',
      '`innerHTML` cannot display numbers',
      '`textContent` automatically styles the text'
    ],
    correctAnswer: 1,
    explanation: '`innerHTML` parses HTML and can execute injected scripts (XSS) if given untrusted input. `textContent` escapes/inserts raw text safely without HTML parsing.',
    optionExplanations: [
      '`textContent` does not parse HTML tags at all.',
      'Correct: `textContent` prevents HTML/script injection (XSS).',
      '`innerHTML` converts numbers to strings.',
      '`textContent` does not apply CSS styles.'
    ]
  },
  {
    id: 'JS-130',
    subject: 'JavaScript',
    topic: 'Event Handling',
    difficulty: 'Medium',
    type: 'Code Output',
    question: 'What is the difference between `event.preventDefault()` and `event.stopPropagation()`?',
    options: [
      '`preventDefault()` stops the browser\'s default action (e.g. form submit); `stopPropagation()` stops the event from bubbling/capturing to other elements',
      '`stopPropagation()` prevents form submission; `preventDefault()` stops bubbling',
      'Both do the exact same thing',
      '`preventDefault()` removes the event listener from the element'
    ],
    correctAnswer: 0,
    explanation: '`preventDefault()` cancels default browser behavior (like following a link or submitting a form), whereas `stopPropagation()` stops the event from traveling further up or down the DOM tree.',
    optionExplanations: [
      'Correct: `preventDefault()` stops default browser actions; `stopPropagation()` stops DOM propagation.',
      'This swaps the two methods.',
      'They control completely different aspects of event handling.',
      'To remove a listener, use `removeEventListener()`.'
    ]
  },
  {
    id: 'JS-131',
    subject: 'JavaScript',
    topic: 'Event Bubbling',
    difficulty: 'Medium',
    type: 'Code Output',
    question: 'In this nested setup, if the user clicks the `<button>`, what is logged?',
    code: `<div id="parent">
  <button id="child">Click</button>
</div>
<script>
  parent.addEventListener("click", () => console.log("Parent"));
  child.addEventListener("click", () => console.log("Child"));
</script>`,
    options: [
      '"Parent" then "Child"',
      '"Child" then "Parent"',
      'Only "Child"',
      'Only "Parent"'
    ],
    correctAnswer: 1,
    explanation: 'By default, `addEventListener` listens in the bubbling phase. Clicking `#child` fires `#child`\'s listener first and then bubbles up to `#parent`\'s listener.',
    optionExplanations: [
      '`"Parent"` then `"Child"` only happens if `#parent` uses `{ capture: true }`.',
      'Correct: Events bubble from the target (`Child`) upward to `Parent`.',
      'Without `stopPropagation()`, the event bubbles to `Parent`.',
      'The target `Child` handler runs first.'
    ]
  },
  {
    id: 'JS-132',
    subject: 'JavaScript',
    topic: 'Event Delegation',
    difficulty: 'Medium',
    type: 'Code Output',
    question: 'When using event delegation on a `<ul>`, what is the difference between `event.target` and `event.currentTarget`?',
    options: [
      '`event.target` is the actual clicked child element; `event.currentTarget` is the `<ul>` where the listener is attached',
      '`event.currentTarget` is the clicked child; `event.target` is the `<ul>`',
      'They are always the exact same element',
      '`event.currentTarget` is always `window`'
    ],
    correctAnswer: 0,
    explanation: '`event.target` points to the element that originated the event (e.g., an `<li>` or `<span>` inside it), while `event.currentTarget` is the element whose event listener is currently running (`<ul>`).',
    optionExplanations: [
      'Correct: `target` = origin of event; `currentTarget` = element handling the listener.',
      'This reverses `target` and `currentTarget`.',
      'They only match if you click directly on the `<ul>` itself, not a child.',
      '`currentTarget` is the element the listener was attached to.'
    ]
  },
  {
    id: 'JS-133',
    subject: 'JavaScript',
    topic: 'LocalStorage',
    difficulty: 'Medium',
    type: 'Debugging',
    question: 'Why does `console.log(u.name)` print `undefined` after saving `{ name: "Ira" }` to `localStorage`?',
    code: `localStorage.setItem("user", JSON.stringify({ name: "Ira" }));
const u = localStorage.getItem("user");
console.log(u.name);`,
    options: [
      '`localStorage` cannot store `"Ira"`',
      '`localStorage.getItem("user")` returns a JSON string, so you must call `JSON.parse(u)` before accessing `.name`',
      '`getItem` returns a Promise that must be awaited',
      '`localStorage` automatically deletes keys after `setItem`'
    ],
    correctAnswer: 1,
    explanation: '`localStorage.getItem("user")` returns the JSON string `\'{"name":"Ira"}\'`, not an object, so `.name` on a string evaluates to `undefined`.',
    optionExplanations: [
      '`localStorage` can store any JSON-serializable string.',
      'Correct: You must parse the JSON string with `JSON.parse()` to get back an object.',
      '`localStorage` is synchronous, not Promise-based.',
      '`localStorage` persists data until explicitly removed.'
    ]
  },
  {
    id: 'JS-134',
    subject: 'JavaScript',
    topic: 'SessionStorage',
    difficulty: 'Medium',
    type: 'Interview-based',
    question: 'If a user opens the same website in two different browser tabs, do those tabs share `sessionStorage`?',
    options: [
      'Yes, all tabs on the same origin share `sessionStorage`',
      'No, each tab gets its own isolated `sessionStorage`, whereas `localStorage` is shared across tabs of the same origin',
      'Yes, but only for 5 minutes',
      'Neither `localStorage` nor `sessionStorage` works across tabs'
    ],
    correctAnswer: 1,
    explanation: '`sessionStorage` is isolated per tab/window. `localStorage`, on the other hand, is shared across all tabs and windows of the same origin (protocol + domain + port).',
    optionExplanations: [
      'Sharing across all tabs describes `localStorage`, not `sessionStorage`.',
      'Correct: Each tab has a separate `sessionStorage` instance.',
      'There is no 5-minute sharing window.',
      '`localStorage` is shared across tabs of the same origin.'
    ]
  },
  {
    id: 'JS-135',
    subject: 'JavaScript',
    topic: 'Debouncing',
    difficulty: 'Medium',
    type: 'Code Output',
    question: 'In a standard `debounce(fn, delay)` implementation, what does `clearTimeout(timerId)` do on each new call?',
    code: `function debounce(fn, delay) {
  let timerId;
  return function(...args) {
    clearTimeout(timerId);
    timerId = setTimeout(() => fn.apply(this, args), delay);
  };
}`,
    options: [
      'It executes `fn` immediately',
      'It cancels the previous pending timer so `fn` only runs after `delay` ms of inactivity',
      'It removes the event listener from the DOM',
      'It freezes `args` so they cannot change'
    ],
    correctAnswer: 1,
    explanation: 'Every time the debounced wrapper is called before `delay` expires, `clearTimeout(timerId)` cancels the scheduled execution and starts a fresh `setTimeout`.',
    optionExplanations: [
      '`clearTimeout` cancels the timer rather than running `fn`.',
      'Correct: Cancelling the old timer resets the wait period.',
      'It only cancels the `setTimeout` timer.',
      '`args` are simply forwarded to `fn.apply(this, args)`.'
    ]
  },
  {
    id: 'JS-136',
    subject: 'JavaScript',
    topic: 'Throttling',
    difficulty: 'Medium',
    type: 'Scenario-based',
    question: 'You want to update a progress bar smoothly as the user scrolls a long article, without running heavy layout calculations on every single pixel of scroll. What should you use?',
    options: [
      'Throttling the scroll handler (e.g., once every 100ms or via `requestAnimationFrame`)',
      'Debouncing the scroll handler with a 2-second delay',
      'Replacing `scroll` with `localStorage`',
      'Calling `event.stopPropagation()` on `window`'
    ],
    correctAnswer: 0,
    explanation: 'Throttling ensures the progress bar updates regularly while scrolling, whereas debouncing would wait until the user completely stops scrolling.',
    optionExplanations: [
      'Correct: Throttling gives periodic updates during continuous scrolling.',
      'Debouncing with 2s would leave the progress bar frozen until 2s after scrolling stops.',
      '`localStorage` is for persistence, not scroll handling.',
      '`stopPropagation()` does not rate-limit scroll events.'
    ]
  },
  {
    id: 'JS-137',
    subject: 'JavaScript',
    topic: 'DOM Manipulation',
    difficulty: 'Medium',
    type: 'Scenario-based',
    question: 'You need to insert 500 new `<li>` elements into a `<ul>`. Which approach minimizes browser reflows/repaints?',
    options: [
      'Appending each `<li>` one by one directly to the live `<ul>` in a loop',
      'Building them inside a `DocumentFragment` (or an off-DOM container) and appending the fragment once',
      'Using `document.write()` inside a `for` loop',
      'Reloading the page for each `<li>`'
    ],
    correctAnswer: 1,
    explanation: 'A `DocumentFragment` is a lightweight off-screen container. Appending 500 items to it causes zero reflows, and inserting the fragment into the live DOM triggers only one reflow.',
    optionExplanations: [
      'Appending directly in a loop can trigger repeated layout calculations.',
      'Correct: Batching DOM insertions with `DocumentFragment` minimizes reflows.',
      '`document.write()` after page load overwrites the entire document.',
      'Reloading the page is slow and loses state.'
    ]
  },
  {
    id: 'JS-138',
    subject: 'JavaScript',
    topic: 'JavaScript Advanced Concepts',
    difficulty: 'Medium',
    type: 'Conceptual',
    question: 'What is **currying** in JavaScript?',
    options: [
      'Converting a function that takes multiple arguments into a sequence of functions that each take a single argument',
      'Sorting an array of numbers in place',
      'Caching API responses in `sessionStorage`',
      'Binding an event listener to `document.body`'
    ],
    correctAnswer: 0,
    explanation: 'Currying transforms `fn(a, b, c)` into `fn(a)(b)(c)`, allowing partial application and reusable specialized functions.',
    optionExplanations: [
      'Correct: Currying breaks a multi-argument function into nested single-argument functions.',
      'Sorting is unrelated to currying.',
      'Caching is memoization/storage, not currying.',
      'DOM binding is event delegation, not currying.'
    ]
  },
  {
    id: 'JS-139',
    subject: 'JavaScript',
    topic: 'JavaScript Advanced Concepts',
    difficulty: 'Medium',
    type: 'Conceptual',
    question: 'What is **memoization**?',
    options: [
      'A technique that caches the return value of a function for given inputs so repeated calls with the same inputs return immediately',
      'Deleting unused variables from `localStorage`',
      'Converting a class into a plain object',
      'Preventing `this` from changing inside an arrow function'
    ],
    correctAnswer: 0,
    explanation: 'Memoization stores (caches) results of expensive pure function calls keyed by their arguments, trading a bit of memory for faster repeat lookups.',
    optionExplanations: [
      'Correct: Memoization caches function outputs by input arguments.',
      'Memory cleanup is garbage collection, not memoization.',
      'That is not memoization.',
      'Arrow functions already have lexical `this`.'
    ]
  },
  {
    id: 'JS-140',
    subject: 'JavaScript',
    topic: 'Event Handling',
    difficulty: 'Medium',
    type: 'Code Output',
    question: 'What does passing `{ once: true }` to `addEventListener` do?',
    code: `btn.addEventListener("click", () => console.log("Fired"), { once: true });`,
    options: [
      'The listener runs only on the first click and is automatically removed afterward',
      'The listener runs on every click except the first',
      'The listener is shared across all buttons on the page',
      'It prevents the button from being clicked more than once visually'
    ],
    correctAnswer: 0,
    explanation: 'The `{ once: true }` option tells the browser to invoke the listener at most once and automatically remove it after it fires.',
    optionExplanations: [
      'Correct: The listener auto-removes after its first execution.',
      'It runs on the first click, not subsequent ones.',
      'It only applies to `btn`.',
      'The button can still be clicked; only the listener is removed.'
    ]
  },
  {
    id: 'JS-141',
    subject: 'JavaScript',
    topic: 'DOM Manipulation',
    difficulty: 'Medium',
    type: 'Code Output',
    question: 'How does `classList.toggle("active")` behave?',
    options: [
      'It adds `"active"` if it is missing, and removes `"active"` if it is already present',
      'It always adds `"active"`',
      'It replaces all existing classes with `"active"`',
      'It throws an error if `"active"` is not in CSS'
    ],
    correctAnswer: 0,
    explanation: '`element.classList.toggle(className)` checks whether the class exists on the element: if present, removes it (returning `false`); if absent, adds it (returning `true`).',
    optionExplanations: [
      'Correct: `toggle()` flips the presence of the class.',
      '`classList.add()` always adds it.',
      '`element.className = "active"` replaces all classes; `classList.toggle()` preserves others.',
      'DOM `classList` does not validate against stylesheets.'
    ]
  },
  {
    id: 'JS-142',
    subject: 'JavaScript',
    topic: 'Event Bubbling',
    difficulty: 'Hard',
    type: 'Code Output',
    question: 'What is the exact log order when `#inner` is clicked?',
    code: `outer.addEventListener("click", () => console.log("Outer Capture"), true);
outer.addEventListener("click", () => console.log("Outer Bubble"), false);
inner.addEventListener("click", () => console.log("Inner"), false);`,
    options: [
      'Inner -> Outer Bubble -> Outer Capture',
      'Outer Capture -> Inner -> Outer Bubble',
      'Outer Bubble -> Inner -> Outer Capture',
      'Outer Capture -> Outer Bubble -> Inner'
    ],
    correctAnswer: 1,
    explanation: 'DOM events travel down in the **capturing** phase (`true` -> `"Outer Capture"`), reach the **target** (`"Inner"`), and then travel back up in the **bubbling** phase (`false` -> `"Outer Bubble"`).',
    optionExplanations: [
      'Capturing listeners always run before target and bubbling listeners.',
      'Correct: Capture phase (`Outer Capture`) -> Target (`Inner`) -> Bubble phase (`Outer Bubble`).',
      'Bubble phase runs after the target phase.',
      '`Outer Bubble` runs on the way back up, after `Inner`.'
    ]
  },
  {
    id: 'JS-143',
    subject: 'JavaScript',
    topic: 'Event Delegation',
    difficulty: 'Hard',
    type: 'Debugging',
    question: 'In an event delegation handler on `<ul>`, why should you use `event.target.closest("li")` instead of `event.target.tagName === "LI"`?',
    options: [
      'Because `tagName` is always lowercase',
      'Because if the user clicks a `<span>` or `<strong>` nested inside the `<li>`, `event.target` is that inner element, not the `<li>` itself',
      'Because `closest()` stops event bubbling automatically',
      'Because `event.target` is `null` inside `<ul>` listeners'
    ],
    correctAnswer: 1,
    explanation: '`event.target` is the deepest element clicked. If an `<li>` contains `<button>` or `<span>`, clicking the inner tag sets `event.target` to the `<span>`, so `closest("li")` safely finds the ancestor `<li>`.',
    optionExplanations: [
      'In HTML DOM, `tagName` is uppercase (`"LI"`).',
      'Correct: `closest("li")` walks up from `event.target` to find the enclosing `<li>`.',
      '`closest()` is a DOM traversal method and does not stop propagation.',
      '`event.target` is never `null` on a DOM click event.'
    ]
  },
  {
    id: 'JS-144',
    subject: 'JavaScript',
    topic: 'Debouncing',
    difficulty: 'Hard',
    type: 'Debugging',
    question: 'Why might a debounced method lose its `this` context if written as `setTimeout(() => fn(...args), delay)` instead of `fn.apply(this, args)`?',
    options: [
      'Because `setTimeout` deletes `args`',
      'Because calling `fn(...args)` directly invokes `fn` as a plain function without forwarding the wrapper\'s `this`',
      'Because arrow functions cannot accept `...args`',
      'Because `clearTimeout` resets `this` to `null`'
    ],
    correctAnswer: 1,
    explanation: 'When a debounced function is attached as an object method (e.g., `obj.onInput()`), `this` inside the wrapper is `obj`. Using `fn.apply(this, args)` preserves `obj` as `this` when `fn` eventually runs.',
    optionExplanations: [
      '`args` are preserved by the closure.',
      'Correct: `fn.apply(this, args)` forwards the `this` context from the debounced wrapper.',
      'Arrow functions support rest parameters `...args`.',
      '`clearTimeout` has no effect on `this`.'
    ]
  },
  {
    id: 'JS-145',
    subject: 'JavaScript',
    topic: 'Throttling',
    difficulty: 'Hard',
    type: 'Code Output',
    question: 'What does this leading-edge `throttle` implementation print if called 3 times within 10ms?',
    code: `function throttle(fn, limit) {
  let inThrottle = false;
  return function(...args) {
    if (!inThrottle) {
      fn.apply(this, args);
      inThrottle = true;
      setTimeout(() => { inThrottle = false; }, limit);
    }
  };
}
const log = throttle(x => console.log(x), 500);
log("A");
log("B");
log("C");`,
    options: ['"A", "B", "C"', '"A"', '"C"', 'Nothing is logged'],
    correctAnswer: 1,
    explanation: 'The first call `log("A")` runs immediately and sets `inThrottle = true` for 500ms. Calls `"B"` and `"C"` occur while `inThrottle` is `true`, so they are ignored.',
    optionExplanations: [
      '`"B"` and `"C"` are dropped during the 500ms throttle window.',
      'Correct: Only `"A"` executes immediately; `"B"` and `"C"` are throttled out.',
      'This is a leading-edge throttle, not a trailing-edge debounce.',
      'The first call runs immediately because `inThrottle` starts as `false`.'
    ]
  },
  {
    id: 'JS-146',
    subject: 'JavaScript',
    topic: 'JavaScript Advanced Concepts',
    difficulty: 'Hard',
    type: 'Advanced',
    question: 'What is the key difference between `WeakMap` and `Map` regarding garbage collection?',
    options: [
      '`WeakMap` keys must be objects, and if no other reference to a key object exists, it can be garbage-collected',
      '`WeakMap` allows primitive string keys and never garbage-collects them',
      '`Map` automatically deletes keys after 10 seconds',
      '`WeakMap` has a `.size` property and `.forEach()` method'
    ],
    correctAnswer: 0,
    explanation: '`WeakMap` holds *weak* references to its object keys, preventing memory leaks when associating metadata with DOM nodes or objects that may later be removed.',
    optionExplanations: [
      'Correct: Weak references allow unused key objects to be garbage-collected.',
      '`WeakMap` keys cannot be primitives (except non-registered Symbols in ES2023+); they are primarily objects.',
      '`Map` holds strong references and does not auto-expire entries.',
      '`WeakMap` intentionally has no `.size` or iteration methods because keys can be garbage-collected at any time.'
    ]
  },
  {
    id: 'JS-147',
    subject: 'JavaScript',
    topic: 'JavaScript Advanced Concepts',
    difficulty: 'Hard',
    type: 'Code Output',
    question: 'What does a `Proxy` do in this snippet?',
    code: `const target = { count: 1 };
const proxy = new Proxy(target, {
  get(obj, prop) {
    return prop in obj ? obj[prop] : 0;
  }
});
console.log(proxy.count, proxy.missing);`,
    options: ['1 undefined', '1 0', '0 0', 'TypeError'],
    correctAnswer: 1,
    explanation: 'The `get` trap intercepts property reads on `proxy`. `count` exists on `target` (`1`), while `missing` is not in `target`, so the trap returns the fallback `0`.',
    optionExplanations: [
      'The `get` trap intercepts `proxy.missing` and returns `0` instead of `undefined`.',
      'Correct: `proxy.count` is `1` and `proxy.missing` returns `0`.',
      '`count` is in `target`, so `obj["count"]` (`1`) is returned.',
      '`Proxy` is a standard ES6 feature.'
    ]
  },
  {
    id: 'JS-148',
    subject: 'JavaScript',
    topic: 'JavaScript Advanced Concepts',
    difficulty: 'Hard',
    type: 'Interview-based',
    question: 'How does `structuredClone(obj)` improve on `JSON.parse(JSON.stringify(obj))` for deep cloning?',
    options: [
      'It preserves `Date`, `Map`, `Set`, `RegExp`, and handles circular references, whereas JSON drops or throws on them',
      'It also clones functions and DOM elements',
      'It performs a shallow copy instead of a deep copy',
      'It only works on arrays of numbers'
    ],
    correctAnswer: 0,
    explanation: '`structuredClone()` is a built-in deep-cloning API that supports many built-in types (`Date`, `Map`, `Set`, `RegExp`, `ArrayBuffer`) and circular references (though it still throws on functions and DOM nodes).',
    optionExplanations: [
      'Correct: `structuredClone()` handles rich JS types and circular references natively.',
      'Functions and DOM nodes still throw a `DataCloneError` in `structuredClone()`.',
      '`structuredClone()` creates a true deep clone.',
      'It works on complex nested objects and collections.'
    ]
  },
  {
    id: 'JS-149',
    subject: 'JavaScript',
    topic: 'LocalStorage',
    difficulty: 'Hard',
    type: 'Scenario-based',
    question: 'How can Tab B detect in real time when Tab A updates a key in `localStorage`?',
    options: [
      'By listening to the `storage` event on `window` in Tab B',
      'By polling `sessionStorage` in Tab B',
      'By calling `localStorage.watch()`',
      'Tabs cannot detect `localStorage` changes made by other tabs'
    ],
    correctAnswer: 0,
    explanation: 'When `localStorage` is modified in one tab, the browser fires a `storage` event on `window` in all *other* open tabs of the same origin (not the tab that made the change).',
    optionExplanations: [
      'Correct: `window.addEventListener("storage", e => ...)` notifies other same-origin tabs.',
      '`sessionStorage` is isolated per tab.',
      '`localStorage.watch()` does not exist.',
      'The `storage` event is specifically designed for cross-tab synchronization.'
    ]
  },
  {
    id: 'JS-150',
    subject: 'JavaScript',
    topic: 'DOM Manipulation',
    difficulty: 'Hard',
    type: 'Tricky',
    question: 'What is a key difference between `document.getElementsByClassName("item")` and `document.querySelectorAll(".item")`?',
    options: [
      '`getElementsByClassName` returns a **live** `HTMLCollection` that updates automatically as the DOM changes, while `querySelectorAll` returns a **static** `NodeList`',
      '`querySelectorAll` returns a live collection, while `getElementsByClassName` is static',
      'Both return plain JavaScript arrays with `.map()`',
      '`getElementsByClassName` only returns the first matching element'
    ],
    correctAnswer: 0,
    explanation: 'A live `HTMLCollection` reflects DOM additions/removals immediately (which can even cause infinite loops if you append matching elements while iterating by length). `querySelectorAll()` returns a static snapshot.',
    optionExplanations: [
      'Correct: `HTMLCollection` from `getElementsByClassName` is live; `NodeList` from `querySelectorAll` is static.',
      'This reverses their live vs. static behavior.',
      'Neither returns a true `Array` (though `NodeList` has `.forEach()`).',
      '`getElementsByClassName` returns all matching elements.'
    ]
  }
];
