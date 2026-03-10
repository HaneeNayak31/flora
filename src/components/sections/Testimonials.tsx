"use client";

import React from "react";

const testimonials = [
  {
    initials: "I. H.",
    text: "Kira Tirimacco takes the time to listen and focus on solutions. I value their guidance and dedication.",
    stars: 5,
  },
  {
    initials: "J. B.",
    text: "From the start, Kira Tirimacco created a comfortable and welcoming environment. It made it easy to address challenges and grow.",
    stars: 5,
  },
  {
    initials: "S. H.",
    text: "Kira Tirimacco stands out for their commitment and genuine care. I'd recommend them to anyone seeking meaningful support.",
    stars: 5,
  },
  {
    initials: "H. R.",
    text: "Working with Kira Tirimacco was smooth, professional, and insightful. An excellent experience all around.",
    stars: 5,
  },
  {
    initials: "M. L.",
    text: "The sessions have been transformative. I feel more empowered and clear about my path than ever before.",
    stars: 5,
  },
  {
    initials: "A. K.",
    text: "Extremely professional and compassionate. The environment is safe and truly conducive to growth.",
    stars: 5,
  },
];

export default function Testimonials() {
  return (
    <section className="bg-white py-24 md:py-32 overflow-hidden border-b border-flora-blue/5">
      <div 
        className="relative z-10 max-w-[1500px] mx-auto px-6 mb-16 text-center"
        data-aos="fade-up"
      >
        <h2 className="font-serif text-4xl md:text-5xl text-black">Testimonials</h2>
      </div>

      <div className="relative w-full">
        {/* Marquee Container */}
        <div className="flex w-full overflow-hidden group">
          {/* First set of testimonials */}
          <div className="flex animate-marquee-reverse hover:[animation-play-state:paused] transition-all duration-300">
            {[...testimonials, ...testimonials].map((item, index) => (
              <div
                key={index}
                className="flex-shrink-0 w-[300px] md:w-[380px] px-4"
              >
                <div className="bg-white p-8 md:p-10 rounded-[24px] border border-2 border-flora-blue shadow-[0_15px_45px_-10px_rgba(0,0,0,0.06)] border border-neutral-50 h-full flex flex-col justify-between">
                  <div>
                    <div className="flex flex-col mb-6">
                      <span className="font-serif text-[1.4rem] text-black mb-1">{item.initials}</span>
                      <span className="font-sans text-[10px] uppercase tracking-widest text-black/40 font-bold">Happy Client</span>
                    </div>

                    <div className="flex items-center gap-2 mb-6">
                      <span className="text-orange-400">☞</span>
                      <p className="font-sans italic text-[12px] text-black/30">Tap & Hold to Stop</p>
                    </div>

                    <p className="font-sans text-[15px] leading-relaxed text-black/60 mb-8 italic">
                      {item.text}
                    </p>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="flex items-center justify-center w-6 h-6 rounded-full bg-white shadow-sm border border-neutral-100 flex-shrink-0">
                      <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
                        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-1 .67-2.28 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
                        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.66l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                      </svg>
                    </div>
                    <div className="flex gap-0.5 text-yellow-400">
                      {[...Array(item.stars)].map((_, i) => (
                        <svg key={i} className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        .animate-marquee-reverse {
          display: flex;
          animation: marquee-reverse 40s linear infinite;
        }

        @keyframes marquee-reverse {
          0% {
            transform: translateX(-50%);
          }
          100% {
            transform: translateX(0);
          }
        }
      `}</style>
    </section>
  );
}
