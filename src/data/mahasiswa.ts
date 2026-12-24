import { existsSync } from "node:fs";
import buram from "./buram.json";
import data from "./data.json";

export type Mahasiswa = {
  nama: string;
  nim: string;
  kelompok: number;
  selfie: string | null;
  formal: string | null;
  /** Foto kartu untuk HP: kecil dan sudah hitam-putih. */
  hp: string | null;
  /** Versi mini yang tampil buram selama foto dimuat. */
  buram: string | null;
  web: string | null;
  alamat: string;
  ttl: string;
  no: string;
};

const kapital = (teks: string) =>
  teks.trim().toLowerCase().replace(/(^|[\s.])\S/g, (huruf) => huruf.toUpperCase());

// Foto diunduh lewat `npm run foto`. Yang tautannya mati tidak punya file.
const cariFoto = (jenis: "selfie" | "formal" | "hp", nim: string) => {
  const file = `/foto/${jenis}/${nim}.webp`;
  return existsSync(`public${file}`) ? `${process.env.BASE_PATH}${file}` : null;
};

// Beberapa orang tercatat dua kali di data.json. Dibalik supaya catatan pertama yang dipakai.
const unik = new Map([...data].reverse().map((mhs) => [mhs.nim, mhs]));

export const mahasiswa: Mahasiswa[] = [...unik.values()]
  .map((mhs) => ({
    nama: kapital(mhs.nama),
    nim: mhs.nim,
    kelompok: mhs.kelompok,
    selfie: cariFoto("selfie", mhs.nim),
    formal: cariFoto("formal", mhs.nim),
    hp: cariFoto("hp", mhs.nim),
    buram: (buram as Record<string, string>)[mhs.nim] ?? null,
    web: /^https?:\/\//.test(mhs.web ?? "") ? mhs.web : null,
    alamat: mhs.alamat,
    ttl: mhs.ttl,
    no: mhs.no,
  }))
  .sort((a, b) => a.nim.slice(-3).localeCompare(b.nim.slice(-3)));
