import { useState } from 'react';
import { IconArrowLeft, IconArrowRight } from './icons';

export default function Testimonials() {
  const cardsData = [
    {

      name: "Briar Martin",
      handle: "@briarcodes",
      role: "Frontend Engineer",
      text: "The Cover Letter Generator is pure magic. It tailored my application perfectly to the job description and I landed an interview within 24 hours.",
    },
    {

      name: "Avery Johnson",
      handle: "@averydev",
      role: "Full Stack Developer",
      text: "ResumeLint's Resume Analyzer found critical keywords I was missing. My callback rate has jumped by at least 40% since I started using it.",
    },
    {

      name: "Jordan Lee",
      handle: "@jordanbuilds",
      role: "Software Engineer",
      text: "The Project Bullet Enhancer transformed my weak bullet points into strong, metric-driven achievements. Highly recommend for any dev looking to level up.",
    },
    {

      name: "Marcus Chen",
      handle: "@marcus_dev",
      role: "Junior Developer",
      text: "As a self-taught dev, I struggled with how to present my portfolio. ResumeLint guided me to position my skills perfectly and helped me land my first tech role.",
    },
    {

      name: "Sarah Jenkins",
      handle: "@sarahjtech",
      role: "React Developer",
      text: "I was tired of writing repetitive cover letters. ResumeLint automated the boring parts while keeping my personal voice intact. A total game changer.",
    },
  ];


  const [index, setIndex] = useState(0);
  const card = cardsData[index];
  return <section className="voices band" aria-labelledby="testimonials-title">
    <div className="voices__head">
      <div><p className="kicker">Wall of Love</p><h2 id="testimonials-title">Loved by builders</h2></div>
      <p>Join thousands of developers landing their dream roles with AI.</p>
    </div>
    <figure className="voices__figure" aria-live="polite" aria-atomic="true">
      <svg className="voices__mark" viewBox="0 0 64 48" aria-hidden="true"><path d="M0 48V26L14 0h14L20 22h8v26zM36 48V26L50 0h14l-8 22h8v26z" /></svg>
      <blockquote>{card.text}</blockquote>
      <figcaption>
        <span className="voices__avatar" aria-hidden="true">{card.name.split(' ').map(part => part[0]).join('')}</span>
        <span><strong>{card.name}</strong> <span className="voices__handle">{card.handle}</span><span className="voices__role">{card.role}</span></span>
      </figcaption>
    </figure>
    <div className="voices__controls">
      <div className="voices__steps" aria-hidden="true">{cardsData.map((c, i) => <span key={c.handle} className={i === index ? 'is-current' : ''} />)}</div>
      <span className="voices__count">{index + 1} / {cardsData.length}</span>
      <div className="voices__buttons">
        <button className="icon-btn" aria-label="Previous testimonial" onClick={() => setIndex((index + cardsData.length - 1) % cardsData.length)}><IconArrowLeft size={20} /></button>
        <button className="icon-btn" aria-label="Next testimonial" onClick={() => setIndex((index + 1) % cardsData.length)}><IconArrowRight size={20} /></button>
      </div>
    </div>
  </section>;
}
