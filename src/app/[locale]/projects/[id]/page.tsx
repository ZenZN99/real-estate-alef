import { projects } from "@/lib/project";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MapPin, Phone, Zap } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { FaHome } from "react-icons/fa";
import { FaBath, FaBed, FaChartArea } from "react-icons/fa6";
import ProjectGallery from "@/components/project-gallery";
import ProjectInterest from "@/components/project-interest";

export function generateStaticParams() {
  const locales = ["en", "ar"];

  return locales.flatMap((locale) =>
    projects.map((project) => ({
      locale,
      id: project.id.toString(),
    })),
  );
}

export default async function ProjectDetailsPage({
  params,
}: {
  params: Promise<{ locale: string; id: string }>;
}) {
  const { id } = await params;

  const project = projects.find((p) => p.id === Number(id));
  if (!project) return notFound();

  const t = await getTranslations("projects");
  const tps = await getTranslations("ProjectDetails");
  const projectT = t.raw(id as any);

  return (
    <div className="relative min-h-screen bg-white py-24 lg:py-32">
      {/* Background */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,hsl(var(--primary))_1px,transparent_1px)]" />
      </div>

      <div className="relative mx-auto max-w-5xl px-4 sm:px-6">
        {/* Main Image */}
        <div className="relative mb-6 h-[420px] w-full overflow-hidden rounded-3xl shadow-xl">
          <img
            src={project.image}
            alt={projectT.name}
            className="object-cover"
          />

          <div className="absolute left-4 top-4 rounded-full bg-black/70 px-4 py-1 text-xs text-white backdrop-blur-md">
            {tps("sold")}
          </div>
        </div>

        {/* Title */}
        <h1 className="text-3xl font-bold text-gray-900 lg:text-4xl">
          {projectT.name}
        </h1>

        <p className="mb-6 text-gray-600">{projectT.developer}</p>

        {/* Description */}
        <p className="mb-8 leading-relaxed text-gray-700">
          {projectT.description}
        </p>

        {/* Price */}
        <div className="mb-8 grid gap-4 rounded-2xl bg-gray-50 p-6 md:grid-cols-2">
          <div>
            <p className="text-sm text-gray-500">{tps("priceBefore")}</p>
            <p className="text-lg font-semibold">
              {project.priceBefore.toLocaleString()} {tps("sar")}
            </p>
          </div>

        </div>

        {/* Info */}
        <div className="mb-8 grid grid-cols-2 gap-4 text-sm md:grid-cols-4">
          <div className="rounded-xl border p-3">
            <FaHome /> {project.units} {tps("units")}
          </div>
          <div className="rounded-xl border p-3">
            <FaChartArea /> {project.area}
          </div>
          <div className="rounded-xl border p-3">
            <FaBath /> {project.bathrooms} {tps("bathrooms")}
          </div>
          <div className="rounded-xl border p-3">
            <FaBed /> {project.rooms} {tps("rooms")}
          </div>
        </div>

        {/* Progress */}
        <div className="mb-10">
          <div className="mb-2 flex justify-between text-sm text-gray-600">
            <span>{tps("saleProgress")}</span>
            <span>{project.sold}%</span>
          </div>

          <div className="h-3 w-full rounded-full bg-gray-200">
            <div
              className="bg-linear-to-r from-primary to-accent h-3 rounded-full"
              style={{ width: `${project.sold}%` }}
            />
          </div>
        </div>

        {/* Features (Translation) */}
        <div className="mb-10">
          <h2 className="mb-4 text-xl font-semibold">{tps("features")}</h2>

          <div className="grid gap-3 md:grid-cols-2">
            {projectT.features.map((f: string, i: number) => (
              <div
                key={i}
                className="flex items-center gap-2 rounded-xl border p-3 text-sm"
              >
                <Zap className="text-primary h-4 w-4" />
                {f}
              </div>
            ))}
          </div>
        </div>

        {/* Gallery */}
        <ProjectGallery images={project.images} />

        {/* Location */}
        <div className="mb-10 flex items-center gap-2">
          <MapPin className="text-primary h-5 w-5" />
          <a
            href={project.map}
            target="_blank"
            className="text-blue-600 hover:underline"
          >
            {tps("location")}
          </a>
        </div>

        {/* CTA */}
        <div className="flex flex-col gap-4 md:flex-row">
          <a
            href="tel:+966550500407"
            className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-black px-6 py-3 font-semibold text-white hover:bg-gray-800"
          >
            <Phone className="h-5 w-5" />
            {tps("call")}
          </a>

          <Link
            href={project.phone}
            target="_blank"
            className="flex flex-1 items-center justify-center rounded-xl bg-green-500 px-6 py-3 font-semibold text-white hover:bg-green-600"
          >
            {tps("whatsapp")}
          </Link>
        </div>
        <ProjectInterest />
      </div>
    </div>
  );
}
