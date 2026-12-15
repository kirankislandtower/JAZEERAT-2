// Body content for the location / market landing pages.
// Used by the page components and by scripts/prerender-meta.mjs, which writes
// the same text into the static HTML so crawlers that don't run JavaScript
// (Bing, AI search crawlers, link previews) read the full page, not just the H1.
// Plain JS only (no JSX): the build script imports this file under Node.
//
// Every statement here restates facts already published elsewhere on the site.

import { SERVICES } from './services.js'

export const ISLAND_TOWER = 'Island Tower Group'

// Short proof points shown under the hero buttons on the landing pages.
export const TRUST_POINTS = [
  '7,000 m² Sharjah workshop',
  'ISO 9001 & 14001 certified',
  '6G certified welders',
  'Quote in 24 hours',
]

// Shared by the export region pages (Africa, USA, Europe).
const EXPORT_PROCESS = {
  heading: 'From drawing to dispatch',
  accentWords: 2,
  items: [
    { title: 'Quote', desc: 'Send your drawings or specifications and the delivery location. We typically return a quote within 24 hours.' },
    { title: 'Detail and approve', desc: 'Our team details the steel in Tekla Structures and AutoCAD, and shop drawings are approved by you before cutting starts.' },
    { title: 'Fabricate and inspect', desc: 'Steel is cut, welded and finished in our Sharjah workshop, with UT, MT, PT and RT testing available and quality records kept for every piece.' },
    { title: 'Protect and dispatch', desc: 'Coatings or galvanizing protect the steel for the journey, and members are marked to the erection drawings before dispatch.' },
  ],
}

const EXPORT_MARKETS = [
  { title: 'United States', desc: 'Structural steel designed and welded to American codes.', to: '/steel-fabrication-export-usa' },
  { title: 'Africa', desc: 'Steel, tanks and skids for industrial and commercial projects.', to: '/steel-fabrication-export-africa' },
  { title: 'Europe', desc: 'Structural and custom steel detailed to BS EN 1090-2.', to: '/steel-fabrication-export-europe' },
  { title: 'All export markets', desc: 'The USA, India, Africa, Europe, Saudi Arabia and the GCC.', to: '/steel-fabrication-export' },
]

const EXPORT_RELATED = (current) => ({
  heading: 'More export markets',
  accentWords: 2,
  items: EXPORT_MARKETS.filter((m) => m.to !== current),
})

