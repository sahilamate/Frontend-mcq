import React, { useState } from 'react';
import { Menu, Sun, Moon, RotateCcw, Flame } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Button } from '../common/Button';
import { Modal } from '../common/Modal';
import './Topbar.css';

export function Topbar({ onMenuClick }) {
  const { state, toggleTheme, resetAllProgress } = useApp();
  const [confirmOpen, setConfirmOpen] = useState(false);

  const handleReset = () => {
    resetAllProgress();
    setConfirmOpen(false);
  };

  return (
    <>
      <header className="app-topbar">
        <div className="topbar-left">
          <button
            type="button"
            className="topbar-menu-btn"
            onClick={onMenuClick}
            aria-label="Open menu"
          >
            <Menu size={20} />
          </button>
          <span className="topbar-tagline">
            Frontend Assessment Prep — 750 MCQs, 45 Coding Labs &amp; Real 115-Mark Mock Exam
          </span>
        </div>

        <div className="topbar-actions">
          <div className="topbar-streak" title="Daily practice streak">
            <Flame size={15} />
            <span>{state.dailyChallenge.streak} day streak</span>
          </div>

          <Button
            variant="ghost"
            size="sm"
            onClick={toggleTheme}
            title={state.theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {state.theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
          </Button>

          <Button
            variant="outline"
            size="sm"
            onClick={() => setConfirmOpen(true)}
            title="Reset all saved progress"
          >
            <RotateCcw size={15} />
            <span className="topbar-reset-label">Reset Progress</span>
          </Button>
        </div>
      </header>

      <Modal
        isOpen={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        title="Reset All Progress?"
        footer={
          <>
            <Button variant="secondary" onClick={() => setConfirmOpen(false)}>
              Cancel
            </Button>
            <Button variant="danger" onClick={handleReset}>
              Yes, Reset Everything
            </Button>
          </>
        }
      >
        <p>
          This will clear all your attempted questions, test scores, bookmarks, personal notes,
          daily streak, and saved code from this browser. This action cannot be undone.
        </p>
      </Modal>
    </>
  );
}
