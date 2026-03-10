import Image from "next/image";
import Link from "next/link";

const services = [
  {
    id: 1,
    title: "Anxiety Therapy",
    description: "Therapy helps clients understand the root of their anxiety, recognize triggers, and develop effective coping strategies to calm overwhelming thoughts and build confidence.",
    image:
      "https://images.pexels.com/photos/7176026/pexels-photo-7176026.jpeg?auto=compress&cs=tinysrgb&w=800",
    link: "/anxiety-therapy",
  },
  {
    id: 2,
    title: "Relationship & Couples Therapy",
    description: "Couples therapy provides a safe space for partners to communicate openly, rebuild trust, and develop healthier communication patterns to strengthen emotional connection.",
    image:
      "https://images.pexels.com/photos/3958383/pexels-photo-3958383.jpeg?auto=compress&cs=tinysrgb&w=1200",
    link: "/couples-therapy",
  },
  {
    id: 3,
    title: "Grief & Life Transitions Support",
    description: "Therapy offers a compassionate space to process loss, adjust to change, and rediscover stability, helping clients move forward with resilience and renewed perspective.",
    image:
      "https://images.pexels.com/photos/5776636/pexels-photo-5776636.jpeg?auto=compress&cs=tinysrgb&w=1200",
    link: "/grief-support",
  },
];

export default function ServicesSection() {
  return (
    <section 
      className="relative w-full pt-32 pb-24 md:pt-40 md:pb-32 px-6 sm:px-12 md:px-10 lg:px-24 xl:px-26 bg-cover bg-center bg-no-repeat bg-white bg-blend-overlay bg-white/70"
      style={{
        backgroundImage: `url('https://images.squarespace-cdn.com/content/v1/6410c406068e884b306dfd98/bb6332db-7753-4d45-b049-ff0c8adb8fef/pexels-spring-toan-9069526.jpg?format=2500w')`
      }}
    >
      <div className="absolute inset-0 bg-white/65 mix-blend-overlay z-0"></div>
      
      <div className="relative z-10 max-w-[1500px] mx-auto">
        <div className="text-center mb-16 md:mb-24 flex flex-col items-center">
          <p className="font-sans text-[12px] md:text-[14px] text-black tracking-[0.2em] mb-4 uppercase font-medium">
            05.
          </p>
          <h2 className="font-serif text-[3.5rem] sm:text-[4rem] md:text-[4.5rem] text-black tracking-tight leading-[0.95]">
            here's how <em className="italic font-light">I help.</em>
          </h2>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 xl:gap-10">
          {services.map((service) => (
            <div
              key={service.id}
              className="group flex flex-col bg-flora-blue rounded-[40px] p-5 sm:p-6 lg:p-7 shadow-sm hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] transition-all duration-500 ease-out hover:-translate-y-2 border border-black/5"
            >
              {/* Image Container with aspect-[3/2] to reduce height and make card visually wider */}
              <div className="w-full relative aspect-[3/2] rounded-[30px] overflow-hidden mb-8">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              </div>

              {/* Text Content */}
              <div className="flex flex-col flex-grow  md:px-2 text-center">
                <h3 className="font-serif text-[1.6rem] md:text-[1.3rem] text-white mb-5 font-normal leading-tight">
                  {service.title}
                </h3>
                <p className="font-sans text-[14px] md:text-[15px] leading-[1.8] text-white  flex-grow">
                  {service.description}
                </p>

                {/* Button Container aligned to bottom */}
                <div className="mt-auto pb-3">
                  <Link
                    href={service.link}
                    className="inline-flex items-center justify-center px-8 py-[12px] rounded-full border-[1.5px] border-white hover:bg-white hover:text-black text-white font-sans text-[12px] tracking-[0.15em] uppercase font-medium transition-colors duration-300 mt-4"
                  >
                    Learn More
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
