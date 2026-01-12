"use client";

export default function MachineCompareTable() {
  const machines = [
    {
      name: "CNC Milling Machine",
      accuracy: "±0.01 mm",
      automation: "Semi / Full",
      capacity: "Medium",
      application: "Precision Parts",
    },
    {
      name: "CNC Turning Lathe",
      accuracy: "±0.02 mm",
      automation: "Semi",
      capacity: "Medium",
      application: "Cylindrical Parts",
    },
    {
      name: "VMC (Vertical Machining Center)",
      accuracy: "±0.008 mm",
      automation: "Full",
      capacity: "High",
      application: "Complex Components",
    },
    {
      name: "Laser Cutting Machine",
      accuracy: "±0.05 mm",
      automation: "Full",
      capacity: "High",
      application: "Sheet Metal Cutting",
    },
    {
      name: "Hydraulic Press",
      accuracy: "±0.1 mm",
      automation: "Semi",
      capacity: "Very High",
      application: "Forming & Pressing",
    },
    {
      name: "Robotic Arm System",
      accuracy: "±0.03 mm",
      automation: "Full",
      capacity: "High",
      application: "Automation & Handling",
    },
    {
      name: "Injection Molding Machine",
      accuracy: "±0.02 mm",
      automation: "Full",
      capacity: "Very High",
      application: "Plastic Components",
    },
    {
      name: "Sheet Metal Bending Machine",
      accuracy: "±0.05 mm",
      automation: "Semi",
      capacity: "High",
      application: "Metal Fabrication",
    },
  ];

  return (
    <div className="overflow-x-auto rounded-2xl border bg-white shadow">
      <table className="w-full border-collapse text-left">
        <thead className="bg-gray-900 text-white">
          <tr>
            <th className="p-4 text-sm uppercase tracking-wide">
              Machine
            </th>
            <th className="p-4 text-sm uppercase tracking-wide">
              Accuracy
            </th>
            <th className="p-4 text-sm uppercase tracking-wide">
              Automation
            </th>
            <th className="p-4 text-sm uppercase tracking-wide">
              Capacity
            </th>
            <th className="p-4 text-sm uppercase tracking-wide">
              Application
            </th>
          </tr>
        </thead>

        <tbody>
          {machines.map((machine, index) => (
            <tr
              key={machine.name}
              className={`border-b last:border-none
                ${index % 2 === 0 ? "bg-gray-50" : "bg-white"}
                hover:bg-blue-50 transition`}
            >
              <td className="p-4 font-semibold text-gray-900">
                {machine.name}
              </td>
              <td className="p-4 text-gray-700">
                {machine.accuracy}
              </td>
              <td className="p-4 text-gray-700">
                {machine.automation}
              </td>
              <td className="p-4 text-gray-700">
                {machine.capacity}
              </td>
              <td className="p-4 text-gray-700">
                {machine.application}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
