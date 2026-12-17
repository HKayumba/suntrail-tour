import React from "react";

import DestinationsBento from "./DestinationsBento";

function Destinations() {
  return (
    <section className="py-20 bg-[#FBF9F4] mt-16">
      <div className="container-x">
        <div className="mb-6 grid grid-cols-1 gap-8 pb-10 lg:grid-cols-[0.78fr_1.22fr] lg:items-end">
          <div>
            <h2 className="max-w-3xl text-3xl font-bold uppercase leading-tight text-[#173A33] md:text-5xl">
              La Namibie d’abord, puis ses voisins
            </h2>
          </div>
          <p className="max-w-3xl text-lg leading-8 text-[#5F6A66] mx-auto ml-auto">
            Nous connaissons la Namibie piste par piste. De là, la même équipe
            vous emmène dans cinq autres pays qui se combinent bien avec elle.
          </p>
        </div>
        <div>
          <DestinationsBento />
        </div>
      </div>
    </section>
  );
}

export default Destinations;
