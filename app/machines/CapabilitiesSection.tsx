"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Cpu,
  Factory,
  Gauge,
  Wrench,
  Cog,
  Layers,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function CapabilitiesSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const cards = sectionRef.current.querySelectorAll(".cap-card");

    gsap.fromTo(
      cards,
      { opacity: 0, y: 60 },
      {
        opacity: 1,
        y: 0,
        duration: 0.9,
        ease: "power3.out",
        stagger: 0.15,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
      }
    );
  }, []);

  return (
    <section
      ref={sectionRef}
      className="
        relative py-28
        bg-gradient-to-br from-black via-neutral-900 to-black
        text-white overflow-hidden
      "
    >
      {/* Glow background */}
      <div className="absolute inset-0">
        <div className="absolute -top-32 left-1/2 -translate-x-1/2
                        w-[700px] h-[700px]
                        bg-blue-600/20 blur-3xl rounded-full" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-6">
          Our Capabilities
        </h2>

        <p className="text-gray-400 max-w-3xl mx-auto text-center mb-20 text-lg">
          INDUSTRIK delivers end-to-end industrial manufacturing capabilities
          engineered for precision, scalability, and long-term performance.
        </p>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-10">
          {[
            {
              icon: Cpu,
              title: "Precision CNC Machining",
              text: "High-accuracy CNC systems designed for complex components with tight tolerances.",
            },
            {
              icon: Factory,
              title: "Industrial Automation",
              text: "Robotics, sensors, and intelligent control systems for safer and faster production.",
            },
            {
              icon: Gauge,
              title: "Heavy-Duty Forming",
              text: "Hydraulic presses and forming machines for high-force applications.",
            },
            {
              icon: Wrench,
              title: "Custom Machine Design",
              text: "Tailor-made machines engineered for specific production workflows.",
            },
            {
              icon: Cog,
              title: "High-Performance Systems",
              text: "Machines optimized for continuous operation and minimal maintenance.",
            },
            {
              icon: Layers,
              title: "Scalable Manufacturing",
              text: "Solutions designed to grow seamlessly with production demand.",
            },
          ].map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="
                  cap-card
                  bg-white/5 backdrop-blur-xl
                  border border-white/10
                  rounded-2xl p-8
                  hover:border-blue-500/40
                  hover:shadow-[0_0_40px_rgba(59,130,246,0.25)]
                  transition
                "
              >
                <div className="w-14 h-14 flex items-center justify-center
                                rounded-xl bg-blue-600/20 mb-6">
                  <Icon className="w-7 h-7 text-blue-500" />
                </div>

                <h3 className="text-xl font-semibold mb-3">
                  {item.title}
                </h3>

                <p className="text-gray-400 leading-relaxed">
                  {item.text}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
