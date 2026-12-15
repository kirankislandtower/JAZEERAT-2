import LandingPage from '../components/LandingPage'

export default function ExportEurope() {
  return (
    <LandingPage
      path="/steel-fabrication-export-europe"
      pageKey="export-europe"
      label="EXPORT · EUROPE"
      heroLine1="Fabricated in Sharjah."
      heroLine2="Shipped to Europe."
      image="/assets/milestone-stage5.webp"
      imageAlt="Steel portal frame warehouse under construction"
      imagePosition="center"
      poster="/assets/milestone-stage5.webp"
      primaryCta="Request an Export Quote"
      secondaryCta={{ to: '/steel-fabrication-export', label: 'All Export Markets' }}
      cta={{ eyebrow: 'Steel Fabrication Export to Europe', heading: 'Have a project in Europe?', accent: 'Send us the drawings.' }}
    />
  )
}
