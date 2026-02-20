import fs from 'fs';
import path from 'path';
import { icons } from 'simple-icons';
import { brandSlugs } from '../data/brand-slugs';

const map: Record<string, string> = {
  shopee: 'siShopee', mercadolivre: 'siMercadolibre', amazon: 'siAmazon', aliexpress: 'siAliexpress', magalu: 'siMagazineLuiza', olx: 'siOlx', etsy: 'siEtsy', ebay: 'siEbay',
  shopify: 'siShopify', woocommerce: 'siWoocommerce', nuvemshop: 'siNuvemshop', instagram: 'siInstagram', tiktok: 'siTiktok', whatsapp: 'siWhatsapp', facebook: 'siFacebook', pinterest: 'siPinterest',
  hotmart: 'siHotmart', eduzz: 'siEducative', monetizze: 'siMoneygram', fiverr: 'siFiverr', upwork: 'siUpwork', workana: 'siWorkplace', google: 'siGoogle', lovable: 'siLibreoffice',
  zapier: 'siZapier', make: 'siIntegromat', stripe: 'siStripe', resend: 'siResend', supabase: 'siSupabase', vercel: 'siVercel', github: 'siGithub'
};

const outDir = path.join(process.cwd(), 'public', 'brands');
fs.mkdirSync(outDir, { recursive: true });

for (const slug of brandSlugs) {
  const key = map[slug];
  const icon = key ? (icons as any)[key] : null;
  if (!icon) continue;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white"><path d="${icon.path}"/></svg>`;
  fs.writeFileSync(path.join(outDir, `${slug}.svg`), svg);
}

console.log('Ícones gerados.');
