"use client";

import { useState } from "react";

const faqs = {
  "Booking & Appointments": [
    {
      q: "How can I contact Flowrence?",
      a: "Please visit our Contact Us page to view our contact information and opening hours. You can also write to us at rdv@flowrence.ca or call/text us at 450-500-1699.",
    },
    {
      q: "How do I schedule an appointment?",
      a: "You can book an appointment directly through our website by clicking the 'Book Now' button, or by calling/texting us at 450-500-1699 during business hours.",
    },
    {
      q: "What are the clinic's operating hours?",
      a: "Our clinic is open Monday to Friday, 8:00 AM – 6:00 PM, and Saturday 9:00 AM – 2:00 PM. We are closed on Sundays and statutory holidays.",
    },
    {
      q: "How will I receive a confirmation of my appointment?",
      a: "Once your appointment is confirmed, you will receive an email and/or SMS with the details. Please check your spam folder if you don't see it within a few minutes.",
    },
    {
      q: "What documents should I have in my possession for my appointment?",
      a: "Please bring a valid government-issued photo ID, your health insurance card (RAMQ or private), and any referral documents if applicable.",
    },
    {
      q: "Do you offer walk-in clinics?",
      a: "Yes, we do offer walk-in services on a limited basis depending on availability. We recommend booking in advance to guarantee your spot.",
    },
    {
      q: "I'm not sure if I should book a minor or major emergency appointment. What's the difference?",
      a: "A minor emergency covers non-life-threatening issues such as cuts, sprains, or mild infections. A major emergency involves more serious conditions requiring immediate attention. If in doubt, please call us and our staff will guide you.",
    },
  ],
  "Services & Pricing": [
    {
      q: "What services does Flowrence offer?",
      a: "Flowrence offers a wide range of services including general consultations, lab tests, vaccinations, minor emergency care, and specialist referrals.",
    },
    {
      q: "How much does a consultation cost?",
      a: "Consultation fees vary depending on the type of visit. Please visit our Services & Pricing page or contact us directly for a full breakdown.",
    },
    {
      q: "Do you offer virtual/telemedicine appointments?",
      a: "Yes, we offer video and phone consultations for eligible services. You can select the virtual option when booking online.",
    },
  ],
  "Insurance & Coverage": [
    {
      q: "Do you accept RAMQ?",
      a: "Yes, we accept RAMQ for covered services. Please bring your valid RAMQ card to your appointment.",
    },
    {
      q: "Do you accept private insurance?",
      a: "We accept most major private insurance plans. Please verify your coverage with your insurer prior to your visit.",
    },
    {
      q: "What if I don't have insurance?",
      a: "We welcome patients without insurance. Our team will provide you with a clear breakdown of fees before any services are rendered.",
    },
  ],
  "Lab Tests": [
    {
      q: "Do I need a referral for lab tests?",
      a: "Some lab tests require a physician's requisition. Contact us or your doctor to confirm what is needed before your visit.",
    },
    {
      q: "How long does it take to get lab results?",
      a: "Results typically take 24–72 hours depending on the type of test. Your physician will be notified and will follow up with you.",
    },
    {
      q: "Do I need to fast before a blood test?",
      a: "Fasting may be required for certain blood panels (e.g., cholesterol, glucose). Your requisition form will indicate if fasting is needed.",
    },
  ],
  "Our Team": [
    {
      q: "Who are the physicians at Flowrence?",
      a: "Our team consists of licensed family physicians, nurses, and specialists. Visit our Our Team page for individual profiles and areas of expertise.",
    },
    {
      q: "Can I request a specific doctor?",
      a: "Yes, you may request a specific physician when booking, subject to their availability.",
    },
  ],
  "Policies & Privacy": [
    {
      q: "What is your cancellation policy?",
      a: "We ask that cancellations be made at least 24 hours in advance to avoid a cancellation fee. Late cancellations may be subject to a charge.",
    },
    {
      q: "How is my personal health information protected?",
      a: "Flowrence complies with all applicable privacy legislation. Your health information is stored securely and never shared without your consent, except as required by law.",
    },
    {
      q: "Can I request a copy of my medical records?",
      a: "Yes, you can request your medical records by contacting our administrative team. Processing may take up to 30 days.",
    },
  ],
};

const tabs = Object.keys(faqs);

export default function FAQPage() {
  const [activeTab, setActiveTab] = useState(tabs[0]);
  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (i) => setOpenIndex(openIndex === i ? null : i);

  return (
    <div className="min-h-screen bg-white font-sans">
      <div className="max-w-[1500px] mx-auto px-10 sm:px-16 lg:px-24 py-12 sm:py-16 md:py-20 flex flex-col lg:flex-row gap-12 lg:gap-20">

        <div className="w-full lg:w-[350px] lg:flex-shrink-0 pt-0 lg:pt-2">
          <p className="text-xs text-blue-900 mb-4 tracking-wide">
            — FAQs
          </p>

          <h1 className="text-4xl sm:text-4xl font-extrabold text-[#1A609A] leading-tight mb-4">
            Got questions?<br />
            <span className="text-black">We've got answers.</span>
          </h1>

          <p className="text-xs text-slate-500 leading-relaxed">
            Everything you need to know about booking, services, and your care at Flowrence.
          </p>
        </div>

        <div className="flex-1 min-w-0">

          <div className="flex flex-wrap gap-2 mb-6">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => {
                  setActiveTab(tab);
                  setOpenIndex(0);
                }}
                className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs font-semibold transition-all border
                  ${
                    activeTab === tab
                      ? "bg-[#1A609A] text-white border-[#1A609A]"
                      : "bg-transparent text-[#004F8F] border-white hover:bg-[#EDF4F8]"
                  }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <hr className="w-full max-w-[910px] -mt-2 pb-5" />

          <div className="flex flex-col gap-2 sm:gap-2.5">
            {faqs[activeTab].map((item, i) => (
              <div
                key={i}
                className="bg-[#EAF4F8] rounded-xl overflow-hidden shadow-sm w-full max-w-[896px]"
              >
                <button
                  onClick={() => toggle(i)}
                  className="w-full flex justify-between items-center px-4 sm:px-6 py-4 sm:py-5 text-left"
                >
                  <span
                    className={`text-sm sm:text-base font-semibold ${
                      openIndex === i ? "text-[#004F8F]" : "text-black"
                    }`}
                  >
                    Q. {item.q}
                  </span>

                  <span className="text-xl sm:text-2xl text-[#004F8F]">
                    {openIndex === i ? "×" : "+"}
                  </span>
                </button>

                <div
                  className={`px-4 sm:px-6 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 overflow-hidden transition-all duration-300 ${
                    openIndex === i
                      ? "max-h-40 py-3 opacity-100"
                      : "max-h-0 py-0 opacity-0"
                  }`}
                >
                  {item.a}
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
}