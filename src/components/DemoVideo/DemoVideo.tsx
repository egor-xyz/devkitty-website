import { type FC, useEffect, useRef, useState } from 'react';

import { track } from '../../lib/analytics';

const VIDEO = '/media/devkitty-demo-16x9.mp4';
const POSTER = '/shots/workspace-dark-1280.webp';
const POSTER_ALT =
  'The Devkitty window: a terminal with coding agent tabs next to a built-in browser, Git worktrees and pull requests.';

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** The demo clip under the hero: a reserved 16:9 box, loaded only near the viewport; the poster stays if the file is missing. */
export const DemoVideo: FC = () => {
  const boxRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [near, setNear] = useState(false);
  const [failed, setFailed] = useState(false);
  const [paused, setPaused] = useState(() => reducedMotion());
  const tracked = useRef(false);

  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setNear(true);
          io.disconnect();
        }
      },
      { rootMargin: '300px' }
    );
    io.observe(box);

    return () => io.disconnect();
  }, []);

  const onPlaying = () => {
    setPaused(false);
    if (!tracked.current) {
      tracked.current = true;
      track('demo_video_play');
    }
  };

  const showVideo = near && !failed;

  return (
    <section
      aria-label='Devkitty demo video'
      className='demo'
    >
      <div
        className='demo-box'
        ref={boxRef}
      >
        <img
          alt={POSTER_ALT}
          className='demo-poster'
          decoding='async'
          height={720}
          src={POSTER}
          width={1280}
        />

        {showVideo && (
          <video
            aria-label='Devkitty demo: coding agents, browser and pull requests in one window'
            autoPlay={!reducedMotion()}
            className='demo-video'
            loop
            muted
            onError={() => setFailed(true)}
            onPause={() => setPaused(true)}
            onPlaying={onPlaying}
            playsInline
            poster={POSTER}
            preload='none'
            ref={videoRef}
          >
            <source
              onError={() => setFailed(true)}
              src={VIDEO}
              type='video/mp4'
            />
          </video>
        )}

        {showVideo && paused && (
          <button
            aria-label='Play the demo video'
            className='demo-play'
            onClick={() => void videoRef.current?.play()}
            type='button'
          >
            <svg
              aria-hidden='true'
              height='28'
              viewBox='0 0 24 24'
              width='28'
            >
              <path
                d='M7 4.5v15l13-7.5z'
                fill='currentColor'
              />
            </svg>
          </button>
        )}
      </div>

      <p className='demo-fallback'>
        <a
          href={VIDEO}
          rel='noreferrer'
        >
          Watch the demo video (MP4)
        </a>
      </p>
    </section>
  );
};
