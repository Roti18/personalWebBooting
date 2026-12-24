import Foto from "@/components/Foto";
import type { Mahasiswa } from "@/data/mahasiswa";

const JUMLAH_WAJAH = 16;

export default function Hero({ data }: { data: Mahasiswa[] }) {
  // Ambil wajah secara merata dari seluruh angkatan.
  const berfoto = data.filter((mhs) => mhs.selfie);
  const jarak = Math.floor(berfoto.length / JUMLAH_WAJAH);
  const wajah = berfoto.filter((_, i) => i % jarak === 0).slice(0, JUMLAH_WAJAH);

  return (
    <header className="grid grid-cols-4 gap-1.5 sm:gap-2.5 lg:grid-cols-8">
      <div className="col-span-4 flex flex-col justify-between gap-4 pt-1 pb-5 lg:pr-6 lg:row-span-2 lg:pb-2">
        <h1 data-masuk="teks" className="text-[min(14.5vw,6.5rem)] lg:text-[min(7.4vw,6.5rem)]">
          Angkatan <br className="max-lg:hidden" />
          24
        </h1>
        <p data-masuk="teks" className="max-w-[34ch] text-lg text-abu">
          {data.length} mahasiswa Teknik Informatika Universitas Trunojoyo
          Madura.
        </p>
      </div>
      {wajah.map((mhs) => (
        <div key={mhs.nim} data-masuk="foto" className="group">
          <Foto src={mhs.selfie} srcHp={mhs.hp} buram={mhs.buram} nama={mhs.nama} segera />
        </div>
      ))}
    </header>
  );
}
