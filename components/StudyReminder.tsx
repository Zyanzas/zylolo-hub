'use client';

import { useEffect, useMemo, useState } from 'react';

const REMINDER_INTERVAL_MS = 60 * 60 * 1000;

function formatTime(ms: number): string {
  const totalSeconds = Math.max(0, Math.floor(ms / 1000));
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

function sendReminder(): void {
  const message = "It's study time! Take a moment to focus on your learning goals.";

  if (typeof window !== 'undefined' && 'Notification' in window && Notification.permission === 'granted') {
    new Notification('📚 Study Reminder', { body: message });
  }

  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    const utterance = new SpeechSynthesisUtterance(message);
    utterance.rate = 1;
    window.speechSynthesis.speak(utterance);
  }

  alert('📚 Study Reminder: time to study!');
}

export function StudyReminder(): JSX.Element {
  const [isEnabled, setIsEnabled] = useState(false);
  const [nextReminderAt, setNextReminderAt] = useState<number | null>(null);
  const [timeLeft, setTimeLeft] = useState(REMINDER_INTERVAL_MS);

  useEffect(() => {
    if (!isEnabled) {
      setNextReminderAt(null);
      setTimeLeft(REMINDER_INTERVAL_MS);
      return;
    }

    const firstReminder = Date.now() + REMINDER_INTERVAL_MS;
    setNextReminderAt(firstReminder);

    const interval = window.setInterval(() => {
      sendReminder();
      setNextReminderAt(Date.now() + REMINDER_INTERVAL_MS);
    }, REMINDER_INTERVAL_MS);

    return () => window.clearInterval(interval);
  }, [isEnabled]);

  useEffect(() => {
    if (!isEnabled || !nextReminderAt) return;

    const ticker = window.setInterval(() => {
      setTimeLeft(Math.max(0, nextReminderAt - Date.now()));
    }, 1000);

    return () => window.clearInterval(ticker);
  }, [isEnabled, nextReminderAt]);

  const buttonLabel = useMemo(() => (isEnabled ? 'Stop reminders' : 'Start hourly reminders'), [isEnabled]);

  const requestNotifications = async () => {
    if (!('Notification' in window)) return;
    if (Notification.permission === 'default') {
      await Notification.requestPermission();
    }
  };

  const handleToggle = async () => {
    if (!isEnabled) {
      await requestNotifications();
    }

    setIsEnabled((prev) => !prev);
  };

  return (
    <section className="rounded-xl border border-zinc-200 bg-zinc-50 p-5 shadow-sm dark:border-zinc-700 dark:bg-zinc-900">
      <h2 className="text-xl font-semibold">AI Study Reminder Agent</h2>
      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-300">
        I can remind you every hour to study with a browser alert, optional desktop notification, and voice
        prompt.
      </p>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <button
          className="rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
          onClick={handleToggle}
          type="button"
        >
          {buttonLabel}
        </button>
        <button
          className="rounded-md border border-zinc-300 px-4 py-2 text-sm font-medium transition hover:bg-zinc-200 dark:border-zinc-600 dark:hover:bg-zinc-800"
          onClick={sendReminder}
          type="button"
        >
          Test reminder now
        </button>
      </div>

      <p className="mt-4 text-sm">
        {isEnabled ? `Next reminder in ${formatTime(timeLeft)}.` : 'Reminders are currently turned off.'}
      </p>
    </section>
  );
}
