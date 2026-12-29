import { useState } from 'react';
import { IconChevron, IconDownload } from './icons';
import Markdown from 'react-markdown';
import { downloadResult } from '../utils/resultActions';

export default function ActivityItem({ item }) {
  const [expanded, setExpanded] = useState(false);
  const panelId = `activity-${item.id}`;
  return <section className="activity-item">
    <div className="activity-item__row">
      <button onClick={() => setExpanded(!expanded)} aria-expanded={expanded} aria-controls={panelId} className="activity-item__toggle">
        <span className="label">{item.feature} · {new Date(item.created_at).toLocaleDateString()}</span>
        <span className="activity-item__prompt">{item.prompt}</span>
      </button>
      <button onClick={() => downloadResult(item.result, `${item.feature}_${item.id}_${Date.now()}.txt`)} className="icon-btn" aria-label="Download activity result"><IconDownload size={18} /></button>
      <button onClick={() => setExpanded(!expanded)} className="icon-btn" aria-label={expanded ? 'Collapse result' : 'Expand result'} aria-expanded={expanded} aria-controls={panelId}><IconChevron size={18} className={expanded ? 'is-flipped' : ''} /></button>
    </div>
    <div id={panelId} hidden={!expanded} className="activity-item__body prose"><Markdown>{item.result}</Markdown></div>
  </section>;
}
