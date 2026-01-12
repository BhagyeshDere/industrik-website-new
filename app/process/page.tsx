"use client";

export default function ProcessPage() {
  const steps = [
    {
      step: "01",
      title: "Design & Engineering",
      description:
        "Our engineering team collaborates closely with clients to transform requirements into optimized industrial designs using advanced digital tools.",
      features: [
        "3D CAD Modeling",
        "Flow Simulation",
        "Capacity Planning",
        "Custom Configuration",
      ],
    },
    {
      step: "02",
      title: "Precision Fabrication",
      description:
        "High-precision fabrication using CNC machining centers and premium-grade materials to achieve micron-level accuracy.",
      features: [
        "CNC Machining",
        "Laser Cutting",
        "Material Traceability",
        "Tolerance Control",
      ],
    },
    {
      step: "03",
      title: "Assembly & Automation",
      description:
        "Integrated mechanical, electrical, and automation assembly to deliver intelligent, production-ready machines.",
      features: [
        "Mechanical Assembly",
        "PLC Integration",
        "Robotics & Sensors",
        "System Calibration",
      ],
    },
    {
      step: "04",
      title: "Quality Testing",
      description:
        "Every machine undergoes rigorous testing under real-world operating conditions to ensure reliability and compliance.",
      features: [
        "Load Testing",
        "Safety Validation",
        "Performance Benchmarking",
        "Endurance Testing",
      ],
    },
    {
      step: "05",
      title: "Packaging & Dispatch",
      description:
        "Industrial-grade packaging and global logistics ensure machines arrive safely and ready for installation.",
      features: [
        "Protective Packaging",
        "Export Compliance",
        "Global Logistics",
        "On-Time Delivery",
      ],
    },
  ];

  return (
    <main className="bg-black text-white overflow-hidden">

      {/* ================= HERO ================= */}
      <section className="pt-40 pb-32">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-sm tracking-[0.35em] text-blue-500 uppercase mb-6">
            Manufacturing Process
          </p>

          <h1 className="text-4xl md:text-6xl font-serif font-semibold mb-8">
            From Concept to{" "}
            <span className="text-blue-500">Industrial Reality</span>
          </h1>

          <p className="text-gray-400 max-w-3xl text-lg leading-relaxed">
            A structured, technology-driven workflow designed to deliver
            precision-engineered industrial machines at scale.
          </p>
        </div>
      </section>

      {/* ================= PROCESS SECTIONS ================= */}
      {steps.map((item, index) => {
        const isGray = index % 2 !== 0;

        return (
          <section
            key={item.step}
            className={`relative py-32 ${
              isGray ? "bg-[#0b0f14]" : "bg-black"
            }`}
          >
            <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-20 items-center">

              {/* LEFT CONTENT */}
              <div>
                <div className="text-blue-500/30 text-[120px] font-serif leading-none mb-6">
                  {item.step}
                </div>

                <h2 className="text-3xl md:text-4xl font-serif font-semibold mb-6">
                  {item.title}
                </h2>

                <p className="text-gray-400 text-lg leading-relaxed max-w-xl">
                  {item.description}
                </p>
              </div>

              {/* RIGHT FEATURE BOXES */}
              <div className="grid sm:grid-cols-2 gap-6">
                {item.features.map((feature) => (
                  <div
                    key={feature}
                    className="
                      bg-white/5 backdrop-blur
                      border border-white/10
                      rounded-xl px-6 py-5
                      hover:border-blue-500/40
                      transition
                    "
                  >
                    <p className="text-white font-medium">
                      {feature}
                    </p>
                  </div>
                ))}
              </div>

            </div>

            {/* Subtle divider */}
            <div
              aria-hidden
              className="absolute inset-x-0 bottom-0 h-px
                         bg-gradient-to-r from-transparent via-white/10 to-transparent"
            />
          </section>
        );
      })}
    </main>
  );
}
