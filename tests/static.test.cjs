const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const cp = require('node:child_process');
const path = require('node:path');
process.chdir(path.resolve(__dirname, '..'));
const sandbox = {window:{}}; vm.runInNewContext(fs.readFileSync('gallery-data.js','utf8'),sandbox);
const g = sandbox.window.JMD_DATA.galleries[0];
assert.equal(g.photos.length,27); assert.equal(new Set(g.photos.map(p=>p.id)).size,27);
assert.equal(g.featuredId,'06'); assert.equal(g.photos[0].id,'06');
assert.equal(g.photos[6].id,'07'); assert.equal(g.photos[7].id,'08');
for(const photo of g.photos){
 assert(photo.title && photo.alt && (photo.id === '15' ? photo.description === '' : photo.description));
 assert.equal(photo.note,null);
 for(const suffix of ['.webp','-s.webp']){
  const filename=photo.id+suffix;
  assert(fs.readFileSync(filename).equals(cp.execFileSync('git',['show', `03d53f1:${filename}`],{maxBuffer:4e6})),`${filename} unchanged`);
 }
}
for(const filename of ['logo-ink.png','logo-light.png']) { const png=fs.readFileSync(filename); assert.equal(png.readUInt32BE(16),1560); assert.equal(png.readUInt32BE(20),1680); }
const html=fs.readFileSync('index.html','utf8');
const about=fs.readFileSync('about.html','utf8');
assert(!html.includes('class="about"')); assert(about.includes('id="return-gallery"')); assert(about.includes('josh-portrait-outdoors.webp')); assert(html.includes('href="about.html"'));
const nav=html.match(/<nav[\s\S]*?<\/nav>/)[0]; assert.equal((nav.match(/<a /g)||[]).length,2);
assert(nav.includes('About') && nav.includes('Inquiries'));
assert(!/Swipe|Real things|extraordinary found|Santa Cruz Mountains|The coast|People and things|Close encounters|Land and sky/i.test(html));
assert(about.includes('Josh shoots everything from macro details and coastal landscapes')); assert(!about.includes('Photo by Scarlett')); assert(about.includes('Josh enjoying brunch at Testarossa Winery.')); assert(!about.includes('id="contact-heading"')); assert(about.includes('<a href="inquiries.html">Inquiries</a>')); assert(!about.includes('id="contact-form"')); assert(!about.includes('This picture of him was taken'));
assert(html.indexOf('id="gallery-title"')<html.indexOf('id="hero"'));
cp.execFileSync(process.execPath,['build.cjs'],{env:{...process.env,VERCEL_URL:'verified-preview.example'}});
const built=fs.readFileSync('dist/index.html','utf8'); assert(built.includes('https://verified-preview.example/06.webp?v=gallery-wall-1')); assert(!built.includes('__SOCIAL_IMAGE_URL__'));
assert(fs.readFileSync('dist/josh-portrait-outdoors.webp').equals(fs.readFileSync('josh-portrait-outdoors.webp')));
console.log('PASS static: 27 photos, featured first, 54 original photo assets and both logo dimensions verified, exact bio, navigation, copy, metadata build, supplied portrait');

assert(fs.existsSync('dist/about.html')); assert(fs.existsSync('dist/site.js'));

const inquiries=fs.readFileSync('inquiries.html','utf8');
assert(!html.includes('class="inquiries"')); assert(html.includes('href="inquiries.html"'));
assert(inquiries.includes('id="return-gallery"')); assert(!inquiries.includes('Josh.daynard@icloud.com')); assert(!inquiries.includes('mailto:')); assert(inquiries.includes('id="contact-form"')); assert(inquiries.includes('Instagram'));
assert(!/print|price|checkout|store/i.test(inquiries)); assert(fs.existsSync('dist/inquiries.html'));

assert(!html.includes('collection-count')); assert(!fs.readFileSync('gallery.js','utf8').includes('${photos.length} photographs'));
for(const file of ['index.html','about.html','inquiries.html']) {const content=fs.readFileSync(file,'utf8');assert(content.includes('src="logo-ink.png"'));assert(content.includes('src="logo-light.png"'));}
assert.equal(html.match(/<h1 id="site-title">([\s\S]*?)<\/h1>/)[1].replace(/<[^>]+>/g,''), 'Look Up!');

// Look West: place and year on the four coast photographs only, shown in the enlarged view; one small link in About.
const placed=g.photos.filter(p=>p.place||p.year);
assert.equal(placed.map(p=>`${p.id}: ${p.place} · ${p.year}`).join(' | '),'06: Steamer Lane, Santa Cruz · 2025 | 03: Rio Del Mar, Aptos · 2018 | 04: Capitola · 2026 | 05: Aptos, looking to Capitola · 2017');
assert(placed.every(p=>typeof p.place==='string'&&Number.isInteger(p.year)));
assert(html.includes('<p id="viewer-place" hidden></p>'));
assert(about.includes('<a class="west" href="https://look-out-six.vercel.app/" rel="noopener">2027 El Niño Guide</a>'));
assert(!html.includes('class="west"')&&!inquiries.includes('class="west"'));
const css=fs.readFileSync('styles.css','utf8');assert(css.includes('--west:#aa4f16')&&css.includes('--west:#d98f4e'));
console.log('PASS Look West: four place lines, viewer line element, About link, orange tokens');
