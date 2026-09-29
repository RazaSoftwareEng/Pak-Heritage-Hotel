import Reveal from './Reveal';

export default function SectionHeading({ eyebrow, title, text, light = false, center = true }) {
  return (
    <Reveal className={`section-heading ${center ? 'is-center' : ''} ${light ? 'is-light' : ''}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      <span className="ornament" aria-hidden="true">
        <i /> ✦ <i />
      </span>
      {text && <p>{text}</p>}
    </Reveal>
  );
}
