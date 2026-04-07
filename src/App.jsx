import { useState } from 'react';
import StarField from './components/StarField';
import OpeningScene from './components/OpeningScene';
import BirthdayWish from './components/BirthdayWish';
import Countdown from './components/Countdown';
import Timeline from './components/Timeline';
import MemoryGallery from './components/MemoryGallery';
import VoiceMessage from './components/VoiceMessage';
import LoveLetter from './components/LoveLetter';
import CatchMyLove from './components/CatchMyLove';
import HerPov from './components/HerPov';
import BeforeAfter from './components/BeforeAfter';
import FinalScene from './components/FinalScene';
import MusicController from './components/MusicController';
import SectionDivider from './components/SectionDivider';
import './App.css';

// Set Nancy's birthday date here (change year as needed)
const NANCY_BIRTHDAY = '2026-04-08T00:00:00+05:30';

function App() {
  const [started, setStarted] = useState(false);

  return (
    <div className="app">
      <StarField />

      {!started ? (
        <OpeningScene onStart={() => setStarted(true)} />
      ) : (
        <main className="main-content">
          <MusicController />

          <Countdown targetDate={NANCY_BIRTHDAY} />
          <BirthdayWish />
          <SectionDivider variant="hearts" />
          <BeforeAfter />
          <SectionDivider variant="stars" />
          <Timeline />
          <SectionDivider variant="rose" />
          <HerPov />
          <SectionDivider variant="stars" />
          <MemoryGallery />
          <SectionDivider variant="hearts" />
          <VoiceMessage />
          <SectionDivider variant="rose" />
          <LoveLetter />
          <SectionDivider variant="hearts" />
          <CatchMyLove />
          <SectionDivider variant="stars" />
          <FinalScene />

          {/* Navigation dots */}
          <nav className="nav-dots" aria-label="Section navigation">
            <a href="#birthday-wish" className="nav-dot" title="Birthday Wish">
              <span className="nav-dot-inner" />
            </a>
            <a href="#our-story" className="nav-dot" title="Our Story">
              <span className="nav-dot-inner" />
            </a>
            <a href="#memories" className="nav-dot" title="Memories">
              <span className="nav-dot-inner" />
            </a>
            <a href="#my-voice" className="nav-dot" title="My Voice">
              <span className="nav-dot-inner" />
            </a>
            <a href="#my-heart" className="nav-dot" title="My Heart">
              <span className="nav-dot-inner" />
            </a>
            <a href="#interactive-hearts" className="nav-dot" title="Catch My Love">
              <span className="nav-dot-inner" />
            </a>
            <a href="#final" className="nav-dot" title="Final">
              <span className="nav-dot-inner" />
            </a>
          </nav>
        </main>
      )}
    </div>
  );
}

export default App;
