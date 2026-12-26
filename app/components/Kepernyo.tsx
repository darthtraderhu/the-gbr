import Image from "next/image";

// Képernyőkép keretben az esettanulmány-oldalakon (public/munkak/).
export default function Kepernyo({
  src,
  alt,
  priority,
  mobil,
}: {
  src: string;
  alt: string;
  priority?: boolean;
  /** Telefonos kép (585×1266), lekerekítettebb kerettel. */
  mobil?: boolean;
}) {
  return (
    <div
      className={`overflow-hidden border border-[var(--rule)] bg-[#0b0b0b] ${mobil ? "rounded-[18px]" : "rounded-[6px]"}`}
    >
      <Image
        src={src}
        alt={alt}
        width={mobil ? 585 : 1600}
        height={mobil ? 1266 : 1000}
        sizes={mobil ? "(min-width: 1024px) 20vw, 45vw" : "(min-width: 1024px) 50vw, 100vw"}
        priority={priority}
        className="block h-auto w-full"
      />
    </div>
  );
}
