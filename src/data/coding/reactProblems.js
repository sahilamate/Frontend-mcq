export const reactProblems = [
  {
    id: 'REACT-CODE-01',
    title: 'Build a Todo Application',
    difficulty: 'Beginner',
    estimatedMinutes: 25,
    description:
      'Create a clean Todo application where users can add new tasks, mark tasks as completed, delete tasks, and filter between All, Active, and Completed tasks.',
    requirements: [
      'Render an input field and an "Add" button to create a new todo item.',
      'Prevent adding empty or whitespace-only todos.',
      'Display each todo with a checkbox to toggle its completed status and a "Delete" button to remove it.',
      'Show filter buttons for "All", "Active", and "Completed" todos.',
      'Display a counter showing how many active (incomplete) tasks remain.'
    ],
    expectedUi:
      'A centered card containing a title, an input row at the top, filter tabs below it, a list of todo items with checkboxes and delete buttons, and a footer count of remaining tasks.',
    evaluationCriteria: [
      'Uses controlled input state for the text box.',
      'Updates the todo list immutably (using spread, map, and filter instead of mutating state arrays).',
      'Uses unique, stable keys (not array index) when rendering todo items.',
      'Correctly computes filtered todos and remaining active count from state.'
    ],
    starterJsx: `import React, { useState } from 'react';

function App() {
  const [todos, setTodos] = useState([
    { id: 1, text: 'Learn React hooks', completed: false },
    { id: 2, text: 'Build a Todo app', completed: true }
  ]);
  const [input, setInput] = useState('');
  const [filter, setFilter] = useState('all');

  // TODO: Implement handleAdd, handleToggle, handleDelete, and filteredTodos

  return (
    <div className="todo-app">
      <h1>My Todo List</h1>
      <div className="input-row">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Add a new task..."
        />
        <button type="button">Add</button>
      </div>
      <p className="hint-text">Render filter buttons and todo items here.</p>
    </div>
  );
}

export default App;`,
    starterCss: `.todo-app {
  max-width: 460px;
  margin: 40px auto;
  padding: 24px;
  font-family: system-ui, sans-serif;
  background: #ffffff;
  border-radius: 12px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
}

.input-row {
  display: flex;
  gap: 8px;
  margin-bottom: 16px;
}

.input-row input {
  flex: 1;
  padding: 10px 12px;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
  font-size: 14px;
}

.input-row button {
  padding: 10px 16px;
  background: #2563eb;
  color: #ffffff;
  border: none;
  border-radius: 8px;
  cursor: pointer;
}`,
    hint: 'Store each todo as an object { id, text, completed }. Derive the visible list using todos.filter(...) based on the active filter state instead of storing a second filtered array in state.',
    solutionJsx: `import React, { useState } from 'react';

function App() {
  const [todos, setTodos] = useState([
    { id: 1, text: 'Learn React hooks', completed: false },
    { id: 2, text: 'Build a Todo app', completed: true }
  ]);
  const [input, setInput] = useState('');
  const [filter, setFilter] = useState('all');

  const handleAdd = (e) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;
    setTodos((prev) => [
      ...prev,
      { id: Date.now(), text: trimmed, completed: false }
    ]);
    setInput('');
  };

  const handleToggle = (id) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const handleDelete = (id) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  const filteredTodos = todos.filter((todo) => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  const remainingCount = todos.filter((todo) => !todo.completed).length;

  return (
    <div className="todo-app">
      <h1>My Todo List</h1>
      <form className="input-row" onSubmit={handleAdd}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Add a new task..."
          aria-label="New task"
        />
        <button type="submit">Add</button>
      </form>

      <div className="filter-row">
        {['all', 'active', 'completed'].map((type) => (
          <button
            key={type}
            type="button"
            className={'filter-btn ' + (filter === type ? 'active' : '')}
            onClick={() => setFilter(type)}
          >
            {type.charAt(0).toUpperCase() + type.slice(1)}
          </button>
        ))}
      </div>

      {filteredTodos.length === 0 ? (
        <p className="empty-state">No tasks to show.</p>
      ) : (
        <ul className="todo-list">
          {filteredTodos.map((todo) => (
            <li key={todo.id} className="todo-item">
              <label className="todo-label">
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => handleToggle(todo.id)}
                />
                <span className={todo.completed ? 'completed' : ''}>
                  {todo.text}
                </span>
              </label>
              <button
                type="button"
                className="delete-btn"
                onClick={() => handleDelete(todo.id)}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}

      <p className="footer-count">
        {remainingCount} {remainingCount === 1 ? 'task' : 'tasks'} remaining
      </p>
    </div>
  );
}

export default App;`,
    solutionCss: `.todo-app {
  max-width: 460px;
  margin: 40px auto;
  padding: 24px;
  font-family: system-ui, sans-serif;
  background: #ffffff;
  border-radius: 12px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
}

.todo-app h1 {
  margin: 0 0 16px;
  font-size: 22px;
  color: #0f172a;
}

.input-row {
  display: flex;
  gap: 8px;
  margin-bottom: 16px;
}

.input-row input {
  flex: 1;
  padding: 10px 12px;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
  font-size: 14px;
}

.input-row button {
  padding: 10px 16px;
  background: #2563eb;
  color: #ffffff;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
}

.filter-row {
  display: flex;
  gap: 8px;
  margin-bottom: 16px;
}

.filter-btn {
  padding: 6px 12px;
  border: 1px solid #cbd5e1;
  background: #f8fafc;
  border-radius: 6px;
  cursor: pointer;
  font-size: 13px;
}

.filter-btn.active {
  background: #2563eb;
  color: #ffffff;
  border-color: #2563eb;
}

.todo-list {
  list-style: none;
  padding: 0;
  margin: 0 0 16px;
}

.todo-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 0;
  border-bottom: 1px solid #e2e8f0;
}

.todo-label {
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
  color: #1e293b;
}

.todo-label .completed {
  text-decoration: line-through;
  color: #94a3b8;
}

.delete-btn {
  padding: 4px 10px;
  background: #fee2e2;
  color: #b91c1c;
  border: none;
  border-radius: 6px;
  font-size: 12px;
  cursor: pointer;
}

.empty-state {
  text-align: center;
  color: #64748b;
  padding: 16px 0;
}

.footer-count {
  margin: 0;
  font-size: 13px;
  color: #475569;
}`
  },
  {
    id: 'REACT-CODE-02',
    title: 'Create a Search Filter',
    difficulty: 'Beginner',
    estimatedMinutes: 20,
    description:
      'Build a live search filter for a list of programming languages and frameworks. As the user types in the search box, filter the list case-insensitively and show a clear empty message when nothing matches.',
    requirements: [
      'Render a controlled search input with a clear ("Clear") button when the query is non-empty.',
      'Filter items case-insensitively by both name and category.',
      'Display the total count of matching items.',
      'Show a friendly "No matching results found." message when zero items match.'
    ],
    expectedUi:
      'A clean search bar at the top with an optional Clear button, a result count line, and a grid or list of matching technology cards.',
    evaluationCriteria: [
      'Search is case-insensitive and trims extra spaces.',
      'Filtered list is derived during render without duplicating state.',
      'Clear button resets the search input immediately.',
      'Empty state is handled gracefully.'
    ],
    starterJsx: `import React, { useState } from 'react';

const ITEMS = [
  { id: 1, name: 'React', category: 'Frontend' },
  { id: 2, name: 'TypeScript', category: 'Language' },
  { id: 3, name: 'Node.js', category: 'Backend' },
  { id: 4, name: 'Next.js', category: 'Fullstack' },
  { id: 5, name: 'Tailwind CSS', category: 'Styling' },
  { id: 6, name: 'PostgreSQL', category: 'Database' }
];

function App() {
  const [query, setQuery] = useState('');

  // TODO: Filter ITEMS based on query

  return (
    <div className="search-page">
      <h1>Tech Directory</h1>
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search by name or category..."
      />
      <p>Showing {ITEMS.length} items</p>
    </div>
  );
}

export default App;`,
    starterCss: `.search-page {
  max-width: 520px;
  margin: 40px auto;
  padding: 24px;
  font-family: system-ui, sans-serif;
}

.search-page input {
  width: 100%;
  padding: 10px 12px;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
  box-sizing: border-box;
}`,
    hint: 'Convert both query.trim().toLowerCase() and item fields to lowercase using .toLowerCase().includes(normalizedQuery).',
    solutionJsx: `import React, { useState } from 'react';

const ITEMS = [
  { id: 1, name: 'React', category: 'Frontend' },
  { id: 2, name: 'TypeScript', category: 'Language' },
  { id: 3, name: 'Node.js', category: 'Backend' },
  { id: 4, name: 'Next.js', category: 'Fullstack' },
  { id: 5, name: 'Tailwind CSS', category: 'Styling' },
  { id: 6, name: 'PostgreSQL', category: 'Database' },
  { id: 7, name: 'Express', category: 'Backend' },
  { id: 8, name: 'Vite', category: 'Build Tool' }
];

function App() {
  const [query, setQuery] = useState('');
  const normalized = query.trim().toLowerCase();

  const filteredItems = ITEMS.filter(
    (item) =>
      item.name.toLowerCase().includes(normalized) ||
      item.category.toLowerCase().includes(normalized)
  );

  return (
    <div className="search-page">
      <h1>Tech Directory</h1>
      <div className="search-bar">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by name or category..."
          aria-label="Search technologies"
        />
        {query && (
          <button
            type="button"
            className="clear-btn"
            onClick={() => setQuery('')}
          >
            Clear
          </button>
        )}
      </div>

      <p className="result-count">
        Showing {filteredItems.length} of {ITEMS.length} items
      </p>

      {filteredItems.length === 0 ? (
        <div className="empty-box">No matching results found.</div>
      ) : (
        <ul className="item-list">
          {filteredItems.map((item) => (
            <li key={item.id} className="item-card">
              <span className="item-name">{item.name}</span>
              <span className="item-badge">{item.category}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;`,
    solutionCss: `.search-page {
  max-width: 520px;
  margin: 40px auto;
  padding: 24px;
  font-family: system-ui, sans-serif;
  background: #ffffff;
  border-radius: 12px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
}

.search-page h1 {
  margin: 0 0 16px;
  font-size: 22px;
  color: #0f172a;
}

.search-bar {
  display: flex;
  gap: 8px;
}

.search-bar input {
  flex: 1;
  padding: 10px 12px;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
  font-size: 14px;
}

.clear-btn {
  padding: 0 14px;
  background: #e2e8f0;
  color: #334155;
  border: none;
  border-radius: 8px;
  cursor: pointer;
}

.result-count {
  font-size: 13px;
  color: #64748b;
  margin: 12px 0;
}

.item-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.item-card {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 14px;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
}

.item-name {
  font-weight: 600;
  color: #0f172a;
}

.item-badge {
  font-size: 12px;
  padding: 4px 10px;
  background: #dbeafe;
  color: #1d4ed8;
  border-radius: 999px;
}

.empty-box {
  padding: 24px;
  text-align: center;
  color: #64748b;
  background: #f8fafc;
  border-radius: 8px;
}`
  },
  {
    id: 'REACT-CODE-03',
    title: 'Build a Pagination Component',
    difficulty: 'Intermediate',
    estimatedMinutes: 30,
    description:
      'Create a reusable pagination system that slices a list of 25 student records into pages, lets users switch pages with Previous/Next and numbered buttons, and allows changing the page size.',
    requirements: [
      'Display only the items belonging to the current page.',
      'Include "Previous", "Next", and numbered page buttons.',
      'Disable "Previous" on page 1 and "Next" on the last page.',
      'Highlight the currently active page button.',
      'Add a page-size selector (5 or 10 items per page) that resets to page 1 when changed.'
    ],
    expectedUi:
      'A header with a page-size dropdown, a clean list or table of student rows for the current page, and a pagination bar at the bottom.',
    evaluationCriteria: [
      'Correctly calculates totalPages using Math.ceil(totalItems / pageSize).',
      'Slices the data using startIndex = (currentPage - 1) * pageSize.',
      'Resets currentPage to 1 when pageSize changes to avoid out-of-range pages.',
      'Properly disables boundary navigation buttons.'
    ],
    starterJsx: `import React, { useState } from 'react';

const STUDENTS = Array.from({ length: 25 }, (_, i) => ({
  id: i + 1,
  name: 'Student ' + (i + 1),
  grade: ['A', 'B', 'A+', 'B+'][i % 4]
}));

function App() {
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);

  // TODO: Compute totalPages, currentItems, and page numbers

  return (
    <div className="pagination-app">
      <h1>Student Roster</h1>
      <p>Total students: {STUDENTS.length}</p>
    </div>
  );
}

export default App;`,
    starterCss: `.pagination-app {
  max-width: 540px;
  margin: 40px auto;
  padding: 24px;
  font-family: system-ui, sans-serif;
  background: #ffffff;
  border-radius: 12px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
}`,
    hint: 'Compute startIndex = (currentPage - 1) * pageSize and slice STUDENTS.slice(startIndex, startIndex + pageSize). When changing pageSize, call setCurrentPage(1).',
    solutionJsx: `import React, { useState } from 'react';

const STUDENTS = Array.from({ length: 25 }, (_, i) => ({
  id: i + 1,
  name: 'Student ' + (i + 1),
  grade: ['A', 'B', 'A+', 'B+'][i % 4]
}));

function Pagination({ currentPage, totalPages, onPageChange }) {
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div className="pagination-controls">
      <button
        type="button"
        disabled={currentPage === 1}
        onClick={() => onPageChange(currentPage - 1)}
      >
        Previous
      </button>

      {pages.map((page) => (
        <button
          key={page}
          type="button"
          className={page === currentPage ? 'active' : ''}
          onClick={() => onPageChange(page)}
        >
          {page}
        </button>
      ))}

      <button
        type="button"
        disabled={currentPage === totalPages}
        onClick={() => onPageChange(currentPage + 1)}
      >
        Next
      </button>
    </div>
  );
}

function App() {
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);

  const totalPages = Math.ceil(STUDENTS.length / pageSize);
  const startIndex = (currentPage - 1) * pageSize;
  const visibleStudents = STUDENTS.slice(startIndex, startIndex + pageSize);

  const handlePageSizeChange = (e) => {
    setPageSize(Number(e.target.value));
    setCurrentPage(1);
  };

  return (
    <div className="pagination-app">
      <div className="header-row">
        <h1>Student Roster</h1>
        <label className="size-select">
          Per page:{' '}
          <select value={pageSize} onChange={handlePageSizeChange}>
            <option value={5}>5</option>
            <option value={10}>10</option>
          </select>
        </label>
      </div>

      <ul className="student-list">
        {visibleStudents.map((student) => (
          <li key={student.id} className="student-row">
            <span>
              #{student.id} {student.name}
            </span>
            <span className="grade-pill">Grade: {student.grade}</span>
          </li>
        ))}
      </ul>

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />
    </div>
  );
}

export default App;`,
    solutionCss: `.pagination-app {
  max-width: 540px;
  margin: 40px auto;
  padding: 24px;
  font-family: system-ui, sans-serif;
  background: #ffffff;
  border-radius: 12px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
}

.header-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.header-row h1 {
  margin: 0;
  font-size: 22px;
}

.size-select select {
  padding: 6px 8px;
  border-radius: 6px;
  border: 1px solid #cbd5e1;
}

.student-list {
  list-style: none;
  padding: 0;
  margin: 0 0 20px;
}

.student-row {
  display: flex;
  justify-content: space-between;
  padding: 10px 12px;
  border-bottom: 1px solid #e2e8f0;
}

.grade-pill {
  font-size: 13px;
  font-weight: 600;
  color: #0369a1;
}

.pagination-controls {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  justify-content: center;
}

.pagination-controls button {
  padding: 6px 12px;
  border: 1px solid #cbd5e1;
  background: #ffffff;
  border-radius: 6px;
  cursor: pointer;
}

.pagination-controls button.active {
  background: #2563eb;
  color: #ffffff;
  border-color: #2563eb;
}

.pagination-controls button:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}`
  },
  {
    id: 'REACT-CODE-04',
    title: 'Create a Form with Validation',
    difficulty: 'Beginner',
    estimatedMinutes: 25,
    description:
      'Build a user registration form with Name, Email, Password, and Confirm Password fields. Validate all fields and show clear inline error messages before allowing submission.',
    requirements: [
      'Validate that Name is at least 2 characters long.',
      'Validate that Email matches a basic email format.',
      'Validate that Password is at least 6 characters long and Confirm Password matches Password.',
      'Show field-level error messages below invalid inputs.',
      'Display a success banner with the submitted name and email when the form is valid.'
    ],
    expectedUi:
      'A centered registration card with labeled inputs, red inline error messages under invalid fields, a Submit button, and a green success banner after valid submission.',
    evaluationCriteria: [
      'Uses controlled inputs with a single form state object or clean individual states.',
      'Prevents default form submission with e.preventDefault().',
      'Clears or updates errors as the user fixes invalid fields.',
      'Never submits while validation errors exist.'
    ],
    starterJsx: `import React, { useState } from 'react';

function App() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [errors, setErrors] = useState({});

  // TODO: Implement validate() and handleSubmit()

  return (
    <div className="form-container">
      <h1>Create Account</h1>
      <form>
        <div className="field">
          <label>Full Name</label>
          <input type="text" value={form.name} onChange={() => {}} />
        </div>
        <button type="submit">Register</button>
      </form>
    </div>
  );
}

export default App;`,
    starterCss: `.form-container {
  max-width: 420px;
  margin: 40px auto;
  padding: 24px;
  font-family: system-ui, sans-serif;
  background: #ffffff;
  border-radius: 12px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
}

.field {
  margin-bottom: 14px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.field input {
  padding: 10px;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
}`,
    hint: 'Write a pure validate(values) function that returns an errors object. If Object.keys(newErrors).length === 0, mark the form as submitted.',
    solutionJsx: `import React, { useState } from 'react';

function validateForm(values) {
  const errors = {};
  if (values.name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters.';
  }
  if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (values.password.length < 6) {
    errors.password = 'Password must be at least 6 characters.';
  }
  if (values.confirmPassword !== values.password) {
    errors.confirmPassword = 'Passwords do not match.';
  }
  return errors;
}

function App() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [errors, setErrors] = useState({});
  const [submittedUser, setSubmittedUser] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateForm(form);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      setSubmittedUser({ name: form.name.trim(), email: form.email.trim() });
      setForm({ name: '', email: '', password: '', confirmPassword: '' });
    }
  };

  return (
    <div className="form-container">
      <h1>Create Account</h1>

      {submittedUser && (
        <div className="success-banner">
          Registered {submittedUser.name} ({submittedUser.email}) successfully!
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate>
        <div className="field">
          <label htmlFor="name">Full Name</label>
          <input
            id="name"
            name="name"
            type="text"
            value={form.name}
            onChange={handleChange}
          />
          {errors.name && <span className="error-text">{errors.name}</span>}
        </div>

        <div className="field">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
          />
          {errors.email && <span className="error-text">{errors.email}</span>}
        </div>

        <div className="field">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
          />
          {errors.password && (
            <span className="error-text">{errors.password}</span>
          )}
        </div>

        <div className="field">
          <label htmlFor="confirmPassword">Confirm Password</label>
          <input
            id="confirmPassword"
            name="confirmPassword"
            type="password"
            value={form.confirmPassword}
            onChange={handleChange}
          />
          {errors.confirmPassword && (
            <span className="error-text">{errors.confirmPassword}</span>
          )}
        </div>

        <button type="submit" className="submit-btn">
          Register
        </button>
      </form>
    </div>
  );
}

export default App;`,
    solutionCss: `.form-container {
  max-width: 420px;
  margin: 40px auto;
  padding: 24px;
  font-family: system-ui, sans-serif;
  background: #ffffff;
  border-radius: 12px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
}

.form-container h1 {
  margin: 0 0 16px;
  font-size: 22px;
}

.field {
  margin-bottom: 14px;
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.field label {
  font-size: 14px;
  font-weight: 600;
  color: #334155;
}

.field input {
  padding: 10px 12px;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
  font-size: 14px;
}

.error-text {
  color: #dc2626;
  font-size: 12px;
}

.success-banner {
  padding: 12px;
  margin-bottom: 16px;
  background: #dcfce7;
  color: #166534;
  border-radius: 8px;
  font-size: 14px;
}

.submit-btn {
  width: 100%;
  padding: 11px;
  background: #2563eb;
  color: #ffffff;
  border: none;
  border-radius: 8px;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
}`
  },
  {
    id: 'REACT-CODE-05',
    title: 'Build a Reusable Modal',
    difficulty: 'Intermediate',
    estimatedMinutes: 30,
    description:
      'Create a reusable Modal component that accepts isOpen, onClose, title, and children props. Support closing via a close button, clicking the backdrop overlay, or pressing the Escape key.',
    requirements: [
      'Build a separate reusable <Modal /> component.',
      'Do not render the modal content when isOpen is false.',
      'Close the modal when clicking the backdrop, clicking the X button, or pressing the Escape key.',
      'Prevent clicks inside the modal card from closing the modal (stopPropagation).',
      'Demonstrate the modal with two different trigger buttons in App (e.g., Info Modal and Confirm Delete Modal).'
    ],
    expectedUi:
      'A page with two buttons. Clicking either opens a centered dialog over a semi-transparent dark backdrop with a title, body content, and close button.',
    evaluationCriteria: [
      'Properly separates reusable Modal component from App.',
      'Uses useEffect to attach and clean up the keydown Escape listener.',
      'Stops click propagation on the modal dialog box so backdrop click works cleanly.',
      'Uses role="dialog" and aria-modal="true" for basic accessibility.'
    ],
    starterJsx: `import React, { useState, useEffect } from 'react';

function Modal({ isOpen, onClose, title, children }) {
  // TODO: Handle Escape key and render modal overlay when isOpen is true
  return null;
}

function App() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="page">
      <h1>Reusable Modal Demo</h1>
      <button type="button" onClick={() => setIsOpen(true)}>
        Open Modal
      </button>
      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} title="Hello">
        <p>Modal content goes here.</p>
      </Modal>
    </div>
  );
}

export default App;`,
    starterCss: `.page {
  max-width: 500px;
  margin: 40px auto;
  padding: 24px;
  font-family: system-ui, sans-serif;
  text-align: center;
}`,
    hint: 'In Modal, add a useEffect that listens for "keydown" on window when isOpen is true, calls onClose if e.key === "Escape", and removes the listener in the cleanup function.',
    solutionJsx: `import React, { useState, useEffect } from 'react';

function Modal({ isOpen, onClose, title, children }) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <h2 id="modal-title">{title}</h2>
          <button
            type="button"
            className="close-btn"
            onClick={onClose}
            aria-label="Close modal"
          >
            &times;
          </button>
        </div>
        <div className="modal-body">{children}</div>
      </div>
    </div>
  );
}

function App() {
  const [activeModal, setActiveModal] = useState(null);
  const [statusMessage, setStatusMessage] = useState('');

  return (
    <div className="page">
      <h1>Reusable Modal Demo</h1>
      <div className="btn-group">
        <button
          type="button"
          className="primary-btn"
          onClick={() => setActiveModal('info')}
        >
          Open Info Modal
        </button>
        <button
          type="button"
          className="danger-btn"
          onClick={() => setActiveModal('confirm')}
        >
          Delete Account
        </button>
      </div>

      {statusMessage && <p className="status-text">{statusMessage}</p>}

      <Modal
        isOpen={activeModal === 'info'}
        onClose={() => setActiveModal(null)}
        title="Welcome!"
      >
        <p>This modal is reusable and closes on backdrop click or Escape.</p>
      </Modal>

      <Modal
        isOpen={activeModal === 'confirm'}
        onClose={() => setActiveModal(null)}
        title="Confirm Action"
      >
        <p>Are you sure you want to delete this item?</p>
        <div className="modal-actions">
          <button
            type="button"
            className="secondary-btn"
            onClick={() => setActiveModal(null)}
          >
            Cancel
          </button>
          <button
            type="button"
            className="danger-btn"
            onClick={() => {
              setStatusMessage('Item deleted.');
              setActiveModal(null);
            }}
          >
            Confirm
          </button>
        </div>
      </Modal>
    </div>
  );
}

export default App;`,
    solutionCss: `.page {
  max-width: 520px;
  margin: 40px auto;
  padding: 24px;
  font-family: system-ui, sans-serif;
  text-align: center;
}

.btn-group {
  display: flex;
  justify-content: center;
  gap: 12px;
  margin-top: 16px;
}

.primary-btn,
.danger-btn,
.secondary-btn {
  padding: 10px 16px;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
}

.primary-btn {
  background: #2563eb;
  color: #ffffff;
}

.danger-btn {
  background: #dc2626;
  color: #ffffff;
}

.secondary-btn {
  background: #e2e8f0;
  color: #1e293b;
}

.status-text {
  margin-top: 16px;
  color: #16a34a;
  font-weight: 600;
}

.modal-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(15, 23, 42, 0.55);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
}

.modal-card {
  width: 100%;
  max-width: 400px;
  background: #ffffff;
  border-radius: 12px;
  padding: 20px;
  text-align: left;
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.2);
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.modal-header h2 {
  margin: 0;
  font-size: 18px;
}

.close-btn {
  background: none;
  border: none;
  font-size: 22px;
  cursor: pointer;
  color: #64748b;
}

.modal-actions {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  margin-top: 16px;
}`
  },
  {
    id: 'REACT-CODE-06',
    title: 'Create a Tab System',
    difficulty: 'Beginner',
    estimatedMinutes: 20,
    description:
      'Build an interactive Tab System component that switches between different content panels (Overview, Features, Pricing) when the user clicks a tab header.',
    requirements: [
      'Render a horizontal list of tab buttons from a data array.',
      'Highlight the currently selected tab button.',
      'Display only the content panel corresponding to the active tab.',
      'Include proper ARIA roles (tablist, tab, tabpanel) and aria-selected.'
    ],
    expectedUi:
      'A card with a top tab bar containing 3 tabs, an active bottom border on the selected tab, and a content area below.',
    evaluationCriteria: [
      'Tracks activeTab state cleanly (by id or index).',
      'Renders tabs dynamically from an array rather than hardcoding 3 separate click handlers.',
      'Includes accessible tab attributes.'
    ],
    starterJsx: `import React, { useState } from 'react';

const TABS = [
  { id: 'overview', label: 'Overview', content: 'React helps build UI from reusable components.' },
  { id: 'features', label: 'Features', content: 'Component state, props, hooks, and declarative rendering.' },
  { id: 'pricing', label: 'Pricing', content: 'Open source and free to use for all projects.' }
];

function App() {
  const [activeId, setActiveId] = useState('overview');

  // TODO: Render tab buttons and active tab content

  return (
    <div className="tabs-card">
      <h1>Product Info</h1>
    </div>
  );
}

export default App;`,
    starterCss: `.tabs-card {
  max-width: 520px;
  margin: 40px auto;
  padding: 24px;
  font-family: system-ui, sans-serif;
  background: #ffffff;
  border-radius: 12px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
}`,
    hint: 'Find the active tab object using TABS.find((tab) => tab.id === activeId) and render its content inside the tabpanel.',
    solutionJsx: `import React, { useState } from 'react';

const TABS = [
  {
    id: 'overview',
    label: 'Overview',
    title: 'Course Overview',
    content: 'React helps you build fast, interactive user interfaces using small, reusable components.'
  },
  {
    id: 'features',
    label: 'Features',
    title: 'Key Features',
    content: 'Includes component state, props, hooks like useState and useEffect, and declarative rendering.'
  },
  {
    id: 'pricing',
    label: 'Pricing',
    title: 'Free & Open Source',
    content: 'React is MIT-licensed and completely free to use for personal and commercial projects.'
  }
];

function App() {
  const [activeId, setActiveId] = useState(TABS[0].id);
  const activeTab = TABS.find((tab) => tab.id === activeId) || TABS[0];

  return (
    <div className="tabs-card">
      <h1>Product Info</h1>
      <div className="tab-list" role="tablist" aria-label="Product sections">
        {TABS.map((tab) => {
          const isActive = tab.id === activeId;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={'tab-btn ' + (isActive ? 'active' : '')}
              onClick={() => setActiveId(tab.id)}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div className="tab-panel" role="tabpanel">
        <h2>{activeTab.title}</h2>
        <p>{activeTab.content}</p>
      </div>
    </div>
  );
}

export default App;`,
    solutionCss: `.tabs-card {
  max-width: 520px;
  margin: 40px auto;
  padding: 24px;
  font-family: system-ui, sans-serif;
  background: #ffffff;
  border-radius: 12px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
}

.tabs-card h1 {
  margin: 0 0 16px;
  font-size: 22px;
}

.tab-list {
  display: flex;
  border-bottom: 2px solid #e2e8f0;
  gap: 8px;
}

.tab-btn {
  padding: 10px 16px;
  background: none;
  border: none;
  border-bottom: 2px solid transparent;
  margin-bottom: -2px;
  font-size: 14px;
  font-weight: 600;
  color: #64748b;
  cursor: pointer;
}

.tab-btn.active {
  color: #2563eb;
  border-bottom-color: #2563eb;
}

.tab-panel {
  padding-top: 16px;
}

.tab-panel h2 {
  margin: 0 0 8px;
  font-size: 18px;
  color: #0f172a;
}

.tab-panel p {
  margin: 0;
  line-height: 1.6;
  color: #475569;
}`
  },
  {
    id: 'REACT-CODE-07',
    title: 'Build an Accordion',
    difficulty: 'Beginner',
    estimatedMinutes: 25,
    description:
      'Create an FAQ Accordion component where clicking a question expands or collapses its answer. Add a toggle switch so the user can choose between "Single Open" mode and "Multiple Open" mode.',
    requirements: [
      'Render a list of FAQ items with a clickable header and collapsible body.',
      'Show an expand/collapse indicator (+ / -) on each item.',
      'Clicking an open item closes it.',
      'Support both single-item mode (opening one closes others) and multi-item mode via a checkbox toggle.'
    ],
    expectedUi:
      'A clean FAQ card with a mode toggle at the top and stacked accordion items with borders and + / - icons.',
    evaluationCriteria: [
      'Cleanly manages open item IDs in state (e.g., an array of open IDs).',
      'Uses button elements for clickable headers with aria-expanded.',
      'Switching from multi-open to single-open mode keeps at most one item open.'
    ],
    starterJsx: `import React, { useState } from 'react';

const FAQS = [
  { id: 1, question: 'What is JSX?', answer: 'JSX is a syntax extension that lets you write HTML-like markup inside JavaScript.' },
  { id: 2, question: 'What is useState?', answer: 'useState is a React hook that lets a component remember values between renders.' },
  { id: 3, question: 'Why do lists need keys?', answer: 'Keys help React identify which items changed, were added, or were removed.' }
];

function App() {
  const [openIds, setOpenIds] = useState([1]);

  // TODO: Implement toggleItem and single/multi mode

  return (
    <div className="faq-page">
      <h1>Frequently Asked Questions</h1>
    </div>
  );
}

export default App;`,
    starterCss: `.faq-page {
  max-width: 540px;
  margin: 40px auto;
  padding: 24px;
  font-family: system-ui, sans-serif;
  background: #ffffff;
  border-radius: 12px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
}`,
    hint: 'Store openIds as an array of numbers. In single mode, toggling an id sets openIds to either [] (if already open) or [id]. In multi mode, add or remove id from the array.',
    solutionJsx: `import React, { useState } from 'react';

const FAQS = [
  {
    id: 1,
    question: 'What is JSX?',
    answer: 'JSX is a syntax extension that lets you write HTML-like markup inside JavaScript.'
  },
  {
    id: 2,
    question: 'What is useState?',
    answer: 'useState is a React hook that lets a component remember values between renders.'
  },
  {
    id: 3,
    question: 'Why do lists need keys?',
    answer: 'Keys help React identify which items changed, were added, or were removed.'
  },
  {
    id: 4,
    question: 'What are props?',
    answer: 'Props are read-only inputs passed from a parent component to a child component.'
  }
];

function App() {
  const [openIds, setOpenIds] = useState([1]);
  const [allowMultiple, setAllowMultiple] = useState(false);

  const toggleItem = (id) => {
    setOpenIds((prev) => {
      const isOpen = prev.includes(id);
      if (allowMultiple) {
        return isOpen ? prev.filter((item) => item !== id) : [...prev, id];
      }
      return isOpen ? [] : [id];
    });
  };

  const handleModeChange = (e) => {
    const checked = e.target.checked;
    setAllowMultiple(checked);
    if (!checked && openIds.length > 1) {
      setOpenIds([openIds[0]]);
    }
  };

  return (
    <div className="faq-page">
      <div className="faq-header">
        <h1>Frequently Asked Questions</h1>
        <label className="mode-toggle">
          <input
            type="checkbox"
            checked={allowMultiple}
            onChange={handleModeChange}
          />
          Allow multiple open
        </label>
      </div>

      <div className="accordion-list">
        {FAQS.map((faq) => {
          const isOpen = openIds.includes(faq.id);
          return (
            <div key={faq.id} className="accordion-item">
              <button
                type="button"
                className="accordion-trigger"
                aria-expanded={isOpen}
                onClick={() => toggleItem(faq.id)}
              >
                <span>{faq.question}</span>
                <span className="icon">{isOpen ? '-' : '+'}</span>
              </button>
              {isOpen && <div className="accordion-body">{faq.answer}</div>}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default App;`,
    solutionCss: `.faq-page {
  max-width: 560px;
  margin: 40px auto;
  padding: 24px;
  font-family: system-ui, sans-serif;
  background: #ffffff;
  border-radius: 12px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
}

.faq-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 16px;
}

.faq-header h1 {
  margin: 0;
  font-size: 20px;
}

.mode-toggle {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  color: #475569;
  cursor: pointer;
}

.accordion-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.accordion-item {
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  overflow: hidden;
}

.accordion-trigger {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 14px 16px;
  background: #f8fafc;
  border: none;
  font-size: 15px;
  font-weight: 600;
  text-align: left;
  cursor: pointer;
  color: #0f172a;
}

.accordion-trigger .icon {
  font-size: 18px;
  color: #2563eb;
}

.accordion-body {
  padding: 14px 16px;
  font-size: 14px;
  line-height: 1.5;
  color: #475569;
  background: #ffffff;
  border-top: 1px solid #e2e8f0;
}`
  },
  {
    id: 'REACT-CODE-08',
    title: 'Implement a Debounced Search',
    difficulty: 'Intermediate',
    estimatedMinutes: 30,
    description:
      'Build a search box that debounces user input by 500ms before updating the search results. Display both the live typed value and the debounced value so the behavior is easy to observe.',
    requirements: [
      'Update the input value immediately as the user types.',
      'Wait 500ms after the user stops typing before updating the debounced query.',
      'Cancel any pending timer in useEffect cleanup when the input changes again.',
      'Filter a local list of books using the debounced query and show a "Searching..." indicator while waiting.'
    ],
    expectedUi:
      'A search input at the top, a status line showing "Typed" vs "Debounced" query (or "Searching..."), and the filtered list of books below.',
    evaluationCriteria: [
      'Uses setTimeout inside useEffect and clears it with clearTimeout on cleanup.',
      'Does not trigger stale updates after rapid typing.',
      'Shows a clear visual difference between immediate input and debounced search.'
    ],
    starterJsx: `import React, { useState, useEffect } from 'react';

const BOOKS = [
  'Clean Code',
  'Eloquent JavaScript',
  'You Don\\'t Know JS',
  'Designing Data-Intensive Applications',
  'The Pragmatic Programmer',
  'Refactoring'
];

function App() {
  const [input, setInput] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');

  // TODO: Use useEffect with setTimeout(500) and clearTimeout cleanup

  return (
    <div className="debounce-app">
      <h1>Debounced Book Search</h1>
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Type to search books..."
      />
      <p>Debounced query: {debouncedQuery}</p>
    </div>
  );
}

export default App;`,
    starterCss: `.debounce-app {
  max-width: 500px;
  margin: 40px auto;
  padding: 24px;
  font-family: system-ui, sans-serif;
  background: #ffffff;
  border-radius: 12px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
}`,
    hint: 'Inside useEffect(() => { const timer = setTimeout(() => setDebouncedQuery(input), 500); return () => clearTimeout(timer); }, [input]).',
    solutionJsx: `import React, { useState, useEffect } from 'react';

const BOOKS = [
  'Clean Code',
  'Eloquent JavaScript',
  'You Dont Know JS',
  'Designing Data-Intensive Applications',
  'The Pragmatic Programmer',
  'Refactoring',
  'JavaScript: The Good Parts',
  'Learning React'
];

function App() {
  const [input, setInput] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(input);
    }, 500);

    return () => clearTimeout(timer);
  }, [input]);

  const isWaiting = input !== debouncedQuery;
  const normalized = debouncedQuery.trim().toLowerCase();
  const results = BOOKS.filter((book) =>
    book.toLowerCase().includes(normalized)
  );

  return (
    <div className="debounce-app">
      <h1>Debounced Book Search</h1>
      <input
        type="text"
        className="search-input"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Type to search books (500ms delay)..."
      />

      <div className="status-row">
        <span>Typed: &quot;{input}&quot;</span>
        <span>
          {isWaiting ? 'Waiting 500ms...' : 'Debounced: "' + debouncedQuery + '"'}
        </span>
      </div>

      {results.length === 0 ? (
        <p className="empty-msg">No books match your search.</p>
      ) : (
        <ul className="book-list">
          {results.map((book) => (
            <li key={book}>{book}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;`,
    solutionCss: `.debounce-app {
  max-width: 500px;
  margin: 40px auto;
  padding: 24px;
  font-family: system-ui, sans-serif;
  background: #ffffff;
  border-radius: 12px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
}

.debounce-app h1 {
  margin: 0 0 16px;
  font-size: 22px;
}

.search-input {
  width: 100%;
  padding: 10px 12px;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
  font-size: 14px;
  box-sizing: border-box;
}

.status-row {
  display: flex;
  justify-content: space-between;
  margin: 10px 0 16px;
  font-size: 12px;
  color: #64748b;
}

.book-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.book-list li {
  padding: 10px 12px;
  border-bottom: 1px solid #e2e8f0;
  color: #1e293b;
}

.empty-msg {
  color: #64748b;
  text-align: center;
}`
  },
  {
    id: 'REACT-CODE-09',
    title: 'Fetch and Display API Data (Offline Mock)',
    difficulty: 'Intermediate',
    estimatedMinutes: 30,
    description:
      'Simulate fetching user profiles from an API using a local async mock function (so it works 100% offline). Handle loading, success, error, and retry states cleanly.',
    requirements: [
      'Create an async mockFetchUsers(shouldFail) function that resolves after 700ms with mock user data or rejects with an error.',
      'Fetch users automatically on component mount using useEffect.',
      'Display a loading state while fetching.',
      'Display an error message with a "Retry" button if the fetch fails.',
      'Include a "Simulate Error" button so you can test the error and retry flow.'
    ],
    expectedUi:
      'A header with Refresh and Simulate Error buttons, a loading indicator when fetching, a red error box with Retry on failure, or a list of user cards on success.',
    evaluationCriteria: [
      'Tracks status/loading, data, and error states cleanly.',
      'Avoids setting state after unmount using a cancelled flag in useEffect.',
      'Allows retrying the failed request without reloading the page.'
    ],
    starterJsx: `import React, { useState, useEffect } from 'react';

const MOCK_USERS = [
  { id: 1, name: 'Aarav Sharma', role: 'Frontend Intern', email: 'aarav@example.com' },
  { id: 2, name: 'Priya Nair', role: 'UI Engineer', email: 'priya@example.com' },
  { id: 3, name: 'Rohan Verma', role: 'Backend Dev', email: 'rohan@example.com' }
];

function mockFetchUsers(shouldFail = false) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldFail) {
        reject(new Error('Network error: Unable to load users.'));
      } else {
        resolve(MOCK_USERS);
      }
    }, 700);
  });
}

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // TODO: Load users in useEffect and handle retry / simulate error

  return (
    <div className="api-app">
      <h1>Team Directory</h1>
      {loading && <p>Loading users...</p>}
    </div>
  );
}

export default App;`,
    starterCss: `.api-app {
  max-width: 540px;
  margin: 40px auto;
  padding: 24px;
  font-family: system-ui, sans-serif;
  background: #ffffff;
  border-radius: 12px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
}`,
    hint: 'Extract a loadUsers(shouldFail) async function. Call it inside useEffect on mount, and reuse it in the Refresh, Simulate Error, and Retry button handlers.',
    solutionJsx: `import React, { useState, useEffect, useCallback } from 'react';

const MOCK_USERS = [
  { id: 1, name: 'Aarav Sharma', role: 'Frontend Intern', email: 'aarav@example.com' },
  { id: 2, name: 'Priya Nair', role: 'UI Engineer', email: 'priya@example.com' },
  { id: 3, name: 'Rohan Verma', role: 'Backend Dev', email: 'rohan@example.com' },
  { id: 4, name: 'Sneha Patel', role: 'Product Designer', email: 'sneha@example.com' }
];

function mockFetchUsers(shouldFail = false) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldFail) {
        reject(new Error('Network error: Unable to load users.'));
      } else {
        resolve(MOCK_USERS);
      }
    }, 700);
  });
}

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadUsers = useCallback(async (shouldFail = false) => {
    setLoading(true);
    setError('');
    try {
      const data = await mockFetchUsers(shouldFail);
      setUsers(data);
    } catch (err) {
      setError(err.message);
      setUsers([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    mockFetchUsers(false)
      .then((data) => {
        if (!cancelled) setUsers(data);
      })
      .catch((err) => {
        if (!cancelled) setError(err.message);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="api-app">
      <div className="top-bar">
        <h1>Team Directory</h1>
        <div className="actions">
          <button type="button" onClick={() => loadUsers(false)}>
            Refresh
          </button>
          <button
            type="button"
            className="warn-btn"
            onClick={() => loadUsers(true)}
          >
            Simulate Error
          </button>
        </div>
      </div>

      {loading && <div className="info-box">Loading team members...</div>}

      {!loading && error && (
        <div className="error-box">
          <p>{error}</p>
          <button type="button" onClick={() => loadUsers(false)}>
            Retry
          </button>
        </div>
      )}

      {!loading && !error && (
        <ul className="user-list">
          {users.map((user) => (
            <li key={user.id} className="user-card">
              <div>
                <strong>{user.name}</strong>
                <div className="user-email">{user.email}</div>
              </div>
              <span className="role-badge">{user.role}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;`,
    solutionCss: `.api-app {
  max-width: 560px;
  margin: 40px auto;
  padding: 24px;
  font-family: system-ui, sans-serif;
  background: #ffffff;
  border-radius: 12px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
}

.top-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.top-bar h1 {
  margin: 0;
  font-size: 22px;
}

.actions {
  display: flex;
  gap: 8px;
}

.actions button,
.error-box button {
  padding: 8px 12px;
  border: none;
  border-radius: 6px;
  background: #2563eb;
  color: #ffffff;
  font-size: 13px;
  cursor: pointer;
}

.actions .warn-btn {
  background: #f59e0b;
}

.info-box {
  padding: 20px;
  text-align: center;
  background: #f8fafc;
  border-radius: 8px;
  color: #475569;
}

.error-box {
  padding: 16px;
  background: #fef2f2;
  border: 1px solid #fecaca;
  border-radius: 8px;
  color: #b91c1c;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.error-box p {
  margin: 0;
}

.user-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.user-card {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 14px;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
}

.user-email {
  font-size: 13px;
  color: #64748b;
}

.role-badge {
  font-size: 12px;
  padding: 4px 10px;
  background: #e0f2fe;
  color: #0369a1;
  border-radius: 999px;
}`
  },
  {
    id: 'REACT-CODE-10',
    title: 'Create a Product Listing Page',
    difficulty: 'Intermediate',
    estimatedMinutes: 35,
    description:
      'Build a responsive Product Listing Page with category filter pills, an "In Stock Only" checkbox, and product cards showing name, category, price, and stock status.',
    requirements: [
      'Render category filter buttons ("All", "Electronics", "Accessories", "Books").',
      'Include an "In Stock Only" toggle checkbox.',
      'Display matching products in a responsive CSS Grid of product cards.',
      'Show an "Out of Stock" badge on unavailable items and disable their "Add to Wishlist" button.',
      'Allow toggling a product in/out of the wishlist and show the wishlist count in the header.'
    ],
    expectedUi:
      'A header with title and wishlist counter, a filter bar with category pills and checkbox, and a multi-column grid of product cards.',
    evaluationCriteria: [
      'Combines multiple filter conditions cleanly in a single filter pass.',
      'Tracks wishlisted product IDs in state.',
      'Disables actions for out-of-stock items.'
    ],
    starterJsx: `import React, { useState } from 'react';

const PRODUCTS = [
  { id: 1, name: 'Wireless Mouse', category: 'Electronics', price: 29, inStock: true },
  { id: 2, name: 'Mechanical Keyboard', category: 'Electronics', price: 79, inStock: false },
  { id: 3, name: 'Laptop Stand', category: 'Accessories', price: 35, inStock: true },
  { id: 4, name: 'Clean Code Book', category: 'Books', price: 42, inStock: true },
  { id: 5, name: 'USB-C Hub', category: 'Accessories', price: 25, inStock: false }
];

function App() {
  const [category, setCategory] = useState('All');
  const [inStockOnly, setInStockOnly] = useState(false);

  // TODO: Filter products and implement wishlist toggle

  return (
    <div className="catalog-page">
      <h1>Campus Store</h1>
    </div>
  );
}

export default App;`,
    starterCss: `.catalog-page {
  max-width: 800px;
  margin: 32px auto;
  padding: 24px;
  font-family: system-ui, sans-serif;
}`,
    hint: 'Derive visibleProducts by checking (category === "All" || p.category === category) && (!inStockOnly || p.inStock). Store wishlist as an array of product IDs.',
    solutionJsx: `import React, { useState } from 'react';

const PRODUCTS = [
  { id: 1, name: 'Wireless Mouse', category: 'Electronics', price: 29, inStock: true },
  { id: 2, name: 'Mechanical Keyboard', category: 'Electronics', price: 79, inStock: false },
  { id: 3, name: 'Laptop Stand', category: 'Accessories', price: 35, inStock: true },
  { id: 4, name: 'Clean Code Book', category: 'Books', price: 42, inStock: true },
  { id: 5, name: 'USB-C Hub', category: 'Accessories', price: 25, inStock: false },
  { id: 6, name: 'Noise Cancelling Headphones', category: 'Electronics', price: 120, inStock: true }
];

const CATEGORIES = ['All', 'Electronics', 'Accessories', 'Books'];

function App() {
  const [category, setCategory] = useState('All');
  const [inStockOnly, setInStockOnly] = useState(false);
  const [wishlist, setWishlist] = useState([]);

  const visibleProducts = PRODUCTS.filter((product) => {
    const matchesCategory = category === 'All' || product.category === category;
    const matchesStock = !inStockOnly || product.inStock;
    return matchesCategory && matchesStock;
  });

  const toggleWishlist = (id) => {
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="catalog-page">
      <header className="catalog-header">
        <h1>Campus Store</h1>
        <span className="wishlist-pill">Wishlist: {wishlist.length}</span>
      </header>

      <div className="filters-bar">
        <div className="category-pills">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              className={'pill-btn ' + (category === cat ? 'active' : '')}
              onClick={() => setCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <label className="stock-toggle">
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={(e) => setInStockOnly(e.target.checked)}
          />
          In Stock Only
        </label>
      </div>

      {visibleProducts.length === 0 ? (
        <p className="empty-msg">No products match your filters.</p>
      ) : (
        <div className="product-grid">
          {visibleProducts.map((product) => {
            const isSaved = wishlist.includes(product.id);
            return (
              <div key={product.id} className="product-card">
                <div className="card-top">
                  <span className="cat-tag">{product.category}</span>
                  {!product.inStock && (
                    <span className="out-tag">Out of Stock</span>
                  )}
                </div>
                <h3>{product.name}</h3>
                <p className="price">\${product.price}</p>
                <button
                  type="button"
                  disabled={!product.inStock}
                  className={'wish-btn ' + (isSaved ? 'saved' : '')}
                  onClick={() => toggleWishlist(product.id)}
                >
                  {isSaved ? 'Saved in Wishlist' : 'Add to Wishlist'}
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default App;`,
    solutionCss: `.catalog-page {
  max-width: 820px;
  margin: 32px auto;
  padding: 24px;
  font-family: system-ui, sans-serif;
}

.catalog-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 18px;
}

.catalog-header h1 {
  margin: 0;
  font-size: 24px;
}

.wishlist-pill {
  padding: 6px 12px;
  background: #fce7f3;
  color: #be185d;
  border-radius: 999px;
  font-size: 13px;
  font-weight: 600;
}

.filters-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 20px;
}

.category-pills {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.pill-btn {
  padding: 7px 14px;
  border: 1px solid #cbd5e1;
  background: #ffffff;
  border-radius: 999px;
  cursor: pointer;
  font-size: 13px;
}

.pill-btn.active {
  background: #2563eb;
  color: #ffffff;
  border-color: #2563eb;
}

.stock-toggle {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 14px;
  cursor: pointer;
}

.product-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 16px;
}

.product-card {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.card-top {
  display: flex;
  justify-content: space-between;
  font-size: 12px;
}

.cat-tag {
  color: #475569;
  font-weight: 600;
}

.out-tag {
  color: #dc2626;
  font-weight: 600;
}

.product-card h3 {
  margin: 0;
  font-size: 16px;
  color: #0f172a;
}

.price {
  margin: 0;
  font-size: 18px;
  font-weight: 700;
  color: #2563eb;
}

.wish-btn {
  margin-top: auto;
  padding: 9px;
  border: none;
  border-radius: 8px;
  background: #f1f5f9;
  color: #0f172a;
  font-weight: 600;
  cursor: pointer;
}

.wish-btn.saved {
  background: #be185d;
  color: #ffffff;
}

.wish-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.empty-msg {
  text-align: center;
  color: #64748b;
  padding: 24px;
}`
  },
  {
    id: 'REACT-CODE-11',
    title: 'Create a Shopping Cart',
    difficulty: 'Advanced',
    estimatedMinutes: 40,
    description:
      'Build an interactive Shopping Cart application with a product list on the left and a live cart summary on the right. Users can add items, increment/decrement quantities, remove items, and see the live total.',
    requirements: [
      'Display a list of products with an "Add to Cart" button.',
      'If a product is already in the cart, clicking "Add to Cart" should increase its quantity instead of adding a duplicate row.',
      'Inside the cart, provide + and - buttons to adjust quantity and a "Remove" button.',
      'Automatically remove an item from the cart if its quantity is decremented to 0.',
      'Calculate and display total item count and total price, plus a "Clear Cart" button.'
    ],
    expectedUi:
      'A two-column layout: Available Products on the left, and Your Cart on the right with quantity controls and total price at the bottom.',
    evaluationCriteria: [
      'Updates nested item quantities immutably.',
      'Prevents duplicate cart entries for the same product ID.',
      'Computes totalItems and totalPrice using reduce without storing redundant state.'
    ],
    starterJsx: `import React, { useState } from 'react';

const PRODUCTS = [
  { id: 1, name: 'Notebook', price: 8 },
  { id: 2, name: 'Backpack', price: 45 },
  { id: 3, name: 'Water Bottle', price: 15 },
  { id: 4, name: 'Desk Lamp', price: 32 }
];

function App() {
  const [cart, setCart] = useState([]);

  // TODO: Implement addToCart, updateQuantity, removeFromCart, and totals

  return (
    <div className="shop-layout">
      <h1>Campus Shop</h1>
    </div>
  );
}

export default App;`,
    starterCss: `.shop-layout {
  max-width: 820px;
  margin: 32px auto;
  padding: 24px;
  font-family: system-ui, sans-serif;
}`,
    hint: 'In addToCart(product), check if cart.some((item) => item.id === product.id). If true, map over cart and increment quantity; otherwise append { ...product, quantity: 1 }.',
    solutionJsx: `import React, { useState } from 'react';

const PRODUCTS = [
  { id: 1, name: 'Notebook', price: 8 },
  { id: 2, name: 'Backpack', price: 45 },
  { id: 3, name: 'Water Bottle', price: 15 },
  { id: 4, name: 'Desk Lamp', price: 32 }
];

function App() {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const updateQuantity = (id, delta) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="shop-layout">
      <h1>Campus Shop</h1>
      <div className="columns">
        <section className="panel">
          <h2>Products</h2>
          <div className="product-list">
            {PRODUCTS.map((product) => (
              <div key={product.id} className="product-row">
                <div>
                  <strong>{product.name}</strong>
                  <div className="price-sub">\${product.price}</div>
                </div>
                <button
                  type="button"
                  className="add-btn"
                  onClick={() => addToCart(product)}
                >
                  Add to Cart
                </button>
              </div>
            ))}
          </div>
        </section>

        <section className="panel">
          <div className="cart-header">
            <h2>Cart ({totalItems})</h2>
            {cart.length > 0 && (
              <button
                type="button"
                className="clear-link"
                onClick={() => setCart([])}
              >
                Clear Cart
              </button>
            )}
          </div>

          {cart.length === 0 ? (
            <p className="empty-cart">Your cart is empty.</p>
          ) : (
            <>
              <div className="cart-list">
                {cart.map((item) => (
                  <div key={item.id} className="cart-row">
                    <div>
                      <strong>{item.name}</strong>
                      <div className="price-sub">
                        \${item.price} &times; {item.quantity} = \$
                        {item.price * item.quantity}
                      </div>
                    </div>
                    <div className="qty-controls">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, -1)}
                      >
                        -
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, 1)}
                      >
                        +
                      </button>
                      <button
                        type="button"
                        className="remove-btn"
                        onClick={() => removeFromCart(item.id)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              <div className="cart-total">
                <span>Total:</span>
                <strong>\${totalPrice}</strong>
              </div>
            </>
          )}
        </section>
      </div>
    </div>
  );
}

export default App;`,
    solutionCss: `.shop-layout {
  max-width: 840px;
  margin: 32px auto;
  padding: 24px;
  font-family: system-ui, sans-serif;
}

.shop-layout h1 {
  margin: 0 0 20px;
  font-size: 24px;
}

.columns {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 20px;
}

.panel {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 18px;
}

.panel h2 {
  margin: 0 0 14px;
  font-size: 18px;
}

.product-list,
.cart-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.product-row,
.cart-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: 10px;
  border-bottom: 1px solid #f1f5f9;
}

.price-sub {
  font-size: 13px;
  color: #64748b;
}

.add-btn {
  padding: 7px 12px;
  background: #2563eb;
  color: #ffffff;
  border: none;
  border-radius: 6px;
  cursor: pointer;
}

.cart-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.clear-link {
  background: none;
  border: none;
  color: #dc2626;
  cursor: pointer;
  font-size: 13px;
}

.qty-controls {
  display: flex;
  align-items: center;
  gap: 6px;
}

.qty-controls button {
  padding: 4px 9px;
  border: 1px solid #cbd5e1;
  background: #f8fafc;
  border-radius: 4px;
  cursor: pointer;
}

.qty-controls .remove-btn {
  background: #fee2e2;
  color: #b91c1c;
  border-color: #fecaca;
}

.cart-total {
  display: flex;
  justify-content: space-between;
  margin-top: 16px;
  padding-top: 12px;
  border-top: 2px solid #e2e8f0;
  font-size: 18px;
}

.empty-cart {
  color: #64748b;
  text-align: center;
  padding: 24px 0;
}`
  },
  {
    id: 'REACT-CODE-12',
    title: 'Implement a Sorting and Filtering System',
    difficulty: 'Advanced',
    estimatedMinutes: 35,
    description:
      'Build a Course Explorer that supports searching by title, filtering by difficulty level, and sorting by rating or duration (ascending/descending) simultaneously.',
    requirements: [
      'Provide a search input for course title.',
      'Provide a difficulty dropdown ("All", "Beginner", "Intermediate", "Advanced").',
      'Provide a sort dropdown ("Rating: High to Low", "Duration: Shortest First", "Title: A-Z").',
      'Include a "Reset Filters" button that restores all defaults.',
      'Never mutate the original data array when sorting.'
    ],
    expectedUi:
      'A control bar with search, difficulty select, sort select, and Reset button above a clean table or list of course cards.',
    evaluationCriteria: [
      'Creates a shallow copy ([...filtered].sort(...)) before sorting so state/constants are not mutated.',
      'Applies search, filter, and sort in a clean pipeline.',
      'Handles empty search results gracefully.'
    ],
    starterJsx: `import React, { useState } from 'react';

const COURSES = [
  { id: 1, title: 'HTML & CSS Basics', level: 'Beginner', hours: 6, rating: 4.6 },
  { id: 2, title: 'JavaScript Deep Dive', level: 'Intermediate', hours: 14, rating: 4.9 },
  { id: 3, title: 'React State Patterns', level: 'Advanced', hours: 10, rating: 4.8 },
  { id: 4, title: 'Git & GitHub', level: 'Beginner', hours: 4, rating: 4.5 },
  { id: 5, title: 'Node.js APIs', level: 'Intermediate', hours: 12, rating: 4.7 }
];

function App() {
  const [search, setSearch] = useState('');
  const [level, setLevel] = useState('All');
  const [sortBy, setSortBy] = useState('rating-desc');

  // TODO: Filter and sort COURSES without mutating the array

  return (
    <div className="explorer">
      <h1>Course Explorer</h1>
    </div>
  );
}

export default App;`,
    starterCss: `.explorer {
  max-width: 720px;
  margin: 36px auto;
  padding: 24px;
  font-family: system-ui, sans-serif;
  background: #ffffff;
  border-radius: 12px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
}`,
    hint: 'First filter COURSES by search and level. Then use [...filtered].sort((a, b) => ...) with a switch or if/else on sortBy.',
    solutionJsx: `import React, { useState } from 'react';

const COURSES = [
  { id: 1, title: 'HTML & CSS Basics', level: 'Beginner', hours: 6, rating: 4.6 },
  { id: 2, title: 'JavaScript Deep Dive', level: 'Intermediate', hours: 14, rating: 4.9 },
  { id: 3, title: 'React State Patterns', level: 'Advanced', hours: 10, rating: 4.8 },
  { id: 4, title: 'Git & GitHub', level: 'Beginner', hours: 4, rating: 4.5 },
  { id: 5, title: 'Node.js APIs', level: 'Intermediate', hours: 12, rating: 4.7 },
  { id: 6, title: 'System Design Intro', level: 'Advanced', hours: 16, rating: 4.9 }
];

function App() {
  const [search, setSearch] = useState('');
  const [level, setLevel] = useState('All');
  const [sortBy, setSortBy] = useState('rating-desc');

  const normalized = search.trim().toLowerCase();

  const filtered = COURSES.filter((course) => {
    const matchesSearch = course.title.toLowerCase().includes(normalized);
    const matchesLevel = level === 'All' || course.level === level;
    return matchesSearch && matchesLevel;
  });

  const sorted = [...filtered].sort((a, b) => {
    if (sortBy === 'rating-desc') return b.rating - a.rating;
    if (sortBy === 'hours-asc') return a.hours - b.hours;
    return a.title.localeCompare(b.title);
  });

  const handleReset = () => {
    setSearch('');
    setLevel('All');
    setSortBy('rating-desc');
  };

  return (
    <div className="explorer">
      <h1>Course Explorer</h1>
      <div className="controls">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search courses..."
        />

        <select value={level} onChange={(e) => setLevel(e.target.value)}>
          <option value="All">All Levels</option>
          <option value="Beginner">Beginner</option>
          <option value="Intermediate">Intermediate</option>
          <option value="Advanced">Advanced</option>
        </select>

        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          <option value="rating-desc">Rating: High to Low</option>
          <option value="hours-asc">Duration: Shortest First</option>
          <option value="title-asc">Title: A-Z</option>
        </select>

        <button type="button" className="reset-btn" onClick={handleReset}>
          Reset
        </button>
      </div>

      {sorted.length === 0 ? (
        <p className="empty-msg">No courses match your criteria.</p>
      ) : (
        <ul className="course-list">
          {sorted.map((course) => (
            <li key={course.id} className="course-row">
              <div>
                <strong>{course.title}</strong>
                <div className="meta">
                  {course.level} &bull; {course.hours} hrs
                </div>
              </div>
              <span className="rating-badge">{course.rating} / 5</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;`,
    solutionCss: `.explorer {
  max-width: 740px;
  margin: 36px auto;
  padding: 24px;
  font-family: system-ui, sans-serif;
  background: #ffffff;
  border-radius: 12px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
}

.explorer h1 {
  margin: 0 0 16px;
  font-size: 22px;
}

.controls {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 20px;
}

.controls input,
.controls select {
  padding: 8px 10px;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
  font-size: 14px;
}

.controls input {
  flex: 1;
  min-width: 160px;
}

.reset-btn {
  padding: 8px 14px;
  background: #e2e8f0;
  border: none;
  border-radius: 8px;
  cursor: pointer;
}

.course-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.course-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 14px;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
}

.meta {
  font-size: 13px;
  color: #64748b;
  margin-top: 2px;
}

.rating-badge {
  font-size: 13px;
  font-weight: 700;
  padding: 4px 10px;
  background: #fef3c7;
  color: #b45309;
  border-radius: 999px;
}

.empty-msg {
  text-align: center;
  color: #64748b;
  padding: 24px 0;
}`
  },
  {
    id: 'REACT-CODE-13',
    title: 'Build a Reusable Dropdown',
    difficulty: 'Intermediate',
    estimatedMinutes: 30,
    description:
      'Create a custom reusable Dropdown component (without using native <select>) that opens a menu of options, highlights the selected option, and closes when an option is clicked or when clicking outside.',
    requirements: [
      'Build a reusable <Dropdown options={...} value={...} onChange={...} placeholder="..." /> component.',
      'Toggle the menu open/closed when clicking the trigger button.',
      'Close the dropdown when clicking outside of it using useRef and useEffect.',
      'Select an option, update the displayed label, and close the menu.',
      'Render two independent Dropdowns in App (e.g., Country and Role).'
    ],
    expectedUi:
      'Two labeled custom dropdown buttons. Clicking one opens a floating menu below it with hover and selected states.',
    evaluationCriteria: [
      'Uses useRef to detect outside clicks with containerRef.current.contains(e.target).',
      'Cleans up the document mousedown listener on unmount.',
      'Components are truly reusable and independent.'
    ],
    starterJsx: `import React, { useState, useRef, useEffect } from 'react';

function Dropdown({ label, options, value, onChange, placeholder }) {
  const [isOpen, setIsOpen] = useState(false);

  // TODO: Add useRef + outside-click useEffect and render menu

  return (
    <div className="dropdown">
      <label>{label}</label>
      <button type="button" onClick={() => setIsOpen(!isOpen)}>
        {value || placeholder}
      </button>
    </div>
  );
}

function App() {
  const [role, setRole] = useState('');

  return (
    <div className="dropdown-demo">
      <h1>Reusable Dropdown</h1>
      <Dropdown
        label="Select Role"
        options={['Frontend', 'Backend', 'Fullstack']}
        value={role}
        onChange={setRole}
        placeholder="Choose a role..."
      />
    </div>
  );
}

export default App;`,
    starterCss: `.dropdown-demo {
  max-width: 440px;
  margin: 40px auto;
  padding: 24px;
  font-family: system-ui, sans-serif;
  background: #ffffff;
  border-radius: 12px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
}`,
    hint: 'Attach ref={containerRef} to the outer dropdown wrapper. In useEffect, listen to "mousedown" on document; if containerRef.current && !containerRef.current.contains(e.target), call setIsOpen(false).',
    solutionJsx: `import React, { useState, useRef, useEffect } from 'react';

function Dropdown({ label, options, value, onChange, placeholder = 'Select...' }) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const selectedOption = options.find((opt) => opt.value === value);

  return (
    <div className="dropdown" ref={containerRef}>
      {label && <span className="dropdown-label">{label}</span>}
      <button
        type="button"
        className="dropdown-trigger"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((prev) => !prev)}
      >
        <span>{selectedOption ? selectedOption.label : placeholder}</span>
        <span className="chevron">{isOpen ? '▲' : '▼'}</span>
      </button>

      {isOpen && (
        <ul className="dropdown-menu" role="listbox">
          {options.map((option) => (
            <li
              key={option.value}
              role="option"
              aria-selected={option.value === value}
              className={
                'dropdown-option ' + (option.value === value ? 'selected' : '')
              }
              onClick={() => {
                onChange(option.value);
                setIsOpen(false);
              }}
            >
              {option.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

const ROLE_OPTIONS = [
  { value: 'frontend', label: 'Frontend Developer' },
  { value: 'backend', label: 'Backend Developer' },
  { value: 'fullstack', label: 'Fullstack Developer' }
];

const COUNTRY_OPTIONS = [
  { value: 'in', label: 'India' },
  { value: 'us', label: 'United States' },
  { value: 'uk', label: 'United Kingdom' }
];

function App() {
  const [role, setRole] = useState('');
  const [country, setCountry] = useState('');

  return (
    <div className="dropdown-demo">
      <h1>Profile Preferences</h1>
      <div className="fields-stack">
        <Dropdown
          label="Role"
          options={ROLE_OPTIONS}
          value={role}
          onChange={setRole}
          placeholder="Choose your role..."
        />
        <Dropdown
          label="Country"
          options={COUNTRY_OPTIONS}
          value={country}
          onChange={setCountry}
          placeholder="Choose your country..."
        />
      </div>
      <p className="summary-text">
        Selected: {role || 'None'} | {country || 'None'}
      </p>
    </div>
  );
}

export default App;`,
    solutionCss: `.dropdown-demo {
  max-width: 440px;
  margin: 40px auto;
  padding: 24px;
  font-family: system-ui, sans-serif;
  background: #ffffff;
  border-radius: 12px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
}

.dropdown-demo h1 {
  margin: 0 0 18px;
  font-size: 22px;
}

.fields-stack {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.dropdown {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.dropdown-label {
  font-size: 13px;
  font-weight: 600;
  color: #334155;
}

.dropdown-trigger {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 12px;
  background: #ffffff;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
  font-size: 14px;
  cursor: pointer;
}

.chevron {
  font-size: 11px;
  color: #64748b;
}

.dropdown-menu {
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  margin: 4px 0 0;
  padding: 4px;
  list-style: none;
  background: #ffffff;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.12);
  z-index: 10;
}

.dropdown-option {
  padding: 8px 10px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 14px;
}

.dropdown-option:hover {
  background: #f1f5f9;
}

.dropdown-option.selected {
  background: #dbeafe;
  color: #1d4ed8;
  font-weight: 600;
}

.summary-text {
  margin-top: 20px;
  font-size: 13px;
  color: #475569;
}`
  },
  {
    id: 'REACT-CODE-14',
    title: 'Create a Multi-Step Form',
    difficulty: 'Advanced',
    estimatedMinutes: 40,
    description:
      'Build a 3-step onboarding wizard (Step 1: Personal Info, Step 2: Education, Step 3: Review & Submit) with step indicators, Back/Next navigation, and per-step validation.',
    requirements: [
      'Show a step progress indicator (Step 1 of 3, Step 2 of 3, Step 3 of 3).',
      'Preserve entered data when moving Back and Next between steps.',
      'Validate the current step before allowing the user to click Next.',
      'Show a summary of all entered fields on Step 3 before final submission.',
      'Show a confirmation screen after submitting, with a "Start Over" button.'
    ],
    expectedUi:
      'A centered wizard card with a 3-step progress bar at the top, form fields for the active step, and Back / Next / Submit buttons at the bottom.',
    evaluationCriteria: [
      'Maintains a single unified formData state across all steps.',
      'Validates only the current step fields before advancing.',
      'Handles final submission and reset cleanly.'
    ],
    starterJsx: `import React, { useState } from 'react';

function App() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    college: '',
    year: '2nd Year'
  });

  // TODO: Implement step navigation, validation, and review step

  return (
    <div className="wizard-card">
      <h1>Student Onboarding (Step {step} of 3)</h1>
    </div>
  );
}

export default App;`,
    starterCss: `.wizard-card {
  max-width: 480px;
  margin: 40px auto;
  padding: 24px;
  font-family: system-ui, sans-serif;
  background: #ffffff;
  border-radius: 12px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
}`,
    hint: 'Use a single formData object in App. On Next, check only the fields for the current step (e.g., if step === 1 check fullName and email; if step === 2 check college).',
    solutionJsx: `import React, { useState } from 'react';

function App() {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    college: '',
    year: '2nd Year'
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setError('');
  };

  const handleNext = () => {
    if (step === 1) {
      if (!formData.fullName.trim() || !formData.email.includes('@')) {
        setError('Please enter your name and a valid email.');
        return;
      }
    }
    if (step === 2) {
      if (!formData.college.trim()) {
        setError('Please enter your college name.');
        return;
      }
    }
    setError('');
    setStep((prev) => prev + 1);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleReset = () => {
    setFormData({ fullName: '', email: '', college: '', year: '2nd Year' });
    setStep(1);
    setSubmitted(false);
    setError('');
  };

  if (submitted) {
    return (
      <div className="wizard-card">
        <h2>Registration Complete!</h2>
        <p>Welcome aboard, {formData.fullName}.</p>
        <button type="button" className="primary-btn" onClick={handleReset}>
          Start Over
        </button>
      </div>
    );
  }

  return (
    <div className="wizard-card">
      <div className="steps-bar">
        {[1, 2, 3].map((num) => (
          <div
            key={num}
            className={'step-pill ' + (step >= num ? 'active' : '')}
          >
            Step {num}
          </div>
        ))}
      </div>

      <form onSubmit={handleSubmit}>
        {step === 1 && (
          <div className="step-content">
            <h2>Personal Info</h2>
            <label>
              Full Name
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
              />
            </label>
            <label>
              Email
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
              />
            </label>
          </div>
        )}

        {step === 2 && (
          <div className="step-content">
            <h2>Education</h2>
            <label>
              College Name
              <input
                type="text"
                name="college"
                value={formData.college}
                onChange={handleChange}
              />
            </label>
            <label>
              Current Year
              <select name="year" value={formData.year} onChange={handleChange}>
                <option value="1st Year">1st Year</option>
                <option value="2nd Year">2nd Year</option>
                <option value="3rd Year">3rd Year</option>
                <option value="4th Year">4th Year</option>
              </select>
            </label>
          </div>
        )}

        {step === 3 && (
          <div className="step-content">
            <h2>Review Details</h2>
            <div className="review-box">
              <p><strong>Name:</strong> {formData.fullName}</p>
              <p><strong>Email:</strong> {formData.email}</p>
              <p><strong>College:</strong> {formData.college}</p>
              <p><strong>Year:</strong> {formData.year}</p>
            </div>
          </div>
        )}

        {error && <p className="error-msg">{error}</p>}

        <div className="nav-buttons">
          {step > 1 && (
            <button
              type="button"
              className="secondary-btn"
              onClick={() => {
                setError('');
                setStep((prev) => prev - 1);
              }}
            >
              Back
            </button>
          )}
          {step < 3 ? (
            <button type="button" className="primary-btn" onClick={handleNext}>
              Next
            </button>
          ) : (
            <button type="submit" className="primary-btn">
              Submit
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

export default App;`,
    solutionCss: `.wizard-card {
  max-width: 480px;
  margin: 40px auto;
  padding: 24px;
  font-family: system-ui, sans-serif;
  background: #ffffff;
  border-radius: 12px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
}

.steps-bar {
  display: flex;
  gap: 8px;
  margin-bottom: 20px;
}

.step-pill {
  flex: 1;
  text-align: center;
  padding: 8px;
  font-size: 13px;
  font-weight: 600;
  border-radius: 6px;
  background: #f1f5f9;
  color: #64748b;
}

.step-pill.active {
  background: #2563eb;
  color: #ffffff;
}

.step-content {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.step-content h2 {
  margin: 0 0 4px;
  font-size: 18px;
}

.step-content label {
  display: flex;
  flex-direction: column;
  gap: 5px;
  font-size: 14px;
  font-weight: 600;
}

.step-content input,
.step-content select {
  padding: 10px;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
  font-size: 14px;
}

.review-box {
  background: #f8fafc;
  padding: 14px;
  border-radius: 8px;
  border: 1px solid #e2e8f0;
}

.review-box p {
  margin: 6px 0;
  font-size: 14px;
}

.error-msg {
  color: #dc2626;
  font-size: 13px;
  margin: 12px 0 0;
}

.nav-buttons {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 20px;
}

.primary-btn {
  padding: 10px 18px;
  background: #2563eb;
  color: #ffffff;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
}

.secondary-btn {
  padding: 10px 18px;
  background: #e2e8f0;
  color: #1e293b;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
}`
  },
  {
    id: 'REACT-CODE-15',
    title: 'Build a Dashboard with Reusable Components',
    difficulty: 'Advanced',
    estimatedMinutes: 45,
    description:
      'Build a Student Analytics Dashboard composed of reusable components: <StatCard />, <StatusBadge />, and <ActivityTable />. Support switching time ranges ("This Week" vs "This Month") to update the dashboard metrics.',
    requirements: [
      'Create a reusable <StatCard title value change /> component.',
      'Create a reusable <StatusBadge status /> component with distinct colors for "Completed", "In Progress", and "Pending".',
      'Create an <ActivityTable rows /> component that renders recent tasks using StatusBadge.',
      'Add a time-range toggle ("This Week" / "This Month") that updates the StatCard numbers.',
      'Keep App clean by composing these reusable components.'
    ],
    expectedUi:
      'A dashboard layout with a top bar and time-range toggle, a row of 3 KPI stat cards, and a recent activity table below.',
    evaluationCriteria: [
      'Cleanly decomposes the UI into reusable, prop-driven components.',
      'Uses consistent styling and status variants.',
      'Updates metrics dynamically when the selected time range changes.'
    ],
    starterJsx: `import React, { useState } from 'react';

function StatCard({ title, value, change }) {
  return (
    <div className="stat-card">
      <span>{title}</span>
      <strong>{value}</strong>
      <small>{change}</small>
    </div>
  );
}

function App() {
  const [range, setRange] = useState('week');

  // TODO: Add StatusBadge, ActivityTable, and time-range switching

  return (
    <div className="dashboard">
      <h1>Learning Dashboard</h1>
      <StatCard title="Problems Solved" value={14} change="+4 vs last week" />
    </div>
  );
}

export default App;`,
    starterCss: `.dashboard {
  max-width: 820px;
  margin: 32px auto;
  padding: 24px;
  font-family: system-ui, sans-serif;
}`,
    hint: 'Store metrics in an object keyed by range: METRICS[range] so switching between "week" and "month" cleanly updates all StatCards.',
    solutionJsx: `import React, { useState } from 'react';

const METRICS = {
  week: [
    { id: 1, title: 'Problems Solved', value: 14, change: '+4 from last week' },
    { id: 2, title: 'Study Hours', value: '11.5h', change: '+2.0h from last week' },
    { id: 3, title: 'Quiz Accuracy', value: '86%', change: '+5% from last week' }
  ],
  month: [
    { id: 1, title: 'Problems Solved', value: 52, change: '+15 from last month' },
    { id: 2, title: 'Study Hours', value: '44.0h', change: '+6.5h from last month' },
    { id: 3, title: 'Quiz Accuracy', value: '89%', change: '+7% from last month' }
  ]
};

const ACTIVITIES = [
  { id: 1, task: 'Build a Todo App', topic: 'React State', status: 'Completed' },
  { id: 2, task: 'Implement Debounced Search', topic: 'Hooks', status: 'In Progress' },
  { id: 3, task: 'Build a Shopping Cart', topic: 'Derived State', status: 'Pending' }
];

function StatCard({ title, value, change }) {
  return (
    <div className="stat-card">
      <span className="stat-title">{title}</span>
      <strong className="stat-value">{value}</strong>
      <span className="stat-change">{change}</span>
    </div>
  );
}

function StatusBadge({ status }) {
  const classMap = {
    Completed: 'badge-green',
    'In Progress': 'badge-blue',
    Pending: 'badge-amber'
  };
  return (
    <span className={'status-badge ' + (classMap[status] || '')}>
      {status}
    </span>
  );
}

function ActivityTable({ rows }) {
  return (
    <div className="table-card">
      <h2>Recent Activity</h2>
      <table className="activity-table">
        <thead>
          <tr>
            <th>Challenge</th>
            <th>Topic</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id}>
              <td>{row.task}</td>
              <td>{row.topic}</td>
              <td>
                <StatusBadge status={row.status} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function App() {
  const [range, setRange] = useState('week');

  return (
    <div className="dashboard">
      <header className="dash-header">
        <h1>Learning Dashboard</h1>
        <div className="range-toggle">
          <button
            type="button"
            className={range === 'week' ? 'active' : ''}
            onClick={() => setRange('week')}
          >
            This Week
          </button>
          <button
            type="button"
            className={range === 'month' ? 'active' : ''}
            onClick={() => setRange('month')}
          >
            This Month
          </button>
        </div>
      </header>

      <div className="stats-grid">
        {METRICS[range].map((metric) => (
          <StatCard
            key={metric.id}
            title={metric.title}
            value={metric.value}
            change={metric.change}
          />
        ))}
      </div>

      <ActivityTable rows={ACTIVITIES} />
    </div>
  );
}

export default App;`,
    solutionCss: `.dashboard {
  max-width: 820px;
  margin: 32px auto;
  padding: 24px;
  font-family: system-ui, sans-serif;
}

.dash-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 20px;
}

.dash-header h1 {
  margin: 0;
  font-size: 24px;
}

.range-toggle {
  display: flex;
  background: #e2e8f0;
  padding: 4px;
  border-radius: 8px;
  gap: 4px;
}

.range-toggle button {
  padding: 6px 12px;
  border: none;
  background: transparent;
  border-radius: 6px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
}

.range-toggle button.active {
  background: #ffffff;
  color: #2563eb;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
  gap: 16px;
  margin-bottom: 24px;
}

.stat-card {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 18px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.stat-title {
  font-size: 13px;
  color: #64748b;
}

.stat-value {
  font-size: 28px;
  color: #0f172a;
}

.stat-change {
  font-size: 12px;
  color: #16a34a;
}

.table-card {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 18px;
}

.table-card h2 {
  margin: 0 0 12px;
  font-size: 18px;
}

.activity-table {
  width: 100%;
  border-collapse: collapse;
}

.activity-table th,
.activity-table td {
  text-align: left;
  padding: 10px 8px;
  border-bottom: 1px solid #f1f5f9;
  font-size: 14px;
}

.activity-table th {
  color: #64748b;
  font-weight: 600;
}

.status-badge {
  font-size: 12px;
  font-weight: 600;
  padding: 4px 10px;
  border-radius: 999px;
}

.badge-green {
  background: #dcfce7;
  color: #166534;
}

.badge-blue {
  background: #dbeafe;
  color: #1d4ed8;
}

.badge-amber {
  background: #fef3c7;
  color: #b45309;
}`
  }
];
