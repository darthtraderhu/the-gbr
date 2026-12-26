import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SITE_URL } from "@/lib/site";
import { breadcrumbSchema } from "@/lib/jsonld";
import { HONDASHOP } from "@/lib/munkak";
import JsonLd from "@/app/components/JsonLd";
import MarkaLogok from "@/app/components/MarkaLogok";
import { Button, Eyebrow, Rail, Seam } from "@/app/components/ui";

// Esettanulmány: a hondashop.hu. Az ügyfél hozzájárult a névhez, a logókhoz
// és a képekhez. Szabály: csak az élő oldalon ellenőrizhető állítás, a
// kezelőfelületről és a vásárlói adatokról nincs kép. Mért eredményszám
// (forgalom, rendelés, keresőhelyezés) csak forrással kerülhet ide.

const PATH = HONDASHOP.path;
const TITLE = "HondaShop esettanulmány: három márka, egy saját webáruház | THE GBR";
const DESCRIPTION =
  "A Honda, az EGO POWER+ és az MP Motor hivatalos webáruháza: saját rendszer garanciaregisztrációval, országos kereskedőkeresővel és partnerprogrammal. Mi építettük, mi üzemeltetjük.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: `${SITE_URL}${PATH}`,
    images: [{ url: "/munkak/hondashop/fooldal.webp", width: 1600, height: 1000 }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

const KEP = "/munkak/hondashop";

const TENYEK = [
  { ertek: "3", cimke: "márka egy boltban" },
  { ertek: "~400", cimke: "termék, bruttó és nettó árral" },
  { ertek: "0", cimke: "perc leállás az átállás alatt" },
  { ertek: "1", cimke: "felelős: mi építjük és üzemeltetjük" },
] as const;

const MODULOK = [
  {
    szam: "01",
    cim: "Kirakat, ami eladja a gépet",
    szoveg:
      "Márkánként saját világ, kategóriánként szűrhető kínálat, termékoldal galériával, cikkszámmal, bruttó és nettó árral. A cégeknek nem kell fejben számolniuk az áfát.",
    kep: { src: `${KEP}/termekoldal.webp`, alt: "Termékoldal: Honda HRX 476 QYE önjáró fűnyíró" },
  },
  {
    szam: "02",
    cim: "Garanciaregisztráció a fiókban",
    szoveg:
      "A vásárló a gépét a saját fiókjához regisztrálja. A jótállási jegy e-mailben és a fiókban is megvan, PDF-ben letölthető, a szervizelőzménnyel együtt. Nincs papír, ami elkallódik.",
    kep: { src: `${KEP}/garancia-regisztracio.webp`, alt: "Garanciaregisztráció jótállási időkkel" },
  },
  {
    szam: "03",
    cim: "Teljes kínálat, márka és kategória szerint",
    szoveg:
      "Egy helyen minden gép és tartozék. A szűrő márkára és kategóriára is működik, így a vevő két kattintással ott van, ahol vásárolni akar.",
    kep: { src: `${KEP}/kinalat.webp`, alt: "Teljes kínálat márka- és kategóriaszűrővel" },
  },
  {
    szam: "04",
    cim: "Partnereknek is dolgozik",
    szoveg:
      "Viszonteladói és robotfűnyíró-telepítő partnerprogram saját oldallal, országos kereskedő- és szervizkereső térképpel. A webáruház nemcsak a végfelhasználónak ad el, hanem a hálózatot is építi.",
    kep: { src: `${KEP}/viszontelado.webp`, alt: "Viszonteladói program oldala" },
  },
] as const;

const HATTER = [
  { cim: "Saját kezelőfelület", szoveg: "A csapat maga kezeli a termékeket és a tartalmat. A felületről nem teszünk ki képet: ügyféladat van rajta." },
  { cim: "Magazin és hírlevél", szoveg: "Szezon előtti tippek, újdonságok, akciók. Feliratkozás csak hozzájárulással, leiratkozás egy kattintás." },
  { cim: "Telefonra szabva", szoveg: "A kirakat és a termékoldal mobilon is teljes értékű, nem egy összenyomott asztali oldal." },
  { cim: "Üzemeltetés", szoveg: "Nem adjuk át és felejtjük el: figyeljük, javítjuk, fejlesztjük. Ha valami nem működik, nincs kire mutogatni." },
] as const;

const H2 =
  "font-display font-black [font-size:var(--text-section)] leading-[0.95] tracking-[-0.045em] max-w-[18ch] text-[var(--ink)]";
const LEAD = "[font-size:var(--text-base)] leading-relaxed text-[var(--ink-2)] max-w-[56ch]";

function Pont() {
  return <span className="text-[var(--signal)]">.</span>;
}

function Kepernyo({ src, alt, priority }: { src: string; alt: string; priority?: boolean }) {
  return (
    <div className="overflow-hidden rounded-[6px] border border-[var(--rule)] bg-[#0b0b0b]">
      <Image
        src={src}
        alt={alt}
        width={1600}
        height={1000}
        sizes="(min-width: 1024px) 50vw, 100vw"
        priority={priority}
        className="block h-auto w-full"
      />
    </div>
  );
}

export default function HondaShopEsettanulmany() {
  return (
    <main className="bg-[var(--ground)] text-[var(--ink)] font-body">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Főoldal", url: SITE_URL },
          { name: "HondaShop esettanulmány", url: `${SITE_URL}${PATH}` },
        ])}
      />

      {/* ===== HERO ===== */}
      <Rail label="Esettanulmány" dark>
        <section className="px-6 grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-[var(--space-10)] lg:gap-[var(--space-16)] items-center pt-[var(--space-10)] sm:pt-[var(--space-16)] pb-[var(--space-12)] sm:pb-[var(--space-20)]">
          <div>
            <Eyebrow>Esettanulmány · Ügyfél · élő</Eyebrow>
            <h1 className="font-display font-black leading-[0.9] tracking-[-0.052em] [font-size:var(--text-claim)] max-w-[12ch]">
              HondaShop. Három márka, egy rendszer<Pont />
            </h1>
            <p className="[font-size:var(--text-xl)] leading-snug text-[var(--ink-2)] max-w-[46ch] mt-[var(--space-8)]">
              A Honda, az EGO POWER+ és az MP Motor gépeinek hivatalos webáruháza egy több évtizede
              piacon lévő importőrnek. Nem sablonbolt, hanem saját rendszer, amelyet az élő bolt
              mellett építettünk újra. Mi építettük, mi üzemeltetjük.
            </p>
            <div className="mt-[var(--space-6)]">
              <MarkaLogok logos={HONDASHOP.logos} size="lg" />
            </div>
            <div className="mt-[var(--space-8)] flex flex-wrap gap-[var(--space-3)]">
              <Button asChild>
                <a href={HONDASHOP.url} target="_blank" rel="noopener">
                  Megnézem élőben ↗
                </a>
              </Button>
              <Button asChild variant="ghost">
                <Link href="/init">Nekem is ilyen kell</Link>
              </Button>
            </div>
          </div>
          <Kepernyo src={`${KEP}/fooldal.webp`} alt="A hondashop.hu nyitóoldala: Honda és EGO POWER+ márkablokk" priority />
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

      {/* ===== A FELADAT ===== */}
      <Rail label="A feladat">
        <section className="px-6 py-[var(--space-16)] sm:py-[var(--space-20)] grid grid-cols-1 lg:grid-cols-2 gap-[var(--space-8)] lg:gap-[var(--space-16)]">
          <div>
            <Eyebrow>A feladat</Eyebrow>
            <h2 className={H2}>
              Élő bolt, ami közben nem állhat le<Pont />
            </h2>
          </div>
          <div className="grid gap-[var(--space-5)]">
            <p className={LEAD}>
              Három márka, több száz termék, országos kereskedőhálózat és szervizek. A vevő a gépet
              keresi, a kereskedő a partnert, a gyári garanciához pedig papír kell, ami elkallódik.
            </p>
            <p className={LEAD}>
              A boltnak közben végig árulnia kellett. Ezért nem egyik napról a másikra cseréltük le,
              hanem szakaszokban építettük újra a működő oldal mellett, és a bolt egy percre sem
              állt le.
            </p>
          </div>
        </section>
      </Rail>

      <Seam />

      {/* ===== AMIT ÉPÍTETTÜNK ===== */}
      <Rail label="Amit építettünk">
        <section className="px-6 pt-[var(--space-16)] sm:pt-[var(--space-20)] pb-[var(--space-6)]">
          <Eyebrow>Amit építettünk</Eyebrow>
          <h2 className={H2}>
            Nem webshop. Értékesítési rendszer<Pont />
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

      {/* ===== HÁTTÉR + MOBIL ===== */}
      <Rail label="A háttér" dark>
        <section className="px-6 py-[var(--space-16)] sm:py-[var(--space-20)] grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-[var(--space-10)] lg:gap-[var(--space-16)] items-start">
          <div>
            <Eyebrow>Ami nem látszik</Eyebrow>
            <h2 className={H2}>
              A kirakat mögött is mi dolgozunk<Pont />
            </h2>
            <div className="mt-[var(--space-10)] grid grid-cols-1 sm:grid-cols-2 border-t border-l border-[var(--rule)]">
              {HATTER.map((h) => (
                <div key={h.cim} className="p-[var(--space-6)] border-r border-b border-[var(--rule)]">
                  <h3 className="font-display font-bold [font-size:var(--text-lg)] mb-[var(--space-2)] text-[var(--ink)]">
                    {h.cim}
                  </h3>
                  <p className="[font-size:var(--text-base)] leading-relaxed text-[var(--ink-2)]">{h.szoveg}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-[var(--space-4)]">
            {[
              { src: `${KEP}/mobil-fo.webp`, alt: "A hondashop.hu nyitóoldala telefonon" },
              { src: `${KEP}/mobil-termek.webp`, alt: "Termékoldal telefonon" },
            ].map((k) => (
              <div key={k.src} className="overflow-hidden rounded-[18px] border border-[var(--rule)] bg-[#0b0b0b]">
                <Image src={k.src} alt={k.alt} width={585} height={1266} sizes="(min-width: 1024px) 20vw, 45vw" className="block h-auto w-full" />
              </div>
            ))}
          </div>
        </section>
      </Rail>

      <Seam />

      {/* ===== CTA ===== */}
      <Rail label="Neked">
        <section className="px-6 py-[var(--space-16)] sm:py-[var(--space-20)]">
          <Eyebrow>Neked is ez kell?</Eyebrow>
          <h2 className={H2}>
            Mondd el, mit árulsz. Megmutatjuk, mi kell hozzá<Pont />
          </h2>
          <p className={`${LEAD} mt-[var(--space-6)]`}>
            Felmérjük, mi van most, és írásban megkapod, mivel kezdenénk és mennyibe kerül. Ha már
            fut egy boltod, az átállás alatt sem áll le.
          </p>
          <div className="mt-[var(--space-8)] flex flex-wrap gap-[var(--space-3)]">
            <Button asChild>
              <Link href="/init">Beszéljünk</Link>
            </Button>
            <Button asChild variant="ghost">
              <Link href="/arzenal/weboldal-fejlesztes">Weboldal és webshop</Link>
            </Button>
          </div>
          <p className="mt-[var(--space-10)] [font-family:var(--font-mono)] text-[length:var(--text-2xs)] tracking-[0.14em] uppercase text-[var(--dim)]">
            A képek az élő oldalról készültek, 2026. december. Személyes adat nincs rajtuk.
          </p>
        </section>
      </Rail>
    </main>
  );
}
