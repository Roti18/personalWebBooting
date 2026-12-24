import type { Ref } from "react";
import Foto from "@/components/Foto";
import type { Mahasiswa } from "@/data/mahasiswa";

type Props = { mhs: Mahasiswa | null; ref: Ref<HTMLDialogElement> };

export default function MahasiswaDialog({ mhs, ref }: Props) {
  return (
    <dialog
      ref={ref}
      data-lenis-prevent
      aria-labelledby="dialog-nama"
      // Klik di luar isi (backdrop) menutup dialog.
      onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
      className="m-auto will-change-transform w-[min(58rem,calc(100%-2rem))] overscroll-contain rounded-2xl bg-kertas outline-none backdrop:bg-tinta/60"
    >
      {mhs && (
        <div className="grid grid-cols-2 gap-3 p-3 sm:grid-cols-[1fr_1fr_1.35fr] sm:p-4">
          <Foto src={mhs.selfie} buram={mhs.buram} nama={mhs.nama} berwarna />
          <Foto src={mhs.formal} buram={mhs.buram} nama={mhs.nama} berwarna />
          <div className="col-span-2 flex flex-col gap-6 p-2 sm:col-span-1 sm:pl-5">
            <h3 id="dialog-nama" className="text-3xl break-words">
              {mhs.nama}
            </h3>
            <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2">
              <Baris label="NIM" isi={mhs.nim} />
              <Baris label="Kelompok" isi={mhs.kelompok} />
              <Baris label="Lahir" isi={mhs.ttl} />
              <Baris label="Alamat" isi={mhs.alamat} />
              <Baris label="Telepon" isi={mhs.no} />
            </dl>
            <form method="dialog" className="mt-auto flex gap-2 font-medium">
              {mhs.web && (
                <a
                  href={mhs.web}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg bg-tinta px-4 py-2 text-kertas hover:bg-black"
                >
                  Buka web
                </a>
              )}
              <button className="rounded-lg px-4 py-2 hover:bg-kotak">
                Tutup
              </button>
            </form>
          </div>
        </div>
      )}
    </dialog>
  );
}

function Baris({ label, isi }: { label: string; isi: string | number }) {
  return (
    <>
      <dt className="text-abu">{label}</dt>
      <dd className="min-w-0 break-words tabular-nums">{isi}</dd>
    </>
  );
}
