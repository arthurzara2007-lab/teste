import { AppShell } from '@/components/app-shell';
import { requireActiveSubscription } from '@/lib/access';
import { prisma } from '@/lib/prisma';

export default async function AdminPage() {
  await requireActiveSubscription(true);
  const users = await prisma.user.findMany({ include: { subscriptions: true } });
  const pending = await prisma.subscription.findMany({ where: { status: 'pending' }, include: { user: true, plan: true } });
  return <AppShell><h1 className="text-3xl font-bold">Admin</h1><div className="card-premium mt-4 p-4"><h2>Pendentes</h2>{pending.map((s)=><form key={s.id} action="/api/admin/activate" method="post" className="mt-2 flex items-center justify-between"><span>{s.user.email} · {s.plan.name}</span><input type="hidden" name="subscriptionId" value={s.id}/><button className="rounded bg-purple-600 px-3 py-1">Ativar</button></form>)}</div><div className="card-premium mt-4 p-4"><h2>Usuários</h2>{users.map((u)=><p key={u.id}>{u.email} · {u.role}</p>)}</div></AppShell>;
}
