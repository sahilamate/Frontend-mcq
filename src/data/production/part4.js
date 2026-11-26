export const part4 = [
  {
    "id": "PROD-091",
    "subject": "Production",
    "topic": "Web Security",
    "difficulty": "Easy",
    "type": "Conceptual",
    "question": "Why must production websites always be served over HTTPS instead of HTTP?",
    "options": [
      "HTTPS makes CSS files load without a `<link>` tag",
      "HTTPS encrypts traffic between the user and server, protecting passwords, tokens, and user data from eavesdropping or tampering",
      "HTTP does not support JavaScript `console.log()`",
      "HTTPS doubles the monitor refresh rate"
    ],
    "correctAnswer": 1,
    "explanation": "HTTPS (TLS) prevents attackers on public Wi-Fi or networks from reading or modifying requests and responses in transit.",
    "optionExplanations": [
      "Incorrect. CSS still needs `<link>` or imports.",
      "Correct. Transport encryption protects confidentiality and integrity.",
      "Incorrect. `console.log()` works on both, though modern browser APIs require HTTPS.",
      "Incorrect. HTTPS has nothing to do with display refresh rate."
    ]
  },
  {
    "id": "PROD-092",
    "subject": "Production",
    "topic": "XSS",
    "difficulty": "Easy",
    "type": "Conceptual",
    "question": "What is Cross-Site Scripting (XSS)?",
    "options": [
      "A vulnerability where an attacker injects malicious JavaScript into a trusted website so it runs in other users’ browsers",
      "A CSS trick to center a `<div>` across two browsers",
      "Sharing a Git repository between two teams",
      "Using two different JavaScript frameworks on one page"
    ],
    "correctAnswer": 0,
    "explanation": "In an XSS attack, untrusted user input is rendered as executable HTML/JS, allowing attackers to steal session data or perform actions as the victim.",
    "optionExplanations": [
      "Correct. XSS executes attacker-controlled scripts inside a victim’s browser session.",
      "Incorrect. XSS is a security vulnerability, not a CSS technique.",
      "Incorrect. Sharing repos is normal Git collaboration.",
      "Incorrect. Using two frameworks is micro-frontend architecture, not XSS."
    ]
  },
  {
    "id": "PROD-093",
    "subject": "Production",
    "topic": "CSRF Concepts",
    "difficulty": "Easy",
    "type": "Conceptual",
    "question": "What is Cross-Site Request Forgery (CSRF)?",
    "options": [
      "Writing CSS rules inside `<script>` tags",
      "Compressing images using a Python script",
      "A method to speed up Vite builds on Vercel",
      "Tricking a logged-in user’s browser into sending an unwanted authenticated request (like changing an email or transferring money) to a site they trust"
    ],
    "correctAnswer": 3,
    "explanation": "Because browsers automatically attach cookies to requests for a domain, a malicious page can trigger a state-changing request to another site where the user is already logged in.",
    "optionExplanations": [
      "Incorrect. CSRF has nothing to do with CSS in script tags.",
      "Incorrect. CSRF is a web security attack, not image compression.",
      "Incorrect. CSRF is unrelated to Vite build speed.",
      "Correct. CSRF abuses automatic browser cookie sending to perform unintended actions."
    ]
  },
  {
    "id": "PROD-094",
    "subject": "Production",
    "topic": "Input Validation",
    "difficulty": "Easy",
    "type": "Conceptual",
    "question": "Why should you treat all data coming from URL query parameters, forms, and third-party APIs as untrusted?",
    "options": [
      "Because JavaScript cannot read strings from URLs",
      "Because browsers automatically delete query parameters after 1 second",
      "Because attackers can craft unexpected values, oversized strings, or malicious payloads to break or exploit your app",
      "Because `JSON.stringify()` only accepts numbers"
    ],
    "correctAnswer": 2,
    "explanation": "Validating and sanitizing external input prevents crashes, UI spoofing, and injection attacks.",
    "optionExplanations": [
      "Incorrect. `URLSearchParams` reads URL strings easily.",
      "Incorrect. Browsers keep query parameters in the URL.",
      "Correct. Never trust external input without checking type, length, and format.",
      "Incorrect. `JSON.stringify()` works on objects, arrays, strings, booleans, and numbers."
    ]
  },
  {
    "id": "PROD-095",
    "subject": "Production",
    "topic": "API Security Basics",
    "difficulty": "Easy",
    "type": "Conceptual",
    "question": "Why should you NEVER put a private secret API key (like a Stripe secret key or OpenAI key) inside your React frontend code?",
    "options": [
      "React deletes any variable containing the word `KEY`",
      "All frontend JavaScript is downloaded to the user’s browser, so anyone can view the key in DevTools or the Network tab",
      "Vite refuses to build if a string is longer than 20 characters",
      "Browsers convert uppercase letters in API keys to lowercase"
    ],
    "correctAnswer": 1,
    "explanation": "Anything shipped to the browser is public. Secret keys must stay on a backend server or serverless API route (e.g., Vercel Functions).",
    "optionExplanations": [
      "Incorrect. React does not strip `KEY` variables.",
      "Correct. Every byte in your frontend bundle is visible to any user.",
      "Incorrect. Vite has no 20-character string limit.",
      "Incorrect. Browsers preserve string casing."
    ]
  },
  {
    "id": "PROD-096",
    "subject": "Production",
    "topic": "Git and GitHub",
    "difficulty": "Easy",
    "type": "Conceptual",
    "question": "Which file tells Git not to track `node_modules/`, `.env`, and `dist/`?",
    "options": [
      "`.gitignore`",
      "`package.json`",
      "`vite.config.js`",
      "`README.md`"
    ],
    "correctAnswer": 0,
    "explanation": "`.gitignore` lists files and folders that should stay local and never be committed to GitHub.",
    "optionExplanations": [
      "Correct. `.gitignore` keeps generated folders (`node_modules`, `dist`) and secrets (`.env`) out of version control.",
      "Incorrect. `package.json` defines dependencies and scripts.",
      "Incorrect. `vite.config.js` configures Vite.",
      "Incorrect. `README.md` is documentation."
    ]
  },
  {
    "id": "PROD-097",
    "subject": "Production",
    "topic": "Testing",
    "difficulty": "Easy",
    "type": "Conceptual",
    "question": "What is the main benefit of having automated tests in a production frontend project?",
    "options": [
      "They make `node_modules` smaller",
      "They replace the need for CSS stylesheets",
      "They automatically deploy the site to a custom domain",
      "They verify that features still work after code changes and catch regressions before users see them"
    ],
    "correctAnswer": 3,
    "explanation": "Automated tests give developers confidence to refactor and ship quickly without manually re-testing every screen.",
    "optionExplanations": [
      "Incorrect. Testing libraries actually add devDependencies, not shrink `node_modules`.",
      "Incorrect. Tests do not replace CSS.",
      "Incorrect. Deployment is separate from testing (though CI runs tests before deploy).",
      "Correct. Fast automated feedback catches regressions early."
    ]
  },
  {
    "id": "PROD-098",
    "subject": "Production",
    "topic": "Unit Testing",
    "difficulty": "Easy",
    "type": "Conceptual",
    "question": "What does a \"unit test\" focus on?",
    "options": [
      "Measuring the physical weight of the server",
      "Testing the entire production database and payment gateway together",
      "Testing a small, isolated piece of code (like a pure utility function or a single component) independently",
      "Manually clicking through the website in Safari"
    ],
    "correctAnswer": 2,
    "explanation": "Unit tests verify individual functions or components in isolation, making them fast and pinpoint-accurate when they fail.",
    "optionExplanations": [
      "Incorrect. Unit tests are software checks.",
      "Incorrect. Testing full systems together is integration or end-to-end (E2E) testing.",
      "Correct. Unit tests target the smallest testable units in isolation.",
      "Incorrect. Clicking manually is manual QA, not automated unit testing."
    ]
  },
  {
    "id": "PROD-099",
    "subject": "Production",
    "topic": "XSS",
    "difficulty": "Medium",
    "type": "Code Output",
    "question": "Why does React normally protect against XSS in `{userBio}`, while `dangerouslySetInnerHTML` creates risk?",
    "code": "// Safe by default:\n<p>{userBio}</p>\n\n// Risky if userBio is not sanitized:\n<div dangerouslySetInnerHTML={{ __html: userBio }} />",
    "options": [
      "`dangerouslySetInnerHTML` sends `userBio` to a public Twitter account",
      "React escapes text inside `{...}` so `<script>` renders as harmless text, whereas `dangerouslySetInnerHTML` inserts raw HTML directly into the DOM",
      "React refuses to render `<p>` tags if they contain spaces",
      "`{userBio}` automatically encrypts text with SHA-256"
    ],
    "correctAnswer": 1,
    "explanation": "React’s JSX text escaping neutralizes HTML tags in normal expressions. If you ever must render HTML strings, sanitize them first with a library like `DOMPurify`.",
    "optionExplanations": [
      "Incorrect. It does not send data anywhere externally.",
      "Correct. Escaping renders `<` and `>` as text; `dangerouslySetInnerHTML` bypasses that protection.",
      "Incorrect. `<p>` renders spaces normally.",
      "Incorrect. React escapes HTML entities; it does not hash text."
    ]
  },
  {
    "id": "PROD-100",
    "subject": "Production",
    "topic": "XSS",
    "difficulty": "Medium",
    "type": "Debugging",
    "question": "A user enters `javascript:alert(document.cookie)` as their website URL, and your app renders `<a href={userWebsite}>Visit</a>`. What happens when another user clicks it?",
    "options": [
      "The `javascript:` URL executes arbitrary JavaScript in the victim’s browser (an XSS vector)",
      "The browser automatically converts `javascript:` to `https://`",
      "React blocks all `<a>` tags with dynamic `href` props",
      "It opens a new blank tab safely with no script execution"
    ],
    "correctAnswer": 0,
    "explanation": "JSX escaping does NOT block `javascript:` URLs in `href`! Always validate that user-supplied URLs start with `https://` or `http://` before rendering them.",
    "optionExplanations": [
      "Correct. `javascript:` URIs in `href` are a classic React XSS pitfall.",
      "Incorrect. Browsers execute `javascript:` URIs rather than converting them.",
      "Incorrect. React allows dynamic `href` values (though newer versions warn on `javascript:`).",
      "Incorrect. Clicking it executes the script."
    ]
  },
  {
    "id": "PROD-101",
    "subject": "Production",
    "topic": "Web Security",
    "difficulty": "Medium",
    "type": "Interview-based",
    "question": "Why should external links with `target=\"_blank\"` include `rel=\"noopener noreferrer\"` (or `noopener`)?",
    "options": [
      "To force the link to open in the same tab",
      "To make the external website load in dark mode",
      "To block CSS from loading on the external site",
      "To prevent the newly opened tab from accessing `window.opener` and redirecting the original tab to a phishing page"
    ],
    "correctAnswer": 3,
    "explanation": "Without `noopener`, older browsers allowed the opened page to manipulate `window.opener.location` (tabnabbing) and share the same process.",
    "optionExplanations": [
      "Incorrect. `target=\"_blank\"` still opens a new tab.",
      "Incorrect. It does not affect dark mode.",
      "Incorrect. It does not block CSS on the destination.",
      "Correct. `noopener` severs `window.opener` access and protects against reverse tabnabbing."
    ]
  },
  {
    "id": "PROD-102",
    "subject": "Production",
    "topic": "CSRF Concepts",
    "difficulty": "Medium",
    "type": "Interview-based",
    "question": "Which cookie attribute helps protect against CSRF attacks by controlling whether cookies are sent on cross-site requests?",
    "options": [
      "`Path=/images`",
      "`Max-Age=0`",
      "`SameSite=Lax` or `SameSite=Strict`",
      "`Domain=*`"
    ],
    "correctAnswer": 2,
    "explanation": "`SameSite=Strict` never sends the cookie on cross-site requests, and `SameSite=Lax` (modern browser default) blocks cookies on cross-site POST forms and background requests.",
    "optionExplanations": [
      "Incorrect. `Path` restricts URL path scope on the same site, not cross-site origins.",
      "Incorrect. `Max-Age=0` immediately expires/deletes the cookie.",
      "Correct. `SameSite` is the primary cookie-level defense against CSRF.",
      "Incorrect. `Domain=*` is invalid."
    ]
  },
  {
    "id": "PROD-103",
    "subject": "Production",
    "topic": "API Security Basics",
    "difficulty": "Medium",
    "type": "Debugging",
    "question": "Your React app on `https://myapp.vercel.app` calls `https://api.mybackend.com/orders` and the browser console shows a CORS error. Who must fix the CORS headers?",
    "options": [
      "The user must disable Chrome’s security settings",
      "The backend server (`api.mybackend.com`) must return `Access-Control-Allow-Origin` allowing `https://myapp.vercel.app`",
      "You must rename `fetch()` to `axios.get()` in React",
      "You must add `Access-Control-Allow-Origin` inside `index.html`"
    ],
    "correctAnswer": 1,
    "explanation": "CORS is enforced by the browser and configured on the server receiving the request—not in frontend JavaScript.",
    "optionExplanations": [
      "Incorrect. Users should never disable browser security.",
      "Correct. Only the target server (or a same-origin proxy/rewrite) can grant CORS permission.",
      "Incorrect. `axios` faces the exact same browser CORS policy as `fetch()`.",
      "Incorrect. HTML meta tags cannot grant cross-origin API permissions."
    ]
  },
  {
    "id": "PROD-104",
    "subject": "Production",
    "topic": "API Security Basics",
    "difficulty": "Medium",
    "type": "Scenario-based",
    "question": "If you store an authentication JWT in `localStorage` vs an `HttpOnly` cookie, what is the main security trade-off?",
    "options": [
      "JavaScript (and therefore any XSS script) can read `localStorage`, whereas `HttpOnly` cookies cannot be accessed by `document.cookie`",
      "`localStorage` expires every 5 seconds",
      "`HttpOnly` cookies cannot be sent over HTTPS",
      "`localStorage` is visible to Google search crawlers"
    ],
    "correctAnswer": 0,
    "explanation": "`HttpOnly` cookies are invisible to JavaScript, protecting tokens from being stolen via XSS—though cookie-based auth must still pair with CSRF protection (`SameSite` / CSRF tokens).",
    "optionExplanations": [
      "Correct. `HttpOnly` cookies protect tokens from JS-based XSS theft.",
      "Incorrect. `localStorage` persists until cleared.",
      "Incorrect. `HttpOnly` cookies work great over HTTPS (especially with `Secure`).",
      "Incorrect. `localStorage` is local to the user’s browser, not indexed by Google."
    ]
  },
  {
    "id": "PROD-105",
    "subject": "Production",
    "topic": "Input Validation",
    "difficulty": "Medium",
    "type": "Scenario-based",
    "question": "A search page reads `?page=abc` from the URL and passes it to an API `/items?page=abc`, causing a 400 error. How should the frontend handle URL params?",
    "options": [
      "Store `page` inside a CSS variable",
      "Disable URL query parameters completely",
      "Reload the page in an infinite loop until `page` becomes a number",
      "Parse and validate the param with a safe fallback (e.g., `const page = Math.max(1, Number(params.get(\"page\")) || 1)`)"
    ],
    "correctAnswer": 3,
    "explanation": "Users can edit URLs freely. Parsing with `Number(...)`, checking `Number.isFinite` / `> 0`, and falling back to a valid default keeps the UI resilient.",
    "optionExplanations": [
      "Incorrect. CSS variables are for styling, not API pagination.",
      "Incorrect. Query params are great for shareable filters and pagination.",
      "Incorrect. Infinite reloads crash the user experience.",
      "Correct. Sanitize and clamp URL parameters to safe defaults."
    ]
  },
  {
    "id": "PROD-106",
    "subject": "Production",
    "topic": "Git and GitHub",
    "difficulty": "Medium",
    "type": "Scenario-based",
    "question": "You accidentally committed `.env` with an API key to a public GitHub repo, then deleted it in a second commit. Why is the key STILL compromised?",
    "options": [
      "Deleting a file in Git does not delete it from `node_modules`",
      "GitHub emails `.env` files to all users automatically",
      "The first commit is still saved in Git history, so anyone can view it with `git log` or on GitHub; you must immediately rotate/revoke the key",
      "Git stores `.env` inside `package-lock.json`"
    ],
    "correctAnswer": 2,
    "explanation": "Git is an append-only history log. Deleting a secret in a later commit does not erase it from earlier commits—always revoke and regenerate leaked keys immediately.",
    "optionExplanations": [
      "Incorrect. `.env` is unrelated to `node_modules`.",
      "Incorrect. GitHub does not email `.env` files, though secret scanning may alert you.",
      "Correct. Once pushed to a public repo, consider the secret exposed and rotate it right away.",
      "Incorrect. `package-lock.json` does not store `.env`."
    ]
  },
  {
    "id": "PROD-107",
    "subject": "Production",
    "topic": "Git and GitHub",
    "difficulty": "Medium",
    "type": "Interview-based",
    "question": "What is the difference between `git merge` and `git rebase` when updating your feature branch with changes from `main`?",
    "options": [
      "`git rebase` deletes the `main` branch on GitHub",
      "`git merge` creates a merge commit preserving both histories; `git rebase` replays your feature commits on top of the latest `main` for a linear history",
      "`git merge` only works for CSS files",
      "They are identical commands with different names"
    ],
    "correctAnswer": 1,
    "explanation": "Both integrate changes from `main`, but `rebase` creates a clean linear commit history (just avoid rebasing shared public branches that others are committing to).",
    "optionExplanations": [
      "Incorrect. `git rebase` does not delete `main`.",
      "Correct. Merge preserves branching history with a merge commit; rebase rewrites local commits linearly onto `main`.",
      "Incorrect. Both work on all tracked files.",
      "Incorrect. They produce different commit histories."
    ]
  },
  {
    "id": "PROD-108",
    "subject": "Production",
    "topic": "Testing",
    "difficulty": "Medium",
    "type": "Interview-based",
    "question": "In the Testing Trophy / Testing Pyramid for frontend apps, why does Kent C. Dodds recommend focusing heavily on Integration Tests with React Testing Library?",
    "options": [
      "They test how components work together as a real user interacts with them (clicks, text, roles) without breaking when internal implementation details change",
      "They are slower than manual testing and harder to automate",
      "They only test CSS colors",
      "They require deploying to Vercel before every test run"
    ],
    "correctAnswer": 0,
    "explanation": "Testing user behavior (`getByRole`, `userEvent.click`) gives high confidence that the UI actually works while allowing internal refactoring.",
    "optionExplanations": [
      "Correct. Behavior-focused tests catch real bugs without being brittle to internal state/prop renames.",
      "Incorrect. Automated integration tests in Vitest/Jest run in milliseconds.",
      "Incorrect. RTL tests DOM behavior and accessibility roles.",
      "Incorrect. They run locally in Node/jsdom without deploying."
    ]
  },
  {
    "id": "PROD-109",
    "subject": "Production",
    "topic": "Unit Testing",
    "difficulty": "Medium",
    "type": "Code Output",
    "question": "What is the purpose of `expect(formatPrice(1999)).toBe(\"$19.99\")` in a Vitest/Jest unit test?",
    "code": "import { describe, it, expect } from 'vitest';\nimport { formatPrice } from './formatters';\n\ndescribe('formatPrice', () => {\n  it('formats cents into USD string', () => {\n    expect(formatPrice(1999)).toBe('$19.99');\n  });\n});",
    "options": [
      "It logs `\"$19.99\"` to `localStorage`",
      "It modifies `formatPrice` so it always returns `\"$19.99\"`",
      "It deploys `formatters.js` to npm",
      "It asserts that calling `formatPrice(1999)` returns the exact string `\"$19.99\"`, failing the test if it returns anything else"
    ],
    "correctAnswer": 3,
    "explanation": "`expect(...).toBe(...)` is an assertion that verifies the actual output matches the expected value using strict equality (`Object.is`).",
    "optionExplanations": [
      "Incorrect. It does not touch `localStorage`.",
      "Incorrect. `expect` checks the return value; it does not mock or alter `formatPrice`.",
      "Incorrect. Vitest runs tests locally/CI; it does not publish to npm.",
      "Correct. Assertions automatically pass or fail based on whether the output matches."
    ]
  },
  {
    "id": "PROD-110",
    "subject": "Production",
    "topic": "Unit Testing",
    "difficulty": "Medium",
    "type": "Scenario-based",
    "question": "Why should unit tests mock `fetch()` instead of hitting a live production API on every test run?",
    "options": [
      "`fetch()` does not exist in modern Node.js",
      "Vitest cannot execute `async` functions",
      "Mocking makes tests fast, deterministic, and runnable offline without mutating real database records or hitting rate limits",
      "Mocking automatically fixes bugs in the backend API"
    ],
    "correctAnswer": 2,
    "explanation": "Real network calls make unit tests flaky, slow, and dependent on external servers. Mocking responses (e.g., with `vi.fn()` or MSW) keeps tests reliable.",
    "optionExplanations": [
      "Incorrect. Node 18+ includes global `fetch()`.",
      "Incorrect. Vitest supports `async/await` tests natively.",
      "Correct. Deterministic, fast, offline tests are essential for CI pipelines.",
      "Incorrect. Mocking only simulates responses; it does not fix backend bugs."
    ]
  },
  {
    "id": "PROD-111",
    "subject": "Production",
    "topic": "Web Security",
    "difficulty": "Medium",
    "type": "Conceptual",
    "question": "What is a Content Security Policy (CSP) header used for in production?",
    "options": [
      "To compress JavaScript bundles with Brotli",
      "To restrict which origins are allowed to load scripts, styles, images, and frames, adding a strong defense-in-depth layer against XSS",
      "To auto-generate a `sitemap.xml` file",
      "To enable hot module replacement in production"
    ],
    "correctAnswer": 1,
    "explanation": "A strict `Content-Security-Policy` header tells the browser to block unauthorized inline scripts or external scripts from unknown domains.",
    "optionExplanations": [
      "Incorrect. Compression uses `Content-Encoding`.",
      "Correct. CSP limits where resources can load and execute from, mitigating XSS impact.",
      "Incorrect. CSP is a security policy header, not an SEO sitemap.",
      "Incorrect. HMR is dev-only."
    ]
  },
  {
    "id": "PROD-112",
    "subject": "Production",
    "topic": "Web Security",
    "difficulty": "Hard",
    "type": "Advanced",
    "question": "What is \"Clickjacking\", and which HTTP response header prevents your site from being embedded inside an attacker’s invisible `<iframe>`?",
    "options": [
      "Clickjacking tricks users into clicking hidden UI inside an `<iframe>`; prevented by `X-Frame-Options: DENY` or CSP `frame-ancestors 'none'`",
      "Clickjacking steals Wi-Fi passwords; prevented by `Cache-Control: no-store`",
      "Clickjacking slows down CSS animations; prevented by `will-change: transform`",
      "Clickjacking disables React hooks; prevented by `StrictMode`"
    ],
    "correctAnswer": 0,
    "explanation": "Setting `Content-Security-Policy: frame-ancestors 'none'` (and `X-Frame-Options: DENY`) stops malicious sites from framing your app to hijack clicks.",
    "optionExplanations": [
      "Correct. `frame-ancestors` / `X-Frame-Options` blocks unauthorized iframe embedding.",
      "Incorrect. `Cache-Control` controls caching, not framing.",
      "Incorrect. `will-change` is a CSS rendering hint.",
      "Incorrect. `StrictMode` is a React dev check."
    ]
  },
  {
    "id": "PROD-113",
    "subject": "Production",
    "topic": "XSS",
    "difficulty": "Hard",
    "type": "Advanced",
    "question": "What is the difference between Stored XSS and Reflected XSS?",
    "options": [
      "There is no difference; both require physical access to the server",
      "Stored XSS only affects Safari; Reflected XSS only affects Chrome",
      "Stored XSS uses CSS; Reflected XSS uses SQL",
      "Stored XSS saves the malicious payload in a database (e.g., a comment) affecting every viewer; Reflected XSS bounces the payload immediately off a URL/request parameter"
    ],
    "correctAnswer": 3,
    "explanation": "Stored (persistent) XSS lives in the backend database and hits every user who views that record, while Reflected XSS requires tricking a victim into clicking a crafted link.",
    "optionExplanations": [
      "Incorrect. Neither requires physical server access.",
      "Incorrect. Both affect all browsers.",
      "Incorrect. Both execute JavaScript in the browser.",
      "Correct. Stored persists in storage/DB; Reflected is echoed directly from the request."
    ]
  },
  {
    "id": "PROD-114",
    "subject": "Production",
    "topic": "CSRF Concepts",
    "difficulty": "Hard",
    "type": "Tricky",
    "question": "If your frontend sends an auth token in the `Authorization: Bearer <token>` header from memory (NOT in a cookie), why is it naturally immune to classic CSRF?",
    "options": [
      "Because `Authorization` headers only work with `GET` requests",
      "Because `Bearer` tokens are invisible to HTTPS",
      "Because browsers never automatically attach custom `Authorization` headers on cross-site requests—JavaScript on the origin must explicitly read and attach it",
      "Because Vercel strips `Authorization` headers automatically"
    ],
    "correctAnswer": 2,
    "explanation": "CSRF exploits automatic credential attachment (cookies, basic auth). A malicious third-party site cannot read your in-memory token or force your app to send a custom `Authorization` header (CORS blocks it too).",
    "optionExplanations": [
      "Incorrect. `Authorization` headers work on all HTTP methods.",
      "Incorrect. Headers are encrypted by HTTPS, not invisible to the app.",
      "Correct. Without automatic browser attachment, a cross-site form/request cannot include the Bearer token.",
      "Incorrect. Vercel passes `Authorization` headers normally."
    ]
  },
  {
    "id": "PROD-115",
    "subject": "Production",
    "topic": "API Security Basics",
    "difficulty": "Hard",
    "type": "Scenario-based",
    "question": "You are building a React + Vite app on Vercel that needs to call a third-party AI API requiring a secret key. How should you architect this safely?",
    "options": [
      "Put `VITE_AI_KEY` in `.env` and call the AI API directly from `App.jsx`",
      "Create a Vercel Serverless Function (`/api/chat`) that holds the secret key in server-side env vars (`process.env.AI_KEY`), and have React call `/api/chat`",
      "Obfuscate the key with `btoa()` in React before calling the AI API",
      "Ask the user to paste your company’s secret key into a prompt"
    ],
    "correctAnswer": 1,
    "explanation": "Any `VITE_*` variable is bundled into public client JS! Proxying through a Vercel Serverless Function (`/api/*`) keeps the secret key strictly on the server.",
    "optionExplanations": [
      "Incorrect. `VITE_` env vars are embedded into the public browser bundle.",
      "Correct. A backend/serverless proxy keeps secret keys off the client completely.",
      "Incorrect. `btoa()` (Base64) is trivial encoding, not security.",
      "Incorrect. Never expose company secret keys to users."
    ]
  },
  {
    "id": "PROD-116",
    "subject": "Production",
    "topic": "Input Validation",
    "difficulty": "Hard",
    "type": "Tricky",
    "question": "Why is an \"allowlist\" (accepting only known-good characters/formats) safer than a \"denylist\" (trying to block `<script>` or `onerror=`)?",
    "options": [
      "Attackers constantly find creative bypasses around denylists (e.g., `<ScRiPt>`, `<img src=x onerror=...>`, HTML entities), whereas allowlists reject anything not explicitly permitted",
      "Denylists are illegal in JavaScript",
      "Allowlists automatically compress JSON payloads",
      "Denylists only work in Firefox"
    ],
    "correctAnswer": 0,
    "explanation": "Blocking specific bad strings is a losing game of whack-a-mole. Defining what is strictly allowed (e.g., only `https:` URLs, or alphanumeric usernames) is far more robust.",
    "optionExplanations": [
      "Correct. Allowlisting is resilient against creative encoding and syntax bypasses.",
      "Incorrect. Denylists are valid code, just weak security.",
      "Incorrect. Allowlists are for validation, not compression.",
      "Incorrect. Validation logic works identically across browsers."
    ]
  },
  {
    "id": "PROD-117",
    "subject": "Production",
    "topic": "Git and GitHub",
    "difficulty": "Hard",
    "type": "Scenario-based",
    "question": "In a team repo, why is `git push --force-with-lease` much safer than `git push --force` after rebasing a shared feature branch?",
    "options": [
      "`--force-with-lease` deploys directly to Vercel production",
      "`--force-with-lease` automatically merges `main` into `dist/`",
      "`--force-with-lease` skips `.gitignore`",
      "`--force-with-lease` aborts the push if someone else pushed new commits to that remote branch since your last fetch, preventing you from overwriting their work"
    ],
    "correctAnswer": 3,
    "explanation": "Plain `--force` blindly overwrites the remote branch. `--force-with-lease` checks that the remote tip matches what you expect before updating.",
    "optionExplanations": [
      "Incorrect. It is a Git safety flag, not a Vercel command.",
      "Incorrect. It has nothing to do with `dist/`.",
      "Incorrect. `.gitignore` still applies normally.",
      "Correct. `--force-with-lease` protects teammates’ commits from being silently wiped out."
    ]
  },
  {
    "id": "PROD-118",
    "subject": "Production",
    "topic": "Testing",
    "difficulty": "Hard",
    "type": "Interview-based",
    "question": "What is a \"flaky test\", and what is the most common cause of flakiness in frontend tests?",
    "options": [
      "A test written in TypeScript instead of JavaScript",
      "A test that checks CSS `border-radius`",
      "A test that sometimes passes and sometimes fails without code changes; commonly caused by arbitrary `setTimeout` waits, async race conditions, or shared mutable state between tests",
      "A test that runs in under 10 milliseconds"
    ],
    "correctAnswer": 2,
    "explanation": "Flaky tests destroy trust in CI. Fix them by awaiting real DOM conditions (`waitFor`, `findBy*`) instead of hardcoded sleeps, and resetting mocks/state in `beforeEach`/`afterEach`.",
    "optionExplanations": [
      "Incorrect. TypeScript does not cause flakiness.",
      "Incorrect. Checking styles is not inherently flaky.",
      "Correct. Hardcoded timeouts, async races, and leaked state between tests cause non-deterministic failures.",
      "Incorrect. Fast tests are desirable, not flaky."
    ]
  },
  {
    "id": "PROD-119",
    "subject": "Production",
    "topic": "Unit Testing",
    "difficulty": "Hard",
    "type": "Code Output",
    "question": "Why is `screen.getByRole(\"button\", { name: /submit/i })` preferred over `container.querySelector(\".btn-primary\")` in React Testing Library?",
    "options": [
      "`querySelector` does not work in Chrome",
      "It queries the DOM the same way users and screen readers find elements, verifying accessibility and staying resilient to CSS class renames",
      "`getByRole` automatically submits the form",
      "`getByRole` is 100x faster because it skips rendering"
    ],
    "correctAnswer": 1,
    "explanation": "Querying by accessible role and name ensures your UI is actually a `<button>` with a clear label, and your test won’t break if you switch from `.btn-primary` to Tailwind classes.",
    "optionExplanations": [
      "Incorrect. `querySelector` works in Chrome and jsdom.",
      "Correct. Role-based queries test accessibility and avoid coupling tests to CSS class names.",
      "Incorrect. `getByRole` only finds the element; `userEvent.click()` clicks it.",
      "Incorrect. `getByRole` still runs on the rendered DOM."
    ]
  },
  {
    "id": "PROD-120",
    "subject": "Production",
    "topic": "Git and GitHub",
    "difficulty": "Hard",
    "type": "Advanced",
    "question": "You need to find which exact commit out of 200 recent commits introduced a subtle production bug. Which Git command automates a binary search through commit history?",
    "options": [
      "`git bisect`",
      "`git cherry-pick`",
      "`git stash pop`",
      "`git reflog`"
    ],
    "correctAnswer": 0,
    "explanation": "`git bisect` checks out the midpoint commit between a known-good and known-bad commit, letting you pinpoint the culprit in ~8 steps instead of 200.",
    "optionExplanations": [
      "Correct. `git bisect` performs a binary search over commits to isolate regressions quickly.",
      "Incorrect. `git cherry-pick` copies a specific commit onto the current branch.",
      "Incorrect. `git stash pop` restores stashed local changes.",
      "Incorrect. `git reflog` shows local HEAD movement history."
    ]
  }
];
