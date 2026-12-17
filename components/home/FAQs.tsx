"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const questions = [
  {
    question: "Comment se déroule la réservation d'un voyage sur mesure ?",
    answer:
      "Après votre demande de devis, un conseiller Suntrail vous contacte dans les 24h. Ensemble, nous concevons un itinéraire personnalisé selon vos dates, votre budget et vos envies. Une fois validé, nous gérons toute la logistique : vols intérieurs, lodges, guides, transferts et permis.",
  },
  {
    question:
      "Quelle est la meilleure période pour visiter la Namibie et le Botswana ?",
    answer:
      "La saison sèche (mai à octobre) est idéale pour les safaris — la végétation est clairsemée et les animaux se regroupent autour des points d'eau. Pour le Botswana, juillet–octobre est la haute saison, avec des concentrations spectaculaires dans le delta de l'Okavango.",
  },
  {
    question: "Faut-il un visa pour la Namibie ?",
    answer: (
      <>
        Oui. Depuis le 1er avril 2025, les voyageurs français, belges, suisses
        et canadiens doivent obtenir un visa pour entrer en Namibie. La demande
        se fait en ligne sur le portail officiel{" "}
        <a
          href="https://eservices.mhaiss.gov.na/"
          target="_blank"
          rel="noreferrer"
          className="underline underline-offset-4"
        >
          eservices.mhaiss.gov.na
        </a>
        , de préférence au moins deux semaines avant le départ : le traitement
        prend en général 5 à 7 jours ouvrables. Le coût est d'environ 1 600 N$
        par personne, soit près de 82 €. Votre conseiller Suntrail vous
        accompagne pas à pas dans la démarche.
      </>
    ),
  },
  {
    question: "Faut-il un visa pour le Rwanda ou le Zimbabwe ?",
    answer:
      "Le Rwanda propose le visa en ligne (e-visa) accessible à tous les nationalités. Le Zimbabwe délivre un visa à l'arrivée pour la plupart des voyageurs. Notre équipe vous guide sur les formalités propres à chaque destination lors de la préparation de votre voyage.",
  },
  {
    question:
      "Les voyages Suntrail sont-ils adaptés aux familles avec enfants ?",
    answer:
      "Absolument. Nous concevons des voyages familiaux adaptés à tous les âges, avec des activités sécurisées et enrichissantes. La Namibie et le Zimbabwe offrent d'excellentes options pour les familles, avec des lodges qui accueillent les enfants dès 6 ans pour les safaris en véhicule.",
  },
];

export default function FAQs() {
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  return (
    <section className="bg-[#FBF9F4] px-6 py-20 md:py-28">
      <div className="container-x">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-[minmax(280px,0.85fr)_minmax(0,1.25fr)] lg:gap-12 justify-center items-center">
          <div className="relative min-h-[320px] overflow-hidden rounded-[10px] md:min-h-[420px] lg:min-h-full">
            <h2 className="max-w-lg">Vos questions avant de réserver</h2>
            <p>
              Vous ne trouvez pas votre réponse ? Écrivez-nous, un conseiller
              vous répond sous 24 heures.
            </p>
            <Link
              href="/contact"
              className="!text-[#BA6827] !text-2xl !font-bold !underline !underline-offset-4 hover:!text-[#173A33] transition-colors duration-300"
            >
              Nous contacter
            </Link>
          </div>

          <div className="section-inner flex min-w-0 items-center">
            <div className="faq-content w-full">
              {/* <div className="section-title-area text-center lg:text-left">
                <h2>Questions fréquentes</h2>
              </div> */}
              <div className="accordion-faq-one">
                <div className="accordion" id="accordionBotswana">
                  {questions.map((faq, index) => {
                    const collapseId = `collapseBotswana${index + 1}`;
                    const isOpen = openFaqIndex === index;

                    return (
                      <div className="accordion-item" key={faq.question}>
                        <h2 className="accordion-header">
                          <button
                            className={`accordion-button${
                              isOpen ? "" : " collapsed"
                            }`}
                            type="button"
                            onClick={() => setOpenFaqIndex(isOpen ? -1 : index)}
                            aria-expanded={isOpen}
                            aria-controls={collapseId}
                          >
                            {faq.question}
                          </button>
                        </h2>
                        <div
                          id={collapseId}
                          className={`accordion-collapse${isOpen ? " show" : ""}`}
                          data-bs-parent="#accordionBotswana"
                          style={{
                            display: isOpen ? "block" : "none",
                            height: "auto",
                            opacity: 1,
                            overflow: "visible",
                            visibility: "visible",
                          }}
                        >
                          <div className="accordion-body text-[#525252] whitespace-pre-line">
                            {faq.answer}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
