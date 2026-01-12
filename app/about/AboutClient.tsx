"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function AboutClient() {
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!pageRef.current) return;

    const ctx = gsap.context(() => {
      // Animate sections
      gsap.utils.toArray<HTMLElement>(".about-section").forEach((section) => {
        const items = section.querySelectorAll(".animate");

        gsap.from(items, {
          opacity: 0,
          y: 80,
          duration: 1,
          ease: "power4.out",
          stagger: 0.15,
          scrollTrigger: {
            trigger: section,
            start: "top 80%",
            once: true,
          },
        });
      });

      // Subtle image parallax
      gsap.utils.toArray<HTMLElement>(".parallax-img").forEach((img) => {
        gsap.to(img, {
          y: -40,
          ease: "none",
          scrollTrigger: {
            trigger: img,
            scrub: true,
          },
        });
      });

      ScrollTrigger.refresh();
    }, pageRef);

    return () => ctx.revert();
  }, []);

  return (
    <main
      ref={pageRef}
      className="bg-black text-white overflow-hidden"
    >

      {/* ================= HERO HEADER ================= */}
      <section className="about-section relative pt-44 pb-36 bg-[#05070d]">
        <div
          aria-hidden
          className="absolute inset-0
                     bg-[radial-gradient(120%_90%_at_50%_0%,rgba(59,130,246,0.22),transparent_65%)]"
        />

        <div className="relative max-w-7xl mx-auto px-6">
          <p className="animate text-sm tracking-[0.35em] text-blue-500 mb-6 uppercase">
            About Us
          </p>

          <h1 className="animate text-4xl md:text-6xl xl:text-7xl font-serif font-semibold mb-10 leading-tight">
            Engineering Excellence <br />
            at <span className="text-blue-500">INDUSTRIK</span>
          </h1>

          <p className="animate text-gray-300 max-w-4xl text-lg md:text-xl leading-relaxed">
            INDUSTRIK is a globally focused industrial machine manufacturing
            company delivering precision-engineered solutions for modern
            production environments.
          </p>
        </div>
      </section>

      {/* ================= FACILITY SHOWCASE ================= */}
      <section className="about-section py-40 bg-[#0b0f14]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="animate text-center mb-24">
            <p className="text-sm tracking-[0.35em] text-blue-500 mb-4 uppercase">
              Our Facilities
            </p>
            <h2 className="text-4xl md:text-6xl font-serif font-semibold">
              Built for Precision & Scale
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            {[
              { img: "/images/about-factory.jpg", label: "Advanced Manufacturing Facility" },
              { img: "/images/manufacturing.jpg", label: "High-Precision Production Lines" },
              { img: "/images/design.jpg", label: "Engineering & Design Center" },
            ].map((item, i) => (
              <div
                key={i}
                className="animate group relative h-[320px] rounded-3xl overflow-hidden border border-white/10"
              >
                <Image
                  src={item.img}
                  alt={item.label}
                  fill
                  className="object-cover scale-105 group-hover:scale-110 transition-transform duration-700 parallax-img"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />
                <div className="absolute bottom-0 p-6">
                  <h3 className="text-lg font-semibold">{item.label}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= WHO WE ARE ================= */}
      <section className="about-section py-36">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-20 items-center">
          <div>
            <p className="animate text-sm tracking-[0.35em] text-blue-500 mb-6 uppercase">
              Who We Are
            </p>

            <h2 className="animate text-4xl md:text-5xl font-serif font-semibold mb-8">
              Precision-Driven Industrial Manufacturing
            </h2>

            <p className="animate text-gray-300 text-lg mb-6">
              INDUSTRIK designs and manufactures high-performance industrial
              machines built for demanding environments.
            </p>

            <p className="animate text-gray-300 text-lg">
              From CNC machining to robotic automation, our systems power
              manufacturing worldwide.
            </p>
          </div>

          <div className="animate relative h-[420px] rounded-3xl overflow-hidden shadow-2xl">
            <Image
              src="/images/performance.jpg"
              alt="Industrial Performance"
              fill
              className="object-cover scale-105 parallax-img"
            />
            <div className="absolute inset-0 bg-black/35" />
          </div>
        </div>
      </section>

      {/* ================= MISSION / VISION ================= */}
      <section className="about-section py-36 bg-[#0b0f14]">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-24">
          <div className="animate">
            <h3 className="text-3xl font-serif font-semibold mb-6">
              Our Mission
            </h3>
            <p className="text-gray-300 text-lg">
              To engineer reliable, innovative, and precision-driven industrial
              machines.
            </p>
          </div>

          <div className="animate">
            <h3 className="text-3xl font-serif font-semibold mb-6">
              Our Vision
            </h3>
            <p className="text-gray-300 text-lg">
              To become a global leader in industrial manufacturing solutions.
            </p>
          </div>
        </div>
      </section>

      {/* ================= CORE VALUES ================= */}
      <section className="about-section py-36">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="animate text-4xl md:text-5xl font-serif text-center mb-20">
            Our Core Values
          </h2>

          <div className="grid md:grid-cols-4 gap-12">
            {["Precision", "Reliability", "Innovation", "Partnership"].map(
              (title, i) => (
                <div
                  key={i}
                  className="animate bg-white/5 border border-white/10 rounded-3xl p-10"
                >
                  <h3 className="text-xl font-semibold mb-4">{title}</h3>
                  <p className="text-gray-300">
                    Built into every INDUSTRIK solution.
                  </p>
                </div>
              )
            )}
          </div>
        </div>
      </section>


      {/* ================= FINAL CTA ================= */}
      <section className="relative py-40 text-center">
        <div
          aria-hidden
          className="absolute inset-0
                     bg-[radial-gradient(120%_80%_at_50%_0%,rgba(59,130,246,0.22),transparent_65%)]"
        />

        <div className="relative max-w-4xl mx-auto px-6">
          <p className="text-sm tracking-[0.35em] text-blue-500 mb-6 uppercase">
            Start Your Project
          </p>

          <h2 className="text-4xl md:text-6xl font-serif font-semibold mb-12">
            Build the Future with{" "}
            <span className="text-blue-500">INDUSTRIK</span>
          </h2>

          <p className="text-gray-300 mb-14 text-lg">
            Partner with INDUSTRIK to deploy advanced, reliable, and future-ready
            industrial manufacturing solutions tailored to your production needs.
          </p>

          <a
            href="/contact"
            className="inline-block bg-blue-600 hover:bg-blue-700
                       px-14 py-5 text-lg font-semibold transition"
          >
            Contact Our Engineering Team
          </a>
        </div>
      </section>
    </main>
  );
}
