"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Hero from "@/components/Hero";
import FeatureBoxes from "@/components/FeatureBoxes";
import IndustryFeatures from "@/components/IndustryFeatures";
import Stats from "@/components/Stats";
import ClientLogos from "@/components/ClientLogos";
import MachineCard from "@/components/MachineCard";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!pageRef.current) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".section").forEach((section) => {
        const items = section.querySelectorAll(".animate");

        // SAFETY: make sure content is visible before animation
        gsap.set(items, { opacity: 1, y: 0 });

        gsap.from(items, {
          opacity: 0,
          y: 80,
          duration: 1,
          stagger: 0.15,
          ease: "power4.out",
          scrollTrigger: {
            trigger: section,
            start: "top 80%",
            once: true,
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
      className="bg-black text-white overflow-x-hidden"
    >
      {/* ================= HERO ================= */}
      <section className="section min-h-screen">
        <Hero />
      </section>

      {/* ================= FEATURE BOXES ================= */}
      <section className="section bg-[#0f1115]">
        <FeatureBoxes />
      </section>

      {/* ================= INDUSTRY FEATURES ================= */}
      {/* ⚠️ DO NOT force bg-white here */}
      <section className="section">
        <IndustryFeatures />
      </section>

      {/* ================= STATS ================= */}
      <section className="section bg-[#0b0f14]">
        <Stats />
      </section>

      {/* ================= CLIENT LOGOS ================= */}
      <section className="section bg-[#0b0f14]">
        <ClientLogos />
      </section>

      {/* ================= ABOUT ================= */}
      <section className="section bg-[#0b0f14]">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-20 items-center">
          <div className="animate">
            <p className="text-sm tracking-[0.3em] uppercase text-blue-500 mb-4">
              OUR PHILOSOPHY
            </p>

            <h2 className="text-4xl md:text-6xl font-serif font-semibold mb-8">
              Where Industrial{" "}
              <span className="text-blue-500">Precision</span> Meets Reliability
            </h2>

            <p className="text-gray-400 text-lg leading-relaxed mb-6">
              INDUSTRIK designs and manufactures advanced industrial machinery
              meeting global standards of precision, automation, and durability.
            </p>

            <p className="text-gray-400 text-lg leading-relaxed">
              Every system is engineered to perform continuously in demanding
              environments worldwide.
            </p>
          </div>

          <div className="relative h-[440px] rounded-3xl overflow-hidden shadow-2xl animate">
            <Image
              src="/images/about-factory.jpg"
              alt="Industrial Manufacturing"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-black/30" />
          </div>
        </div>
      </section>

      {/* ================= WHY CHOOSE ================= */}
      <section className="section bg-[#0b0f14]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="animate text-center mb-24">
            <p className="text-sm tracking-[0.3em] text-blue-500 mb-4">
              WHY INDUSTRIK
            </p>
            <h2 className="text-4xl md:text-6xl font-serif font-semibold">
              Trusted by Industries Worldwide
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-16">
            {[
              {
                num: "01",
                title: "Engineering Excellence",
                text: "Designed by expert engineers using advanced CAD and industrial simulations.",
              },
              {
                num: "02",
                title: "Turnkey Solutions",
                text: "From consultation to installation and long-term maintenance support.",
              },
              {
                num: "03",
                title: "Global Support",
                text: "24/7 technical assistance with service centers across 45+ countries.",
              },
            ].map((item) => (
              <div key={item.num} className="animate">
                <div className="text-blue-500 text-4xl font-serif mb-4">
                  {item.num}
                </div>
                <h3 className="text-xl font-semibold mb-4">
                  {item.title}
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= MACHINES ================= */}
<section id="machines" className="section bg-black">
  <div className="max-w-7xl mx-auto px-6">
    
    {/* Section Header */}
    <div className="animate mb-24 max-w-3xl">
      <p className="text-sm tracking-[0.3em] text-blue-500 mb-4 uppercase">
        Our Capabilities
      </p>

      <h2 className="text-4xl md:text-6xl font-serif font-semibold leading-tight">
        Industrial Machines <br />
        <span className="text-blue-500">Engineered for Scale</span>
      </h2>

      <p className="text-gray-400 mt-6 text-lg">
        Precision-built machines designed for automation, durability, and
        continuous industrial performance.
      </p>
    </div>

    {/* Machine Cards */}
    <div className="grid gap-12 sm:grid-cols-2 md:grid-cols-3">
      {[
        {
          title: "CNC Milling Machine",
          img: "/images/machines/cnc.jpg",
          slug: "cnc-milling-machine",
        },
        {
          title: "Robotic Arm System",
          img: "/images/machines/robot.jpg",
          slug: "robotic-arm-system",
        },
        {
          title: "Hydraulic Press",
          img: "/images/machines/press.jpg",
          slug: "hydraulic-press",
        },
      ].map((machine) => (
        <div
          key={machine.slug}
          className="animate group relative rounded-3xl overflow-hidden
                     border border-white/10 bg-[#0b0f14]
                     hover:border-blue-500/40
                     transition-all duration-500"
        >
          {/* Image */}
          <div className="relative aspect-[4/5] overflow-hidden">
            <Image
              src={machine.img}
              alt={machine.title}
              fill
              className="object-cover scale-105 group-hover:scale-110 transition-transform duration-700"
            />

            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t 
                            from-black via-black/40 to-transparent" />
          </div>

          {/* Content */}
          <div className="absolute inset-0 flex flex-col justify-end p-8">
            <h3 className="text-xl font-semibold mb-2">
              {machine.title}
            </h3>

            <p className="text-gray-400 text-sm mb-4 opacity-0
                           group-hover:opacity-100 transition">
              High-performance industrial system engineered for precision
              and long-term reliability.
            </p>

            <a
              href={`/machines/${machine.slug}`}
              className="inline-flex items-center gap-2
                         text-blue-500 font-semibold
                         opacity-0 group-hover:opacity-100
                         transition"
            >
              View Machine →
            </a>
          </div>

          {/* Glow Effect */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0
                       opacity-0 group-hover:opacity-100
                       transition duration-500
                       shadow-[0_0_60px_rgba(59,130,246,0.25)]"
          />
        </div>
      ))}
    </div>
  </div>
</section>


      {/* ================= CTA ================= */}
      <section className="section bg-[#0b0f14]">
        <div className="animate text-center max-w-4xl mx-auto">
          <p className="text-sm tracking-[0.3em] text-blue-500 mb-6">
            START YOUR PROJECT
          </p>

          <h2 className="text-4xl md:text-6xl font-serif font-semibold mb-12">
            Ready to Engineer{" "}
            <span className="text-blue-500">Your Solution?</span>
          </h2>

          <a
            href="/contact"
            className="inline-block bg-blue-600 hover:bg-blue-700
                       px-12 py-4 text-lg font-semibold transition"
          >
            REQUEST INDUSTRIAL QUOTATION
          </a>
        </div>
      </section>
    </main>
  );
}
