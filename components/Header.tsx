import React from 'react';
import Link from 'next/link';
import SiteLogo from './logos/SiteLogo';
import { GlobalData } from '../lib/types';

export default function Header({ name }: { name: GlobalData }): JSX.Element {
  return (
    <header className="sticky top-0 z-10 mx-auto bg-white/75 backdrop-blur-lg dark:bg-zinc-950/75">
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-4 py-2 lg:px-0">
        <SiteLogo siteData={name} />
        <Link
          href="/assistant"
          className="rounded-full border border-cyan-500 px-4 py-1 text-sm font-medium text-cyan-700 transition hover:bg-cyan-500 hover:text-white dark:text-cyan-300"
        >
          AI Assistant
        </Link>
      </div>
    </header>
  );
}
