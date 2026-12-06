// Static build: social scrapers read HTML, so resolve absolute image URLs at build time.
const fs = require('node:fs');
const path = require('node:path');
// This review branch already has a public, stable alias. Individual preview URLs
// remain protected, so social crawlers must fetch the same photograph via that alias.
const publicPreviewOrigin = process.env.VERCEL_GIT_COMMIT_REF === 'preview/josh-gallery-copy'
 ? 'https://jmd-gallery-preview.vercel.app'
 : process.env.VERCEL_GIT_COMMIT_REF === 'redesign/gallery-wall'
 ? 'https://jmd-media-git-redesign-gallery-wall-pure-5890.vercel.app'
 : null;
const origin = process.env.SITE_URL || publicPreviewOrigin || (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : 'https://jmd-media.vercel.app');
const url = new URL(origin);
if (url.protocol !== 'https:' && url.hostname !== 'localhost') throw new Error('SITE_URL must use HTTPS');
for (const name of ['iris.css','iris.js','iris-session.mjs','iris-sdk.js']) fs.rmSync(path.join('dist',name),{force:true});
fs.mkdirSync('dist', { recursive: true });
for (const file of fs.readdirSync('.')) {
 if (file !== 'iris.css' && (/\.(webp|png|jpg|css)$/.test(file) || ['gallery.js','gallery-data.js','site.js','contact.js','pure-cat-mark-small-black.svg','pure-cat-mark-small-white.svg'].includes(file))) fs.copyFileSync(file,path.join('dist',file));
}
fs.cpSync('guide', path.join('dist', 'guide'), {recursive:true});

// Use Vercel's project-specific script on hosted builds, with its supported legacy fallback.
let analyticsPath = '';
if (process.env.VERCEL === '1') {
 const config = JSON.parse(process.env.VERCEL_OBSERVABILITY_CLIENT_CONFIG || '{}');
 const candidate = config.analytics?.scriptSrc;
 analyticsPath = typeof candidate === 'string' && /^\/[a-zA-Z0-9_/-]+\/script\.js$/.test(candidate) && !candidate.includes('//')
  ? candidate : '/_vercel/insights/script.js';
}
const analyticsTag = analyticsPath ? `
<script>
  if (location.hostname === 'jmd.media' || location.hostname === 'www.jmd.media') {
    window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };
    window.va('beforeSend', (event) => {
      if (event.type !== 'pageview') return null;
      const url = new URL(event.url);
      url.search = '';
      url.hash = '';
      return { ...event, url: url.href };
    });
    const script = document.createElement('script');
    script.src = ${JSON.stringify(analyticsPath)};
    document.head.appendChild(script);
  }
</script>` : '';

for (const file of ['index.html', 'about.html', 'inquiries.html']) {
 const html = fs.readFileSync(file, 'utf8')
  .replaceAll('__SOCIAL_IMAGE_URL__', new URL('/06.webp?v=gallery-wall-1', url).href)
  .replaceAll('__GALLERY_URL__', new URL('/', url).href)
  .replace('</head>', () => analyticsTag ? analyticsTag + '\n</head>' : '</head>');
 fs.writeFileSync(path.join('dist', file), html);
}
