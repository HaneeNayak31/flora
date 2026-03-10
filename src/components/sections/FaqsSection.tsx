"use client";

import { useState } from "react";

export default function FaqsSection() {
  const [openItems, setOpenItems] = useState<number[]>([]);

  const toggleItem = (index: number) => {
    if (openItems.includes(index)) {
      setOpenItems(openItems.filter((i) => i !== index));
    } else {
      setOpenItems([...openItems, index]);
    }
  };

  const accordionItems = [
    {
      title: "HOW DO I GET STARTED?",
      content:
        "You can begin by booking a free discovery call through my contact page. We'll discuss your goals and see if we're a good fit for each other.",
      linkText: "BOOK A CALL",
      linkUrl: "/contact",
    },
    {
      title: "WHAT ARE YOUR CONSULTING RATES?",
      content:
        "Strategy sessions start at $500, while monthly memberships offer a more accessible entry point for newer practitioners.",
      linkText: "LEARN MORE",
      linkUrl: "/membership",
    },
    {
      title: "DO YOU OFFER CUSTOM PACKAGES?",
      content:
        "Absolutely. Every practice is unique, and I'm happy to tailor a consulting package specifically to your growth needs and budget.",
      linkText: "GET IN TOUCH",
      linkUrl: "/contact",
    },
  ];

  return (
    <section
      className="relative z-10 w-full min-h-[900px] lg:min-h-[1100px] bg-flora-blue text-white flex flex-col pt-4 overflow-hidden bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: `url('https://images.squarespace-cdn.com/content/v1/6410c406068e884b306dfd98/0c6f00eb-5303-437a-9c66-90b0f0e38188/pexels-spring-toan-9069534.jpg')`,
        clipPath: "ellipse(100% 90% at 50% 0%)",
        marginBottom: "-6vw",
        paddingBottom: "8vw",
      }}
    >
      <div className="absolute inset-0 bg-black/15 mix-blend-multiply z-0"></div>

      {/* Marquee Header */}
      <div className="relative z-20 w-full overflow-hidden whitespace-nowrap pb-4 border-transparent flex">
        <div className="animate-marquee-fast flex font-serif tracking-normal text-white text-[1.4rem] md:text-[1.8rem]">
          {Array.from({ length: 10 }).map((_, index) => (
            <span key={index} className="mx-6 sm:mx-10 whitespace-nowrap flex items-center">
              questions & answers
              <span className="text-white ml-12 sm:ml-20 text-[1.5rem]">✿</span>
            </span>
          ))}
        </div>
        {/* Duplicate for seamless looping */}
        <div className="animate-marquee-fast flex font-serif tracking-normal text-white text-[2rem] md:text-[2.2rem]">
          {Array.from({ length: 10 }).map((_, index) => (
            <span key={`dup-${index}`} className="mx-6 sm:mx-10 whitespace-nowrap flex items-center">
              questions & answers
              <span className="text-white ml-12 sm:ml-20 text-[1.5rem]">✿</span>
            </span>
          ))}
        </div>
      </div>

      <div className="relative z-20 w-full max-w-[1400px] mx-auto flex flex-col lg:flex-row px-8 sm:px-12 md:px-16 lg:px-24 pt-10 lg:pt-18 pb-32 lg:pb-[250px] gap-16 lg:gap-8 justify-between">
        {/* Left Column */}
        <div 
          className="w-full lg:w-[60%] flex flex-col"
          data-aos="fade-right"
        >
          <h2 className="font-serif text-[2.5rem] md:text-[2.5rem] lg:text-[3.7rem] leading-[0.95] text-white tracking-tight mb-8">
            Your questions, <em className="italic font-light">answered.</em>
          </h2>

          <p className="font-sans text-[15px] md:text-[15px] leading-[1.8] text-white font-medium max-w-[500px]">
            Common questions about working together, consulting rates, and what to expect during our sessions.
          </p>
        </div>

        {/* Right Column - Accordion */}
        <div 
          className="w-full lg:w-[49%] xl:w-[38%] flex flex-col justify-center pt-8 md:pt-15 lg:pt-30 mt-10 pb-20"
          data-aos="fade-left"
          data-aos-delay="200"
        >
          <div className="w-full sm:w-[85%] md:w-[75%] lg:w-[100%] xl:max-w-[500px] 2xl:max-w-[550px] border-t-2 border-white/80 md:mt-20 lg:mt-20 ">
            {accordionItems.map((item, index) => {
              const isOpen = openItems.includes(index);
              return (
                <div
                  key={index}
                  className="w-full border-b-3 border-white/80 group"
                >
                  <button
                    onClick={() => toggleItem(index)}
                    className="w-full flex items-center justify-start text-left py-4 px-0 transition-opacity hover:opacity-80"
                  >
                    <div className="mr-6 flex-shrink-0 relative w-5 h-5 flex items-center justify-center">
                      {/* Plus / Minus Icon */}
                      <span className="absolute w-full h-[2px] bg-white transition-transform duration-300"></span>
                      <span
                        className={`absolute w-[2px] h-full bg-white transition-transform duration-300 ${
                          isOpen ? "rotate-90 scale-y-0" : "rotate-0 scale-y-100"
                        }`}
                      ></span>
                    </div>
                    <span className="font-sans text-[15px] md:text-[20px] text-white uppercase tracking-normal font-normal">
                      {item.title}
                    </span>
                  </button>
                  <div
                    className={`overflow-hidden transition-all duration-500 ease-in-out ${
                      isOpen ? "max-h-[300px] mb-6 opacity-100" : "max-h-0 opacity-0"
                    }`}
                  >
                    <p className="font-sans text-[15px] md:text-[16px] leading-[1.8] text-white mb-4 pr-4">
                      {item.content}
                    </p>
                    <a
                      href={item.linkUrl}
                      className="font-sans text-[13px] uppercase tracking-wider text-white underline underline-offset-4 decoration-1 hover:opacity-70 transition-opacity"
                    >
                      {item.linkText}
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes marquee-fast {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-marquee-fast {
          animation: marquee-fast 15s linear infinite;
        }
      `}</style>
    </section>
  );
}
