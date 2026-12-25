import SEO from '../../components/SEO';
import { useTr } from '../../i18n/LangContext';
import { useOtsikot } from '../../lib/otsikot';

export default function Terms() {
  const tr = useTr();
  const o = useOtsikot('/terms');
  const { paragraphs } = tr.legal.terms;
  return (
    <section className="wd-ehdot">
      <SEO title={o.title} description={o.description} path="/terms" />
      <div className="ev-sisus">
        <div className="wd-ehdot-kortti">
          <h1>{o.h1}</h1>
          {paragraphs.map((p) => <p key={p}>{p}</p>)}
        </div>
      </div>
    </section>
  );
}
