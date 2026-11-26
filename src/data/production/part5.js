export const part5 = [
  {
    "id": "PROD-121",
    "subject": "Production",
    "topic": "Integration Testing",
    "difficulty": "Easy",
    "type": "Conceptual",
    "question": "How does an integration test differ from a unit test in a React app?",
    "options": [
      "Integration tests only check HTML comments",
      "Integration tests only run on production servers",
      "Integration tests cannot use assertions like `expect()`",
      "Integration tests verify multiple components working together (e.g., typing in a form, clicking Submit, and checking the updated list), rather than one isolated function"
    ],
    "correctAnswer": 3,
    "explanation": "Integration tests verify the wiring between components, hooks, context, and mocked APIs to make sure real user flows work end-to-end.",
    "optionExplanations": [
      "Incorrect. They test real interactive UI behavior.",
      "Incorrect. They run locally and in CI just like unit tests.",
      "Incorrect. They use `expect()` assertions heavily.",
      "Correct. Integration tests verify how pieces collaborate to fulfill a user flow."
    ]
  },
  {
    "id": "PROD-122",
    "subject": "Production",
    "topic": "Environment Variables",
    "difficulty": "Easy",
    "type": "Conceptual",
    "question": "Why do frontend projects use `.env` files (and `.env.example`)?",
    "options": [
      "To replace `package.json` scripts",
      "To store React JSX templates",
      "To configure environment-specific values like API base URLs separately for local development, staging, and production without hardcoding them",
      "To compress CSS files during build"
    ],
    "correctAnswer": 2,
    "explanation": "Environment variables let the same codebase point to `http://localhost:5000` locally and `https://api.example.com` in production. `.env.example` documents required keys without exposing real values.",
    "optionExplanations": [
      "Incorrect. `package.json` still holds scripts.",
      "Incorrect. `.env` stores key-value config strings, not JSX.",
      "Correct. Separating config from code lets one codebase run cleanly across environments.",
      "Incorrect. `.env` does not compress CSS."
    ]
  },
  {
    "id": "PROD-123",
    "subject": "Production",
    "topic": "Build Process",
    "difficulty": "Easy",
    "type": "Conceptual",
    "question": "What happens when you run `npm run build` (`vite build`) in a React + Vite project?",
    "options": [
      "Vite starts a local live-reload development server on port 5173",
      "Vite bundles, tree-shakes, and minifies your JSX, JS, CSS, and assets into optimized static files inside the `dist/` folder",
      "Vite deletes all files in `src/`",
      "Vite uploads your code directly to GitHub"
    ],
    "correctAnswer": 1,
    "explanation": "`vite build` uses Rollup to produce a production-ready `dist/` directory containing minified, hashed static assets ready for hosting.",
    "optionExplanations": [
      "Incorrect. `vite` (`npm run dev`) starts the dev server; `vite build` creates the production bundle.",
      "Correct. `vite build` outputs optimized static HTML, CSS, and JS in `dist/`.",
      "Incorrect. `src/` is untouched.",
      "Incorrect. Git pushes code to GitHub, not `vite build`."
    ]
  },
  {
    "id": "PROD-124",
    "subject": "Production",
    "topic": "Production Deployment",
    "difficulty": "Easy",
    "type": "Conceptual",
    "question": "When deploying a Vite + React project to Vercel, what are the default Build Command and Output Directory?",
    "options": [
      "Build Command: `npm run build` (or `vite build`), Output Directory: `dist`",
      "Build Command: `npm run dev`, Output Directory: `src`",
      "Build Command: `git init`, Output Directory: `node_modules`",
      "Build Command: `npm test`, Output Directory: `public`"
    ],
    "correctAnswer": 0,
    "explanation": "Vercel auto-detects Vite projects and runs `vite build`, serving the generated `dist/` folder over its global CDN.",
    "optionExplanations": [
      "Correct. `vite build` outputs static production files to `dist/`.",
      "Incorrect. `npm run dev` is a development server, not a static build.",
      "Incorrect. `node_modules` is dependencies, not build output.",
      "Incorrect. `npm test` runs tests, and `public` only holds unbundled static files."
    ]
  },
  {
    "id": "PROD-125",
    "subject": "Production",
    "topic": "Vite",
    "difficulty": "Easy",
    "type": "Conceptual",
    "question": "Why is Vite’s local dev server (`npm run dev`) noticeably faster than older bundlers like Create React App (Webpack)?",
    "options": [
      "Vite runs on a remote cloud server instead of your laptop",
      "Vite disables JavaScript execution in the browser",
      "Vite skips loading CSS in development",
      "Vite serves source files over native browser ES modules on demand instead of rebundling the entire app before starting"
    ],
    "correctAnswer": 3,
    "explanation": "Vite pre-bundles dependencies with esbuild (written in Go) and serves your `src/` files via native ESM, so dev startup and HMR stay near-instant regardless of app size.",
    "optionExplanations": [
      "Incorrect. Vite runs locally on your machine.",
      "Incorrect. JS executes normally in the browser.",
      "Incorrect. CSS loads and hot-reloads normally.",
      "Correct. Native ESM + esbuild avoids full-app bundling during development."
    ]
  },
  {
    "id": "PROD-126",
    "subject": "Production",
    "topic": "Browser DevTools",
    "difficulty": "Easy",
    "type": "Conceptual",
    "question": "Which Chrome DevTools tab lets you inspect failed API requests, HTTP status codes (200, 404, 500), request headers, and JSON payloads?",
    "options": [
      "Performance tab",
      "Elements tab",
      "Network tab",
      "Lighthouse tab"
    ],
    "correctAnswer": 2,
    "explanation": "The Network tab records every HTTP/fetch/asset request, its timing, headers, status code, and response body.",
    "optionExplanations": [
      "Incorrect. Performance records CPU/rendering flamegraphs.",
      "Incorrect. Elements inspects the DOM and CSS.",
      "Correct. The Network tab is the go-to tool for debugging API calls and asset loading.",
      "Incorrect. Lighthouse runs site audits."
    ]
  },
  {
    "id": "PROD-127",
    "subject": "Production",
    "topic": "Debugging",
    "difficulty": "Easy",
    "type": "Conceptual",
    "question": "What is the advantage of setting a breakpoint (or `debugger;`) in Browser DevTools Sources tab over just using `console.log()`?",
    "options": [
      "It automatically fixes syntax errors in your source file",
      "It pauses execution at that exact line so you can inspect all local variables, the call stack, and step through code line by line",
      "It uploads your code to Vercel",
      "It makes `fetch()` calls run twice as fast"
    ],
    "correctAnswer": 1,
    "explanation": "Breakpoints let you freeze time at the exact moment a bug happens and inspect scope, closures, and execution order interactively.",
    "optionExplanations": [
      "Incorrect. Breakpoints pause execution; they do not edit files.",
      "Correct. Interactive stepping and scope inspection reveal bugs much faster than scattered logs.",
      "Incorrect. DevTools does not deploy code.",
      "Incorrect. Breakpoints do not speed up network requests."
    ]
  },
  {
    "id": "PROD-128",
    "subject": "Production",
    "topic": "Production Troubleshooting",
    "difficulty": "Easy",
    "type": "Scenario-based",
    "question": "Your app works perfectly on `localhost`, but right after deploying to Vercel the page is blank and the Console shows a `TypeError`. Where should you look first?",
    "options": [
      "Check the Browser Console & Network tab on the deployed URL, and inspect the Vercel Deployment Build/Runtime logs",
      "Reinstall Windows or macOS",
      "Delete `package.json` from GitHub",
      "Change all `const` declarations to `var`"
    ],
    "correctAnswer": 0,
    "explanation": "Console stack traces, Network 404/500 responses, and Vercel build logs immediately reveal missing env vars, broken asset paths, or runtime errors.",
    "optionExplanations": [
      "Correct. Always check browser Console/Network and Vercel logs first to get the exact error.",
      "Incorrect. OS reinstallation will not fix a deployed web app.",
      "Incorrect. Deleting `package.json` breaks builds.",
      "Incorrect. `const` vs `var` is unrelated to deployment issues."
    ]
  },
  {
    "id": "PROD-129",
    "subject": "Production",
    "topic": "Environment Variables",
    "difficulty": "Medium",
    "type": "Debugging",
    "question": "In a Vite React app, you add `API_URL=https://api.example.com` to `.env`, but `import.meta.env.API_URL` is `undefined`. Why?",
    "options": [
      "Environment variables only work after deploying to Vercel",
      "Vite uses `process.env` instead of `import.meta.env`",
      "`.env` files must be named `.env.json` in Vite",
      "Vite only exposes environment variables prefixed with `VITE_` (e.g., `VITE_API_URL`) to client-side code for safety"
    ],
    "correctAnswer": 3,
    "explanation": "To prevent accidentally leaking server-only secrets from `.env` into browser bundles, Vite strictly requires the `VITE_` prefix for client-exposed variables.",
    "optionExplanations": [
      "Incorrect. `.env` works locally in `vite` dev mode too.",
      "Incorrect. Vite uses `import.meta.env`, not `process.env`.",
      "Incorrect. Standard `.env` files are supported.",
      "Correct. Rename it to `VITE_API_URL` and read `import.meta.env.VITE_API_URL`."
    ]
  },
  {
    "id": "PROD-130",
    "subject": "Production",
    "topic": "Production Deployment",
    "difficulty": "Medium",
    "type": "Debugging",
    "question": "You deploy a Vite + React Router SPA to Vercel. Visiting `/` and clicking links works, but refreshing `/dashboard` directly gives a `404: NOT_FOUND` error. How do you fix it?",
    "code": "// vercel.json\n{\n  \"rewrites\": [\n    { \"source\": \"/(.*)\", \"destination\": \"/index.html\" }\n  ]\n}",
    "options": [
      "Remove React Router and use `window.alert()`",
      "Create 50 separate `dashboard.html` files inside `public/`",
      "Add a `vercel.json` rewrite rule routing all paths to `/index.html` so React Router can handle the route on the client",
      "Set `base: \"/404\"` in `vite.config.js`"
    ],
    "correctAnswer": 2,
    "explanation": "Static hosts look for a physical `/dashboard/index.html` file on refresh. Rewriting all non-file routes to `/index.html` lets React Router read the URL and render `/dashboard`.",
    "optionExplanations": [
      "Incorrect. That removes routing altogether.",
      "Incorrect. Manual HTML copies for every route do not scale and break dynamic params like `/users/:id`.",
      "Correct. SPA fallback rewrites in `vercel.json` solve the classic client-routing 404 on refresh.",
      "Incorrect. Changing `base` to `/404` breaks asset paths."
    ]
  },
  {
    "id": "PROD-131",
    "subject": "Production",
    "topic": "Production Deployment",
    "difficulty": "Medium",
    "type": "Scenario-based",
    "question": "What is a Vercel \"Preview Deployment\" when you open a Pull Request on GitHub?",
    "options": [
      "Vercel overwrites your live production domain immediately with unfinished PR code",
      "Vercel automatically builds your PR branch and generates a unique temporary URL so teammates can test the changes live before merging to `main`",
      "Vercel sends a PDF screenshot of your code to your email",
      "Vercel disables CSS on the `main` branch"
    ],
    "correctAnswer": 1,
    "explanation": "Preview Deployments let designers, PMs, and reviewers click around the exact PR build on a real URL without risking production.",
    "optionExplanations": [
      "Incorrect. Production only updates when merging into the production branch (usually `main`).",
      "Correct. Every PR gets an isolated preview URL for safe QA and review.",
      "Incorrect. It deploys a full live web app, not a PDF.",
      "Incorrect. Production remains completely unaffected."
    ]
  },
  {
    "id": "PROD-132",
    "subject": "Production",
    "topic": "Vite",
    "difficulty": "Medium",
    "type": "Code Output",
    "question": "What does configuring `server.proxy` in `vite.config.js` solve during local development?",
    "code": "export default defineConfig({\n  server: {\n    proxy: {\n      '/api': 'http://localhost:5000',\n    },\n  },\n});",
    "options": [
      "It forwards `/api/*` requests from the Vite dev server to `localhost:5000`, avoiding CORS issues locally and matching production same-origin `/api` paths",
      "It deploys your backend to port 5000 on Vercel",
      "It encrypts `localStorage` data",
      "It replaces `fetch()` with WebSockets"
    ],
    "correctAnswer": 0,
    "explanation": "With `server.proxy`, your React code can simply call `fetch(\"/api/users\")` in both development and production without hardcoding `localhost:5000`.",
    "optionExplanations": [
      "Correct. Dev proxying avoids local CORS headaches and keeps API paths consistent.",
      "Incorrect. `server.proxy` only applies to the local Vite dev server.",
      "Incorrect. It does not touch `localStorage`.",
      "Incorrect. It proxies HTTP requests normally."
    ]
  },
  {
    "id": "PROD-133",
    "subject": "Production",
    "topic": "Build Process",
    "difficulty": "Medium",
    "type": "Debugging",
    "question": "Your `vite build` passes on your Windows laptop, but fails on Vercel (Linux) with `Could not resolve \"./Components/Button\"`. What is the most likely cause?",
    "options": [
      "Windows uses UTF-16 for JavaScript while Linux uses ASCII",
      "Vercel does not support relative imports starting with `./`",
      "Linux cannot read `.jsx` files",
      "Windows filenames are case-insensitive, while Linux (Vercel) is case-sensitive—the actual folder/file is `./components/Button`"
    ],
    "correctAnswer": 3,
    "explanation": "Filename casing mismatches (`Components` vs `components`) work silently on Windows/macOS default filesystems but fail immediately on Linux CI/Vercel servers.",
    "optionExplanations": [
      "Incorrect. Both use UTF-8.",
      "Incorrect. Relative `./` imports are standard everywhere.",
      "Incorrect. Linux builds `.jsx` files normally.",
      "Correct. Always match exact file and folder casing because production Linux servers are case-sensitive."
    ]
  },
  {
    "id": "PROD-134",
    "subject": "Production",
    "topic": "Browser DevTools",
    "difficulty": "Medium",
    "type": "Scenario-based",
    "question": "Your site feels fast on your gigabit office Wi-Fi, but mobile users say it takes 12 seconds to load. Which DevTools feature lets you simulate their experience locally?",
    "options": [
      "Switching Chrome to Incognito mode only",
      "Clearing `console.log()` history",
      "Network tab Throttling (e.g., \"Slow 3G\" or \"Fast 3G\") + Performance CPU throttling (e.g., \"4x slowdown\")",
      "Zooming the browser to 50%"
    ],
    "correctAnswer": 2,
    "explanation": "Throttling both Network and CPU in DevTools reveals heavy bundles, unoptimized images, and slow JS execution that fast developer laptops hide.",
    "optionExplanations": [
      "Incorrect. Incognito uses a fresh cache, not slower bandwidth or CPU.",
      "Incorrect. Clearing console does not simulate slow networks.",
      "Correct. Network and CPU throttling reproduce real-world low-end mobile conditions.",
      "Incorrect. Page zoom does not throttle network or CPU."
    ]
  },
  {
    "id": "PROD-135",
    "subject": "Production",
    "topic": "Debugging",
    "difficulty": "Medium",
    "type": "Debugging",
    "question": "In React 18 development mode, you notice `useEffect` runs twice on mount. Why does this happen, and does it happen in production builds?",
    "options": [
      "Vite has a bug that duplicates every `useEffect` in both dev and production",
      "`<React.StrictMode>` intentionally mounts, unmounts, and remounts components in dev to help catch missing cleanup functions; it does NOT run twice in production",
      "Chrome runs `useEffect` twice whenever DevTools is open",
      "You must wrap `useEffect` in `setTimeout` to stop it in production"
    ],
    "correctAnswer": 1,
    "explanation": "StrictMode double-invocation is a dev-only stress test that exposes effects missing cleanup (like event listeners, timers, or `AbortController`).",
    "optionExplanations": [
      "Incorrect. It is an intentional React 18 StrictMode feature, not a Vite bug.",
      "Correct. StrictMode’s double-effect check only runs in development to surface cleanup bugs.",
      "Incorrect. DevTools being open does not cause double mounting.",
      "Incorrect. Never hack around StrictMode; write proper cleanup functions instead."
    ]
  },
  {
    "id": "PROD-136",
    "subject": "Production",
    "topic": "Integration Testing",
    "difficulty": "Medium",
    "type": "Scenario-based",
    "question": "What is MSW (Mock Service Worker) used for in frontend integration tests?",
    "options": [
      "Intercepting `fetch`/`axios` requests at the network layer so tests run against realistic API mocks without changing component code",
      "Deploying service workers to Vercel automatically",
      "Generating CSS Grid layouts",
      "Replacing GitHub Actions"
    ],
    "correctAnswer": 0,
    "explanation": "MSW intercepts outgoing HTTP requests in both tests and local dev, letting you test loading, success, and 500 error states cleanly.",
    "optionExplanations": [
      "Correct. MSW mocks API responses at the network level without stubbing `fetch` manually in every test.",
      "Incorrect. It is a mocking tool, not a deployment tool.",
      "Incorrect. MSW has nothing to do with CSS Grid.",
      "Incorrect. MSW runs inside your test suite or browser, not as a CI runner."
    ]
  },
  {
    "id": "PROD-137",
    "subject": "Production",
    "topic": "Environment Variables",
    "difficulty": "Medium",
    "type": "Scenario-based",
    "question": "You updated an environment variable in the Vercel Dashboard for an already-deployed Vite app, but the live site still shows the old value. Why?",
    "options": [
      "Browsers store `VITE_*` variables in `localStorage` forever",
      "Vercel ignores environment variables on weekdays",
      "You must delete `index.html` from GitHub first",
      "Vite inlines `VITE_*` variables at build time, so you must trigger a new deployment (redeploy) for the bundle to pick up the updated value"
    ],
    "correctAnswer": 3,
    "explanation": "Client-side Vite env vars are replaced statically during `vite build`. Changing them in Vercel requires a redeploy so Vite rebuilds the JS bundle with the new value.",
    "optionExplanations": [
      "Incorrect. Env vars are baked into the JS bundle, not `localStorage`.",
      "Incorrect. Vercel applies env vars on the next build anytime.",
      "Incorrect. Never delete `index.html`.",
      "Correct. Static build-time replacement means a redeploy is required after editing `VITE_*` env vars."
    ]
  },
  {
    "id": "PROD-138",
    "subject": "Production",
    "topic": "Vite",
    "difficulty": "Medium",
    "type": "Conceptual",
    "question": "What is the difference between putting an image in `public/logo.png` vs `src/assets/logo.png` in Vite?",
    "options": [
      "Files in `src/assets/` cannot be used in `<img>` tags",
      "Files in `public/` are automatically converted to `.mp4`",
      "Files in `public/` are copied as-is with their exact filename (`/logo.png`), while files imported from `src/assets/` are processed, content-hashed, and possibly inlined by Vite",
      "Files in `public/` are hidden from the browser"
    ],
    "correctAnswer": 2,
    "explanation": "Use `public/` for fixed-URL files like `robots.txt`, `favicon.ico`, or `sitemap.xml`, and import from `src/assets/` for component images so Vite can hash and cache-bust them.",
    "optionExplanations": [
      "Incorrect. Imported `src/assets/` URLs work great in `<img src={logo} />`.",
      "Incorrect. Vite does not convert images to `.mp4`.",
      "Correct. `public/` preserves exact paths; `src/` imports get hashed and optimized.",
      "Incorrect. Everything in `public/` is publicly served."
    ]
  },
  {
    "id": "PROD-139",
    "subject": "Production",
    "topic": "Build Process",
    "difficulty": "Medium",
    "type": "Conceptual",
    "question": "What is \"minification\" in a production build, and why is it paired with \"source maps\"?",
    "options": [
      "Minification converts React into PHP; source maps draw Google Maps",
      "Minification strips whitespace and shortens variable names to shrink JS/CSS size; source maps map minified code back to original source lines for debugging",
      "Minification deletes unused CSS files; source maps delete `node_modules`",
      "Minification encrypts passwords; source maps store `.env` keys"
    ],
    "correctAnswer": 1,
    "explanation": "Minified code (`a.b(c)`) is tiny to download but unreadable in stack traces. Source maps (`.map` files) let DevTools or error trackers like Sentry show the original file and line number.",
    "optionExplanations": [
      "Incorrect. Minification keeps JavaScript as JavaScript.",
      "Correct. Minification shrinks payloads, and source maps restore readable stack traces for debugging.",
      "Incorrect. Minification is syntax/whitespace compression, not deleting `node_modules`.",
      "Incorrect. Neither deals with passwords or `.env`."
    ]
  },
  {
    "id": "PROD-140",
    "subject": "Production",
    "topic": "Production Troubleshooting",
    "difficulty": "Medium",
    "type": "Scenario-based",
    "question": "A user reports a bug in production that you cannot reproduce locally. What tool helps capture production JavaScript errors, stack traces, and browser context automatically?",
    "options": [
      "An error-monitoring service like Sentry (or LogRocket / Datadog RUM)",
      "Writing `console.log()` in your local terminal",
      "Asking every user to email screenshots of Chrome DevTools",
      "Adding `alert(error)` to `App.jsx`"
    ],
    "correctAnswer": 0,
    "explanation": "Error monitoring tools like Sentry capture uncaught exceptions, breadcrumbs, browser/OS info, and de-minified stack traces (via source maps) in real time.",
    "optionExplanations": [
      "Correct. Error tracking services give visibility into real user crashes.",
      "Incorrect. Local terminal logs cannot see errors on users’ devices.",
      "Incorrect. Users rarely know how to open DevTools.",
      "Incorrect. `alert()` creates a terrible UX and gives no telemetry."
    ]
  },
  {
    "id": "PROD-141",
    "subject": "Production",
    "topic": "Production Deployment",
    "difficulty": "Medium",
    "type": "Scenario-based",
    "question": "You just merged a PR to `main` and Vercel deployed it, but users immediately report a broken checkout button. What is the fastest way to restore service on Vercel?",
    "options": [
      "Wait 24 hours for the CDN to fix itself",
      "Delete the entire Vercel project and create a new account",
      "Ask all users to clear their hard drive",
      "Use Vercel’s Instant Rollback to promote the previous working deployment back to production in seconds"
    ],
    "correctAnswer": 3,
    "explanation": "Vercel keeps immutable snapshots of previous deployments. Instant Rollback points your production domain back to the last healthy build immediately while you fix the bug in Git.",
    "optionExplanations": [
      "Incorrect. CDNs do not auto-fix broken application logic.",
      "Incorrect. Deleting the project causes total downtime.",
      "Incorrect. The bug is in the deployed code, not users’ hard drives.",
      "Correct. Instant Rollback restores the last known-good build in seconds."
    ]
  },
  {
    "id": "PROD-142",
    "subject": "Production",
    "topic": "Integration Testing",
    "difficulty": "Hard",
    "type": "Advanced",
    "question": "When should you write an End-to-End (E2E) test with Playwright or Cypress instead of only Vitest + React Testing Library?",
    "options": [
      "To replace ESLint formatting rules",
      "To test a 3-line pure math utility function",
      "To test critical full-stack user journeys (like sign-up, login, checkout, and real browser routing/cookies) in a real headless browser",
      "To test if `package.json` is valid JSON"
    ],
    "correctAnswer": 2,
    "explanation": "Unit/integration tests run in jsdom (a simulated DOM), which skips real CSS layout, browser navigation, and real network/cookies. E2E tools like Playwright test the real app in real Chromium/Firefox/WebKit.",
    "optionExplanations": [
      "Incorrect. ESLint/Prettier handle formatting.",
      "Incorrect. Pure math functions are much faster and cleaner to unit test.",
      "Correct. E2E tests verify critical business flows in a real browser environment.",
      "Incorrect. JSON validation does not need a headless browser."
    ]
  },
  {
    "id": "PROD-143",
    "subject": "Production",
    "topic": "Environment Variables",
    "difficulty": "Hard",
    "type": "Tricky",
    "question": "A developer puts `VITE_ADMIN_PASSWORD=secret123` in Vercel’s Environment Variables, thinking it is safe because it’s not in GitHub. Why is this still a severe security leak?",
    "options": [
      "Vercel publishes all environment variables on Twitter",
      "Any `VITE_` variable is embedded directly into the public client JavaScript bundle during build, so anyone visiting the site can read `secret123` in DevTools",
      "Vite stores `.env` inside `robots.txt`",
      "GitHub automatically copies Vercel env vars into `README.md`"
    ],
    "correctAnswer": 1,
    "explanation": "Keeping a variable out of GitHub only protects your repo—once `vite build` runs, every `VITE_*` value is plain text inside the shipped JS files!",
    "optionExplanations": [
      "Incorrect. Vercel keeps env vars private on the server, unless your build tool bundles them into client JS.",
      "Correct. `VITE_*` means \"publicly visible in the browser bundle\". Never put passwords or secrets there.",
      "Incorrect. Vite does not put env vars in `robots.txt`.",
      "Incorrect. GitHub does not read Vercel env vars."
    ]
  },
  {
    "id": "PROD-144",
    "subject": "Production",
    "topic": "Build Process",
    "difficulty": "Hard",
    "type": "Advanced",
    "question": "Why should production CI pipelines run `npm ci` instead of `npm install`?",
    "options": [
      "`npm ci` installs strictly from `package-lock.json` (deleting `node_modules` first) and fails if `package.json` and the lockfile are out of sync, ensuring 100% reproducible builds",
      "`npm ci` skips installing `dependencies` and only installs `README.md`",
      "`npm ci` automatically upgrades every package to the latest major version",
      "`npm ci` compiles Python code inside React"
    ],
    "correctAnswer": 0,
    "explanation": "`npm ci` (\"clean install\") is built for CI/CD: it is faster, deterministic, and guarantees the build uses exact locked versions.",
    "optionExplanations": [
      "Correct. `npm ci` enforces exact lockfile reproducibility and catches lockfile drift.",
      "Incorrect. `npm ci` installs all dependencies from the lockfile.",
      "Incorrect. Upgrading packages unpredictably is what `npm ci` specifically avoids.",
      "Incorrect. `npm ci` is for Node/npm packages."
    ]
  },
  {
    "id": "PROD-145",
    "subject": "Production",
    "topic": "Production Deployment",
    "difficulty": "Hard",
    "type": "Advanced",
    "question": "You want to ship a risky new dashboard redesign to only 5% of production users first without redeploying if something goes wrong. What technique enables this?",
    "options": [
      "Asking users to edit `localStorage` manually",
      "Hardcoding `if (Math.random() < 0.05)` in `index.html`",
      "Deploying two separate GitHub repositories to different ports",
      "Feature flags (toggles) combined with gradual percentage rollouts"
    ],
    "correctAnswer": 3,
    "explanation": "Feature flags decouple deployment from release: code is deployed safely behind a flag, enabled for internal staff or 5% of users, and instantly turned off if error rates spike.",
    "optionExplanations": [
      "Incorrect. Users should never have to touch `localStorage`.",
      "Incorrect. `Math.random()` would flicker between designs on every page refresh.",
      "Incorrect. Separate repos create huge maintenance overhead.",
      "Correct. Feature flags allow controlled rollouts and instant kill-switches without a new build."
    ]
  },
  {
    "id": "PROD-146",
    "subject": "Production",
    "topic": "Vite",
    "difficulty": "Hard",
    "type": "Tricky",
    "question": "What is `base: \"/my-repo/\"` in `vite.config.js` used for?",
    "options": [
      "Changing the default port from 5173 to 3000",
      "Setting the backend API base URL for `fetch()`",
      "Deploying a Vite app to a subpath (like `https://user.github.io/my-repo/`) instead of the root domain `/` so asset URLs resolve correctly",
      "Choosing which Git branch Vite builds from"
    ],
    "correctAnswer": 2,
    "explanation": "By default `base` is `\"/\"` (which works on Vercel root domains). If hosted under a subpath like GitHub Pages `/my-repo/`, forgetting `base: \"/my-repo/\"` causes 404s for all JS/CSS assets.",
    "optionExplanations": [
      "Incorrect. Dev port is configured via `server.port`.",
      "Incorrect. API base URLs use environment variables like `VITE_API_URL`.",
      "Correct. `base` prefixes all generated asset paths when serving from a subdirectory.",
      "Incorrect. Vite does not read Git branches for `base`."
    ]
  },
  {
    "id": "PROD-147",
    "subject": "Production",
    "topic": "Browser DevTools",
    "difficulty": "Hard",
    "type": "Debugging",
    "question": "A single-page React app gets noticeably slower after users navigate back and forth for 20 minutes. Which DevTools workflow helps confirm a memory leak?",
    "options": [
      "Changing the browser theme from Light to Dark",
      "Taking Heap Snapshots in the Memory tab before and after navigating, then comparing retained objects (like detached DOM nodes or uncleaned event listeners)",
      "Checking the `<title>` tag in the Elements tab",
      "Running `npm run build` in the Console tab"
    ],
    "correctAnswer": 1,
    "explanation": "Comparing two Memory Heap Snapshots reveals objects that should have been garbage-collected (e.g., detached DOM trees or forgotten `setInterval`/`window.addEventListener` callbacks).",
    "optionExplanations": [
      "Incorrect. Theme switching does not diagnose memory leaks.",
      "Correct. Heap snapshot comparison pinpoints retained memory and detached DOM nodes.",
      "Incorrect. `<title>` does not show memory retention.",
      "Incorrect. `npm run build` is a terminal command, not a browser Console command."
    ]
  },
  {
    "id": "PROD-148",
    "subject": "Production",
    "topic": "Production Troubleshooting",
    "difficulty": "Hard",
    "type": "Debugging",
    "question": "In production, you see `Uncaught SyntaxError: Unexpected token \"<\"` in the browser Console when loading a JS chunk. What usually caused this?",
    "options": [
      "The server/CDN returned `index.html` (starting with `<!DOCTYPE html>`) with a 200 status for a missing `.js` chunk URL, and the browser tried to parse HTML as JavaScript",
      "A developer forgot a semicolon in `App.jsx`",
      "React 18 does not allow `<` operators in JavaScript",
      "The user’s monitor resolution is too high"
    ],
    "correctAnswer": 0,
    "explanation": "When an SPA rewrite catches `/assets/chunk-old123.js` (which no longer exists) and serves `index.html` instead of a 404, the browser tries to execute `<!DOCTYPE html>` as JS and throws `Unexpected token \"<\"`.",
    "optionExplanations": [
      "Correct. A missing JS file falling back to `index.html` is the #1 cause of `Unexpected token \"<\"` in production.",
      "Incorrect. Syntax errors in `App.jsx` fail at build time, not as `<` in production.",
      "Incorrect. `<` is valid in JS and JSX.",
      "Incorrect. Screen resolution does not cause JS SyntaxErrors."
    ]
  },
  {
    "id": "PROD-149",
    "subject": "Production",
    "topic": "Production Troubleshooting",
    "difficulty": "Hard",
    "type": "Scenario-based",
    "question": "Why should you avoid exposing public `.map` (source map) files openly to everyone in production while still uploading them to Sentry?",
    "options": [
      "Source map files double the size of `index.html`",
      "Source map files automatically delete CSS in Safari",
      "Browsers refuse to run JavaScript if `.map` files are missing",
      "Public `.map` files let anyone reconstruct your full original source code in DevTools; uploading them privately to Sentry (or using `hidden` source maps) gives your team readable stack traces without exposing source code"
    ],
    "correctAnswer": 3,
    "explanation": "`build.sourcemap = \"hidden\"` generates `.map` files during build without adding the `//# sourceMappingURL=` comment in the JS, so you can upload them to Sentry during CI and delete them before serving.",
    "optionExplanations": [
      "Incorrect. `.map` files are separate files, not inside `index.html`.",
      "Incorrect. `.map` files do not delete CSS.",
      "Incorrect. Browsers only fetch `.map` files when DevTools is opened; JS runs fine without them.",
      "Correct. Hidden source maps give private error-tracking symbolication without shipping full source to the public."
    ]
  },
  {
    "id": "PROD-150",
    "subject": "Production",
    "topic": "Production Troubleshooting",
    "difficulty": "Hard",
    "type": "Advanced",
    "question": "Users in Europe see stale data after a Vercel deployment, while users in the US see the new version. What is happening, and what should you check?",
    "options": [
      "React `useState` behaves differently across time zones",
      "Europe uses a different version of JavaScript than the US",
      "CDN edge caching or a Service Worker (PWA) is still serving an old cached `index.html`; check `Cache-Control` headers on `index.html` and Service Worker update logic",
      "Vercel only deploys to US servers on odd days"
    ],
    "correctAnswer": 2,
    "explanation": "Global CDNs and browser Service Workers can hold onto `index.html` if `Cache-Control` headers are too aggressive or if a Service Worker doesn’t call `skipWaiting()` / prompt for refresh.",
    "optionExplanations": [
      "Incorrect. `useState` is unaffected by time zones.",
      "Incorrect. JavaScript standards are identical globally.",
      "Correct. Edge/SW caching of `index.html` is the usual culprit when different regions see different versions.",
      "Incorrect. Vercel deploys to its global edge network."
    ]
  }
];
