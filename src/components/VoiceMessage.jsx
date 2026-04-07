import { useEffect, useRef, useState } from 'react';

import { gsap } from 'gsap';
import './VoiceMessage.css';

const subtitles = [
  { time: 0, text: "Happy bday baby..." },
  { time: 2, text: "God bless you..." },
  { time: 4, text: "I love you..." },
  { time: 6, text: "Mwahhh ❤️" }
];

export default function VoiceMessage() {
  const sectionRef = useRef(null);
  const audioRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentTimeCode, setCurrentTimeCode] = useState(0);
  const barsRef = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!visible) return;
    gsap.fromTo(sectionRef.current.querySelector('.voice-card'),
      { opacity: 0, y: 50, scale: 0.95 },
      { opacity: 1, y: 0, scale: 1, duration: 1, ease: "power2.out" }
    );
  }, [visible]);

  // HTML5 Audio Sync
  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => console.error("Audio block:", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration || 180; // fallback 3:00 if not loaded
      setProgress((current / duration) * 100);
      setCurrentTimeCode(current);
    }
  };

  const handleEnded = () => {
    setIsPlaying(false);
    setProgress(0);
    setCurrentTimeCode(0);
  };

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const bars = Array.from({ length: 40 }, (_, i) => {
    const baseHeight = Math.sin(i * 0.5) * 30 + 20;
    return baseHeight;
  });

  const activeSubtitle = [...subtitles].reverse().find(s => currentTimeCode >= s.time);

  return (
    <section className="section voice-section" ref={sectionRef} id="my-voice">
      <div className="voice-card glass-card">
        
        <div className="voice-header">
          <span className="section-tag">For You</span>
          <h2 className="voice-title">
            Listen to Me <span>❤️</span>
          </h2>
          <p className="voice-subtitle">
            Words I couldn't say in person…
          </p>
        </div>

        <div className="voice-player">
          <audio 
            ref={audioRef} 
            src="/audio/Wish.mp3" 
            onTimeUpdate={handleTimeUpdate} 
            onEnded={handleEnded} 
            preload="metadata"
          />

          <button className="play-button" onClick={togglePlay}>
            <span className="play-icon">
              {isPlaying ? '⏸' : '▶'}
            </span>
            <span className="play-button-ring" />
          </button>

          <div className="waveform-container">
            <div className="waveform">
              {bars.map((h, i) => {
                const isActive = (i / bars.length) * 100 <= progress;
                return (
                  <div
                    key={i}
                    ref={el => barsRef.current[i] = el}
                    className={`wave-bar ${isActive ? 'active' : ''} ${isPlaying ? 'playing' : ''}`}
                    style={{
                      '--base-height': `${h}%`,
                      '--delay': `${i * 0.05}s`,
                      '--random': Math.random(),
                    }}
                  />
                );
              })}
            </div>
            <div className="waveform-progress" style={{ width: `${progress}%` }} />
          </div>

          <span className="voice-duration">
            {isPlaying ? formatTime(currentTimeCode) : '▶'}
          </span>
        </div>

        <div className="voice-subtitle-sync">
          <p className="sync-text">{activeSubtitle ? activeSubtitle.text : "..."}</p>
        </div>

        {/* <div className="voice-note">
          <span>🎵</span>
          <span>Your voice message is loaded and synced perfectly.</span>
        </div> */}
      </div>
    </section>
  );
}

function formatTime(seconds) {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
}
