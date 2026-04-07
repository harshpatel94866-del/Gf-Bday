import { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import './OpeningScene.css';

const typewriterLines = [
  { text: "Hey Nancy… ❤️", delay: 400 },
  { text: "I know me kyarek bhulo kari che…", delay: 300 },
  { text: "But every imperfect moment with you…", delay: 300 },
  { text: "is still the most beautiful part of my life…", delay: 400 },
  { text: "I made this just for you… 🌹", delay: 400 },
];

export default function OpeningScene({ onStart }) {
  const [currentLine, setCurrentLine] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [completedLines, setCompletedLines] = useState([]);
  const [showButton, setShowButton] = useState(false);
  const [isStarting, setIsStarting] = useState(false);
  const containerRef = useRef(null);
  const buttonRef = useRef(null);

  useEffect(() => {
    if (currentLine >= typewriterLines.length) {
      setTimeout(() => setShowButton(true), 500);
      return;
    }

    const line = typewriterLines[currentLine];
    let charIndex = 0;
    setDisplayedText('');

    const startTyping = () => {
      const interval = setInterval(() => {
        if (charIndex < line.text.length) {
          setDisplayedText(line.text.substring(0, charIndex + 1));
          charIndex++;
        } else {
          clearInterval(interval);
          setTimeout(() => {
            setCompletedLines(prev => [...prev, line.text]);
            setCurrentLine(prev => prev + 1);
          }, line.delay);
        }
      }, 35);

      return () => clearInterval(interval);
    };

    const timer = setTimeout(startTyping, currentLine === 0 ? 800 : 150);
    return () => clearTimeout(timer);
  }, [currentLine]);

  useEffect(() => {
    if (showButton && buttonRef.current) {
      gsap.fromTo(buttonRef.current,
        { opacity: 0, y: 30, scale: 0.8 },
        { opacity: 1, y: 0, scale: 1, duration: 1, ease: "elastic.out(1, 0.5)" }
      );
    }
  }, [showButton]);

  const handleStart = () => {
    setIsStarting(true);
    gsap.to(containerRef.current, {
      opacity: 0,
      scale: 1.05,
      filter: 'blur(10px)',
      duration: 1.2,
      ease: "power2.inOut",
      onComplete: onStart,
    });
  };

  return (
    <div className={`opening-scene ${isStarting ? 'starting' : ''}`} ref={containerRef}>
      <div className="opening-ambient-orb orb-1" />
      <div className="opening-ambient-orb orb-2" />
      <div className="opening-ambient-orb orb-3" />
      
      <div className="opening-content">
        <div className="rose-icon">🌹</div>
        
        <div className="typewriter-container">
          {completedLines.map((line, i) => (
            <p key={i} className="typed-line completed">{line}</p>
          ))}
          {currentLine < typewriterLines.length && (
            <p className="typed-line active">
              {displayedText}
              <span className="cursor">|</span>
            </p>
          )}
        </div>

        {showButton && (
          <button
            ref={buttonRef}
            className="start-button"
            onClick={handleStart}
          >
            <span className="start-button-glow" />
            <span className="start-button-text">
              ✨ Start Your Surprise ✨
            </span>
          </button>
        )}
      </div>

      <div className="opening-bottom-fade" />
    </div>
  );
}
