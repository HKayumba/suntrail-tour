import { Link } from "@/i18n/navigation";
import React from "react";
const birdItems = [
  {
    where: "Namibie",
    what: "L’alouette à dos roux, présente uniquement dans le Namib, et des quasi-endémiques comme l’outarde de Rüppell et le traquet du Herero. Les flamants se rassemblent par milliers dans la lagune de Walvis Bay.",
  },
  {
    where: "Botswana",
    what: "La chouette-pêcheuse de Pel et le bec-en-ciseaux d’Afrique dans le delta de l’Okavango, et de grands rassemblements d’oiseaux d’eau le long de la rivière Chobe.",
  },
  {
    where: "Zambie",
    what: "Les guêpiers carmin nichent dans les berges de la Luangwa de fin août à novembre.",
  },
  {
    where: "Ouganda",
    what: "Plus de 1 000 espèces recensées, dont le bec-en-sabot dans le marais de Mabamba, près d’Entebbe.",
  },
  {
    where: "Mozambique",
    what: "Les forêts et plaines inondables de Gorongosa, et les zones humides côtières sur la route de Bazaruto.",
  },
];

function BirdingTours() {
  return (
    <section className="py-20 bg-[#E3DAC4]">
      <div className="container-x">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <h2 className="max-w-xl">Circuits ornithologiques</h2>
            <p className="max-w-3xl">
              L’Afrique australe et de l’Est abrite certains des oiseaux les
              plus recherchés du continent. Nous construisons des circuits
              autour d’eux : la bonne saison, les bons sites et des guides qui
              reconnaissent les chants.
            </p>
            <div className="grid gap-4">
              <Link href="/demande-devis" className="rts-btn btn-primary">
                Demander un devis
              </Link>
              <Link
                href="/contact"
                className="rts-btn border border-white/70 bg-white text-[#BA6827] hover:border-[#BA6827] !hover:bg-[#BA6827]"
              >
                Parler d’un voyage ornithologique
              </Link>
            </div>
          </div>
          <ul className="m-0 p-0 border-t border-[#173A33]/20">
            {birdItems.map((item) => (
              <li
                key={item.where}
                className="grid grid-cols-2 gap-4 m-0 m-t-[18px] m-b-[18px] border-b border-[#173A33]/20 py-2"
              >
                <span className="text-[18px] leading-[1.2] !text-gray-800">
                  {item.where}
                </span>
                <p className="text-[14px] leading-[1.55]">{item.what}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default BirdingTours;
