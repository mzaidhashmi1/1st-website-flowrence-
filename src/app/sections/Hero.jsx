"use client";
import React from "react";
import { Calendar, TrendingUp, Clock } from "lucide-react";

const Hero = () => {
  return (
    <div className="bg-white px-2 sm:px-4 md:px-8 pt-10 sm:pt-16 md:pt-24">
      <section className="bg-[#D2EDF3] rounded-t-[40px] sm:rounded-t-[60px] md:rounded-t-[40px] min-h-[700px] lg:min-h-screen pb-20 lg:pb-32">
        <div className="max-w-7xl mx-auto px-0 sm:px-2 lg:px-4 py-16 sm:py-0 w-full">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div className="max-w-3xl text-center lg:text-left lg:-ml-16 lg:-translate-y-10">
              <p className="text-sm text-[#1A609A] mb-6 font-semibold">
                — Private Health Services
              </p>

              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[51px] font-bold text-[#0F2A47] leading-[1.1] mb-5 sm:mb-8">
                <span className="text-[#004F8F]">Private care</span> made
                straight
                <br />
                forward.
                <span className="text-[#004F8F]"> Same day </span>
                appointment,
                <br />
                across{" "}
                <span className="text-[#004F8F]">multiple locations</span>
              </h1>

              <p className="text-base sm:text-sm text-[#4A6070] leading-relaxed max-w-2xl mx-auto lg:mx-0 mb-6 sm:mb-8">
                In-person consultations with qualified clinicians in a clean,
                professional setting. Multiple locations, straightforward
                booking, and transparent fees—no membership required.
              </p>

              <div className="flex flex-wrap justify-center lg:justify-start gap-3 sm:gap-4 mb-6 sm:mb-8">
                <button className="w-[177px] h-[45px] bg-[#155E99] text-white text-sm font-semibold rounded-sm">
                  Book an Appointment
                </button>

                <button className="w-[137px] h-[45px] border border-blue text-blue-900 hover:bg-white/10 sm:text-[0.8rem] font-semibold px-6 py-3 rounded-sm transition-all duration-200">
                  View Services
                </button>
              </div>

              <div className="flex flex-wrap justify-center lg:justify-start gap-2 sm:gap-3">
                {[
                  { label: "Easy Booking", icon: <Calendar size={15} className="text-[#1A609A]" /> },
                  { label: "Quick Results", icon: <TrendingUp size={15} /> },
                  {
                    label: "Evenings & Weekends",
                    icon: <Clock size={15} />,
                  },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="bg-white/50 border border-blue-900/30 text-[#0F2A47] text-xs sm:text-sm font-medium px-3 sm:px-4 py-2 rounded-full transition flex items-center gap-2"
                  >
                    {item.icon}
                    {item.label}
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-center lg:justify-end items-end self-end mt-8 lg:mt-0 ml-10 ">
              <img
                src="/hero.svg"
                alt="Hero Illustration"
                className="w-[75%] sm:w-[60%] md:w-[55%] lg:w-full lg:max-w-lg xl:max-w-xl 2xl:max-w-2xl object-bottom lg:translate-y-10 xl:translate-y-14"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Hero;