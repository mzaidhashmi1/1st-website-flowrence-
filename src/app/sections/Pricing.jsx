
import React from "react";

const Pricing = () => {
  return (
    <section className="relative bg-[#01304B] text-white py-24 overflow-hidden">
      <img
    src="/logo.svg"
     className="absolute inset-0 m-auto w-[700px] opacity-10 z-0 pointer-events-none"
  />

      <div className="max-w-5xl mx-auto px-6 lg:px-8 text-center">

        <p className=" text-sm mb-6">
          — Transparent Pricing
        </p>

        <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-8">
          No mandatory membership fees.
          <br />
          No file-opening fees.
          <br />
          No administrative fees.
        </h1>

        <p className="text-md text-slate-300/60 max-w-2xl mx-auto leading-relaxed mb-10">
          Pay only for the care you need — when you need it.
        </p>

        <div className="flex flex-wrap justify-center ml-8 ">

          <button className="w-[177px] h-[45px] bg-white hover:bg-white text-black text-sm font-semibold rounded-sm transition-all duration-200">
          Book an Appointment
        </button>

          <button className="w-[177px] h-[45px]  text-white hover:bg-white/10 text-sm font-semibold px-6 py-3 rounded-sm transition-all duration-200">
            View Services →
          </button>

        </div>

      </div>
    </section>
  );
};

export default Pricing;
