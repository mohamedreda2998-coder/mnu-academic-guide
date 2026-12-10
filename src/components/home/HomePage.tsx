import { ClosingCallToAction } from './ClosingCallToAction'
import { FeatureAreas } from './FeatureAreas'
import { HeroSection } from './HeroSection'
import { JourneySection } from './JourneySection'

export function HomePage() {
  return (
    <main id="main-content">
      <HeroSection />
      <FeatureAreas />
      <JourneySection />
      <ClosingCallToAction />
    </main>
  )
}
