import { prisma } from '@/lib/prisma';
import { sendVerificationEmail } from '@/lib/email';
import { createTokenPair } from '@/lib/tokens';
import { hash } from 'bcryptjs';
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  const body = await req.json();
  const { name, email, password } = body;
  if (!email || !password) return NextResponse.json({ error: 'Dados inválidos' }, { status: 400 });

  const passwordHash = await hash(password, 10);
  const user = await prisma.user.upsert({
    where: { email },
    update: { name, passwordHash, emailVerified: false },
    create: { name, email, passwordHash, emailVerified: false }
  });

  const { plain, hash: tokenHash } = createTokenPair();
  await prisma.emailVerificationToken.create({
    data: { userId: user.id, tokenHash, expiresAt: new Date(Date.now() + 30 * 60 * 1000) }
  });

  const verifyUrl = `${process.env.NEXTAUTH_URL}/api/auth/verify-email?token=${plain}&email=${encodeURIComponent(email)}`;
  await sendVerificationEmail(email, verifyUrl);

  return NextResponse.json({ ok: true, message: 'Cadastro criado. Verifique seu e-mail.' });
}
