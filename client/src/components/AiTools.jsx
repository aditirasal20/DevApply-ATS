import { AiToolsData } from '../assets/assets';
import { Link } from 'react-router-dom';
import { IconArrowRight } from './icons';

export default function AiTools() {
  return <section id="ai-tools" className="tools" aria-labelledby="tools-title">
    <div className="tools__intro">
      <p className="kicker">Built for ambitious developers</p>
      <h2 id="tools-title" className="section-title">Everything you need to move forward.</h2>
      <p className="lede">From improving your resume to finding the right opportunities, ResumeLint gives you the tools to build a stronger job search.</p>
    </div>
    <div className="tools__index">
      <ol>
        {AiToolsData.filter(tool => tool.path !== '#').map((tool, i) => (
          <li key={tool.path}>
            <Link to={tool.path} className="tool-row">
              <span className="tool-row__num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              <span className="tool-row__icon"><tool.Icon size={28} /></span>
              <div className="tool-row__text"><h3>{tool.title}</h3><p>{tool.description}</p></div>
              <span className="tool-row__go"><IconArrowRight size={22} /></span>
            </Link>
          </li>
        ))}
      </ol>
      {AiToolsData.filter(tool => tool.path === '#').map(tool => (
        <div key={tool.title} className="tool-row tool-row--soon">
          <span className="tool-row__num" aria-hidden="true">··</span>
          <span className="tool-row__icon"><tool.Icon size={28} /></span>
          <div className="tool-row__text"><span className="tool-row__soon">{tool.title}</span><p>{tool.description}</p></div>
        </div>
      ))}
    </div>
  </section>;
}
