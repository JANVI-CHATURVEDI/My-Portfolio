'use client';
import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, FileText, Github, Linkedin, Mail, Twitter, } from 'lucide-react';
import Magnetic from './Magnetic';
import { socials } from '../data/content';
import { EASE } from '../lib/motion';
const EMAIL = 'janvichaturvedi82@gmail.com';
const socialIcons: Record<string, React.ReactNode> = {
    GitHub: <Github size={15}/>,
    LinkedIn: <Linkedin size={15}/>,
    'X / Twitter': <Twitter size={15}/>,
    Email: <Mail size={15}/>,
    Resume: <FileText size={15}/>,
};
const lines = ['Let’s make', 'something', 'worth keeping.'];
const departments = [
    'Full-stack development',
    'Frontend engineering',
    'Backend systems',
    'Data & APIs',
    'Interface design',
    'Civic tech',
];
const tools = [
    'Django',
    'React',
    'Next.js',
    'PostgreSQL',
    'Python',
    'Tailwind CSS',
    'MongoDB',
    'Docker',
    'Figma',
    'Leaflet',
];
export default function HomeConnect() {
    const reduced = useReducedMotion();
    const [mounted, setMounted] = useState(false);
    useEffect(() => setMounted(true), []);
    const isReduced = mounted && !!reduced;
    const [copied, setCopied] = useState(false);
    const copy = async () => {
        try {
            await navigator.clipboard.writeText(EMAIL);
            setCopied(true);
            window.setTimeout(() => setCopied(false), 1800);
        }
        catch {
            setCopied(false);
        }
    };
    return (<section id="contact" data-chapter data-dark className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-ink pb-6 pt-20 text-[var(--paper)] sm:pt-24">

      <div aria-hidden className="pointer-events-none absolute -right-[10%] -top-[20%] h-[70vh] w-[70vw] rounded-full opacity-25 blur-[10px]" style={{
            background: 'radial-gradient(closest-side, rgba(255,255,255,0.9), rgba(255,255,255,0.25) 45%, rgba(11,11,12,0) 72%)',
        }}/>

      <div className="shell relative z-10">
        <div className="flex items-center justify-between border-b border-white/15 pb-3">
          <span className="micro text-white/50">07 — Contact</span>
          <span className="micro hidden items-center gap-2 text-white/50 sm:flex">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--paper)]"/>
            Open for work
          </span>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <h2 className="display-xl">
              {lines.map((line, i) => (<span key={line} className="block overflow-hidden pb-[0.04em]">
                  <motion.span initial={isReduced ? false : { y: '110%' }} whileInView={isReduced ? undefined : { y: '0%' }} viewport={{ once: true, margin: '-15%' }} transition={{ duration: 1.1, ease: EASE, delay: i * 0.07 }} className={`block ${i === 2 ? 'serif-italic pl-[0.04em] text-white/85' : ''}`}>
                    {line}
                  </motion.span>
                </span>))}
            </h2>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Magnetic>
                <a href={`mailto:${EMAIL}?subject=Hello%20Janvi`} data-hv="email" className="btn border border-transparent bg-[var(--paper)] text-ink hover:bg-transparent hover:text-[var(--paper)] hover:border-white/30">
                  <span>Start a conversation</span>
                  <ArrowUpRight size={14} className="btn-arrow"/>
                </a>
              </Magnetic>

              <button type="button" onClick={copy} data-hv="copy" className="flex h-[52px] items-center gap-2 rounded-full border border-white/20 px-4 text-[12px] font-medium text-white/80 transition-colors duration-300 hover:border-white/40 hover:text-white">
                {copied ? <Check size={14}/> : <Copy size={14}/>}
                {copied ? 'Copied' : 'Copy email'}
              </button>
            </div>

            <a href={`mailto:${EMAIL}`} className="link-line mt-8 inline-block text-[13px] text-white/55">
              {EMAIL}
            </a>
          </div>

          <div className="lg:col-span-5">
            <div className="glass-dark rounded-[4px] p-5 sm:p-6">
              <p className="micro-sm text-white/40">Direct channels</p>
              <div className="mt-3">
                {socials.map((social) => (<a key={social.label} href={social.url} target={social.url.startsWith('mailto') ? undefined : '_blank'} rel="noopener noreferrer" data-hv="social" className="group flex items-center justify-between border-b border-white/10 py-3 transition-colors duration-300 last:border-b-0 hover:text-white">
                    <span className="flex items-center gap-3 text-[13px] text-white/75 group-hover:text-white">
                      <span className="text-white/40 transition-colors duration-300 group-hover:text-white/70">
                        {socialIcons[social.label]}
                      </span>
                      {social.label}
                    </span>
                    <ArrowUpRight size={14} aria-hidden className="text-white/30 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white"/>
                  </a>))}
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
                <span className="micro-sm text-white/35">Replies in a day or two</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-10 mt-10 border-t border-white/10">
        <div className="marquee py-4">
          <div className="marquee-track">
            {[0, 1].map((copyIndex) => (<span key={copyIndex} aria-hidden={copyIndex === 1} className="flex items-center">
                {departments.map((item) => (<span key={item} className="flex items-center">
                    <span className="serif-italic px-5 text-[clamp(1.4rem,2.8vw,2.3rem)] leading-none text-white/[0.17]">
                      {item}
                    </span>
                    <span className="h-1 w-1 shrink-0 rounded-full bg-white/25"/>
                  </span>))}
              </span>))}
          </div>
        </div>

        <div className="marquee border-t border-white/10 py-3">
          <div className="marquee-track reverse">
            {[0, 1].map((copyIndex) => (<span key={copyIndex} aria-hidden={copyIndex === 1} className="flex items-center">
                {tools.map((item) => (<span key={item} className="flex items-center">
                    <span className="micro px-4 text-white/30">{item}</span>
                    <span className="h-[3px] w-[3px] rounded-full bg-white/20"/>
                  </span>))}
              </span>))}
          </div>
        </div>
      </div>
    </section>);
}
