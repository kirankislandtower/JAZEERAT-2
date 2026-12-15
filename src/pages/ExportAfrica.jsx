import LandingPage from '../components/LandingPage'

export default function ExportAfrica() {
  return (
    <LandingPage
      path="/steel-fabrication-export-africa"
      pageKey="export-africa"
      label="EXPORT · AFRICA"
      heroLine1="Fabricated in Sharjah."
      heroLine2="Shipped to Africa."
      image="/assets/project-6.webp"
      imageAlt="Fabricated steel modules lifted into place by crawler crane on an industrial site"
      imagePosition="center"
      poster="/assets/project-6.webp"
      primaryCta="Request an Export Quote"
      secondaryCta={{ to: '/steel-fabrication-export', label: 'All Export Markets' }}
      cta={{ eyebrow: 'Steel Fabrication Export to Africa', heading: 'Have a project in Africa?', accent: 'Send us the drawings.' }}
    />
  )
}
