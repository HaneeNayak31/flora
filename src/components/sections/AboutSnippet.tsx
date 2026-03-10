import Image from "next/image";

export default function AboutSnippet() {
  return (
    <section id="about" className="relative bg-flora-beige text-neutral-800 py-32 px-8 md:px-16 overflow-hidden">
      <div className="max-w-6xl mx-auto flex flex-col gap-32">
        {/* Section 01 */}
        <div className="flex flex-col md:flex-row items-center gap-12 md:gap-24">
          <div className="flex-1 order-2 md:order-1 flex flex-col justify-center">
            <h3 className="text-sm font-sans tracking-widest text-neutral-500 mb-4">01.</h3>
            <h2 className="text-4xl md:text-5xl font-serif leading-tight mb-8">
              make a <span className="italic">bigger impact</span>
            </h2>
            <p className="text-lg font-sans text-neutral-600 mb-8 max-w-md leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
            </p>
            <a href="#about" className="uppercase font-sans text-xs tracking-widest border-b border-neutral-800 pb-1 self-start hover:text-neutral-500 hover:border-neutral-500 transition-colors">
              Read My Story ↓
            </a>
          </div>
          <div className="flex-1 order-1 md:order-2 w-full flex justify-center md:justify-end">
            <div className="relative w-64 h-80 rounded-t-full rounded-b-full overflow-hidden border-4 border-white shadow-xl hover:scale-105 transition-transform duration-700">
              <Image 
                src="https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Working at desk"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>

        {/* Section 02 */}
        <div className="flex flex-col md:flex-row items-center gap-12 md:gap-24">
          <div className="flex-1 w-full flex justify-center md:justify-start">
            <div className="relative w-72 h-96 rounded-t-full overflow-hidden border-4 border-white shadow-xl hover:scale-105 transition-transform duration-700">
              <Image 
                src="https://images.pexels.com/photos/6620956/pexels-photo-6620956.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Strategic Planning"
                fill
                className="object-cover"
              />
            </div>
          </div>
          <div className="flex-1 flex flex-col justify-center">
            <h3 className="text-sm font-sans tracking-widest text-neutral-500 mb-4">02.</h3>
            <h2 className="text-4xl md:text-5xl font-serif leading-tight mb-8">
              strategy <span className="italic">starts with you</span>
            </h2>
            <p className="text-lg font-sans text-neutral-600 mb-8 max-w-md leading-relaxed">
              Every business is different, so we don't believe in cookie-cutter solutions. We take the time to understand your unique goals, strengths, and challenges to create a roadmap tailored specifically to your success.
            </p>
            <a href="#consultation" className="uppercase font-sans text-xs tracking-widest border border-neutral-800 rounded-full px-8 py-3 self-start hover:bg-neutral-800 hover:text-white transition-colors">
              View Services
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
