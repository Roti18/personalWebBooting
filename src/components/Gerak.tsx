"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

const contohCari = ["Cari nama temanmu", "Cari Zamroni", "Cari 240411100085"];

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

export default function Gerak() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const layarLebar = matchMedia("(min-width: 64rem)").matches;
    let lenis: Lenis | undefined;
    // Makin besar lerp (0 sampai 1), makin ringan.
    const nyalakan = () => {
      lenis = new Lenis({ autoRaf: true, lerp: layarLebar ? 0.1 : 0.2 });
    };

    if (layarLebar) {
      nyalakan();
      animasi();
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

  return null;
}
