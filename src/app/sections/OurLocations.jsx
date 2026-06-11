import React from "react";

const OurLocations = () => {
  const tabledata = [
    { reg: "— South Shore", con: "Brossard", loc: "500 Rue des Éclaircies, Brossard J4Z 0R1", img: "brossard.svg" },
    { reg: "— Montreal", con: "Lasalle", loc: "500 Rue des Éclaircies, Brossard J4Z 0R1", img: "lasalle.svg" },
    { reg: "— Laval", con: "Laval", loc: "500 Rue des Éclaircies, Brossard J4Z 0R1", img: "laval.svg" },
    { reg: "— Montreal", con: "Monkland District", loc: "500 Rue des Éclaircies, Brossard J4Z 0R1", img: "monkland.svg" },
    { reg: "— Montreal", con: "Plateau Mont-Royal", loc: "500 Rue des Éclaircies, Brossard J4Z 0R1", img: "plateau.svg" },
    { reg: "— West Island", con: "Pointe-Claire", loc: "500 Rue des Éclaircies, Brossard J4Z 0R1", img: "pointe-claire.svg" },
    { reg: "— South Shore", con: "St-Bruno", loc: "500 Rue des Éclaircies, Brossard J4Z 0R1", img: "st-bruno.svg" },
    { reg: "— St-Sauveur", con: "St-Sauveur", loc: "500 Rue des Éclaircies, Brossard J4Z 0R1", img: "St-Sauveur.svg" },
    { reg: "— Montreal", con: "Westmount-NDG", loc: "500 Rue des Éclaircies, Brossard J4Z 0R1", img: "Westmount-NDG.svg" },
  ];

  return (
    <div className="bg-white py-12 sm:py-16 md:py-20">

      <p className="text-[#004F8F] px-4 sm:px-8 md:px-10">— Our Locations</p>

      <h1 className="text-3xl sm:text-4xl md:text-5xl text-black font-bold px-4 sm:px-8 md:px-10 mt-4 sm:mt-5 md:mt-6">
        Find a clinic near you
      </h1>

      <p className="text-sm text-gray-500 px-4 sm:px-8 md:px-10 mt-4 sm:mt-5 md:mt-6">
        Multiple locations across Québec — open evenings and weekends. Book your visit in advance.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-5 md:gap-6 px-4 sm:px-8 md:px-10 mt-8 sm:mt-10">
        {tabledata.map((data, index) => (
          <div
            key={index}
            style={{
              backgroundImage: `url(${data.img})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
            className="group relative flex items-end text-white p-4 sm:p-5 md:p-6 rounded-[25px] h-64 sm:h-72 md:h-80 shadow-md hover:scale-[1.02] transition overflow-hidden"
          >
            <div className="absolute inset-0 bg-[#004F8F]/0 group-hover:bg-[#004F8F]/70 transition-all duration-300 rounded-[25px]" />
            <div className="relative z-10">
              <p className="text-xs sm:text-sm opacity-80">{data.reg}</p>
              <h2 className="text-lg sm:text-xl font-semibold mt-1 sm:mt-2">{data.con}</h2>
              <p className="text-xs sm:text-sm opacity-90 mt-1 sm:mt-2 inline-block border-b border-transparent group-hover:border-white transition-all duration-300">
                {data.loc}
              </p>
            </div>
          </div>
        ))}
      </div>

      <hr className="border-t border-gray-300 mt-8 sm:mt-10" />

      <div className="mt-6 sm:mt-8 md:mt-10 px-4 sm:px-8 md:px-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 sm:gap-6">
        <div>
          <h1 className="font-bold text-black text-base sm:text-lg">
            Can't find a location near you?
          </h1>
          <p className="text-black text-sm sm:text-base mt-1">
            More locations coming soon. Book at the nearest clinic and we'll take care of the rest.
          </p>
        </div>

        <button className="bg-[#0F2A47] hover:bg-[#17395E] text-white font-medium px-6 py-3 rounded-xl transition-all duration-200 w-full sm:w-auto flex-shrink-0">
          Book an Appointment
        </button>
      </div>

    </div>
  );
};

export default OurLocations;