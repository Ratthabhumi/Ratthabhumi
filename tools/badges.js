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
// One blue that reads on both GitHub themes.
for (const icon of ['folder-code', 'layers', 'wrench', 'mail']) {
  const svg = fs.readFileSync(require.resolve(`lucide-static/icons/${icon}.svg`), 'utf8');
  fs.writeFileSync(path.join(root, 'icons', `${icon}.svg`), svg.replace('currentColor', '#4f74ff'));
}
