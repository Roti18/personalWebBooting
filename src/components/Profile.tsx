import foto from "@/app/me.webp";

const sosial = [
  { label: "Portofolio", href: "https://rynds.my.id" },
  { label: "GitHub", href: "https://github.com/Roti18" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/moch-zamroni-fahreza-b158a11b1",
  },
  { label: "Instagram", href: "https://www.instagram.com/roti.co.id" },
  { label: "Facebook", href: "https://www.facebook.com/share/8SBf7pBEMKR9MYu8/" },
];

export default function Profile() {
  return (
    <section className="my-14 grid items-center gap-7 sm:my-28 sm:grid-cols-[16rem_1fr] sm:gap-12">
      <div className="group overflow-hidden rounded-lg bg-kotak">
        <img
          src={foto.src}
          width={foto.width}
          height={foto.height}
          alt="Pas foto Moch. Zamroni Fahreza"
          loading="lazy"
          className="hitam-putih aspect-square w-full sm:aspect-4/5 object-cover object-top"
        />
      </div>
      <div>
        <h2 className="text-4xl sm:text-5xl">Moch. Zamroni Fahreza</h2>
        <p className="mt-3 text-abu tabular-nums">240411100085</p>
        <p className="mt-5 max-w-[54ch] text-lg leading-relaxed text-pretty">
          Saya biasa dipanggil Roni, mahasiswa baru Teknik Informatika di
          Universitas Trunojoyo Madura. Lahir di Sumenep pada 18 Mei 2006. Jika
          ada perlu, Anda bisa menghubungi saya melalui salah satu sosial media
          di bawah.
        </p>
        <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 font-medium">
          {sosial.map(({ label, href }) => (
            <li key={label}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="block border-b border-tinta/30 py-1 transition-colors hover:border-tinta"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
