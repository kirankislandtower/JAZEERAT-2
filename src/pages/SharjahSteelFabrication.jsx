import LandingPage from '../components/LandingPage'

export default function SharjahSteelFabrication() {
  return (
    <LandingPage
      path="/steel-fabrication-sharjah"
      pageKey="sharjah"
      label="SHARJAH"
      heroLine1="Our workshop."
      heroLine2="Al Sajaa, Sharjah."
      video="/assets/facilities-hero.mp4"
      poster="/assets/assetsJazeerat/mild-steel-fabrication-works.webp"
      primaryCta="Request a Quote"
      secondaryCta={{ to: '/facilities', label: 'Tour Our Facilities' }}
      cta={{ eyebrow: 'Steel Fabrication in Sharjah', heading: 'Have a Sharjah project?', accent: 'Send us the drawings.' }}
    />
  )
}
