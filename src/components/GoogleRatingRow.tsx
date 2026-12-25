import { useLang } from '../i18n/LangContext';
import { editorialCopy } from '../data/editorialCopy';
import { pickLocalized } from '../data/localized';
import { googleReviewsUrl, formatRating, formatReviewCount, formatVerifiedDate, type RankableVenue } from '../data/googleReviews';

/**
 * Hääpaikan Google-arvio. Luku on Googlen eikä meidän, linkki vie juuri tämän paikan arvosteluihin, ja tarkistuspäivä on aina näkyvissä,
 * koska luvut ovat tilannekuva (scripts/sync-venues.mjs) eivätkä päivity itsestään. Jos arviota ei ole, osa ei näytä mitään.
 */
export default function GoogleRatingRow({ venue }: { venue: RankableVenue }) {
  const { lang } = useLang();
  const { rating, reviewCount, googlePlaceId, lastVerified } = venue;
  if (typeof rating !== 'number' || typeof reviewCount !== 'number' || !googlePlaceId || !lastVerified) return null;

  const rivi = pickLocalized(editorialCopy.ratingLine, lang)
    .replace('{r}', formatRating(rating, lang))
    .replace('{n}', formatReviewCount(reviewCount, lang));
  return (
    <p className="wd-arvio">
      <a href={googleReviewsUrl(googlePlaceId)} target="_blank" rel="nofollow noopener" className="wd-linkki" data-google-rating={formatRating(rating, lang)}>
        {rivi}
        <span className="sr-only">, {pickLocalized(editorialCopy.ratingAria, lang)}</span>
      </a>
      <span>{pickLocalized(editorialCopy.verifiedOn, lang).replace('{d}', formatVerifiedDate(lastVerified, lang))}</span>
    </p>
  );
}
