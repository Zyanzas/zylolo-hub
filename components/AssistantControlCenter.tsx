'use client';

import React, { useMemo, useState } from 'react';

type Device = 'desktop' | 'mobile';

type Action = {
  label: string;
  command: string;
  result: string;
};

const actionsByDevice: Record<Device, Action[]> = {
  desktop: [
    {
      label: 'Open Spotify on my laptop',
      command: 'open_app spotify',
      result: 'Spotify launch request queued on desktop bridge.',
    },
    {
      label: 'Mute the system volume',
      command: 'set_volume 0',
      result: 'Desktop system volume set to 0%.',
    },
    {
      label: 'Start focus mode for 45 minutes',
      command: 'focus_mode 45',
      result: 'Focus mode started with notifications paused.',
    },
  ],
  mobile: [
    {
      label: 'Send ETA to Mom',
      command: 'send_sms +1••• "On my way, 10 mins"',
      result: 'SMS prepared in mobile bridge for approval.',
    },
    {
      label: 'Turn on hotspot',
      command: 'toggle_hotspot on',
      result: 'Mobile hotspot switched on.',
    },
    {
      label: 'Open Maps to office',
      command: 'navigate office',
      result: 'Navigation opened with live traffic updates.',
    },
  ],
};

export default function AssistantControlCenter(): JSX.Element {
  const [device, setDevice] = useState<Device>('desktop');
  const [status, setStatus] = useState('Choose a task to run through your assistant.');

  const actions = useMemo(() => actionsByDevice[device], [device]);

  return (
    <section className="rounded-3xl border border-zinc-200 bg-zinc-50 p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm font-medium uppercase tracking-wide text-cyan-600">Virtual AI Assistant</p>
          <h1 className="mt-1 text-2xl font-semibold text-zinc-900 dark:text-zinc-50">Control your PC + mobile from one place</h1>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-300">
            Trigger device actions, automate routines, and keep a human-approval step for sensitive commands.
          </p>
        </div>
        <div className="inline-flex rounded-full border border-zinc-300 bg-white p-1 dark:border-zinc-700 dark:bg-zinc-950">
          {(['desktop', 'mobile'] as const).map((value) => (
            <button
              key={value}
              onClick={() => {
                setDevice(value);
                setStatus(`Ready to execute ${value} actions.`);
              }}
              className={`rounded-full px-4 py-2 text-sm font-medium capitalize transition ${
                device === value
                  ? 'bg-cyan-500 text-white'
                  : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-white'
              }`}
            >
              {value}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-3 md:grid-cols-3">
        {actions.map((action) => (
          <button
            key={action.command}
            className="rounded-2xl border border-zinc-200 bg-white p-4 text-left text-sm transition hover:border-cyan-400 hover:shadow-sm dark:border-zinc-700 dark:bg-zinc-950"
            onClick={() => setStatus(`${action.result} (command: ${action.command})`)}
          >
            <p className="font-medium text-zinc-900 dark:text-zinc-100">{action.label}</p>
            <p className="mt-2 font-mono text-xs text-zinc-500">{action.command}</p>
          </button>
        ))}
      </div>

      <div className="mt-5 rounded-xl border border-dashed border-cyan-300 bg-cyan-50 p-4 text-sm text-cyan-900 dark:border-cyan-800 dark:bg-cyan-950/30 dark:text-cyan-100">
        <p className="font-semibold">Assistant status</p>
        <p className="mt-1">{status}</p>
      </div>
    </section>
  );
}
