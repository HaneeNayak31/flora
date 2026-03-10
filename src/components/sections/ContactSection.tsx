"use client";

import { useState } from "react";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    // Add logic for form submission here
  };

  return (
    <section className="relative w-full py-24 md:py-32 px-6 sm:px-12 lg:px-24 bg-white overflow-hidden">
      {/* Decorative background number */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 font-serif text-[15rem] md:text-[25rem] text-black/[0.03] select-none pointer-events-none z-0">
        06
      </div>

      <div className="max-w-[1400px] mx-auto relative z-10">
        <div className="flex flex-col lg:flex-row items-stretch gap-0">
          
          {/* Left Column - Editorial Info Card */}
          <div 
            className="w-full lg:w-[45%] bg-flora-beige p-10 md:p-14 lg:p-20 rounded-tl-[80px] lg:rounded-tl-[120px] rounded-br-[80px] lg:rounded-br-[0px] shadow-[0_20px_50px_-15px_rgba(0,0,0,0.05)] flex flex-col justify-between relative overflow-hidden group"
            data-aos="fade-right"
          >
            {/* Decorative floral icon top-right */}
            <div className="absolute top-10 right-10 text-[2rem] text-flora-blue/20 rotate-12 group-hover:rotate-45 transition-transform duration-700 select-none">✿</div>
            
            <div>
              <p className="font-sans text-[11px] text-flora-blue tracking-[0.3em] mb-10 uppercase font-extrabold flex items-center gap-3">
                <span className="w-8 h-[1px] bg-flora-blue/30 inline-block"></span>
                Discovery
              </p>
              
              <h2 className="font-serif text-[3.5rem] md:text-[4.5rem] text-black leading-[1.1] tracking-tight mb-12">
                Let's start your <br />
                <em className="italic font-light">journey.</em>
              </h2>

              <div className="flex flex-col gap-10">
                {/* Info Item 1 */}
                <div className="flex flex-col gap-2">
                  <span className="font-sans text-[10px] uppercase tracking-widest text-black/40 font-bold">Location</span>
                  <p className="font-serif text-[1.4rem] text-black/80 leading-snug">
                    3401 Glendale Boulevard<br />
                    Los Angeles, CA
                  </p>
                </div>

                {/* Info Item 2 */}
                <div className="flex flex-col gap-2">
                  <span className="font-sans text-[10px] uppercase tracking-widest text-black/40 font-bold">Digital</span>
                  <p className="font-serif text-[1.4rem] text-black/80 leading-snug">
                    (310) 361-9280<br />
                    kiratirimacco@gmail.com
                  </p>
                </div>

                {/* Info Item 3 */}
                <div className="flex flex-col gap-2">
                  <span className="font-sans text-[10px] uppercase tracking-widest text-black/40 font-bold">Office Hours</span>
                  <p className="font-serif text-[1.4rem] text-black/80 leading-snug">
                    Weeknights 6-9pm & Weekends
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-16">
              <button className="flex items-center gap-4 group/btn">
                <span className="w-12 h-12 rounded-full border border-black/10 flex items-center justify-center group-hover/btn:bg-black group-hover/btn:text-white transition-all duration-500">
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </span>
                <span className="font-sans text-[11px] uppercase tracking-[0.2em] font-bold text-black group-hover/btn:tracking-[0.3em] transition-all duration-500">Open in Maps</span>
              </button>
            </div>
          </div>

          {/* Right Column - Editorial Form Component */}
          <div 
            className="w-full lg:w-[55%] bg-flora-blue p-10 md:p-14 lg:p-20 rounded-br-[80px] lg:rounded-br-[120px] rounded-tl-[80px] lg:rounded-tl-[0px] shadow-[0_30px_60px_-15px_rgba(103,136,159,0.3)] relative z-20 flex flex-col justify-center"
            data-aos="fade-left"
            data-aos-delay="200"
          >
            {/* Subtle background glow */}
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/5 rounded-full -ml-32 -mb-32 blur-3xl select-none pointer-events-none"></div>

            <div className="mb-14">
              <p className="font-sans text-[11px] text-white/40 tracking-[0.3em] mb-4 uppercase font-extrabold">Inquiry</p>
              <h2 className="font-serif text-[2.5rem] text-white mb-2 leading-tight tracking-tight">Direct Message</h2>
            </div>

            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-y-8 gap-x-12 relative z-10">
              <div className="flex flex-col gap-3 group">
                <label className="font-sans text-[10px] font-bold uppercase tracking-[0.2em] text-white/50 ml-1 group-focus-within:text-white transition-colors">Full Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your Name"
                  className="w-full bg-transparent border-b border-white/20 px-1 py-3 font-sans text-[16px] text-white placeholder:text-white/20 focus:outline-none focus:border-white transition-all duration-300"
                  required
                />
              </div>

              <div className="flex flex-col gap-3 group">
                <label className="font-sans text-[10px] font-bold uppercase tracking-[0.2em] text-white/50 ml-1 group-focus-within:text-white transition-colors">Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="hello@example.com"
                  className="w-full bg-transparent border-b border-white/20 px-1 py-3 font-sans text-[16px] text-white placeholder:text-white/60 focus:outline-none focus:border-white transition-all duration-300"
                  required
                />
              </div>

              <div className="flex flex-col md:col-span-2 gap-3 group mt-4">
                <label className="font-sans text-[10px] font-bold uppercase tracking-[0.2em] text-white/50 ml-1 group-focus-within:text-white transition-colors">Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="How can I support you?"
                  rows={4}
                  className="w-full bg-transparent border-b border-white/20 px-1 py-3 font-sans text-[16px] text-white placeholder:text-white/20 focus:outline-none focus:border-white transition-all duration-300 resize-none min-h-[120px]"
                  required
                ></textarea>
              </div>

              <div className="md:col-span-2 flex items-center gap-4 mt-6">
                <div className="relative flex items-center">
                  <input 
                    type="checkbox" 
                    id="consent" 
                    className="appearance-none w-5 h-5 border border-white/20 rounded-md bg-white/5 checked:bg-white checked:border-transparent transition-all cursor-pointer" 
                    required 
                  />
                  <svg className="absolute w-3.5 h-3.5 text-flora-blue pointer-events-none left-0.5 md:left-[3px] opacity-0 check-icon transition-opacity" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <label htmlFor="consent" className="font-sans text-[12px] text-white/50 cursor-pointer select-none">
                  I consent to the <span className="text-white border-b border-white/20 hover:border-white transition-all">Privacy Policy & Terms</span>
                </label>
              </div>

              <div className="md:col-span-2 pt-10">
                <button
                  type="submit"
                  className="w-full lg:w-max min-w-[280px] bg-transparent border border-white text-white font-sans text-[11px] uppercase tracking-[0.4em] font-extrabold py-6 px-10 rounded-full hover:bg-white hover:text-flora-blue transition-all duration-500 flex items-center justify-center gap-4 group/submit"
                >
                  Send Inquiry
                  <span className="text-[1.2rem] group-hover/submit:translate-x-1.5 transition-transform">✿</span>
                </button>
              </div>
            </form>
          </div>
        </div>

        <style jsx>{`
          input:checked ~ .check-icon {
            opacity: 1;
          }
          input:checked + .check-icon {
            opacity: 1;
          }
          #consent:checked ~ .check-icon {
            opacity: 1;
          }
        `}</style>
      </div>
    </section>
  );
}
