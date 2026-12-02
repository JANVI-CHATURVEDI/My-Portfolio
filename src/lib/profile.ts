/**
 * Shared profile identity + environment resolution.
 *
 * Usernames can be overridden through environment variables. Sample values
 * (for example `your-github-username` from `.env.example`) are treated as unset
 * so the real portfolio accounts are used by default.
 */

export const DEFAULT_GITHUB_USERNAME = 'JANVI-CHATURVEDI';
export const DEFAULT_LEETCODE_USERNAME = 'JANVI1010';

/** Placeholder values shipped in `.env.example`, not real account names. */
const SAMPLE_USERNAME = /^your[-_]/i;

export function resolveProfileUsername(
  value: string | undefined,
  fallback: string
): string {
  const configured = value?.trim();
  return configured && !SAMPLE_USERNAME.test(configured) ? configured : fallback;
}

export function githubUsername(): string {
  return resolveProfileUsername(process.env.GITHUB_USERNAME, DEFAULT_GITHUB_USERNAME);
}

export function leetcodeUsername(): string {
  return resolveProfileUsername(process.env.LEETCODE_USERNAME, DEFAULT_LEETCODE_USERNAME);
}
