import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { getSortedPostsData } from "@/lib/posts"; // <-- BEHÚZZUK A MOTORT!
import { websiteSchema, professionalServiceSchema } from "@/lib/jsonld";
import JsonLd from "@/app/components/JsonLd";
import { Button, SectionHeader, Rail, Seam, Eyebrow } from "@/app/components/ui";
import PillerIndex from "@/app/components/PillerIndex";
import HeroInstrument from "./HeroInstrument";
import { Okoszisztema } from "@/app/components/SalesBlocks";
import { ECO_STAGES_HU } from "@/lib/okoszisztema";
import { NEXTJS_BRANDS, NEXTJS_CHECKED_HU } from "@/lib/nextjs-proof";
import AuditSpotlight from "@/app/components/AuditSpotlight";
import GyorsIndulasBlokk from "@/app/components/GyorsIndulasBlokk";
import { GYORS_INDULAS_PATH, TERMEKEK, formatFt } from "@/lib/gyors-indulas";
import { AUDIT_CHAPTERS, AUDIT_PITCH, AUDIT_SERVICE } from "@/lib/szolgaltatasok";

// Fejezetenként az első (legerősebb) valós találat a főoldali kiemeléshez.
const AUDIT_SPOTLIGHT = AUDIT_CHAPTERS.map((c) => ({
  n: c.n,
  title: c.title,
  finding: c.rows[0].finding,
  cost: c.rows[0].cost,
}));

// A cikk-ütemezés (lib/posts.ts) miatt a főoldal legutóbbi-cikkek blokkja is
// naponta frissül — enélkül egy ütemezett cikk a dátuma napján sem jelenne
// meg, amíg nincs új deploy.
export const revalidate = 86400;

const HOME_TITLE = "THE GBR | Értékesítési rendszer műszaki és ipari B2B cégeknek";

const HOME_DESCRIPTION =
  "Értékesítési rendszer-partner azoknak a B2B cégeknek, akik egyedi ajánlatból élnek. Átvilágítjuk, hol vész el a megkeresés, megépítjük a cégedre szabott rendszert, és mellé a weboldalt, ami beviszi a megkeresést. Válasz két munkanapon belül.";

export const metadata: Metadata = {
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  alternates: {
    canonical: "/",
    languages: {
      hu: "/",
      en: "/en",
      "x-default": "/",
    },
  },
  openGraph: {
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
  },
};

// Az AI-láthatóság szekció tényei — a /seo oldal AEO-felmérésével egyeznek
// (AEO_CHECKS: 8 pont, AI_TEST_FACTS: felületek, ismétlés, átadás).
const AEO_FACTS = [
  { value: "8", label: "pont, amit az oldaladon megnézünk" },
  { value: "5", label: "AI-felület, ahol rákérdezünk" },
  { value: "3×", label: "legalább minden kérdés" },
  { value: "72 óra", label: "alatt kész az írásos eredmény" },
];

const TECH_STACK = [
  "Next.js",
  "React",
  "TypeScript",
  "Supabase",
  "WooCommerce",
  "Vercel",
];

type Project = {
  tag: string;
  client: boolean;
  title: string;
  desc: string;
  meta: string[];
  /** Élő oldal címe — csak az ügyfél hozzájárulásával. */
  href?: string;
  /** Mit tud a rendszer — csak az élő oldalon ellenőrizhető tény. */
  features?: string[];
  /** Képernyőképek az élő oldalról, érzékeny adat nélkül (public/munkak/). */
  shots?: { src: string; alt: string; label: string }[];
};

