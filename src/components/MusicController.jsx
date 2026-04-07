import { useState, useRef, useEffect } from 'react';
import './MusicController.css';

export default function MusicController() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    // Create audio element
    audioRef.current = new Audio();
    audioRef.current.src = '/music.mp3'; // User places their own romantic background music
    audioRef.current.loop = true;
    audioRef.current.volume = 0.3;

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const toggleMusic = () => {
    setHasInteracted(true);
    if (isPlaying) {
      audioRef.current?.pause();
      setIsPlaying(false);
    } else {
      audioRef.current?.play().catch(() => {
        // Music file might not exist yet
        console.log('Add music.mp3 to public/ folder for background music');
      });
      setIsPlaying(true);
    }
  };

  return (
    <button
      className={`music-controller ${isPlaying ? 'playing' : ''} ${!hasInteracted ? 'hint' : ''}`}
      onClick={toggleMusic}
      title={isPlaying ? 'Pause Music' : 'Play Music'}
    >
      <span className="music-icon">
        {isPlaying ? '🎵' : '🔇'}
      </span>
      <span className="music-rings">
        <span className="music-ring r1" />
        <span className="music-ring r2" />
        <span className="music-ring r3" />
      </span>
    </button>
  );
}
