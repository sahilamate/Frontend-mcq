export const part3 = [
  {
    "id": "PROD-061",
    "subject": "Production",
    "topic": "Caching",
    "difficulty": "Easy",
    "type": "Conceptual",
    "question": "Why do production bundlers like Vite add content hashes to filenames (e.g., `index-B7x9k2.js`)?",
    "options": [
      "To hide the programming language from users",
      "To make the file size smaller",
      "Because browsers refuse to load `.js` files shorter than 15 characters",
      "So browsers can cache the file for a long time, and a new filename automatically busts the cache when code changes"
    ],
    "correctAnswer": 3,
    "explanation": "Content hashing lets CDNs and browsers cache JS/CSS aggressively (`max-age=31536000, immutable`). Whenever code changes, the hash changes, so users immediately fetch the new file.",
    "optionExplanations": [
      "Incorrect. Anyone can still view JS in DevTools.",
      "Incorrect. Hashing does not shrink file size.",
      "Incorrect. Browsers have no minimum filename length.",
      "Correct. Content hashes enable safe, long-term caching with automatic cache busting on updates."
    ]
  },
  {
    "id": "PROD-062",
    "subject": "Production",
    "topic": "Accessibility",
    "difficulty": "Easy",
    "type": "Conceptual",
    "question": "Why should an icon-only button (like a trash can icon for Delete) include `aria-label=\"Delete item\"`?",
    "options": [
      "To make the icon render in red",
      "To make the button clickable with a mouse",
      "So screen readers can announce what the button does to visually impaired users",
      "To prevent CSS hover states from firing"
    ],
    "correctAnswer": 2,
    "explanation": "Without visible text, a screen reader only hears \"button\". `aria-label` gives the button an accessible name.",
    "optionExplanations": [
      "Incorrect. `aria-label` has no visual styling effect.",
      "Incorrect. Mouse clicks work without `aria-label`.",
      "Correct. Screen readers rely on `aria-label` when there is no visible text inside a button.",
      "Incorrect. Hover states are unaffected by ARIA attributes."
    ]
  },
  {
    "id": "PROD-063",
    "subject": "Production",
    "topic": "Semantic HTML",
    "difficulty": "Easy",
    "type": "Conceptual",
    "question": "Why is `<button type=\"button\">Submit</button>` better than `<div onclick=\"submit()\">Submit</div>`?",
    "options": [
      "`<div>` tags cannot have `onClick` handlers in React",
      "Native `<button>` automatically supports keyboard focus (`Tab`), `Enter`/`Space` activation, and screen reader button roles",
      "`<button>` automatically sends form data to a database without JavaScript",
      "`<div>` tags are deprecated in HTML5"
    ],
    "correctAnswer": 1,
    "explanation": "Using native semantic elements gives you built-in keyboard navigation, focus rings, and assistive technology support for free.",
    "optionExplanations": [
      "Incorrect. `<div>` can have `onClick`, but it lacks keyboard and screen-reader support by default.",
      "Correct. Native `<button>` provides keyboard accessibility and semantics out of the box.",
      "Incorrect. Only `type=\"submit\"` inside a `<form>` submits a form.",
      "Incorrect. `<div>` is valid for layout grouping, just not as a replacement for buttons."
    ]
  },
  {
    "id": "PROD-064",
    "subject": "Production",
    "topic": "SEO",
    "difficulty": "Easy",
    "type": "Conceptual",
    "question": "Which HTML tags in `<head>` are most important for how a page appears in Google search results?",
    "options": [
      "`<title>` and `<meta name=\"description\" ... />`",
      "`<script>` and `<style>`",
      "`<canvas>` and `<svg>`",
      "`<header>` and `<footer>`"
    ],
    "correctAnswer": 0,
    "explanation": "Search engines use `<title>` as the clickable headline and `<meta name=\"description\">` as the summary snippet in search results.",
    "optionExplanations": [
      "Correct. Unique, descriptive `<title>` and meta description tags directly shape search snippets.",
      "Incorrect. `<script>` and `<style>` are for code and styling, not search snippets.",
      "Incorrect. `<canvas>` and `<svg>` are body graphics elements.",
      "Incorrect. `<header>` and `<footer>` belong in `<body>`, not `<head>`."
    ]
  },
  {
    "id": "PROD-065",
    "subject": "Production",
    "topic": "Responsive Design",
    "difficulty": "Easy",
    "type": "Conceptual",
    "question": "What does the `<meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\" />` tag do on mobile devices?",
    "options": [
      "Blocks desktop users from viewing the site",
      "Automatically converts CSS Grid into Flexbox",
      "Forces the phone into landscape orientation",
      "Tells the mobile browser to match the page width to the device’s actual screen width instead of zooming out a 980px desktop view"
    ],
    "correctAnswer": 3,
    "explanation": "Without the viewport meta tag, mobile browsers pretend to be a wide ~980px desktop screen and shrink your text tiny.",
    "optionExplanations": [
      "Incorrect. Desktop browsers ignore mobile scaling and render normally.",
      "Incorrect. It does not alter CSS layout modes.",
      "Incorrect. It does not lock screen orientation.",
      "Correct. `width=device-width` makes responsive CSS media queries work accurately on mobile."
    ]
  },
  {
    "id": "PROD-066",
    "subject": "Production",
    "topic": "Cross-Browser Compatibility",
    "difficulty": "Easy",
    "type": "Conceptual",
    "question": "Which website helps frontend developers check if a CSS or JS feature is supported in Chrome, Safari, Firefox, and Edge?",
    "options": [
      "NPM Trends",
      "Lorem Ipsum",
      "Can I Use (caniuse.com)",
      "JSONLint"
    ],
    "correctAnswer": 2,
    "explanation": "caniuse.com (and MDN compatibility tables) shows exact browser version support and required prefixes for web platform features.",
    "optionExplanations": [
      "Incorrect. NPM Trends compares npm package download stats.",
      "Incorrect. Lorem Ipsum generates placeholder text.",
      "Correct. Can I Use is the standard reference for browser support tables.",
      "Incorrect. JSONLint validates JSON syntax."
    ]
  },
  {
    "id": "PROD-067",
    "subject": "Production",
    "topic": "Error Handling",
    "difficulty": "Easy",
    "type": "Conceptual",
    "question": "Why should a production app show a friendly fallback message (e.g., \"Could not load profile. Retry\") when an API call fails, instead of leaving a blank screen?",
    "options": [
      "Because browsers crash if `fetch()` rejects without a UI message",
      "So users understand what happened and have a clear way to recover without confusion",
      "To hide all network requests from the Network tab",
      "So the app can skip HTTPS validation"
    ],
    "correctAnswer": 1,
    "explanation": "Graceful error states build user trust and give users an actionable retry path when networks flake out.",
    "optionExplanations": [
      "Incorrect. An unhandled rejection logs a console error, it does not crash the browser.",
      "Correct. Clear error feedback and a retry button keep the experience usable during failures.",
      "Incorrect. Network tab still records failed requests.",
      "Incorrect. UI error messages do not bypass HTTPS."
    ]
  },
  {
    "id": "PROD-068",
    "subject": "Production",
    "topic": "Form Validation",
    "difficulty": "Easy",
    "type": "Conceptual",
    "question": "Why is client-side form validation (in React/HTML) NOT enough on its own for security?",
    "options": [
      "Users or attackers can bypass frontend validation using DevTools or direct `curl`/API requests, so the server must always validate too",
      "HTML `required` attributes delete user input on submit",
      "Client-side validation only runs on Safari",
      "JavaScript cannot check email formats"
    ],
    "correctAnswer": 0,
    "explanation": "Frontend validation improves UX with instant feedback, while backend validation enforces data integrity and security.",
    "optionExplanations": [
      "Correct. Anything running in the user’s browser can be bypassed, so server-side validation is mandatory.",
      "Incorrect. `required` prevents submission until filled; it does not delete input.",
      "Incorrect. Client-side validation runs in all browsers.",
      "Incorrect. JS can validate email formats for UX."
    ]
  },
  {
    "id": "PROD-069",
    "subject": "Production",
    "topic": "Caching",
    "difficulty": "Medium",
    "type": "Interview-based",
    "question": "Why should `index.html` NEVER be cached with `Cache-Control: max-age=31536000, immutable` on Vercel/CDN?",
    "options": [
      "Vercel charges extra for caching HTML files",
      "HTML files cannot be compressed with Gzip",
      "Browsers refuse to parse cached HTML files",
      "`index.html` points to the hashed JS/CSS filenames; if `index.html` is cached for a year, users won’t receive new deployments"
    ],
    "correctAnswer": 3,
    "explanation": "Hashed assets (`app-xyz.js`) can be cached forever, but `index.html` has a fixed URL and must revalidate (`no-cache` or `max-age=0, must-revalidate`) so users always get the latest asset manifest.",
    "optionExplanations": [
      "Incorrect. This is about deployment freshness, not billing.",
      "Incorrect. HTML compresses very well with Gzip/Brotli.",
      "Incorrect. Browsers parse cached HTML normally.",
      "Correct. `index.html` is the entry point that references new hashed bundles; caching it long-term traps users on old versions."
    ]
  },
  {
    "id": "PROD-070",
    "subject": "Production",
    "topic": "Accessibility",
    "difficulty": "Medium",
    "type": "Debugging",
    "question": "A developer removes the browser’s default focus ring using `*:focus { outline: none; }` without adding any replacement style. What accessibility bug does this create?",
    "options": [
      "Images fail to load on mobile Safari",
      "Mouse clicks stop working on links",
      "Keyboard-only users can no longer see which button, link, or input is currently focused",
      "The page becomes invisible to search engines"
    ],
    "correctAnswer": 2,
    "explanation": "Keyboard users rely on visible focus indicators to navigate. If you customize the outline, use `:focus-visible` to provide a clear, high-contrast focus ring.",
    "optionExplanations": [
      "Incorrect. `outline: none` does not affect image loading.",
      "Incorrect. Mouse clicks still fire.",
      "Correct. Removing focus outlines without a `:focus-visible` alternative breaks keyboard navigation.",
      "Incorrect. Search crawlers do not fail due to focus CSS."
    ]
  },
  {
    "id": "PROD-071",
    "subject": "Production",
    "topic": "Semantic HTML",
    "difficulty": "Medium",
    "type": "Scenario-based",
    "question": "How should you structure headings (`<h1>` to `<h6>`) on a page for good accessibility and SEO?",
    "options": [
      "Use `<h4>` for the main title because it looks cleaner, and `<h1>` in the footer",
      "Use one main `<h1>` for the page title and follow a logical hierarchy (`<h2>` -> `<h3>`) without skipping levels just for font size",
      "Put every paragraph inside an `<h2>` tag",
      "Avoid heading tags completely and use `<div class=\"big-text\">`"
    ],
    "correctAnswer": 1,
    "explanation": "Screen reader users often jump between headings to scan a page. A logical heading hierarchy communicates document structure, while CSS controls visual size.",
    "optionExplanations": [
      "Incorrect. Out-of-order headings confuse screen reader navigation.",
      "Correct. Semantic heading levels represent outline structure, not font size.",
      "Incorrect. Paragraphs belong in `<p>`, not `<h2>`.",
      "Incorrect. `<div class=\"big-text\">` has no heading semantics for assistive tech or SEO."
    ]
  },
  {
    "id": "PROD-072",
    "subject": "Production",
    "topic": "SEO",
    "difficulty": "Medium",
    "type": "Scenario-based",
    "question": "Why do client-side rendered (CSR) React SPAs sometimes struggle with link previews on WhatsApp/Twitter or SEO if not configured carefully?",
    "options": [
      "Social media crawlers and some bots often read the initial empty `<div id=\"root\"></div>` HTML without executing JavaScript to wait for React",
      "React blocks all search engine bots by default",
      "Google refuses to index sites built with Vite",
      "SPAs cannot have `<title>` tags"
    ],
    "correctAnswer": 0,
    "explanation": "Social scrapers (Open Graph `og:title`, `og:image`) usually do not run JS. For dynamic SEO/previews, teams use SSR/SSG (e.g., Next.js) or pre-rendering/edge metadata.",
    "optionExplanations": [
      "Correct. Bots that don’t execute JS only see the static `index.html` shell.",
      "Incorrect. React has no built-in bot blocker.",
      "Incorrect. Google indexes Vite SPAs, though CSR can delay or complicate dynamic meta tags.",
      "Incorrect. SPAs can have `<title>` tags and update `document.title`."
    ]
  },
  {
    "id": "PROD-073",
    "subject": "Production",
    "topic": "Responsive Design",
    "difficulty": "Medium",
    "type": "Code Output",
    "question": "What does `grid-template-columns: repeat(auto-fit, minmax(250px, 1fr))` achieve without needing media queries?",
    "code": ".card-grid {\n  display: grid;\n  gap: 1rem;\n  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));\n}",
    "options": [
      "It forces every card to be exactly 1px tall",
      "It locks the grid to 250 columns on every screen",
      "It hides cards on screens narrower than 250px",
      "It automatically wraps cards into as many columns as fit (each at least 250px wide) and stretches them evenly across the row"
    ],
    "correctAnswer": 3,
    "explanation": "`auto-fit` + `minmax(250px, 1fr)` is one of the cleanest modern CSS Grid patterns for responsive card layouts.",
    "optionExplanations": [
      "Incorrect. `1fr` applies to column width, not row height.",
      "Incorrect. 250px is the minimum column width, not the column count.",
      "Incorrect. Cards remain visible and stack into 1 column.",
      "Correct. Columns adapt fluidly from 1 column on mobile to multiple columns on desktop."
    ]
  },
  {
    "id": "PROD-074",
    "subject": "Production",
    "topic": "Cross-Browser Compatibility",
    "difficulty": "Medium",
    "type": "Scenario-based",
    "question": "What does `Autoprefixer` (often used with PostCSS in Vite builds) do automatically?",
    "options": [
      "Prefixes every JavaScript variable with `var_`",
      "Adds `https://` to all relative URLs",
      "Adds vendor prefixes like `-webkit-` to modern CSS properties based on your `browserslist` target",
      "Translates English text into Spanish"
    ],
    "correctAnswer": 2,
    "explanation": "Autoprefixer reads `browserslist` and adds necessary vendor prefixes (e.g., `-webkit-backdrop-filter` for Safari) so you can write standard CSS.",
    "optionExplanations": [
      "Incorrect. It does not touch JavaScript variables.",
      "Incorrect. It only transforms CSS vendor prefixes.",
      "Correct. Autoprefixer automates vendor prefixing for older or quirky browser engines.",
      "Incorrect. It does not translate human languages."
    ]
  },
  {
    "id": "PROD-075",
    "subject": "Production",
    "topic": "Error Handling",
    "difficulty": "Medium",
    "type": "Code Output",
    "question": "Why does this `fetchUser` function still fail to catch a `404 Not Found` or `500 Server Error` inside the `catch` block?",
    "code": "async function fetchUser(id) {\n  try {\n    const res = await fetch(`/api/users/${id}`);\n    return await res.json();\n  } catch (err) {\n    console.error('Failed:', err);\n  }\n}",
    "options": [
      "`try/catch` does not work with `async/await`",
      "`fetch()` only rejects on network failures; HTTP 404/500 responses still resolve normally, so you must check `if (!res.ok) throw new Error(...)`",
      "`res.json()` automatically redirects to `/404`",
      "Template literals cannot be used inside `fetch()`"
    ],
    "correctAnswer": 1,
    "explanation": "A classic JavaScript gotcha: `fetch()` treats HTTP 404 and 500 as resolved promises. Always check `res.ok` before parsing or using the response.",
    "optionExplanations": [
      "Incorrect. `try/catch` works great with `async/await` for rejected promises.",
      "Correct. Checking `if (!res.ok)` is essential to catch HTTP error status codes.",
      "Incorrect. `res.json()` does not redirect.",
      "Incorrect. Template literals are completely valid in `fetch()`."
    ]
  },
  {
    "id": "PROD-076",
    "subject": "Production",
    "topic": "Error Handling",
    "difficulty": "Medium",
    "type": "Scenario-based",
    "question": "In React, if a component throws a JavaScript error during rendering (e.g., `user.profile.name` when `profile` is `undefined`), what happens without an Error Boundary?",
    "options": [
      "The entire React component tree unmounts, leaving the user with a blank white screen",
      "Only the broken `<span>` disappears while everything else keeps working",
      "React automatically retries the render 10 times and fixes the bug",
      "Vercel restarts the user’s browser"
    ],
    "correctAnswer": 0,
    "explanation": "Uncaught render errors crash the whole React tree. Wrapping routes or major sections in a React Error Boundary catches the crash and displays a safe fallback UI.",
    "optionExplanations": [
      "Correct. Error Boundaries prevent a single component crash from white-screening the whole app.",
      "Incorrect. Uncaught render errors unmount the entire React root.",
      "Incorrect. React does not auto-fix runtime TypeErrors.",
      "Incorrect. Vercel cannot restart a user’s browser."
    ]
  },
  {
    "id": "PROD-077",
    "subject": "Production",
    "topic": "Form Validation",
    "difficulty": "Medium",
    "type": "Scenario-based",
    "question": "When should you show inline validation errors on a form for the best user experience?",
    "options": [
      "Before the user has even typed a single character, on initial page load",
      "By using `window.alert()` for every single invalid character",
      "Only inside `console.warn()`",
      "On blur (when the user leaves a field) or on submit, and clear the error as soon as they fix it"
    ],
    "correctAnswer": 3,
    "explanation": "Showing red errors before the user finishes typing feels punishing. Validating on blur/submit and clearing errors on valid input feels natural and helpful.",
    "optionExplanations": [
      "Incorrect. Showing errors on an untouched form frustrates users.",
      "Incorrect. `window.alert()` blocks the UI and ruins the experience.",
      "Incorrect. Users cannot see `console.warn()`.",
      "Correct. \"Reward early, validate late\" (on blur/submit, clear on fix) is the gold standard for form UX."
    ]
  },
  {
    "id": "PROD-078",
    "subject": "Production",
    "topic": "Accessibility",
    "difficulty": "Medium",
    "type": "Scenario-based",
    "question": "You build a custom dropdown or modal in React. Why is trapping focus inside an open modal important?",
    "options": [
      "To prevent CSS `z-index` from working",
      "So the modal cannot be closed by anyone",
      "So keyboard users pressing `Tab` stay inside the modal instead of tabbing into hidden background links behind the backdrop",
      "To disable screen readers while the modal is open"
    ],
    "correctAnswer": 2,
    "explanation": "Focus trapping (plus closing on `Escape` and restoring focus on close) ensures keyboard and screen-reader users don’t get lost behind the modal overlay.",
    "optionExplanations": [
      "Incorrect. Focus trapping has nothing to do with breaking `z-index`.",
      "Incorrect. Users should always be able to close a modal via `Escape` or a close button.",
      "Correct. Keeping `Tab` focus inside the modal prevents users from interacting with obscured background elements.",
      "Incorrect. Screen readers must still read the modal content."
    ]
  },
  {
    "id": "PROD-079",
    "subject": "Production",
    "topic": "SEO",
    "difficulty": "Medium",
    "type": "Conceptual",
    "question": "What is the purpose of `robots.txt` and `sitemap.xml` in a production web app’s `public/` folder?",
    "options": [
      "`robots.txt` blocks human users from logging in",
      "`robots.txt` tells search crawlers which routes to crawl or ignore; `sitemap.xml` lists all important URLs to help search engines discover them",
      "`sitemap.xml` stores the React Router configuration for Vite",
      "Both files are required for `fetch()` to work"
    ],
    "correctAnswer": 1,
    "explanation": "Search engine bots check `/robots.txt` for crawling rules and `/sitemap.xml` for a structured list of indexable pages.",
    "optionExplanations": [
      "Incorrect. `robots.txt` is advisory for bots, not authentication for humans.",
      "Correct. They guide search engine crawlers on what to index and where pages live.",
      "Incorrect. React Router does not read `sitemap.xml`.",
      "Incorrect. `fetch()` does not depend on either file."
    ]
  },
  {
    "id": "PROD-080",
    "subject": "Production",
    "topic": "Responsive Design",
    "difficulty": "Medium",
    "type": "Interview-based",
    "question": "What does \"mobile-first CSS\" mean?",
    "options": [
      "Writing base styles for small mobile screens first, then layering `@media (min-width: ...)` rules for tablets and desktops",
      "Refusing to support desktop screens wider than 768px",
      "Writing `@media (max-width: ...)` for every element",
      "Using inline `style={{}}` attributes in React"
    ],
    "correctAnswer": 0,
    "explanation": "Mobile-first starts with the simpler single-column mobile layout as default and progressively enhances layout complexity with `min-width` media queries.",
    "optionExplanations": [
      "Correct. Mobile-first uses `min-width` media queries to scale up cleanly.",
      "Incorrect. Mobile-first supports all screen sizes; it just starts from mobile as the baseline.",
      "Incorrect. `max-width` everywhere is desktop-first.",
      "Incorrect. Inline styles do not even support media queries."
    ]
  },
  {
    "id": "PROD-081",
    "subject": "Production",
    "topic": "Caching",
    "difficulty": "Medium",
    "type": "Conceptual",
    "question": "What does the `stale-while-revalidate` caching strategy (used by CDNs and libraries like React Query / SWR) mean?",
    "options": [
      "Only show data if the user is offline",
      "Delete the cache every 5 milliseconds",
      "Never cache anything on the client",
      "Serve cached data immediately for instant UI, while silently fetching fresh data in the background to update the cache"
    ],
    "correctAnswer": 3,
    "explanation": "`stale-while-revalidate` gives users instant perceived speed from cache while keeping data fresh in the background.",
    "optionExplanations": [
      "Incorrect. It works online to make repeat views feel instant.",
      "Incorrect. Deleting every 5ms would defeat caching.",
      "Incorrect. It actively uses a cache.",
      "Correct. Instant cached response + background refresh = fast and up-to-date UX."
    ]
  },
  {
    "id": "PROD-082",
    "subject": "Production",
    "topic": "Caching",
    "difficulty": "Hard",
    "type": "Advanced",
    "question": "A browser receives `ETag: \"abc123\"` on an API response. On the next request, the browser sends `If-None-Match: \"abc123\"` and the server replies `304 Not Modified`. What happened?",
    "options": [
      "The browser’s cache was permanently deleted",
      "The server crashed and returned an empty error",
      "The resource did not change, so the server sent no response body and told the browser to reuse its cached copy, saving bandwidth",
      "The API key expired and the user was logged out"
    ],
    "correctAnswer": 2,
    "explanation": "ETag conditional requests let the browser verify cache freshness without re-downloading unchanged JSON or assets.",
    "optionExplanations": [
      "Incorrect. It tells the browser to keep using the cached version.",
      "Incorrect. `304` is a normal, successful cache-validation status, not a crash.",
      "Correct. `304 Not Modified` confirms the cached version is still current without transferring the payload again.",
      "Incorrect. Expired auth returns `401 Unauthorized`, not `304`."
    ]
  },
  {
    "id": "PROD-083",
    "subject": "Production",
    "topic": "Accessibility",
    "difficulty": "Hard",
    "type": "Tricky",
    "question": "In a React SPA, when a user clicks a navigation link and the route changes from `/home` to `/pricing`, why can screen reader users miss that the page changed?",
    "options": [
      "Screen readers cannot read React JSX",
      "Because there is no full browser page reload, focus stays on the old link or disappears unless you manage focus (e.g., focus the new `<h1>` or update `document.title`)",
      "React Router automatically mutes screen readers",
      "`<Link>` tags are invisible to assistive technology"
    ],
    "correctAnswer": 1,
    "explanation": "In an SPA, route transitions happen in JavaScript. Updating `document.title` and moving focus or announcing the new heading via an `aria-live` region keeps navigation accessible.",
    "optionExplanations": [
      "Incorrect. JSX compiles to standard DOM nodes that screen readers read fine.",
      "Correct. Managing `document.title` and route focus bridges the SPA accessibility gap.",
      "Incorrect. React Router does not mute screen readers.",
      "Incorrect. `<Link>` renders a standard `<a>` tag."
    ]
  },
  {
    "id": "PROD-084",
    "subject": "Production",
    "topic": "Semantic HTML",
    "difficulty": "Hard",
    "type": "Advanced",
    "question": "When should you use `aria-live=\"polite\"` in a production React app?",
    "options": [
      "For dynamic status updates like toast notifications (\"Item added to cart\") or search result counts so screen readers announce them without interrupting",
      "On every `<div>` in the entire application",
      "To make CSS animations run at 120 FPS",
      "On `<input type=\"password\">` fields"
    ],
    "correctAnswer": 0,
    "explanation": "`aria-live=\"polite\"` tells assistive technology to announce DOM text changes when the user finishes their current action.",
    "optionExplanations": [
      "Correct. Live regions make dynamic async feedback (toasts, form status) accessible.",
      "Incorrect. Putting `aria-live` everywhere creates chaotic, noisy announcements.",
      "Incorrect. ARIA attributes do not affect CSS frame rates.",
      "Incorrect. Password inputs should not announce typed characters."
    ]
  },
  {
    "id": "PROD-085",
    "subject": "Production",
    "topic": "SEO",
    "difficulty": "Hard",
    "type": "Advanced",
    "question": "Your site is accessible at both `https://example.com/shoes?sort=price` and `https://example.com/shoes?utm_source=twitter`. What tag prevents search engines from treating them as duplicate pages?",
    "options": [
      "`<script type=\"application/canonical\">`",
      "`<meta name=\"viewport\" content=\"canonical\" />`",
      "`<a rel=\"noopener\" href=\"https://example.com/shoes\">`",
      "`<link rel=\"canonical\" href=\"https://example.com/shoes\" />`"
    ],
    "correctAnswer": 3,
    "explanation": "A canonical `<link>` tag tells search engines which URL is the authoritative primary version, consolidating SEO ranking signals.",
    "optionExplanations": [
      "Incorrect. There is no `application/canonical` script type.",
      "Incorrect. `viewport` controls mobile scaling, not canonical URLs.",
      "Incorrect. `noopener` is a security attribute for `target=\"_blank\"` links.",
      "Correct. `rel=\"canonical\"` prevents duplicate-content penalties from query parameters."
    ]
  },
  {
    "id": "PROD-086",
    "subject": "Production",
    "topic": "Responsive Design",
    "difficulty": "Hard",
    "type": "Tricky",
    "question": "On iOS Safari, why does `height: 100vh` on a full-screen hero sometimes cause content at the bottom to be hidden behind the browser’s address bar, and what modern unit fixes it?",
    "options": [
      "`100vh` is measured in inches on iOS",
      "iOS Safari does not support `height` in CSS",
      "`100vh` equals the largest possible viewport height ignoring dynamic browser toolbars; `100dvh` (dynamic viewport height) adjusts as toolbars show/hide",
      "You must use `height: 100em` instead"
    ],
    "correctAnswer": 2,
    "explanation": "Modern CSS viewport units like `dvh` (`100dvh`) and `svh` (`100svh`) account for mobile browser address bars that expand and collapse.",
    "optionExplanations": [
      "Incorrect. `vh` is 1% of viewport height, not inches.",
      "Incorrect. Safari supports `height` normally.",
      "Correct. `100dvh` / `100svh` solves the classic mobile Safari `100vh` clipping bug.",
      "Incorrect. `em` is relative to font size, not viewport height."
    ]
  },
  {
    "id": "PROD-087",
    "subject": "Production",
    "topic": "Cross-Browser Compatibility",
    "difficulty": "Hard",
    "type": "Debugging",
    "question": "A date string `\"2026-05-01 14:30:00\"` works with `new Date(...)` in Chrome, but returns `Invalid Date` in Safari. Why?",
    "options": [
      "Safari does not have a `Date` constructor",
      "Safari strictly follows ISO-8601 (`\"2026-05-01T14:30:00\"` with a `T` separator), whereas Chrome is permissive with space-separated dates",
      "Safari only supports dates before the year 2020",
      "JavaScript `Date` requires `window.safariDate` on macOS"
    ],
    "correctAnswer": 1,
    "explanation": "Non-standard date strings behave inconsistently across JS engines. Always use strict ISO-8601 (`YYYY-MM-DDTHH:mm:ssZ`) or a library like `date-fns`/`dayjs`.",
    "optionExplanations": [
      "Incorrect. Safari supports standard `Date`.",
      "Correct. Replacing the space with `T` (strict ISO-8601) fixes Safari `Invalid Date` bugs.",
      "Incorrect. Safari handles all modern years.",
      "Incorrect. There is no `window.safariDate`."
    ]
  },
  {
    "id": "PROD-088",
    "subject": "Production",
    "topic": "Error Handling",
    "difficulty": "Hard",
    "type": "Advanced",
    "question": "In a React `useEffect` that fetches data when `userId` changes, how do you prevent an older slow request from overwriting the UI after `userId` has already changed to a new user?",
    "options": [
      "Use `AbortController` in the `useEffect` cleanup function to cancel the previous `fetch`, or ignore stale responses with a cleanup flag",
      "Wrap `fetch` in `setTimeout(..., 5000)`",
      "Remove the `useEffect` dependency array",
      "Store `userId` in `localStorage`"
    ],
    "correctAnswer": 0,
    "explanation": "Rapidly switching tabs or IDs can cause race conditions where an earlier slow response arrives last. `AbortController.abort()` in cleanup cancels stale requests cleanly.",
    "optionExplanations": [
      "Correct. Aborting or ignoring stale requests in `useEffect` cleanup prevents race-condition bugs.",
      "Incorrect. Adding a 5-second delay just slows down the app.",
      "Incorrect. Removing the dependency array breaks re-fetching when `userId` changes.",
      "Incorrect. `localStorage` does not prevent async race conditions."
    ]
  },
  {
    "id": "PROD-089",
    "subject": "Production",
    "topic": "Form Validation",
    "difficulty": "Hard",
    "type": "Advanced",
    "question": "Why do production teams pair `React Hook Form` with a schema validator like `Zod`?",
    "options": [
      "It encrypts form submissions without HTTPS",
      "It automatically creates a PostgreSQL database on Vercel",
      "It removes the need for `<form>` tags in HTML",
      "It keeps form inputs mostly uncontrolled (fewer re-renders on every keystroke) while validating all fields against one reusable, type-safe schema"
    ],
    "correctAnswer": 3,
    "explanation": "React Hook Form avoids unnecessary re-renders on large forms, and Zod lets you define clean validation rules that can even be shared with the backend.",
    "optionExplanations": [
      "Incorrect. HTTPS handles transport encryption.",
      "Incorrect. Neither tool creates databases.",
      "Incorrect. You still use standard `<form>` elements for accessibility and submit handling.",
      "Correct. Uncontrolled refs + declarative schema validation give great performance and clean validation."
    ]
  },
  {
    "id": "PROD-090",
    "subject": "Production",
    "topic": "Accessibility",
    "difficulty": "Hard",
    "type": "Interview-based",
    "question": "What is the WCAG AA minimum color contrast ratio required for normal-sized body text against its background?",
    "options": [
      "2.0 : 1",
      "1.2 : 1",
      "4.5 : 1",
      "10.0 : 1"
    ],
    "correctAnswer": 2,
    "explanation": "WCAG 2.1 Level AA requires at least `4.5:1` contrast for normal text (and `3:1` for large text/UI components) so users with low vision or bright-screen glare can read comfortably.",
    "optionExplanations": [
      "Incorrect. `2.0:1` fails both AA and AAA standards.",
      "Incorrect. `1.2:1` is nearly unreadable.",
      "Correct. `4.5:1` is the standard WCAG AA contrast ratio for normal text.",
      "Incorrect. `10.0:1` is stricter than even WCAG AAA (`7:1`)."
    ]
  }
];
