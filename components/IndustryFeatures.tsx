"use client";

import Image from "next/image";

export default function IndustryFeatures() {
  return (
    <section className="section py-32 bg-[#0b0f14] text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">

        {/* ================= HEADER ================= */}
        <div className="animate max-w-3xl mb-24">
          <p className="text-sm tracking-[0.35em] text-blue-500 mb-4 uppercase">
            Industrial Intelligence
          </p>

          <h2 className="text-4xl md:text-6xl font-serif font-semibold mb-6 leading-tight">
            Smart Manufacturing <br />
            <span className="text-blue-500">Insights & Control</span>
          </h2>

          <p className="text-gray-400 text-lg leading-relaxed">
            A unified intelligence layer to monitor performance, predict issues,
            and optimize industrial manufacturing operations in real time.
          </p>
        </div>

        {/* ================= IMAGE PANELS ================= */}
        <div className="grid md:grid-cols-2 gap-16 mb-28">
          {[
            {
              img: "/images/industry-auto.jpg",
              title: "Advanced Automation",
              desc: "High-speed automated production lines with real-time intelligence.",
            },
            {
              img: "/images/industry-heavy.jpg",
              title: "Heavy Industrial Systems",
              desc: "Robust machinery engineered for continuous, high-load operations.",
            },
          ].map((item, index) => (
            <div
              key={index}
              className="animate group relative h-[420px] rounded-3xl overflow-hidden
                         border border-white/10 bg-black
                         hover:border-blue-500/40
                         transition-all duration-500"
            >
              <Image
                src={item.img}
                alt={item.title}
                fill
                className="object-cover scale-105 group-hover:scale-110 transition-transform duration-700"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t 
                              from-black via-black/40 to-transparent" />

              {/* Content */}
              <div className="absolute bottom-0 p-8">
                <h3 className="text-2xl font-semibold mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-300 text-sm max-w-md">
                  {item.desc}
                </p>
              </div>

              {/* Glow */}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0
                           opacity-0 group-hover:opacity-100
                           transition duration-500
                           shadow-[0_0_80px_rgba(59,130,246,0.25)]"
              />
            </div>
          ))}
        </div>

        {/* ================= FEATURE GRID ================= */}
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-10">
          {[
            {
              title: "Real-time Machine Monitoring",
              text: "Live visibility across machines, sensors, and production lines.",
            },
            {
              title: "Predictive Maintenance",
              text: "AI-powered alerts that prevent downtime before failures occur.",
            },
            {
              title: "Production Analytics",
              text: "Measure output, utilization, and efficiency with precision.",
            },
            {
              title: "Digital Twin Simulation",
              text: "Simulate workflows and optimize performance virtually.",
            },
            {
              title: "Energy Optimization",
              text: "Reduce power consumption and operational cost intelligently.",
            },
            {
              title: "Unified Control Dashboard",
              text: "Single interface to manage machines, data, and processes.",
            },
          ].map((item, index) => (
            <div
              key={index}
              className="animate group rounded-2xl p-6
                         bg-white/5 backdrop-blur
                         border border-white/10
                         hover:border-blue-500/40
                         hover:bg-white/10
                         transition-all duration-500"
            >
              <div className="w-2.5 h-2.5 rounded-full bg-blue-500 mb-4" />

              <h4 className="font-semibold text-lg mb-2">
                {item.title}
              </h4>

              <p className="text-gray-400 text-sm leading-relaxed">
                {item.text}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
