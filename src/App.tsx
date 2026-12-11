import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { AboutSection } from './components/AboutSection';
import { ExperienceSection } from './components/ExperienceSection';
import { FikaMomentSection } from './components/FikaMomentSection';
import { Footer } from './components/Footer';
import {
  GallerySection,
  TestimonialsSection,
} from './components/GalleryAndTestimonials';
import { HeroSection } from './components/HeroSection';
import { FinalCTASection, LocationSection } from './components/LocationAndCTA';
import { MenuSection } from './components/MenuSection';
import { ScrollProgressRibbon } from './components/MotionPrimitives';
import { Navbar } from './components/Navbar';
import { ReservationSection } from './components/ReservationSection';
import { WhyChooseUsSection } from './components/WhyChooseUsSection';

export function App() {
  const [moodNote, setMoodNote] = useState('');

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FBF9F4] text-[#42291F]">
        <ScrollProgressRibbon />
        <Navbar />
        <main id="main-content">
          <HeroSection />
          <AboutSection />
          <MenuSection />
          <ExperienceSection />
          <WhyChooseUsSection />
          <FikaMomentSection onSelectMoodForBooking={setMoodNote} />
          <GallerySection />
          <TestimonialsSection />
          <ReservationSection prefilledRequest={moodNote} />
          <LocationSection />
          <FinalCTASection />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
