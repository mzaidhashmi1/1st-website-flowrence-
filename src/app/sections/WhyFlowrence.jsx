import React from "react";
import Image from "next/image";

const features = [
  {
    icon: "/pc.svg",
    title: "Patient-centered care",
    description:
      "Every patient is heard, valued, and actively involved in their care journey.",
  },
  {
    icon: "/qe.svg",
    title: "Quick and easy to use",
    description:
      "Book any service in minutes — seamless, hassle-free, designed around your time.",
  },
  {
    icon: "/hp.svg",
    title: "Highly professional staff",
    description:
      "Qualified, trained, and compassionate healthcare professionals at every location.",
  },
  {
    icon: "/wr.svg",
    title: "Wide range of services",
    description:
      "From preventive screenings to specialized treatments — all under one roof.",
  },
  {
    icon: "/aa.svg",
    title: "Accessibility across Québec",
    description:
      "Strategically located across 9 locations so quality care is always close to you.",
  },
  {
    icon: "/em.svg",
    title: "Extensive medical network",
    description:
      "Healthcare professionals working together for your health.",
  },
];

const WhyFlowrence = () => {
  return (
    
    <section className="bg-[#D2EDF3] py-12 sm:py-16 md:py-20 lg:py-24">
      
      <div className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-4">
        
        <div className="grid lg:grid-cols-[550px_1fr] gap-8 sm:gap-12 lg:gap-16 items-start">

          <div>
            <div className="relative">
              <p className="uppercase tracking-[0.2em] text-xs font-semibold text-[#1A609A] mb-4 sm:mb-5">
                — Why Flowrence
              </p>

              <h2 className="text-3xl sm:text-4xl md:text-4xl font-bold text-[#0F2A47] leading-tight mb-4 sm:mb-6">
                Healthcare built
                <br />
                around <span className="text-[#004F8F]">you</span>
              </h2>

              <p className="text-base sm:text-sm text-[#4A6070] leading-relaxed mb-10 sm:mb-12 md:mb-16">
                We combine professional medical expertise with a patient-<br/>first
                approach — making quality care simple, accessible,<br/> and stress-free.
              </p>
              <img src="/logo.svg"
              className="absolute top-0 right-0 w-80 h-80 z-20 pointer-events-none -mr-170 -mt-20 opacity-45"
               />
            </div>

            <div className="space-y-8 sm:space-y-10 md:space-y-12 mr-20">
              {features.map((feature) => (
                <div key={feature.title} className="group flex items-start gap-4 sm:gap-5 hover:bg-white rounded-xl transition-all duration-300"  >
                  <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-14 md:h-14 bg-white rounded-2xl border border-slate-200 flex items-center justify-center flex-shrink-0 mb-5 mt-5 mr-5 ml-5 transition-all duration-300 group-hover:bg-[#155E99]">
                    <Image
                      src={feature.icon}
                      alt={feature.title}
                      width={50}
                      height={50}
                      className="w-7 h-7 sm:w-8 sm:h-8 md:w-[50px] md:h-[50px] transition-all duration-300 group-hover:brightness-0 group-hover:invert"

                    />
                  </div>

                  <div>
                    <h3 className="text-sm sm:text-base font-bold text-[#0F2A47] mb-1 sm:mb-2 pt-5 -ml-5">
                      {feature.title}
                    </h3>
                    <p className="text-[#6A7484] text-xs sm:text-sm leading-relaxed -mt-2 -ml-5">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            
          </div>

          <div className="hidden lg:flex justify-end mt-60">
        <div className="relative w-[550px] h-[800px]">
              
          <div className="absolute top-0 right-0 z-20 flex items-center gap-2 px-4 py-2 bg-black rounded-full border border-blue-900 mt-3 -mr-5">
            <div className="w-[10px] h-[10px] bg-blue-900 rounded-full"></div>
            <p className="font-semibold text-xs text-white">
              TRUSTED CARE
            </p>
          </div>
          
          <img
            src="/why.svg"
            alt="Why Flowrence illustration"
            className="w-full h-full object-contain"
          />

          <div className="absolute bottom-10 left-0 z-20 w-[200px] h-[130px] bg-[#F7F6F8] border border-blue-900 rounded-2xl -mb-15 -ml-8">
            <h1 className="text-black text-4xl font-bold pt-5 pl-5">
              30+
            </h1>
            <p className="text-gray-500 text-sm pl-5">
              Medical professionals across all locations
            </p>
          </div>

        </div>
      </div>

      <div className="border-t border-[#8DD0DE]  pt-7 -mb-5 w-[1250px] flex justify-between items-center">
        <p className="text-black font-semibold">
          Ready to experience healthcare{" "}
          <span className="text-[#155E99]">designed around you?</span>
        </p>

        <button className="w-[177px] h-[45px] bg-[#155E99] hover:bg-[#17395E] text-white font-medium rounded-sm transition-all duration-200">
          Book an Appointment
        </button>
      </div>

        </div>
      </div>
    </section>
  );
};

export default WhyFlowrence;