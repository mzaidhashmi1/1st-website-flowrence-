"use client";
import React from "react";
import { CalendarCheck, Zap, Moon } from "lucide-react";

const Hero = () => {
  return (
    <div className="bg-white px-4 sm:px-6 md:px-10 pt-10 sm:pt-16 md:pt-20">
      <section className="bg-[#D2EDF3] rounded-t-[40px] sm:rounded-t-[60px] md:rounded-t-[80px] min-h-screen flex items-center pb-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 w-full">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">

            <div className="max-w-3xl text-center lg:text-left">
              <p className="uppercase tracking-[0.2em] text-xs font-semibold text-[#1A609A] mb-4">
                — Private Health Services
              </p>

              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-[#0F2A47] leading-[1] sm:leading-[0.95] md:leading-[0.9] mb-5 sm:mb-6">
                Private care made straightforward.
                <br />
                <span className="text-[#1A8FCE]">
                  Same-day appointments
                </span>
                <br />
                across multiple locations.
              </h1>

              <p className="text-base sm:text-lg text-[#4A6070] leading-relaxed max-w-2xl mx-auto lg:mx-0 mb-6 sm:mb-8">
                In-person consultations with qualified clinicians in a clean,
                professional setting. Multiple locations, straightforward booking,
                and transparent fees—no membership required.
              </p>

              <div className="flex flex-wrap justify-center lg:justify-start gap-3 sm:gap-4 mb-6 sm:mb-8">
                <button className="bg-[#0F2A47] hover:bg-[#17395E] text-white font-medium px-5 sm:px-6 py-3 rounded-xl transition-all duration-200 text-sm sm:text-base w-full sm:w-auto">
                  Book an Appointment
                </button>
                <button className="border border-[#0F2A47] text-[#0F2A47] hover:bg-[#0F2A47]/5 font-medium px-5 sm:px-6 py-3 rounded-xl transition-all duration-200 text-sm sm:text-base w-full sm:w-auto">
                  View Services
                </button>
              </div>

              <div className="flex flex-wrap justify-center lg:justify-start gap-2 sm:gap-3">
                {[
                  { label: "Easy Booking", icon: <CalendarCheck size={15} /> },
                  { label: "Quick Results", icon: <Zap size={15} /> },
                  { label: "Evenings & Weekends", icon: <Moon size={15} /> },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="bg-white border border-slate-200 text-[#0F2A47] text-xs sm:text-sm font-medium px-3 sm:px-4 py-2 rounded-full shadow-sm hover:shadow-md transition flex items-center gap-2"
                  >
                    {item.icon}
                    {item.label}
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-center lg:justify-end items-end self-end mt-8 lg:mt-0">
              <img
                src="/hero.svg"
                alt="Hero Illustration"
                className="w-[75%] sm:w-[60%] md:w-[55%] lg:w-full lg:max-w-lg object-bottom lg:translate-y-20"
              />
            </div>

          </div>
        </div>
      </section>
    </div>
  );
};

export default Hero;