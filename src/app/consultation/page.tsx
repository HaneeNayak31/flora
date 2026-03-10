import Image from "next/image";
import Link from "next/link";
import Testimonials from "@/components/sections/Testimonials";

export default function ConsultationPage() {
  return (
    <main className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative w-full min-h-[85vh] bg-flora-blue text-white overflow-hidden flex flex-col items-center justify-center pt-32 pb-32">
        <div className="z-10 flex flex-col items-center text-center px-4 max-w-4xl mx-auto mt-16">
          <h2 className="text-sm md:text-base tracking-widest uppercase mb-4 font-sans">&nbsp;&nbsp;WORK WITH ME&nbsp;&nbsp;</h2>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif leading-[0.9] tracking-tight mb-8 lowercase">
            individual<br/>consultation
          </h1>
          
          <div className="relative mt-8 md:mt-16 w-64 h-80 md:w-80 md:h-96 rounded-t-full rounded-b-full overflow-hidden border-4 border-flora-blue/20 shadow-xl z-20">
            <Image 
              src="https://images.pexels.com/photos/5408044/pexels-photo-5408044.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Consultation"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>
        <div className="absolute bottom-0 left-0 w-full h-16 bg-white rounded-t-[50%_100%] translate-y-1/2 z-30"></div>
      </section>

      {/* Introduction */}
      <section className="bg-white text-neutral-800 py-32 px-8">
        <div className="max-w-6xl mx-auto flex flex-col items-center text-center">
          <h2 className="text-4xl md:text-6xl font-serif leading-tight mb-16 lowercase">
            ready to level up.
          </h2>
          <div className="flex flex-col md:flex-row gap-8 md:gap-16 max-w-4xl text-left text-lg font-sans text-neutral-600 leading-relaxed mb-16">
            <p className="flex-1">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
            </p>
            <p className="flex-1">
              Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident.
            </p>
          </div>
          <Link href="/contact" className="uppercase font-sans text-xs tracking-widest border border-neutral-800 rounded-full px-8 py-3 bg-neutral-800 text-white hover:bg-neutral-700 transition-colors">
            Book A Call
          </Link>
        </div>
      </section>

      {/* Primary Feature */}
      <section className="bg-flora-beige text-neutral-800 py-32 px-8 md:px-16 overflow-hidden">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-16 md:gap-24">
          <div className="flex-1 order-2 md:order-1 flex flex-col justify-center">
            <h3 className="text-sm font-sans tracking-widest text-neutral-500 mb-4 uppercase">Work With Me</h3>
            <h2 className="text-4xl md:text-5xl font-serif leading-tight mb-8 lowercase">
              I can help you build a sustainable private practice.
            </h2>
            <p className="text-lg font-sans text-neutral-600 mb-8 max-w-md leading-relaxed">
              Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit.
            </p>
          </div>
          <div className="flex-1 order-1 md:order-2 w-full flex justify-center md:justify-end">
            <div className="relative w-72 h-[32rem] rounded-t-full overflow-hidden border-4 border-white shadow-xl">
              <Image 
                src="https://images.pexels.com/photos/5668858/pexels-photo-5668858.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Feature"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Secondary Feature */}
      <section className="bg-white text-neutral-800 py-32 px-8 md:px-16 overflow-hidden">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-16 md:gap-24">
          <div className="flex-1 w-full flex justify-center md:justify-start">
            <div className="relative w-80 h-96 rounded-b-full overflow-hidden shadow-xl">
              <Image 
                src="https://images.pexels.com/photos/7161044/pexels-photo-7161044.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Feature 2"
                fill
                className="object-cover"
              />
            </div>
          </div>
          <div className="flex-1 flex flex-col justify-center">
            <h3 className="text-sm font-sans tracking-widest text-neutral-500 mb-4 uppercase">Let's Grow</h3>
            <h2 className="text-4xl md:text-5xl font-serif leading-tight mb-8 lowercase">
              Scale your impact, not your hours.
            </h2>
            <p className="text-lg font-sans text-neutral-600 mb-8 max-w-md leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. 
            </p>
            <Link href="/contact" className="uppercase font-sans text-xs tracking-widest border border-neutral-800 rounded-full px-8 py-3 w-max hover:bg-neutral-800 hover:text-white transition-colors">
              Get Started
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <Testimonials />

      {/* How It Works */}
      <section className="bg-flora-beige text-neutral-800 py-32 px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-24">
            <h2 className="text-5xl md:text-6xl font-serif leading-tight lowercase">how it works.</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            <div className="relative flex flex-col items-center text-center">
              <div className="absolute -top-16 text-9xl font-serif text-white/50 -z-10 font-bold select-none">01</div>
              <h3 className="text-2xl font-serif mb-4 lowercase">We'll start where you are</h3>
              <p className="text-neutral-600 font-sans leading-relaxed">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.
              </p>
            </div>
            <div className="relative flex flex-col items-center text-center">
              <div className="absolute -top-16 text-9xl font-serif text-white/50 -z-10 font-bold select-none">02</div>
              <h3 className="text-2xl font-serif mb-4 lowercase">We'll make a plan of action</h3>
              <p className="text-neutral-600 font-sans leading-relaxed">
                Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea.
              </p>
            </div>
            <div className="relative flex flex-col items-center text-center">
              <div className="absolute -top-16 text-9xl font-serif text-white/50 -z-10 font-bold select-none">03</div>
              <h3 className="text-2xl font-serif mb-4 lowercase">We'll take it one step at a time</h3>
              <p className="text-neutral-600 font-sans leading-relaxed">
                Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="bg-white text-neutral-800 py-32 px-8">
        <div className="max-w-4xl mx-auto flex flex-col">
          <h2 className="text-4xl md:text-5xl font-serif leading-tight mb-16 text-center lowercase">
            you've got questions.<br/><span className="italic">I've got answers.</span>
          </h2>
          
          <div className="space-y-4 font-sans">
            {['Is this clinical supervision?', 'How do I get started?', 'What are your rates?', 'Will we meet online or in person?', 'How do I know if this is right for me?'].map((q, i) => (
              <div key={i} className="border-t border-neutral-300 py-6 group cursor-pointer hover:bg-neutral-50 px-4 transition-colors">
                <div className="flex justify-between items-center">
                  <h4 className="text-xl text-neutral-700">{q}</h4>
                  <span className="text-2xl text-neutral-400 font-light">+</span>
                </div>
              </div>
            ))}
            <div className="border-t border-neutral-300"></div>
          </div>
        </div>
      </section>
    </main>
  );
}
