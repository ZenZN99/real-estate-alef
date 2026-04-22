"use client";

import { projects } from "@/lib/project";
import Link from "next/link";
import * as m from "motion/react-m";
import { useLocale, useTranslations } from "next-intl";

export default function ProjectsPage() {
  const locale = useLocale();
  const t = useTranslations("projects");
  const tn = useTranslations("projectNames");
  const tps = useTranslations("ProjectDetails");

  return (
    <div className="bg-linear-to-b relative min-h-screen from-gray-50 to-white py-24 lg:py-32">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div className="bg-position-[40px_40px] absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,hsl(var(--primary))_1px,transparent_1px)]" />
      </div>

      <div className="container relative mx-auto px-4 sm:px-6">
        {/* Title */}
        <m.h1
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center text-4xl font-bold tracking-tight text-gray-900 lg:text-5xl"
        >
          {t("title")}
        </m.h1>

        {/* Grid */}
        <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <m.div
              key={project.id}
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className="group relative overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-md transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
            >
              {/* Image Container */}
              <div className="relative h-60 w-full overflow-hidden">
                <img
                  src={project.image}
                  alt={project.nameKey}
                  className={`h-full w-full object-cover transition-transform duration-700 ${
                    project.isSoldOut
                      ? "brightness-75 grayscale"
                      : "group-hover:scale-110"
                  }`}
                />

                {/* overlay */}
                <div
                  className={`absolute inset-0 ${
                    project.isSoldOut
                      ? "bg-black/50"
                      : "bg-linear-to-t from-black/40 via-black/10 to-transparent"
                  }`}
                />

                {/* SOLD badge */}
                {project.isSoldOut && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="rotate-[-20deg] rounded-xl bg-green-600 px-6 py-2 text-lg font-bold text-white shadow-lg animate-pulse">
                      {tps("soldFull")}
                    </span>
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="space-y-4 p-6">
                {/* Name */}
                <h2 className="group-hover:text-primary text-xl font-bold text-gray-900 transition-colors">
                  {tn(project.nameKey as any)}
                </h2>

                {/* Sold Progress */}
                <div className="space-y-2 px-6">
                  <div className="flex justify-between text-xs text-gray-500">
                    <span>{tps("saleProgress")}</span>
                    <span>{project.sold}%</span>
                  </div>

                  <div className="h-2 w-full rounded-full bg-gray-200">
                    <div
                      className="from-primary to-accent bg-linear-to-r h-2 rounded-full transition-all duration-500"
                      style={{ width: `${project.sold}%` }}
                    />
                  </div>
                </div>

                {/* Sub info line */}
                <div className="bg-linear-to-r h-px w-full from-transparent via-gray-200 to-transparent" />

                {/* Button */}
                {project.isSoldOut ? (
                  <div className="cursor-not-allowed rounded-xl bg-gray-300 py-3 text-center font-semibold text-gray-600">
                    {tps("sold")}
                  </div>
                ) : (
                  <Link
                    href={`/${locale}/projects/${project.id}`}
                    className="bg-primary hover:bg-primary/90 block rounded-xl py-3 text-center font-semibold text-white"
                  >
                    {t("detailsBtn")}
                  </Link>
                )}
              </div>
            </m.div>
          ))}
        </div>
      </div>
    </div>
  );
}
