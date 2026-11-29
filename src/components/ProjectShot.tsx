'use client';
import { ArrowUpRight } from 'lucide-react';
export function hostOf(link?: string) {
    if (!link)
        return 'github.com';
    try {
        return new URL(link).hostname.replace(/^www\./, '');
    }
    catch {
        return 'github.com';
    }
}
export default function ProjectShot({ image, name, link, priority = false, className = '', ratio = 'aspect-[11/5]', }: {
    image: string;
    name: string;
    link?: string;
    priority?: boolean;
    className?: string;
    ratio?: string;
}) {
    return (<div className={`overflow-hidden rounded-[5px] bg-[var(--paper-deep)] ${className}`}>
      <div className="flex items-center gap-1.5 bg-white/45 px-3 py-1">
        <span className="h-[5px] w-[5px] rounded-full bg-ink/20"/>
        <span className="h-[5px] w-[5px] rounded-full bg-ink/20"/>
        <span className="h-[5px] w-[5px] rounded-full bg-ink/20"/>
        <span className="ml-2 truncate font-mono text-[10px] leading-none tracking-[0.04em] text-ink/35">
          {hostOf(link)}
        </span>
        <ArrowUpRight size={11} aria-hidden className="ml-auto shrink-0 text-ink/30 transition-all duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink"/>
      </div>

      <div className="relative overflow-hidden">
        <img src={image} alt={`${name} — interface`} loading={priority ? 'eager' : 'lazy'} decoding="async" className={`${ratio} w-full block object-fill object-center transition-transform duration-[1100ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]`}/>
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/[0.07] via-transparent to-transparent"/>
      </div>
    </div>);
}
