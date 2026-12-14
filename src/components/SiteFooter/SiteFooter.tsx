import { type FC } from 'react';

import { PROJECT_LINKS } from '../../lib/links';

export const SiteFooter: FC = () => (
  <footer className='site-footer'>
    <nav className='flex flex-wrap items-center gap-x-6 gap-y-2'>
      <a href='/privacy/'>Privacy</a>
      <a href='/terms/'>Terms</a>

      {PROJECT_LINKS.map(({ event, href, label }) => (
        <a
          data-track={event}
          href={href}
          key={href}
          rel='noreferrer'
        >
          {label}
        </a>
      ))}
    </nav>

    <p className='text-[13px]'>
      Free to use. Closed source. © {new Date().getFullYear()} devkitty.app. All rights reserved.
    </p>
  </footer>
);
