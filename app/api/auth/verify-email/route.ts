import crypto from 'crypto';
import { prisma } from '@/lib/prisma';
import { NextResponse } from 'next/server';

export async function GET(req: Request) {
  const url = new URL(req.url);
  const token = url.searchParams.get('token');
  const email = url.searchParams.get('email');
  if (!token || !email) return NextResponse.redirect(`${process.env.NEXTAUTH_URL}/auth/login?verified=0`);

  const tokenHash = crypto.createHash('sha256').update(token).digest('hex');
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) return NextResponse.redirect(`${process.env.NEXTAUTH_URL}/auth/login?verified=0`);

  const dbToken = await prisma.emailVerificationToken.findFirst({ where: { userId: user.id, tokenHash, usedAt: null } });
  if (!dbToken || dbToken.expiresAt < new Date()) return NextResponse.redirect(`${process.env.NEXTAUTH_URL}/auth/login?verified=0`);

  await prisma.$transaction([
    prisma.user.update({ where: { id: user.id }, data: { emailVerified: true } }),
    prisma.emailVerificationToken.update({ where: { id: dbToken.id }, data: { usedAt: new Date() } })
  ]);

  return NextResponse.redirect(`${process.env.NEXTAUTH_URL}/auth/login?verified=1`);
}
