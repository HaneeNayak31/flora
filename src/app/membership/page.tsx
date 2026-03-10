import Image from "next/image";
import Link from "next/link";
import Testimonials from "@/components/sections/Testimonials";

export default function MembershipPage() {
  return (
    <main className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative w-full min-h-[60vh] bg-flora-blue text-white overflow-hidden flex flex-col items-center justify-center pt-32 pb-24">
        <div className="z-10 flex flex-col items-center text-center px-4 max-w-4xl mx-auto mt-8">
          <h2 className="text-sm md:text-base tracking-widest uppercase mb-4 font-sans">&nbsp;&nbsp;THE INNER CIRCLE&nbsp;&nbsp;</h2>
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-serif leading-[0.9] tracking-tight mb-8 lowercase">
            membership
          </h1>
          <p className="text-xl font-sans max-w-2xl text-flora-beige/90 lowercase">
            a community for therapists who want more out of their practice.
          </p>
        </div>
        <div className="absolute bottom-0 left-0 w-full h-16 bg-flora-beige rounded-t-[50%_100%] translate-y-1/2 z-30"></div>
      </section>

      {/* Community Focus */}
      <section className="bg-flora-beige text-neutral-800 py-32 px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-6xl font-serif leading-tight mb-12 lowercase">
            private practice <em className="italic font-light">support</em>
          </h2>
          <p className="text-lg font-sans text-neutral-600 leading-relaxed mb-8">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
          </p>
          <p className="text-2xl font-serif italic text-flora-blue mt-12 lowercase">
            costing less than a single therapy session.
          </p>
        </div>
      </section>

      {/* What's Included Grid */}
      <section className="bg-white text-neutral-800 py-32 px-8 md:px-16">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-serif text-center mb-16 lowercase">what's included</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {[
              { title: "Private Practice Support", desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit." },
              { title: "Expert Guest Speakers", desc: "Sed do eiusmod tempor incididunt ut labore et dolore." },
              { title: "Digital Library", desc: "Ut enim ad minim veniam, quis nostrud exercitation." },
              { title: "Monthly Q&A", desc: "Duis aute irure dolor in reprehenderit in voluptate." }
            ].map((item, i) => (
              <div key={i} className="flex flex-col md:flex-row gap-6 items-start bg-neutral-50 p-8 rounded-lg border border-neutral-100 shadow-sm">
                <div className="w-16 h-16 bg-flora-blue/10 rounded-full flex items-center justify-center shrink-0">
                  <div className="w-8 h-8 rounded-full bg-flora-blue"></div>
                </div>
                <div>
                  <h3 className="text-2xl font-serif mb-3 text-neutral-800">{item.title}</h3>
                  <p className="font-sans text-neutral-600 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Topics We Cover */}
      <section className="bg-flora-blue text-white py-32 px-8 md:px-16">
        <div className="max-w-6xl mx-auto">
          <div className="mb-16 text-center">
             <h2 className="text-sm tracking-widest uppercase mb-4 font-sans text-flora-beige">CURRICULUM</h2>
             <h2 className="text-4xl md:text-5xl font-serif leading-tight lowercase text-white">topics we cover</h2>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-8">
            {['Ethics', 'Legal', 'Money', 'Marketing', 'Systems', 'Self-Care'].map((topic, i) => (
              <div key={i} className="bg-white/5 border border-white/20 p-8 rounded-xl flex items-center justify-center text-center aspect-square md:aspect-auto md:h-48 hover:bg-white/10 transition-colors">
                <h3 className="text-2xl font-serif lowercase italic tracking-wide">{topic}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <Testimonials />

      {/* Pricing Tiers */}
      <section className="bg-white text-neutral-800 py-32 px-8">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-serif lowercase mb-6">join the inner circle</h2>
            <div className="flex justify-center items-center gap-4 font-sans text-sm">
              <span className="font-bold">Monthly</span>
              <div className="w-12 h-6 bg-flora-blue rounded-full relative cursor-pointer">
                <div className="w-4 h-4 bg-white rounded-full absolute left-1 top-1"></div>
              </div>
              <span className="text-neutral-500">Yearly</span>
            </div>
          </div>
          
          <div className="flex flex-col md:flex-row gap-8 justify-center items-stretch max-w-4xl mx-auto">
            {/* Monthly Card */}
            <div className="flex-1 border-2 border-neutral-200 rounded-2xl p-10 flex flex-col items-center text-center hover:border-flora-blue transition-colors bg-white shadow-xl">
              <h3 className="text-2xl font-serif lowercase italic mb-2">Monthly</h3>
              <div className="text-6xl font-serif mb-6">$44</div>
              <p className="text-neutral-500 font-sans mb-8">per month</p>
              <ul className="text-left font-sans text-neutral-600 space-y-4 mb-10 w-full px-4">
                <li className="flex items-center gap-3">✓ <span className="text-sm">Access to all community features</span></li>
                <li className="flex items-center gap-3">✓ <span className="text-sm">Monthly live Q&A sessions</span></li>
                <li className="flex items-center gap-3">✓ <span className="text-sm">Full digital library access</span></li>
              </ul>
              <Link href="/contact" className="uppercase font-sans text-xs tracking-widest border border-neutral-800 rounded-full px-8 py-4 w-full cursor-pointer hover:bg-neutral-800 hover:text-white transition-colors mt-auto">
                Sign Up Now
              </Link>
            </div>
            
             {/* Yearly Card */}
             <div className="flex-1 border-2 border-flora-blue rounded-2xl p-10 flex flex-col items-center text-center bg-flora-beige/30 shadow-xl relative">
              <div className="absolute -top-4 bg-flora-blue text-white text-xs font-sans tracking-widest uppercase px-4 py-1 rounded-full">Best Value</div>
              <h3 className="text-2xl font-serif lowercase italic mb-2">Yearly</h3>
              <div className="text-6xl font-serif mb-6">$528</div>
              <p className="text-neutral-500 font-sans mb-8">per year (save $200)</p>
              <ul className="text-left font-sans text-neutral-600 space-y-4 mb-10 w-full px-4">
                <li className="flex items-center gap-3">✓ <span className="text-sm">Access to all community features</span></li>
                <li className="flex items-center gap-3">✓ <span className="text-sm">Monthly live Q&A sessions</span></li>
                <li className="flex items-center gap-3">✓ <span className="text-sm">Full digital library access</span></li>
                <li className="flex items-center gap-3">✓ <span className="text-sm hover:underline">1-on-1 strategy call included</span></li>
              </ul>
              <Link href="/contact" className="uppercase font-sans text-xs tracking-widest border border-flora-blue bg-flora-blue text-white rounded-full px-8 py-4 w-full cursor-pointer hover:bg-flora-blue/90 transition-colors mt-auto">
                Sign Up Now
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Ticker */}
      <div className="w-full bg-flora-blue text-white py-4 overflow-hidden whitespace-nowrap overflow-x-hidden flex border-t border-white/20">
        <div className="animate-marquee flex gap-8 tracking-widest font-sans uppercase text-sm">
          <span>WE'RE STRONGER TOGETHER ✿</span>
          <span>WE'RE STRONGER TOGETHER ✿</span>
          <span>WE'RE STRONGER TOGETHER ✿</span>
          <span>WE'RE STRONGER TOGETHER ✿</span>
          <span>WE'RE STRONGER TOGETHER ✿</span>
          <span>WE'RE STRONGER TOGETHER ✿</span>
        </div>
      </div>
    </main>
  );
}
