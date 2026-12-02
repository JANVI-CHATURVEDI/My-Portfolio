import { socials } from '../data/content';

/** Resolve a social link by label, falling back when it is not configured. */
export function socialUrl(label: string, fallback: string): string {
  return socials.find((social) => social.label === label)?.url ?? fallback;
}

export const GITHUB_URL = socialUrl('GitHub', 'https://github.com/JANVI-CHATURVEDI');
export const LINKEDIN_URL = socialUrl('LinkedIn', 'https://linkedin.com/in/janvi1010');
export const X_URL = socialUrl('X / Twitter', 'https://x.com/janvi_0x');
export const EMAIL_URL = socialUrl('Email', 'mailto:janvichaturvedi82@gmail.com');
export const RESUME_URL = socialUrl('Resume', '#');

/** LeetCode has no entry in the shared socials list, so keep it explicit. */
export const LEETCODE_URL = 'https://leetcode.com/u/JANVI1010/';

/** Bare address for clipboard/mailto use, derived from the same source. */
export const CONTACT_EMAIL = EMAIL_URL.replace(/^mailto:/, '');
