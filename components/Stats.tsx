"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Stats() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    gsap.set(".stat-item", { opacity: 1, y: 0 });

    gsap.from(".stat-item", {
      opacity: 0,
      y: 40,
      duration: 0.8,
      stagger: 0.15,
      ease: "power3.out",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 85%",
        once: true,
      },
    });

    ScrollTrigger.refresh();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-28 bg-black border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="rounded-3xl p-10 md:p-16 bg-neutral-900 shadow-2xl border border-white/10">
          {/* HEADER */}
          <p className="text-center text-gray-400 text-sm mb-10 tracking-wide">
            Powering intelligent industrial manufacturing
          </p>

          <div className="grid md:grid-cols-2 gap-16 items-center">
            {/* LEFT CONTENT */}
            <div className="stat-item">
              <h3 className="text-2xl md:text-3xl font-semibold text-white mb-6">
                End-to-end automation & precision engineering
              </h3>

              <p className="text-gray-400 leading-relaxed text-lg">
                INDUSTRIK delivers high-performance industrial machines
                designed to maximize production efficiency, minimize downtime,
                and scale manufacturing operations across industries worldwide.
              </p>
            </div>

            {/* RIGHT STATS GRID */}
            <div className="relative grid grid-cols-2 gap-y-12 gap-x-10">
              {/* Dividers */}
              <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-white/10" />
              <div className="hidden md:block absolute top-1/2 left-0 right-0 h-px bg-white/10" />

              {/* STAT 1 */}
              <div className="stat-item text-center">
                <div className="text-4xl md:text-5xl font-bold text-blue-500">
                  1200+
                </div>
                <p className="text-gray-400 mt-2">
                  Machines Installed
                </p>
              </div>

              {/* STAT 2 */}
              <div className="stat-item text-center">
                <div className="text-4xl md:text-5xl font-bold text-blue-500">
                  650+
                </div>
                <p className="text-gray-400 mt-2">
                  Active Production Lines
                </p>
              </div>

              {/* STAT 3 */}
              <div className="stat-item text-center">
                <div className="text-4xl md:text-5xl font-bold text-blue-500">
                  38%
                </div>
                <p className="text-gray-400 mt-2">
                  Efficiency Improvement
                </p>
              </div>

              {/* STAT 4 */}
              <div className="stat-item text-center">
                <div className="text-4xl md:text-5xl font-bold text-blue-500">
                  20%
                </div>
                <p className="text-gray-400 mt-2">
                  Downtime Reduction
                </p>
              </div>
            </div>
          </div>

          {/* ACCENT STRIP */}
          <div className="mt-14 h-1.5 rounded-full bg-gradient-to-r from-blue-600 to-cyan-400" />
        </div>
      </div>
    </section>
  );
}
