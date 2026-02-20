import { authOptions } from '@/lib/auth-options';
import { prisma } from '@/lib/prisma';
import { getServerSession } from 'next-auth';
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.email) return NextResponse.json({}, { status: 401 });
  const admin = await prisma.user.findUnique({ where: { email: session.user.email } });
  if (!admin || admin.role !== 'ADMIN') return NextResponse.json({}, { status: 403 });
  const form = await req.formData();
  const id = String(form.get('subscriptionId'));
  await prisma.subscription.update({ where: { id }, data: { status: 'active', startedAt: new Date() } });
  return NextResponse.redirect(new URL('/admin', req.url));
}
