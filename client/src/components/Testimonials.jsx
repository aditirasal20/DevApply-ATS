import { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';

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
      text: "DevApply's Resume Analyzer found critical keywords I was missing. My callback rate has jumped by at least 40% since I started using it.",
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
      text: "As a self-taught dev, I struggled with how to present my portfolio. DevApply guided me to position my skills perfectly and helped me land my first tech role.",
    },
    {

      name: "Sarah Jenkins",
      handle: "@sarahjtech",
      role: "React Developer",
      text: "I was tired of writing repetitive cover letters. DevApply automated the boring parts while keeping my personal voice intact. A total game changer.",
    },
  ];


  const [index, setIndex] = useState(0);
  const card = cardsData[index];
  return <section className="testimonial-section" aria-labelledby="testimonials-title">
    <div className="marketing-section testimonial-layout">
      <div><p className="text-sm text-gray-600 mb-4">Wall of Love</p><h2 id="testimonials-title" className="section-title">Loved by builders</h2><p className="section-copy mt-5">Join thousands of developers landing their dream roles with AI.</p>
        <div className="flex gap-3 items-center mt-8"><button className="icon-button" aria-label="Previous testimonial" onClick={() => setIndex((index + cardsData.length - 1) % cardsData.length)}><ArrowLeft size={18} /></button><span className="text-sm text-gray-600 tabular-nums">{index + 1} / {cardsData.length}</span><button className="icon-button" aria-label="Next testimonial" onClick={() => setIndex((index + 1) % cardsData.length)}><ArrowRight size={18} /></button></div>
      </div>
      <div aria-live="polite" aria-atomic="true"><blockquote className="testimonial-quote">“{card.text}”</blockquote><div className="flex items-center gap-3 mt-7"><span className="testimonial-avatar" aria-hidden="true">{card.name.split(' ').map(part => part[0]).join('')}</span><div><p className="font-semibold text-sm">{card.name} <span className="text-gray-500 font-normal">{card.handle}</span></p><p className="text-sm text-gray-600">{card.role}</p></div></div></div>
    </div>
  </section>;
}
