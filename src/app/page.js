export const metadata = { title: "Beranda | Dewi Lestari" };

import Link from "next/link";
import Hero from "@/components/Hero";
import ProyekCard from "@/components/ProyekCard";
import FilterKeahlian from "@/components/FilterKeahlian";
import { buttonVariants } from "@/components/ui/button";
import { supabase } from "@/lib/supabase";
import { Suspense } from "react";

async function BerandaContent() {
  const { data: skills } = await supabase
    .from("skills")
    .select("*")
    .order("id");

  const { data: proyekTerbaru } = await supabase
    .from("projects")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(3);

  return (
    <main className="max-w-5xl mx-auto p-4 md:p-10 w-full space-y-12">

      <Hero
        nama="Dewi lestari"
        tagline="Siswa kelas X SMK, calon Junior Web Developer di Kelas Industri UBIG."
      />

      <section id="keahlian" className="scroll-mt-6">
        <h2 className="text-xl font-bold replece mb-5">Keahlian</h2>

        <FilterKeahlian skills={skills} />

        <div className="mt-8 flex justify-start">
          <Link
            href="/keahlian"
            className={buttonVariants({ size: "lg", className: "mt-6" })}>
            Lihat semua keahlian
          </Link>
        </div>
      </section>

      <section className="pt-2">
        <h2 className="mb-5 text-xl font-bold replece">Proyek Terbaru</h2>

        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
          {proyekTerbaru?.map((item) => (
            <ProyekCard key={item.slug} proyek={item} />
          ))}
        </div>

        <div className="mt-8 flex justify-start">
          <Link
            href="/proyek"
            className={buttonVariants({ size: "lg", className: "mt-6" })}>
            Lihat semua proyek
          </Link>
        </div>
      </section>

    </main>
  );
}

export default function Home() {
  return (
    <Suspense fallback={<p>Memuat halaman...</p>}>
      <BerandaContent />
    </Suspense>
  );
}