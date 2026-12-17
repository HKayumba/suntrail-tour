import Image from "next/image";
import React from "react";

const whyPoints = [
  {
    title: "Voyages sur mesure, sans compromis",
    text: "Chaque itinéraire est conçu exclusivement pour vous—selon vos envies, votre rythme et votre vision du voyage.",
  },

  {
    title: "Une expertise locale incomparable",
    text: "Basés en Namibie, nous connaissons chaque destination en profondeur et vous ouvrons les portes d’expériences uniques.",
  },
  {
    title: "Guides locaux certifiés",
    text: "Des experts locaux, offrant une connaissance approfondie, riches et parfaitement encadrées.",
  },
  {
    title: "Assistance 24h/24",
    text: "À vos côtés à tout moment, où que vous soyez, avec un accompagnement discret et réactif.",
  },
];

function WhySuntrail() {
  return (
    <section className="py-20 bg-[#EFEAE0]">
      <div className="container-x">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-[minmax(280px,0.85fr)_minmax(0,1.25fr)] lg:gap-12 justify-center items-center">
          <div className="relative min-h-[320px] overflow-hidden rounded-[10px] md:min-h-[420px] lg:min-h-full">
            <Image
              src="/assets/images/destination/namibia/tour-guide.jpg"
              alt=""
              fill
              sizes="(min-width: 992px) 42vw, 100vw"
            />
          </div>

          <div>
            <h2 className="max-w-2xl">Pourquoi voyager avec Suntrail</h2>
            <p className="!text-3xl leading-relaxed">
              Nous sommes une petite équipe d’experts locaux, de guides et de
              conseillers. Vous échangez avec ceux qui organisent réellement
              votre voyage.
            </p>
            <ul className="grid gap-0 p-0 border-t">
              {whyPoints.map((point) => (
                <li key={point.title} className="border-b">
                  <h6 className="!mb-1">{point.title}</h6>
                  <p>{point.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export default WhySuntrail;
