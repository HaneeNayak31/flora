import Image from "next/image";
import Link from "next/link";

export default function SuccessStoriesSection() {
  return (
    <section className="w-full bg-white py-24 md:py-32 px-4 sm:px-8 md:px-16 lg:px-24">
      <div className="w-full max-w-[1400px] mx-auto flex flex-col pt-10 pb-20">
        
        {/* Top Row: Testimonial 1 and Title Block */}
        <div className="flex flex-col lg:flex-row w-full gap-16 lg:gap-8 justify-between">
          
          {/* Left Side: Testimonial 1 */}
          <div 
            className="w-full lg:w-[50%] flex flex-col"
            data-aos="fade-up"
          >
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 sm:gap-10 w-full">
              <div className="w-[180px] h-[180px] sm:w-[220px] sm:h-[220px] md:w-[200px] md:h-[200px] rounded-full overflow-hidden shrink-0 relative sm:mt-10 ">
                <Image 
                  src="https://images.squarespace-cdn.com/content/v1/6410c406068e884b306dfd98/a4108224-36a8-47d5-9609-c3ae70609724/unsplash-image-n1B6ftPB5Eg.jpg" 
                  alt="Laurie Payton"
                  fill
                  className="object-cover "
                />
              </div>
              <div className="pt-4 sm:pt-[90px] md:pt-[110px] flex-1 text-center sm:text-left ">
                <h3 className="font-serif text-[1.8rem] md:text-[2rem] lg:text-[2.2rem] xl:text-[2.4rem] leading-[1.1] text-black mb-6">
                  <em className="italic font-light">“I was able to hire three new clinicians with Della’s help!”</em>
                </h3>
                <p className="font-sans text-[12px] md:text-[13px] uppercase tracking-wider text-black/70 font-semibold">
                  - LAURIE PAYTON
                </p>
              </div>
            </div>
          </div>

          {/* Right Side: Title Block */}
          <div 
            className="w-full lg:w-[45%] flex flex-col pt-0 lg:pt-0 lg:pl-[5%]"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            <p className="font-sans text-[12px] md:text-[14px] text-black tracking-[0.2em] mb-4 uppercase">
              03.
            </p>
            <h2 className="font-serif text-[3.5rem] md:text-[4rem] lg:text-[4.5rem] leading-[0.95] text-black tracking-tight mb-8">
              therapist<br />
              <span className="whitespace-nowrap"><em className="italic font-light">success</em> stories.</span>
            </h2>
            <p className="font-sans text-[14px] md:text-[15px] leading-[1.8] text-black font-medium mb-12 max-w-[420px]">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod 
              tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim 
              veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea 
              commodo consequat.
            </p>
            <div>
              <Link 
                href="/blog"
                className="inline-flex items-center justify-center px-6 h-[48px] rounded-[50px] border-2 border-black text-black font-sans uppercase text-[14px] hover:bg-black hover:text-white transition-colors duration-300 font-medium"
              >
                More Case Studies
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Row: Testimonial 2 (Perfectly Centered) */}
        <div 
          className="w-full flex justify-center mt-32 sm:mt-40 lg:mt-52"
          data-aos="fade-up"
        >
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-10 lg:gap-16 w-full max-w-[1000px]">
             <div className="flex flex-col-reverse sm:flex-row items-center justify-center gap-6 sm:gap-10 lg:gap-12 w-full lg:w-[100%]">
              <div className="pt-4 sm:pt-0 max-w-[90%] sm:max-w-[400px] lg:max-w-[480px] text-center sm:text-left">
                <h3 className="font-serif text-[1.8rem] sm:text-[2rem] md:text-[2.2rem] lg:text-[2.6rem] xl:text-[3rem] leading-[1.1] text-black mb-6">
                  <em className="italic font-light">“Della helped me create a plan to scale my practice.”</em>
                </h3>
                <p className="font-sans text-[12px] md:text-[13px] uppercase tracking-wider text-black/70 font-semibold pl-2">
                  - NEAL PARIKH
                </p>
              </div>
              <div className="w-[180px] h-[180px] sm:w-[220px] sm:h-[220px] md:w-[250px] md:h-[250px] rounded-full overflow-hidden shrink-0 relative mt-0">
                <Image 
                  src="https://images.squarespace-cdn.com/content/v1/6410c406068e884b306dfd98/439a6461-616e-41f6-8668-8f64b616714a/unsplash-image-Iskck0kl210.jpg" 
                  alt="Neal Parikh"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
