"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

interface BlogPost {
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  image: string;
  category: string;
  slug: string;
  author: string;
}

const defaultPosts: BlogPost[] = [
  {
    title: "Understanding Anxiety in Everyday Life",
    excerpt: "Anxiety can show up in many forms such as constant worry, racing thoughts, or feeling overwhelmed by everyday responsibilities. Understanding where it comes from...",
    date: "February 2, 2026",
    readTime: "7 min read",
    image: "https://images.pexels.com/photos/6724303/pexels-photo-6724303.jpeg?auto=compress&cs=tinysrgb&w=800",
    category: "Mental Health",
    slug: "understanding-anxiety",
    author: "Della Flora"
  },
  {
    title: "Improving Communication in Relationships",
    excerpt: "Healthy relationships rely on open and honest communication. Many couples struggle with misunderstandings, unspoken expectations, or unresolved conflict...",
    date: "May 2, 2026",
    readTime: "6 min read",
    image: "https://images.pexels.com/photos/6578777/pexels-photo-6578777.jpeg?auto=compress&cs=tinysrgb&w=800",
    category: "Relationships",
    slug: "improving-communication",
    author: "Della Flora"
  },
  {
    title: "Navigating Grief and Life Transitions",
    excerpt: "Grief and major life changes can bring a mix of emotions such as sadness, confusion, or uncertainty about the future. Having a supportive space to process...",
    date: "April 23, 2026",
    readTime: "8 min read",
    image: "https://images.pexels.com/photos/3957987/pexels-photo-3957987.jpeg?auto=compress&cs=tinysrgb&w=800",
    category: "Growth",
    slug: "navigating-grief",
    author: "Della Flora"
  }
];

export default function BlogSection({ posts = defaultPosts }: { posts?: BlogPost[] }) {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section 
      ref={sectionRef}
      className="relative w-full py-24 md:py-32 px-6 sm:px-12 lg:px-24 overflow-hidden bg-cover bg-center bg-no-repeat bg-white bg-blend-overlay bg-white/70"
      style={{
        backgroundImage: `url('https://images.squarespace-cdn.com/content/v1/6410c406068e884b306dfd98/bb6332db-7753-4d45-b049-ff0c8adb8fef/pexels-spring-toan-9069526.jpg?format=2500w')`
      }}
    >
      <div className="absolute inset-0 bg-flora-blue mix-blend-overlay z-0"></div>

      <div className="relative z-10 max-w-[1400px] mx-auto">
        <div className={`text-center mb-16 md:mb-24 transition-all duration-1000 transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="font-serif text-[2.5rem] md:text-[3.5rem] lg:text-[4rem] text-neutral-800 tracking-tight leading-tight mb-6">
            Reflections from <em className="italic font-light">My Practice</em>
          </h2>
          <p className="font-sans text-neutral-600 max-w-2xl mx-auto leading-relaxed text-[15px] md:text-[16px]">
            Insights on therapy, relationships, and the lifelong work of healing and growth, drawn from my experience with individuals, couples, and groups.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-12">
          {posts.map((post, index) => (
            <article 
              key={index}
              className={`group flex flex-col bg-white rounded-[40px] overflow-hidden border border-neutral-100 shadow-[0_10px_30px_-15px_rgba(0,0,0,0.05)] hover:shadow-[0_40px_80px_-20px_rgba(103,136,159,0.12)] transition-all duration-700 transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}
              style={{ transitionDelay: `${index * 150}ms` }}
              data-aos="fade-up"
              data-aos-delay={index * 100}
            >
              {/* Image Container */}
              <div className="relative aspect-[16/11] overflow-hidden">
                <Image 
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover transition-transform duration-1000 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                <div className="absolute top-5 left-5">
                  <span className="bg-white/95 backdrop-blur-md px-4 py-1.5 rounded-full text-[10px] uppercase tracking-widest font-sans font-extrabold text-flora-blue shadow-sm">
                    {post.category}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-8 md:p-10 flex flex-col flex-grow">
                <div className="flex justify-between items-center mb-6 text-[11px] font-sans font-extrabold tracking-widest text-flora-blue/40 uppercase">
                  <span>{post.date}</span>
                  <span>{post.readTime}</span>
                </div>
                
                <h3 className="font-serif text-[1.6rem] md:text-[1.8rem] text-neutral-800 mb-4 leading-[1.2] group-hover:text-flora-blue transition-colors duration-300">
                  <Link href={`/blog/${post.slug}`}>
                    {post.title}
                  </Link>
                </h3>
                
                <p className="font-sans text-[15px] leading-relaxed text-neutral-500 mb-8 flex-grow line-clamp-3">
                  {post.excerpt}
                </p>

                <div className="mt-auto flex justify-between items-center pt-8 border-t border-neutral-50">
                  <Link 
                    href={`/blog/${post.slug}`}
                    className="group/link flex items-center gap-2 font-sans text-[11px] font-extrabold tracking-[0.2em] uppercase text-flora-blue transition-all"
                  >
                    Read More 
                    <span className="transition-transform duration-300 group-hover/link:translate-x-1.5 text-[1.2rem]">→</span>
                  </Link>
                  <span className="font-serif italic text-[15px] text-neutral-400">
                    By {post.author}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className={`mt-20 text-center transition-all duration-1000 delay-500 transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <Link 
            href="/blog"
            className="inline-flex items-center justify-center px-12 py-5 rounded-full border border-flora-blue text-flora-blue font-sans text-[11px] tracking-[0.3em] uppercase font-extrabold hover:bg-flora-blue hover:text-white transition-all duration-500 shadow-sm hover:shadow-xl hover:shadow-flora-blue/20 transform hover:-translate-y-1"
          >
            Visit the Blog
          </Link>
        </div>
      </div>
    </section>
  );
}
