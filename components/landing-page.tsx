'use client';
import { BackgroundMotion } from '@/components/background-motion';
import { BrandLogo } from '@/components/brand-logo';
import { brandSlugs } from '@/data/brand-slugs';
import { motion } from 'framer-motion';
import Link from 'next/link';

const faqs = [
  'A Longevità promete renda garantida?', 'Preciso pagar para explorar a landing?', 'O checkout é real neste MVP?',
  'Posso usar login com Google?', 'Como funciona confirmação de e-mail?', 'Posso cancelar assinatura?',
  'Quais dados entram nos relatórios?', 'Existe integração direta com marketplaces?', 'Há suporte em português?',
  'O plano vitalício recebe updates?', 'Posso trocar de rota?', 'Posso usar sem IA?'
];

export function LandingPage() {
  return (
    <main className="relative min-h-screen px-4 pb-20 md:px-8">
      <BackgroundMotion />
      <header className="sticky top-0 z-20 mx-auto mt-4 flex max-w-6xl items-center justify-between rounded-full border border-white/10 bg-black/30 px-6 py-3 backdrop-blur-xl">
        <strong>Longevità</strong>
        <nav className="hidden gap-4 text-sm md:flex">{['Inicio','Rotas','Ferramentas','Seguranca','Planos','FAQ'].map((i) => <a key={i} href={`#${i.toLowerCase()}`}>{i}</a>)}</nav>
        <div className="flex gap-2"><Link href="/auth/login" className="card-premium px-4 py-2">Entrar</Link><a href="#planos" className="rounded-xl bg-purple-600 px-4 py-2">Ver Planos</a></div>
      </header>

      <section id="inicio" className="mx-auto mt-20 max-w-6xl text-center">
        <h1 className="text-4xl font-bold md:text-6xl">Longevità: execução real para renda extra</h1>
        <p className="mx-auto mt-4 max-w-3xl text-zinc-300">Sistema operacional com rotas, checklists e métricas. Sem promessas mágicas.</p>
      </section>

      <section id="rotas" className="mx-auto mt-20 grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {brandSlugs.map((slug) => <motion.div whileHover={{ y: -6 }} key={slug} className="card-premium flex items-center gap-3 p-4"><BrandLogo slug={slug} alt={slug} /><span className="capitalize">{slug.replace('-', ' ')}</span></motion.div>)}
      </section>

      <section id="ferramentas" className="mx-auto mt-16 grid max-w-6xl gap-4 md:grid-cols-3">{['Gerador de anúncio','Calculadora de margem','Checklists','Scripts operacionais','Métricas manuais','Relatórios visuais'].map((i) => <div key={i} className="card-premium p-6">{i}</div>)}</section>
      <section className="mx-auto mt-16 grid max-w-6xl gap-6 md:grid-cols-3">{[1,2,3].map((i)=><div key={i} className="card-premium p-6"><div className="h-28 rounded-xl bg-gradient-to-r from-purple-900 to-black"/><p className="mt-3">Ferramenta em ação {i}</p></div>)}</section>
      <section id="seguranca" className="mx-auto mt-16 grid max-w-6xl gap-4 md:grid-cols-3">{['Google login','Verificação de email','Privacidade de dados','Transparência','Reembolso','Suporte'].map((i)=> <div key={i} className="card-premium p-5">{i}</div>)}</section>
      <section className="mx-auto mt-16 grid max-w-6xl gap-4 md:grid-cols-3">{['4.8 ★ Rotina prática','4.7 ★ Estrutura clara','4.9 ★ Sem promessas irreais'].map((i)=> <div key={i} className="card-premium p-5"><span className="rounded-full bg-purple-700 px-2 py-1 text-xs">EXEMPLO (pré-lançamento)</span><p className="mt-3">{i}</p></div>)}</section>
      <section id="planos" className="mx-auto mt-16 grid max-w-6xl gap-4 md:grid-cols-3">{[['1 mês','R$ 97,20'],['3 meses','R$ 147,20'],['Vitalício','R$ 247,20']].map((p,idx)=> <motion.div whileHover={{scale:1.03}} key={p[0]} className="card-premium p-6"><h3>{p[0]}</h3><p className="text-3xl">{p[1]}</p>{idx===1&&<span className="rounded bg-purple-600 px-2 py-1 text-xs">Mais popular</span>}<Link href="/auth/login" className="mt-4 block rounded-lg bg-purple-600 p-2 text-center">Começar</Link></motion.div>)}</section>
      <section id="faq" className="mx-auto mt-16 max-w-6xl space-y-3">{faqs.map((q)=> <details key={q} className="card-premium p-4"><summary>{q}</summary><p className="mt-2 text-zinc-300">Resposta objetiva disponível no app e políticas da Longevità.</p></details>)}</section>
      <footer className="mx-auto mt-20 flex max-w-6xl flex-wrap justify-between gap-4 border-t border-white/10 pt-6 text-sm text-zinc-400"><span>© {new Date().getFullYear()} Longevità</span><div className="flex gap-3"><Link href="/legal/termos">Termos</Link><Link href="/legal/privacidade">Privacidade</Link><Link href="/legal/reembolso">Reembolso</Link><Link href="/contact">Contato</Link></div></footer>
    </main>
  );
}
