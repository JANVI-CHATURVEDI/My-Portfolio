import { socials } from '../data/content';

export function socialUrl(label: string, fallback: string): string {
  return socials.find((social) => social.label === label)?.url ?? fallback;
}

export const GITHUB_URL = socialUrl('GitHub', 'https://github.com/JANVI-CHATURVEDI');
export const LINKEDIN_URL = socialUrl('LinkedIn', 'https://linkedin.com/in/janvi1010');
export const X_URL = socialUrl('X / Twitter', 'https://x.com/janvi_0x');
export const RESUME_URL = socialUrl('Resume', '#');

export const LEETCODE_URL = 'https://leetcode.com/u/JANVI1010/';

const EMAIL_SOCIAL_URL = socialUrl('Email', 'mailto:janvichaturvedi82@gmail.com');

export const CONTACT_EMAIL = EMAIL_SOCIAL_URL.startsWith('mailto:')
  ? EMAIL_SOCIAL_URL.replace(/^mailto:/, '').split('?')[0]
  : 'janvichaturvedi82@gmail.com';

/** Opens Gmail's web composer so the link works without a desktop mail client. */
export const EMAIL_URL = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(CONTACT_EMAIL)}`;
