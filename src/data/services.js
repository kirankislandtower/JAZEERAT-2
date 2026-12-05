// Single source of truth for the 10 service pages.
// Used by Services.jsx, ServiceDetail.jsx, the home "What We Do" cards and
// scripts/prerender-meta.mjs (build-time SEO tags). Plain data only — icons are
// mapped from `icon` keys inside the components.
//
// FAQ answers only restate facts already published on this site.

export const SERVICE_GROUPS = [
  { key: 'design', label: 'Design & Engineering' },
  { key: 'cutting', label: 'Cutting & Machining' },
  { key: 'fabrication', label: 'Fabrication' },
  { key: 'site', label: 'Finishing & Site' },
]

// Old URLs that were renamed for SEO. Vercel 301-redirects these (vercel.json);
// ServiceDetail also redirects them client-side so local dev behaves the same.
export const SERVICE_SLUG_ALIASES = {
  'fabrication-facility': 'structural-steel-fabrication',
  'advanced-machinery': 'plate-bending-rolling',
  'cnc-laser-cutting': 'cnc-laser-plasma-cutting',
}

export const SERVICES = [
  {
    slug: 'estimation-takeoff',
    icon: 'ruler',
    group: 'design',
    title: 'Estimation & Material Takeoff',
    seoTitle: 'Material Takeoff & Steel Estimation Services UAE | JAH Steel',
    metaDescription:
      'Material takeoff (MTO) and quantity takeoff for UAE steel tenders: tonnage by member, nesting and cost plans from your drawings or Tekla model.',
    h1: 'Steel Estimation & Material Takeoff Services in the UAE',
    label: 'Design capabilities',
    desc: 'We provide accurate estimation and material takeoff services through detailed drawing and specification analysis. Our precise quantity calculations support cost control, efficient procurement, reduced waste, and effective project planning.',
    intro:
      'Accurate steel quantities decide whether a tender wins and whether the job makes money. Our estimation team in Sharjah prepares material takeoffs from your drawings or Tekla model, with tonnage by member, nesting plans to cut scrap, and a cost breakdown you can tender with.',
    spec: 'Accurate MTO & estimation',
    video: '/assets/about-hero.mp4',
    poster: '/assets/assetsJazeerat/IMG_9079.webp',
    overviewHeading: 'Takeoffs you can tender with.',
    overview:
      'Our dedicated estimation team provides contractors with rapid, precise quantity takeoffs. We analyze design drawings to optimize steel nesting and reduce scrap percentages, ensuring competitive bidding and transparent material costs.',
    capabilities: [
      'Detail-level Material Takeoffs (MTO)',
      'Advanced Steel Nesting & Scrap Optimization',
      'Cost Planning & Value Engineering',
      'Preliminary Connection Design Assumptions',
      'Logistics & Freight Cost Modeling',
    ],
    machinery: [
      { name: 'Tekla Structures', cap: 'Automated 3D quantity extraction' },
      { name: 'PowerFab', cap: 'Material allocation & tracking' },
    ],
    standards: 'AISC Code of Standard Practice',
    details: [
      { heading: 'How our estimation team works', body: 'Every enquiry goes to our estimation team, whether it arrives through the website, email, WhatsApp or a phone call. The estimators work with our design and detailing team and our production team, so the price reflects how the steel will really be fabricated and installed. We use Tekla and Tekla PowerFab to prepare quantities quickly and accurately.' },
      { heading: 'From quote to production', body: 'When a job is awarded, the same quantities and model pass to detailing and production, so nothing is counted twice. Our project management team then plans the timeline, workforce and materials in Primavera P6 and keeps you updated as the work moves through the workshop.' },
    ],
    faqs: [
      {
        q: 'What do you need from me to prepare a steel takeoff?',
        a: 'Send your structural drawings (PDF or DWG) or a Tekla/IFC model, together with the project specification. The more complete the drawings, the more precise the quantities.',
      },
      {
        q: 'What does your material takeoff include?',
        a: 'Detail-level quantities by member, nesting plans to reduce scrap, cost planning and value-engineering notes, and logistics and freight cost modelling.',
      },
      {
        q: 'How quickly can I get a cost estimate?',
        a: 'Send us your drawings and our team aims to return a cost estimate within 24 hours.',
      },
      {
        q: 'Who prepares the estimate?',
        a: 'Our estimation engineers prepare it, working with the design and detailing team and the production team so that the quantities and the price match how the job will be built.',
      },
    ],
    related: ['structural-design-engineering', 'design-detailing'],
  },
  {
    slug: 'structural-design-engineering',
    icon: 'pen',
    group: 'design',
    title: 'Structural Design & Engineering',
    seoTitle: 'Structural Steel Design & Engineering UAE | JAH Steel',
    metaDescription:
      'Structural steel design in the UAE: analysis, connection design and value engineering for warehouses, platforms, canopies and complex structures.',
    h1: 'Structural Steel Design & Engineering in the UAE',
    label: 'Design capabilities',
    desc: 'Our experienced structural engineers deliver innovative steel design solutions, including structural analysis, complex and iconic structures, and value engineering. We optimize performance, safety, material efficiency, and constructability for successful project execution.',
    intro:
      'Our structural engineers design steel structures that are safe, economical and simple to fabricate. Because design, detailing and fabrication happen in the same Sharjah workshop, every member is sized with the shop floor in mind, which reduces tonnage and site rework.',
    spec: 'Innovative steel design',
    video: '/assets/about-hero.mp4',
    poster: '/assets/assetsJazeerat/IMG_9084.webp',
    overviewHeading: 'Designed to be built.',
    overview:
      'We offer full-scale structural design services tailored to commercial, industrial, and architectural projects. Our engineering team leverages cutting-edge analysis software to optimize member sizes, reduce overall tonnage, and verify structural integrity against seismic and wind loads.',
    capabilities: [
      'Comprehensive Structural Analysis',
      'Wind & Seismic Load Modeling',
      'Value Engineering for Tonnage Reduction',
      'Connection Design Verification',
      'Design Calculations & Drawings',
    ],
    machinery: [
      { name: 'STAAD.Pro Connect', cap: 'Advanced 3D structural analysis' },
      { name: 'ETABS & SAP2000', cap: 'Seismic & wind load simulations' },
    ],
    standards: 'AISC 360-16 / IBC / ASCE 7',
    details: [
      { heading: 'Design with fabrication in mind', body: 'Our design and detailing team studies the scope of each project with the sales and estimation team, then designs the steelwork to fit what the client needs. Because the same company details, fabricates and erects the steel, the design accounts for how each member will be cut, welded, transported and lifted.' },
      { heading: 'What we design', body: 'We design heavy and light steel structures: pre-engineered buildings, hot rolled steel frames, warehouses, factories, showrooms, cold stores and data centres, as well as storage tanks, silos, platforms and the pipe support structures used in district cooling plants.' },
    ],
    faqs: [
      {
        q: 'Can you value-engineer an existing steel design?',
        a: 'Yes. Value engineering for tonnage reduction is one of our core services: we review member sizes and connections to cut steel weight while keeping the structure safe and buildable.',
      },
      {
        q: 'Which software do you use for structural analysis?',
        a: 'Our engineers use STAAD.Pro Connect for 3D structural analysis and ETABS and SAP2000 for seismic and wind load simulations.',
      },
      {
        q: 'Which design codes do you work to?',
        a: 'We design to AISC 360-16, IBC and ASCE 7, or to the codes named in your project specification.',
      },
      {
        q: 'Do you fabricate and install what you design?',
        a: 'Yes. We provide design, detailing, supply, fabrication and on-site erection as one service, so one team is responsible from the first drawing to the finished structure.',
      },
    ],
    related: ['design-detailing', 'estimation-takeoff'],
  },
  {
    slug: 'design-detailing',
    icon: 'pen',
    group: 'design',
    title: 'Steel Detailing & Shop Drawings',
    seoTitle: 'Tekla Steel Detailing Services in UAE | JAH Steel',
    metaDescription:
      'Steel detailing in Tekla Structures and AutoCAD: 3D models, fabrication and erection drawings, and connection details for UAE projects.',
    h1: 'Steel Detailing & Shop Drawings (Tekla)',
    label: 'Design capabilities',
    desc: 'Using Tekla Structures and AutoCAD, we develop accurate 3D models, fabrication drawings, erection drawings, and connection details. With PowerFab for project tracking and production management, we ensure seamless coordination from design through fabrication and installation.',
    intro:
      'Good shop drawings are the difference between steel that bolts together on site and steel that gets cut and re-welded. Our detailing team builds a full Tekla 3D model of your structure, checks it for clashes, and issues fabrication and erection drawings plus NC files that feed our CNC machines directly.',
    spec: 'Tekla & AutoCAD detailing',
    video: '/assets/services-hero.mp4',
    poster: '/assets/assetsJazeerat/IMG_9079.webp',
    overviewHeading: 'A digital twin before the first cut.',
    overview:
      'Before manufacturing begins, our engineering department constructs a complete "digital twin" of the structure. We utilize Tekla Structures to detail connections, cross-verify drawing dimensions, and perform automated clash detection between steelwork and MEP systems.',
    capabilities: [
      '3D BIM Modeling (Tekla Structures)',
      'Fabrication & Erection Shop Drawings',
      'CNC Data Generation (NC/DXF files)',
      'Architecturally Exposed Structural Steel (AESS) Detailing',
      'Clash Detection & Resolution',
    ],
    machinery: [
      { name: 'Tekla Structures Licenses', cap: 'BIM modeling & shop detailing' },
      { name: 'AutoCAD', cap: 'Drafting & 2D verification' },
    ],
    standards: 'AISC Code of Standard Practice / BS EN 1090-2',
    details: [
      { heading: 'From the model to the shop floor', body: 'Our Tekla draughtsmen build the model and produce the fabrication drawings. Tekla PowerFab links that model to production, so the workshop cuts and assembles from the same information the detailers approved. Our engineers and technicians receive drawings and models on tablets and laptops, which keeps the latest revision in front of the people doing the work.' },
      { heading: 'What we detail', body: 'We detail structural frames and pre-engineered buildings, and also the miscellaneous steel that takes the most care on site: staircases, handrails and balcony railings, access platforms and catwalks, canopies, roof trusses and cladding support steel.' },
    ],
    faqs: [
      {
        q: 'What is the difference between shop drawings and erection drawings?',
        a: 'Shop (fabrication) drawings show each member with every cut, hole and weld so it can be made in the workshop. Erection drawings show where each marked member goes on site and how it connects.',
      },
      {
        q: 'Do you produce CNC files from the model?',
        a: 'Yes. Our Tekla models generate NC and DXF files that go straight to our CNC cutting and drilling machines, so parts match the drawings without manual marking.',
      },
      {
        q: 'Can you detail architecturally exposed steel (AESS)?',
        a: 'Yes. AESS detailing is one of our core capabilities, used on architectural facade and balcony steelwork.',
      },
      {
        q: 'Which software do you use for detailing?',
        a: 'Our detailing team uses Tekla and Tekla PowerFab for models and fabrication drawings, with AutoCAD for drafting and 2D checks.',
      },
    ],
    related: ['structural-design-engineering', 'cnc-laser-plasma-cutting'],
  },
  {
    slug: 'structural-steel-fabrication',
    icon: 'factory',
    group: 'fabrication',
    title: 'Structural Steel Fabrication',
    seoTitle: 'Structural Steel Fabrication in Sharjah | JAH Steel',
    metaDescription:
      'Portal frames, trusses, columns and beams cut, welded and painted in our Sharjah workshop, delivered site-ready across Dubai and the UAE.',
    h1: 'Structural Steel Fabrication in Sharjah',
    label: 'Fabrication capabilities',
    desc: 'Our modern fabrication facility combines advanced technology with a skilled workforce of engineers, supervisors, fabricators, welders, and quality inspectors. We deliver high-quality structural steel components through efficient production processes and strict quality control.',
    intro:
      'We fabricate structural steel for warehouses, factories, pre-engineered buildings (PEBs), high-rise facades and district cooling plants in our 7,000 m² workshop in Al Sajaa Industrial Area, Sharjah. Members are cut from Tekla NC files, assembled in heavy-lift bays, welded by certified welders, then blasted and coated before dispatch.',
    spec: 'Modern integrated workshop',
    video: '/assets/services-hero.mp4',
    poster: '/assets/assetsJazeerat/IMG_9087.webp',
    overviewHeading: 'From raw stock to site-ready steel.',
    overview:
      'Our integrated facility is laid out to keep projects moving. Materials move seamlessly from raw stock to CNC processing, assembly, welding, and finally into our surface treatment bays.',
    capabilities: [
      'Pre-Engineered Buildings (PEBs) & Hot Rolled Steel Structures',
      'Organised Material Flow From Stock to Dispatch',
      'Dedicated Heavy-Lift Assembly Bays',
      'Non-Destructive Testing (NDT) of Critical Welds',
      'Blasting & Coating Before Dispatch',
    ],
    machinery: [
      { name: 'Overhead Gantry Cranes', cap: 'Heavy-lift handling of structural assemblies' },
      { name: 'Assembly Bays', cap: 'Fit-up and welding of structural members' },
    ],
    standards: 'ISO 9001:2015 / ISO 14001:2015 certified',
    details: [
      { heading: 'Inside our 7,000 m² workshop', body: 'The shop floor is laid out so that every workstation feeds the next, with an integrated machine workshop running alongside fabrication. Our production manager studies the shop drawings, assigns the work and coordinates each station to keep production moving. The team includes certified steel fabricators, machine operators, pipe fitters and third-party certified 6G welders.' },
      { heading: 'Materials and quality', body: 'Raw materials, tools and consumables come from verified suppliers, and our quality control engineer inspects materials before production starts. An in-house maintenance technician inspects our machinery and equipment on a periodic programme. Our quality management system is certified to ISO 9001:2015.' },
    ],
    faqs: [
      {
        q: 'What structural steel do you fabricate?',
        a: 'Heavy and light steel structures: pre-engineered buildings, hot rolled steel frames, trusses, columns and beams, plus pipeline and pipe support works for district cooling plants.',
      },
      {
        q: 'Where is your fabrication workshop?',
        a: 'Our workshop is in Al Sajaa Industrial Area, Sharjah. We deliver fabricated steel to sites in Dubai, across the UAE and the wider MENA region.',
      },
      {
        q: 'How large can the members be?',
        a: 'Send us the member lengths and weights from your drawings and we will confirm handling and transport before we quote.',
      },
      {
        q: 'What kinds of buildings do you fabricate steel for?',
        a: 'Warehouses, factories, showrooms, cold stores, data centres and district cooling plants, along with storage tanks, silos and pressure vessels.',
      },
      {
        q: 'Can we visit your workshop?',
        a: 'Yes. Clients are welcome to visit our workshop in Al Sajaa Industrial Area, Sharjah, and see our processes first-hand.',
      },
    ],
    related: ['welding-qc', 'delivery-installation'],
  },
  {
    slug: 'plate-bending-rolling',
    icon: 'wrench',
    group: 'cutting',
    title: 'Plate Bending, Rolling & Drilling',
    seoTitle: 'Plate & Pipe Rolling and Bending in Sharjah | JAH Steel',
    metaDescription:
      'Plate and pipe rolling, bending and CNC drilling in our Sharjah workshop, plus cones and reducers supplied through a specialist partner. Quote in 24 hours.',
    h1: 'Plate Bending, Rolling & Drilling Services in Sharjah',
    label: 'Machining capabilities',
    desc: 'Equipped with CNC laser cutting, press brake, plate rolling, band saw cutting, MIG welding, ARC welding, and supporting fabrication equipment, we ensure precision, efficiency, and consistent quality in every project.',
    intro:
      'Need plates bent, rolled or drilled to drawing? Our Sharjah workshop handles steel rolling, plate and pipe bending, and drilling, alongside general machining on lathe and milling machines, pressing and shearing. We can also supply cones and reducers rolled to your drawing through a specialist rolling partner.',
    spec: 'Precision CNC & welding tech',
    video: '/assets/services-hero.mp4',
    poster: '/assets/assetsJazeerat/IMG_9084.webp',
    overviewHeading: 'Model to machine, without retyping.',
    overview:
      'We continuously invest in top-tier fabrication technology to ensure every cut, bend, and weld is exact. By integrating our 3D detailing software directly with our CNC machine floor, we eliminate human transcription errors and vastly accelerate production timelines.',
    capabilities: [
      'Direct NC-to-Machine Processing',
      'Heavy Plate Rolling & Forming',
      'Multi-Axis CNC Beam Drilling',
      'Press-Brake Folding',
      'Band Saw Cutting',
      'Lathe & Milling Work',
      'Pipe Bending',
    ],
    machinery: [
      { name: 'CNC Multi-Spindle Drill Line', cap: 'High-speed beam drilling & coping' },
      { name: 'Heavy-Duty Press Brakes', cap: 'Complex plate folding & forming' },
      { name: 'Plate Rolling Machines', cap: 'Cylindrical forming' },
    ],
    standards: 'AWS D1.1 / ASME Section IX',
    details: [
      { heading: 'Forming and machining under one roof', body: 'Our workshop runs steel rolling machines, pipe bending machines, a lathe and milling machines. Our machine operators carry out general machining work including drilling, rolling, bending, pressing and shearing, along with CNC work.' },
      { heading: 'Where these parts are used', body: 'Rolled and bent parts go into storage tanks, silos and pressure vessels, pipe supports for district cooling plants, handrails and curved structural members. Because the forming is done in the same facility as fabrication, formed parts move straight to fitting and welding.' },
    ],
    faqs: [
      {
        q: 'Can you roll plates into cylinders?',
        a: 'Yes. Our plate rolling machines form cylindrical shapes for tanks, silos and structural parts.',
      },
      {
        q: 'Can you supply cones and reducers?',
        a: 'Yes. We supply concentric and eccentric cones and reducers rolled to your drawing through a specialist rolling partner, as part of your steel package. Send the drawing and we will confirm sizes and lead time.',
      },
      {
        q: 'Can you work directly from my DXF or NC files?',
        a: 'Yes. Our press brakes, rolling machines and drill line run from NC/DXF data, which removes manual transcription errors.',
      },
      {
        q: 'Do you drill and cope structural beams?',
        a: 'Yes. Our CNC multi-spindle drill line handles high-speed beam drilling and coping.',
      },
      {
        q: 'Do you bend pipe as well as plate?',
        a: 'Yes. Our workshop has pipe bending machines as well as steel rolling machines for plate.',
      },
    ],
    related: ['cnc-laser-plasma-cutting', 'custom-fabrication'],
  },
  {
    slug: 'cnc-laser-plasma-cutting',
    icon: 'flame',
    group: 'cutting',
    title: 'CNC Laser & Plasma Cutting',
    seoTitle: 'CNC Laser & Plasma Cutting Services in Sharjah | JAH Steel',
    metaDescription:
      'CNC laser and plasma cutting and marking in Sharjah, including cutting on demand. Clean edges for gusset plates, base plates and profiles. Quote in 24 hours.',
    h1: 'CNC Laser & Plasma Cutting and Marking Services in Sharjah',
    label: 'Cutting capabilities',
    desc: 'Our CNC laser and plasma cutting delivers high-precision cuts with clean finishes and minimal material waste, enabling the production of complex steel components with superior quality. We also offer cutting and marking on demand.',
    intro:
      'We cut mild steel plate with CNC fiber laser and CNC plasma in our Sharjah workshop. Laser gives clean, dross-free edges for gusset plates and architectural profiles; plasma handles thicker base plates and structural parts at production speed. We also take cutting and marking work on demand: send your drawings or DXF files and we cut and mark the parts to order.',
    spec: 'High-precision finishes',
    video: '/assets/services-hero.mp4',
    poster: '/assets/assetsJazeerat/IMG_9079.webp',
    overviewHeading: 'Clean edges, ready to weld.',
    overview:
      'Our fiber laser cutting machines provide unmatched precision for intricate steel components, gusset plates, and architectural metalwork. The laser leaves an exceptionally clean, dross-free edge that typically needs no secondary grinding before welding or finishing.',
    capabilities: [
      'High-Speed Fiber Laser Cutting',
      'Intricate Architectural Metal Profiles',
      'Plate Piercing & Profiling',
      'Dross-Free Edge Quality',
      'Automated Nesting for Scrap Reduction',
      'Part Marking',
      'Cutting on Demand From Your Drawings',
    ],
    machinery: [
      { name: 'High-Power Fiber Lasers', cap: 'Clean-edge cutting of mild steel plate' },
      { name: 'CNC Plasma Cutting', cap: 'Thicker plate at production speed' },
    ],
    standards: 'ISO 9013 Thermal Cutting Quality',
    details: [
      { heading: 'How a cutting order runs', body: 'Send us your drawings or DXF files with the plate thickness and quantities. Our estimation team returns a quote, the parts are nested to reduce scrap, and we cut and mark them to order. Marked parts are easier to identify and assemble, on our shop floor or on yours.' },
      { heading: 'Part of a complete workshop', body: 'Cut parts do not have to leave the building. They can go straight to bending and rolling, fitting, welding and finishing in the same 7,000 m² facility, which saves the time and handling of moving plate between suppliers.' },
    ],
    faqs: [
      {
        q: 'How thick can you cut?',
        a: 'Laser handles thinner plate and plasma handles thicker plate. Send us your plate thicknesses and we will confirm the right process before we quote.',
      },
      {
        q: 'Do you offer cutting and marking on demand?',
        a: 'Yes. Send us your drawings or DXF files with the plate thickness and quantities, and we cut and mark the parts to order in our Sharjah workshop.',
      },
      {
        q: 'Laser or plasma: which do I need?',
        a: 'Laser suits thinner plate and detailed profiles that need a clean, dross-free edge. Plasma is faster and more economical for thick plate such as base plates and stiffeners.',
      },
      {
        q: 'Do you nest parts to reduce scrap?',
        a: 'Yes. Automated nesting places parts on each sheet to reduce scrap and material cost.',
      },
      {
        q: 'Can cut parts go straight into fabrication?',
        a: 'Yes. Cutting sits in the same workshop as bending, welding and finishing, so cut and marked parts can move directly to the next stage.',
      },
    ],
    related: ['plate-bending-rolling', 'design-detailing'],
  },
  {
    slug: 'custom-fabrication',
    icon: 'boxes',
    group: 'fabrication',
    title: 'Custom Steel Fabrication',
    seoTitle: 'Custom Steel Fabrication & Skids in UAE | JAH Steel',
    metaDescription:
      'Custom steel fabrication in the UAE: generator and pump skids, platforms, catwalks, staircases, tanks, canopies and architectural metalwork built to drawing.',
    h1: 'Custom Steel Fabrication in the UAE',
    label: 'Fabrication capabilities',
    desc: 'We provide customized steel fabrication solutions including tanks, platforms, architectural structures, and specialized metal works, delivering durable and precise solutions tailored to client requirements.',
    intro:
      'Beyond standard frames, we build steelwork to your exact drawing: platforms and catwalks, staircases, storage tanks and hoppers, canopies and architectural features. We also build loading and MEP platforms, riser frames, handrails and ladders, industrial gratings, filter housings, and generator, pump and filter skids built as complete heavy steel skid platforms.',
    spec: 'Bespoke steel solutions',
    video: '/assets/about-hero.mp4',
    poster: '/assets/assetsJazeerat/IMG_9087.webp',
    overviewHeading: 'Built to your drawing, not a catalogue.',
    overview:
      'Beyond standard structural frames, our team excels in highly customized, bespoke fabrication. From complex spiral staircases and architectural canopies to heavy-duty industrial hoppers, we adapt our expertise to meet unique geometric and load-bearing requirements.',
    capabilities: [
      'Architectural Canopies & Facades',
      'Industrial Storage Tanks & Hoppers',
      'Custom Platforms & Catwalks',
      'Generator, Pump & Filter Skids',
      'Complex Tubular Structures',
      'Stainless Steel & Aluminum Specialties',
    ],
    machinery: [
      { name: 'TIG & MIG Welding Stations', cap: 'Specialized alloy welding' },
      { name: 'Section Bending Rolls', cap: 'Curved structural profiles' },
    ],
    standards: 'AESS Custom Guidelines / AWS D1.1',
    details: [
      { heading: 'The kind of custom steelwork we build', body: 'Our custom work includes architectural steel staircases, handrails and balcony railings, access platforms and catwalks, cage ladders, canopies, roof trusses, loading platforms, cladding support structures and filter housings. Each piece is made to the client drawing, not picked from a catalogue.' },
      { heading: 'Generator skids and heavy steel skid platforms', body: 'We fabricate generator, pump and filter skids as a full system, not just a base frame: the structural skid base, lifting lugs, drip trays, fuel tanks, access platforms and handrails, built to your drawing as one unit. Our largest skids measure 10 m × 6 m. Lifting points are tested by a third party before dispatch, and skids are painted in our workshop so they arrive ready to set in place.',
        image: {
          src: '/assets/generator-skid-illustration.svg',
          alt: 'Illustration of a typical generator skid: structural base frame, base fuel tank, drip tray, third-party tested lifting lugs, and access platform with handrail, up to 10 m by 6 m',
          caption: 'Illustration: typical generator skid layout. The generator set itself is supplied by the client or OEM.',
          width: 1200,
          height: 680,
        },
      },
      { heading: 'From design to installation', body: 'Our design and detailing team models the piece, the workshop fabricates and finishes it, and our own site team installs it. The site team can also produce mock-ups on site, which helps architects and clients approve a detail before the full quantity is made.' },
    ],
    faqs: [
      {
        q: 'Do you fabricate platforms and catwalks?',
        a: 'Yes. Loading platforms, MEP platforms, access platforms and catwalks are part of our custom fabrication work, detailed and fabricated in our Sharjah workshop.',
      },
      {
        q: 'Do you fabricate generator skids?',
        a: 'Yes. We build generator, pump and filter skids as a complete system: skid base frame, lifting lugs, drip trays, fuel tanks, platforms and handrails, fabricated to your drawing in our Sharjah workshop and painted before dispatch.',
      },
      {
        q: 'How large can your steel skids be, and are the lifting points tested?',
        a: 'Our largest skids measure 10 m × 6 m. Lifting points are tested by a third party before the skid leaves the workshop.',
      },
      {
        q: 'Can you make steel staircases and canopies?',
        a: 'Yes. We fabricate staircases, including spiral staircases, as well as architectural canopies and facade steelwork.',
      },
      {
        q: 'Do you work with stainless steel and aluminium?',
        a: 'Yes. Our TIG and MIG welding stations handle stainless steel and aluminium as well as mild steel.',
      },
      {
        q: 'Do you install the custom steelwork you fabricate?',
        a: 'Yes. Our on-site erection and installation team installs what we fabricate and coordinates with the office and the shop floor throughout the project.',
      },
    ],
    related: ['structural-steel-fabrication', 'surface-finishing'],
  },
  {
    slug: 'welding-qc',
    icon: 'shield',
    group: 'fabrication',
    title: 'Welding & Quality Control',
    seoTitle: 'Structural Steel Welding Services in Sharjah | JAH Steel',
    metaDescription:
      'Structural welding by certified welders to AWS D1.1 and ASME IX, with UT, MT, PT and RT testing and full traceability on every joint.',
    h1: 'Structural Welding Services & Quality Control in Sharjah',
    label: 'Fabrication capabilities',
    desc: 'Our qualified welding team applies advanced welding techniques and strict inspection procedures to ensure strong, reliable, and high-quality fabricated structures that meet project specifications and industry standards.',
    intro:
      'Every joint we weld is planned, done and checked to code. Our third-party certified 6G welders, skilled in argon, TIG and MIG welding, work to approved procedures in our Sharjah workshop, while inspectors check fit-up, pre-heat and each pass before NDT confirms the weld.',
    spec: 'Strict inspection protocols',
    video: '/assets/services-hero.mp4',
    poster: '/assets/assetsJazeerat/IMG_9084.webp',
    overviewHeading: 'Quality built in, not inspected in.',
    overview:
      "Quality isn't just inspected at the end—it is built into every phase. Our welding inspectors monitor joint fit-up, pre-heat temperatures, and weld passes. All critical welds undergo rigorous Non-Destructive Testing (NDT) to confirm weld quality.",
    capabilities: [
      'FCAW, SMAW, GMAW, & SAW Welding',
      'Ultrasonic Testing (UT) & Radiography (RT)',
      'Magnetic Particle (MT) & Dye Penetrant (PT)',
      'Weld Procedure Specification (WPS) Development',
      'Traceability & Mill Certificate Logging',
    ],
    machinery: [
      { name: 'Submerged Arc Welding (SAW) Tractors', cap: 'High-deposition continuous welding' },
      { name: 'Ultrasonic Testing Equipment', cap: 'Volumetric flaw detection' },
    ],
    standards: 'AWS D1.1 / ASME Section IX',
    details: [
      { heading: 'Our welders', body: 'Our welders are highly experienced and third-party certified to 6G, and they are capable of argon, TIG and MIG welding. They work alongside certified steel fabricators and certified pipe fitters, using MIG and arc welding machines in dedicated welding bays.' },
      { heading: 'Quality built into the process', body: 'Every process in our workshop runs under quality control measures. Our quality control engineer inspects materials before production, and consumables are bought from verified suppliers. Our quality management system is certified to ISO 9001:2015 for the manufacturing and installation of structural metal parts.' },
    ],
    faqs: [
      {
        q: 'Which welding processes do you use?',
        a: 'FCAW, SMAW, GMAW and submerged arc welding (SAW), selected for each joint under a written weld procedure specification (WPS).',
      },
      {
        q: 'Which codes do your welders work to?',
        a: 'Our welding follows AWS D1.1 and ASME Section IX.',
      },
      {
        q: 'What weld testing do you carry out?',
        a: 'Critical welds undergo non-destructive testing: ultrasonic (UT), radiography (RT), magnetic particle (MT) and dye penetrant (PT), with mill certificates logged for traceability.',
      },
      {
        q: 'Are your welders certified?',
        a: 'Yes. Our welders are third-party certified to 6G and are capable of argon, TIG and MIG welding.',
      },
    ],
    related: ['structural-steel-fabrication', 'surface-finishing'],
  },
  {
    slug: 'surface-finishing',
    icon: 'ruler',
    group: 'site',
    title: 'Surface Finishing',
    seoTitle: 'Steel Painting & Galvanizing in UAE | JAH Steel',
    metaDescription:
      'Sandblasting, industrial painting, protective coatings and hot-dip galvanizing that protect steel against corrosion in the Gulf climate.',
    h1: 'Steel Surface Finishing: Blasting, Painting & Galvanizing',
    label: 'Finishing capabilities',
    desc: 'We provide professional surface protection including industrial painting and protective coatings, and arrange hot-dip galvanizing (HDG) through approved partner plants, to enhance durability, corrosion resistance and long-term performance.',
    intro:
      'Steel in the UAE faces strong UV, high humidity and coastal salt, so surface protection decides how long a structure lasts. We offer sandblasting and spray painting, and apply epoxy and polyurethane paint systems, or coordinate hot-dip galvanizing, then test film thickness and adhesion before dispatch.',
    spec: 'Protective coatings & HDG',
    video: '/assets/contact-hero.mp4',
    poster: '/assets/assetsJazeerat/IMG_9079.webp',
    overviewHeading: 'Protection made for the Gulf climate.',
    overview:
      'Steel in the MENA region faces extreme UV, high humidity, and coastal salinity. We apply rigorous surface preparation (up to SA 2.5) followed by multi-coat epoxy/polyurethane systems, or arrange Hot-Dip Galvanizing through partner plants, to protect the structure for a long service life.',
    capabilities: [
      'Steel Shot Blasting (SA 2.5 / SA 3)',
      'Airless Spray Application of Epoxies & PU',
      'Hot-Dip Galvanizing (HDG) Coordination',
      'Dry Film Thickness (DFT) & Adhesion Testing',
    ],
    machinery: [
      { name: 'Shot Blasting', cap: 'Uniform surface profile preparation' },
      { name: 'Paint Bays', cap: 'Airless spray application of coating systems' },
    ],
    standards: 'ISO 12944 / SSPC-SP10 / ASTM A123',
    details: [
      { heading: 'Finishing before dispatch', body: 'We carry out sandblasting and spray painting in our workshop, and arrange hot-dip galvanizing through approved partner plants for steel that needs long-term corrosion protection. Finishing is done after fabrication and before dispatch, so steel reaches site protected and ready to install.' },
      { heading: 'Working responsibly', body: 'Our environmental management system is certified to ISO 14001:2015. Waste from our processes is recycled where possible, and the rest is removed from the shop floor through periodic housekeeping and scrap removal programmes.' },
    ],
    faqs: [
      {
        q: 'Painting or galvanizing: which should I choose?',
        a: 'Hot-dip galvanizing gives long-lasting corrosion protection for exposed and coastal steel. Multi-coat epoxy and polyurethane systems suit steel that needs a specific colour or finish. We apply paint systems in our workshop and arrange galvanizing through partner plants, to match whatever your specification calls for.',
      },
      {
        q: 'What surface preparation do you apply before painting?',
        a: 'Steel is shot blasted to SA 2.5 or SA 3 before coating, then dry film thickness and adhesion are tested.',
      },
      {
        q: 'Do you offer hot-dip galvanizing?',
        a: 'Yes. We arrange hot-dip galvanizing through approved partner plants and handle the logistics, so your steel arrives galvanized and ready to install. Sandblasting and spray painting are done in our own workshop.',
      },
    ],
    related: ['welding-qc', 'delivery-installation'],
  },
  {
    slug: 'delivery-installation',
    icon: 'truck',
    group: 'site',
    title: 'Steel Erection & Installation',
    seoTitle: 'Steel Structure Erection & Installation in UAE | JAH Steel',
    metaDescription:
      'Steel structure erection in Dubai, Abu Dhabi and across the UAE: phased delivery, crane lifting, bolting and installation by our own erection teams.',
    h1: 'Steel Structure Erection & Installation in the UAE',
    label: 'Logistics capabilities',
    desc: 'Our experienced installation teams provide safe and efficient steel erection services, ensuring accurate assembly, quality workmanship, and timely project completion from fabrication to final installation.',
    intro:
      'We deliver fabricated steel phase by phase to match your erection sequence, then install it with our own teams. From over-dimensional transport and crane lifting to bolt tensioning and final plumb surveys, the company that fabricated the steel stands behind its installation.',
    spec: 'Safe & efficient erection',
    video: '/assets/contact-hero.mp4',
    poster: '/assets/assetsJazeerat/IMG_9087.webp',
    overviewHeading: 'Delivered in the order you build.',
    overview:
      'Fabrication is only half the job. We ensure that fabricated steel is safely transported and erected on-site. By matching the fabrication schedule with the erection sequences, we load and deliver members phase-by-phase, avoiding site congestion and ensuring structural alignment.',
    capabilities: [
      'Phased Site Delivery & Logistics Planning',
      'Over-dimensional (ODC) Transport',
      'Site Erection & Heavy Crane Lifting',
      'High-Strength Bolt Tightening & Tensioning',
      'Final Plumb Surveys & Handover',
    ],
    machinery: [
      { name: 'Heavy Flatbed Trailers', cap: 'Phased transport to site' },
      { name: 'Calibrated Hydraulic Torque Wrenches', cap: 'Bolt pre-tensioning verification' },
    ],
    standards: 'AISC Erection Tolerances',
    details: [
      { heading: 'Our site team', body: 'Our on-site erection and installation team handles the installation of the steel we fabricate. The team coordinates with the office and the shop floor, is trained in on-site erection processes, and can also produce on-site mock-ups and carry out maintenance work for clients.' },
      { heading: 'Planning and safety', body: 'A project manager and a project engineer plan each job in Primavera P6 and give clients regular updates. We deliver regular safety training to our workforce, and an HSE-trained technician coordinates health and safety on site as well as on the shop floor.' },
    ],
    faqs: [
      {
        q: 'Do you install the steel you fabricate?',
        a: 'Yes. Our own installation teams handle site erection, crane lifting, bolting and the final plumb survey before handover.',
      },
      {
        q: 'Can you deliver in phases to match our site programme?',
        a: 'Yes. We match the fabrication schedule to your erection sequence and deliver members phase by phase to avoid site congestion.',
      },
      {
        q: 'Can you move over-dimensional steel members?',
        a: 'Yes. We plan and carry out over-dimensional (ODC) transport on heavy flatbed trailers.',
      },
      {
        q: 'Where do you install steel?',
        a: 'We install across the UAE, including Dubai, Sharjah and Abu Dhabi, and we have supplied fabricated steel to Saudi Arabia.',
      },
      {
        q: 'Do you carry out maintenance work on site?',
        a: 'Yes. Our site team can carry out maintenance work for clients as well as new installation.',
      },
    ],
    related: ['structural-steel-fabrication', 'welding-qc'],
  },
]

export const SERVICES_BY_SLUG = Object.fromEntries(SERVICES.map((s) => [s.slug, s]))
