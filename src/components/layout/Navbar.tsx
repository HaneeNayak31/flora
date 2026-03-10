"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";

export default function Navbar() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Close menu on path change
  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  // Prevent scrolling when mobile menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMenuOpen]);

  const navLinks = [
    { name: "HOME", href: "/" },
    { name: "ABOUT", href: "/about" },
    { name: "CONSULTATION", href: "/consultation" },
    { name: "MEMBERSHIP", href: "/membership" },
    { name: "BLOG", href: "/blog" }
  ];

  return (
    <>
      <header className={`absolute top-0 w-full z-50 flex items-center justify-between px-9 md:px-15 py-11.5 font-aileron text-[13.4px] tracking-[0.14em] font-medium leading-none select-none transition-colors duration-300 ${isMenuOpen ? 'text-[#171717]' : 'text-white'}`}>
        
        {/* Left Menu / Logo */}
        <div className="flex flex-1 items-center justify-start z-50">
          <Link href="/" className="hover:opacity-80 transition-opacity inline-block animate-slide-in opacity-0" style={{ animationDelay: '0s' }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img 
              src="https://images.squarespace-cdn.com/content/v1/6410c406068e884b306dfd98/75f82443-0b5b-489d-8302-54788be40448/template8-logo-01.png?format=1500w" 
              alt="Flora | DEMO" 
              className={`w-[50px] h-[50px] block object-fill transition-all duration-300 ${isMenuOpen ? 'invert' : ''}`}
            />
          </Link>
        </div>
        
        {/* Center Nav */}
        <nav className="hidden lg:flex flex-1 items-center justify-center flex-wrap gap-x-3 lg:gap-x-5.5 gap-y-2 lg:gap-y-3 header-nav-list">
          {navLinks.map((link, i) => {
            const isActive = pathname === link.href;
            return (
              <div 
                key={link.name}
                className={`header-nav-item header-nav-item--collection flex ${isActive ? 'header-nav-item--active' : ''} ${link.href === '/' ? 'header-nav-item--homepage' : ''}`}
              >
                <Link 
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`hover:opacity-70 transition-all pt-[2px] pb-[4px] border-b text-[12.8px] tracking-tight animate-slide-in opacity-0 ${
                    isActive ? (isMenuOpen ? 'border-[#171717]' : 'border-white') : 'border-transparent'
                  }`}
                  style={{ 
                    transitionTimingFunction: 'ease', 
                    transitionDuration: '0.8s', 
                    animationDelay: `${0.0169014 + i * 0.0084507}s` 
                  }}
                >
                  {link.name}
                </Link>
              </div>
            );
          })}
        </nav>

        {/* Right Icons & Button */}
        <div className="flex flex-1 items-center justify-end gap-5 z-50">
          <div className="hidden lg:flex items-center gap-5">
            <a href="http://instagram.com/holdspacecreative" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="hover:opacity-70 transition-opacity animate-slide-in opacity-0" style={{ animationDelay: '0.6s' }}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
              </svg>
            </a>
            <a href="http://facebook.com/holdspacecreative" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="hover:opacity-70 transition-opacity animate-slide-in opacity-0" style={{ animationDelay: '0.7s' }}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
              </svg>
            </a>
          </div>
          
          <Link 
            href="/contact" 
            className={`hidden lg:inline-block border border-2 rounded-full px-7 py-[15px] transition-colors duration-300 ml-1 whitespace-nowrap tracking-tight animate-slide-in opacity-0 text-[15px] ${
              isMenuOpen 
                ? 'border-[#171717] hover:bg-[#171717] hover:text-[#F0F0F0]' 
                : 'border-white hover:bg-white hover:text-neutral-900'
            }`}
            style={{ animationDelay: '0.8s' }}
          >
            BOOK A CALL
          </Link>

          {/* Burger */}
          <button 
            className="lg:hidden flex flex-col justify-center items-center w-8 h-8 gap-[6px] ml-2 group animate-slide-in opacity-0" 
            aria-label="Toggle Menu"
            style={{ animationDelay: '0.9s' }}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <div className={`w-[22px] h-[2px] transition-all duration-300 ${
              isMenuOpen 
                ? 'bg-[#171717] rotate-45 translate-y-[4px]' 
                : 'bg-white group-hover:opacity-70'
            }`}></div>
            <div className={`w-[22px] h-[2px] transition-all duration-300 ${
              isMenuOpen 
                ? 'bg-[#171717] -rotate-45 -translate-y-[4px]' 
                : 'bg-white group-hover:opacity-70'
            }`}></div>
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div 
        className={`fixed inset-0 z-40 bg-[#F0F0F0] transition-opacity duration-500 pt-[122px] flex flex-col ${
          isMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="flex-1 flex flex-col items-center w-full px-9 pb-10 overflow-y-auto">
          <nav className="flex flex-col items-center gap-6 mt-10 text-[#171717] font-aileron text-[5px] tracking-[0.05em] w-full max-w-[300px]">
            {navLinks.map((link, i) => (
              <Link 
                key={link.name} 
                href={link.href}
                className={`transition-all duration-500 transform w-full text-center hover:opacity-70 ${
                  isMenuOpen ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
                }`}
                style={{ transitionDelay: isMenuOpen ? `${0.1 + i * 0.1}s` : '0s' }}
              >
                {link.name}
              </Link>
            ))}
          </nav>
          
          <div 
            className={`mt-12 flex gap-6 text-[#171717] transition-all duration-500 transform ${
              isMenuOpen ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
            }`}
            style={{ transitionDelay: isMenuOpen ? `${0.1 + navLinks.length * 0.1}s` : '0s' }}
          >
            <a href="http://instagram.com/holdspacecreative" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="hover:opacity-70 transition-opacity">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
              </svg>
            </a>
            <a href="http://facebook.com/holdspacecreative" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="hover:opacity-70 transition-opacity">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
              </svg>
            </a>
          </div>

          <div 
            className={`mt-10 transition-all duration-500 transform ${
              isMenuOpen ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
            }`}
            style={{ transitionDelay: isMenuOpen ? `${0.1 + (navLinks.length + 1) * 0.1}s` : '0s' }}
          >
            <Link 
              href="/contact" 
              className="inline-block border border-2 border-[#171717] text-[#171717] rounded-full px-10 py-[15px] hover:bg-[#171717] hover:text-[#F0F0F0] transition-colors duration-300 font-aileron text-[14px] tracking-[0.14em]"
            >
              BOOK A CALL
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
