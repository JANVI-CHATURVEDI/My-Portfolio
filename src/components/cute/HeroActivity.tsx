'use client';

import { useState } from 'react';
import ActivityTabs, { type ActivityTab } from '../features/activity-footer/ActivityTabs';
import ContributionHeatmap from '../features/activity-footer/ContributionHeatmap';
import type { ActivitySource } from '../../lib/activity';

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
