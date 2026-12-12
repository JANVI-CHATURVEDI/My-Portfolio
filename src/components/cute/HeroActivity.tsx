'use client';

import { useState } from 'react';
import ActivityTabs, { type ActivityTab } from '../portfolio/activity-footer/ActivityTabs';
import ContributionHeatmap from '../portfolio/activity-footer/ContributionHeatmap';
import type { ActivitySource } from '../../lib/activity';

/**
 * The contribution graph lives inside the hero, directly under the actions,
 * just like the reference. Both sources stay available through the tiny tabs.
 */
export default function HeroActivity({
  github,
  leetcode,
  today,
}: {
  github: ActivitySource;
  leetcode: ActivitySource;
  today: string;
}) {
  const [tab, setTab] = useState<ActivityTab>('github');
  const source = tab === 'github' ? github : leetcode;
  const noun = source.noun || (tab === 'github' ? 'contributions' : 'submissions');

  return (
    <div className="ct-hero-activity">
      <div className="ct-hero-activity-head">
        <ActivityTabs active={tab} onChange={setTab} />
      </div>

      <ContributionHeatmap
        source={source}
        tabKey={tab}
        noun={noun}
        tooltipNoun={noun}
        today={today}
      />
    </div>
  );
}

/** Shell shown while the activity APIs resolve; keeps the hero layout stable. */
export function HeroActivityFallback() {
  return (
    <div className="ct-hero-activity" aria-hidden="true">
      <div className="ct-hero-activity-head">
        <ActivityTabs active="github" onChange={() => {}} />
      </div>
      <div className="ct-activity-skeleton" />
    </div>
  );
}
