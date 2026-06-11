"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ChevronDown, X, Menu } from "lucide-react";

const services = [
  { label: "Primary Care", href: "/services/primary-care" },
  { label: "Specialist Referrals", href: "/services/specialist" },
  { label: "Mental Health", href: "/services/mental-health" },
  { label: "Preventive Care", href: "/services/preventive" },
];

const navLinks = [
  { label: "Locations", href: "/locations" },
  { label: "About", href: "/about" },
  { label: "Careers", href: "/careers" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact Us", href: "/contact" },
];

export default function Navbar() {
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const [language, setLanguage] = useState("EN");

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 bg-white transition-shadow duration-300 ${
        scrolled ? "shadow-md" : "border-b border-gray-100"
      }`}
    >
      <nav className="max-w-[1300px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">

        <Link href="/" className="flex-shrink-0">
          <img src="/flowrence.svg" alt="Flowrence" className="h-4 w-auto" />
        </Link>

        <ul className="hidden lg:flex items-center gap-8">
          <li
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button className="flex items-center gap-1 text-sm font-medium text-gray-700 hover:text-black transition-colors">
              Services
              <ChevronDown
                size={15}
                className={`transition-transform duration-200 ${
                  servicesOpen ? "rotate-180" : "rotate-0"
                }`}
              />
            </button>

            <div
              className={`absolute top-full left-0 mt-2 w-52 bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden transition-all duration-200 ${
                servicesOpen
                  ? "opacity-100 translate-y-0 pointer-events-auto"
                  : "opacity-0 -translate-y-1 pointer-events-none"
              }`}
            >
              {services.map((service) => (
                <Link
                  key={service.href}
                  href={service.href}
                  className="block px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 hover:text-black transition-colors"
                >
                  {service.label}
                </Link>
              ))}
            </div>
          </li>

          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="text-sm font-medium text-gray-700 hover:text-black transition-colors"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden lg:flex items-center gap-4">

          <button
            onClick={() => setLanguage(language === "EN" ? "FR" : "EN")}
            className="text-sm font-semibold"
          >
            <span className={language === "EN" ? "text-[#155E99]" : "text-gray-400"}>
              EN
            </span>
            <span className="mx-1 text-gray-300">|</span>
            <span className={language === "FR" ? "text-[#155E99]" : "text-gray-400"}>
              FR
            </span>
          </button>

          <button className="w-[177px] h-[45px] bg-[#155E99] hover:bg-[#17395E] text-white font-medium rounded-sm transition-all duration-200">
            Book an Appointment
          </button>
        </div>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden p-2 rounded-lg text-gray-700 hover:bg-gray-100 transition"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      <div
        className={`lg:hidden fixed inset-0 top-16 bg-white z-40 transition-all duration-300 overflow-y-auto ${
          mobileOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="px-4 py-6 flex flex-col gap-1">

          <div>
            <button
              onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
              className="w-full flex items-center justify-between px-3 py-3 text-sm font-medium text-gray-800 hover:bg-gray-50 rounded-xl transition"
            >
              Services
              <ChevronDown
                size={16}
                className={`transition-transform duration-200 ${
                  mobileServicesOpen ? "rotate-180" : "rotate-0"
                }`}
              />
            </button>

            {mobileServicesOpen && (
              <div className="ml-4 mt-1 flex flex-col gap-1">
                {services.map((service) => (
                  <Link
                    key={service.href}
                    href={service.href}
                    onClick={() => setMobileOpen(false)}
                    className="px-3 py-2.5 text-sm text-gray-600 hover:text-black hover:bg-gray-50 rounded-xl transition"
                  >
                    {service.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="px-3 py-3 text-sm font-medium text-gray-800 hover:bg-gray-50 rounded-xl transition"
            >
              {link.label}
            </Link>
          ))}

          <p className="px-3 py-3 text-sm text-[#155E99]">
            EN | FR
          </p>

          <div className="mt-4 pt-4 border-t border-gray-100">
            <button className="w-[177px] h-[45px] bg-[#155E99] text-white text-sm font-semibold rounded-sm">
              Book an Appointment
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}