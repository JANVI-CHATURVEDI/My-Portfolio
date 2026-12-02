'use client';

import { useState } from 'react';
import ActivityTabs, { type ActivityTab } from './ActivityTabs';
import ContributionHeatmap from './ContributionHeatmap';
import type { ActivitySource } from '../../../lib/activity';
import { usePrefersReducedMotion } from '../../../lib/reduced-motion';

interface ActivitySectionProps {
  github: ActivitySource;
  leetcode: ActivitySource;
}

/**
 * ACTIVITY block: title + source toggle + heatmap. Same 740px column language
 * as Selected Work; card surface + 1px border + radius match project cards.
 */
export default function ActivitySection({ github, leetcode }: ActivitySectionProps) {
  const [tab, setTab] = useState<ActivityTab>('github');
  const reducedMotion = usePrefersReducedMotion();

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
