export type ProjectStatus = "Completed" | "In progress"

export type Project = {
  id: string
  title: string
  client: string
  overseaPartner?: string
  service: string
  status: ProjectStatus
  image: string
  gallery?: string[]
}

const defaultImage = "/industrial-engineering-facility-oil-gas.jpg"

export const projects: Project[] = [
  {
    id: "1",
    title: "Agada NAG Commissioning Support Services",
    client: "Tulcan / Makon",
    service:
      "Supply of R290 grade propane (6,000L), construction of discharge header and racks, assembly of discharge pumps, charging of R290 to Train 1 screw compressor, and installation of cables and field instruments.",
    status: "Completed",
    image: defaultImage,
  },
  {
    id: "2",
    title: "Supply of Telecoms, Electrical & Instrumentation Site Materials",
    client: "METAS",
    service: "Supply of telecoms, electrical, and instrumentation site materials.",
    status: "Completed",
    image: defaultImage,
  },
  {
    id: "3",
    title: "Integrated Gas Plant Sapele Project",
    client: "Metas / Eltem Metering Technology & Automation Solutions Ltd",
    service: "Design and supply of gas analyzer and gas chromatograph for gas analysis.",
    status: "Completed",
    image: defaultImage,
  },
  {
    id: "4",
    title: "Seplat Sapele Gas Plant Project (100MMScfd Processing Capacity)",
    client: "DGS / Seplat",
    service:
      "Project management consultancy services to primary contractor DGS Integrated Project Ser Ltd, covering engineering, procurement, installation, and commissioning of the gas plant.",
    status: "In progress",
    image: defaultImage,
  },
  {
    id: "5",
    title: "Instrumentation & Electrical Work at Oben",
    client: "Eltem",
    service: "Site installation support services.",
    status: "Completed",
    image: defaultImage,
  },
  {
    id: "6",
    title: "Okpoho-Okono Instrumentation Project",
    client: "Melcurt / NPDC",
    service:
      "Supply of control valves, pressure safety valves, pig signallers, junction boxes, liter regulators, bursting discs, and other bulk materials.",
    status: "Completed",
    image: defaultImage,
  },
  {
    id: "7",
    title: "ANOH NNPC Project - First Batch",
    client: "Oilserve / SPDC",
    service: "Supply of four ultrasonic pig signallers for ANOH SPDC project.",
    status: "Completed",
    image: defaultImage,
  },
  {
    id: "8",
    title: "ANOH NNPC Project - Second Batch",
    client: "Oilserve / SPDC",
    service: "Second batch supply of four ultrasonic pig signallers for ANOH SPDC project.",
    status: "Completed",
    image: defaultImage,
  },
  {
    id: "9",
    title: "TGQ-22116 & 17: Screw Compressor Engine Driven & Motor Driven",
    client: "Midwestern",
    overseaPartner: "Mayekawa USA / Technogas USA (www.technogasusa.com)",
    service:
      "Integration of field panel to control room, including field installation of fibre optic telecommunication cables and electrical cables. Design, supply, and delivery of two screw compressors with full lubrication, cooling, fuel gas, and control systems for control room integration.",
    status: "In progress",
    image: defaultImage,
  },
  {
    id: "10",
    title: "EPC for the Gbaran Nodal Compression Project (Balance Train 2 Valves)",
    client: "Fivox Nigeria / Lee Engineering",
    overseaPartner: "Hawa Valves India",
    service: "Supply of Balance Train 2 manual valves for the Gbaran Nodal Compression Project.",
    status: "In progress",
    image: defaultImage,
  },
  {
    id: "11",
    title: "EPC for the Gbaran Nodal Compression Project (Process Modification)",
    client: "Fivox Nigeria / Lee Engineering",
    overseaPartner: "Hawa Valves India",
    service:
      "Supply of manual valves for engineering process modification for the Gbaran Nodal Compression Project.",
    status: "In progress",
    image: defaultImage,
  },
  {
    id: "12",
    title: "Gbaran Single Well Opportunity",
    client: "Fivox Nigeria / Lee Engineering",
    overseaPartner: "Hawa Valves India",
    service: "Supply of shutdown valves and manual valves.",
    status: "In progress",
    image: defaultImage,
  },
  {
    id: "13",
    title: "Midwestern Process Gas Compressor Project - Operational Spares",
    client: "Midwestern Oil and Gas",
    overseaPartner: "Technogas USA",
    service: "Procurement and supply of two years of operational and commissioning spares.",
    status: "In progress",
    image: defaultImage,
  },
  {
    id: "14",
    title: "Midwestern Process Gas Compressor Project - Power Systems",
    client: "Midwestern Oil and Gas",
    overseaPartner: "Schneider Electric",
    service: "Procurement and supply of VFD, transformers, and panel enclosure.",
    status: "In progress",
    image: defaultImage,
  },
  {
    id: "15",
    title: "ANOH AGPC Project",
    client: "DGS / Seplat",
    overseaPartner: "WASSCO",
    service: "Supply of piping bulk materials, fittings, gaskets, and transmitters.",
    status: "Completed",
    image: defaultImage,
  },
  {
    id: "16",
    title: "Completion of 3MMscfd Screw Compressors (2 units)",
    client: "Midwestern Oil and Gas Limited",
    service: "Completion, delivery, and spares for two 3MMscfd screw compressors with coolers and operating spares.",
    status: "Completed",
    image: "/projects/16/compressor-1.jpg",
    gallery: [
      "/projects/16/compressor-1.jpg",
      "/projects/16/compressor-2.jpg",
      "/projects/16/compressor-3.jpg",
      "/projects/16/compressor-4.jpg",
      "/projects/16/compressor-5.jpg",
      "/projects/16/compressor-6.jpg",
      "/projects/16/compressor-7.jpg",
    ],
  },
]
