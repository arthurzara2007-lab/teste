import Link from 'next/link';
import { BackgroundMotion } from './background-motion';

const links = ['/dashboard','/routes','/tools','/metrics','/reports','/settings','/admin'];

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen p-4 md:p-8">
      <BackgroundMotion />
      <div className="mx-auto flex max-w-6xl gap-6">
        <aside className="card-premium hidden h-fit w-56 p-4 md:block"><h2 className="mb-3 font-bold">Longevità</h2>{links.map((l)=><Link key={l} href={l} className="block rounded p-2 hover:bg-white/10">{l.replace('/','')}</Link>)}</aside>
        <main className="flex-1">{children}</main>
      </div>
    </div>
  );
}
