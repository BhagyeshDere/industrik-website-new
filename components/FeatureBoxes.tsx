"use client";

import { Gauge, PlugZap, Activity, Layers } from "lucide-react";

const features = [
  {
    icon: Gauge,
    title: "Real-Time Performance Monitoring",
    text: "Identify underperformance and root-cause issues instantly across industrial machines.",
  },
  {
    icon: PlugZap,
    title: "Smart IoT Connectivity",
    text: "Connect all machine parameters using next-generation industrial IoT systems.",
  },
  {
    icon: Activity,
    title: "Predictive Maintenance",
    text: "Reduce downtime through AI-driven maintenance workflows and alerts.",
  },
  {
    icon: Layers,
    title: "Seamless Software Integration",
    text: "Integrates smoothly with ERP, MES, and third-party industrial software.",
  },
];

export default function FeatureBoxes() {
  return (
    <section className="section py-32 bg-[#0f1115]">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* ================= HEADER ================= */}
        <div className="text-center max-w-3xl mx-auto mb-20 animate-up">
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6">
            Smart Manufacturing{" "}
            <span className="text-blue-500">Capabilities</span>
          </h2>

          <p className="text-gray-400 text-lg leading-relaxed">
            INDUSTRIK combines intelligent automation, real-time analytics,
            and industrial-grade software to power next-generation manufacturing.
          </p>
        </div>

        {/* ================= FEATURE BOXES ================= */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="animate-card group bg-[#1a1d23] border border-white/5
                           rounded-2xl p-8 transition-all duration-300
                           hover:border-blue-500/40 hover:-translate-y-2
                           hover:shadow-[0_20px_40px_rgba(59,130,246,0.15)]"
              >
                {/* Icon */}
                <Icon className="w-8 h-8 text-emerald-400 mb-6" />

                {/* Title */}
                <h3 className="text-white font-semibold text-lg mb-3">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="text-gray-400 text-sm leading-relaxed">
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
