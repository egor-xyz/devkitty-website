import '@fontsource-variable/baloo-2';
import '@fontsource/chewy';
import '@fontsource-variable/geist-mono';
import '@fontsource/gochi-hand';
import '@fontsource/lilita-one';
import { App } from 'components';
import { createRoot } from 'react-dom/client';

import { initAnalytics } from '../lib/analytics';
import { openExternalLinksInNewTab } from '../lib/externalLinks';
import { markDownloadSupport } from '../lib/platform';
import '../index.css';

openExternalLinksInNewTab();
markDownloadSupport();
initAnalytics();

const container = document.getElementById('root');
const root = createRoot(container!);
root.render(<App />);
