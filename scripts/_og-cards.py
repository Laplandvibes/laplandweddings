# Tekee scripts/og-cards.json: jokaisen sivun jakokortin kuva ja 12 kielen rivit. Rivit SEO-asiantuntijan listasta (kenttä jakokuva).
# Ajo sivuston juuressa: python -X utf8 scripts/_og-cards.py <laplandweddings.fi.json>   Kortit piirtää lv-opsin gen_page_cards.mjs.
import json, re, sys
T = lambda f: open(f, encoding='utf8').read()
kuvat = {m[1]: max(((int(w), p) for p, w in re.findall(r'(/images/k/\S+?\.webp) (\d+)w', m[2]))) for m in re.finditer(r"^\s+'([^']+)': \{(.*)\},?$", T('src/data/kuvat.ts'), re.M)}
iso = lambda s: kuvat[s][1]
sivut = {}
for m in re.finditer(r"^  '(/[a-z/-]*)': \{\n(.*?)^  \},", T('src/data/ylakuvat.ts'), re.M | re.S):
    s = re.findall(r"^\s+src: '([^']+)'", m[2], re.M); f = re.search(r"position: '([^']+)'", m[2])
    sivut[m[1]] = (s[0], s[-1], f and f[1])
for f, polku, kentta in (('locations', 'locations', None), ('weddingTypes', 'wedding-types', 'heroImage')):
    osat = re.split(r"^    slug: '", T(f'src/data/{f}.ts'), flags=re.M)[1:]
    for o in osat:
        slug = o[:o.index("'")]; k = re.findall(r"'(/images/[^']+)'", o)
        talvi = next((x for x in k if '/winter/' in x), None) if f == 'locations' else re.search(kentta + r": '([^']+)'", o)[1]
        kesa = next((x for x in k if '/winter/' not in x), None) if f == 'locations' else talvi
        sivut[f'/{polku}/{slug}'] = (talvi, kesa, None)
for c in json.load(open('scripts/og-cards.json', encoding='utf8')):   # hääpaikan kuva on paikkakunnan kuva (data/paikkakuvat.ts), pidetään kortin nykyinen
    if c['path'].startswith('/venues/'):
        h = c['ogCard']['hero']; k = next(x for x in kuvat if kuvat[x][1] == h); sivut[c['path']] = (k, k, None)
sivut['/traditions'] = ('/images/k/rovaniemi-wedding-1930.webp',) * 2 + ('50% 22%',)
for p, k in (('/privacy', 'road-955-winter-sun'), ('/terms', 'pallastunturi-winter'), ('/cookie-policy', 'airport-terminal-winter')): sivut[p] = (f'/images/{"k" if k.startswith("pallas") else "winter"}/{k}.webp',) * 2 + (None,)
sivut.pop('/partner-with-us', None); sivut['/photographers'] = (sivut['/photographers'][0],) * 2 + ('50% 62%',)  # kesäkuva on jo yöttömän yön häiden kortissa
rivit = {}
for r in json.load(open(sys.argv[1], encoding='utf8')):
    # Pitkä toinen rivi jää pois, jotta otsikko on kortissa iso. Vinoviivan kohdalla rivi vaihtuu.
    rivit.setdefault(r['sivu'].rstrip('/') or '/', {})[r['kieli']] = [x.strip() for x in r['jakokuva'].split(' / ')]
KIELET = ['sv', 'de', 'fr', 'it', 'nl', 'es', 'pt-BR', 'ja', 'ko', 'zh-CN']
FOKUS = json.load(open('scripts/og-fokus.json', encoding='utf8'))
raja = lambda s: sum(2 if ord(c) > 0x2E80 else 1 for c in s)   # kiinan, japanin ja korean merkki vie kahden tilan
ulos = []
for p, (t, k, f) in sivut.items():
    r = rivit[p]; puuttuu = {'en', 'fi', *KIELET} - set(r); assert not puuttuu, (p, puuttuu)
    y = lambda x: '\n'.join(x[:2] if len(x) > 1 and max(map(raja, x[:2])) <= 32 else x[:1])
    c = {'heroTalvi': iso(t), 'heroKesa': iso(k)} if t != k else {'hero': iso(t)}
    ulos.append({'path': p, 'ogImage': f"/og/{'etusivu' if p == '/' else p[1:].replace('/', '-')}.jpg", 'ogCard': {**c, 'line': y(r['en']), 'lineFi': y(r['fi']), 'lines': {l: y(r[l]) for l in KIELET}, **({'focus': FOKUS.get(p) or f} if FOKUS.get(p) or f else {})}})
json.dump(ulos, open('scripts/og-cards.json', 'w', encoding='utf8', newline='\n'), ensure_ascii=False, indent=1)
print(len(ulos), 'sivua'); [print(kuvat[x][0], x) for x in sorted({x for v in sivut.values() for x in v[:2]}) if kuvat[x][0] < 1200]
print('pisin rivi', max(((len(z), l, p) for p in rivit for l in rivit[p] for z in rivit[p][l]), key=lambda q: q[0]))
