import type { EnjibimContent } from '../content/cms-runtime';
import { motionDelay } from '../lib/motion';

export interface WorkflowStripProps {
  content: EnjibimContent;
}

export function WorkflowStrip({ content }: WorkflowStripProps) {
  return (
    <div className="strip">
      <div className="wrap">
        {content.WORKFLOW_STRIP.items.map((item, idx) => (
          <div key={item.id} data-motion="up" style={motionDelay(idx * 70)}>
            {item.code} {'\u00A0'} {item.title}
          </div>
        ))}
      </div>
    </div>
  );
}
