import type { NextConfig } from "next";

// Situs memakai domain sendiri (angkatan24.rynds.my.id), jadi dibuka dari akar.
// Isi "/personalWebBooting" kalau kembali ke roti18.github.io.
const basePath = "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  env: { BASE_PATH: basePath },
};

export default nextConfig;
