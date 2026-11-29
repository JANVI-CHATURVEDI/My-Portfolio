'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpRight } from 'lucide-react';
import Puff from './Puff';
export default function FooterBar() {
    const pathname = usePathname();
    if (pathname === '/puff') {
        return null;
    }
    return (<footer className="theme-paper relative border-t border-line">
      <div className="shell py-12 sm:py-14">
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
    </footer>);
}