// Időrendben: ami előbb indult, az áll elöl.
const PROJECTS: Project[] = [
  {
    tag: "Ügyfél · élő",
    client: true,
    title: "HondaShop",
    href: "https://www.hondashop.hu/",
    desc: "A Honda, az EGO POWER+ és az MP Motor gépeinek hivatalos webáruháza egy több évtizede piacon lévő importőrnek. Nem sablonbolt: saját rendszer, amelyet az élő bolt mellett építettünk újra, és a bolt egy percre sem állt le. Mi építettük, mi üzemeltetjük.",
    meta: ["hondashop.hu", "Next.js · Supabase"],
    features: [
      "Közel 400 termék három márkától, bruttó és nettó árral",
      "Online garanciaregisztráció: a jótállási jegy PDF-ben a vásárló fiókjában",
      "Országos kereskedő- és szervizkereső térképpel, a legközelebbi találattal",
      "Viszonteladói és robotfűnyíró-telepítő partnerprogram",
      "Saját kezelőfelület a csapatnak, magazin és hírlevél",
    ],
    shots: [
      { src: "/munkak/hondashop/fooldal.webp", alt: "A hondashop.hu nyitóoldala: Honda és EGO POWER+ márkablokk", label: "Nyitóoldal" },
      { src: "/munkak/hondashop/termekoldal.webp", alt: "Termékoldal a hondashop.hu-n: Honda HRX 476 önjáró fűnyíró", label: "Termékoldal" },
      { src: "/munkak/hondashop/garancia-regisztracio.webp", alt: "Garanciaregisztráció a hondashop.hu-n jótállási időkkel", label: "Garanciaregisztráció" },
    ],
  },
  {
    tag: "Ügyfél · folyamatban",
    client: true,
    title: "Kézműves táskamárka",
    desc: "Kézzel horgolt táskák saját márkás webáruháza. Arculatot és webdizájnt tervezünk hozzá, a logótól a termékoldalig egy kézből, hogy a bolt ugyanolyan gondos legyen, mint a táskák.",
    meta: ["Arculat", "Webdizájn"],
  },
  {
    tag: "Saját termék · élő",
    client: false,
    title: "Értékesítési rendszer",
    desc: "Ipari és műszaki cégeknek, amelyek egyedi árajánlatból élnek. Arra a szakaszra építjük, ahol az üzlet csendben elcsúszhat: a beérkező megkeresés és az aláírt megrendelés között. A saját értékesítésünk is ezen fut.",
    meta: ["Élő, saját használatban", "Ipari B2B"],
  },
  {
    tag: "Saját termék · élő",
    client: false,
    title: "Pénzügyi alkalmazás",
    desc: "Saját fejlesztés, saját infrastruktúrán. Nincs kire mutogatni, ha elromlik — ezért tudjuk, mit jelent üzemeltetni.",
    meta: ["Élő", "Supabase"],
  },
  {
    tag: "Saját termék · élő",
    client: false,
    title: "Tőzsdei oktatóplatform",
    desc: "Tartalom, közösség és eszközök egy helyen. Kétnyelvű felépítés, folyamatos üzemeltetés.",
    meta: ["Kétnyelvű", "Next.js"],
  },
];

const TRUST_CLAIMS = [
  {
    head: "Mi üzemeltetjük",
    text: "Amit építünk, azt visszük tovább. Monitoring, riasztás, hibakezelés — nem külön megállapodás kérdése.",
  },
  {
    head: "Válasz két munkanapon belül",
    text: "Vállalás, nem ígéret. Ha csúszunk, előre szólunk.",
  },
  {
    head: "Egy felelős ember",
    text: "Nem ügyfélszolgálati sorszámot kapsz, hanem valakit, aki ismeri a projekted.",
  },
];

// Az indulás három lépcsője a pozicionálás szerint (Átvilágítás → első
// modul → rendszer-partner). Árlista a nagy munkákra nincs (lib/jsonld.ts);
// a belépő ára a /gyors-indulas legolcsóbb termékéből jön.
const PACKAGE_COLUMNS = [
  {
    tag: "Belépő",
    name: "Átvilágítás",
    price: `Fix áron, nettó ${formatFt(Math.min(...TERMEKEK.map((t) => t.arNetto)))}-tól`,
    hot: false,
    href: GYORS_INDULAS_PATH,
  },
  {
    tag: "Innen indulunk",
    name: "Első modul",
    price: "Egyedi ajánlat",
    hot: true,
    href: "/init",
  },
  {
    tag: "Hosszú táv",
    name: "Rendszer-partner",
    price: "Havi keret",
    hot: false,
    href: "/init",
  },
];

const PACKAGE_ROWS: { label: string; values: [boolean, boolean, boolean] }[] = [
  { label: "Írásos átvilágítás, mit javíts először", values: [true, true, true] },
  { label: "Folyamatterv a megkereséstől a szerződésig", values: [false, true, true] },
  { label: "Első modul élesben, a cégedre szabva", values: [false, true, true] },
  { label: "Alapmérés az induláskor", values: [false, true, true] },
  { label: "Weboldal, webshop bekötése a rendszerbe", values: [false, false, true] },
  { label: "Utánkövetés és ügyfélgondozás", values: [false, false, true] },
  { label: "Üzemeltetés és továbbfejlesztés", values: [false, false, true] },
  { label: "Egy felelős kapcsolattartó", values: [true, true, true] },
];

const PROCESS_STEPS = [
  {
    num: "01",
    title: "Felmérés",
    text: "Megnézzük, mi van most — kód, adatok, számok. Nem tippelünk. Ennek a végén tudod, mibe kerül és mennyi idő.",
  },
  {
    num: "02",
    title: "Terv és keret",
    text: "Fix hatókör, fix árazás, írásos szerződés — szellemi tulajdonnal és adatkezeléssel együtt. Nem ad hoc.",
  },
  {
    num: "03",
    title: "Építés szakaszokban",
    text: "Kéthetente látható eredmény. Élő rendszernél fokozatos átállás — a bolt nem áll le.",
  },
  {
    num: "04",
    title: "Átadás és üzemeltetés",
    text: "Dokumentáció, monitoring, riasztás. Innentől jön a „manage” rész — ha kéred.",
  },
];

