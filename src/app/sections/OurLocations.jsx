import React from "react";
import { MapPin } from "lucide-react";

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

      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 md:px-4 mt-10">

        <p className="text-[#004F8F] text-xs xs:text-base font-semibold">
          — Our Locations
        </p>

        <h1 className="text-3xl sm:text-4xl md:text-[40px] text-black font-bold mt-6">
          Find a clinic <span className="text-blue-900">near you</span>
        </h1>

        <p className="text-sm text-gray-500 mt-6">
          Multiple locations across Québec — open evenings and <br/> weekends. Book your visit in advance.
        </p>

        <div className="flex justify-end -mt-10">
          <div className="w-[240px] h-[45px] bg-white shadow-sm border border-[#BFD3E3] rounded-full flex items-center px-3 gap-2">
            <MapPin className="text-blue-900 w-4 h-4" />
            <p className="text-black text-sm pl-2">9 locations across Québec</p>
          </div>
        </div>

      </div>

      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 md:px-4 mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">

        {tabledata.map((data, index) => (
          <div
            key={index}
            style={{
              backgroundImage: `url(${data.img})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
            className="group relative h-72 sm:h-80 rounded-[16px] overflow-hidden shadow-md transition"
          >

            <div className="absolute inset-0 bg-[#004F8F]/0 group-hover:bg-[#004F8F]/85 transition-all duration-300 z-10" />

            <div className="relative z-20 h-full flex flex-col justify-between p-5 text-white">

              <div className="flex justify-center pt-2">
                <img
                  src="/logo.svg"
                  className="w-32 h-32 opacity-0 group-hover:opacity-100 transition duration-300"
                />
              </div>

                    <div
        className="
          transform transition-all duration-500 ease-in-out
          translate-y-10 group-hover:translate-y-0
        "
      >
        <p className="text-xs sm:text-sm opacity-90 tracking-widest uppercase">
          {data.reg}
        </p>

        <h2 className="text-lg sm:text-xl font-semibold mt-1">
          {data.con}
        </h2>

        <p className="text-xs sm:text-sm opacity-90">
          {data.loc}
        </p>

        <div
          className="
            mt-4 pt-3 border-t border-white/40
            flex justify-between items-center
            opacity-0 translate-y-4
            group-hover:opacity-100 group-hover:translate-y-0
            transition-all duration-500
          "
        >
          <p className="text-sm whitespace-nowrap">
            View location & book →
          </p>

          <p className="text-sm whitespace-nowrap">
            • Open Now
          </p>
        </div>
      </div>

            </div>

          </div>
        ))}

      </div>

      <div className="mt-20">
  <div className="max-w-[1400px] mx-auto px-4 sm:px-8 md:px-4 border-t border-gray-500/20 pt-7 flex flex-col sm:flex-row justify-between items-center gap-6">

          <div>
          <h2 className="text-black font-bold text-center sm:text-left text-md">
            Can't find a location near you?
          </h2>
          <p
          className="text-gray-500 text-sm mt-2"
          >More locations coming soon. Book at the nearest clinic and we'll take care of the rest.</p>
          </div>

          <button className="w-[177px] h-[45px] bg-[#1A609A] hover:bg-[#17395E] text-white text-[14px] font-medium rounded-sm transition-all duration-200">
            Book an Appointment
          </button>

        </div>
      </div>

    </div>
  );
};

export default OurLocations;