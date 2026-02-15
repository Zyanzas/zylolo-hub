import React from 'react';
import AssistantControlCenter from '../../components/AssistantControlCenter';

const requirements = [
  'Desktop bridge app (Node/Electron/Tauri) listening for signed commands.',
  'Mobile bridge (React Native, Flutter, or native app) with secure push channel.',
  'Command API with per-device permissions + audit logs.',
  'Human confirmation flow for sensitive actions (payments, deletes, messages).',
];

export default function AssistantPage(): JSX.Element {
  return (
    <main className="mx-auto mt-6 w-full max-w-5xl space-y-8 px-4 pb-12 lg:px-0">
      <AssistantControlCenter />

      <section className="grid gap-6 md:grid-cols-2">
        <article className="rounded-2xl border border-zinc-200 p-5 dark:border-zinc-800">
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">How this works</h2>
          <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm text-zinc-700 dark:text-zinc-300">
            <li>You speak or type a command.</li>
            <li>The AI parses intent + target device.</li>
            <li>A secure command is sent to a trusted device bridge.</li>
            <li>Bridge executes and returns result back to the assistant UI.</li>
          </ol>
        </article>

        <article className="rounded-2xl border border-zinc-200 p-5 dark:border-zinc-800">
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">Production checklist</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-zinc-700 dark:text-zinc-300">
            {requirements.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>
      </section>
    </main>
  );
}
