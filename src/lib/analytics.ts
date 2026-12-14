import type posthog from 'posthog-js';

/**
 * Privacy-friendly website analytics (PostHog, cookieless).
 * No-op unless VITE_POSTHOG_KEY is set. posthog-js loads after idle, so it never competes with first paint.
 * Nothing is stored in cookies or localStorage (persistence: 'memory'), no autocapture, no session recording.
 */
export type AnalyticsEvent =
  | 'brew_copy_click'
  | 'demo_video_play'
  | 'download_zip_click'
  | 'feedback_click'
  | 'github_click';


const KEY = import.meta.env.VITE_POSTHOG_KEY;
const HOST = import.meta.env.VITE_POSTHOG_HOST || 'https://us.i.posthog.com';
const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign'] as const;

const queue: [AnalyticsEvent, Record<string, string>?][] = [];
let client: typeof posthog | undefined;

const utmFromUrl = (): Record<string, string> => {
  const params = new URLSearchParams(window.location.search);
  const out: Record<string, string> = {};
  for (const k of UTM_KEYS) {
    const v = params.get(k);
    if (v) out[k] = v;
  }

  return out;
};

/** Starts analytics after the browser is idle and wires click tracking for `data-track` elements. */
export function initAnalytics(): void {
  if (!KEY) return;

  document.addEventListener(
    'click',
    (e) => {
      const el = e.target instanceof Element ? e.target.closest<HTMLElement>('[data-track]') : null;
      if (el?.dataset.track) track(el.dataset.track as AnalyticsEvent);
    },
    { capture: true }
  );

  const start = () => void load().catch(() => undefined);
  if ('requestIdleCallback' in window) window.requestIdleCallback(start, { timeout: 4000 });
  else setTimeout(start, 2000);
}

/** Records an event (queued until posthog-js has loaded). Does nothing without a project key. */
export function track(event: AnalyticsEvent, properties?: Record<string, string>): void {
  if (!KEY) return;
  if (client) client.capture(event, properties);
  else queue.push([event, properties]);
}

async function load(): Promise<void> {
  const { default: posthog } = await import('posthog-js');

  posthog.init(KEY as string, {
    api_host: HOST,
    autocapture: false,
    capture_pageview: true,
    disable_session_recording: true,
    disable_surveys: true,
    persistence: 'memory',
    person_profiles: 'identified_only'
  });
  // Super properties for this page session: attached to every event.
  posthog.register(utmFromUrl());
  client = posthog;
  for (const [event, properties] of queue.splice(0)) posthog.capture(event, properties);
}
