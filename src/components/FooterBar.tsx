'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, Github, Linkedin } from 'lucide-react';
import { useEffect, useState } from 'react';
import { GITHUB_URL, LEETCODE_URL, LINKEDIN_URL } from '../lib/socials';
import { isActivePath } from '../lib/navigation';
import Puff from './Puff';
import ActivityGrid from './ActivityGrid';
import { useTheme } from './ThemeProvider';

const NAV = [
    { label: 'Home', href: '/' },
    { label: 'Projects', href: '/projects' },
    { label: 'About', href: '/about' },
];

interface GithubActivity {
    login: string;
    publicRepos: number | null;
    followers: number | null;
    since: string | null;
    total: number;
    oldest: string | null;
    counts: Record<string, number>;
}

interface LeetcodeActivity {
    username: string;
    solvedAll: number | null;
    solvedEasy: number | null;
    solvedMedium: number | null;
    solvedHard: number | null;
    submissionsAll: number | null;
    ranking: number | null;
    counts: Record<string, number>;
}

const istFormat = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
});

function useActivityEndpoint<T>(url: string) {
    const [data, setData] = useState<T | null>(null);
    const [error, setError] = useState(false);

    useEffect(() => {
        let cancelled = false;
        fetch(url)
            .then((response) => (response.ok ? response.json() : Promise.reject(new Error(String(response.status)))))
            .then((payload) => {
                if (cancelled) return;
                if (payload?.error) setError(true);
                else setData(payload as T);
            })
            .catch(() => {
                if (!cancelled) setError(true);
            });
        return () => {
            cancelled = true;
        };
    }, [url]);

    return { data, error };
}

