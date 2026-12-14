import { type FC, useEffect, useRef, useState } from 'react';

import { track } from '../../lib/analytics';

const VIDEO = '/media/devkitty-demo-16x9.mp4';
const POSTER = '/media/devkitty-demo-poster.jpg';
const POSTER_ALT =
  'The Devkitty Board AI: cards for each coding agent task in Backlog, In Progress, Need You and Done columns.';

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** The demo clip under the hero: a reserved 16:9 box, loaded only near the viewport; the poster stays if the file is missing (no link). */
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

  // Play only while the box is on screen: pause when it scrolls out, resume when it comes back
  // (never auto-resume under reduced motion; there the visitor starts it with the play button).
  useEffect(() => {
    const box = boxRef.current;
    if (!box || !near || failed) return;
    const io = new IntersectionObserver(([entry]) => {
      const video = videoRef.current;
      if (!video) return;
      if (!entry?.isIntersecting) {
        if (!video.paused) video.pause();
      } else if (!reducedMotion() && video.paused) {
        void video.play().catch(() => setPaused(true));
      }
    });
    io.observe(box);

    return () => io.disconnect();
  }, [near, failed]);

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
      aria-labelledby='demo-title'
      className='demo'
    >
      <p className='demo-eyebrow'>SEE IT IN ACTION</p>

      <h2
        className='demo-title'
        id='demo-title'
      >
        One window for every agent
      </h2>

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

    </section>
  );
};
