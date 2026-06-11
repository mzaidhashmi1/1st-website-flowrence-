"use client";

import React, { useState } from "react";

const Services = () => {
  const [showPopup, setShowPopup] = useState(false);
  const stats = [
    { value: "9", label: "Locations" },
    { value: "30+", label: "Health Professionals" },
    { value: "7", label: "Days a Week" },
  ];

  const services = [
    {
      title: "Consultation for Problem",
      price1: "$175.00 before 5pm",
      price2: "$195.00 after 5pm, weekends & stat. holiday",
      icon: "/plus.svg",
    },
    {
      title: "Teleconsultation",
      price1: "$175.00 before 5pm",
      price2: "$195.00 after 5pm, weekends & stat. holiday",
      icon: "/service.svg",
    },
    {
      title: "Major/Complex Concern",
      price1: "$175.00 before 5pm",
      price2: "$195.00 after 5pm, weekends & stat. holiday",
      icon: "/plus.svg",
    },
    {
      title: "Mental health",
      price1: "$175.00 before 5pm",
      price2: "$195.00 after 5pm, weekends & stat. holiday",
      icon: "/ADHD.svg",
    },
    {
      title: "ADHD",
      price1: "$175.00 before 5pm",
      price2: "$195.00 after 5pm, weekends & stat. holiday",
      icon: "/ADHD.svg",
    },
    {
      title: "Women's Health",
      price1: "$175.00 before 5pm",
      price2: "$195.00 after 5pm, weekends & stat. holiday",
      icon: "/women.svg",
    },
    {
      title: "Men's Health",
      price1: "$175.00 before 5pm",
      price2: "$195.00 after 5pm, weekends & stat. holiday",
      icon: "/men.svg",
    },
    {
      title: "Medication renewal",
      price1: "$175.00 before 5pm",
      price2: "$195.00 after 5pm, weekends & stat. holiday",
      icon: "/medicine.svg",
    },
    {
      title: "Pediatric Emergency",
      price1: "$175.00 before 5pm",
      price2: "$195.00 after 5pm, weekends & stat. holiday",
      icon: "/pediatric.svg",
    },
    {
      title: "Blood-Borne Infections",
      price1: "$175.00 before 5pm",
      price2: "$195.00 after 5pm, weekends & stat. holiday",
      icon: "/sexually.svg",
    },
    {
      title: "Functional Medicine",
      price1: "$175.00 before 5pm",
      price2: "$195.00 after 5pm, weekends & stat. holiday",
      icon: "/medicine.svg",
    },
    {
      title: "Preventive check-up",
      price1: "$175.00 before 5pm",
      price2: "$195.00 after 5pm, weekends & stat. holiday",
      icon: "/ADHD.svg",
    },
    {
      title: "Weight Checkup",
      price1: "$175.00 before 5pm",
      price2: "$195.00 after 5pm, weekends & stat. holiday",
      icon: "/weight.svg",
    },
    {
      title: "Health package",
      price1: "$175.00 before 5pm",
      price2: "$195.00 after 5pm, weekends & stat. holiday",
      icon: "/medicine.svg",
    },
    {
      title: "Urine sample tests",
      price1: "$175.00 before 5pm",
      price2: "$195.00 after 5pm, weekends & stat. holiday",
      icon: "/test.svg",
    },
    {
      title: "Other",
      price1: "$175.00 before 5pm",
      price2: "$195.00 after 5pm, weekends & stat. holiday",
      icon: "/plus.svg",
    },
  ];

  return (
    <section className="bg-white py-12 sm:py-16 md:py-20 lg:py-24 rounded-t-[40px] sm:rounded-t-[60px] md:rounded-t-[80px] -mt-10 sm:-mt-16 md:-mt-20 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <div className="text-center mb-8 sm:mb-12 md:mb-16">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#0F2A47] mb-4">
            Our Services
          </h1>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-5 md:gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="
                bg-white border border-slate-200 border-t-4 border-t-[#8DD0DE]
                rounded-3xl p-4 sm:p-5 md:p-6
                shadow-sm hover:shadow-lg transition-all duration-300
                w-full h-auto min-h-[200px] sm:h-[220px]
                flex flex-col justify-between
              "
            >
              <div className="flex justify-between items-start pb-2">
                <h3 className="font-semibold text-sm sm:text-base text-[#0F2A47] leading-snug max-w-[75%]">
                  {service.title}
                </h3>
                <div className="w-6 h-6 rounded-full bg-[#D2EDF3] flex items-center justify-center flex-shrink-0">
                  <button
                    onClick={() => setShowPopup(true)}
                    className="text-[#1A609A] text-sm hover:bg-[#D2EDF3] transition"
                  >
                    i
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                <div className="bg-[#E5F3F7] rounded-2xl px-3 py-2 flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-[#1A609A] flex-shrink-0" />
                  <span className="text-xs sm:text-sm font-medium text-[#1A609A]">
                    {service.price1}
                  </span>
                </div>
                <div className="bg-[#E5F3F7] rounded-2xl px-3 py-2 flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-[#1A609A] flex-shrink-0" />
                  <span className="text-xs sm:text-sm font-medium text-[#1A609A] leading-tight">
                    {service.price2}
                  </span>
                </div>
              </div>

              <div className="flex justify-between items-center pt-3 sm:pt-4">
                <button className="bg-[#0F2A47] hover:bg-[#17395E] text-white text-sm font-medium px-3 py-1.5 rounded-xl transition">
                  Book Now
                </button>
                {service.icon && (
                  <div className="w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center flex-shrink-0">
                    <img src={service.icon} alt="service icon" className="w-10 h-10 sm:w-12 sm:h-12" />
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Popup */}
      {showPopup && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-xl w-full shadow-2xl relative">
            <button
              onClick={() => setShowPopup(false)}
              className="absolute top-4 right-5 sm:top-5 sm:right-6 text-2xl text-gray-400 hover:text-black"
            >
              ×
            </button>
            <p className="uppercase tracking-[0.15em] text-xs font-semibold text-[#1A609A] mb-3">
              Service Details
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0F2A47] mb-4">
              Consultation for a Minor Problem
            </h2>
            <p className="text-gray-600 text-sm sm:text-base leading-relaxed mb-6">
              This consultation is suitable for minor illnesses, general medical advice,
              prescriptions, diagnosis, treatment planning, and follow-up care.
            </p>
            <div className="space-y-3">
              <div className="bg-[#F4FAFC] rounded-2xl p-3 sm:p-4">
                <p className="font-medium text-sm sm:text-base text-[#1A609A]">$175.00 before 5pm</p>
              </div>
              <div className="bg-[#F4FAFC] rounded-2xl p-3 sm:p-4">
                <p className="font-medium text-sm sm:text-base text-[#1A609A]">$195.00 after 5pm, weekends & stat. holidays</p>
              </div>
            </div>
            <button className="mt-6 sm:mt-8 w-full bg-[#0F2A47] hover:bg-[#17395E] text-white py-3 rounded-xl font-medium transition">
              Book Appointment
            </button>
          </div>
        </div>
      )}

      {/* Stats */}
      <section className="w-full pt-12 sm:pt-16 md:pt-20 px-4">
        <div className="max-w-4xl mx-auto flex items-center justify-center">
          {stats.map((stat, index) => (
            <div key={stat.label} className="flex items-center">
              <div className="flex flex-col items-center px-4 sm:px-8 md:px-12 text-center">
                <span className="text-4xl sm:text-5xl md:text-6xl font-bold text-[#1a3a6b] leading-none mb-2 sm:mb-3">
                  {stat.value}
                </span>
                <span className="text-xs sm:text-sm text-gray-500 font-normal tracking-wide">
                  {stat.label}
                </span>
              </div>
              {index < stats.length - 1 && (
                <div className="h-10 sm:h-14 md:h-16 w-px bg-gray-300 flex-shrink-0" />
              )}
            </div>
          ))}
        </div>
      </section>
    </section>
  );
};

export default Services;