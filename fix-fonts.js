const fs = require('fs');
const path = './apps/frontend/src/surfaces/group-3-8104/group-3-story.css';
let css = fs.readFileSync(path, 'utf8');

// 1. Fix mixed font families causing floating metrics
css = css.replace(/font-family:\s*"Noto Serif SC",\s*"Noto Sans Thai",\s*serif;/g, 'font-family: var(--font-display);');
css = css.replace(/font-family:\s*"Noto Sans Thai",\s*"Noto Serif SC",\s*sans-serif;/g, 'font-family: var(--font-reading);');
css = css.replace(/font-family:\s*"Noto Serif SC",\s*serif;/g, 'font-family: var(--font-display);');
css = css.replace(/font-family:\s*"Noto Sans Thai",\s*"Space Grotesk",\s*sans-serif;/g, 'font-family: var(--font-reading);');

// 2. Fix tight line-heights that clip Thai tone marks
css = css.replace(/line-height:\s*0\.8;/g, 'line-height: 1.2;');
css = css.replace(/line-height:\s*0\.9[0-9];/g, 'line-height: 1.2;');
css = css.replace(/line-height:\s*1(\.0)?;?/g, (match) => {
    if(match.includes('1.0') || match === 'line-height: 1;' || match === 'line-height: 1') return 'line-height: 1.35;';
    return match;
});
css = css.replace(/line-height:\s*1\.0[0-9];/g, 'line-height: 1.35;');
css = css.replace(/line-height:\s*1\.1[0-9]?;/g, 'line-height: 1.4;');
css = css.replace(/line-height:\s*1\.2[0-9]?;/g, 'line-height: 1.45;');
css = css.replace(/line-height:\s*1\.3[0-9]?;/g, 'line-height: 1.5;');

fs.writeFileSync(path, css);
console.log('Fixed CSS');
