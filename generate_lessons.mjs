import fs from 'fs';
import path from 'path';

const dataDir = './apps/frontend/src/surfaces/group-3-8104/data';
const files = fs.readdirSync(dataDir).filter(f => f.startsWith('lesson-hsk') && f.endsWith('.js'));

const lessons = [];

for (const file of files) {
  const content = fs.readFileSync(path.join(dataDir, file), 'utf8');
  
  // Extract id, slug, level, number, title
  const idMatch = content.match(/id:\s*"([^"]+)"/);
  const slugMatch = content.match(/slug:\s*"([^"]+)"/);
  const levelMatch = content.match(/level:\s*"([^"]+)"/);
  const numberMatch = content.match(/number:\s*(\d+)/);
  const titleMatch = content.match(/title:\s*{\s*zh:\s*"([^"]+)",\s*pinyin:\s*"([^"]+)",\s*en:\s*"([^"]+)",\s*thAid:\s*"([^"]+)",?\s*}/);
  
  if (idMatch && slugMatch && levelMatch && numberMatch && titleMatch) {
    lessons.push({
      id: idMatch[1],
      slug: slugMatch[1],
      level: levelMatch[1],
      number: parseInt(numberMatch[1], 10),
      title: { zh: titleMatch[1], pinyin: titleMatch[2], en: titleMatch[3], thAid: titleMatch[4] },
      filename: file
    });
  } else {
    console.log("Failed to parse", file);
  }
}

// Sort by level then number
lessons.sort((a, b) => {
  if (a.level !== b.level) return a.level.localeCompare(b.level);
  return a.number - b.number;
});

// Generate lessons.js
let out = `import { LESSON_13 } from "./lesson-13.js";
import { LESSON_10 } from "./story.js";

export const GROUP3_LESSONS = [
  LESSON_10,
  LESSON_13,
`;

for (const lesson of lessons) {
  const exportName = lesson.filename.replace('.js', '').toUpperCase().replace(/-/g, '_');
  out += `  {
    id: "${lesson.id}",
    slug: "${lesson.slug}",
    level: "${lesson.level}",
    number: ${lesson.number},
    title: ${JSON.stringify(lesson.title)},
    load: () => import("./${lesson.filename}").then(m => m.${exportName})
  },
`;
}

out += `];

export const FEATURED_LESSON = LESSON_13;
export const GROUP3_CATALOG_PATH = "/home/hsk1/";

export function findLesson(level, slug) {
  return GROUP3_LESSONS.find((lesson) => lesson.level === level && lesson.slug === slug) || null;
}

export function lessonPath(lesson, leaf = "") {
  const suffix = leaf ? \`\${leaf.replace(/^\\/+|\\/+$/g, "")}/\` : "";
  return \`/home/\${lesson.level}/\${lesson.slug}/\${suffix}\`;
}
`;

fs.writeFileSync(path.join(dataDir, 'lessons.js'), out);
console.log('Done!');
