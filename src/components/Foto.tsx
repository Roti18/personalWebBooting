"use client";

type Props = {
  src: string | null;
  /** Pengganti untuk layar sentuh. */
  srcHp?: string | null;
  /** Versi mini (base64) yang tampil selama foto dimuat. */
  buram?: string | null;
  nama: string;
  /** Muat langsung, untuk foto yang terlihat sejak halaman dibuka. */
  segera?: boolean;
  berwarna?: boolean;
};

const tajamkan = (img: HTMLImageElement) => {
  img.parentElement!.dataset.siap = "";
};

export default function Foto({ src, srcHp, buram, nama, segera, berwarna }: Props) {
  const inisial = nama
    .split(" ")
    .slice(0, 2)
    .map((kata) => kata[0])
    .join("");

  return (
    <span
      className="relative block aspect-4/5 overflow-hidden rounded-lg bg-kotak bg-cover"
      style={src && buram ? { backgroundImage: `url(data:image/webp;base64,${buram})` } : undefined}
    >
      {!src && (
        <span
          aria-hidden
          className="absolute inset-0 grid place-items-center text-2xl font-medium text-abu"
        >
          {inisial}
        </span>
      )}
      {src && (
        <picture key={src} className="buka-foto absolute inset-0">
          {srcHp && <source media="(hover: none)" srcSet={srcHp} />}
          <img
            // Foto bisa selesai dimuat sebelum React siap, jadi onLoad saja tidak cukup.
            ref={(img) => {
              if (img?.complete && img.naturalWidth) tajamkan(img);
            }}
            onLoad={(e) => tajamkan(e.currentTarget)}
            src={src}
            alt=""
            loading={segera ? "eager" : "lazy"}
            className={`size-full object-cover ${berwarna ? "" : "hitam-putih"}`}
          />
        </picture>
      )}
    </span>
  );
}
