"use client";

import { useRef, useState } from "react";
import { animasiModal } from "@/components/Gerak";
import MahasiswaCard from "@/components/MahasiswaCard";
import MahasiswaDialog from "@/components/MahasiswaDialog";
import type { Mahasiswa } from "@/data/mahasiswa";

const SEMUA = 0;
const kelompokList = [SEMUA, ...Array.from({ length: 12 }, (_, i) => i + 1)];

// Semua data yang tampil di detail ikut dicari.
// "kelompok 7" dijadikan satu kata, supaya angkanya tidak dicocokkan ke NIM atau telepon.
const satukanKelompok = (teks: string) => teks.replace(/kelompok\s*(\d+)/g, "kelompok-$1;");
const semuaData = (mhs: Mahasiswa) =>
  satukanKelompok(
    `${mhs.nama} ${mhs.nim} kelompok ${mhs.kelompok} ${mhs.alamat} ${mhs.ttl} ${mhs.no}`.toLowerCase()
  );

export default function CardList({ data }: { data: Mahasiswa[] }) {
  const [query, setQuery] = useState("");
  const [kelompok, setKelompok] = useState(SEMUA);
  const [dipilih, setDipilih] = useState<Mahasiswa | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const bagianRef = useRef<HTMLElement>(null);

  const kata = satukanKelompok(query.trim().toLowerCase()).split(/\s+/);
  const cocok = (teks: string) => kata.every((k) => teks.includes(k));
  const cocokNama = (mhs: Mahasiswa) => Number(cocok(mhs.nama.toLowerCase()));
  const hasil = data
    .filter((mhs) => (kelompok === SEMUA || mhs.kelompok === kelompok) && cocok(semuaData(mhs)))
    // Yang cocok di nama tampil lebih dulu.
    .sort((a, b) => cocokNama(b) - cocokNama(a));

  // Mengetik selalu mencari ke semua kelompok, dan hasilnya langsung terlihat dari atas.
  const cari = (teks: string) => {
    setQuery(teks);
    setKelompok(SEMUA);
    const bagian = bagianRef.current;
    if (bagian && bagian.getBoundingClientRect().top < 0) bagian.scrollIntoView();
  };

  const buka = (mhs: Mahasiswa) => {
    setDipilih(mhs);
    const dialog = dialogRef.current;
    if (!dialog) return;
    dialog.showModal();
    animasiModal(dialog);
  };

  return (
    <section ref={bagianRef}>
      <div className="sticky top-0 z-10 -mx-4 flex flex-wrap items-center gap-x-6 border-b border-tinta bg-kertas px-4 pt-2 pb-2 sm:-mx-8 sm:px-8 lg:mx-0 lg:px-0">
        <input
          data-ketik
          type="search"
          value={query}
          onChange={(e) => cari(e.target.value)}
          placeholder="Cari nama, NIM, atau kota"
          aria-label="Cari nama, NIM, kelompok, atau kota"
          className="min-w-52 flex-1 py-2 text-xl outline-none placeholder:text-abu"
        />
        <div
          role="group"
          aria-label="Saring menurut kelompok"
          className="-mx-4 flex overflow-x-auto px-2 tabular-nums [scrollbar-width:none] sm:-mx-2 sm:px-0"
        >
          {kelompokList.map((nomor) => (
            <button
              key={nomor}
              type="button"
              aria-pressed={kelompok === nomor}
              aria-label={nomor === SEMUA ? "Semua kelompok" : `Kelompok ${nomor}`}
              onClick={() => setKelompok(nomor)}
              className="min-w-9 shrink-0 rounded-md px-2 py-1.5 text-abu hover:text-tinta aria-pressed:bg-tinta aria-pressed:text-kertas"
            >
              {nomor === SEMUA ? "Semua" : nomor}
            </button>
          ))}
        </div>
      </div>

      <p aria-live="polite" className="my-4 text-sm text-abu tabular-nums">
        {hasil.length > 0
          ? `${hasil.length} mahasiswa`
          : "Tidak ada yang cocok. Coba kata lain atau pilih Semua."}
      </p>

      <ul className="grid grid-cols-2 gap-x-3 gap-y-7 sm:grid-cols-3 sm:gap-x-4.5 sm:gap-y-9 lg:grid-cols-5">
        {hasil.map((mhs) => (
          <MahasiswaCard key={mhs.nim} mhs={mhs} onBuka={buka} />
        ))}
      </ul>

      <MahasiswaDialog ref={dialogRef} mhs={dipilih} />
    </section>
  );
}
