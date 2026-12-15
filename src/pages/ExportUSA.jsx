import LandingPage from '../components/LandingPage'

export default function ExportUSA() {
  return (
    <LandingPage
      path="/steel-fabrication-export-usa"
      pageKey="export-usa"
      label="EXPORT · USA"
      heroLine1="Fabricated in Sharjah."
      heroLine2="Shipped to the USA."
      image="/assets/project-5.webp"
      imageAlt="Multi-storey structural steel frame building at sunset"
      imagePosition="center"
      poster="/assets/project-5.webp"
      primaryCta="Request an Export Quote"
      secondaryCta={{ to: '/steel-fabrication-export', label: 'All Export Markets' }}
      cta={{ eyebrow: 'Steel Fabrication Export to the USA', heading: 'Have a project in the USA?', accent: 'Send us the drawings.' }}
    />
  )
}
