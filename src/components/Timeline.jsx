import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import './Timeline.css';

const timelineData = [
  {
    icon: '💬',
    title: 'Mingles Server Par Mulaqat',
    text: 'Pehle me tume Mingles server par mila. Tya thi hamari baat start hui. Every notification from you made my heart skip a beat.',
    color: '#ec4899',
    side: 'left',
  },
  {
    icon: '🫂',
    title: 'Friends To Feelings',
    text: 'Thoda j divas ma aapan friends ban gaye. Pachi khabar nai, muje tumare liye kuch feel hone laga—like I was falling in love with you madly, sachi bau prem thai gyo hato.',
    color: '#a855f7',
    side: 'right',
  },
  {
    icon: '😰',
    title: 'The Fear of Rejection',
    text: 'But dar lagto hato ke kahi hu tane propose karu and tu reject kari de toh aapni friendship spoil thai jase. Toh mene aek proper time no wait karyo.',
    color: '#f472b6',
    side: 'left',
  },
  {
    icon: '🎁',
    title: 'The Birthday Proposal',
    text: 'Ane thari bday par propose karyo—tari like no aek moto gift. But you were confused and thodi dar gari hati.',
    color: '#c084fc',
    side: 'right',
  },
  {
    icon: '⏳',
    title: 'Waiting for Your Answer',
    text: 'So tumne time lidho to answer me. And sach kahu to agar reject pan thai jato, muje bura nai lagta. Because I love you and tari darek decision ni hu respect karis.',
    color: '#ec4899',
    side: 'left',
  },
  {
    icon: '🎧',
    title: 'Discord Dates',
    text: 'Pachi toh aapne roz discord par voice calls par betha rehta. Kevi mast mast vato karta aapde, hours felt like seconds with you.',
    color: '#a855f7',
    side: 'right',
  },
  {
    icon: '👫',
    title: 'Pehli Mulaqat at BM',
    text: 'Ham dono first time BM me malya on 10th July 11:41am. Pachi aapan snacks khava gaya, peaceful river side par time spend karyo, some love, and pachi hu ghare aavi gyo.',
    color: '#f472b6',
    side: 'left',
  },
  {
    icon: '🍝',
    title: '20th December - She Came to Me',
    text: 'After few weeks in December 20th, tu aavi manne malva. Me tane pick kari, aapan akhhi city faria, tara fav snacks khada. Te tara haath thi je pasta banavine laveli, bau j yummy hata! Khada pachi jyare tu ghare javani hati, te "good bye" kevu mara mate bau j tuf hatu.',
    color: '#c084fc',
    side: 'right',
  },
  {
    icon: '💔',
    title: 'The Times I Hurt You… I\'m Sorry',
    text: 'I know me kyarek bhulo kari che. I hurt the person I love the most, and that\'s something I\'ll always regret. I\'m sorry, Nancy. Truly, deeply sorry. You deserved better, and hu promise karu chu to be better.',
    color: '#f43f5e',
    side: 'left',
    isApology: true,
  },
  {
    icon: '💍',
    title: 'Our Beautiful Future',
    text: 'Me toh aapda chokra na mate badhu future decide karyu che. Temna names thi lai ne aapan aemne kevi life aapisu. Aapda marriage mate, aapna future dreams, travelling, badhu j decide karyu che. Aa to bas shuruvat che... aakhi life sathe jivani che, saari memories banavani che aapne.',
    color: '#ec4899',
    side: 'right',
  },
];

function TimelineItem({ item, index }) {
  const itemRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2, rootMargin: '0px 0px -50px 0px' }
    );

    if (itemRef.current) observer.observe(itemRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible || !itemRef.current) return;

    gsap.fromTo(itemRef.current,
      {
        opacity: 0,
        x: item.side === 'left' ? -80 : 80,
        y: 30,
      },
      {
        opacity: 1,
        x: 0,
        y: 0,
        duration: 0.6,
        ease: "power2.out",
        delay: 0,
      }
    );
  }, [isVisible, item.side]);

  return (
    <div
      className={`timeline-item ${item.side} ${item.isApology ? 'apology' : ''} ${isVisible ? 'visible' : ''}`}
      ref={itemRef}
      style={{ '--accent': item.color }}
    >
      <div className="timeline-dot">
        <span className="timeline-icon">{item.icon}</span>
        <span className="timeline-dot-ring" />
      </div>

      <div className="timeline-card glass-card">
        <div className="timeline-card-glow" />
        <div className="timeline-card-content">
          <span className="timeline-number">{'0' + (index + 1)}</span>
          <h3 className="timeline-card-title">{item.title}</h3>
          <p className="timeline-card-text">{item.text}</p>
          {item.isApology && (
            <div className="apology-note">
              <span>🥺</span>
              <span>I promise to do better… for you… for us</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Timeline() {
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
      { opacity: 1, y: 0, duration: 0.7, ease: "power2.out" }
    );
  }, [headerVisible]);

  return (
    <section className="section timeline-section" id="our-story">
      <div className="timeline-header" ref={headerRef}>
        <span className="section-tag">Our Journey</span>
        <h2 className="timeline-main-title">
          <span className="glow-text">Our Story</span>
        </h2>
        <p className="timeline-description">
          Every love story is beautiful, but ours is my favorite ❤️
        </p>
      </div>

      <div className="timeline-container">
        <div className="timeline-line" />
        {timelineData.map((item, i) => (
          <TimelineItem key={i} item={item} index={i} />
        ))}
      </div>
    </section>
  );
}
