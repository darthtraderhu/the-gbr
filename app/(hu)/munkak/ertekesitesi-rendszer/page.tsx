import type { Metadata } from "next";
import Link from "next/link";
import { SITE_URL } from "@/lib/site";
import { breadcrumbSchema } from "@/lib/jsonld";
import { ERTEKESITESI_RENDSZER } from "@/lib/munkak";
import JsonLd from "@/app/components/JsonLd";
import Kepernyo from "@/app/components/Kepernyo";
import MarkaLogok from "@/app/components/MarkaLogok";
import { Button, Eyebrow, Rail, Seam } from "@/app/components/ui";

// Esettanulmány: a saját értékesítési rendszerünk. A képek a valódi
// rendszerről készültek, a bemutató szervezet kitalált adataival (cégek,
// nevek, összegek). Szabály: nincs belső működés, technológia, ár, ügyfélnév,
// és nincs kitalált eredményszám. Csak az szerepel, amit a rendszer ma tud.

const PATH = ERTEKESITESI_RENDSZER.path;
const TITLE = "Értékesítési rendszer esettanulmány: 20+ év eladás egy rendszerben | THE GBR";
const DESCRIPTION =
  "Nem programozók rajzolták meg, hanem két évtized értékesítés: a megkereséstől az ajánlaton át az ügyfélgondozásig. A saját eladásunk is ezen fut, és a te folyamatodra szabjuk.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: `${SITE_URL}${PATH}`,
    images: [{ url: "/munkak/ertekesitesi-rendszer/ma.webp", width: 1600, height: 1000 }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

const KEP = "/munkak/ertekesitesi-rendszer";

const TENYEK = [
  { ertek: "20+", cimke: "év értékesítés a szabályokban" },
  { ertek: "1", cimke: "rendszer a megkereséstől az ügyfélgondozásig" },
  { ertek: "0", cimke: "levél megy ki jóváhagyás nélkül" },
  { ertek: "Élő", cimke: "a mi eladásunk is ezen fut" },
] as const;

// Házszabályok, amelyek a rendszerben ténylegesen működnek (gbr-sales:
// lib/ugylet.ts, lib/napi-terv/szabalyok.ts, lib/ugyfel/szabalyok.ts).
const SZABALYOK = [
  { cim: "Az első válasz négy órán belül megy ki", szoveg: "Aki ma ír, ma kap választ. A rendszer méri, és szól, mielőtt kihűl." },
  { cim: "Nem árat küldünk, hanem kérdezünk", szoveg: "Az első lépés a beszélgetés. A válaszvázlat kérdez és időpontot kér, mert az árlistát bárki elküldi." },
  { cim: "Ami a pénzhez legközelebb van, az megy előre", szoveg: "A napi terv nem a beérkezés sorrendjében dolgozik, hanem aszerint, hol dől el az üzlet." },
  { cim: "Az ajánlat nem tűnhet el csendben", szoveg: "Kiküldés után ritmus szerint jön az utánkövetés, és a lejárat előtt kérdezel rá, nem utána." },
  { cim: "A vevő vásárlás után is ügyfél", szoveg: "Rendszeres ránézés, szerződés felmondási határideje előtt emlékeztető, aggódó jelzésnél hamarabb visszajön." },
  { cim: "A nemből is tanulsz", szoveg: "Az elvetett ügyletnek oka van, és a riport megmutatja, hol fogynak el a megkeresések." },
] as const;

const MODULOK = [
  {
    szam: "01",
    cim: "Ma: a nap reggelre össze van rakva",
    szoveg:
      "Hétköznap reggel kész a menetrend idősávokban: kinek válaszolj, kit hívj, melyik ajánlat hűl ki. Minden sor mellett ott a „Miért így?”: a tapasztalat, amiből a sorrend jön. Te döntesz: kész, holnapra vagy elveted.",
    kep: { src: `${KEP}/ma.webp`, alt: "Ma oldal: napi menetrend idősávokban, a nap kerete és a pipeline-figyelő (kitalált adatok)" },
  },
  {
    szam: "02",
    cim: "Beérkező: egy megkeresés sem marad válasz nélkül",
    szoveg:
      "Űrlap, e-mail, telefon, egy helyen. Látod, mennyi ideje vár, és ki válaszolt rá. Ami lejárt, az piros, és az edző megmondja, mivel kezdd.",
    kep: { src: `${KEP}/beerkezo.webp`, alt: "Beérkező: megkeresések csatornával, első válasz idejével és szakasszal (kitalált adatok)" },
  },
  {
    szam: "03",
    cim: "Pipeline: látod, hol áll a pénz",
    szoveg:
      "Ügyletek szakaszonként, értékkel. Ami teendő nélkül áll, az előjön. Ami lejár, arra időben rákérdezel.",
    kep: { src: `${KEP}/pipeline.webp`, alt: "Pipeline: ügyletek szakaszonként értékkel és teendővel (kitalált adatok)" },
  },
  {
    szam: "04",
    cim: "Ügyfelek: az eladás után kezdődik a következő",
    szoveg:
      "Ügyféllap, szerződések felmondási határidővel, ügyfélkérések határidővel, kapcsolattartó-szerepek. A rendszer szól, mikor mi esedékes, kifelé semmi nem megy magától.",
    kep: { src: `${KEP}/ugyfelek.webp`, alt: "Ügyfelek: ránézés, szerződés és ügyfélkérés (kitalált adatok)" },
  },
  {
    szam: "05",
    cim: "Projektek: a megnyert munka nem vész el egy levélben",
    szoveg:
      "A nyert ügyletből egy gombbal projekt lesz: szakaszok, feladatok felelőssel és határidővel. Aki felelős, értesítést kap.",
    kep: { src: `${KEP}/projektek.webp`, alt: "Projektek: futó projekt haladással és felelősökkel (kitalált adatok)" },
  },
  {
    szam: "06",
    cim: "Radar: kihez érdemes kopogni",
    szoveg:
      "Pontozott jelöltek az ideális ügyfélképed alapján, indoklással. A döntés a tiéd: elfogadod, később nézed, vagy elveted.",
    kep: { src: `${KEP}/radar.webp`, alt: "Ügyfélradar: pontozott jelöltek döntésre várva (kitalált adatok)" },
  },
] as const;

const UGYANAZ = [
  "Megkeresés, első válasz, ajánlat, utánkövetés",
  "Napi terv és edző minden oldalon",
  "Ember hagy jóvá, napló, ami nem írható át",
  "Riport: hol fogynak el a megkeresések",
];

const HOZZAD = [
  "A te szakaszaid és a te válaszcélod",
  "Utánkövetési ritmus a te vevőidhez",
  "Ki mit lát: csapat, vezető, külső partner",
  "Csak a modulok, amik neked kellenek",
  "Bekötés a weboldaladba vagy webshopodba",
];

const ELVEK = [
  { cim: "Ember hagy jóvá", szoveg: "Ügyfélnek semmi nem megy ki magától. A rendszer előkészít, te küldesz." },
  { cim: "Elkülönítve, az EU-ban", szoveg: "A céged adatai más szervezettől szigorúan elválasztva." },
  { cim: "Napló, ami megmarad", szoveg: "Ami megtörtént, az visszanézhető, utólag nem írható át." },
  { cim: "Nincs tömeges levél", szoveg: "Nem spamgép: nincs hideg tömeglevél, nincs olvasáskövetés." },
] as const;

const H2 =
  "font-display font-black [font-size:var(--text-section)] leading-[0.95] tracking-[-0.045em] max-w-[18ch] text-[var(--ink)]";
const LEAD = "[font-size:var(--text-base)] leading-relaxed text-[var(--ink-2)] max-w-[56ch]";

function Pont() {
  return <span className="text-[var(--signal)]">.</span>;
}

export default function ErtekesitesiRendszerEsettanulmany() {
  return (
    <main className="bg-[var(--ground)] text-[var(--ink)] font-body">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Főoldal", url: SITE_URL },
          { name: "Értékesítési rendszer esettanulmány", url: `${SITE_URL}${PATH}` },
        ])}
      />

      {/* ===== HERO ===== */}
      <Rail label="Esettanulmány" dark>
        <section className="px-6 grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-[var(--space-10)] lg:gap-[var(--space-16)] items-center pt-[var(--space-10)] sm:pt-[var(--space-16)] pb-[var(--space-12)] sm:pb-[var(--space-20)]">
          <div>
            <Eyebrow>Esettanulmány · Saját termék · élő</Eyebrow>
            <h1 className="font-display font-black leading-[0.9] tracking-[-0.052em] [font-size:var(--text-claim)] max-w-[12ch]">
              20+ év eladás, egy rendszerben<Pont />
            </h1>
            <p className="[font-size:var(--text-xl)] leading-snug text-[var(--ink-2)] max-w-[46ch] mt-[var(--space-8)]">
              Ezt a rendszert nem programozók rajzolták meg egy tárgyalóban, hanem két évtized
              értékesítés: telefon, személyes eladás, ajánlat, utánkövetés. Először magunknak
              építettük meg, a saját eladásunk is ezen fut. Neked a te folyamatodra szabjuk.
            </p>
            <div className="mt-[var(--space-6)]">
              <MarkaLogok logos={ERTEKESITESI_RENDSZER.logos} size="lg" />
            </div>
            <div className="mt-[var(--space-8)] flex flex-wrap gap-[var(--space-3)]">
              <Button asChild>
                <Link href="/init">Nekem is ilyen kell</Link>
              </Button>
              <Button asChild variant="ghost">
                <Link href="/rendszer">A rendszer részletesen</Link>
              </Button>
            </div>
          </div>
          <Kepernyo src={`${KEP}/ma.webp`} alt="A rendszer Ma oldala: napi menetrend kitalált bemutató cég adataival" priority />
        </section>

        <div className="grid grid-cols-2 sm:grid-cols-4 border-t border-[var(--rule)]">
          {TENYEK.map((t, i) => (
            <div
              key={t.cimke}
              className={`px-6 py-[var(--space-8)] border-[var(--rule)] ${i % 2 === 0 ? "border-r" : ""} ${i < 2 ? "border-b sm:border-b-0" : ""} ${i === 1 ? "sm:border-r" : ""}`}
            >
              <div className="font-display font-black [font-size:var(--text-3xl)] tracking-[-0.04em] text-[var(--ink)]">
                {t.ertek}
              </div>
              <div className="mt-1 [font-family:var(--font-mono)] text-[length:var(--text-2xs)] tracking-[0.14em] uppercase text-[var(--mid)]">
                {t.cimke}
              </div>
            </div>
          ))}
        </div>
      </Rail>

      <Seam />

      {/* ===== A KIINDULÁS ===== */}
      <Rail label="A kiindulás">
        <section className="px-6 py-[var(--space-16)] sm:py-[var(--space-20)] grid grid-cols-1 lg:grid-cols-2 gap-[var(--space-8)] lg:gap-[var(--space-16)]">
          <div>
            <Eyebrow>A kiindulás</Eyebrow>
            <h2 className={H2}>
              Amit egy CRM sem tudott megcsinálni helyettünk<Pont />
            </h2>
          </div>
          <div className="grid gap-[var(--space-5)]">
            <p className={LEAD}>
              Aki évekig árult telefonon és személyesen, tudja: az üzlet ritkán a tárgyaláson vész el.
              Elvész a megválaszolatlan levélben, az elfelejtett utánkövetésben, a lejárt ajánlatban,
              és a vevőben, akit a vásárlás után senki nem hívott fel.
            </p>
            <p className={LEAD}>
              A dobozos programok helyet adnak az adatnak, de nem mondják meg, mi a dolgod ma. Ezért
              megépítettük azt, ami nekünk hiányzott: egy rendszert, ami a saját értékesítési
              szabályainkkal dolgozik, és minden reggel megmondja, mivel kezdj.
            </p>
          </div>
        </section>
      </Rail>

      <Seam />

      {/* ===== A TAPASZTALAT A SZABÁLYOKBAN ===== */}
      <Rail label="Szabályok" dark>
        <section className="px-6 pt-[var(--space-16)] sm:pt-[var(--space-20)] pb-[var(--space-10)]">
          <Eyebrow>A tapasztalat a szabályokban</Eyebrow>
          <h2 className={H2}>
            Amit megkapsz vele: a rutint, nem csak a szoftvert<Pont />
          </h2>
          <p className={`${LEAD} mt-[var(--space-6)]`}>
            A rendszer nem üres táblázat. Olyan házszabályokkal érkezik, amelyek két évtized eladásból
            jönnek, és amelyeket a te cégedhez igazítunk.
          </p>
        </section>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-[var(--rule)]">
          {SZABALYOK.map((sz, i) => (
            <div key={sz.cim} className="px-6 py-[var(--space-8)] border-b border-r border-[var(--rule)]">
              <div className="[font-family:var(--font-mono)] text-[length:var(--text-2xs)] tracking-[0.18em] text-[var(--signal)] mb-[var(--space-3)]">
                {String(i + 1).padStart(2, "0")}
              </div>
              <h3 className="font-display font-bold [font-size:var(--text-lg)] mb-[var(--space-2)] text-[var(--ink)]">
                {sz.cim}
              </h3>
              <p className="[font-size:var(--text-base)] leading-relaxed text-[var(--ink-2)]">{sz.szoveg}</p>
            </div>
          ))}
        </div>
      </Rail>

      <Seam />

      {/* ===== MIT KAPSZ ===== */}
      <Rail label="Mit kapsz">
        <section className="px-6 pt-[var(--space-16)] sm:pt-[var(--space-20)] pb-[var(--space-6)]">
          <Eyebrow>Mit kapsz vele</Eyebrow>
          <h2 className={H2}>
            Reggeltől a megújításig, egy helyen<Pont />
          </h2>
        </section>
        <div className="border-t border-[var(--rule)]">
          {MODULOK.map((m, i) => (
            <article
              key={m.szam}
              className="grid grid-cols-1 lg:grid-cols-2 gap-[var(--space-8)] lg:gap-[var(--space-16)] items-center px-6 py-[var(--space-12)] sm:py-[var(--space-16)] border-b border-[var(--rule)]"
            >
              <div className={i % 2 === 1 ? "lg:order-2" : undefined}>
                <div className="[font-family:var(--font-mono)] text-[length:var(--text-2xs)] tracking-[0.18em] text-[var(--signal-deep)] mb-[var(--space-3)]">
                  {m.szam}
                </div>
                <h3 className="font-display font-bold [font-size:var(--text-2xl)] tracking-[-0.025em] mb-[var(--space-4)]">
                  {m.cim}
                </h3>
                <p className={LEAD}>{m.szoveg}</p>
              </div>
              <Kepernyo src={m.kep.src} alt={m.kep.alt} />
            </article>
          ))}
        </div>
      </Rail>

      <Seam />

      {/* ===== RÁD SZABVA ===== */}
      <Rail label="Rád szabva" dark>
        <section className="px-6 py-[var(--space-16)] sm:py-[var(--space-20)] grid grid-cols-1 lg:grid-cols-[1.3fr_1fr] gap-[var(--space-10)] lg:gap-[var(--space-16)] items-start">
          <div>
            <Eyebrow>Rád szabva</Eyebrow>
            <h2 className={H2}>
              Nem neked kell a programhoz igazodni<Pont />
            </h2>
            <p className={`${LEAD} mt-[var(--space-6)]`}>
              Az alap minden cégnél ugyanaz, mert az eladás logikája ugyanaz. A részletek a tieid: a
              szakaszok, a ritmus, a jogosultságok és az, hogy mit kötünk be.
            </p>
            <div className="mt-[var(--space-10)] grid grid-cols-1 sm:grid-cols-2 border-t border-l border-[var(--rule)]">
              <div className="p-[var(--space-6)] border-r border-b border-[var(--rule)]">
                <h3 className="[font-family:var(--font-mono)] text-[length:var(--text-2xs)] tracking-[0.18em] uppercase text-[var(--mid)] mb-[var(--space-4)]">
                  Minden cégnél ugyanaz
                </h3>
                <ul className="grid gap-3">
                  {UGYANAZ.map((x) => (
                    <li key={x} className="[font-size:var(--text-base)] leading-snug text-[var(--ink-2)]">
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="p-[var(--space-6)] border-r border-b border-[var(--rule)]">
                <h3 className="[font-family:var(--font-mono)] text-[length:var(--text-2xs)] tracking-[0.18em] uppercase text-[var(--signal)] mb-[var(--space-4)]">
                  Hozzád igazítjuk
                </h3>
                <ul className="grid gap-3">
                  {HOZZAD.map((x) => (
                    <li key={x} className="grid grid-cols-[14px_1fr] gap-2 [font-size:var(--text-base)] leading-snug text-[var(--ink)]">
                      <span aria-hidden="true" className="mt-[0.45em] h-[6px] w-[6px] rounded-full bg-[var(--signal)]" />
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
          <div className="max-w-[300px] lg:justify-self-end w-full">
            <Kepernyo src={`${KEP}/mobil-ma.webp`} alt="A Ma oldal telefonon, alsó menüvel (kitalált adatok)" mobil />
            <p className="mt-2 [font-family:var(--font-mono)] text-[length:var(--text-2xs)] tracking-[0.14em] uppercase text-[var(--mid)]">
              Telefonra telepíthető, alkalmazásbolt nélkül
            </p>
          </div>
        </section>
      </Rail>

      <Seam />

      {/* ===== ELVEK + CTA ===== */}
      <Rail label="Neked">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-b border-[var(--rule)]">
          {ELVEK.map((e) => (
            <div key={e.cim} className="px-6 py-[var(--space-8)] border-b lg:border-b-0 border-r border-[var(--rule)]">
              <h3 className="font-display font-bold [font-size:var(--text-lg)] mb-[var(--space-2)]">{e.cim}</h3>
              <p className="[font-size:var(--text-base)] leading-relaxed text-[var(--ink-2)]">{e.szoveg}</p>
            </div>
          ))}
        </div>
        <section className="px-6 py-[var(--space-16)] sm:py-[var(--space-20)]">
          <Eyebrow>Neked is ez kell?</Eyebrow>
          <h2 className={H2}>
            Mondd el, hogyan adsz el most. Megmutatjuk, hol szivárog<Pont />
          </h2>
          <p className={`${LEAD} mt-[var(--space-6)]`}>
            Átnézzük, mi történik nálad a megkereséstől a szerződésig, és írásban megkapod, melyik
            modullal kezdenénk. Nem kell mindent egyszerre: egy modullal indulunk, és onnan bővül.
          </p>
          <div className="mt-[var(--space-8)] flex flex-wrap gap-[var(--space-3)]">
            <Button asChild>
              <Link href="/init">Beszéljünk</Link>
            </Button>
            <Button asChild variant="ghost">
              <Link href="/rendszer">Egy nap a rendszerben</Link>
            </Button>
          </div>
          <p className="mt-[var(--space-10)] [font-family:var(--font-mono)] text-[length:var(--text-2xs)] tracking-[0.14em] uppercase text-[var(--dim)]">
            A képek a valódi rendszerről készültek, egy kitalált bemutató cég adataival.
          </p>
        </section>
      </Rail>
    </main>
  );
}
