'use client';

import { useEffect, useState } from 'react';
import ActivityTabs, { type ActivityTab } from './ActivityTabs';
import ContributionHeatmap from './ContributionHeatmap';
import type { ActivitySource } from '../../../lib/activity';

interface ActivitySectionProps {
  github: ActivitySource;
  leetcode: ActivitySource;
}

function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);
  return reduced;
}

/**
 * ACTIVITY block: title + source toggle + heatmap. Same 740px column language
 * as Selected Work; card surface + 1px border + radius match project cards.
 */
export default function ActivitySection({ github, leetcode }: ActivitySectionProps) {
  const [tab, setTab] = useState<ActivityTab>('github');
  const reducedMotion = useReducedMotion();

  const source = tab === 'github' ? github : leetcode;
  const noun = source.noun || (tab === 'github' ? 'contributions' : 'submissions');

  return (
    <section className="v2-af-activity" aria-labelledby="v2-af-activity-title">
      <div className="v2-af-activity-header">
        <h2 id="v2-af-activity-title" className="v2-af-title">
          Activity
        </h2>
        <ActivityTabs active={tab} onChange={setTab} />
      </div>

      <div className="v2-af-card">
        <ContributionHeatmap
          source={source}
          tabKey={tab}
          noun={noun}
          tooltipNoun={noun}
          reducedMotion={reducedMotion}
        />
      </div>
    </section>
  );
}
