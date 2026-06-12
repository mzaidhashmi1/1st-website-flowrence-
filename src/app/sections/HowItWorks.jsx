"use client";

import { useEffect, useRef, useState } from "react";
const cn = (...classes) => classes.filter(Boolean).join(" ");

const steps = [
  {
    id: 1,
    number: "01",
    title: "Select a service",
    description: "Choose the care you need.",
    icon: "/service.svg",
    side: "left",
  },
  {
    id: 2,
    number: "02",
    title: "Choose location & time",
    description: "Pick the clinic and an available slot.",
    icon: "/calendar.svg",
    side: "right",
  },
  {
    id: 3,
    number: "03",
    title: "Enter your details",
    description: "Provide the required information.",
    icon: "/detail.svg",
    side: "left",
  },
  {
    id: 4,
    number: "04",
    title: "Confirm your reservation",
    description: "Confirm with credit card details (authorization only).",
    icon: "/thumb.svg",
    side: "right",
  },
  {
    id: 5,
    number: "05",
    title: "Prepare for your visit",
    description: "Review instructions and arrive on time.",
    icon: "/build.svg",
    side: "left",
  },
];

export default function ScrollTimeline() {
  const [activeStep, setActiveStep] = useState(0);
  const [progress, setProgress] = useState(0);
  const progressRef = useRef(0);
  const stepRefs = useRef([]);

  useEffect(() => {
    const observers = stepRefs.current.map((ref, index) => {
      if (!ref) return null;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveStep(index);
          }
        },
        {
          rootMargin: "-35% 0px -35% 0px",
          threshold: 0,
        }
      );

      observer.observe(ref);
      return observer;
    });

    return () => {
      observers.forEach((obs) => obs?.disconnect());
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const el = stepRefs.current;
      if (!el || el.length === 0) return;

      const first = el[0];
      const last = el[el.length - 1];
      if (!first || !last) return;

      const start = first.getBoundingClientRect().top;
      const end = last.getBoundingClientRect().bottom;
      const windowHeight = window.innerHeight;

      const target =
        ((windowHeight - start) / (end - start)) * 100;

      progressRef.current = Math.min(100, Math.max(0, target));
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const animate = () => {
      setProgress((prev) => {
        const diff = progressRef.current - prev;
        return prev + diff * 0.1;
      });

      requestAnimationFrame(animate);
    };

    animate();
  }, []);

  return (
    <section className="relative bg-[#D2EDF3] min-h-screen py-24 px-4">
      <p className="text-center text-md text-[#0d3b6e] mb-8">
        — How It Works
      </p>

      <h2 className="text-center text-5xl font-bold text-[#0d3b6e] m-8">
        Book <span className="text-black">in minutes</span>
      </h2>

      <p className="text-center text-md text-gray-500 mb-20">
        A clear, guided process from selecting a service to your visit.
      </p>

      <div className="relative max-w-3xl mx-auto">

        <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-[2px] bg-[#a8cce4]">
          <div
            className="w-full bg-[#004F8F]"
            style={{ height: `${progress}%` }}
          />
        </div>

        {steps.map((step, index) => {
          const isActive = index <= activeStep;
          const isCurrent = index === activeStep;

          return (
            <div
              key={step.id}
              ref={(el) => {
                stepRefs.current[index] = el;
              }}
              className={cn(
                "relative flex items-center gap-8 mb-24 transition-all duration-700",
                step.side === "left"
                  ? "flex-row"
                  : "flex-row-reverse"
              )}
            >
              <div
                className={cn(
                  "flex-1 flex transition-all duration-700",
                  step.side === "left"
                    ? "justify-end pr-12"
                    : "justify-start pl-12"
                )}
              >
                <div className="w-30 h-30 rounded-full flex items-center justify-center transition-all duration-700">
                  <img src={step.icon} alt={step.title} width={200} height={200} />
                </div>
              </div>

              <div className="absolute left-1/2 -translate-x-1/2 z-10">
                <div
                  className={cn(
                    "w-4 h-4 rounded-full border-2 flex items-center justify-center transition-all duration-500",
                    isCurrent
                      ? "bg-[#012F4A] border-[#012F4A] scale-150"
                      : isActive
                      ? "bg-[#012F4A] border-[#012F4A]"
                      : "bg-white border-[#a8cce4]"
                  )}
                >
                  {(isActive || isCurrent) && (
                    <div className="w-1.5 h-1.5 bg-white rounded-full" />
                  )}
                </div>
              </div>

              <div
                className={cn(
                  "flex-1 transition-all duration-700",
                  step.side === "left"
                    ? "pl-12"
                    : "pr-12 text-right",
                  isActive
                    ? "opacity-100 translate-y-0"
                    : "opacity-40 translate-y-2"
                )}
              >
                <span
                  className={cn(
                    "text-5xl font-black transition-colors duration-500",
                    isActive ? "text-[#004F8F]" : "text-[#004F8F]"
                  )}
                >
                  {step.number}
                </span>

                <h3 className="text-lg font-bold text-black mt-1">
                  {step.title}
                </h3>

                <p className="text-sm text-[#5a7fa0] mt-1">
                  {step.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}