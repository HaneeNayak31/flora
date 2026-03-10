import Image from "next/image";
import Link from "next/link";

export default function AboutSection() {
  return (
    <section className="relative w-full flex flex-col-reverse md:flex-row bg-[#f4f6f8] overflow-hidden min-h-[750px] lg:min-h-[850px]">
      
      {/* Background Floral Image (Right ~35% on Desktop) */}
      <div className="absolute top-0 right-0 h-full w-full md:w-[40%] lg:w-[35%] z-0 hidden md:block">
        <Image 
          src="https://images.squarespace-cdn.com/content/v1/6410c406068e884b306dfd98/bc95902a-3302-4ca7-ba93-752870cb422c/pexels-spring-toan-9069534.jpg" 
          alt="Strategy Background"
          fill
          className="object-cover"
        />
      </div>

      {/* Left Text Content */}
      <div className="w-full md:w-[55%] lg:w-[65%] flex flex-col justify-center px-8 sm:px-12 md:pl-8 lg:pl-16 xl:pl-24 2xl:pl-32 pr-4 py-20 md:py-32 z-10 relative">
        <p className="font-sans text-[12px] md:text-[14px] text-black tracking-[0.1em] mb-10 font-medium ml-2 md:ml-0">
          02.
        </p>
        
        <h2 className="font-serif text-[3.5rem] sm:text-[4rem] md:text-[3.5rem] lg:text-[4.5rem] xl:text-[5.5rem] leading-[0.95] text-black tracking-tight mb-8">
          <em className="italic font-light">Kira Tirimacco</em>.
        </h2>
        
        <p className="font-sans text-[14px] md:text-[15px] leading-[1.8] text-black sm:max-w-[250px] md:max-w-[340px] lg:max-w-[420px] mb-12">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod 
          tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim 
          veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea 
          commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit 
          esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat 
          non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
        </p>

        <div>
           <Link 
            href="/about"
            className="inline-flex items-center justify-center w-[160px] h-[48px] rounded-[50px] border-[1px] md:border-[1.5px] border-flora-blue text-flora-blue font-sans uppercase tracking-[0.1em] text-[13px] hover:bg-flora-blue hover:text-white transition-colors duration-300 font-medium"
          >
            Learn More
          </Link>
        </div>
      </div>

      {/* Right Arch Image Composition */}
      <div className="w-full md:w-[45%] lg:w-[35%] relative min-h-[300px] md:min-h-[500px] lg:min-h-full flex items-end justify-center md:items-center lg:items-end md:justify-end lg:justify-start z-10 p-0 md:py-24 md:pr-12 lg:pr-0">
        
        {/* Mobile Background (since desktop uses the absolute one above) */}
        <div className="absolute inset-0 w-full h-full md:hidden z-0">
           <Image src="https://images.squarespace-cdn.com/content/v1/6410c406068e884b306dfd98/bc95902a-3302-4ca7-ba93-752870cb422c/pexels-spring-toan-9069534.jpg" alt="bg" fill className="object-cover" />
        </div>

        {/* Arch Image Wrapper */}
        <div className="relative w-[65%] sm:w-[50%] md:w-[95%] lg:w-[120%] xl:w-[110%] max-w-[350px] md:max-w-[300px] lg:max-w-[450px] z-20 
                        -mb-16 sm:-mb-24 md:-mb-0      
                        md:-ml-0 md:-translate-x-4 lg:-ml-[60%] lg:-translate-x-0 xl:-ml-[50%]   
                        drop-shadow-2xl">
          
          <div className="relative w-full aspect-[1/1.4] sm:aspect-[1/1.5] md:aspect-[1/1.45] lg:aspect-[1/1.4] rounded-t-[1000px] overflow-hidden border-b-0">
            <Image 
              src="https://images.squarespace-cdn.com/content/v1/6410c406068e884b306dfd98/d7d1c09b-f59a-4f34-88e1-a654d77a681c/pexels-spring-toan-4075508.jpg"
              alt="Strategy Portrait"
              fill
              className="object-cover"
            />
          </div>
          
          {/* Clover SVG Shape Overlay */}
          <div className="absolute 
            top-[10%] -right-8 
            md:top-auto md:bottom-[15%] md:-right-8 
            lg:bottom-[8%] lg:-right-12 xl:-right-16
            w-[60px] h-[60px] md:w-[80px] md:h-[80px] lg:w-[100px] lg:h-[100px] xl:w-[120px] xl:h-[120px] 
            text-white z-30 drop-shadow-[2px_3px_5px_rgba(0,0,0,0.2)]">
            <svg fill="currentColor" viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full">
              <path d="M50 100c-6 0-12-1-17-3-5-2-9-5-10-8-1-2-1-5 0-8 1-3 4-7 7-11l0 0c-6 6-11 8-15 8h0c-4 0-8-2-10-7-3-5-5-13-5-21 0-8 2-16 5-21 3-5 6-7 10-7 4 0 10 3 15 8l0 0c-4-4-6-7-7-11-1-3-1-6 0-8 1-4 5-6 10-8 5-2 11-3 17-3 6 0 12 1 17 3 5 2 9 5 10 8 1 2 1 5 0 8-1 3-4 7-7 11l0 0c6-6 11-8 15-8 5 0 9 3 11 9 2 5 4 12 4 20 0 7-1 14-4 20-3 6-7 9-11 9h0c-4 0-10-3-15-8l0 0c4 4 6 7 7 11 1 3 1 6 0 8-1 4-5 6-10 8-5 2-11 3-17 3Z"></path>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
