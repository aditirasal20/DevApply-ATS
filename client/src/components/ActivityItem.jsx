import { useState } from 'react';
import { Download, ChevronDown } from 'lucide-react';
import Markdown from 'react-markdown';
import { downloadResult } from '../utils/resultActions';

export default function ActivityItem({ item }) {
  const [expanded, setExpanded] = useState(false);
  const panelId = `activity-${item.id}`;
  return <section className="glass-panel mb-4 overflow-hidden">
    <div className="flex items-center gap-3 p-5">
      <button onClick={() => setExpanded(!expanded)} aria-expanded={expanded} aria-controls={panelId} className="flex-1 min-w-0 text-left rounded-lg">
        <span className="block text-xs text-gray-500 mb-1">{item.feature}</span>
        <span className="block font-semibold break-words">{item.prompt}</span>
        <span className="block text-xs text-gray-500 mt-1">{new Date(item.created_at).toLocaleDateString()}</span>
      </button>
      <button onClick={() => downloadResult(item.result, `${item.feature}_${item.id}_${Date.now()}.txt`)} className="icon-button" aria-label="Download activity result"><Download size={18} /></button>
      <button onClick={() => setExpanded(!expanded)} className="icon-button" aria-label={expanded ? 'Collapse result' : 'Expand result'} aria-expanded={expanded} aria-controls={panelId}><ChevronDown size={18} className={expanded ? 'rotate-180' : ''} /></button>
    </div>
    <div id={panelId} hidden={!expanded} className="border-t border-gray-200 dark:border-gray-700 p-5 prose text-sm"><Markdown>{item.result}</Markdown></div>
  </section>;
}
