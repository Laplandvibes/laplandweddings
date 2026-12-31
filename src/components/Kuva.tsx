import type { CSSProperties } from 'react';
import { KUVAT } from '../data/kuvat';

/**
 * Valokuva oikeassa leveydessä. Kuvan polku on sama kuin datassa (esimerkiksi venues.ts:n image), ja leveydet tulevat luettelosta
 * data/kuvat.ts. Kuvan päällä ei ole tekijää eikä kuvatekstiä (sääntö 121): ne ovat sivun lopussa, KuvienTekijat.
 */
export default function Kuva({ src, alt, sizes, eager, position, className }: {
  src: string; alt: string; sizes: string; eager?: boolean; position?: string; className?: string;
}) {
  const k = KUVAT[src];
  // Laiska kuva: selain laskee leveyden itse valmiista kortista (auto), myös kun rivin viimeinen kortti on leveä. Muut selaimet käyttävät listaa.
  const koot = eager ? sizes : `auto, ${sizes}`;
  const style: CSSProperties | undefined = position ? { objectPosition: position } : undefined;
  const img = (
    <img
      src={k?.src ?? src}
      srcSet={k?.avif ? undefined : k?.srcSet}
      sizes={k?.avif ? undefined : koot}
      alt={alt}
      width={k?.w ?? 1200}
      height={k?.h ?? 800}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : undefined}
      decoding="async"
      className={className}
      style={style}
    />
  );
  if (!k?.avif) return img;
  return (
    <picture>
      <source type="image/avif" srcSet={k.avif} sizes={koot} />
      <source type="image/webp" srcSet={k.srcSet} sizes={koot} />
      {img}
    </picture>
  );
}

/** Kolmen palstan kortti 1472 px:n säiliössä. */
export const KORTTI_3 = '(min-width: 1536px) 478px, (min-width: 1024px) 31vw, (min-width: 640px) 47vw, 94vw';
/** Neljän palstan kortti. */
export const KORTTI_4 = '(min-width: 1536px) 353px, (min-width: 1024px) 23vw, (min-width: 640px) 47vw, 94vw';
/** Rivikortti puhelimella: kuva on 118 px leveä. */
export const RIVI_3 = '(min-width: 1536px) 478px, (min-width: 1024px) 31vw, (min-width: 640px) 47vw, 240px';
export const RIVI_4 = '(min-width: 1536px) 353px, (min-width: 1024px) 23vw, (min-width: 640px) 47vw, 240px';
/** Alasivun yläkuva: tietokoneella noin puolet säiliöstä. */
const YLAKUVA = [764, 50, 100];
/** Laatikko on noin 1,2 kertaa korkeuttaan leveämpi. Sitä leveämpi kuva täyttää sen korkeuden mukaan, joten siitä tarvitaan isompi koko. */
export function ylakuvanKoot(src: string): string {
  const k = KUVAT[src];
  const kerroin = Math.max(1, k ? k.w / k.h / 1.2 : 1);
  const [px, tietokone, puhelin] = YLAKUVA.map((n) => Math.ceil(n * kerroin));
  return `(min-width: 1536px) ${px}px, (min-width: 1024px) ${tietokone}vw, ${puhelin}vw`;
}
