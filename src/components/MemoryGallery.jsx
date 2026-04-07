import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import './MemoryGallery.css';

const memories = [
  { caption: "My favorite smile ❤️", src: "/images/WhatsApp Image 2026-04-07 at 9.35.15 PM.jpeg" },
  { caption: "Moments I wish I could relive forever", src: "/images/WhatsApp Image 2026-04-07 at 9.35.16 PM.jpeg" },
  { caption: "You make every place beautiful ✨", src: "/images/WhatsApp Image 2026-04-07 at 9.35.17 PM.jpeg" },
  { caption: "My camera-shy queen 📸", src: "/images/WhatsApp Image 2026-04-07 at 9.35.18 PM.jpeg" },
  { caption: "Our little world 🌍", src: "/images/WhatsApp Image 2026-04-07 at 9.35.19 PM.jpeg" },
  { caption: "Every second with you is a gift 🎁", src: "/images/WhatsApp Image 2026-04-07 at 9.35.20 PM.jpeg" },
];

function GalleryItem({ memory, index }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!visible) return;
    gsap.fromTo(ref.current,
      { opacity: 0, y: 40, scale: 0.9 },
      { opacity: 1, y: 0, scale: 1, duration: 0.8, ease: "power2.out", delay: index * 0.1 }
    );
  }, [visible, index]);

  return (
    <div className="gallery-item" ref={ref} style={{ '--accent': memory.color }}>
      <div className="gallery-image-container">
        <img src={memory.src} alt={memory.caption} className="gallery-real-img" />
        <div className="gallery-overlay">
          <span className="gallery-view-text">❤️</span>
        </div>
      </div>
      <div className="gallery-caption">
        <p>{memory.caption}</p>
      </div>
    </div>
  );
}

export default function MemoryGallery() {
  const headerRef = useRef(null);
  const [headerVisible, setHeaderVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHeaderVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    if (headerRef.current) observer.observe(headerRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!headerVisible) return;
    gsap.fromTo(headerRef.current,
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, duration: 1, ease: "power2.out" }
    );
  }, [headerVisible]);

  return (
    <section className="section gallery-section" id="memories">
      <div className="gallery-header" ref={headerRef}>
        <span className="section-tag">Memories</span>
        <h2 className="gallery-title">
          <span className="glow-text">Our Memories</span>
        </h2>
        <p className="gallery-subtitle">
          Every picture tells a story of us 📸
        </p>
      </div>

      <div className="gallery-grid">
        {memories.map((memory, i) => (
          <GalleryItem key={i} memory={memory} index={i} />
        ))}
      </div>

      <p className="gallery-note">
        💡 Replace the placeholders with your real photos to make it perfect!
      </p>
    </section>
  );
}
