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
  const style: CSSProperties | undefined = position ? { objectPosition: position } : undefined;
  const img = (
    <img
      src={k?.src ?? src}
      srcSet={k?.avif ? undefined : k?.srcSet}
      sizes={k?.avif ? undefined : sizes}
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
      <source type="image/avif" srcSet={k.avif} sizes={sizes} />
      <source type="image/webp" srcSet={k.srcSet} sizes={sizes} />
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
export const YLAKUVA = '(min-width: 1536px) 764px, (min-width: 1024px) 50vw, 100vw';
