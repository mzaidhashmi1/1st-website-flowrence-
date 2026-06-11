import React from "react";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaXTwitter,
} from "react-icons/fa6";

const Footer = () => {
  return (
    <footer className="bg-[#01304B] text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.5fr_auto_auto_auto] gap-8">

          <div>
            <img src="/flowrence.svg" alt="Flowrence Logo" className="invert h-5 w-auto mt-3" />

            <p className="text-gray-300 mt-2 text-sm">
              Private health services
            </p>

            <div className="flex gap-3 mt-3">
              {[
                 <FaFacebookF size={12} />,
                  <FaInstagram size={12} />,
                  <FaLinkedinIn size={12} />,
                  <FaXTwitter size={12} />,
              ].map((icon, index) => (
                <button
                  key={index}
                  className="
                    w-10
                    h-10
                    rounded-full
                    border
                    border-white/60
                    flex
                    items-center
                    justify-center
                    hover:bg-white
                    hover:text-[#01304B]
                    transition-all
                    duration-300
                  "
                >
                  {icon}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-5">
              Company
            </h3>

            <div className="space-y-3 text-sm text-gray-300">
              <a href="#" className="block hover:text-white transition">
                About
              </a>

              <a href="#" className="block hover:text-white transition">
                Careers
              </a>

              <a href="#" className="block hover:text-white transition">
                Contact Us
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-5">
              Services
            </h3>

            <div className="space-y-3 text-sm text-gray-300">
              <a href="#" className="block hover:text-white transition">
                Services
              </a>

              <a href="#" className="block hover:text-white transition">
                Book an Appointment
              </a>

              <a href="#" className="block hover:text-white transition">
                Locations
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-5">
              Legal
            </h3>

            <div className="space-y-3 text-sm text-gray-300">
              <a href="#" className="block hover:text-white transition">
                Terms of Use
              </a>

              <a href="#" className="block hover:text-white transition">
                Privacy Policy
              </a>
            </div>
          </div>

        </div>

        <div className="border-t border-white/15 mt-10 pt-5">
          <p className="text-gray-400 text-sm">
            © 2026 Flowrence. All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;