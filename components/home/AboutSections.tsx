import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { Phone, Star } from "lucide-react";

/** Two editable Next.js/Tailwind sections adapted from the French static page. */
export default function AboutSections() {
  return (
    <>
      <section className="bg-white px-6 py-20 md:py-28">
        <div className="container-x grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="max-w-2xl">
            <p className="mb-5 inline-flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#BA6827]">
              <Image src="/assets/images/banner/icon/06.svg" alt="" width={24} height={24} />
              Qui sommes-nous ?
            </p>
            <h2 className="text-4xl font-bold leading-tight text-[#173A33] md:text-6xl">Les artisans de votre voyage</h2>
            <p className="mt-6 text-lg leading-8 text-[#525b55]">
              Nous sommes une équipe d’experts locaux, de guides confirmés et de conseillers dédiés, unis pour créer des voyages fluides, authentiques et inoubliables. Chaque itinéraire reflète notre parfaite connaissance du terrain, notre exigence du détail et notre profond respect pour la nature.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <Link href="/contact" className="inline-flex min-h-12 items-center justify-center rounded-md bg-[#BA6827] px-6 py-3 font-semibold text-white transition hover:bg-[#96501d]">Contactez-nous</Link>
              <a href="tel:+264813266654" className="inline-flex items-center gap-2 font-semibold text-[#173A33] hover:text-[#BA6827]"><Phone aria-hidden="true" className="h-4 w-4" />(+264) 81 326 6654</a>
            </div>
          </div>
          <div className="grid grid-cols-2 items-center gap-4 md:gap-6">
            <Image src="/assets/images/about/09.webp" alt="Paysage de Namibie pendant un voyage Suntrail" width={600} height={720} sizes="(min-width: 1024px) 25vw, 45vw" className="mt-10 h-64 w-full rounded-2xl object-cover md:h-96" />
            <Image src="/assets/images/about/10.webp" alt="Découverte de la nature africaine avec Suntrail" width={700} height={900} sizes="(min-width: 1024px) 25vw, 45vw" className="h-72 w-full rounded-2xl object-cover md:h-[28rem]" />
          </div>
        </div>
      </section>

      <section className="bg-[#F7F5EF] px-6 py-16 md:py-20">
        <div className="container-x flex flex-col items-center justify-between gap-8 rounded-2xl bg-white p-7 shadow-sm md:flex-row md:p-10">
          <div className="flex items-center gap-5">
            <Image src="/assets/images/about/08.webp" alt="" width={100} height={100} className="h-20 w-20 rounded-full object-cover" />
            <div><p className="font-semibold text-[#173A33]">Avis de nos voyageurs</p><p className="mt-1 text-sm text-[#69716b]">Note Google</p></div>
          </div>
          <div className="flex items-center gap-4" aria-label="Note : 4,6 sur 5">
            <span className="text-4xl font-bold text-[#173A33]">4.6</span>
            <div><div className="flex gap-1 text-[#D99A58]" aria-hidden="true">{Array.from({ length: 5 }, (_, index) => <Star key={index} className="h-5 w-5 fill-current" />)}</div><p className="mt-1 text-sm text-[#69716b]">Une expérience pensée pour vous</p></div>
          </div>
        </div>
      </section>
    </>
  );
}
