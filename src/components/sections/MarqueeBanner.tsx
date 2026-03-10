export default function MarqueeBanner() {
  const repetitions = Array.from({ length: 10 });

  return (
    <section className="bg-flora-blue overflow-hidden relative border-y border-white/20 whitespace-nowrap flex items-center h-16 origin-center">
      <div className="absolute top-0 right-[-10px] w-[150%] h-16 rotate-[-2deg] bg-flora-blue/80 opacity-50 z-0"></div>
      
      <div className="inline-block animate-marquee z-10 font-sans tracking-widest text-white text-sm uppercase py-4">
        {repetitions.map((_, index) => (
          <span key={index} className="mx-4">
            work with me <span className="text-white/50 px-2 italic font-serif">✿</span>
          </span>
        ))}
      </div>
    </section>
  );
}
