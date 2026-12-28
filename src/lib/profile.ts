
const DEFAULT_GITHUB_USERNAME = 'JANVI-CHATURVEDI';
const DEFAULT_LEETCODE_USERNAME = 'JANVI1010';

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
