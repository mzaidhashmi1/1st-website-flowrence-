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
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-[550px_1fr] gap-8 sm:gap-12 lg:gap-16 items-start">

          {/* Left column */}
          <div>
            <p className="uppercase tracking-[0.2em] text-xs font-semibold text-[#1A609A] mb-4 sm:mb-5">
              — Why Flowrence
            </p>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#0F2A47] leading-tight mb-4 sm:mb-6">
              Healthcare built
              <br />
              around you
            </h2>

            <p className="text-base sm:text-lg text-[#4A6070] leading-relaxed mb-10 sm:mb-12 md:mb-16">
              We combine professional medical expertise with a patient-first
              approach — making quality care simple, accessible, and stress-free.
            </p>

            <div className="space-y-8 sm:space-y-10 md:space-y-12">
              {features.map((feature) => (
                <div key={feature.title} className="flex items-start gap-4 sm:gap-5">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-white rounded-2xl border border-slate-200 flex items-center justify-center flex-shrink-0">
                    <Image
                      src={feature.icon}
                      alt={feature.title}
                      width={50}
                      height={50}
                      className="w-7 h-7 sm:w-8 sm:h-8 md:w-[50px] md:h-[50px]"
                    />
                  </div>

                  <div>
                    <h3 className="text-sm sm:text-base font-bold text-[#0F2A47] mb-1 sm:mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-[#6A7484] text-xs sm:text-sm leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right column — illustration, desktop only */}
          <div className="hidden lg:flex justify-end mt-60 pl-40">
            <img src="/why.svg" alt="Why Flowrence illustration" />
          </div>

        </div>
      </div>
    </section>
  );
};

export default WhyFlowrence;