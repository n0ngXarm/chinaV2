const fs = require('fs');
const path = 'apps/frontend/src/surfaces/group-3-8104/group-3-story.css';
let css = fs.readFileSync(path, 'utf8');

if (!css.includes('html[lang="en"]')) {
  css = css + '\n\n/* Adjust root font size for English to balance font metrics */\nhtml[lang="en"] {\n  font-size: clamp(92%, 0.7vw + 85%, 110%);\n}\n';
  fs.writeFileSync(path, css);
}
