// Unduh foto di data.json ke public/foto/ sebagai WebP kecil. Jalankan: npm run foto
// Foto yang sudah ada dilewati. Hapus filenya kalau ingin diunduh ulang.
import { existsSync } from "node:fs";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import sharp from "sharp";

const data = JSON.parse(await readFile("src/data/data.json", "utf8"));
const jenisFoto = { selfie: "fotoselfie", formal: "fotoformal" };

async function unduh(url) {
  const res = await fetch(url, { signal: AbortSignal.timeout(15_000) });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return Buffer.from(await res.arrayBuffer());
}

async function simpan({ file, urls }) {
  let error;
  // Server fotonya kadang putus, jadi tiap alamat dicoba tiga kali.
  for (const url of [...urls, ...urls, ...urls]) {
    try {
      await sharp(await unduh(url))
        .rotate()
        .resize({ width: 400, height: 500, fit: "cover", withoutEnlargement: true })
        .flatten({ background: "#d9dcdd" })
        .webp({ quality: 74 })
        .toFile(file);
      return;
    } catch (e) {
      error = e;
    }
  }
  console.log(`gagal ${file}: ${error.message}`);
}

const antrean = [];
for (const [jenis, kolom] of Object.entries(jenisFoto)) {
  await mkdir(`public/foto/${jenis}`, { recursive: true });
  for (const nim of new Set(data.map((mhs) => mhs.nim))) {
    const file = `public/foto/${jenis}/${nim}.webp`;
    const urls = data.filter((mhs) => mhs.nim === nim).map((mhs) => mhs[kolom]);
    if (!existsSync(file)) antrean.push({ file, urls });
  }
}

console.log(`${antrean.length} foto akan diunduh`);
await Promise.all(
  Array.from({ length: 12 }, async () => {
    while (antrean.length) await simpan(antrean.pop());
  })
);

// Versi kartu untuk HP: kecil dan sudah hitam-putih, jadi HP tidak perlu memfilter.
await mkdir("public/foto/hp", { recursive: true });
for (const nim of new Set(data.map((mhs) => mhs.nim))) {
  const file = `public/foto/hp/${nim}.webp`;
  const asal = ["selfie", "formal"]
    .map((jenis) => `public/foto/${jenis}/${nim}.webp`)
    .find(existsSync);
  if (!asal || existsSync(file)) continue;
  await sharp(asal)
    .resize({ width: 320, height: 400, fit: "cover", withoutEnlargement: true })
    .grayscale()
    .webp({ quality: 70 })
    .toFile(file);
}

// Versi mini yang tampil buram selama foto aslinya dimuat.
const buram = {};
for (const nim of [...new Set(data.map((mhs) => mhs.nim))].sort()) {
  const file = `public/foto/hp/${nim}.webp`;
  if (!existsSync(file)) continue;
  const mini = await sharp(file).resize(16, 20).blur(1.6).webp({ quality: 30 }).toBuffer();
  buram[nim] = mini.toString("base64");
}
await writeFile("src/data/buram.json", JSON.stringify(buram, null, 2) + "\n");
