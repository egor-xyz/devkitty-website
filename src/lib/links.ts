import { RELEASES_PAGE } from './latestRelease';

const REPO = 'https://github.com/egor-xyz/devkitty-releases';

export type SiteLink = { event?: 'feedback_click' | 'github_click'; href: string; label: string };

/** Outbound project links shown in the header and the footer. */
export const PROJECT_LINKS: SiteLink[] = [
  { event: 'github_click', href: REPO, label: 'GitHub' },
  { href: RELEASES_PAGE, label: 'Releases' },
  { event: 'feedback_click', href: `${REPO}/discussions`, label: 'Feedback' }
];
