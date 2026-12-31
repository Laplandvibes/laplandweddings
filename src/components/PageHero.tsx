import type { ReactNode } from 'react';
import Kuva, { ylakuvanKoot } from './Kuva';
import PageBreadcrumb from './PageBreadcrumb';

/**
 * Alasivun yläosa (malli laplandskiresorts.com, SAANNOT 101, 113, 117, 121): puhelimella kuva ylhäällä ja teksti alla, tietokoneella
 * valkoinen kortti, jossa teksti on vasemmalla ja puhdas valokuva oikealla. Kuvan päällä ei ole tekstiä, ja tekijä on sivun lopussa.
 */
export default function PageHero({ title, lead, photo, photoAlt, position, crumb, children }: {
  title: string;
  lead?: string;
  photo: string;
  photoAlt: string;
  position?: string;
  /** Murupolun viimeinen nimi, kun se on lyhyempi kuin pääotsikko. */
  crumb?: string;
  children?: ReactNode;
}) {
  return (
    <section className="wd-hero">
      <div className="ev-sisus">
        <div className="wd-hero-kortti">
          <div className="wd-hero-kuva">
            <Kuva src={photo} alt={photoAlt} sizes={ylakuvanKoot(photo)} position={position} eager />
          </div>
          <div className="wd-levy">
            <div className="wd-murut"><PageBreadcrumb label={crumb} /></div>
            <h1 className={title.length > 34 ? 'wd-h1-pitka' : undefined}>{title}</h1>
            {lead && <p className="wd-levy-johdanto">{lead}</p>}
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}
