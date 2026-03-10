export default function ImpactSection() {
  return (
    <section className="bg-white w-full py-16 sm:py-24 md:py-26 lg:py-30 px-6 flex flex-col items-center justify-center relative">
      <div className="w-full max-w-[800px] mx-auto text-center flex flex-col items-center">
        <p className="font-sans text-[12px] md:text-[14px] lg:text-[15px] text-black tracking-[0.15em] mb-10 md:mb-14 font-medium">
          01.
        </p>
      
        <h2 className="font-serif text-[3rem] sm:text-[2.8rem] md:text-[3.5rem] lg:text-[5rem] leading-[0.85] text-black tracking-tight mb-10 md:mb-14">
          <span className="hidden lg:inline">make a<br/>bigger <em className="italic font-light">impact.</em></span>
          <span className="lg:hidden">make a bigger<br/><em className="italic font-light">impact.</em></span>
        </h2>
        
        <p className="font-sans text-[14px] sm:text-[15px] lg:text-[16px] leading-[1.9] text-black max-w-[300px] sm:max-w-[380px] md:max-w-[420px] lg:max-w-[540px] mx-auto mb-4">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod 
          tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim 
          veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea 
          commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit 
          esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat 
          non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
        </p>
      </div>
    </section>
  );
}
