"use client";
import { useState } from "react";
import Image from "next/image";

const services = [
  {
    title: "1:1 Strategy Consulting",
    description: "Personalized deep dives into your business model, identifying growth levers and creating actionable steps right away. We cover everything from branding to operations.",
    price: "Starts at $500",
  },
  {
    title: "Monthly Membership Collective",
    description: "Join a community of like-minded creative entrepreneurs. Get weekly strategy calls, access to resources, and networking opportunities.",
    price: "$99 / month",
  },
  {
    title: "Free Weekly Strategy Newsletter",
    description: "Receive proven strategies and mindset shifts to grow your creative business delivered straight to your inbox.",
    price: "Free forever",
  }
];

export default function Services() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="consultation" className="bg-white text-neutral-800 py-32 px-8 flex flex-col md:flex-row gap-16 md:gap-32 items-center justify-center relative">
      <div className="lg:w-1/3 flex flex-col justify-center">
        <h2 className="text-4xl md:text-5xl font-serif italic leading-tight mb-8">
          ways we can <span className="not-italic">work together</span>.
        </h2>
        <div className="w-full flex justify-start pl-8 mb-8 md:mb-0">
          <div className="relative w-48 h-64 md:w-56 md:h-72 rounded-t-full rounded-b-full overflow-hidden border-2 border-flora-blue shadow-lg hover:scale-105 transition-transform duration-700 -rotate-6">
            <Image 
              src="https://images.pexels.com/photos/5676744/pexels-photo-5676744.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Collaboration"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>

      <div className="lg:w-1/2 w-full flex flex-col border-t border-neutral-300">
        {services.map((service, index) => (
          <div key={index} className="border-b border-neutral-300">
            <button 
              className="w-full text-left py-8 flex justify-between items-center group transition-colors hover:bg-neutral-50"
              onClick={() => setOpenIndex(index === openIndex ? null : index)}
            >
              <span className={`text-xl font-serif italic transition-colors ${index === openIndex ? 'text-flora-blue' : 'text-neutral-800'}`}>
                {service.title}
              </span>
              <span className={`text-2xl transition-transform duration-300 ${index === openIndex ? 'rotate-45 text-flora-blue' : 'text-neutral-500'}`}>
                +
              </span>
            </button>
            <div 
              className={`overflow-hidden transition-all duration-500 font-sans text-neutral-600 ${
                index === openIndex ? "max-h-96 opacity-100 pb-8" : "max-h-0 opacity-0"
              }`}
            >
              <p className="max-w-md leading-relaxed mb-4">{service.description}</p>
              <p className="font-medium tracking-wide text-xs uppercase text-neutral-800">{service.price}</p>
            </div>
          </div>
        ))}
        
        <div className="mt-12 text-center md:text-left">
          <a href="#contact" className="inline-block uppercase font-sans text-xs tracking-widest border border-neutral-800 rounded-full px-10 py-4 hover:bg-neutral-800 hover:text-white transition-colors duration-300">
            Book a call
          </a>
        </div>
      </div>
    </section>
  );
}
