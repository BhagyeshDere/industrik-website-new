"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import Link from "next/link";

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!heroRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".hero-animate", {
        opacity: 0,
        y: 100,
        duration: 1.2,
        stagger: 0.15,
        ease: "power4.out",
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center
                 bg-cover bg-center overflow-hidden"
      style={{
        backgroundImage: "url('/images/hero-industrial.jpg')",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/70" />

      {/* Content */}
      <div className="relative z-10 max-w-6xl px-6 text-center">
        <p className="hero-animate text-sm tracking-[0.3em] text-blue-500 mb-6">
          SINCE 1995 • GLOBAL EXCELLENCE
        </p>

        <h1 className="hero-animate text-5xl md:text-7xl font-serif font-semibold mb-8">
          Engineering Advanced{" "}
          <span className="text-blue-500">Industrial Systems</span>
        </h1>

        <p className="hero-animate text-gray-300 text-lg max-w-2xl mx-auto mb-14">
          Precision-engineered machinery for industrial-scale manufacturing,
          built to global standards of performance and reliability.
        </p>

        <div className="hero-animate flex justify-center gap-6">
          <Link
            href="#machines"
            className="bg-blue-600 hover:bg-blue-700
                       px-10 py-4 font-semibold transition"
          >
            VIEW MACHINERY
          </Link>

          <Link
            href="/contact"
            className="border border-white/40 hover:border-white
                       px-10 py-4 font-semibold transition"
          >
            REQUEST QUOTE
          </Link>
        </div>
      </div>
    </section>
  );
}
