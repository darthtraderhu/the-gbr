import Image from "next/image";
import type { Logo } from "@/lib/munkak";

// Ügyfél márkalogói háttér nélkül, egyforma dobozban: mindegyik ugyanakkora
// helyet kap, a logó benne arányosan áll (object-contain). Sötét témában
// egyszínű világos lesz (.marka-logo, globals.css), hogy olvasható maradjon.
export default function MarkaLogok({
  logos,
  size = "sm",
}: {
  logos: Logo[];
  size?: "sm" | "lg";
}) {
  const box = size === "lg" ? "h-[40px] w-[128px]" : "h-[30px] w-[96px]";
  return (
    <ul className="flex flex-wrap items-center gap-x-[var(--space-6)] gap-y-[var(--space-3)]" aria-label="Márkák">
      {logos.map((logo) =>
        "wordmark" in logo ? (
          <li key="thegbr" className={`flex shrink-0 items-center ${box}`}>
            <span
              className={`font-display font-extrabold tracking-[-0.045em] whitespace-nowrap text-[var(--ink)] ${size === "lg" ? "text-[30px]" : "text-[22px]"}`}
            >
              THE GBR<span className="text-[var(--signal)]">.</span>
            </span>
          </li>
        ) : (
        <li key={logo.src} className={`relative shrink-0 ${box}`}>
          <Image
            src={logo.src}
            alt={logo.alt}
            fill
            unoptimized
            sizes="128px"
            className="marka-logo object-contain object-left"
          />
        </li>
        ),
      )}
    </ul>
  );
}
