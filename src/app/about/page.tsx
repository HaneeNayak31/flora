import Image from "next/image";
import Link from "next/link";
import MarqueeBanner from "@/components/sections/MarqueeBanner";

export default function AboutPage() {
  return (
    <main className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative w-full min-h-[70vh] bg-flora-blue text-white overflow-hidden flex flex-col items-center justify-center pt-32 pb-20">
        <div className="absolute inset-0 bg-flora-blue/90 z-0 border-b-8 border-flora-beige rounded-b-[50%_20%]"></div>
        
        <div className="z-10 flex flex-col items-center text-center px-4 max-w-4xl mx-auto mt-8">
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-serif leading-[0.9] tracking-tight mb-6 uppercase">
            ABOUT
          </h1>
          <div className="flex flex-col items-center justify-center gap-2 mb-12">
            <span className="font-serif italic text-2xl lowercase">della flora</span>
            <span className="font-sans uppercase tracking-widest text-xs">business strategist</span>
          </div>
          
          <div className="relative w-48 h-48 md:w-56 md:h-56 rounded-full overflow-hidden border-2 border-white/20 shadow-xl z-20">
            <Image 
              src="https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=600"
              alt="Della Flora"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>
      </section>

      {/* Manifesto Section */}
      <section className="bg-white text-neutral-800 py-32 px-8 flex flex-col items-center text-center">
        <div className="max-w-3xl mx-auto flex flex-col items-center">
          <Link href="/consultation" className="uppercase font-sans text-xs tracking-widest border border-neutral-800 rounded-full px-8 py-3 hover:bg-neutral-800 hover:text-white transition-colors mb-16">
            Book A Call
          </Link>
          
          <h2 className="text-4xl md:text-6xl font-serif leading-tight mb-12 lowercase">
            business <em className="italic font-light">strategy</em> that doesn't feel <em className="italic font-light">gross.</em>
          </h2>
          
          <p className="text-lg font-sans text-neutral-600 mb-6 leading-relaxed max-w-xl">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud.
          </p>
          <p className="text-lg font-sans text-neutral-600 leading-relaxed max-w-xl">
            Exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore.
          </p>
        </div>
      </section>

      {/* My Story Section */}
      <section className="bg-flora-beige text-neutral-800 py-32 px-8 md:px-16">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-16 md:gap-24">
          <div className="flex-1 w-full flex justify-center md:justify-end">
            <div className="relative w-72 h-[32rem] rounded-t-full rounded-b-full overflow-hidden border-4 border-white shadow-xl">
              <Image 
                src="https://images.pexels.com/photos/4503273/pexels-photo-4503273.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="My Story"
                fill
                className="object-cover"
              />
            </div>
          </div>
          <div className="flex-1 flex flex-col justify-center">
            <h2 className="text-5xl md:text-7xl font-serif leading-tight mb-12 lowercase">
              my <em className="italic font-light">story.</em>
            </h2>
            <div className="space-y-6 text-lg font-sans text-neutral-600 max-w-md leading-relaxed">
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
              </p>
              <p>
                Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit.
              </p>
              <p>
                Voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Accordion / Qualifications Section */}
      <section className="bg-white text-neutral-800 py-32 px-8 md:px-16">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24">
          {/* Qualifications Column */}
          <div>
            <h3 className="text-sm font-sans tracking-widest text-neutral-500 mb-8 uppercase">Qualifications</h3>
            <div className="space-y-4">
              <div className="border-t border-neutral-300 py-6 group cursor-pointer">
                <div className="flex justify-between items-center">
                  <h4 className="font-serif text-2xl uppercase">Licenses</h4>
                  <span className="text-2xl text-neutral-400 font-light group-hover:text-neutral-800">+</span>
                </div>
              </div>
              <div className="border-t border-neutral-300 py-6 group cursor-pointer">
                <div className="flex justify-between items-center">
                  <h4 className="font-serif text-2xl uppercase">Credentials</h4>
                  <span className="text-2xl text-neutral-400 font-light group-hover:text-neutral-800">+</span>
                </div>
              </div>
              <div className="border-t border-b border-neutral-300 py-6 group cursor-pointer">
                <div className="flex justify-between items-center">
                  <h4 className="font-serif text-2xl uppercase">Certifications</h4>
                  <span className="text-2xl text-neutral-400 font-light group-hover:text-neutral-800">+</span>
                </div>
              </div>
            </div>
          </div>

          {/* Work With Me Column */}
          <div>
            <h3 className="text-sm font-sans tracking-widest text-neutral-500 mb-8 uppercase">Work with me</h3>
            <div className="space-y-4">
              <div className="border-t border-neutral-300 py-6 group cursor-pointer">
                <div className="flex justify-between items-center">
                  <h4 className="font-serif text-2xl uppercase">Individual Consultation</h4>
                  <span className="text-2xl text-neutral-400 font-light group-hover:text-neutral-800">+</span>
                </div>
              </div>
              <div className="border-t border-neutral-300 py-6 group cursor-pointer">
                <div className="flex justify-between items-center">
                  <h4 className="font-serif text-2xl uppercase">Monthly Membership</h4>
                  <span className="text-2xl text-neutral-400 font-light group-hover:text-neutral-800">+</span>
                </div>
              </div>
              <div className="border-t border-b border-neutral-300 py-6 group cursor-pointer">
                <div className="flex justify-between items-center">
                  <h4 className="font-serif text-2xl uppercase">Free Weekly Newsletter</h4>
                  <span className="text-2xl text-neutral-400 font-light group-hover:text-neutral-800">+</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Marquee */}
      <MarqueeBanner />
    </main>
  );
}
