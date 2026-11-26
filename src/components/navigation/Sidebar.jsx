import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  FileCode2,
  Palette,
  Braces,
  Atom,
  Rocket,
  Terminal,
  Code2,
  ClipboardCheck,
  BarChart3,
  BookmarkCheck,
  X,
} from 'lucide-react';
import './Sidebar.css';

const NAV_GROUPS = [
  {
    label: 'Overview',
    items: [
      { to: '/', label: 'Dashboard', icon: LayoutDashboard },
      { to: '/mock-exam', label: 'Real Exam Simulation', icon: ClipboardCheck },
    ],
  },
  {
    label: 'MCQ Practice (750)',
    items: [
      { to: '/practice/html', label: 'HTML (150)', icon: FileCode2 },
      { to: '/practice/css', label: 'CSS (150)', icon: Palette },
      { to: '/practice/javascript', label: 'JavaScript (150)', icon: Braces },
      { to: '/practice/react', label: 'React.js (150)', icon: Atom },
      { to: '/practice/production', label: 'Production & Vercel', icon: Rocket },
    ],
  },
  {
    label: 'Coding Labs',
    items: [
      { to: '/coding/js', label: 'JS Coding (30)', icon: Terminal },
      { to: '/coding/react', label: 'React IDE (15)', icon: Code2 },
    ],
  },
  {
    label: 'Review & Insights',
    items: [
      { to: '/analytics', label: 'Analytics', icon: BarChart3 },
      { to: '/revision', label: 'Revision & Notes', icon: BookmarkCheck },
    ],
  },
];

export function Sidebar({ isOpen, onClose }) {
  return (
    <>
      {isOpen && <div className="sidebar-backdrop" onClick={onClose} />}
      <aside className={`app-sidebar ${isOpen ? 'app-sidebar--open' : ''}`}>
        <div className="sidebar-brand">
          <div className="sidebar-logo">FP</div>
          <div>
            <div className="sidebar-brand-title">FrontendPrep</div>
            <div className="sidebar-brand-sub">Assessment Mastery</div>
          </div>
          <button
            type="button"
            className="sidebar-close-btn"
            onClick={onClose}
            aria-label="Close sidebar"
          >
            <X size={18} />
          </button>
        </div>

        <nav className="sidebar-nav">
          {NAV_GROUPS.map((group) => (
            <div key={group.label} className="sidebar-group">
              <div className="sidebar-group-label">{group.label}</div>
              {group.items.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === '/'}
                    onClick={onClose}
                    className={({ isActive }) =>
                      `sidebar-link ${isActive ? 'sidebar-link--active' : ''}`
                    }
                  >
                    <Icon size={17} />
                    <span>{item.label}</span>
                  </NavLink>
                );
              })}
            </div>
          ))}
        </nav>
      </aside>
    </>
  );
}
