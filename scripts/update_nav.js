const fs = require('fs');
const path = require('path');

const ROOT_DIR = path.resolve(__dirname, '..');

const filesToUpdate = [
  'index.html',
  '404.html',
  'about/index.html',
  'color-contrast-checker/index.html',
  'color-palette-generator/index.html',
  'color-palettes/detail.html',
  'color-palettes/index.html',
  'color-shades-generator/index.html',
  'contact/index.html',
  'gradient-generator/index.html',
  'hex-to-rgb/index.html',
  'privacy-policy/index.html',
  'terms/index.html'
];

filesToUpdate.forEach(relPath => {
  const filePath = path.join(ROOT_DIR, relPath);
  if (!fs.existsSync(filePath)) return;
  
  let content = fs.readFileSync(filePath, 'utf-8');
  let changed = false;

  // 1. Header nav: add <a href="/blog/">Blog</a> before </nav> inside <nav ... id="site-nav"
  if (!content.includes('href="/blog/"')) {
    // If <nav id="site-nav" or class="nav" exists
    if (content.includes('id="site-nav"')) {
      content = content.replace(/(<nav[^>]*id="site-nav"[^>]*>[\s\S]*?)(<\/nav>)/, (match, p1, p2) => {
        if (p1.includes('href="/blog/"')) return match;
        return `${p1}  <a href="/blog/">Blog</a>\n      ${p2}`;
      });
      changed = true;
    }
  }

  // 2. Footer nav: add <a href="/blog/">Blog</a> before <a href="/about/">About</a>
  if (content.includes('<a href="/about/">About</a>') && !content.includes('href="/blog/">Blog</a>\n        <a href="/about/">About</a>') && !content.includes('href="/blog/">Blog</a>\n      <a href="/about/">About</a>')) {
    content = content.replace(/(\s*)(<a href="(?:\/about\/|\.\.\/about\/)">About<\/a>)/, (match, space, p2) => {
      return `${space}<a href="/blog/">Blog</a>${space}${p2}`;
    });
    changed = true;
  }

  if (changed) {
    fs.writeFileSync(filePath, content, 'utf-8');
    console.log(`Updated nav in: ${relPath}`);
  } else {
    console.log(`No nav change needed in: ${relPath}`);
  }
});
