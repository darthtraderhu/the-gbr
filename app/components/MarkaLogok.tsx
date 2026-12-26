import Image from "next/image";
import type { Logo } from "@/lib/munkak";

// Ügyfél márkalogói fehér lapon: a gyári színek így világos és sötét
// témában is olvashatók maradnak.
export default function MarkaLogok({
  logos,
  size = "sm",
}: {
  logos: Logo[];
  size?: "sm" | "lg";
}) {
  const h = size === "lg" ? 28 : 18;
  return (
    <ul className="flex flex-wrap items-center gap-2" aria-label="Márkák">
      {logos.map((logo) => (
        <li
          key={logo.src}
          className={`inline-flex items-center rounded-[4px] border border-[var(--rule)] bg-white ${size === "lg" ? "px-4 py-3" : "px-3 py-2"}`}
        >
          <Image
            src={logo.src}
            alt={logo.alt}
            width={Math.round((logo.width / logo.height) * h)}
            height={h}
            unoptimized
            className="block w-auto"
            style={{ height: h }}
          />
        </li>
      ))}
    </ul>
  );
}
