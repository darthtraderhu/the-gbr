// Névvel szereplő ügyfélmunkák közös adatai (főoldali kártya + esettanulmány).
// Név, logó és kép csak az ügyfél hozzájárulásával kerülhet ide. Minden állítás
// az élő oldalon ellenőrizhető; mért eredményszám csak forrással jöhet.

export type Logo =
  | { src: string; alt: string; width: number; height: number }
  /** A saját szövegjelünk (THE GBR. lime ponttal), szövegként, mint a fejlécben. */
  | { wordmark: true };

export const THEGBR_LOGO: Logo = { wordmark: true };

export const HONDASHOP = {
  path: "/munkak/hondashop",
  url: "https://www.hondashop.hu/",
  logos: [
    { src: "/munkak/hondashop/logo/honda.svg", alt: "Honda", width: 1579, height: 195 },
    { src: "/munkak/hondashop/logo/ego.svg", alt: "EGO POWER+", width: 602, height: 217 },
    { src: "/munkak/hondashop/logo/mp.svg", alt: "MP Motor", width: 1923, height: 442 },
  ] satisfies Logo[],
};

// Saját termék: a képek a valódi rendszerről készültek, a bemutató szervezet
// kitalált adataival (gbr-sales scripts/demo-szervezet.mjs). Ügyféladat nincs rajtuk.
export const ERTEKESITESI_RENDSZER = {
  path: "/munkak/ertekesitesi-rendszer",
  logos: [THEGBR_LOGO] satisfies Logo[],
};
