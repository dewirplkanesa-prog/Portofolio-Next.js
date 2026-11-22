import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function ProyekCard({ proyek }) {
  return (
    <Link
      href={`/proyek/${proyek.slug}`}
      className="block rounded-xl hover:shadow-md">
      <Card className="h-full">
        {proyek.gambar_url && (
        <Image
          src={proyek.gambar_url}
          alt={`Tangkapan layar ${proyek.judul}`}
          width={640}
          height={420}
          loading="eager"
          unoptimized
          className="h-auto w-full"
        />)}

        <CardHeader>
          <div className="flex flex-wrap gap-2">{proyek.kategori.split(",").map((kategori) =>(
            <Badge key={kategori.trim()}
            variant={kategori.trim().toLowerCase()}>
              {kategori.trim()}
            </Badge>
          ))}</div>
          <CardTitle className="text-lg text-primary">{proyek.judul}</CardTitle>
          <CardDescription>{proyek.deskripsi}</CardDescription>
        </CardHeader>
      </Card>
    </Link>
  );
}