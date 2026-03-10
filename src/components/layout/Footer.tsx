"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("translate-y-0", "opacity-100");
            entry.target.classList.remove("translate-y-10", "opacity-0");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px" }
    );

    if (footerRef.current) {
      const elements = footerRef.current.querySelectorAll(".animate-slide-up");
      elements.forEach((el) => observer.observe(el));
    }

    return () => observer.disconnect();
  }, []);

  return (
    <footer 
      ref={footerRef}
      className="bg-white relative px-16 md:px-32 lg:px-40 text-[#1a1a1a] overflow-hidden flex items-center"
      style={{
        minHeight: '43vh',
        paddingTop: '4.3vmax',
        paddingBottom: '4.3vmax'
      }}
    >
      <div className="max-w-[1500px] mx-auto w-full">
        
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-y-12 gap-x-6 md:gap-x-12">
          
          {/* Left Column (Brand & Tagline) */}
          <div className="md:col-span-5 flex flex-col items-start pt-2 animate-slide-up opacity-0 translate-y-10 transition-all duration-[800ms] ease-out" style={{ transitionDelay: '480ms' }}>
            <Link href="/" className="font-serif italic text-4xl md:text-[3rem] leading-none mb-6 font-light hover:opacity-75 transition-opacity duration-500 underline underline-offset-[6px] decoration-1 decoration-black">
              Della Flora
            </Link>
            <p className="font-sans text-[15px] md:text-base leading-relaxed max-w-[350px] mb-10 text-black">
              Therapist, consultant, dog mom, and lover of all things botanical.
            </p>
            
            {/* Social Icons */}
            <div className="flex items-center gap-4">
              <a href="http://instagram.com/holdspacecreative" target="_blank" rel="noopener noreferrer" className="w-[28px] h-[28px] rounded-full bg-[#cbd3dc] text-white flex items-center justify-center hover:opacity-80 transition-opacity duration-300">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                </svg>
              </a>
              <a href="http://facebook.com/holdspacecreative" target="_blank" rel="noopener noreferrer" className="w-[28px] h-[28px] rounded-full bg-[#cbd3dc] text-white flex items-center justify-center hover:opacity-80 transition-opacity duration-300">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Empty spacer column for layout padding */}
          <div className="hidden md:block md:col-span-3"></div>

          {/* Links Column 1 */}
          <div className="md:col-span-2 flex flex-col gap-4 items-start md:items-start pt-6 mr-10 animate-slide-up opacity-0 translate-y-10 transition-all duration-[800ms] ease-out" style={{ transitionDelay: '515ms' }}>
            <Link href="/about" className="font-serif italic text-2xl font-light hover:opacity-60 transition-opacity duration-300 underline underline-offset-[5px] decoration-1 decoration-black">
              about
            </Link>
            <Link href="/consultation" className="font-serif italic text-2xl font-light hover:opacity-60 transition-opacity duration-300 underline underline-offset-[5px] decoration-1 decoration-black">
              consultation
            </Link>
            <Link href="/membership" className="font-serif italic text-2xl font-light hover:opacity-60 transition-opacity duration-300 underline underline-offset-[5px] decoration-1 decoration-black">
              membership
            </Link>
          </div>

          {/* Links Column 2 */}
          <div className="md:col-span-2 flex flex-col gap-4 items-start md:items-start pt-6 animate-slide-up opacity-0 translate-y-10 transition-all duration-[800ms] ease-out" style={{ transitionDelay: '549ms' }}>
            <Link href="/blog" className="font-serif italic text-2xl font-light hover:opacity-60 transition-opacity duration-300 underline underline-offset-[5px] decoration-1 decoration-black">
              blog
            </Link>
            <Link href="/contact#newsletter" className="font-serif italic text-2xl font-light hover:opacity-60 transition-opacity duration-300 underline underline-offset-[5px] decoration-1 decoration-black">
              newsletter
            </Link>
            <Link href="/contact" className="font-serif italic text-2xl font-light hover:opacity-60 transition-opacity duration-300 underline underline-offset-[5px] decoration-1 decoration-black">
              contact
            </Link>
          </div>
          
        </div>

        {/* Bottom Row - Copyright */}
        <div className="mt-6 border-t border-transparent text-[14px] md:text-[14px] tracking-normal leading-[1.6] font-sans text-[#1a1a1a] font-normal animate-slide-up opacity-0 translate-y-10 transition-all duration-[800ms] ease-out" style={{ transitionDelay: '583ms' }}>
          <p>
            © 2023 Your Business Name | <Link href="/privacy-policy" className="hover:opacity-60 transition-opacity underline underline-offset-[5px] decoration-black">Policies</Link><br/>
            Website Template: <a href="https://www.holdspacecreative.com" target="_blank" rel="noopener noreferrer" className="hover:opacity-60 transition-opacity underline underline-offset-[5px] decoration-black">Hold Space Creative</a> | Photos: <a href="https://www.pexels.com/@spring-toan-323886/" target="_blank" rel="noopener noreferrer" className="hover:opacity-60 transition-opacity underline underline-offset-[5px] decoration-black">Spring Toan</a>
          </p>
        </div>
        
      </div>
    </footer>
  );
}