export default function Home() {
  const allPostsData = getSortedPostsData();
  const [leadPost, ...restPosts] = allPostsData;
  const minorPosts = restPosts.slice(0, 2);

  return (
    <main className="bg-[var(--ground)] text-[var(--ink)] font-body">
      <JsonLd data={websiteSchema()} />
      <JsonLd data={professionalServiceSchema()} />

      {/* ===== 01 / MŰSZER — a hero maga a bizonyíték ===== */}
      <Rail label="01 / Műszer" dark>
        <section className="px-6 pt-[var(--space-8)] sm:pt-[var(--space-12)] pb-[var(--space-10)]">
          <p className="[font-family:var(--font-mono)] text-[length:var(--text-2xs)] tracking-[0.24em] uppercase text-[var(--mid)] flex items-center gap-3 mb-[var(--space-8)]">
            <span className="w-1.5 h-1.5 bg-[var(--signal)] block animate-pulse" />
            Ez az oldal most megméri magát
          </p>
          <h1 className="font-display font-black leading-[0.86] tracking-[-0.055em] [font-size:var(--text-display)]">
            Nem mondjuk
            <br />
            <span className="text-[var(--dim)]">hogy gyors</span>
            <span className="text-[var(--signal)]">.</span>
          </h1>
          <p className="[font-size:var(--text-xl)] leading-snug text-[var(--ink-2)] max-w-[46ch] mt-[var(--space-8)]">
            Megmutatjuk. Az alábbi számokat nem mi írtuk ide — a te böngésződ mérte, most, ahogy
            betöltötte ezt az oldalt.
          </p>
          <p className="[font-size:var(--text-lg)] leading-snug text-[var(--ink)] max-w-[52ch] mt-[var(--space-6)] pl-[var(--space-4)] border-l-2 border-[var(--signal)]">
            <strong className="font-semibold">Értékesítési rendszert építünk</strong> műszaki és
            ipari B2B cégeknek, akik egyedi ajánlatból élnek: a megkereséstől a szerződésig, és
            utána is. A folyamatot két évtizede értékesítő ember tervezi, és ugyanő építi meg hozzá
            a rendszert.
          </p>
          <div className="flex flex-wrap items-center gap-3 mt-[var(--space-8)]">
            <Button asChild>
              <Link href="/init">Pitcheld el a projekted</Link>
            </Button>
            <Button asChild variant="ghost">
              <Link href="#atvilagitas">Mit találnánk nálad?</Link>
            </Button>
            <span className="[font-family:var(--font-mono)] text-[length:var(--text-2xs)] tracking-[0.1em] text-[var(--dim)]">
              Válasz 2 munkanapon belül
            </span>
          </div>
        </section>

        <HeroInstrument />
      </Rail>

      <Seam />

      {/* ===== 02 / ÁTVILÁGÍTÁS — új szolgáltatás, a belépési pont ===== */}
      <Rail label="02 / Átvilágítás">
        <AuditSpotlight
          kicker="Új szolgáltatás · Átvilágítás, dizájn- és rendszerajánlás"
          headline={AUDIT_PITCH.headline}
          lead="Kívülről nézzük meg az oldaladat, hozzáférés nélkül, úgy, ahogy egy idegen vevő látja. Írásban kapod meg, mi működik, mi nem, és mit javíts először. Ha kéred, utána jön a dizájn- és rendszerajánlás: kattintható látványterv a saját kínálatoddal, és a terv, hogyan lesz az oldalból értékesítési rendszer."
          facts={AUDIT_PITCH.facts}
          chapters={AUDIT_SPOTLIGHT}
          findingsLabel="Valós találatok az eddigi átvilágításainkból · anonimizálva"
          closer={{
            title: "Nálad melyiket találnánk?",
            body: "Eddig minden vizsgált oldalon akadt ezekből. Küldd el a címet, és megmutatjuk, nálad mi az.",
          }}
          primary={{ href: "/init", label: "Kérj átvilágítást" }}
          secondary={{ href: AUDIT_SERVICE.path, label: "Mind a hét fejezet, több találattal" }}
        />
      </Rail>

      <Seam />

      {/* A cégbemutató videó 2026-11-01-én kikerült: a régi „két dolgot csinálunk”
          pozicionálást mondta. A fájlok (public/video/) és az IntroVideo komponens
          megvannak; visszahozni git-ből lehet, új videó és leirat esetén. */}

      {/* ===== 03 / A CÉG MÖGÖTT — óriás idézet ===== */}
      <Rail label="03 / A cég mögött">
        <section className="px-6 py-[var(--space-16)] sm:py-[var(--space-24)] grid grid-cols-1 lg:grid-cols-[1.35fr_1fr] gap-[var(--space-10)] lg:gap-[var(--space-20)] items-start">
          <blockquote className="m-0 font-display font-bold [font-size:var(--text-quote)] leading-[1.06] tracking-[-0.038em]">
            A legjobb kampány sem segít,{" "}
            <em className="not-italic text-[var(--rule-strong)]">
              ha a rendszer mögötte nem működik.
            </em>
          </blockquote>
          <div>
            <Eyebrow>A cég mögött</Eyebrow>
            <p className="[font-size:var(--text-base)] leading-relaxed text-[var(--ink-2)] max-w-[42ch] mb-[var(--space-4)]">
              Több mint két évtizedet töltöttem értékesítéssel és marketinggel. A THE GBR-t azért
              indítottam, mert újra és újra ugyanazt láttam: lassú az oldal, elveszik a megkeresés,
              senki nem méri, mi történik.
            </p>
            <p className="[font-size:var(--text-base)] leading-relaxed text-[var(--ink-2)] max-w-[42ch] mb-[var(--space-4)]">
              Ma egy hatéves cég vagyunk, és pontosan ezt a két oldalt kötjük össze — az
              értékesítési logikát és a technológiát.
            </p>
            <p className="[font-size:var(--text-base)] leading-relaxed text-[var(--ink-2)] max-w-[42ch]">
              Fejlesztési partnerként is dolgozunk — magyar és nyugat-európai ügynökségeknek
              egyaránt.
            </p>
            <div className="mt-[var(--space-6)] pt-[var(--space-4)] border-t border-[var(--rule)] [font-family:var(--font-mono)] text-[length:var(--text-2xs)] tracking-[0.2em] uppercase text-[var(--mid)]">
              Tóth Gábor · Sales &amp; Management
            </div>
          </div>
        </section>
      </Rail>

      <Seam />

      {/* ===== 04 / ÖKOSZISZTÉMA — nem weboldal, értékesítési rendszer ===== */}
      <Rail label="04 / Ökoszisztéma" dark>
        <Okoszisztema
          stages={ECO_STAGES_HU}
          eyebrow="Amit csinálunk"
          title={
            <>
              Nem weboldalt adunk el. Értékesítési ökoszisztémát
              <span className="text-[var(--signal)]">.</span>
            </>
          }
          lead="Egy weboldal önmagában névjegy. Ami eladja a cégedet, az az út, amin egy idegenből vevő lesz: megtalál, meggyőződik, kérdez, ajánlatot kér, és közben nem vész el. Ezt az utat építjük meg és visszük tovább, egy felelős kapcsolattartóval."
          note="Nem kell mind az öt szakasz. A felmérés megmutatja, hol szivárog most a legtöbb."
        />
        <div className="px-6 pb-[var(--space-12)] sm:pb-[var(--space-16)]">
          <Button asChild variant="ghost">
            <Link href="/rendszer">Egy nap a rád szabott rendszerben &rarr;</Link>
          </Button>
        </div>
      </Rail>

      <Seam />

      {/* ===== 04b / SZOLGÁLTATÁSOK — tíz terület ===== */}
      <Rail label="05 / Szolgáltatás">
        <PillerIndex
          eyebrow="Három pillér · egy rendszer"
          lead="A CRM-szoftver eszközt ad folyamat nélkül, a tanácsadó módszert eszköz nélkül, a webügynökség felületet. Mi a hármat egyben: előbb megnézzük, hol vész el az üzlet, aztán megépítjük a rendszert, és mellé a felületet, ami beviszi a megkeresést."
        />
      </Rail>

      {/* ===== 06 / AI-LÁTHATÓSÁG — AEO ===== */}
      <Rail label="06 / AI-láthatóság">
        <section className="px-6 py-[var(--space-16)] sm:py-[var(--space-20)] grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-[var(--space-10)] lg:gap-[var(--space-16)] items-start border-t border-[var(--rule)]">
          <div>
            <Eyebrow>AI-láthatóság (AEO)</Eyebrow>
            <h2 className="font-display font-extrabold [font-size:var(--text-section)] leading-[1.0] tracking-[-0.042em] max-w-[16ch] text-[var(--ink)]">
              Ha az AI-t kérdezik, a te cégedet említi?
            </h2>
            <p className="[font-size:var(--text-base)] leading-relaxed text-[var(--ink-2)] max-w-[46ch] mt-[var(--space-6)]">
              Egyre több vevő nem a Google-ben keres szállítót, hanem megkérdezi a ChatGPT-t. Megnézzük,
              mit lát belőled egy AI, többször és több felületen rákérdezünk, és leírjuk, mit kell
              javítani, hogy legyen mit idéznie rólad.
            </p>
            <p className="[font-size:var(--text-sm)] leading-relaxed text-[var(--mid)] max-w-[46ch] mt-[var(--space-4)]">
              Azt, hogy egy AI téged ajánl, senki nem tudja garantálni. Azt igen, hogy az oldalad
              olvasható legyen számára.
            </p>
            <div className="mt-[var(--space-8)]">
              <Button asChild variant="ghost">
                <Link href="/seo">Hogyan csináljuk &rarr;</Link>
              </Button>
            </div>
          </div>
          <dl className="m-0 grid grid-cols-2 gap-px bg-[var(--rule)] border border-[var(--rule)]">
            {AEO_FACTS.map((fact) => (
              <div key={fact.label} className="bg-[var(--panel)] px-[var(--space-5)] py-[var(--space-6)]">
                <dt className="font-display font-black [font-size:var(--text-3xl)] leading-none tracking-[-0.04em] text-[var(--ink)]">
                  {fact.value}
                </dt>
                <dd className="m-0 mt-[var(--space-3)] [font-family:var(--font-mono)] text-[length:var(--text-2xs)] tracking-[0.14em] uppercase text-[var(--mid)]">
                  {fact.label}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      </Rail>

      {/* ===== 07 / STACK — Next.js, amire a világmárkák építenek ===== */}
      <Rail label="07 / Stack">
        <section className="px-6 pt-[var(--space-16)] sm:pt-[var(--space-20)] pb-[var(--space-8)]">
          <Eyebrow>Műszaki alap · Next.js</Eyebrow>
          <h2 className="font-display font-black [font-size:var(--text-claim)] leading-[0.94] tracking-[-0.05em] max-w-[15ch] text-[var(--ink)]">
            Amire a világmárkák építenek, arra építjük a te oldaladat is
            <span className="text-[var(--signal)]">.</span>
          </h2>
        </section>
        <ul className="m-0 p-0 list-none grid grid-cols-2 lg:grid-cols-3 border-t border-l border-[var(--rule)]">
          {NEXTJS_BRANDS.map((brand) => (
            <li
              key={brand}
              className="px-4 sm:px-6 py-[var(--space-8)] border-r border-b border-[var(--rule)] font-display font-black [font-size:var(--text-2xl)] sm:[font-size:var(--text-4xl)] tracking-[-0.045em] leading-none text-[var(--ink)] hover:text-[var(--signal-deep)] transition-colors"
            >
              {brand}
            </li>
          ))}
        </ul>
        <div className="px-6 py-[var(--space-8)] grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-[var(--space-8)] items-start">
          <p className="[font-size:var(--text-base)] leading-relaxed text-[var(--ink-2)] max-w-[56ch]">
            Ezek a márkák a Next.js hivatalos bemutatóoldalán szerepelnek. Ugyanez a keretrendszer
            van a mi oldalaink alatt is: a sebesség, a keresőoptimalizálás és a biztonság a
            szerkezet része, nem utólagos bővítmény. Nem ígéret arra, hogy a te oldalad ugyanannyit
            javul, hanem bizonyíték arra, hogy a technológia bírja a nagy forgalmat.{" "}
            <a
              href="https://nextjs.org/showcase"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--ink)] underline"
            >
              Forrás: nextjs.org/showcase
            </a>{" "}
            <span className="[font-family:var(--font-mono)] text-[length:var(--text-2xs)] tracking-[0.1em] text-[var(--dim)] whitespace-nowrap">
              {NEXTJS_CHECKED_HU}
            </span>
          </p>
          <div>
            <p className="[font-family:var(--font-mono)] text-[length:var(--text-2xs)] tracking-[0.2em] uppercase text-[var(--mid)] mb-[var(--space-3)]">
              Amivel napi szinten dolgozunk
            </p>
            <p className="font-display font-extrabold [font-size:var(--text-2xl)] leading-snug tracking-[-0.025em] text-[var(--ink)]">
              {TECH_STACK.map((tech, i) => (
                <span key={tech}>
                  {i > 0 && <span className="text-[var(--signal)]"> · </span>}
                  {tech}
                </span>
              ))}
            </p>
          </div>
        </div>
      </Rail>

      {/* ===== 08 / MUNKÁK — jegyzék ===== */}
      <Rail label="08 / Munkák">
        <div className="px-6 pt-[var(--space-16)] sm:pt-[var(--space-24)] pb-[var(--space-6)] sm:pb-[var(--space-10)]">
          <SectionHeader
            eyebrow="Munkák"
            title="Amin dolgozunk"
            lead="Ügyfélmunka és saját termékek, élők és fejlesztés alattiak. A sajátjainknál nincs kire mutogatni, ha valami nem működik, és ez meglátszik azon, ahogy az ügyfeleknek építünk."
          />
        </div>
        <div className="border-t border-[var(--rule)]">
          {PROJECTS.map((project, i) => (
            <div key={project.title} className="border-b border-[var(--rule)]">
            <div
              className="grid grid-cols-[40px_1fr] sm:grid-cols-[56px_1.1fr_1.5fr_minmax(0,180px)] gap-x-[var(--space-4)] sm:gap-x-[var(--space-8)] gap-y-[var(--space-3)] px-6 py-[var(--space-8)] sm:py-[var(--space-10)] items-baseline hover:bg-[var(--panel)] transition-colors"
            >
              <span className="[font-family:var(--font-mono)] text-[length:var(--text-2xs)] tracking-[0.1em] text-[var(--mid)]">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <div
                  className={`[font-family:var(--font-mono)] text-[length:var(--text-2xs)] tracking-[0.18em] uppercase mb-2 ${project.client ? "text-[var(--signal-deep)]" : "text-[var(--mid)]"}`}
                >
                  {project.tag}
                </div>
                <h3 className="font-display font-bold [font-size:var(--text-2xl)] tracking-[-0.025em]">
                  {project.title}
                </h3>
                {project.href && (
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noopener"
                    className="inline-block mt-2 [font-family:var(--font-mono)] text-[length:var(--text-2xs)] tracking-[0.14em] uppercase text-[var(--ink)] underline decoration-[var(--signal)] decoration-2 underline-offset-4 hover:text-[var(--signal-deep)]"
                  >
                    Megnézem élőben ↗
                  </a>
                )}
              </div>
              <div className="col-span-2 sm:col-span-1">
                <p className="[font-size:var(--text-base)] text-[var(--ink-2)] leading-relaxed">
                  {project.desc}
                </p>
                {project.features && (
                  <ul className="mt-[var(--space-4)] grid gap-2">
                    {project.features.map((feature) => (
                      <li
                        key={feature}
                        className="grid grid-cols-[14px_1fr] gap-2 [font-size:var(--text-sm)] text-[var(--ink-2)] leading-snug"
                      >
                        <span aria-hidden="true" className="mt-[0.45em] h-[6px] w-[6px] rounded-full bg-[var(--signal)]" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              <div className="col-span-2 sm:col-span-1 [font-family:var(--font-mono)] text-[length:var(--text-2xs)] tracking-[0.14em] uppercase text-[var(--mid)] sm:text-right">
                {project.meta.map((line) => (
                  <div key={line}>{line}</div>
                ))}
              </div>
            </div>
            {project.shots && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-[var(--space-4)] px-6 pb-[var(--space-8)] sm:pb-[var(--space-10)] sm:pl-[calc(56px+var(--space-8)+24px)]">
                {project.shots.map((shot, j) => (
                  <figure key={shot.src} className={j > 0 ? "hidden sm:block" : undefined}>
                    <div className="overflow-hidden rounded-[6px] border border-[var(--rule)] bg-[var(--ink)] shadow-[0_1px_0_var(--rule)]">
                      <Image
                        src={shot.src}
                        alt={shot.alt}
                        width={1600}
                        height={1000}
                        sizes="(min-width: 640px) 30vw, 100vw"
                        className="block h-auto w-full"
                      />
                    </div>
                    <figcaption className="mt-2 [font-family:var(--font-mono)] text-[length:var(--text-2xs)] tracking-[0.14em] uppercase text-[var(--mid)]">
                      {shot.label}
                    </figcaption>
                  </figure>
                ))}
              </div>
            )}
            </div>
          ))}
        </div>
      </Rail>

      <Seam />

      {/* ===== 09 / MIÉRT SZÁMÍT — sötét állítás ===== */}
      <Rail label="09 / Miért számít" dark>
        <section className="px-6 pt-[var(--space-16)] sm:pt-[var(--space-24)] pb-[var(--space-8)] sm:pb-[var(--space-10)]">
          <Eyebrow>Miért számít</Eyebrow>
          <h2 className="font-display font-black [font-size:var(--text-claim)] leading-[0.94] tracking-[-0.05em] max-w-[14ch] text-[var(--ink)]">
            Aki csak épít, annak nincsenek számai
          </h2>
          <p className="[font-size:var(--text-xl)] leading-relaxed text-[var(--ink-2)] max-w-[58ch] mt-[var(--space-6)]">
            A portfólió megmutatja, mi készült el. Nem mutatja meg, hogy mi lett vele fél évvel
            később. Az átadás után kezdődik az igazi munka — és a legtöbb ügynökség pont ott hagyja
            abba.
          </p>
        </section>
        <div className="grid grid-cols-1 sm:grid-cols-3 border-t border-[var(--rule)]">
          {TRUST_CLAIMS.map((claim, i) => (
            <div
              key={claim.head}
              className={`px-6 py-[var(--space-8)] sm:py-[var(--space-10)] ${i < TRUST_CLAIMS.length - 1 ? "border-b sm:border-b-0 sm:border-r border-[var(--rule)]" : ""}`}
            >
              <h3 className="font-display font-bold [font-size:var(--text-lg)] mb-[var(--space-2)] text-[var(--ink)]">
                {claim.head}
              </h3>
              <p className="[font-size:var(--text-base)] text-[var(--ink-2)] leading-relaxed">
                {claim.text}
              </p>
            </div>
          ))}
        </div>
      </Rail>

      <Seam />

      {/* ===== 10 / CSOMAGOK — összehasonlító táblázat ===== */}
      <Rail label="10 / Indulás" dark={false}>
        <section id="packages" className="px-6 py-[var(--space-16)] sm:py-[var(--space-24)]">
          <SectionHeader
            eyebrow="Együttműködés"
            title="Kicsiben kezdünk"
            lead="A nagy munkákra nincs fix árlista. Fix áras átvilágítással indulunk, utána egy modul élesben, és csak akkor megyünk tovább, ha láttad az első eredményt."
          />

          <div className="overflow-x-auto mt-[var(--space-8)]">
            <table className="w-full border-collapse min-w-[640px]">
              <colgroup>
                <col />
                <col />
                <col style={{ backgroundColor: "var(--panel)" }} />
                <col />
              </colgroup>
              <thead>
                <tr>
                  <th className="text-left align-bottom p-[var(--space-4)] pt-0"></th>
                  {PACKAGE_COLUMNS.map((pkg) => (
                    <th key={pkg.name} className="text-left align-bottom p-[var(--space-4)] pt-0">
                      <span
                        className={`block [font-family:var(--font-mono)] text-[length:var(--text-2xs)] tracking-[0.18em] uppercase mb-[var(--space-2)] ${pkg.hot ? "text-[var(--signal-deep)]" : "text-[var(--mid)]"}`}
                      >
                        {pkg.tag}
                      </span>
                      <span className="block font-display font-bold [font-size:var(--text-xl)] tracking-[-0.025em] mb-[var(--space-2)]">
                        {pkg.name}
                      </span>
                      <span className="[font-family:var(--font-mono)] text-[length:var(--text-2xs)] tracking-[0.1em] text-[var(--mid)]">
                        {pkg.price}
                      </span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {PACKAGE_ROWS.map((row) => (
                  <tr key={row.label}>
                    <th className="text-left font-normal [font-family:var(--font-mono)] text-[length:var(--text-2xs)] tracking-[0.16em] uppercase text-[var(--mid)] border-t border-[var(--rule)] p-[var(--space-4)] w-[26%]">
                      {row.label}
                    </th>
                    {row.values.map((yes, i) => (
                      <td
                        key={i}
                        className="border-t border-[var(--rule)] p-[var(--space-4)] [font-size:var(--text-base)]"
                      >
                        {yes ? (
                          <span className="font-display font-bold text-[var(--signal-deep)]">
                            ✓
                          </span>
                        ) : (
                          <span className="text-[var(--rule-strong)]">—</span>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  <td className="p-[var(--space-4)] pt-[var(--space-6)] border-t border-[var(--rule)]"></td>
                  {PACKAGE_COLUMNS.map((pkg) => (
                    <td
                      key={pkg.name}
                      className="p-[var(--space-4)] pt-[var(--space-6)] border-t border-[var(--rule)]"
                    >
                      <Button asChild variant={pkg.hot ? "primary" : "ghost"} size="sm">
                        <Link href={pkg.href}>Beszéljünk róla</Link>
                      </Button>
                    </td>
                  ))}
                </tr>
              </tfoot>
            </table>
          </div>
          <p className="[font-size:var(--text-sm)] leading-relaxed text-[var(--mid)] mt-[var(--space-6)]">
            Weboldalt vagy webshopot keresel, rendszer nélkül?{" "}
            <Link href="/architektura" className="text-[var(--ink)] underline decoration-[var(--rule-strong)] underline-offset-4 hover:decoration-[var(--signal)]">
              A weboldal- és webshopcsomagok itt vannak &rarr;
            </Link>
          </p>
        </section>
      </Rail>

      {/* ===== 11 / FOLYAMAT ===== */}
      <Rail label="11 / Folyamat">
        <div className="px-6 pt-[var(--space-16)] sm:pt-[var(--space-24)] pb-[var(--space-6)] sm:pb-[var(--space-10)]">
          <SectionHeader
            eyebrow="Folyamat"
            title="Nincs meglepetés a végén"
            lead="Minden szakasz végén van valami, amit meg tudsz nézni."
          />
        </div>
        <div className="border-t border-[var(--rule)]">
          {PROCESS_STEPS.map((step) => (
            <div
              key={step.num}
              id={step.num === "01" ? "folyamat" : undefined}
              className="grid grid-cols-1 sm:grid-cols-[minmax(110px,16%)_1fr] gap-[var(--space-4)] sm:gap-[var(--space-10)] px-6 py-[var(--space-8)] sm:py-[var(--space-10)] border-b border-[var(--rule)] items-start"
            >
              <div className="font-display font-black [font-size:var(--text-numeral-lg)] leading-[0.8] tracking-[-0.06em] text-[var(--rule)]">
                {step.num}
              </div>
              <div>
                <h3 className="font-display font-bold [font-size:var(--text-2xl)] tracking-[-0.025em] mb-[var(--space-3)]">
                  {step.title}
                </h3>
                <p className="[font-size:var(--text-base)] leading-relaxed text-[var(--ink-2)] max-w-[62ch]">
                  {step.text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Rail>

      {/* ===== 12 / ÍRÁSOK — kiemelt + lista ===== */}
      <Rail label="12 / Írások">
        <div className="px-6 pt-[var(--space-16)] sm:pt-[var(--space-24)] pb-[var(--space-6)] sm:pb-[var(--space-10)]">
          <SectionHeader
            eyebrow="Írások"
            title="Amit közben megtanulunk"
            lead="Nem tartalomgyár. Amit leírunk, azt előbb megcsináltuk."
          />
        </div>
        {leadPost && (
          <div className="grid grid-cols-1 lg:grid-cols-[1.25fr_1fr] border-t border-[var(--rule)]">
            <Link
              href={`/hirek/${leadPost.id}`}
              className="block px-6 py-[var(--space-10)] sm:py-[var(--space-12)] border-b lg:border-b-0 lg:border-r border-[var(--rule)] hover:bg-[var(--panel)] transition-colors group"
            >
              <div className="flex flex-wrap gap-4 [font-family:var(--font-mono)] text-[length:var(--text-2xs)] tracking-[0.18em] uppercase text-[var(--mid)] mb-[var(--space-5)]">
                <span className="text-[var(--signal-deep)]">{leadPost.category || "Írások"}</span>
                <span>
                  {new Intl.DateTimeFormat("hu-HU", {
                    year: "numeric",
                    month: "2-digit",
                    day: "2-digit",
                  }).format(new Date(leadPost.date))}
                </span>
                <span>{leadPost.readTime}</span>
              </div>
              <h3 className="font-body font-semibold [font-size:var(--text-4xl)] leading-[1.14] tracking-[-0.015em] max-w-[22ch] mb-[var(--space-4)]">
                {leadPost.title}
              </h3>
              <p className="[font-size:var(--text-base)] text-[var(--ink-2)] leading-relaxed max-w-[44ch]">
                {leadPost.excerpt}
              </p>
              <span className="inline-block mt-[var(--space-6)] [font-family:var(--font-mono)] text-[length:var(--text-2xs)] tracking-[0.2em] uppercase text-[var(--mid)] group-hover:text-[var(--signal-deep)] transition-colors">
                Elolvasom &rarr;
              </span>
            </Link>
            <div className="flex flex-col">
              {minorPosts.map((post) => (
                <Link
                  key={post.id}
                  href={`/hirek/${post.id}`}
                  className="block px-6 py-[var(--space-6)] sm:py-[var(--space-8)] border-b border-[var(--rule)] hover:bg-[var(--panel)] transition-colors flex-1 group"
                >
                  <div className="flex flex-wrap gap-3 [font-family:var(--font-mono)] text-[length:var(--text-2xs)] tracking-[0.18em] uppercase text-[var(--mid)]">
                    <span className="text-[var(--signal-deep)]">{post.category || "Írások"}</span>
                    <span>{post.readTime}</span>
                  </div>
                  <h3 className="font-body font-semibold [font-size:var(--text-xl)] leading-[1.24] tracking-[-0.008em] mt-[var(--space-3)] group-hover:text-[var(--signal-deep)] transition-colors">
                    {post.title}
                  </h3>
                </Link>
              ))}
              <Link
                href="/hirek"
                className="flex justify-between px-6 py-[var(--space-5)] border-t border-[var(--rule)] [font-family:var(--font-mono)] text-[length:var(--text-2xs)] tracking-[0.2em] uppercase text-[var(--mid)] hover:text-[var(--ink)] hover:bg-[var(--panel)] transition-colors"
              >
                <span>Összes írás</span>
                <span>&rarr;</span>
              </Link>
            </div>
          </div>
        )}
      </Rail>

      <Seam />

      {/* ===== 12b / FIX ÁRON — kicsi, fix áras első lépések, a záró CTA előtt ===== */}
      <Rail label="12b / Fix áron">
        <GyorsIndulasBlokk />
      </Rail>

      <Seam />

      {/* ===== 13 / KAPCSOLAT — záró CTA ===== */}
      <Rail label="13 / Kapcsolat" dark>
        <section id="contact" className="px-6 py-[var(--space-20)] sm:py-[var(--space-32)]">
          <Eyebrow>Kapcsolat</Eyebrow>
          <h2 className="font-display font-black [font-size:var(--text-final)] leading-[0.9] tracking-[-0.055em] max-w-[12ch] mb-[var(--space-6)] text-[var(--ink)]">
            Pitcheld el a projekted
          </h2>
          <p className="[font-size:var(--text-lg)] text-[var(--ink-2)] max-w-[52ch] leading-relaxed mb-[var(--space-8)]">
            Nem minden projektet vállalunk el — ezért kérdezünk előbb. Írd le, mit szeretnél elérni,
            és két munkanapon belül válaszolunk. Ha nem illünk össze, azt is megmondjuk.
          </p>
          <Button asChild>
            <Link href="/init">Kezdjük &rarr;</Link>
          </Button>
          <p className="[font-family:var(--font-mono)] text-[length:var(--text-2xs)] tracking-[0.1em] text-[var(--dim)] mt-[var(--space-6)]">
            Vagy írj közvetlenül: gabor@thegbr.eu
          </p>
        </section>
      </Rail>
    </main>
  );
}
