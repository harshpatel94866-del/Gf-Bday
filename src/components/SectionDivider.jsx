import './SectionDivider.css';

export default function SectionDivider({ variant = 'hearts' }) {
  return (
    <div className={`section-divider ${variant}`}>
      {variant === 'hearts' && (
        <>
          <span className="divider-line" />
          <span className="divider-icon">💕</span>
          <span className="divider-line" />
        </>
      )}
      {variant === 'stars' && (
        <>
          <span className="divider-line" />
          <span className="divider-icon">✨</span>
          <span className="divider-line" />
        </>
      )}
      {variant === 'rose' && (
        <>
          <span className="divider-line" />
          <span className="divider-icon">🌹</span>
          <span className="divider-line" />
        </>
      )}
    </div>
  );
}
