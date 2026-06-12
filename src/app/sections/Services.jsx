"use client";

import React, { useState } from "react";

const Services = () => {
  const [showPopup, setShowPopup] = useState(false);
  const [openDropdowns, setOpenDropdowns] = useState({});

  const toggleDropdown = (index) => {
    setOpenDropdowns((prev) => ({ ...prev, [index]: !prev[index] }));
  };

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
      price1: "From $195 · Evenings & weekends",
      icon: "/ADHD.svg",
      dropdown: true,
      dropdownLabel: "View ADHD Services",
      subServices: [
        { name: "Consultation / evaluation", price: "$675.00" },
        { name: "ADHD support", price: "$295.00" },
        { name: "Molecule change", price: "$295.00" },
        { name: "Follow-up appointment for medication adjustment or refill", price: "$195.00" },
      ],
    },
    {
      title: "Women's Health",
      price1: "From $195 · Evenings & weekends",
      icon: "/women.svg",
      dropdown: true,
      dropdownLabel: "View Women's Health Services",
      subServices: [
        { name: "General consultation", price: "$175.00" },
        { name: "Contraception consultation", price: "$195.00" },
        { name: "Prenatal care", price: "$195.00" },
        { name: "Menopause management", price: "$195.00" },
      ],
    },
    {
      title: "Men's Health",
      price1: "From $295 · Evenings & weekends",
      icon: "/men.svg",
      dropdown: true,
      dropdownLabel: "View Men's Health Services",
      subServices: [
        { name: "General consultation", price: "$175.00" },
        { name: "Testosterone therapy", price: "$295.00" },
        { name: "Sexual health consultation", price: "$295.00" },
        { name: "Prostate health check", price: "$295.00" },
      ],
    },
    {
      title: "Medication renewal",
      price1: "From $195 · Evenings & weekends",
      icon: "/medicine.svg",
      dropdown: true,
      dropdownLabel: "View Medical Renewal Services",
      subServices: [
        { name: "Simple renewal", price: "$175.00" },
        { name: "Complex renewal", price: "$195.00" },
        { name: "Controlled substance renewal", price: "$195.00" },
      ],
    },
    {
      title: "Pediatric Emergency",
      price1: "From $175 · Evenings & weekends",
      icon: "/pediatric.svg",
      dropdown: true,
      dropdownLabel: "View Pediatric Emergency Services",
      subServices: [
        { name: "Minor illness", price: "$175.00" },
        { name: "Fever / infection", price: "$175.00" },
        { name: "Injury assessment", price: "$195.00" },
        { name: "Complex pediatric concern", price: "$195.00" },
      ],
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
    <section className="bg-white py-12 sm:py-16 md:py-20 lg:py-24 rounded-t-[40px] sm:rounded-t-[60px] md:rounded-t-[80px]  -mt-40 sm:-mt-48 md:-mt-56 lg:-mt-68 relative z-10">
      <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-8 sm:mb-12 md:mb-16">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#0F2A47] mb-4">
            Our Services
          </h1>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-5 md:gap-6 ">
          {services.map((service, index) => (
            <div
              key={index}
              className="
                bg-white border border-slate-200 border-t-3 border-t-[#8DD0DE]
                rounded-xl
                flex flex-col
                relative
              "
            >
              {/* Card top content */}
              <div className="p-4 sm:p-5 md:p-6 flex flex-col flex-1">
                <div className="flex justify-between items-start">
                  <h3 className="font-bold text-sm sm:text-base text-[#0F2A47] leading-snug max-w-[75%] -mt-3 pb-3">
                    {service.title}
                  </h3>
                  <div className="w-6 h-6 rounded-full bg-[#D2EDF3] flex items-center justify-center flex-shrink-0 -mt-3">
                    <button
                      onClick={() => setShowPopup(true)}
                      className="text-[#1A609A] text-md hover:bg-[#D2EDF3] transition cursor-pointer font-semibold"
                    >
                      i
                    </button>
                  </div>
                </div>

                {/* Price pills */}
                <div className="space-y-2">
                  <div className="bg-[#E5F3F7] rounded-lg px-3 py-2 flex items-center gap-3">
                    <span className="w-2 h-2 rounded-full bg-[#1A609A] flex-shrink-0" />
                    <span className="text-xs sm:text-sm font-medium text-[#1A609A]">
                      {service.price1}
                    </span>
                  </div>
                  {service.price2 && (
                    <div className="bg-[#E5F3F7] rounded-lg px-3 py-2 flex items-center gap-3">
                      <span className="w-2 h-2 rounded-full bg-[#1A609A] flex-shrink-0" />
                      <span className="text-xs sm:text-sm font-medium text-[#1A609A] leading-tight">
                        {service.price2}
                      </span>
                    </div>
                  )}
                </div>

                {/* Bottom row: Book Now OR dropdown toggle + icon */}
                <div className="flex justify-between items-end pt-3 sm:pt-4 mt-auto">
                  {service.dropdown ? (
                    <button
                      onClick={() => toggleDropdown(index)}
                      className="flex items-center gap-1 text-sm font-medium text-[#1A609A] hover:underline transition mt-4"
                    >
                      {service.dropdownLabel}
                      <svg
                        className={`w-4 h-4 transition-transform duration-200 ${openDropdowns[index] ? "rotate-180" : ""}`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>
                  ) : (
                    <button className="w-[100px] h-[45px] bg-[#155E99] hover:bg-[#17395E] text-white font-medium rounded-sm transition-all duration-200 mt-4">
                      Book Now
                    </button>
                  )}

                  {service.icon && (
                    <div className="w-14 h-14 sm:w-16 sm:h-16 flex items-center justify-center flex-shrink-0">
                      <img src={service.icon} alt="service icon" className="w-15 h-15 sm:w-15 sm:h-15" />
                    </div>
                  )}
                </div>
              </div>

              {/* Dropdown sub-services */}
              {/* Dropdown sub-services */}
{service.dropdown && (
  <div
    className={`
      absolute left-0 right-0 top-full z-20
      overflow-hidden
      transition-all duration-300 ease-in-out
      ${openDropdowns[index]
        ? "max-h-[500px] opacity-100"
        : "max-h-0 opacity-0"}
    `}
  >
    <div className="border border-slate-200 border-t-0 rounded-b-xl bg-white shadow-lg divide-y divide-slate-100">
      {service.subServices.map((sub, subIndex) => (
        <div
          key={subIndex}
          className="flex items-center justify-between px-4 sm:px-5 py-3 bg-[#F4FAFC]"
        >
          <div>
            <p className="text-sm font-semibold text-[#0F2A47] leading-snug">
              {sub.name}
            </p>
            <p className="text-sm font-medium text-[#1A609A] mt-0.5">
              {sub.price}
            </p>
          </div>

          <div className="flex items-center gap-2 flex-shrink-0 ml-3">
            <button className="px-4 py-2 bg-[#155E99] hover:bg-[#17395E] text-white text-sm font-medium rounded-sm transition-all duration-200">
              Book Now
            </button>

            <div className="w-6 h-6 rounded-full bg-[#D2EDF3] flex items-center justify-center">
              <button
                onClick={() => setShowPopup(true)}
                className="text-[#1A609A] text-md font-semibold"
              >
                i
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
)}
            </div>
          ))}
        </div>
      </div>

      {showPopup && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative">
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
        <div className="max-w-4xl mx-auto flex flex-wrap items-center justify-center">
          {stats.map((stat, index) => (
            <div key={stat.label} className="flex items-center">
              <div className="flex flex-col items-center px-4 sm:px-8 text-center">
                <span className="text-4xl sm:text-5xl font-bold text-[#004F8F] leading-none mb-2 sm:mb-3">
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