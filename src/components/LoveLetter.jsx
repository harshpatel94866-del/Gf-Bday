import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import './LoveLetter.css';

const letterLines = [
  "Dear Nancy,",
  "",
  "Mane khabar chhe ke hu perfect nathi.",
  "Mane khabar chhe me evi mistakes kari chhe jethi tane bau hurt thayu.",
  "Me taro trust todyo… and sachhu kahu toh hu pn mari jaat ne hate karu chhu e vaat mate.",
  "",
  "Evi ketli raat aave chhe jya hu suto nathi,",
  "ane e badhi moment yaad karu chhu jya me tane hurt kari,",
  "bas em thaye chhe ke kaash hu past ma jaine badhu sachu kari saku.",
  "",
  "Pan ek vaat ekdam sachhi chhe,",
  "ke maro prem tara mate ekdam real chhe.",
  "Evo prem nai je time sathe occho thai jaye…",
  "pan evo je kharab time ma bhi vadhare strong thaye.",
  "",
  "Tu mari life ni peace chhe baapka.",
  "Mara kharab divaso ni smile chhe tu.",
  "Tu j e reason chhe jethi mane ek better person banvu chhe.",
  "",
  "Hu tane khali aaje prem nathi karva mangto —",
  "Hu tane aakhi life atlo prem karva mangu chhu",
  "ke tane kyarey mara prem par koi doubt na thaye.",
  "",
  "Hu promise karu chhu ke hu aagal thi vadhare patient banis.",
  "Hu promise karu chhu ke hu tari badhi vaat samjhis.",
  "Hu aapda mate ladish,",
  "jevi pan situation hoye, ame pacho nai padu.",
  "",
  "Kem ke tu e badhi j effort mate worthy chhe, Nancy.",
  "Tara mate hu potane completely change kari sakis. Taro prem atlo j special chhe.",
  "",
  "Happy Birthday, my love.",
  "Tara mate e perfect man banvani chhut kyaarey nathi chhodto. ❤️",
  "",
  "Forever and always,",
  "Your Harshu 🌹",
];

export default function LoveLetter() {
  const sectionRef = useRef(null);
  const [isOpen, setIsOpen] = useState(false);
  const [visible, setVisible] = useState(false);
  const letterRef = useRef(null);
  const envelopeRef = useRef(null);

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
    gsap.fromTo(envelopeRef.current,
      { opacity: 0, y: 40, scale: 0.9 },
      { opacity: 1, y: 0, scale: 1, duration: 1, ease: "power2.out" }
    );
  }, [visible]);

  const handleOpen = () => {
    setIsOpen(true);
    setTimeout(() => {
      if (letterRef.current) {
        gsap.fromTo(letterRef.current,
          { opacity: 0, y: 30, scale: 0.95 },
          { opacity: 1, y: 0, scale: 1, duration: 0.8, ease: "power2.out" }
        );

        // Animate each line appearing
        const lines = letterRef.current.querySelectorAll('.letter-line');
        gsap.fromTo(lines,
          { opacity: 0, x: -15 },
          { opacity: 1, x: 0, duration: 0.5, stagger: 0.04, ease: "power2.out", delay: 0.3 }
        );
      }
    }, 100);
  };

  return (
    <section className="section letter-section" ref={sectionRef} id="my-heart">

      {!isOpen ? (
        <div className="envelope-container" ref={envelopeRef}>
          <div className="envelope">
            <div className="envelope-flap" />
            <div className="envelope-body">
              <span className="envelope-heart">💌</span>
            </div>
          </div>

          <h2 className="envelope-title">
            <span className="glow-text">My Heart</span>
          </h2>
          <p className="envelope-subtitle">
            Words I've been holding inside…
          </p>

          <button className="btn-primary open-heart-btn" onClick={handleOpen}>
            <span>Open My Heart ❤️</span>
          </button>
        </div>
      ) : (
        <div className="letter-container" ref={letterRef}>
          <div className="letter-paper glass-card">
            <div className="letter-decoration-top">❤️ ✉️ ❤️</div>
            <div className="letter-content">
              {letterLines.map((line, i) => (
                <p key={i} className={`letter-line ${line === '' ? 'spacer' : ''} ${i === 0 ? 'greeting' : ''} ${i >= letterLines.length - 2 ? 'signature' : ''}`}>
                  {line}
                </p>
              ))}
            </div>
            <div className="letter-decoration-bottom">
              {[...Array(3)].map((_, i) => (
                <span key={i} className="letter-heart" style={{ animationDelay: `${i * 0.5}s` }}>❤️</span>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
