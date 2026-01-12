"use client";

import Image from "next/image";

export default function QualityPage() {
  return (
    <main className="pt-36 bg-black text-white overflow-hidden">

      {/* ================= HERO ================= */}
      <section className="max-w-7xl mx-auto px-6 mb-36">
        <p className="text-sm tracking-[0.4em] text-blue-500 uppercase mb-6">
          Quality & Compliance
        </p>

        <h1 className="text-4xl md:text-6xl font-serif font-semibold mb-8">
          Uncompromising{" "}
          <span className="text-blue-500">Quality Standards</span>
        </h1>

        <p className="text-gray-400 max-w-3xl text-lg leading-relaxed">
          Every INDUSTRIK machine is built under strict quality governance,
          ensuring precision, safety, compliance, and long-term industrial
          reliability across global markets.
        </p>
      </section>

      {/* ================= CERTIFICATIONS ================= */}
      <section className="section bg-[#0b0f14]">
        <div className="max-w-7xl mx-auto px-6">

          <div className="mb-20 text-center">
            <p className="text-sm tracking-[0.35em] text-blue-500 uppercase mb-4">
              Certifications
            </p>
            <h2 className="text-3xl md:text-4xl font-serif font-semibold">
              Globally Certified
            </h2>
          </div>

          <div className="grid md:grid-cols-4 gap-10">
            {[
              "ISO 9001 : Quality Management",
              "CE Certification",
              "IEC Electrical Standards",
              "Industry 4.0 Ready",
            ].map((item) => (
              <div
                key={item}
                className="
                  bg-white/5 backdrop-blur
                  border border-white/10
                  rounded-2xl p-8
                  hover:border-blue-500/40 transition
                "
              >
                <h3 className="text-lg font-semibold text-blue-400 mb-3">
                  {item.split(":")[0]}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {item.split(":")[1] || "Certified compliance with global standards."}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ================= COMPLIANCE ================= */}
      <section className="section bg-black">
        <div className="max-w-7xl mx-auto px-6">

          <div className="mb-20 text-center">
            <p className="text-sm tracking-[0.35em] text-blue-500 uppercase mb-4">
              Compliance
            </p>
            <h2 className="text-3xl md:text-4xl font-serif font-semibold">
              Industry Standards We Follow
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-14">
            {[
              {
                title: "Safety Regulations",
                text: "Machines comply with international safety directives and risk mitigation norms.",
              },
              {
                title: "Electrical & Controls",
                text: "PLC, automation, and electrical systems validated against IEC standards.",
              },
              {
                title: "Environmental Compliance",
                text: "Energy efficiency and sustainable manufacturing practices followed.",
              },
            ].map((item) => (
              <div key={item.title}>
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

      {/* ================= QUALITY PROCESS ================= */}
      <section className="section bg-[#0b0f14]">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-20 items-center">

          <div>
            <h2 className="text-3xl md:text-4xl font-serif font-semibold mb-6">
              Multi-Stage Quality Control
            </h2>

            <p className="text-gray-400 mb-8 leading-relaxed">
              Quality assurance is embedded at every phase of manufacturing,
              from material sourcing to final dispatch.
            </p>

            <ul className="space-y-4 text-gray-300">
              <li>✔ Incoming material inspection</li>
              <li>✔ Precision machining verification</li>
              <li>✔ Electrical & control system testing</li>
              <li>✔ Load & endurance trials</li>
              <li>✔ Final compliance certification</li>
            </ul>
          </div>

          <div className="relative h-[420px] rounded-3xl overflow-hidden shadow-2xl">
            <Image
              src="/images/quality-testing.jpg"
              alt="Quality Testing"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-black/30" />
          </div>

        </div>
      </section>

      {/* ================= REQUEST DOCUMENTATION ================= */}
      <section className="section bg-black">
        <div className="max-w-5xl mx-auto px-6 text-center">

          <p className="text-sm tracking-[0.35em] text-blue-500 uppercase mb-6">
            Documentation
          </p>

          <h2 className="text-3xl md:text-4xl font-serif font-semibold mb-10">
            Request Quality Documentation
          </h2>

          <p className="text-gray-400 max-w-2xl mx-auto mb-12 leading-relaxed">
            Access detailed certification records, inspection reports, and
            compliance documentation for your machines.
          </p>

          <a
            href="/contact"
            className="
              inline-block px-12 py-4
              bg-blue-600 hover:bg-blue-700
              text-lg font-semibold transition
            "
          >
            Request Documents
          </a>

        </div>
      </section>

    </main>
  );
}
