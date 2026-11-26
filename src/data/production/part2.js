export const part2 = [
  {
    "id": "PROD-031",
    "subject": "Production",
    "topic": "Performance Optimization",
    "difficulty": "Easy",
    "type": "Conceptual",
    "question": "Why does frontend performance matter directly for production websites?",
    "options": [
      "Slow websites are automatically deleted by DNS servers",
      "Faster pages improve user experience, conversion rates, and search engine rankings",
      "Performance optimization disables JavaScript in the browser",
      "Fast websites do not need HTTPS certificates"
    ],
    "correctAnswer": 1,
    "explanation": "Users leave slow sites quickly, and Google uses page speed (Core Web Vitals) as a ranking signal.",
    "optionExplanations": [
      "Incorrect. DNS servers do not delete slow websites.",
      "Correct. Speed directly impacts bounce rates, conversions, and SEO.",
      "Incorrect. Optimization makes JavaScript leaner and faster, not disabled.",
      "Incorrect. HTTPS is always required for security regardless of speed."
    ]
  },
  {
    "id": "PROD-032",
    "subject": "Production",
    "topic": "Lazy Loading",
    "difficulty": "Easy",
    "type": "Conceptual",
    "question": "What does `loading=\"lazy\"` on an `<img>` tag do?",
    "options": [
      "Delays downloading the image until it is near the user’s visible viewport",
      "Reduces the image resolution to 50%",
      "Converts PNG files into SVG files automatically",
      "Prevents the image from ever loading on mobile devices"
    ],
    "correctAnswer": 0,
    "explanation": "Native browser lazy loading defers off-screen images until the user scrolls close to them, saving initial bandwidth and speeding up first load.",
    "optionExplanations": [
      "Correct. Off-screen images wait until the user scrolls near them.",
      "Incorrect. It changes when the image loads, not its resolution.",
      "Incorrect. It does not convert file formats.",
      "Incorrect. The image still loads on mobile once scrolled near the viewport."
    ]
  },
  {
    "id": "PROD-033",
    "subject": "Production",
    "topic": "Code Splitting",
    "difficulty": "Easy",
    "type": "Conceptual",
    "question": "What is \"code splitting\" in a modern React + Vite application?",
    "options": [
      "Removing all comments from `index.html`",
      "Writing HTML and CSS in separate Git repositories",
      "Splitting every React component into 10 different npm packages",
      "Dividing a large JavaScript bundle into smaller chunks loaded only when needed"
    ],
    "correctAnswer": 3,
    "explanation": "Code splitting breaks one huge `bundle.js` into smaller route or feature chunks so users only download the code needed for the current page.",
    "optionExplanations": [
      "Incorrect. Removing comments is part of minification, not code splitting.",
      "Incorrect. Code splitting is about JS output chunks, not separate repos.",
      "Incorrect. You do not need separate npm packages for code splitting.",
      "Correct. Smaller on-demand chunks drastically reduce initial JavaScript download and parse time."
    ]
  },
  {
    "id": "PROD-034",
    "subject": "Production",
    "topic": "Bundle Optimization",
    "difficulty": "Easy",
    "type": "Conceptual",
    "question": "What is \"tree shaking\" during a production build?",
    "options": [
      "Encrypting all JavaScript variable names with AES-256",
      "Sorting CSS classes alphabetically",
      "Automatically removing unused exported code from the final bundle",
      "Deleting `node_modules` after deployment"
    ],
    "correctAnswer": 2,
    "explanation": "Tree shaking analyzes ES module `import`/`export` statements and drops functions or utilities that are never imported anywhere in your app.",
    "optionExplanations": [
      "Incorrect. Tree shaking is dead-code elimination, not encryption.",
      "Incorrect. CSS sorting is unrelated to tree shaking.",
      "Correct. Unused exports are \"shaken off\" to keep the production bundle small.",
      "Incorrect. Tree shaking happens inside the bundler (Rollup/Vite), not by deleting `node_modules`."
    ]
  },
  {
    "id": "PROD-035",
    "subject": "Production",
    "topic": "Lighthouse",
    "difficulty": "Easy",
    "type": "Conceptual",
    "question": "Which built-in Chrome DevTools tool audits a page for Performance, Accessibility, Best Practices, and SEO?",
    "options": [
      "Elements Inspector",
      "Lighthouse",
      "Application Storage",
      "Memory Heap Snapshot"
    ],
    "correctAnswer": 1,
    "explanation": "Google Lighthouse generates a 0–100 score report across Performance, Accessibility, Best Practices, and SEO with actionable fix suggestions.",
    "optionExplanations": [
      "Incorrect. Elements Inspector lets you view and edit live DOM and CSS.",
      "Correct. Lighthouse runs automated audits and scores those exact categories.",
      "Incorrect. Application Storage inspects cookies, localStorage, and caches.",
      "Incorrect. Memory Heap Snapshot is for finding JS memory leaks."
    ]
  },
  {
    "id": "PROD-036",
    "subject": "Production",
    "topic": "Core Web Vitals",
    "difficulty": "Easy",
    "type": "Interview-based",
    "question": "What does LCP (Largest Contentful Paint) measure?",
    "options": [
      "How long it takes for the largest visible image or text block in the viewport to render",
      "How much visual layout shifts unexpectedly during loading",
      "How many JavaScript errors occurred in the console",
      "The total size of all CSS files in kilobytes"
    ],
    "correctAnswer": 0,
    "explanation": "LCP measures perceived loading speed—specifically when the main hero image or headline becomes visible to the user (good target: under 2.5 seconds).",
    "optionExplanations": [
      "Correct. LCP tracks when the largest above-the-fold content element finishes painting.",
      "Incorrect. Unexpected layout movement is measured by CLS (Cumulative Layout Shift).",
      "Incorrect. Console errors are not measured by LCP.",
      "Incorrect. LCP is a timing metric in seconds, not a file size."
    ]
  },
  {
    "id": "PROD-037",
    "subject": "Production",
    "topic": "Network Optimization",
    "difficulty": "Easy",
    "type": "Conceptual",
    "question": "Why do production servers like Vercel compress text assets (HTML, CSS, JS) with Gzip or Brotli?",
    "options": [
      "To increase image resolution on Retina screens",
      "To convert JavaScript into WebAssembly",
      "To prevent users from opening Browser DevTools",
      "To reduce file transfer size over the network so pages download faster"
    ],
    "correctAnswer": 3,
    "explanation": "Gzip and Brotli shrink text-based bundles by 60–80% during transfer, and the browser decompresses them automatically.",
    "optionExplanations": [
      "Incorrect. Brotli/Gzip compress text responses, not image resolution.",
      "Incorrect. Compression does not change JS into WebAssembly.",
      "Incorrect. DevTools still displays decompressed source normally.",
      "Correct. Smaller compressed payloads mean much faster downloads, especially on mobile networks."
    ]
  },
  {
    "id": "PROD-038",
    "subject": "Production",
    "topic": "Image Optimization",
    "difficulty": "Easy",
    "type": "Conceptual",
    "question": "Why are modern formats like WebP and AVIF preferred over JPEG and PNG for web photos?",
    "options": [
      "Only WebP and AVIF support clickable links",
      "JPEG and PNG are banned in React 18",
      "They deliver similar visual quality at much smaller file sizes",
      "WebP and AVIF require no `alt` attribute"
    ],
    "correctAnswer": 2,
    "explanation": "WebP and AVIF use modern compression algorithms that often cut image file sizes by 30–50% compared to JPEG/PNG without noticeable quality loss.",
    "optionExplanations": [
      "Incorrect. Any image can be wrapped in an `<a>` tag.",
      "Incorrect. JPEG and PNG still work everywhere in React.",
      "Correct. Smaller file sizes directly improve LCP and reduce bandwidth usage.",
      "Incorrect. All meaningful images still need `alt` text for accessibility."
    ]
  },
  {
    "id": "PROD-039",
    "subject": "Production",
    "topic": "Performance Optimization",
    "difficulty": "Medium",
    "type": "Scenario-based",
    "question": "A search input triggers an API call on every single keystroke, causing lag and wasted server requests. What technique fixes this?",
    "options": [
      "Throttling the CSS transitions",
      "Debouncing the search handler (e.g., waiting 300ms after the user stops typing)",
      "Moving the search input into `<footer>`",
      "Using `JSON.parse()` on every keystroke"
    ],
    "correctAnswer": 1,
    "explanation": "Debouncing delays the API call until the user pauses typing for a short window (e.g., 300ms), cutting unnecessary network requests.",
    "optionExplanations": [
      "Incorrect. CSS transitions do not control API fetch frequency.",
      "Correct. Debouncing batches rapid keystrokes into one final request.",
      "Incorrect. Moving the input’s DOM location does not change event frequency.",
      "Incorrect. `JSON.parse()` has nothing to do with rate-limiting keystroke requests."
    ]
  },
  {
    "id": "PROD-040",
    "subject": "Production",
    "topic": "Lazy Loading",
    "difficulty": "Medium",
    "type": "Code Output",
    "question": "What happens when a user visits `/home` in a React app using this routing setup?",
    "code": "import { lazy, Suspense } from 'react';\nconst AdminDashboard = lazy(() => import('./pages/AdminDashboard'));\n\nfunction AppRoutes() {\n  return (\n    <Suspense fallback={<p>Loading...</p>}>\n      {/* Route /home renders Home; Route /admin renders AdminDashboard */}\n    </Suspense>\n  );\n}",
    "options": [
      "The `AdminDashboard` chunk is only downloaded when the user navigates to `/admin`",
      "Both `Home` and `AdminDashboard` are downloaded immediately on `/home`",
      "`Suspense` deletes `AdminDashboard` from the build folder",
      "The browser throws an error because `lazy` cannot be used with `Suspense`"
    ],
    "correctAnswer": 0,
    "explanation": "`React.lazy` with dynamic `import()` tells Vite to put `AdminDashboard` in its own chunk, fetched only when that route is rendered.",
    "optionExplanations": [
      "Correct. Route-based lazy loading keeps the initial `/home` bundle small.",
      "Incorrect. Dynamic `import()` defers downloading `AdminDashboard` until needed.",
      "Incorrect. `Suspense` shows a fallback UI while the chunk loads; it does not delete files.",
      "Incorrect. `React.lazy` is specifically designed to be wrapped in `Suspense`."
    ]
  },
  {
    "id": "PROD-041",
    "subject": "Production",
    "topic": "Code Splitting",
    "difficulty": "Medium",
    "type": "Scenario-based",
    "question": "Your app has a heavy PDF export library (500 KB) used only when the user clicks an \"Export PDF\" button. How should you load it?",
    "options": [
      "Import it at the top of `main.jsx` so it loads on every page",
      "Store the library inside `sessionStorage`",
      "Copy the 500 KB library into `index.html` inside a `<script>` tag",
      "Load it dynamically inside the click handler using `const { jsPDF } = await import(\"jspdf\")`"
    ],
    "correctAnswer": 3,
    "explanation": "Dynamic `import()` inside an event handler downloads the heavy library only for users who actually click \"Export PDF\".",
    "optionExplanations": [
      "Incorrect. Top-level import forces every visitor to download 500 KB even if they never export.",
      "Incorrect. `sessionStorage` is for small string data, not 500 KB JS modules.",
      "Incorrect. Inlining 500 KB in `index.html` blocks initial page parsing.",
      "Correct. On-demand dynamic import keeps the initial bundle fast."
    ]
  },
  {
    "id": "PROD-042",
    "subject": "Production",
    "topic": "Bundle Optimization",
    "difficulty": "Medium",
    "type": "Tricky",
    "question": "Why does `import _ from \"lodash\"` often bloat a Vite bundle compared to `import debounce from \"lodash-es/debounce\"`?",
    "options": [
      "Vite refuses to minify packages named `lodash`",
      "`lodash` automatically downloads jQuery as a peer dependency",
      "`lodash` is written in CommonJS, which is harder for bundlers to tree-shake, whereas `lodash-es` uses ES modules or direct subpath imports",
      "Default imports always double the file size in JavaScript"
    ],
    "correctAnswer": 2,
    "explanation": "CommonJS (`require`/`module.exports`) prevents static ES module tree-shaking. Using ES module packages (`lodash-es`) or importing only the specific function avoids bundling the entire library.",
    "optionExplanations": [
      "Incorrect. Vite minifies all JS packages; the issue is bundling unused functions.",
      "Incorrect. `lodash` has no dependency on jQuery.",
      "Correct. ESM exports allow Rollup/Vite to tree-shake unused utilities cleanly.",
      "Incorrect. Default imports do not double file size; importing the whole namespace does."
    ]
  },
  {
    "id": "PROD-043",
    "subject": "Production",
    "topic": "Lighthouse",
    "difficulty": "Medium",
    "type": "Debugging",
    "question": "You run Lighthouse on your local `npm run dev` Vite server and get a low Performance score (45). Why is that misleading?",
    "options": [
      "Lighthouse cannot measure localhost URLs accurately at all",
      "Dev mode serves unminified, unbundled ESM modules and HMR scripts; you should always run Lighthouse against `npm run build` + `npm run preview` (or production)",
      "Lighthouse lowers the score whenever `console.log` is missing",
      "Vite dev server disables CSS in Chrome"
    ],
    "correctAnswer": 1,
    "explanation": "Vite’s dev server skips minification, bundling, and tree-shaking for fast HMR. Always benchmark production builds (`vite build && vite preview`) or deployed URLs.",
    "optionExplanations": [
      "Incorrect. Lighthouse works fine on localhost when serving a production build.",
      "Correct. Dev builds include unminified code and dev-only overhead, skewing Lighthouse scores.",
      "Incorrect. `console.log` does not boost Lighthouse scores.",
      "Incorrect. Vite dev server serves CSS normally."
    ]
  },
  {
    "id": "PROD-044",
    "subject": "Production",
    "topic": "Core Web Vitals",
    "difficulty": "Medium",
    "type": "Debugging",
    "question": "Users complain that a \"Buy Now\" button jumps down the screen right as they try to tap it because an image above it finished loading late. Which Core Web Vital is failing, and how do you fix it?",
    "options": [
      "CLS (Cumulative Layout Shift); fix it by setting explicit `width` and `height` (or CSS `aspect-ratio`) on the image",
      "TTFB (Time to First Byte); fix it by renaming the image file",
      "INP (Interaction to Next Paint); fix it by removing `alt` text",
      "LCP; fix it by adding `loading=\"lazy\"` to the hero image"
    ],
    "correctAnswer": 0,
    "explanation": "Without reserved dimensions, the browser gives the image 0px height until it downloads, then pushes content down. Setting `width`/`height` or `aspect-ratio` reserves the exact space beforehand.",
    "optionExplanations": [
      "Correct. Reserving image space prevents unexpected layout shifts (CLS).",
      "Incorrect. TTFB measures server response time, not layout jumps.",
      "Incorrect. INP measures input responsiveness, and removing `alt` hurts accessibility.",
      "Incorrect. Lazy loading the hero image actually worsens LCP."
    ]
  },
  {
    "id": "PROD-045",
    "subject": "Production",
    "topic": "Network Optimization",
    "difficulty": "Medium",
    "type": "Scenario-based",
    "question": "Your page loads fonts from `https://fonts.gstatic.com`. What `<link>` hint helps the browser establish the connection early before the CSS even requests the font?",
    "options": [
      "`<link rel=\"stylesheet\" defer href=\"https://fonts.gstatic.com\" />`",
      "`<link rel=\"nofollow\" href=\"https://fonts.gstatic.com\" />`",
      "`<link rel=\"icon\" href=\"https://fonts.gstatic.com\" />`",
      "`<link rel=\"preconnect\" href=\"https://fonts.gstatic.com\" crossorigin />`"
    ],
    "correctAnswer": 3,
    "explanation": "`rel=\"preconnect\"` tells the browser to perform DNS lookup, TCP handshake, and TLS negotiation early, shaving hundreds of milliseconds off third-party font loads.",
    "optionExplanations": [
      "Incorrect. `defer` is not a valid attribute for `<link rel=\"stylesheet\">`.",
      "Incorrect. `nofollow` is an SEO attribute for anchor links, not a resource hint.",
      "Incorrect. `rel=\"icon\"` is for the site favicon.",
      "Correct. `preconnect` warms up the connection to critical third-party origins."
    ]
  },
  {
    "id": "PROD-046",
    "subject": "Production",
    "topic": "Image Optimization",
    "difficulty": "Medium",
    "type": "Code Output",
    "question": "What is the purpose of the `srcset` and `sizes` attributes on this `<img>` element?",
    "code": "<img\n  src=\"/hero-800.webp\"\n  srcset=\"/hero-400.webp 400w, /hero-800.webp 800w, /hero-1600.webp 1600w\"\n  sizes=\"(max-width: 600px) 100vw, 800px\"\n  alt=\"Product showcase\"\n/>",
    "options": [
      "It forces the browser to download all three images and blend them",
      "It animates between the three images like a slideshow",
      "It lets the browser pick the smallest image file that matches the user’s screen width and pixel density",
      "It blocks the image from loading on desktop browsers"
    ],
    "correctAnswer": 2,
    "explanation": "Responsive images with `srcset` and `sizes` ensure a 375px mobile phone downloads the 400w/800w version instead of a huge 1600w desktop banner.",
    "optionExplanations": [
      "Incorrect. The browser downloads only one best-fitting candidate.",
      "Incorrect. `srcset` does not create a slideshow.",
      "Correct. Selecting the right resolution saves massive mobile bandwidth.",
      "Incorrect. Desktop browsers pick the 800w or 1600w image based on DPR."
    ]
  },
  {
    "id": "PROD-047",
    "subject": "Production",
    "topic": "Performance Optimization",
    "difficulty": "Medium",
    "type": "Scenario-based",
    "question": "A React component renders a list of 10,000 table rows, making scrolling sluggish and initial render slow. What is the best solution?",
    "options": [
      "Wrap all 10,000 rows in `React.Fragment`",
      "List virtualization (windowing), rendering only the ~20 rows currently visible in the viewport",
      "Replace `<table>` with 10,000 `<div>` tags",
      "Use `setInterval` to re-render the table every 100ms"
    ],
    "correctAnswer": 1,
    "explanation": "Virtualization libraries (like `@tanstack/react-virtual`) keep the DOM tiny by only mounting rows visible on screen plus a small buffer.",
    "optionExplanations": [
      "Incorrect. `Fragment` still mounts all 10,000 DOM rows.",
      "Correct. Windowing keeps DOM node count low and scrolling smooth at 60 FPS.",
      "Incorrect. 10,000 `<div>` elements still overwhelm browser layout and paint.",
      "Incorrect. Re-rendering every 100ms makes performance worse."
    ]
  },
  {
    "id": "PROD-048",
    "subject": "Production",
    "topic": "Lazy Loading",
    "difficulty": "Medium",
    "type": "Tricky",
    "question": "Why should you NEVER put `loading=\"lazy\"` on your main above-the-fold hero image?",
    "options": [
      "Lazy-loaded images wait for layout/visibility checks before fetching, which delays LCP (Largest Contentful Paint)",
      "Browsers throw a console error if the first image is lazy",
      "`loading=\"lazy\"` turns images grayscale",
      "Vercel deletes lazy images during deployment"
    ],
    "correctAnswer": 0,
    "explanation": "Above-the-fold hero images are usually the LCP element. They should load immediately (and even use `fetchpriority=\"high\"`), while below-the-fold images use `loading=\"lazy\"`.",
    "optionExplanations": [
      "Correct. Delaying the hero image directly hurts LCP.",
      "Incorrect. No console error is thrown, but performance suffers.",
      "Incorrect. `loading=\"lazy\"` does not affect image colors.",
      "Incorrect. Vercel serves all static images normally."
    ]
  },
  {
    "id": "PROD-049",
    "subject": "Production",
    "topic": "Core Web Vitals",
    "difficulty": "Medium",
    "type": "Interview-based",
    "question": "What does INP (Interaction to Next Paint) measure, and what is considered a \"good\" score?",
    "options": [
      "Server uptime percentage; good is > 99%",
      "Time until all images finish downloading; good is < 10s",
      "Total number of DOM nodes; good is < 5,000",
      "Responsiveness to user interactions (clicks, taps, key presses) until the next visual frame paints; good is <= 200ms"
    ],
    "correctAnswer": 3,
    "explanation": "INP replaced FID as a Core Web Vital in 2024. It measures how fast the page visually responds after a user interacts with it (target: 200ms or less).",
    "optionExplanations": [
      "Incorrect. Server uptime is an infrastructure metric, not INP.",
      "Incorrect. Image download time relates to LCP, not INP.",
      "Incorrect. DOM size affects performance, but that is not what INP measures.",
      "Correct. INP tracks interaction latency across the entire page lifecycle (<= 200ms is good)."
    ]
  },
  {
    "id": "PROD-050",
    "subject": "Production",
    "topic": "Bundle Optimization",
    "difficulty": "Medium",
    "type": "Scenario-based",
    "question": "You notice your Vite production bundle grew from 180 KB to 950 KB after adding a date library. What tool helps you inspect which packages take up the most space?",
    "options": [
      "HTML5 `<canvas>`",
      "CSS Media Queries",
      "A bundle analyzer such as `rollup-plugin-visualizer`",
      "Git `git blame`"
    ],
    "correctAnswer": 2,
    "explanation": "`rollup-plugin-visualizer` generates an interactive treemap of your production bundle so you can spot oversized dependencies immediately.",
    "optionExplanations": [
      "Incorrect. `<canvas>` is for 2D/3D drawing.",
      "Incorrect. Media queries handle responsive CSS, not JS bundle inspection.",
      "Correct. Visualizing the bundle treemap reveals exactly which package caused the bloat.",
      "Incorrect. `git blame` shows who edited lines of code, not bundle byte sizes."
    ]
  },
  {
    "id": "PROD-051",
    "subject": "Production",
    "topic": "Image Optimization",
    "difficulty": "Medium",
    "type": "Scenario-based",
    "question": "You have a 4000×3000px (4.5 MB) PNG photo from a designer that will be displayed inside a 400×300px card. What should you do before committing it?",
    "options": [
      "Use it as-is and just set `width: 400px` in CSS",
      "Resize it to ~800×600px (2x for Retina) and compress it to WebP/AVIF",
      "Convert it into a Base64 string inside `App.jsx`",
      "Rename the file extension from `.png` to `.webp` without converting"
    ],
    "correctAnswer": 1,
    "explanation": "CSS `width: 400px` still forces the user to download all 4.5 MB! Resizing to 2x display size and converting to WebP/AVIF shrinks it to ~30–60 KB.",
    "optionExplanations": [
      "Incorrect. CSS scaling does not reduce the downloaded file size.",
      "Correct. Resizing + modern format compression cuts download size by ~98%.",
      "Incorrect. Base64-encoding a 4.5 MB image makes your JS bundle ~6 MB!",
      "Incorrect. Renaming the extension does not re-encode the image bytes."
    ]
  },
  {
    "id": "PROD-052",
    "subject": "Production",
    "topic": "Performance Optimization",
    "difficulty": "Hard",
    "type": "Advanced",
    "question": "Why can wrapping every single component and callback in `React.memo` and `useCallback` actually hurt performance or maintainability?",
    "options": [
      "Memoization adds memory overhead and prop-comparison cost on every render, which can be slower than re-rendering simple lightweight components",
      "`React.memo` disables CSS animations",
      "`useCallback` forces a network request on every render",
      "React throws an error if more than 5 components use `React.memo`"
    ],
    "correctAnswer": 0,
    "explanation": "React re-renders for simple components are very fast. Memoizing everything adds complexity, memory for cached closures, and shallow-comparison work that only pays off for genuinely expensive subtrees.",
    "optionExplanations": [
      "Correct. Profile first with React DevTools Profiler and memoize only where re-renders are measurably expensive.",
      "Incorrect. `React.memo` does not disable CSS animations.",
      "Incorrect. `useCallback` only caches a function reference; it makes no network requests.",
      "Incorrect. There is no limit on `React.memo` usage."
    ]
  },
  {
    "id": "PROD-053",
    "subject": "Production",
    "topic": "Code Splitting",
    "difficulty": "Hard",
    "type": "Debugging",
    "question": "After deploying a new version of a lazy-loaded React app to Vercel, a user who still had the old tab open clicks a route and gets `Failed to fetch dynamically imported module`. Why did this happen?",
    "options": [
      "The user’s browser disabled `Suspense`",
      "Vercel deletes all JavaScript files every 5 minutes",
      "Dynamic imports only work on `localhost`",
      "The old `index.html` references old hashed chunk filenames (e.g., `Admin-abc123.js`) that were replaced by new hashes (`Admin-xyz789.js`) in the new deployment"
    ],
    "correctAnswer": 3,
    "explanation": "When a new build deploys, old chunk hashes may no longer exist if the user’s open tab tries to lazy-load an unvisited route. Handling this in an Error Boundary (e.g., prompting or triggering a one-time reload) recovers cleanly.",
    "optionExplanations": [
      "Incorrect. Browsers do not disable `Suspense`.",
      "Incorrect. Vercel keeps immutable deployments, though domain aliases point to the latest build.",
      "Incorrect. Dynamic imports are standard in production.",
      "Correct. Stale tab chunk-hash mismatch is a classic production SPA issue after deployments."
    ]
  },
  {
    "id": "PROD-054",
    "subject": "Production",
    "topic": "Bundle Optimization",
    "difficulty": "Hard",
    "type": "Advanced",
    "question": "What is the purpose of configuring `manualChunks` in Vite’s `build.rollupOptions.output`?",
    "options": [
      "To skip minification for production builds",
      "To merge all CSS and JS into `index.html`",
      "To group stable vendor libraries (like `react` and `react-dom`) into a separate cacheable chunk so app code updates don’t invalidate the vendor cache",
      "To disable ES modules in modern browsers"
    ],
    "correctAnswer": 2,
    "explanation": "Separating rarely-changing vendor code from frequently-changing app code lets returning users reuse cached vendor chunks across deployments.",
    "optionExplanations": [
      "Incorrect. Minification remains enabled.",
      "Incorrect. `manualChunks` splits JS into separate files, not inline into HTML.",
      "Correct. Long-lived vendor chunks improve repeat-visit load times.",
      "Incorrect. Rollup outputs standard ES module chunks."
    ]
  },
  {
    "id": "PROD-055",
    "subject": "Production",
    "topic": "Lighthouse",
    "difficulty": "Hard",
    "type": "Debugging",
    "question": "Lighthouse flags \"Eliminate render-blocking resources\" pointing to a `<script src=\"/analytics.js\"></script>` in `<head>`. How do you fix it?",
    "options": [
      "Move the `<script>` tag above `<!DOCTYPE html>`",
      "Add `defer` or `async` to the `<script>` tag (or load it dynamically after mount) so HTML parsing is not paused",
      "Rename the file to `analytics.css`",
      "Wrap it in a `<noscript>` tag"
    ],
    "correctAnswer": 1,
    "explanation": "A plain `<script>` in `<head>` pauses HTML parsing until it downloads and executes. `async` or `defer` allows HTML parsing to continue without blocking.",
    "optionExplanations": [
      "Incorrect. Nothing valid should go before `<!DOCTYPE html>`.",
      "Correct. `defer` / `async` prevents third-party scripts from blocking initial render.",
      "Incorrect. `.css` files cannot execute JavaScript.",
      "Incorrect. `<noscript>` only renders when JavaScript is disabled."
    ]
  },
  {
    "id": "PROD-056",
    "subject": "Production",
    "topic": "Core Web Vitals",
    "difficulty": "Hard",
    "type": "Advanced",
    "question": "A page has a great LCP (1.2s) and CLS (0.01), but a poor INP (480ms) when clicking a \"Filter\" button. What is the most likely cause?",
    "options": [
      "A heavy synchronous JavaScript task (e.g., filtering/sorting 20,000 items or massive DOM updates) is blocking the main thread during the click handler",
      "The favicon image is 32×32px instead of 16×16px",
      "The server’s TLS certificate expired",
      "The HTML file uses `<!DOCTYPE html>`"
    ],
    "correctAnswer": 0,
    "explanation": "INP suffers when long JavaScript tasks (>50ms) block the browser’s main thread, preventing it from painting the visual response to a click.",
    "optionExplanations": [
      "Correct. Long main-thread tasks delay the next paint after user interaction.",
      "Incorrect. Favicon size does not cause 480ms click latency.",
      "Incorrect. Expired TLS blocks the whole page load, not just a click handler.",
      "Incorrect. `<!DOCTYPE html>` is required for standards mode."
    ]
  },
  {
    "id": "PROD-057",
    "subject": "Production",
    "topic": "Network Optimization",
    "difficulty": "Hard",
    "type": "Advanced",
    "question": "What is a \"network waterfall\" problem in an SPA, and how do you fix it?",
    "options": [
      "Enabling Brotli compression on JSON responses",
      "Downloading two CSS files at the exact same time",
      "Using HTTP/2 multiplexing on Vercel",
      "Sequential requests where Component A fetches data, renders Component B, which then fetches more data; fix it by fetching in parallel (`Promise.all`) or preloading at the route level"
    ],
    "correctAnswer": 3,
    "explanation": "Request waterfalls stack round-trip latencies one after another. Starting independent fetches together with `Promise.all` or route loaders cuts total wait time dramatically.",
    "optionExplanations": [
      "Incorrect. Brotli compression speeds up transfers.",
      "Incorrect. Parallel downloads are good, not a waterfall problem.",
      "Incorrect. HTTP/2 multiplexing helps reduce network bottlenecks.",
      "Correct. Parallelizing independent requests flattens the waterfall."
    ]
  },
  {
    "id": "PROD-058",
    "subject": "Production",
    "topic": "Image Optimization",
    "difficulty": "Hard",
    "type": "Tricky",
    "question": "If you have 20 small UI icons (arrows, checkmarks, search glass), why is an inline SVG or SVG sprite usually better than 20 separate PNG requests or a giant 500 KB icon-font?",
    "options": [
      "SVGs are automatically cached in `localStorage`",
      "Browsers cannot display PNGs smaller than 64×64px",
      "Inline SVGs scale crisply at any DPI, can be styled with CSS `currentColor`, and avoid extra HTTP requests or unused font glyphs",
      "PNG icons cause XSS vulnerabilities"
    ],
    "correctAnswer": 2,
    "explanation": "SVG icons are vector-sharp on all screens, tiny in byte size, and tree-shakeable (only the icons you import are bundled), unlike full icon fonts.",
    "optionExplanations": [
      "Incorrect. SVGs are not stored in `localStorage`.",
      "Incorrect. Browsers display small PNGs fine, just less crisply on high-DPI screens.",
      "Correct. Tree-shaken SVG components (like `lucide-react`) keep icon payloads minimal and sharp.",
      "Incorrect. PNGs do not inherently cause XSS."
    ]
  },
  {
    "id": "PROD-059",
    "subject": "Production",
    "topic": "Lazy Loading",
    "difficulty": "Hard",
    "type": "Scenario-based",
    "question": "You want to lazy-load a heavy chart library only when the user scrolls down to the Analytics section. Which browser API lets you detect when that section enters the viewport?",
    "options": [
      "Geolocation API",
      "IntersectionObserver API",
      "Clipboard API",
      "History API"
    ],
    "correctAnswer": 1,
    "explanation": "`IntersectionObserver` asynchronously notifies your code when a target element enters or nears the viewport, without expensive `scroll` event listeners.",
    "optionExplanations": [
      "Incorrect. Geolocation API gets the user’s physical coordinates.",
      "Correct. `IntersectionObserver` is the standard, performant way to trigger viewport-based lazy loading.",
      "Incorrect. Clipboard API reads/writes copy-paste data.",
      "Incorrect. History API manages browser URL navigation."
    ]
  },
  {
    "id": "PROD-060",
    "subject": "Production",
    "topic": "Performance Optimization",
    "difficulty": "Hard",
    "type": "Interview-based",
    "question": "Why is animating `transform: translateX(...)` and `opacity` much smoother (60–120 FPS) than animating `left` or `width`?",
    "options": [
      "`transform` and `opacity` can be handled by the GPU compositor thread without triggering expensive Layout (reflow) and Paint steps",
      "`left` and `width` are deprecated in CSS3",
      "`transform` disables JavaScript execution during the animation",
      "`opacity` automatically enables Gzip compression"
    ],
    "correctAnswer": 0,
    "explanation": "Changing `width` or `left` forces the browser to recalculate layout geometry for surrounding elements on every frame. `transform` and `opacity` skip layout and paint.",
    "optionExplanations": [
      "Correct. Compositor-only properties avoid main-thread layout thrashing.",
      "Incorrect. `left` and `width` are still valid CSS properties, just costly to animate.",
      "Incorrect. JS continues running normally.",
      "Incorrect. `opacity` has nothing to do with Gzip."
    ]
  }
];
