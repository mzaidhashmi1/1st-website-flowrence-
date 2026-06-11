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

      <div className="">
        <p className="text-[#004F8F] px-4 sm:px-8 md:px-10 ml-22">— Our Locations</p>

        <h1 className="text-3xl sm:text-4xl md:text-4xl text-black font-bold px-4 sm:px-8 md:px-10 mt-4 sm:mt-5 md:mt-6 ml-22">
          Find a clinic <span className="text-blue-900">near you</span>
        </h1>

        <p className="text-sm text-gray-500 px-4 sm:px-8 md:px-10 mt-4 sm:mt-5 md:mt-6 ml-22">
          Multiple locations across Québec — open evenings and weekends. Book your visit in advance.
        </p>

        <div className="w-[220px] h-[40px] bg-white  shadow-lg border border-blue-900 rounded-full ml-291 flex flex-row">
          <MapPin className="text-blue-900 text-xs pt-1 pl-2 mt-1 ml-1"/>
          <p className="text-black text-sm pt-2 pl-2">9 locations across Québec</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-5 md:gap-6 px-4 sm:px-8 md:px-10 mt-8 sm:mt-10 ml-22 mr-22">
        {tabledata.map((data, index) => (
          <div
            key={index}
            style={{
              backgroundImage: `url(${data.img})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
            className="group relative flex items-end text-white p-4 sm:p-5 md:p-6 rounded-[15px] h-64 sm:h-72 md:h-80 shadow-md hover:scale-[1.02] transition overflow-hidden">
            <div className="absolute inset-0 bg-[#004F8F]/0 group-hover:bg-[#004F8F]/85 transition-all duration-300 rounded-[25px]" />
            <div className="relative z-10">
              <p className="text-xs sm:text-sm opacity-80">{data.reg}</p>
              <h2 className="text-lg sm:text-xl font-semibold mt-1 sm:mt-2">{data.con}</h2>
              <p className="text-xs sm:text-sm opacity-90 mt-1 sm:mt-2 inline-block border-b border-transparent group-hover:border-white transition-all duration-300 ">
                {data.loc}
              </p>
              <div className="flex flex-row">
              <p className="mt-3 text-xs opacity-0 max-h-0 overflow-hidden group-hover:opacity-100 group-hover:max-h-20 transition-all duration-300 text-3xl">
                View location and book
              </p>
              <p className="mt-3 text-xs opacity-0 max-h-0 overflow-hidden group-hover:opacity-100 group-hover:max-h-20 transition-all duration-300 text-3xl pl-40">
                • Open now
              </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="border-t border-[#8DD0DE] pt-7 -mb-5 w-[1250px] flex justify-between items-center mt-20 ml-34">

        <div className="flex flex-col">
          <p className="text-black font-semibold">
            Can't find a location near you?
          </p>

          <p className="text-xs text-gray-500">
            More locations coming soon. Book at the nearest clinic and we'll take care of the rest.
          </p>
        </div>

        <button className="w-[177px] h-[45px] bg-[#155E99] hover:bg-[#17395E] text-white font-medium rounded-sm transition-all duration-200">
          Book an Appointment
        </button>

      </div>

    </div>
  );
};

export default OurLocations;