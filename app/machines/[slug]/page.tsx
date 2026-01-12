import Link from "next/link";
import Image from "next/image";

/* ================= MACHINE DATA ================= */
const MACHINE_DATA: Record<
  string,
  {
    title: string;
    image: string;
    description: string;
    specs: string[];
  }
> = {
  "cnc-milling-machine": {
    title: "CNC Milling Machine",
    image: "/images/machines/cnc.jpg",
    description:
      "High-precision CNC milling machine engineered for complex industrial manufacturing operations requiring accuracy, stability, and continuous performance.",
    specs: [
      "Accuracy: ±0.01 mm",
      "Spindle Speed: 12,000 RPM",
      "Material Compatibility: Steel, Aluminum, Alloys",
      "Control System: CNC / PLC",
      "Duty Cycle: 24/7 Industrial Operation",
    ],
  },

  "robotic-arm-system": {
    title: "Robotic Arm System",
    image: "/images/machines/robot.jpg",
    description:
      "Advanced robotic arm system designed for industrial automation, assembly, welding, and precision material handling applications.",
    specs: [
      "Payload Capacity: Up to 50 kg",
      "Reach Radius: 1800 mm",
      "Repeatability: ±0.02 mm",
      "Integration: Industry 4.0 Ready",
      "Operation Mode: Continuous Duty",
    ],
  },

  "hydraulic-press": {
    title: "Hydraulic Press",
    image: "/images/machines/press.jpg",
    description:
      "Heavy-duty hydraulic press built for forming, molding, and high-force industrial manufacturing applications.",
    specs: [
      "Press Force: Up to 500 Tons",
      "Frame: Reinforced Steel Structure",
      "Control System: Hydraulic + PLC",
      "Safety: Multi-layer Protection",
      "Application: Heavy Industrial Use",
    ],
  },

  "cnc-turning-lathe": {
    title: "CNC Turning Lathe",
    image: "/images/machines/lathe.jpg",
    description:
      "Precision CNC turning lathe designed for cylindrical components with high surface finish and dimensional accuracy.",
    specs: [
      "Turning Accuracy: ±0.01 mm",
      "Max Turning Diameter: 400 mm",
      "Spindle Speed: 4,500 RPM",
      "Material Support: Steel, Brass, Aluminum",
      "Operation: Continuous Production",
    ],
  },

  "laser-cutting-machine": {
    title: "Laser Cutting Machine",
    image: "/images/machines/laser.jpg",
    description:
      "High-speed laser cutting machine for sheet metal processing with exceptional edge quality and accuracy.",
    specs: [
      "Laser Type: Fiber Laser",
      "Cutting Thickness: Up to 20 mm",
      "Positioning Accuracy: ±0.02 mm",
      "Automation: Auto Sheet Loader",
      "Application: Sheet Metal Processing",
    ],
  },

  "vertical-machining-center": {
    title: "Vertical Machining Center (VMC)",
    image: "/images/machines/vmc.jpg",
    description:
      "High-performance vertical machining center for multi-axis milling operations with superior rigidity.",
    specs: [
      "Axes: 3 / 4 / 5 Axis",
      "Spindle Speed: 15,000 RPM",
      "Tool Changer: 24 Tools",
      "Control: CNC Controller",
      "Application: Precision Components",
    ],
  },

  "injection-molding-machine": {
    title: "Injection Molding Machine",
    image: "/images/machines/molding.jpg",
    description:
      "Industrial injection molding machine optimized for high-volume plastic component manufacturing.",
    specs: [
      "Clamping Force: Up to 300 Tons",
      "Injection Pressure: High Precision",
      "Material Support: Thermoplastics",
      "Cycle Time: Optimized for Mass Production",
      "Operation: Automated",
    ],
  },

  "sheet-metal-bending-machine": {
    title: "Sheet Metal Bending Machine",
    image: "/images/machines/bending.jpg",
    description:
      "Precision bending machine for sheet metal forming with programmable bending accuracy.",
    specs: [
      "Bending Length: Up to 3,000 mm",
      "Control: CNC Back Gauge",
      "Accuracy: ±0.02 mm",
      "Application: Sheet Metal Fabrication",
      "Operation: Industrial Continuous",
    ],
  },
};

/* ================= PAGE PROPS ================= */
type PageProps = {
  params: Promise<{ slug: string }>;
};

/* ================= PAGE ================= */
export default async function MachineDetailPage({ params }: PageProps) {
  const { slug } = await params; // ✅ Required for Next.js App Router
  const machine = MACHINE_DATA[slug];

  if (!machine) {
    return (
      <div className="pt-32 text-center">
        <h1 className="text-3xl font-bold mb-4">Machine Not Found</h1>
        <Link href="/machines" className="text-blue-600 underline">
          Back to Machines
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-32 max-w-6xl mx-auto px-6">
      {/* ================= TITLE ================= */}
      <h1 className="text-4xl font-bold mb-8">{machine.title}</h1>

      {/* ================= IMAGE ================= */}
      <div className="relative w-full h-[420px] rounded-2xl overflow-hidden mb-12 shadow-xl">
        <Image
          src={machine.image}
          alt={machine.title}
          fill
          className="object-cover"
          priority
        />
      </div>

      {/* ================= DESCRIPTION ================= */}
      <p className="text-gray-700 max-w-3xl mb-12 leading-relaxed text-lg">
        {machine.description}
      </p>

      {/* ================= SPECIFICATIONS ================= */}
      <section className="bg-gray-100 rounded-2xl p-10">
        <h2 className="text-2xl font-bold mb-8">
          Technical Specifications
        </h2>

        <ul className="grid md:grid-cols-2 gap-4 text-gray-700 text-lg">
          {machine.specs.map((spec) => (
            <li key={spec}>✔ {spec}</li>
          ))}
        </ul>
      </section>

      {/* ================= BACK LINK ================= */}
      <div className="mt-14">
        <Link
          href="/machines"
          className="inline-block text-blue-600 hover:underline text-lg"
        >
          ← Back to Machines
        </Link>
      </div>
    </div>
  );
}