export const LANDING_PAGES = {
  '/steel-fabrication-dubai': {
    intro:
      'Jazeerat Al Hadeed is a steel fabrication company with its head office in Al Qusais, Dubai. We design, detail, fabricate and erect structural steel for contractors and developers across Dubai, with fabrication carried out in our own workshop in Sharjah.',
    about: {
      heading: 'Structural steel fabrication for Dubai projects',
      paragraphs: [
        'Dubai projects move quickly, and steel that arrives late or does not fit holds up every trade behind it. We keep design, detailing, cutting, fabrication, welding, finishing and erection inside one company, so drawings go straight to the workshop and one team stays responsible until handover.',
        `Our recent Dubai work includes heavy steel erection and column splicing, architectural facade steel and warehouse loading canopies. We are part of ${ISLAND_TOWER}, and we have more than 30 years of steel fabrication experience behind us.`,
      ],
      addresses: [
        ['Head Office', 'Damascus Street, Al Qusais, Dubai, UAE'],
        ['Workshop', 'Al Sajaa Industrial Area, Sharjah, UAE'],
      ],
    },
    list: {
      heading: 'Steelwork we deliver in Dubai',
      items: [
        'Structural steel frames, trusses, columns and beams',
        'Pre-engineered buildings, warehouses and factories',
        'Architectural facade steel and cladding support structures',
        'Steel staircases, handrails and balcony railings',
        'Canopies, including warehouse loading canopies',
        'Access platforms, catwalks and cage ladders',
        'Pipe support steel for district cooling plants',
        'Heavy erection, crane lifting and column splicing on site',
      ],
    },
    servicesHeading: 'Our steel fabrication services in Dubai',
    reasons: {
      heading: 'Why Dubai contractors work with us',
      items: [
        { title: 'A Dubai head office', desc: 'Our head office is on Damascus Street in Al Qusais, so meetings, drawings and approvals are handled in Dubai.' },
        { title: 'One team, drawing to erection', desc: 'Design, detailing, supply, fabrication and on-site erection are handled by one company, with one point of contact.' },
        { title: 'A 7,000 m² workshop', desc: 'Steel is fabricated on our own shop floor in Al Sajaa Industrial Area, Sharjah, and delivered to site in Dubai.' },
        { title: 'Certified quality', desc: 'Our quality and environmental management systems are certified to ISO 9001:2015 and ISO 14001:2015.' },
        { title: 'Certified welders', desc: 'Our welders are third-party certified to 6G and are capable of argon, TIG and MIG welding.' },
        { title: 'Quotes in 24 hours', desc: 'Send us your drawings or specifications and we typically return a quote within 24 hours.' },
      ],
    },
    faqs: {
      heading: 'Steel fabrication in Dubai: FAQs',
      items: [
        { q: 'Where is your office in Dubai?', a: 'Our head office is on Damascus Street in Al Qusais, Dubai. Our fabrication workshop is in Al Sajaa Industrial Area, Sharjah.' },
        { q: 'Where is the steel for Dubai projects fabricated?', a: 'In our own 7,000 m² workshop in Al Sajaa Industrial Area, Sharjah. Fabricated steel is then delivered to your site in Dubai, in phases that match your erection sequence.' },
        { q: 'Do you install steel on site in Dubai?', a: 'Yes. Our own on-site erection and installation team installs the steel we fabricate, including crane lifting, bolting and site welding.' },
        { q: 'Which steel fabrication services do you offer in Dubai?', a: `All ${SERVICES.length} of our services: ${SERVICES.map((s) => s.title).join(', ')}.` },
        { q: 'How quickly can I get a quote for a Dubai project?', a: 'Send us your drawings or specifications and we typically return a quote within 24 hours.' },
      ],
    },
  },

  '/steel-fabrication-sharjah': {
    intro:
      'Jazeerat Al Hadeed is a steel fabrication company with its own 7,000 m² workshop in Al Sajaa Industrial Area, Sharjah. We cut, roll, weld, finish and erect structural and custom steel for contractors, developers and consultants in Sharjah and across the UAE.',
    about: {
      heading: 'A steel fabrication workshop in Sharjah',
      paragraphs: [
        'Everything we fabricate is made on our own shop floor in Al Sajaa. Design, Tekla detailing, CNC cutting, rolling, fabrication, welding and finishing happen under one roof, so drawings go straight to the machines and one team stays responsible from the first shop drawing to dispatch.',
        'The workshop is laid out so every station feeds the next: members are cut from Tekla NC files, assembled in heavy-lift bays, welded by third-party certified 6G welders, then blasted and painted before they leave the building. Clients are welcome to visit the workshop and see our processes first-hand.',
        `We are part of ${ISLAND_TOWER}, with more than 30 years of steel fabrication experience behind us.`,
      ],
      addresses: [
        ['Workshop', 'Al Sajaa Industrial Area, Sharjah, UAE'],
        ['Head Office', 'Damascus Street, Al Qusais, Dubai, UAE'],
      ],
    },
    list: {
      heading: 'What we fabricate in Sharjah',
      items: [
        'Structural steel frames, trusses, columns and beams',
        'Pre-engineered buildings, warehouses and factories',
        'CNC laser and plasma cut plates, gussets and base plates',
        'Rolled and bent plates and pipes, drilled to drawing',
        'Storage tanks, silos and pressure vessels',
        'Generator, pump and filter skids up to 10 m × 6 m',
        'Loading platforms, MEP platforms, staircases and handrails',
        'Pipe support steel for district cooling plants',
        'Sheet metal works and general machining',
      ],
    },
    process: {
      heading: 'Inside our Sharjah workshop',
      items: [
        { title: 'Detail', desc: 'Our in-house team details the steel in Tekla Structures and AutoCAD, and shop drawings are approved before cutting starts.' },
        { title: 'Cut and form', desc: 'Plates are cut on CNC fiber laser and plasma machines, then rolled, bent, drilled or machined as the drawing requires.' },
        { title: 'Fabricate and weld', desc: 'Members are assembled in heavy-lift bays and welded by third-party certified 6G welders, with critical welds tested.' },
        { title: 'Finish and dispatch', desc: 'Steel is sandblasted and painted in the workshop, then delivered to site and erected by our own crews.' },
      ],
    },
    servicesHeading: 'Our steel fabrication services in Sharjah',
    reasons: {
      heading: 'Why Sharjah contractors work with us',
      items: [
        { title: 'Our own workshop', desc: 'A 7,000 m² shop floor in Al Sajaa Industrial Area, so your steel is made by us, not passed to a subcontractor.' },
        { title: 'One team, drawing to erection', desc: 'Design, detailing, fabrication, finishing and on-site erection are handled by one company, with one point of contact.' },
        { title: 'Cutting and rolling in house', desc: 'CNC laser and plasma cutting, plate rolling, bending, drilling and machining all happen on the same shop floor.' },
        { title: 'Certified quality', desc: 'Our quality and environmental management systems are certified to ISO 9001:2015 and ISO 14001:2015.' },
        { title: 'Certified welders', desc: 'Our welders are third-party certified to 6G and are capable of argon, TIG and MIG welding.' },
        { title: 'Quotes in 24 hours', desc: 'Send us your drawings or specifications and we typically return a quote within 24 hours.' },
      ],
    },
    faqs: {
      heading: 'Steel fabrication in Sharjah: FAQs',
      items: [
        { q: 'Where is your workshop in Sharjah?', a: 'Our 7,000 m² fabrication workshop is in Al Sajaa Industrial Area, Sharjah. Our head office is on Damascus Street in Al Qusais, Dubai.' },
        { q: 'Can I visit the workshop?', a: 'Yes. Clients are welcome to visit the workshop in Al Sajaa and see our processes first-hand. Contact us to arrange a visit.' },
        { q: 'Do you offer laser cutting and plate rolling in Sharjah?', a: 'Yes. We cut mild steel plate on CNC fiber laser and CNC plasma machines, and roll, bend and drill plates and pipes in the same workshop. We also take cutting and marking work on demand from your drawings or DXF files.' },
        { q: 'Do you install steel on site?', a: 'Yes. Our own erection and installation team installs the steel we fabricate in Sharjah, Dubai, Abu Dhabi and across the UAE, including crane lifting, bolting and site welding.' },
        { q: 'Which steel fabrication services do you offer in Sharjah?', a: `All ${SERVICES.length} of our services: ${SERVICES.map((s) => s.title).join(', ')}.` },
        { q: 'How quickly can I get a quote?', a: 'Send us your drawings or specifications and we typically return a quote within 24 hours.' },
      ],
    },
  },

  '/steel-structure-erection-abu-dhabi': {
    intro:
      'Jazeerat Al Hadeed fabricates structural steel in its own workshop in Al Sajaa Industrial Area, Sharjah, delivers it to site in Abu Dhabi phase by phase, and erects it with its own installation teams. One company stays responsible from the first drawing to the final plumb survey.',
    about: {
      heading: 'Steel structure erection for Abu Dhabi projects',
      paragraphs: [
        'Steel erection goes smoothly when the people lifting the steel are the people who detailed and fabricated it. We match the fabrication schedule to your erection sequence, load members in the order you build, and deliver them phase by phase so your site in Abu Dhabi is never congested with steel it cannot use yet.',
        'On site, our erection team handles crane lifting, bolting, site welding and high-strength bolt tensioning, then carries out a final plumb survey before handover. Erection is carried out to AISC erection tolerances.',
        `We install steel across the UAE, including Abu Dhabi, Dubai and Sharjah, and we have supplied fabricated steel to Saudi Arabia. We are part of ${ISLAND_TOWER}, with more than 30 years of steel fabrication experience behind us.`,
      ],
      addresses: [
        ['Workshop', 'Al Sajaa Industrial Area, Sharjah, UAE'],
        ['Head Office', 'Damascus Street, Al Qusais, Dubai, UAE'],
      ],
    },
    list: {
      heading: 'Erection work we carry out in Abu Dhabi',
      items: [
        'Erection of structural steel frames, columns, beams and trusses',
        'Pre-engineered buildings, warehouses and factories',
        'Heavy crane lifting and column splicing on site',
        'High-strength bolt tightening and tensioning',
        'Site welding by third-party certified 6G welders',
        'Canopies, access platforms, catwalks and staircases',
        'Over-dimensional (ODC) transport of long and heavy members',
        'Final plumb surveys, handover and maintenance work',
      ],
    },
    process: {
      heading: 'How we erect steel in Abu Dhabi',
      items: [
        { title: 'Detail and approve', desc: 'Our in-house team details the steel in Tekla Structures and AutoCAD, and shop drawings are approved before cutting starts.' },
        { title: 'Fabricate in Sharjah', desc: 'Members are cut, welded and finished in our 7,000 m² workshop in Al Sajaa Industrial Area, with welds logged against our quality control records.' },
        { title: 'Deliver in sequence', desc: 'Fabricated steel is loaded in erection order and delivered phase by phase on heavy flatbed trailers, including over-dimensional loads.' },
        { title: 'Lift, bolt and survey', desc: 'Our own crews lift, bolt, tension and weld on site, then complete a final plumb survey before handover.' },
      ],
    },
    servicesHeading: 'Services behind every Abu Dhabi erection job',
    reasons: {
      heading: 'Why contractors choose us for erection',
      items: [
        { title: 'Fabricator and erector in one', desc: 'The company that fabricated the steel stands behind its installation, so fit-up problems are solved by the team that made the parts.' },
        { title: 'Planned in Primavera P6', desc: 'A project manager and a project engineer plan each job in Primavera P6 and give clients regular updates.' },
        { title: 'Safety on site', desc: 'We deliver regular safety training to our workforce, and an HSE-trained technician coordinates health and safety on site and on the shop floor.' },
        { title: 'Certified quality', desc: 'Our quality and environmental management systems are certified to ISO 9001:2015 and ISO 14001:2015.' },
        { title: 'Certified welders', desc: 'Our welders are third-party certified to 6G and are capable of argon, TIG and MIG welding.' },
        { title: 'Quotes in 24 hours', desc: 'Send us your drawings or specifications and we typically return a quote within 24 hours.' },
      ],
    },
    faqs: {
      heading: 'Steel structure erection in Abu Dhabi: FAQs',
      items: [
        { q: 'Do you carry out steel structure erection in Abu Dhabi?', a: 'Yes. We install steel across the UAE, including Abu Dhabi, Dubai and Sharjah, using our own on-site erection and installation team.' },
        { q: 'Where is the steel fabricated?', a: 'In our own 7,000 m² workshop in Al Sajaa Industrial Area, Sharjah. Fabricated steel is then delivered to your site in Abu Dhabi, phase by phase, to match your erection sequence.' },
        { q: 'Can you erect steel that we fabricated elsewhere?', a: 'Our erection team installs the steel we fabricate, which lets one company take responsibility from fabrication to handover. Send us your drawings and scope and we will confirm what we can take on.' },
        { q: 'Can you transport over-dimensional steel members to Abu Dhabi?', a: 'Yes. We plan and carry out over-dimensional (ODC) transport on heavy flatbed trailers.' },
        { q: 'Which tolerances do you erect to?', a: 'Steel is erected to AISC erection tolerances, and we carry out a final plumb survey before handover.' },
        { q: 'How quickly can I get a quote for an Abu Dhabi project?', a: 'Send us your drawings or specifications and the site location. We typically return a quote within 24 hours.' },
      ],
    },
  },

  '/steel-fabrication-export': {
    intro:
      'Jazeerat Al Hadeed fabricates structural and custom steel in its workshop in Al Sajaa Industrial Area, Sharjah, and exports it to projects in the USA, India, Africa and across the GCC.',
    about: {
      heading: 'Steel fabrication for export',
      accentWords: 2,
      paragraphs: [
        'Our systems are set up to export. The same team that details, fabricates, welds and finishes steel for UAE projects prepares steel packages for clients abroad, with shop drawings approved before cutting and quality records kept for every piece.',
        `We use alternative routes for sending materials that do not pass through the Strait of Hormuz. We are part of ${ISLAND_TOWER}, with more than 30 years of steel fabrication experience behind us.`,
      ],
    },
    markets: {
      heading: 'Where we export',
      items: [
        { title: 'United States', desc: 'Fabricated structural steel for projects in the USA, designed and welded to American codes.', to: '/steel-fabrication-export-usa' },
        { title: 'Africa', desc: 'Steel packages for industrial and commercial projects across Africa.', to: '/steel-fabrication-export-africa' },
        { title: 'Europe', desc: 'Structural and custom steel for European projects, detailed to BS EN 1090-2.', to: '/steel-fabrication-export-europe' },
        { title: 'India', desc: 'Structural and custom steel fabrication for Indian projects.' },
        { title: 'Saudi Arabia & GCC', desc: 'We have supplied fabricated steel to Saudi Arabia, including work in Riyadh.' },
      ],
    },
    route: {
      label: 'Export routes',
      heading: 'From Al Sajaa to the world',
      accentWords: 3,
      image: '/assets/export/export-route-world.webp',
      alt: 'Map of export routes from the JAH workshop in Sharjah to the USA, Europe, Africa, India and Saudi Arabia',
      caption: 'Illustrative routes from our workshop in Al Sajaa, Sharjah. Our shipments use alternative routes that do not pass through the Strait of Hormuz.',
    },
    reasons: {
      heading: 'Set up to export',
      accentWords: 2,
      items: [
        { title: 'Drawings shared before cutting', desc: 'Our in-house team details every steel package in Tekla Structures and AutoCAD, and shop drawings are approved before fabrication starts, wherever the project is.' },
        { title: 'Fabricated to international codes', desc: 'Welding is carried out by certified welders to AWS D1.1 and ASME Section IX, with UT, MT, PT and RT testing available.' },
        { title: 'Quality records with the steel', desc: 'Our quality and environmental management systems are certified to ISO 9001:2015 and ISO 14001:2015, and welds are logged against our quality control records.' },
        { title: 'Protected for the journey', desc: 'Sandblasting, industrial painting, protective coatings and galvanizing protect steel against corrosion, in transit and on site.' },
        { title: 'One team, one contact', desc: 'Estimation, detailing, fabrication, finishing and dispatch are handled by one company, so you deal with one point of contact for the whole package.' },
        { title: 'Alternative shipping routes', desc: 'We use alternative routes for sending materials that do not pass through the Strait of Hormuz.' },
      ],
    },
    faqs: {
      heading: 'Steel fabrication export: FAQs',
      items: [
        { q: 'Do you export fabricated steel outside the UAE?', a: 'Yes. We fabricate structural and custom steel in our workshop in Al Sajaa Industrial Area, Sharjah, and our systems are set up to export it to markets including the USA, India and Africa, as well as Saudi Arabia and the GCC.' },
        { q: 'Do your shipments go through the Strait of Hormuz?', a: 'No. We use alternative routes for sending materials that do not pass through the Strait of Hormuz.' },
        { q: 'Which standards do you fabricate to for export projects?', a: 'Our welders are certified to AWS D1.1 and ASME Section IX, and our quality and environmental management systems are certified to ISO 9001:2015 and ISO 14001:2015. Tell us the specification for your project and we will confirm it before quoting.' },
        { q: 'Can you work from our drawings and specifications?', a: 'Yes. Send us your drawings, models or specifications. Our detailing team prepares shop drawings in Tekla Structures and AutoCAD for your approval before fabrication starts.' },
        { q: 'How do I get a quote for an export project?', a: 'Send us your drawings or specifications and the delivery location. We typically return a quote within 24 hours.' },
      ],
    },
  },
  '/steel-fabrication-export-africa': {
    intro:
      'Jazeerat Al Hadeed fabricates structural steel, pre-engineered buildings, tanks and skids in its own 7,000 m² workshop in Al Sajaa Industrial Area, Sharjah, and prepares them for shipment to projects across Africa. Shop drawings are approved before cutting starts, and one team stays responsible from estimate to dispatch.',
    about: {
      heading: 'Steel packages for African projects',
      accentWords: 2,
      paragraphs: [
        'Industrial and commercial projects in Africa depend on steel that arrives complete and ready to erect. We detail every package in Tekla Structures, fabricate it on our own shop floor, and finish it with sandblasting, industrial painting, protective coatings or galvanizing before it leaves the workshop, so it is protected on the journey and on site.',
        'Every member carries a piece mark from the Tekla model, so your site team can match it to the erection drawings. Welding is carried out by certified welders to AWS D1.1 and ASME Section IX, and quality records are kept for every piece.',
        `We use alternative routes for sending materials that do not pass through the Strait of Hormuz. We are part of ${ISLAND_TOWER}, with more than 30 years of steel fabrication experience behind us.`,
      ],
      addresses: [
        ['Workshop', 'Al Sajaa Industrial Area, Sharjah, UAE'],
        ['Head Office', 'Damascus Street, Al Qusais, Dubai, UAE'],
      ],
    },
    list: {
      heading: 'Steelwork we export to Africa',
      accentWords: 2,
      items: [
        'Structural steel frames, trusses, columns and beams',
        'Pre-engineered buildings, warehouses and factories',
        'Storage tanks, silos and pressure vessels',
        'Generator, pump and filter skids up to 10 m × 6 m',
        'Pipe support steel and pipe racks for industrial plants',
        'Loading platforms, MEP platforms, staircases and handrails',
        'Access platforms, catwalks and cage ladders',
        'CNC laser and plasma cut plates, gussets and base plates',
      ],
    },
    route: {
      label: 'Route · Sharjah to Africa',
      heading: 'From Al Sajaa to Africa',
      accentWords: 2,
      image: '/assets/export/export-route-africa.webp',
      alt: 'Map of export routes from the JAH workshop in Sharjah to North, West, East and Southern Africa',
      caption: 'Illustrative routes from our workshop in Al Sajaa, Sharjah. Our shipments use alternative routes that do not pass through the Strait of Hormuz.',
    },
    process: EXPORT_PROCESS,
    reasons: {
      heading: 'Why African projects work with us',
      accentWords: 3,
      items: [
        { title: 'Our own workshop', desc: 'A 7,000 m² shop floor in Al Sajaa Industrial Area, Sharjah, so your steel is made by us, not passed to a subcontractor.' },
        { title: 'Steel and equipment together', desc: 'Alongside structural steel we fabricate tanks, pressure vessels and skids, so plant steel and equipment can come from one supplier.' },
        { title: 'Protected for the journey', desc: 'Sandblasting, industrial painting, protective coatings and galvanizing protect steel against corrosion, in transit and on site.' },
        { title: 'Fabricated to international codes', desc: 'Welding is carried out by certified welders to AWS D1.1 and ASME Section IX, with UT, MT, PT and RT testing available.' },
        { title: 'Certified quality', desc: 'Our quality and environmental management systems are certified to ISO 9001:2015 and ISO 14001:2015.' },
        { title: 'Quotes in 24 hours', desc: 'Send us your drawings or specifications and the delivery location, and we typically return a quote within 24 hours.' },
      ],
    },
    related: EXPORT_RELATED('/steel-fabrication-export-africa'),
    faqs: {
      heading: 'Steel fabrication export to Africa: FAQs',
      items: [
        { q: 'Do you export fabricated steel to Africa?', a: 'Yes. We fabricate structural and custom steel in our workshop in Al Sajaa Industrial Area, Sharjah, and our systems are set up to export it to projects in Africa.' },
        { q: 'What can you fabricate for a project in Africa?', a: 'Structural steel frames, pre-engineered buildings and warehouses, storage tanks, silos and pressure vessels, generator, pump and filter skids, pipe support steel, platforms, staircases and CNC cut plates.' },
        { q: 'How is the steel protected for shipping?', a: 'Steel is sandblasted and finished in our workshop with industrial painting, protective coatings or galvanizing, which protect it against corrosion in transit and on site.' },
        { q: 'Do your shipments go through the Strait of Hormuz?', a: 'No. We use alternative routes for sending materials that do not pass through the Strait of Hormuz.' },
        { q: 'Can you work to our project specification?', a: 'Yes. We design to AISC 360-16, IBC and ASCE 7, or to the codes named in your project specification, and our welders are certified to AWS D1.1 and ASME Section IX. Send us the specification and we will confirm it before quoting.' },
        { q: 'How do I get a quote for a project in Africa?', a: 'Send us your drawings or specifications and the delivery location. We typically return a quote within 24 hours.' },
      ],
    },
  },

  '/steel-fabrication-export-usa': {
    intro:
      'Jazeerat Al Hadeed fabricates structural steel for projects in the USA in its own 7,000 m² workshop in Al Sajaa Industrial Area, Sharjah. We work to the codes American engineers specify: design to AISC 360-16, IBC and ASCE 7, detailing to the AISC Code of Standard Practice and welding to AWS D1.1.',
    about: {
      heading: 'Fabricated to American codes',
      accentWords: 2,
      paragraphs: [
        'Steel for a US project has to be right on paper before it is right in the workshop. Our in-house team details every package in Tekla Structures and AutoCAD to the AISC Code of Standard Practice, and shop drawings go to you for approval before cutting starts.',
        'In the workshop, members are cut from Tekla NC files and welded by certified welders to AWS D1.1 and ASME Section IX, with UT, MT, PT and RT testing available. Surfaces are blasted to SSPC-SP10 and galvanizing follows ASTM A123, and our quality and environmental management systems are certified to ISO 9001:2015 and ISO 14001:2015.',
        `We use alternative routes for sending materials that do not pass through the Strait of Hormuz. We are part of ${ISLAND_TOWER}, with more than 30 years of steel fabrication experience behind us.`,
      ],
      addresses: [
        ['Workshop', 'Al Sajaa Industrial Area, Sharjah, UAE'],
        ['Head Office', 'Damascus Street, Al Qusais, Dubai, UAE'],
      ],
    },
    list: {
      heading: 'Steelwork we export to the USA',
      accentWords: 3,
      items: [
        'Structural steel frames, trusses, columns and beams',
        'Pre-engineered buildings, warehouses and factories',
        'Architecturally exposed structural steel (AESS) and facade steel',
        'Steel staircases, handrails and balcony railings',
        'Canopies, access platforms, catwalks and cage ladders',
        'Generator, pump and filter skids up to 10 m × 6 m',
        'Storage tanks, silos and pressure vessels',
        'CNC laser and plasma cut plates, gussets and base plates',
      ],
    },
    route: {
      label: 'Route · Sharjah to the USA',
      heading: 'From Al Sajaa to the USA',
      accentWords: 3,
      image: '/assets/export/export-route-usa.webp',
      alt: 'Map of export routes from the JAH workshop in Sharjah to the US East Coast and Gulf Coast',
      caption: 'Illustrative routes from our workshop in Al Sajaa, Sharjah. Our shipments use alternative routes that do not pass through the Strait of Hormuz.',
    },
    process: EXPORT_PROCESS,
    reasons: {
      heading: 'Why US buyers work with us',
      accentWords: 3,
      items: [
        { title: 'Designed to US codes', desc: 'Our engineers design to AISC 360-16, IBC and ASCE 7, or to the codes named in your project specification.' },
        { title: 'Detailed to AISC practice', desc: 'Steel is detailed in Tekla Structures to the AISC Code of Standard Practice, including AESS detailing for exposed steel.' },
        { title: 'Welded to AWS D1.1', desc: 'Our welders are certified to AWS D1.1 and ASME Section IX, with UT, MT, PT and RT testing available.' },
        { title: 'US surface standards', desc: 'Blasting to SSPC-SP10, galvanizing to ASTM A123 and coating systems to ISO 12944 protect steel in transit and on site.' },
        { title: 'Certified quality', desc: 'Our quality and environmental management systems are certified to ISO 9001:2015 and ISO 14001:2015.' },
        { title: 'Quotes in 24 hours', desc: 'Send us your drawings or specifications and the delivery location, and we typically return a quote within 24 hours.' },
      ],
    },
    related: EXPORT_RELATED('/steel-fabrication-export-usa'),
    faqs: {
      heading: 'Steel fabrication export to the USA: FAQs',
      items: [
        { q: 'Do you export fabricated structural steel to the USA?', a: 'Yes. We fabricate structural steel in our workshop in Al Sajaa Industrial Area, Sharjah, and our systems are set up to export it to projects in the USA.' },
        { q: 'Which US codes do you work to?', a: 'We design to AISC 360-16, IBC and ASCE 7, detail to the AISC Code of Standard Practice and weld to AWS D1.1 and ASME Section IX. If your specification names other codes, tell us and we will confirm them before quoting.' },
        { q: 'Can you detail architecturally exposed structural steel (AESS)?', a: 'Yes. AESS detailing is one of our core capabilities, used on architectural facade and balcony steelwork.' },
        { q: 'Which surface preparation and galvanizing standards do you follow?', a: 'Surfaces are blasted to SSPC-SP10, galvanizing follows ASTM A123 and coating systems follow ISO 12944.' },
        { q: 'Do your shipments go through the Strait of Hormuz?', a: 'No. We use alternative routes for sending materials that do not pass through the Strait of Hormuz.' },
        { q: 'How do I get a quote for a US project?', a: 'Send us your drawings or specifications and the delivery location. We typically return a quote within 24 hours.' },
      ],
    },
  },

  '/steel-fabrication-export-europe': {
    intro:
      'Jazeerat Al Hadeed fabricates structural and custom steel for European projects in its own 7,000 m² workshop in Al Sajaa Industrial Area, Sharjah. Our team details to BS EN 1090-2, coating systems follow ISO 12944, and our quality and environmental management systems are certified to ISO 9001:2015 and ISO 14001:2015.',
    about: {
      heading: 'Steel packages for European projects',
      accentWords: 2,
      paragraphs: [
        'European projects are specified to European standards, so every enquiry starts with your specification. Tell us the execution requirements, coating system and documentation your project needs, and we will confirm what we can deliver before we quote.',
        'Our in-house team details every package in Tekla Structures and AutoCAD, and shop drawings go to you for approval before cutting starts. Members are cut from Tekla NC files, welded by certified welders, tested with UT, MT, PT or RT where required, and marked to the erection drawings before dispatch.',
        `We use alternative routes for sending materials that do not pass through the Strait of Hormuz. We are part of ${ISLAND_TOWER}, with more than 30 years of steel fabrication experience behind us.`,
      ],
      addresses: [
        ['Workshop', 'Al Sajaa Industrial Area, Sharjah, UAE'],
        ['Head Office', 'Damascus Street, Al Qusais, Dubai, UAE'],
      ],
    },
    list: {
      heading: 'Steelwork we export to Europe',
      accentWords: 2,
      items: [
        'Structural steel frames, trusses, columns and beams',
        'Pre-engineered buildings, warehouses and factories',
        'Architectural facade steel and cladding support structures',
        'Steel staircases, handrails and balcony railings',
        'Canopies, access platforms, catwalks and cage ladders',
        'Generator, pump and filter skid frames up to 10 m × 6 m',
        'CNC laser and plasma cut plates, gussets and base plates',
        'Sheet metal works and general machining',
      ],
    },
    route: {
      label: 'Route · Sharjah to Europe',
      heading: 'From Al Sajaa to Europe',
      accentWords: 2,
      image: '/assets/export/export-route-europe.webp',
      alt: 'Map of export routes from the JAH workshop in Sharjah to north-west Europe, central and eastern Europe and the Mediterranean',
      caption: 'Illustrative routes from our workshop in Al Sajaa, Sharjah. Our shipments use alternative routes that do not pass through the Strait of Hormuz.',
    },
    process: EXPORT_PROCESS,
    reasons: {
      heading: 'Why European buyers work with us',
      accentWords: 3,
      items: [
        { title: 'Detailed to BS EN 1090-2', desc: 'Our Tekla team details steel to BS EN 1090-2, and shop drawings are approved before fabrication starts.' },
        { title: 'Coatings to ISO 12944', desc: 'Sandblasting, industrial painting, protective coatings and galvanizing, with coating systems following ISO 12944.' },
        { title: 'Certified quality', desc: 'Our quality and environmental management systems are certified to ISO 9001:2015 and ISO 14001:2015.' },
        { title: 'Our own workshop', desc: 'A 7,000 m² shop floor in Al Sajaa Industrial Area, Sharjah, so your steel is made by us, not passed to a subcontractor.' },
        { title: 'One team, one contact', desc: 'Estimation, detailing, fabrication, finishing and dispatch are handled by one company, with one point of contact for the whole package.' },
        { title: 'Quotes in 24 hours', desc: 'Send us your drawings or specifications and the delivery location, and we typically return a quote within 24 hours.' },
      ],
    },
    related: EXPORT_RELATED('/steel-fabrication-export-europe'),
    faqs: {
      heading: 'Steel fabrication export to Europe: FAQs',
      items: [
        { q: 'Do you fabricate steel for projects in Europe?', a: 'Yes. We fabricate structural and custom steel for clients abroad in our workshop in Al Sajaa Industrial Area, Sharjah, and we quote European projects from drawings and specifications.' },
        { q: 'Which European standards do you work to?', a: 'Our detailing team works to BS EN 1090-2, coating systems follow ISO 12944, and our management systems are certified to ISO 9001:2015 and ISO 14001:2015. Send us your specification, including any CE marking or documentation requirements, and we will confirm what we can deliver before quoting.' },
        { q: 'Can you work from our drawings and models?', a: 'Yes. Send us your drawings, models or specifications. Our detailing team prepares shop drawings in Tekla Structures and AutoCAD for your approval before fabrication starts.' },
        { q: 'How is the steel protected for shipping?', a: 'Steel is sandblasted and finished in our workshop with industrial painting, protective coatings or galvanizing, following ISO 12944 coating systems.' },
        { q: 'Do your shipments go through the Strait of Hormuz?', a: 'No. We use alternative routes for sending materials that do not pass through the Strait of Hormuz.' },
        { q: 'How do I get a quote for a European project?', a: 'Send us your drawings or specifications and the delivery location. We typically return a quote within 24 hours.' },
      ],
    },
  },
}

export const faqSchema = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: items.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
})
