import CardList from "@/components/CardList";
import Gerak from "@/components/Gerak";
import Hero from "@/components/Hero";
import Profile from "@/components/Profile";
import { mahasiswa } from "@/data/mahasiswa";

export default function Page() {
  return (
    <main className="mx-auto max-w-[84rem] px-4 pt-6 pb-24 sm:px-8 sm:pt-8">
      <Gerak />
      <Hero data={mahasiswa} />
      <Profile />
      <CardList data={mahasiswa} />
    </main>
  );
}
