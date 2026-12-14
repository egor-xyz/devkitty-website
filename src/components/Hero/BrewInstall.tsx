import { type FC, useEffect, useState } from 'react';

import { track } from '../../lib/analytics';
import { BREW_COMMAND, copyBrewCommand } from '../../lib/brew';

const COPIED_MS = 1800;

/** A quiet second way to install: the Homebrew command in a chip with a copy button (copies only on click). */
export const BrewInstall: FC = () => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), COPIED_MS);

    return () => window.clearTimeout(timer);
  }, [copied]);

  return (
    <div
      className='brew'
      data-download-link
    >
      <div className='brew-chip'>
        <code>{BREW_COMMAND}</code>

        <button
          aria-label={copied ? 'Copied' : 'Copy the Homebrew install command'}
          className={copied ? 'brew-copy done' : 'brew-copy'}
          data-brew-copy
          onClick={() =>
            void copyBrewCommand().then((ok) => {
              setCopied(ok);
              if (ok) track('brew_copy_click');
            })
          }
          type='button'
        >
          <svg
            aria-hidden='true'
            fill='none'
            height='16'
            stroke='currentColor'
            strokeLinecap='round'
            strokeLinejoin='round'
            strokeWidth='2'
            viewBox='0 0 24 24'
            width='16'
          >
            {copied ? (
              <path d='M5 12.5l4.5 4.5L19 7.5' />
            ) : (
              <>
                <rect
                  height='13'
                  rx='2'
                  width='13'
                  x='8'
                  y='8'
                />

                <path d='M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2' />
              </>
            )}
          </svg>

          <span className='lbl-t'>{copied ? 'Copied!' : 'Copy'}</span>

          <span
            aria-live='polite'
            className='sr-only'
            role='status'
          >
            {copied ? 'Copied' : ''}
          </span>
        </button>
      </div>
    </div>
  );
};