export default function FooterBar() {
    const pathname = usePathname();
    const { theme } = useTheme();
    const gridAccent = theme === 'dark' ? '#c9b8ff' : '#6a47f0';
    const [tab, setTab] = useState<'github' | 'leetcode'>('github');
    const { data: gh, error: ghError } = useActivityEndpoint<GithubActivity>('/api/activity/github');
    const { data: lc, error: lcError } = useActivityEndpoint<LeetcodeActivity>('/api/activity/leetcode');
    const [time, setTime] = useState<string | null>(null);

    useEffect(() => {
        const tick = () => setTime(istFormat.format(new Date()));
        tick();
        const id = window.setInterval(tick, 30000);
        return () => window.clearInterval(id);
    }, []);

    if (pathname === '/puff') return null;

    return (<footer id="activity" className="relative border-t border-ink/10 bg-[var(--paper)] text-ink pb-16 sm:pb-20">
      <div className="shell py-8 sm:py-10">
        <div className="w-full">

          {pathname === '/' && (<>
          <div className="ft-activity-head">
            <span className="ft-label">activity</span>
            <div className="ft-tabs" role="tablist" aria-label="Activity source">
              <button type="button" role="tab" aria-selected={tab === 'github'} className={tab === 'github' ? 'is-active' : ''} onClick={() => setTab('github')}>
                github
              </button>
              <span className="ft-tab-sep" aria-hidden="true">/</span>
              <button type="button" role="tab" aria-selected={tab === 'leetcode'} className={tab === 'leetcode' ? 'is-active' : ''} onClick={() => setTab('leetcode')}>
                leetcode
              </button>
            </div>
          </div>

          <div className="ft-panel" role="tabpanel">
            {tab === 'github' ? (
                gh ? (<>
                  <ActivityGrid counts={gh.counts} unit="contributions in the last year" accent={gridAccent} />
                  <p className="ft-stats">
                    <span><b>{gh.publicRepos ?? '—'}</b> public repos</span>
                    <span><b>{gh.followers ?? '—'}</b> followers</span>
                    {gh.since && <span>since <b>{new Date(gh.since).getUTCFullYear()}</b></span>}
                    <a className="ft-profile" href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
                      @{gh.login} <ArrowUpRight size={11} aria-hidden/>
                    </a>
                  </p>
                </>) : (
                  <div className="ft-fallback">
                    {ghError ? (<>
                      live activity is unavailable right now.{' '}
                      <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">view @JANVI-CHATURVEDI on github <ArrowUpRight size={11} aria-hidden/></a>
                    </>) : 'loading activity…'}
                  </div>
                )
            ) : (
                lc ? (<>
                  <ActivityGrid counts={lc.counts} unit="accepted submissions in the last year" accent={gridAccent} />
                  <p className="ft-stats">
                    <span><b>{lc.solvedAll ?? '—'}</b> solved</span>
                    <span>easy <b>{lc.solvedEasy ?? '—'}</b></span>
                    <span>medium <b>{lc.solvedMedium ?? '—'}</b></span>
                    <span>hard <b>{lc.solvedHard ?? '—'}</b></span>
                    {lc.ranking !== null && <span>ranking <b>#{lc.ranking}</b></span>}
                    <a className="ft-profile" href={LEETCODE_URL} target="_blank" rel="noopener noreferrer">
                      @{lc.username} <ArrowUpRight size={11} aria-hidden/>
                    </a>
                  </p>
                </>) : (
                  <div className="ft-fallback">
                    {lcError ? (<>
                      live stats are unavailable right now.{' '}
                      <a href={LEETCODE_URL} target="_blank" rel="noopener noreferrer">view @JANVI1010 on leetcode <ArrowUpRight size={11} aria-hidden/></a>
                    </>) : 'loading activity…'}
                  </div>
                )
            )}
          </div>

          <div className="ft-divider" role="separator"/>
          </>)}

          <div className="ft-closing">
            <div>
              <p className="ft-thanks">thanks for stopping by.</p>
              <p className="ft-signature">Janvi</p>
              <Link
                href="/about#quick-note"
                className="mt-1 inline-block text-xs text-ink/60 underline decoration-ink/25 underline-offset-4 transition-colors hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--c1)] motion-reduce:transition-none"
              >
                send her a quick msg in seconds
              </Link>
            </div>
            <div className="ft-socials">
              <a className="ft-social" href={GITHUB_URL} target="_blank" rel="noopener noreferrer" aria-label="GitHub" title="GitHub" data-hv="social">
                <Github size={16} aria-hidden/>
              </a>
              <a className="ft-social" href={LEETCODE_URL} target="_blank" rel="noopener noreferrer" aria-label="LeetCode" title="LeetCode" data-hv="social">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M13.483 0a1.2 1.2 0 0 1 .857.356l7.304 7.304a1.2 1.2 0 0 1 0 1.697l-7.304 7.304a1.2 1.2 0 0 1-1.697 0l-1.697-1.697 1.697-1.697 0.85 0.85 5.607-5.607-5.607-5.607-5.607 5.607 0.85 0.85-1.697 1.697-1.697-1.697a1.2 1.2 0 0 1 0-1.697L12.626.356A1.2 1.2 0 0 1 13.483 0zM6.42 6.42a1.2 1.2 0 0 1 1.697 0l1.697 1.697-1.697 1.697-.85-.85-5.607 5.607 5.607 5.607 5.607-5.607-.85-.85 1.697-1.697 1.697 1.697a1.2 1.2 0 0 1 0 1.697l-7.304 7.304a1.2 1.2 0 0 1-1.697 0L.356 15.414a1.2 1.2 0 0 1 0-1.697l7.304-7.304z" />
                </svg>
              </a>
              <a className="ft-social" href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" title="LinkedIn" data-hv="social">
                <Linkedin size={16} aria-hidden/>
              </a>
            </div>
          </div>

          <nav className="ft-nav" aria-label="Footer">
            {NAV.map((item, i) => (<span key={item.href} style={{ display: 'contents' }}>
                {i > 0 && <span className="ft-nav-sep" aria-hidden="true">/</span>}
                <Link href={item.href} className={isActivePath(pathname, item.href) ? 'is-active' : ''} aria-current={isActivePath(pathname, item.href) ? 'page' : undefined}>
                  {item.label}
                </Link>
              </span>))}
          </nav>

          <div className="ft-bottom">
            <div>
              <p className="ft-loc">Kanpur, India</p>
              <p className="ft-copy">© {new Date().getFullYear()} Janvi Chaturvedi. All rights reserved.</p>
            </div>
            <span className="ft-pill" aria-label="Current time in India Standard Time">
              <i aria-hidden="true"/>
              {time ?? '··:··'} IST
            </span>
          </div>

          <div className="mt-10">
            <Link href="/puff" data-hv="puff" className="puff-teaser group">
              <span className="puff-teaser__visual" aria-hidden="true">
                <Puff className="h-full w-full" label=""/>
              </span>
              <span className="puff-teaser__copy">
                <span className="micro text-ink/45">A little detour</span>
                <span className="mt-2 block font-display text-[clamp(1.7rem,3vw,2.6rem)] leading-none tracking-[-0.03em]">
                  Meet Puff
                </span>
                <span className="mt-2 block max-w-[46ch] text-[13px] leading-relaxed text-ink/60">
                  A small cloud with a lot on her mind. She drifts, thinks out loud,
                  and occasionally turns into a dragon.
                </span>
              </span>
              <span className="puff-teaser__arrow" aria-hidden="true">
                <ArrowUpRight size={18}/>
              </span>
            </Link>
          </div>
        </div>
      </div>
    </footer>);
}
