type Props = {
  src: string | null;
  /** Pengganti untuk layar sentuh. */
  srcHp?: string | null;
  nama: string;
  /** Muat langsung, untuk foto yang terlihat sejak halaman dibuka. */
  segera?: boolean;
  berwarna?: boolean;
};

export default function Foto({ src, srcHp, nama, segera, berwarna }: Props) {
  const inisial = nama
    .split(" ")
    .slice(0, 2)
    .map((kata) => kata[0])
    .join("");

  return (
    <span className="relative block aspect-4/5 overflow-hidden rounded-lg bg-kotak">
      {/* Terlihat selama foto dimuat, atau kalau fotonya tidak ada. */}
      <span
        aria-hidden
        className="absolute inset-0 grid place-items-center text-2xl font-medium text-abu"
      >
        {inisial}
      </span>
      {src && (
        <picture key={src}>
          {srcHp && <source media="(hover: none)" srcSet={srcHp} />}
          <img
            src={src}
            alt=""
            loading={segera ? "eager" : "lazy"}
            className={`absolute inset-0 size-full object-cover ${berwarna ? "" : "hitam-putih"}`}
          />
        </picture>
      )}
    </span>
  );
}
