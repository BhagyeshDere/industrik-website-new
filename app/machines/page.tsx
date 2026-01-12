import MachineCard from "@/components/MachineCard";
import MachineCompareTable from "@/components/MachineCompareTable";
import CapabilitiesSection from "./CapabilitiesSection";

export default function MachinesPage() {
  return (
    <main className="bg-black text-white overflow-hidden">

      {/* ================= PAGE HEADER ================= */}
      <section className="relative pt-40 pb-32">
        <div
          aria-hidden
          className="absolute inset-0
                     bg-[radial-gradient(120%_80%_at_50%_0%,rgba(59,130,246,0.18),transparent_65%)]"
        />

        <div className="relative max-w-7xl mx-auto px-6">
          <p className="text-sm tracking-[0.35em] text-blue-500 mb-6 uppercase">
            Our Capabilities
          </p>

          <h1 className="text-4xl md:text-6xl font-serif font-semibold mb-10">
            Industrial Machines{" "}
            <span className="text-blue-500">Engineered for Scale</span>
          </h1>

          <p className="text-gray-300 max-w-4xl text-lg leading-relaxed">
            INDUSTRIK designs and manufactures a comprehensive range of
            industrial machines engineered for precision, automation,
            durability, and continuous heavy-duty manufacturing environments.
          </p>
        </div>
      </section>

      {/* ================= MACHINE GRID ================= */}
<section className="relative py-36 bg-black overflow-hidden">
  {/* Subtle background glow */}
  <div
    aria-hidden
    className="absolute inset-0
               bg-[radial-gradient(100%_70%_at_50%_0%,rgba(59,130,246,0.12),transparent_65%)]"
  />

  <div className="relative max-w-7xl mx-auto px-6">
    {/* Header */}
    <div className="text-center mb-24">
      <p className="text-sm tracking-[0.35em] text-blue-500 mb-6 uppercase">
        Our Product Range
      </p>

      <h2 className="text-4xl md:text-6xl font-serif font-semibold">
        Industrial Machines Portfolio
      </h2>
    </div>

    {/* Grid */}
    <div className="grid gap-14 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
      <MachineCard title="CNC Milling Machine" img="/images/machines/cnc.jpg" slug="cnc-milling-machine" />
      <MachineCard title="Robotic Arm System" img="/images/machines/robot.jpg" slug="robotic-arm-system" />
      <MachineCard title="Hydraulic Press" img="/images/machines/press.jpg" slug="hydraulic-press" />
      <MachineCard title="CNC Turning Lathe" img="/images/machines/lathe.jpg" slug="cnc-turning-lathe" />
      <MachineCard title="Laser Cutting Machine" img="/images/machines/laser.jpg" slug="laser-cutting-machine" />
      <MachineCard title="Vertical Machining Center (VMC)" img="/images/machines/vmc.jpg" slug="vertical-machining-center" />
      <MachineCard title="Injection Molding Machine" img="/images/machines/molding.jpg" slug="injection-molding-machine" />
      <MachineCard title="Sheet Metal Bending Machine" img="/images/machines/bending.jpg" slug="sheet-metal-bending-machine" />
    </div>
  </div>
</section>

{/* ================= COMPARE MACHINES ================= */}
<section className="relative py-40 bg-[#0b0f14] overflow-hidden">
  {/* Background texture */}
  <div
    aria-hidden
    className="absolute inset-0
               bg-[radial-gradient(90%_60%_at_50%_0%,rgba(59,130,246,0.10),transparent_70%)]"
  />

  <div className="relative max-w-7xl mx-auto px-6">
    {/* Header */}
    <div className="text-center mb-24">
      <p className="text-sm tracking-[0.35em] text-blue-500 mb-6 uppercase">
        Technical Overview
      </p>

      <h2 className="text-4xl md:text-6xl font-serif font-semibold mb-6">
        Compare Our Machines
      </h2>

      <p className="text-gray-400 max-w-3xl mx-auto text-lg leading-relaxed">
        Evaluate performance, capacity, and technical specifications
        across our industrial machine portfolio to identify the right
        solution for your manufacturing needs.
      </p>
    </div>

    {/* Table */}
    <div className="relative">
      <MachineCompareTable />
    </div>
  </div>
</section>


      {/* ================= WHY CHOOSE ================= */}
      <section className="py-36">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <p className="text-sm tracking-[0.35em] text-blue-500 mb-6 uppercase">
              Why INDUSTRIK
            </p>
            <h2 className="text-4xl md:text-5xl font-serif font-semibold">
              Built for Industrial Excellence
            </h2>
          </div>

          <div className="grid md:grid-cols-4 gap-12">
            {[
              {
                no: "01",
                title: "Precision Engineering",
                text: "Micron-level accuracy achieved through advanced CAD design, simulation, and calibration.",
              },
              {
                no: "02",
                title: "Industrial Durability",
                text: "Heavy-duty frames and premium materials built for continuous 24/7 operation.",
              },
              {
                no: "03",
                title: "Smart Automation",
                text: "Integrated automation and intelligent control systems maximize efficiency.",
              },
              {
                no: "04",
                title: "Global Support",
                text: "Installation, training, maintenance, and worldwide technical assistance.",
              },
            ].map((item) => (
              <div
                key={item.no}
                className="relative group rounded-3xl
                           bg-white/5 backdrop-blur-xl
                           border border-white/10
                           p-10 overflow-hidden
                           hover:border-blue-500/40
                           hover:shadow-2xl transition"
              >
                <span className="absolute -top-6 -right-4 text-[96px]
                                 font-extrabold text-blue-500/10 select-none">
                  {item.no}
                </span>

                <div className="h-1 w-14 bg-blue-500 mb-8
                                group-hover:w-24 transition-all" />

                <h3 className="text-xl font-semibold mb-4">
                  {item.title}
                </h3>

                <p className="text-gray-300 leading-relaxed">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CAPABILITIES (DARK SECTION) ================= */}
      <CapabilitiesSection />

      
      {/* ================= FINAL CTA ================= */}
      <section className="relative py-40 text-center">
        <div
          aria-hidden
          className="absolute inset-0
                     bg-[radial-gradient(120%_80%_at_50%_0%,rgba(59,130,246,0.22),transparent_65%)]"
        />

        <div className="relative max-w-4xl mx-auto px-6">
          <p className="text-sm tracking-[0.35em] text-blue-500 mb-6 uppercase">
            Custom Engineering
          </p>

          <h2 className="text-4xl md:text-6xl font-serif font-semibold mb-12">
            Need a Custom Industrial Solution?
          </h2>

          <p className="text-gray-300 max-w-3xl mx-auto mb-14 text-lg">
            Our engineering team works closely with manufacturers to design
            custom machines tailored to specific production requirements.
          </p>

          <a
            href="/contact"
            className="inline-block bg-blue-600 hover:bg-blue-700
                       px-14 py-5 text-lg font-semibold transition"
          >
            Contact Our Experts
          </a>
        </div>
      </section>

    </main>
  );
}
