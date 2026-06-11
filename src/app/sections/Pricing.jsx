
import React from "react";

const Pricing = () => {
  return (
    <section className="bg-[#01304B] text-white py-24">
      <div className="max-w-5xl mx-auto px-6 lg:px-8 text-center">

        <p className="uppercase tracking-[0.2em] text-xs font-semibold text-[#63B8E5] mb-6">
          — Transparent Pricing
        </p>

        <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-8">
          No mandatory membership fees.
          <br />
          No file-opening fees.
          <br />
          No administrative fees.
        </h1>

        <p className="text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed mb-10">
          Pay only for the care you need — when you need it.
          Straightforward pricing, no hidden costs, and no long-term
          commitments.
        </p>

        <div className="flex flex-wrap justify-center gap-4">

          <button className="bg-white text-[#01304B] hover:bg-slate-100 font-medium px-6 py-3 rounded-xl transition-all duration-200">
            Book an Appointment
          </button>

          <button className="border border-white/30 text-white hover:bg-white/10 font-medium px-6 py-3 rounded-xl transition-all duration-200">
            View Services
          </button>

        </div>

      </div>
    </section>
  );
};

export default Pricing;
