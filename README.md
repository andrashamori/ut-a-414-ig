# No Matter What

365 nap, egy kötélen. 2027. január 1-jén mindenki a saját számával indul (alapból 50), és minden nap eggyel többet csinál. December 31-én 414.

Telefonra telepíthető webapp (iPhone és Android), közös csapattal és értesítésekkel. Ingyenes Cloudflare csomagon fut.

## Élesítés (egyszer kell)

1. Regisztrálj vagy lépj be: https://dash.cloudflare.com
2. **Workers & Pages → Create application → Import a repository**, és válaszd ki ezt a repót.
3. A beállításokon ne változtass, **Save and Deploy**. Az adatbázist magától létrehozza.
4. Nyisd meg a kapott `….workers.dev` címet, és **rögtön lépj be elsőként**. Aki elsőnek lép be, az indítja a csapatot, utána már csak meghívóval lehet csatlakozni.
5. A többieknek az appból küldj meghívót: Csapat → Meghívok.

Ha a Worker össze van kötve a repóval (Settings → Builds → Connect), és a `main` ága változik, a Cloudflare pár percen belül magától kiteszi az új változatot. Az adatok megmaradnak.

## Telepítés telefonra

- **iPhone (iOS 16.4 vagy újabb):** Safariban nyisd meg a linket, Megosztás → Főképernyőhöz adás. Az új ikonról nyisd meg, ott lépj be, és ott engedélyezd az értesítést. Safari-fülből nem jön értesítés.
- **Android:** Chrome-ban nyisd meg, Telepítés, majd engedélyezd az értesítést.
- A Beállításokban másold ki a **belépőkulcsot**, és tedd el. Új telefonon ezzel lépsz vissza.

## Szabályok

- Mindenki 50-nel indul január 1-jén, onnan naponta eggyel több. December 31-én 414.
- Pontok: darab szorozva a nehézséggel (`MOVES` a `core.js`-ben). Fekvőtámasz 3, felülés, guggolás, kitörés 2, csípőemelés 1.
- Ráadás: ami a napi adagon felül van, az úton nem visz előrébb (a többiek csak azt látják, hogy kész), de beleszámít az ismétlésekbe, a pontokba, a Ráadás levélbe és az érmekbe.
- A bevezető a Beállításokból újranézhető, és január 1-jén mindenkinek egyszer újra feljön.
- Levelek: 59 egy évben. 35 közös, 12 havi csapatkártya, 12 személyes. A közös akkor nyílik, ha aznap mindenki megcsinálta (vagy azóta visszaért), a személyes a saját napodhoz kötött. Az elosztás a `camp()` a `core.js`-ben, a kinézet és a szöveg a `levelek.js`.
- Net nélkül is lehet írni. A telefon elteszi, és a saját idejével küldi el, legfeljebb négy napig visszamenőleg.
- Az előző napot másnap délig lehet beírni, utána lezárul.
- Nincs kiesés. Kihagyott napnál elszakad a kötél, utána 3, 5 vagy 7 napos visszaúton lehet visszajönni, akár többször is. Aki közben is kihagy egy napot, elölről kezdi.
- Sérülésnél a beírásnál lehet gyakorlatot váltani. Ugyanannyi darab kell, a statisztikában külön látszik, a rekordba nem számít.

## Nyelv

A szövegek magyarul vannak a kódban, az angol a `public/en.js`-ben, soronként `magyar | angol`. Új szövegnél oda is kell egy sor. Ellenőrzés: `node demo/build.mjs && python3 demo/angol.py`, ez kiírja, mi maradt magyarul.

## Elveszett kulcs

A kulcsokat csak lenyomatként tároljuk, visszaolvasni senki nem tudja. A Csapat fülön rá kell koppintani az illetőre, majd „Elveszett a kulcsa”: ez egy 48 óráig élő, egyszer használható kódot ad.

## Ikon

`python3 demo/ikonok.py` megrajzolja a választékot, `python3 demo/ikonok.py 1` beállítja az elsőt. A kint lévő iPhone-ikonok nem frissülnek maguktól, azt újra ki kell tenni.

## Mi hol van

| Fájl | Mire való |
|---|---|
| `public/core.js` | szabályok, próbák, bingó, színek |
| `public/app.js` | képernyők és szövegek |
| `public/scenes.js` | hegy, tájak, állomások rajzai és nevei, napi kép |
| `public/levelek.js` | a levelek stílusai és szövegei |
| `public/map.js` | a térkép mozgatása és nagyítása |
| `public/style.css` | kinézet |
| `src/worker.js` | szerver, értesítések időzítése és szövege |
| `src/push.js` | értesítések titkosítása |
| `demo/` | kipróbálható minta kitalált adatokkal (`node demo/build.mjs`) |

Helyben: `npm install`, `npm run dev`, próbák: `npm test`.

A `public/core.js`-t a szerver is használja, a lezárt napokat visszamenőleg is ebből számolja. Év közben a célszámokhoz és a rajt dátumához ne nyúlj.

## Díjak és chatfordítás
- A heti díjak a `public/dijak.js`-ben vannak, soronként egy. Új díj: egy új sor, és a fordítása az `en.js`-be.
- „Fordítás” gomb csak az idegen nyelvű üzenetnél van (`public/nyelv.js` dönti el). A chatüzeneteket a Cloudflare Workers AI fordítja (`/api/tr`), napi ingyenkerettel. Egy üzenetet nyelvenként egyszer fordít, utána a mentettet adja.
- Közös levél legfeljebb egy hetet vár valakire (`waits` a `core.js`-ben), így nem akad el, ha valaki abbahagyja.

## Indulás, Műhely, rejtett próbák
- `public/esemenyek.js`: a három indulási kártya, négy-négy változatban. `public/uzenetek.js`: az értesítések szövege és listája.
- Fő fiók: aki elsőként lépett be. Csak ő látja a Beállításokban a Műhelyt (változatválasztás, rejtett funkciók, próbaértesítés).
- Új, rejtett funkció: vegyél fel egy sort az `UJ` listába az `app.js`-ben, és a kódban `if (uj('kulcs'))`. A Műhelyből engedhető ki mindenkinek.
- Próbaapp: `/proba.html`, a csapat neveivel és kitalált adatokkal, külön tárolóval.
- `public/rejtett.js`: havonta két rejtett próba, 24 lelet. Áttekintő oldal: `demo/attekinto.js`, az eredmény `demo/dist/attekinto/index.html`.
- `vIgeret`, `fogad` (`app.js`): január 1-jén 16 óráig csak az ígéret látszik az első sorozatig. Rejtett funkció, kulcsa `uj:igeret`. `/api/latta` és `/api/kik`: ki melyik induló képernyőt látta, csak a fő fiók olvashatja (Műhely, „Ki hol tart?”).
- `public/tuzijatek.js`: tűzijáték. A szilveszteri visszaszámláló (`vZar`, `zar` az `app.js`-ben) rejtett funkció, kulcsa `uj:szilveszter`: december 31-én 16 órától éjfélig csak óra és beszélgetés, éjfélkor az `ujev` kártya.
- `public/napkelte.js`: az új kezdőlap teteje (gyűrű, napkelte, csapat a kötélen). Rejtett funkció, kulcsa `uj:napkelte`: a fő fiók látja, a csapat a Műhelyben kapja meg.
