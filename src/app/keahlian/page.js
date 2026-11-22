import SkillCard from "@/components/SkillCard";
import Link from "next/link";

const skills = [
  { nama: "HTML", level: "Menengah" },
  { nama: "CSS", level: "Menengah" },
  { nama: "JavaScript", level: "Dasar" },
  { nama: "Git dan GitHub", level: "Dasar" },
  { nama: "Next.js", level: "Dasar" },
  { nama: "Desain Canva", level: "Mahir" },
];
export default function Keahlian() {
  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-10">
      <h1 className="mt-8 mb-4 text-3xl font-bold text-primary md:text-4xl">
        Keahlian Saya
      </h1>

      <p className="mb-10 text-muted-foreground">
        Berikut beberapa keahlian yang saya pelajari selama belajar
        di bidang teknologi dan desain.
      </p>


      <div className="grid gap-4 md:grid-cols-3">
        {skills.map ((skill) =>(
          <SkillCard key={skill.nama} nama={skill.nama}
            level={skill.level} />
        ))}
      </div>
      <div className="mt-8">
        <Link className="text-lg font-semibold mt-6 text-black border border-gray-300 dark:border-gray-600 dark:border-gray-600 rounded-3xl bg-gray-300"
          href="/"
            >
            ← Kembali ke beranda
        </Link>
      </div>      
    </main>
  );
}