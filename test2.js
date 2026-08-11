const fs = require('fs');
const path = 'apps/frontend/src/surfaces/group-3-8104/group-3-story.css';
let css = fs.readFileSync(path, 'utf8');

// Reduce front matter padding
css = css.replace(/padding: clamp\(2rem, 5vw, 4\.5rem\) 0 3rem;/, 'padding: 1.5rem 0 2rem;');

// Reduce book spread min-height
css = css.replace(/min-height: clamp\(38rem, 72vh, 48rem\);/, 'min-height: clamp(28rem, 65vh, 40rem);');
css = css.replace(/min-height: 44rem;/, 'min-height: 36rem;');

// Reduce preface lead padding
css = css.replace(/padding: clamp\(2\.5rem, 5vw, 5rem\);/g, 'padding: clamp(2rem, 4vw, 4rem);');

// Reduce vocabulary button height
css = css.replace(/min-height: 6\.2rem;/g, 'min-height: 4.6rem;');
css = css.replace(/min-height: 6rem;/g, 'min-height: 4.6rem;');

// Reduce front title margins
css = css.replace(/margin-bottom: 0\.7rem;/g, 'margin-bottom: 0.4rem;');

fs.writeFileSync(path, css);
console.log('Adjusted vertical spacing');
