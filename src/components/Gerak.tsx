"use client";

import { useEffect, useRef } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

const contohCari = ["Cari nama temanmu", "Cari Zamroni", "Cari Sidoarjo", "Cari kelompok 7"];

const jeda = (ms: number) => new Promise((selesai) => setTimeout(selesai, ms));

// Selesai saat semua foto hero siap, paling lama 4 detik sejak halaman dibuka,
// supaya internet lambat tidak menahan orang.
function tungguFoto(saatMaju: (bagian: number) => void) {
  const foto = [...document.querySelectorAll<HTMLImageElement>("header img")];
  let siap = 0;
  const semua = foto.map((img) =>
    img
      .decode()
      .catch(() => {})
      .then(() => saatMaju(++siap / foto.length))
  );
  // Minimal 1,5 detik, supaya tulisan di layar pembuka sempat dibaca.
  return Promise.race([Promise.all([...semua, jeda(1500 - performance.now())]), jeda(4000 - performance.now())]);
}

// Hanya untuk layar lebar, jadi HP tidak ikut mengunduh GSAP.
async function animasi() {
  const { default: gsap } = await import("gsap");

  // Hero: sekali saat halaman dibuka.
  gsap
    .timeline({ defaults: { duration: 0.9, ease: "power3.out" } })
    .fromTo(
      "[data-masuk=teks]",
      { y: 36, autoAlpha: 0 },
      { y: 0, autoAlpha: 1, stagger: 0.12 }
    )
    .fromTo(
      "[data-masuk=foto]",
      { y: 28, scale: 0.96, autoAlpha: 0 },
      { y: 0, scale: 1, autoAlpha: 1, stagger: 0.035 },
      0.15
    );

  // Kotak cari: contoh pencarian diketik lalu dihapus bergantian.
  const input = document.querySelector<HTMLInputElement>("[data-ketik]");
  if (!input) return;
  const teksAwal = input.placeholder;
  const ketikan = gsap.timeline({ repeat: -1 });

  for (const teks of contohCari) {
    const ketik = { huruf: 0 };
    const onUpdate = () => {
      input.placeholder = `${teks.slice(0, Math.round(ketik.huruf))}|`;
    };
    ketikan
      .to(ketik, { huruf: teks.length, duration: teks.length * 0.07, ease: "none", onUpdate })
      .to(ketik, { huruf: 0, duration: teks.length * 0.03, ease: "none", onUpdate }, "+=2");
  }

  // Diam saat kotak dipakai.
  input.addEventListener("focus", () => {
    ketikan.pause();
    input.placeholder = teksAwal;
  });
  input.addEventListener("blur", () => ketikan.play());
}

/** Layar pembuka, scroll halus, dan animasi hero. */
export default function Gerak() {
  const garis = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const diam = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const layarLebar = matchMedia("(min-width: 64rem)").matches;
    const beranimasi = layarLebar && !diam;
    // Diunduh selagi menunggu foto, supaya hero langsung bergerak.
    if (beranimasi) import("gsap").catch(() => {});

    tungguFoto((bagian) => {
      if (garis.current) garis.current.style.transform = `scaleX(${bagian})`;
    }).then(() => {
      document.documentElement.dataset.terbuka = "";
      // Lewat 6 detik, CSS sudah membuka halaman. Jangan diulang dari awal.
      if (beranimasi && performance.now() < 6000) animasi();
    });

    if (diam) return;

    let lenis: Lenis | undefined;
    // Makin besar lerp (0 sampai 1), makin ringan.
    // autoToggle: ikut berhenti saat halaman dikunci oleh dialog.
    const nyalakan = () => {
      lenis = new Lenis({ autoRaf: true, autoToggle: true, lerp: layarLebar ? 0.1 : 0.2 });
    };

    if (layarLebar) {
      nyalakan();
    } else {
      // Di layar kecil hanya untuk roda mouse. Usapan jari memakai scroll asli HP,
      // karena digerakkan lewat JavaScript terasa berat dan patah-patah.
      addEventListener("wheel", nyalakan, { once: true, passive: true });
    }

    return () => {
      removeEventListener("wheel", nyalakan);
      lenis?.destroy();
    };
  }, []);

  return (
    <div id="pembuka" role="status" aria-label="Memuat foto">
      <p className="text-center text-lg leading-snug text-abu">
        <span className="mb-3 block text-5xl font-medium tracking-tight text-tinta">
          Angkatan 24
        </span>
        Teknik Informatika
        <br />
        Universitas Trunojoyo Madura
      </p>
      <span className="h-0.5 w-40 overflow-hidden rounded-full bg-kotak">
        <span
          ref={garis}
          className="block size-full origin-left [transform:scaleX(0)] bg-tinta transition-transform duration-300"
        />
      </span>
    </div>
  );
}
