import Image from "next/image";

export default function Hero() {
  return (
    <section 
      className="relative z-10 w-full min-h-[100vh] bg-flora-blue text-white flex flex-col items-center justify-center pt-[calc(40px+8vw)] pb-[calc(60px+12vw)] bg-cover bg-center bg-no-repeat"
      style={{ 
        backgroundImage: `url('https://images.squarespace-cdn.com/content/v1/6410c406068e884b306dfd98/bb6332db-7753-4d45-b049-ff0c8adb8fef/pexels-spring-toan-9069526.jpg?format=2500w')`,
        clipPath: 'ellipse(130% 90% at 50% 0%)',
        marginBottom: '-6vw'
      }}
    >

      <div className="z-10 flex flex-col items-center text-center px-4 w-full max-w-7xl mx-auto mt-14 md:mt-10">
        <p className="text-[14px] md:text-[15px] tracking-normal uppercase mb-4 md:mb-6 font-sans text-white z-30 relative block font-medium">
          STRATEGIC
        </p>
        
        <div className="relative w-full flex flex-col items-center justify-center">
          
          <h1 
            className="font-serif text-[3.2rem] sm:text-[4.2rem] md:text-[5rem] lg:text-[5.8rem] xl:text-[7rem] text-white leading-[0.85] tracking-tight z-40 -mb-[10%] md:-mb-[12%] lg:-mb-[11%] relative drop-shadow-sm pointer-events-none" 
          >
            business<br/>consulting
          </h1>
          
          <div 
            className="relative w-[200px] h-[340px] sm:w-[260px] sm:h-[420px] md:w-[300px] md:h-[460px] lg:w-[340px] lg:h-[540px] xl:w-[380px] xl:h-[600px] z-20 pointer-events-none"
            style={{ 
              overflow: 'hidden',
              WebkitMaskImage: '-webkit-radial-gradient(white, black)',
              borderRadius: '999px'
            }}
          >
            <Image 
              src="https://images.squarespace-cdn.com/content/v1/6410c406068e884b306dfd98/f5de4175-c515-4fae-a057-eb133f5b3536/pexels-spring-toan-4075496.jpg"
              alt="Consulting Strategy"
              fill
              className="object-cover"
              priority
            />
          </div>

          <h1 
            className="font-serif italic text-[3rem] sm:text-[4rem] md:text-[4.8rem] lg:text-[5.6rem] xl:text-[7.2rem] text-white leading-[0.85] tracking-tight z-40 -mt-[12%] sm:-mt-[13%] md:-mt-[14%] lg:-mt-[16%] xl:-mt-[12%] relative drop-shadow-sm pointer-events-none w-full max-w-[100vw] overflow-visible" 
          >
            <span className="font-light pr-2 md:pr-4 block whitespace-nowrap md:whitespace-normal">for therapists</span>
          </h1>
          
        </div>

        <a 
          href="/contact" 
          className="inline-flex items-center justify-center w-[160px] md:w-[170px] h-[45px] md:h-[48px] mt-20 sm:mt-16 md:mt-24 mb-15 md:mb-18 rounded-[50px] border-[1px] md:border-[1.5px] border-white text-white font-sans uppercase tracking-[0.1em] text-[13px] hover:bg-white hover:text-flora-blue transition-colors duration-300 font-medium z-30 relative"
        >
          Book A Call
        </a>
      </div>
    </section>
  );
}
