import Foto from "@/components/Foto";
import type { Mahasiswa } from "@/data/mahasiswa";

type Props = { mhs: Mahasiswa; onBuka: (mhs: Mahasiswa) => void };

export default function MahasiswaCard({ mhs, onBuka }: Props) {
  return (
    <li className="tunda-render">
      <button
        type="button"
        onClick={() => onBuka(mhs)}
        className="group block w-full rounded-lg text-left -outline-offset-2"
      >
        <Foto
          src={mhs.selfie ?? mhs.formal}
          srcHp={mhs.hp}
          buram={mhs.buram}
          nama={mhs.nama}
        />
        <span className="mt-2.5 block leading-snug font-medium">{mhs.nama}</span>
        <span className="block text-sm text-abu">Kelompok {mhs.kelompok}</span>
      </button>
    </li>
  );
}
