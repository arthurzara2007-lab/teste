'use client';
import Image from 'next/image';
import { Store } from 'lucide-react';
import { useMemo, useState } from 'react';

const SLUG_MAP: Record<string, string> = {
  // Brasil / nomes comuns que diferem no Simple Icons
  mercadolivre: 'mercadolibre',
  magalu: 'magazineluiza',
  lojaintegrada: 'lojaintegrada', // pode não existir; cai no fallback
  nuvemshop: 'nuvemshop', // pode não existir; cai no fallback
  whatsapp: 'whatsapp',
  tiktok: 'tiktok',
  instagram: 'instagram',
  google: 'google',
  // Afiliados / etc: podem não existir; caem no fallback
  amazonafiliados: 'amazon',
  make: 'make', // pode não existir; caem no fallback
};

function resolveSimpleIconSlug(slug: string) {
  return SLUG_MAP[slug] ?? slug;
}

/**
 * BrandLogo:
 * - Prioridade 1: SVG local em /public/brands/{slug}.svg (se existir)
 * - Prioridade 2: Simple Icons CDN (sem precisar cadastrar manualmente logo)
 * - Prioridade 3: SVG local manual em /public/brands/manual/{slug}.svg
 * - Prioridade 4: Ícone neutro (Store)
 *
 * Obs: isso evita “triângulos” (imagem quebrada) e elimina dependência de slugs perfeitos.
 */
export function BrandLogo({ slug, alt }: { slug: string; alt: string }) {
  const mapped = useMemo(() => resolveSimpleIconSlug(slug), [slug]);

  const localPrimary = `/brands/${slug}.svg`;
  const cdn = `https://cdn.simpleicons.org/${mapped}/ffffff`;
  const localManual = `/brands/manual/${slug}.svg`;

  const [src, setSrc] = useState<string>(localPrimary);
  const [failedCount, setFailedCount] = useState(0);

  if (failedCount >= 3) return <Store className="h-8 w-8 text-purple-300" aria-label={alt} />;

  return (
    <Image
      src={src}
      alt={alt}
      width={34}
      height={34}
      referrerPolicy="no-referrer"
      onError={() => {
        // 0 -> localPrimary falhou: tenta CDN
        if (failedCount === 0) {
          setFailedCount(1);
          setSrc(cdn);
          return;
        }
        // 1 -> CDN falhou: tenta manual
        if (failedCount === 1) {
          setFailedCount(2);
          setSrc(localManual);
          return;
        }
        // 2 -> manual falhou: dá fail final
        setFailedCount(3);
      }}
    />
  );
}
