import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ReplyTemplatesSection } from './components/ReplyTemplatesSection';
import { EscalationTrackerSection } from './components/EscalationTrackerSection';
import { KycChecklistSection } from './components/KycChecklistSection';
import { BackgroundSection } from './components/BackgroundSection';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F8FAFC] text-[#261842] flex flex-col">
        <Navbar />

        <main className="flex-1 space-y-4">
          <HeroSection />
          <ReplyTemplatesSection />
          <EscalationTrackerSection />
          <KycChecklistSection />
          <BackgroundSection />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
