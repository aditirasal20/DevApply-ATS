import { AiToolsData } from '../assets/assets';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

export default function AiTools() {
  return <section id="ai-tools" className="marketing-section" aria-labelledby="tools-title">
    <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
      <h2 id="tools-title" className="section-title max-w-xl">Everything you need to move forward.</h2>
      <p className="section-copy lg:max-w-sm text-sm">From improving your resume to finding the right opportunities, DevApply gives you the tools to build a stronger job search.</p>
    </div>
    <div className="tools-grid">{AiToolsData.filter(tool => tool.path !== '#').map(tool => <Link key={tool.path} to={tool.path} className="tool-card"><div className="flex justify-between items-center"><span className="tool-icon"><tool.Icon size={22} /></span><ArrowUpRight size={20} className="text-gray-500" /></div><h3>{tool.title}</h3><p>{tool.description}</p></Link>)}</div>
    {AiToolsData.filter(tool => tool.path === '#').map(tool => <div key={tool.title} className="mt-5 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6 border border-dashed border-gray-300 rounded-xl p-5 text-gray-600"><span className="font-medium text-sm">{tool.title}</span><p className="text-sm">{tool.description}</p></div>)}
    <p className="mt-6 text-xs text-gray-500">Built for ambitious developers</p>
  </section>;
}
