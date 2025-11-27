"use client";
import React from "react";
import '@fortawesome/fontawesome-free/css/all.min.css';
import Image from "next/image";

function Footer() {
  return (
    <footer className="gradient-dark text-white py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          {/* Logo + About */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              {/* <div className="w-10 h-10 rounded-lg  flex items-center justify-center"> */}
              <Image src={'/logo.svg'} alt='logo' width={25} height={25} /> 
              {/* </div> */}
              <h4 className="text-xl font-bold">Learners</h4>
            </div>

            <p className="text-slate-300 mb-6">
              Transforming education with AI-driven personalized courses for every learner.
            </p>

            <div className="flex gap-4">
              <a className="w-10 h-10 rounded-lg bg-slate-700 hover:bg-blue-600 flex items-center justify-center transition">
                <i className="fab fa-facebook-f"></i>
              </a>

              <a className="w-10 h-10 rounded-lg bg-slate-700 hover:bg-blue-400 flex items-center justify-center transition">
                <i className="fab fa-twitter"></i>
              </a>

              <a className="w-10 h-10 rounded-lg bg-slate-700 hover:bg-pink-600 flex items-center justify-center transition">
                <i className="fab fa-instagram"></i>
              </a>

              <a className="w-10 h-10 rounded-lg bg-slate-700 hover:bg-blue-700 flex items-center justify-center transition">
                <i className="fab fa-linkedin-in"></i>
              </a>
            </div>
          </div>

          {/* Product */}
          <div>
            <h5 className="font-bold text-lg mb-6">Product</h5>
            <ul className="space-y-3">
              <li><a className="text-slate-300 hover:text-white transition">All Courses</a></li>
              <li><a className="text-slate-300 hover:text-white transition">Pricing</a></li>
              <li><a className="text-slate-300 hover:text-white transition">Certifications</a></li>
              <li><a className="text-slate-300 hover:text-white transition">Blog</a></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h5 className="font-bold text-lg mb-6">Company</h5>
            <ul className="space-y-3">
              <li><a className="text-slate-300 hover:text-white transition">About Us</a></li>
              <li><a className="text-slate-300 hover:text-white transition">Careers</a></li>
              <li><a className="text-slate-300 hover:text-white transition">Partners</a></li>
              <li><a className="text-slate-300 hover:text-white transition">Press</a></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h5 className="font-bold text-lg mb-6">Legal</h5>
            <ul className="space-y-3">
              <li><a className="text-slate-300 hover:text-white transition">Privacy Policy</a></li>
              <li><a className="text-slate-300 hover:text-white transition">Terms of Service</a></li>
              <li><a className="text-slate-300 hover:text-white transition">Contact</a></li>
              <li><a className="text-slate-300 hover:text-white transition">Support</a></li>
            </ul>
          </div>

        </div>

        {/* Bottom */}
        <div className="border-t border-slate-700 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <p className="text-slate-400 text-sm mb-4 md:mb-0">
              © 2025 Learners. All rights reserved.
            </p>

            <div className="flex gap-6">
              <a className="text-slate-400 hover:text-white text-sm transition">Privacy</a>
              <a className="text-slate-400 hover:text-white text-sm transition">Terms</a>
              <a className="text-slate-400 hover:text-white text-sm transition">Cookies</a>
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
