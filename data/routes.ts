export type RouteSeed = { slug: string; title: string; category: string; description: string; steps: { title: string; description: string }[] };

const baseSteps = [
  'Definir objetivo e público',
  'Configurar perfil e reputação',
  'Criar primeira oferta com fotos e texto',
  'Publicar e otimizar diariamente',
  'Medir resultados e iterar'
];

export const routeSeeds: RouteSeed[] = [
  ['shopee','marketplaces','Shopee'],['mercado-livre','marketplaces','Mercado Livre'],['amazon','marketplaces','Amazon'],['aliexpress','marketplaces','AliExpress'],['magalu','marketplaces','Magalu'],['olx','marketplaces','OLX'],['enjoei','marketplaces','Enjoei'],['etsy','marketplaces','Etsy'],['ebay','marketplaces','eBay'],
  ['shopify','e-commerce','Shopify'],['woocommerce','e-commerce','WooCommerce'],['nuvemshop','e-commerce','Nuvemshop'],['loja-integrada','e-commerce','Loja Integrada'],
  ['instagram','social-commerce','Instagram'],['tiktok','social-commerce','TikTok'],['whatsapp-business','social-commerce','WhatsApp Business'],['facebook-marketplace','social-commerce','Facebook Marketplace'],['pinterest','social-commerce','Pinterest'],
  ['hotmart','afiliados','Hotmart'],['eduzz','afiliados','Eduzz'],['monetizze','afiliados','Monetizze'],['amazon-afiliados','afiliados','Amazon Afiliados'],
  ['fiverr','freelance','Fiverr'],['upwork','freelance','Upwork'],['workana','freelance','Workana'],['99freelas','freelance','99Freelas'],['servicos-locais','freelance','Serviços Locais'],
  ['micro-saas','saas-ia','Criar MicroSaaS'],['automacao','saas-ia','Automação'],['google-ia','saas-ia','Google IA'],['lovable','saas-ia','Lovable'],['zapier','saas-ia','Zapier'],['make','saas-ia','Make'],['stripe','saas-ia','Stripe'],['resend','saas-ia','Resend'],['supabase','saas-ia','Supabase'],['vercel','saas-ia','Vercel'],['github','saas-ia','GitHub']
].map(([slug, category, title]) => ({
  slug,
  category,
  title,
  description: `Rota ${title} com execução estruturada, sem promessas irreais e foco em rotina consistente.`,
  steps: baseSteps.map((s, i) => ({ title: `${i + 1}. ${s}`, description: `Entregável prático para ${title}.` }))
}));
