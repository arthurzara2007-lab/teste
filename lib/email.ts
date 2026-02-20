import { Resend } from 'resend';

export async function sendVerificationEmail(email: string, link: string) {
  if (!process.env.RESEND_API_KEY || !process.env.RESEND_FROM_EMAIL) return;
  const resend = new Resend(process.env.RESEND_API_KEY);
  await resend.emails.send({
    from: process.env.RESEND_FROM_EMAIL,
    to: email,
    subject: 'Confirme seu e-mail na Longevità',
    html: `<p>Confirme seu cadastro na Longevità:</p><p><a href="${link}">Confirmar e-mail</a></p><p>O link expira em 30 minutos.</p>`
  });
}
