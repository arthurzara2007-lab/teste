import { authOptions } from '@/lib/auth-options';
import { prisma } from '@/lib/prisma';
import { getServerSession } from 'next-auth';
import { redirect } from 'next/navigation';

export async function requireUser() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.email) redirect('/auth/login');
  const user = await prisma.user.findUnique({ where: { email: session.user.email } });
  if (!user) redirect('/auth/login');
  return user;
}

export async function requireActiveSubscription(admin = false) {
  const user = await requireUser();
  if (admin && user.role !== 'ADMIN') redirect('/dashboard');
  const subscription = await prisma.subscription.findFirst({
    where: { userId: user.id, status: 'active' },
    orderBy: { startedAt: 'desc' }
  });
  if (!admin && !subscription) redirect('/checkout');
  return { user, subscription };
}
