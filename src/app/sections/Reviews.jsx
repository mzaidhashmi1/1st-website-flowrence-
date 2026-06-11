"use client";

import React, { useState } from "react";

const reviews = [
  {
    initials: "SL",
    name: "Sophie L.",
    time: "3 weeks ago",
    text: "The booking process was incredibly easy and the nurse practitioner was thorough and professional. I felt heard and well cared for throughout my visit.",
    avatarBg: "#081c31",
  },
  {
    initials: "MT",
    name: "Marc T.",
    time: "1 month ago",
    text: "I was seen quickly, the staff exceeded my expectations. I felt more comfortable than at any other clinic. Highly recommended.",
    avatarBg: "#07305c",
  },
  {
    initials: "JK",
    name: "James K.",
    time: "2 months ago",
    text: "Fantastic experience from start to finish. The online check-in was seamless and the doctor was incredibly attentive and knowledgeable.",
    avatarBg: "#1A609A",
  },
  {
    initials: "AR",
    name: "Aisha R.",
    time: "3 months ago",
    text: "Very professional and caring team. I got an appointment the same day and was seen by a wonderful doctor who took the time to explain everything.",
    avatarBg: "#2A5A3A",
  },
];

const Reviews = () => {
  const [index, setIndex] = useState(0);

  const cardWidth = 320;
  const gap = 24;
  const visibleCards = 2;

  return (
    <section className="bg-[#D2EDF3] py-24 overflow-x-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-[420px_1fr] gap-16 items-center">

          {/* Left side — unchanged */}
          <div>
            <p className="uppercase tracking-[0.2em] text-xs font-semibold text-[#1A609A] mb-5">
              — Patient Reviews
            </p>
            <h1 className="text-4xl md:text-5xl font-bold text-[#0F2A47] leading-tight mb-8">
              What Our
              <br />
              <span className="text-[#1A8FCE]">Patients</span>
              <br />
              Are Saying
            </h1>
            <div className="flex items-center gap-4 mb-8">
              <span className="text-6xl font-bold text-[#0F2A47]">4.9</span>
              <div>
                <div className="text-[#F5A623] text-xl">★★★★★</div>
                <p className="text-sm text-[#4A6070]">Based on 200+ reviews</p>
              </div>
            </div>
            <button className="flex items-center gap-3 bg-white border border-slate-200 rounded-full px-5 py-3 shadow-sm">
              <img src="/google.svg" alt="Google" className="w-5 h-5" />
              <span className="font-medium text-[#0F2A47]">Verified on Google</span>
            </button>
          </div>

          {/* Right side — fixed */}
          <div className="min-w-0">
            <div className="overflow-hidden w-full">
              <div
                className="flex gap-6 transition-transform duration-500 ease-in-out"
                style={{
                  transform: `translateX(-${index * (cardWidth + gap)}px)`,
                }}
              >
                {reviews.map((review) => (
                  <div
                    key={review.name}
                    className="flex-shrink-0 w-[320px] bg-white border border-slate-200 rounded-3xl p-6 shadow-sm"
                  >
                    <div className="flex justify-between items-start mb-5">
                      <div className="flex items-center gap-3">
                        <div
                          className="w-12 h-12 rounded-full flex items-center justify-center text-white text-sm font-semibold"
                          style={{ backgroundColor: review.avatarBg }}
                        >
                          {review.initials}
                        </div>
                        <div>
                          <h3 className="font-semibold text-[#0F2A47]">{review.name}</h3>
                          <div className="flex items-center gap-2">
                            <span className="text-[#F5A623] text-sm">★★★★★</span>
                            <span className="text-xs text-gray-400">{review.time}</span>
                          </div>
                        </div>
                      </div>
                      <img src="/google.svg" alt="Google" className="w-5 h-5" />
                    </div>
                    <p className="text-gray-600 leading-7 text-sm">"{review.text}"</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-center mt-8 gap-4">
              <button
                onClick={() => setIndex((prev) => Math.max(prev - 1, 0))}
                className="w-12 h-12 rounded-full border border-[#0F2A47] text-[#0F2A47] hover:bg-[#0F2A47] hover:text-white transition"
              >
                ←
              </button>
              <button
                onClick={() =>
                  setIndex((prev) => Math.min(prev + 1, reviews.length - visibleCards))
                }
                className="w-12 h-12 rounded-full bg-[#0F2A47] text-white hover:bg-[#17395E] transition"
              >
                →
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Reviews;