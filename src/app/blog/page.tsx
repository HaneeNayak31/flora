import Image from "next/image";
import Link from "next/link";

export default function BlogPage() {
  const posts = [
    {
      title: "How to Market Your Private Practice Ethically",
      category: "Marketing",
      excerpt: "Marketing doesn't have to feel gross. Here are some strategies that align with your values.",
      image: "https://images.pexels.com/photos/733856/pexels-photo-733856.jpeg"
    },
    {
      title: "Setting Boundaries with Clients and Colleagues",
      category: "Self-Care",
      excerpt: "Boundary setting is essential for longevity in the mental health field.",
      image: "https://images.pexels.com/photos/4098230/pexels-photo-4098230.jpeg"
    },
    {
      title: "Understanding Your Finances as a Solo Practitioner",
      category: "Money",
      excerpt: "Don't let the numbers scare you. A simple guide to tracking income and expenses.",
      image: "https://images.pexels.com/photos/590016/pexels-photo-590016.jpeg"
    },
    {
      title: "Case Study: Scaling to a Group Practice",
      category: "Systems",
      excerpt: "How Sarah transitioned from a solo practitioner to managing a team of five.",
      image: "https://images.pexels.com/photos/6694207/pexels-photo-6694207.jpeg"
    },
    {
      title: "The Importance of Continued Education",
      category: "Growth",
      excerpt: "Why staying up-to-date with the latest modalities is crucial for your practice.",
      image: "https://images.pexels.com/photos/3755440/pexels-photo-3755440.jpeg"
    },
    {
      title: "Navigating Legal Issues in Therapy",
      category: "Legal",
      excerpt: "A basic overview of the legal landscape for therapists. (Always consult a lawyer).",
      image: "https://images.pexels.com/photos/6077381/pexels-photo-6077381.jpeg"
    }
  ];

  return (
    <main className="flex flex-col min-h-screen bg-white text-neutral-800">
      {/* Hero */}
      <section className="w-full pt-48 pb-24 px-8 border-b border-neutral-200">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-6xl md:text-8xl font-serif lowercase trailing-tight mb-6">blog</h1>
          <p className="text-lg font-sans text-neutral-500 uppercase tracking-widest">Articles, Insights, & Musings</p>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="py-24 px-8">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 gap-y-16">
          {posts.map((post, i) => (
            <article key={i} className="flex flex-col group cursor-pointer">
              <div className="relative w-full aspect-[4/3] mb-6 overflow-hidden">
                <Image 
                  src={`${post.image}?auto=compress&cs=tinysrgb&w=800`}
                  alt={post.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)]"
                />
              </div>
              <div className="uppercase tracking-widest text-xs font-sans text-neutral-400 mb-3">
                {post.category}
              </div>
              <h2 className="text-2xl font-serif lowercase leading-tight mb-4 group-hover:text-flora-blue transition-colors">
                {post.title}
              </h2>
              <p className="font-sans text-sm text-neutral-600 mb-6 line-clamp-2 leading-relaxed">
                {post.excerpt}
              </p>
              <Link href="#" className="uppercase tracking-widest text-xs font-sans text-neutral-800 border-b border-neutral-800 pb-1 self-start group-hover:border-flora-blue group-hover:text-flora-blue transition-colors">
                Read More
              </Link>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
