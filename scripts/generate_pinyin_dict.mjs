import fs from 'fs';
import path from 'path';

const dataDir = './apps/frontend/src/surfaces/group-3-8104/data';
const files = fs.readdirSync(dataDir).filter(f => f.startsWith('lesson-hsk') && f.endsWith('.js'));

const pinyinMap = {};

for (const file of files) {
  const content = fs.readFileSync(path.join(dataDir, file), 'utf8');
  
  // Extract vocabularyPages arrays
  const vocabRegex = /\[\d+,\s*"([^"]+)",\s*"([^"]+)"/g;
  let match;
  while ((match = vocabRegex.exec(content)) !== null) {
    pinyinMap[match[1]] = match[2];
  }
  
  // Extract lines
  const lineRegex = /hanzi:\s*"([^"]+)",\s*reading:\s*"([^"]+)"/g;
  while ((match = lineRegex.exec(content)) !== null) {
    // Basic mapping for full lines if needed
    pinyinMap[match[1]] = match[2];
  }
}

// Add some common builder words just in case
pinyinMap["读大学"] = "dú dàxué";
pinyinMap["你"] = "nǐ";
pinyinMap["吗？"] = "ma?";
pinyinMap["还在"] = "hái zài";
pinyinMap["不去"] = "bú qù";
pinyinMap["去"] = "qù";
pinyinMap["哪里"] = "nǎ lǐ";

fs.writeFileSync(path.join(dataDir, 'pinyin-map.json'), JSON.stringify(pinyinMap, null, 2));
console.log('pinyin-map.json generated successfully! Found ' + Object.keys(pinyinMap).length + ' words.');
