// Draw the README badges and section icons into assets/, so the page needs no outside image service.
// Run: npm i --no-save badge-maker simple-icons lucide-static && node tools/badges.js
const fs = require('fs');
const path = require('path');
const { makeBadge } = require('badge-maker');
const logos = require('simple-icons');

const root = path.join(__dirname, '..', 'assets');
// name: logo in simple-icons, or null where it has none
const badges = {
  Python: 'siPython', FastAPI: 'siFastapi', PostgreSQL: 'siPostgresql', Redis: 'siRedis', 'Next.js': 'siNextdotjs',
  PyTorch: 'siPytorch', XGBoost: null, 'scikit-learn': 'siScikitlearn', 'Node.js': 'siNodedotjs', MCP: 'siModelcontextprotocol',
  'Windows AppContainer': null, 'Windows Server': null, PowerShell: null, 'Docker Compose': 'siDocker', 'Cisco Catalyst': 'siCisco',
};
const file = (name) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '.svg';

fs.mkdirSync(path.join(root, 'badges'), { recursive: true });
fs.mkdirSync(path.join(root, 'icons'), { recursive: true });
for (const [name, logo] of Object.entries(badges)) {
  const badge = { message: name, color: '#1f3fe0', style: 'flat-square' };
  if (logo) {
    const svg = logos[logo].svg.replace('<svg ', '<svg fill="#fff" ');
    badge.logoBase64 = 'data:image/svg+xml;base64,' + Buffer.from(svg).toString('base64');
    badge.labelColor = '#1f3fe0';
  }
  fs.writeFileSync(path.join(root, 'badges', file(name)), makeBadge(badge));
}
// Lucide draws inside a 24px box with empty space around the shape, and GitHub sits a picture on the text baseline.
// So cut the box to the shape and show it 16px high, about the height of a capital letter in an h2:
// the icon then spans baseline to cap height. folder-code is drawn half a unit high, so its box moves with it.
// One blue that reads on both GitHub themes.
const icons = { 'folder-code': '1 0.5 22 22', layers: '1 1 22 22', wrench: '1 1 22 22', mail: '1 1 22 22' };
for (const [icon, box] of Object.entries(icons)) {
  const svg = fs.readFileSync(require.resolve(`lucide-static/icons/${icon}.svg`), 'utf8')
    .replace('width="24"', 'width="16"').replace('height="24"', 'height="16"').replace('0 0 24 24', box)
    .replace('currentColor', '#4f74ff').replace('stroke-width="2"', 'stroke-width="2.25"');
  fs.writeFileSync(path.join(root, 'icons', `${icon}.svg`), svg);
}
