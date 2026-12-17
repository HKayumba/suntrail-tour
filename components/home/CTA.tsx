import Link from "next/link";
import React from "react";

function CTA() {
  return (
    <section className="bg-[#173A33] py-20 md:py-28">
      <div className="container-x pt-28 items-center">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
          <div>
            {/* <span className="text-[#BA6827] font-semibold text-3xl uppercase tracking-wide mb-3">
                        Voyage sur mesure au Botswana
                      </span> */}
            <h2 className="text-3xl md:text-4xl lg:text-5xl text-white font-display font-bold mb-6">
              Dites-nous où vous voulez aller
            </h2>
            <span className="text-white/80 text-2xl leading-relaxed max-w-6xl mx-auto">
              Indiquez vos dates, votre budget et ce que vous rêvez de voir. Un
              conseiller Suntrail revient vers vous sous 24 heures avec un
              premier itinéraire.
            </span>
          </div>
          <div>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <Link href="/demande-devis" className="rts-btn btn-primary">
                Demander un devis
              </Link>
              <Link
                href="/contact"
                className="rts-btn botswana-hero-quote border border-white/70 bg-transparent text-white hover:border-[#BA6827] hover:bg-transparent"
              >
                Nous contacter
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CTA;
