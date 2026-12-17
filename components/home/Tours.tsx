import React from "react";
import { circuitsData } from "@/data/circuits";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { CalendarDays, ChevronDown, Star, Users } from "lucide-react";
import { useTranslations } from "next-intl";

const fallbackImage = "/assets/images/destination/namibia/tour-namibie.jpg";
type Circuit = (typeof circuitsData)[number];

function getImage(circuit: Circuit) {
  return circuit.image?.startsWith("/assets/") ? circuit.image : fallbackImage;
}

function Tours() {
  const t = useTranslations("Tours");
  const circuitTranslations = t.raw("circuitTranslations") as Record<
    string,
    Partial<Circuit>
  >;
  const filterTranslations = t.raw("filterValueTranslations") as Record<
    string,
    string
  >;

  return (
    <section className="py-20">
      <div className="container-x">
        <div className="mb-6 grid grid-cols-1 gap-8 pb-10 lg:grid-cols-[0.78fr_1.22fr] lg:items-end">
          <div>
            <h2 className="max-w-3xl text-3xl font-bold uppercase leading-tight text-[#173A33] md:text-5xl">
              Des circuits à réserver ou à adapter
            </h2>
          </div>
          <p className="max-w-3xl text-lg leading-8 text-[#5F6A66] mx-auto ml-auto">
            Chaque itinéraire est un point de départ. Changez les dates, le
            rythme ou les lodges : nous refaisons le devis pour vous.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {circuitsData.map((circuit) => {
            const localized = {
              ...circuit,
              ...circuitTranslations[circuit.slug],
            };
            localized.category =
              filterTranslations[circuit.category ?? ""] ?? localized.category;
            localized.type =
              filterTranslations[circuit.type ?? ""] ?? localized.type;

            return (
              <Card
                key={circuit.id}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-stone-200/70 bg-white p-0 shadow-[0_2px_12px_rgba(0,0,0,0.04)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_36px_rgba(0,0,0,0.09)]"
              >
                <Link
                  href={`/circuits/${circuit.slug}`}
                  className="relative block aspect-[4/3] overflow-hidden bg-stone-950"
                >
                  <Image
                    src={getImage(circuit)}
                    alt={localized.title}
                    fill
                    sizes="(min-width: 1024px) 33vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />

                  <span className="absolute left-4 top-4 rounded-2xl bg-white/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-stone-800 backdrop-blur-sm">
                    {localized.category}
                  </span>

                  <span className="absolute right-4 top-4 rounded-2xl bg-[#BA6827] px-3 py-2 text-[11px] font-semibold text-white backdrop-blur-sm">
                    {circuit.price}
                    <span className="font-normal text-white/70">
                      {" "}
                      {t("perPersonShort")}
                    </span>
                  </span>
                </Link>

                <CardContent className="flex flex-1 flex-col px-6">
                  <div className="mb-2 flex items-center gap-1.5 text-[13px] font-medium text-[#BA6827]">
                    <Star className="size-3.5 fill-[#BA6827]" />
                    <span>
                      {t("tripTypeLabel")} {localized.type}
                    </span>
                  </div>

                  <h5 className="line-clamp-2 text-lg font-bold leading-snug tracking-tight text-stone-950">
                    <Link
                      href={`/circuits/${circuit.slug}`}
                      className="block transition-colors group-hover:text-[#BA6827]"
                    >
                      {localized.title}
                    </Link>
                  </h5>

                  <span className="line-clamp-2 flex-1 text-[15px] leading-relaxed text-stone-500">
                    {localized.desc}
                  </span>

                  <ul className="flex items-center gap-4 text-sm text-stone-600">
                    <li className="flex items-center gap-1.5">
                      <CalendarDays className="size-8 text-stone-400" />
                      {circuit.duration} {t("days")}
                    </li>
                    <li className="flex items-center gap-1.5 border-l border-stone-200 pl-4">
                      <Users className="size-8 text-stone-400" />
                      {circuit.people} {t("travellerUnit")}
                    </li>
                  </ul>
                </CardContent>

                <CardFooter className="border-t border-stone-100 py-4">
                  <Link
                    href={`/circuits/${circuit.slug}`}
                    className="circuits-details-link flex w-full items-center justify-center gap-1.5 rounded-2xl border border-stone-200 py-3 text-xl font-semibold text-stone-900 transition-colors group-hover:border-[#BA6827] group-hover:bg-[#BA6827] group-hover:!text-white hover:!text-white focus-visible:!text-white"
                  >
                    {t("tourDetails")}
                    <ChevronDown className="size-3.5 -rotate-90" />
                  </Link>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Tours;
