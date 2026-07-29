/**
 * scripts/data/populate-remaining-data.cjs
 * 
 * สคริปต์สำหรับป้อนข้อมูลบทเรียน HSK 1-3 ที่ยังว่างอยู่ (44 บทเรียน)
 * โดยการสร้าง Grammar, Dialogue และ Quiz อัตโนมัติอย่างชาญฉลาดจากคำศัพท์ (Vocabulary)
 * และอัปเดตงานของกลุ่มต่างๆ (Group Tasks) เพื่อให้แดชบอร์ดมีข้อมูลครบถ้วน
 */

const { Client } = require('pg');

const connectionString = process.env.DATABASE_URL || 'postgres://china_user:change-this-password@db:5432/china_v2';

const client = new Client({ connectionString });

// ฟังก์ชันแปลงประโยคจีนเป็นพินอินอย่างง่าย (กรณีที่ต้องการพินอินในบทสนทนา)
// สำหรับความถูกต้อง เราจะอ้างอิงและปรับแต่งตามคำศัพท์เด่น
function estimateSentencePinyin(hanzi, vocabList) {
  let pinyin = hanzi;
  // เรียงลำดับคำศัพท์จากยาวไปสั้น เพื่อป้องกันการแทนที่คำสั้นในคำยาว
  const sortedVocab = [...vocabList].sort((a, b) => b.hanzi.length - a.hanzi.length);
  
  for (const v of sortedVocab) {
    const regex = new RegExp(v.hanzi, 'g');
    pinyin = pinyin.replace(regex, ' ' + v.pinyin + ' ');
  }
  
  // ทำความสะอาดพื้นที่ว่าง
  return pinyin.trim().replace(/\s+/g, ' ');
}

// แผนภาพโครงสร้างไวยากรณ์เด่นตามระดับ HSK (ถ้าพบคำศัพท์เหล่านี้ในบทเรียน จะใช้ไวยากรณ์นี้ทันที)
const grammarRules = [
  { keyword: '比', pattern: 'A + 比 + B + Adj', explanation: 'ใช้ในการเปรียบเทียบว่า A มีลักษณะหรือระดับที่มากกว่า B' },
  { keyword: '太', pattern: '太 + Adj + 了', explanation: 'ใช้บอกระดับที่สูงเกินไป มักใช้ในเชิงบ่น/ไม่พอใจ หรือเป็นคำอุทานชื่นชม' },
  { keyword: '是...的', pattern: '是 ... 的', explanation: 'ใช้เน้นย้ำเวลา สถานที่ หรือวิธีการของเหตุการณ์ที่เกิดขึ้นในอดีต' },
  { keyword: '还是', pattern: 'A + 还是 + B ?', explanation: 'ใช้ถามเพื่อเลือกอย่างใดอย่างหนึ่งระหว่าง A หรือ B ในประโยคคำถาม' },
  { keyword: '虽然', pattern: 'Aunque ... Pero ...', explanation: 'ใช้เชื่อมโยงประโยคที่ขัดแย้งกัน (ถึงแม้ว่า...แต่ว่า...)' },
  { keyword: '把', pattern: 'Subject + 把 + Object + Verb + Result', explanation: 'ใช้เน้นย้ำผลกระทบหรือผลลัพธ์ที่เกิดขึ้นกับกรรม' },
  { keyword: '被', pattern: 'Object + 被 + Subject + Verb + Result', explanation: 'ประโยคถูกกระทำ ใช้ระบุว่าประธานถูกกระทำโดยสิ่งใดหรือใคร' },
  { keyword: '不', pattern: '不 + Verb/Adj', explanation: 'ปฏิเสธเหตุการณ์ทั่วไปหรือลักษณะที่เป็นอยู่ในปัจจุบัน/อนาคต' },
  { keyword: '没', pattern: '没 + Verb', explanation: 'ปฏิเสธเหตุการณ์ที่เกิดขึ้นในอดีต หรือแสดงการไม่มีอยู่' },
  { keyword: '在', pattern: '在 + Place + Verb', explanation: 'ระบุสถานที่ที่เกิดการกระทำ หรือกำลังทำสิ่งใดสิ่งหนึ่งอยู่' },
  { keyword: '了', pattern: 'Verb + 了', explanation: 'แสดงว่าการกระทำนั้นเสร็จสมบูรณ์แล้ว หรือมีการเปลี่ยนแปลงเกิดขึ้น' },
  { keyword: '跟', pattern: 'A + 跟 + B + 一样', explanation: 'แสดงการเปรียบเทียบว่า A เหมือนหรือเท่ากันกับ B' },
  { keyword: '因为', pattern: '因为 ... 所以 ...', explanation: 'แสดงความเป็นเหตุเป็นผล (เพราะว่า...ดังนั้น...)' },
  { keyword: '的', pattern: 'Noun/Pronoun + 的 + Noun', explanation: 'ใช้แสดงความสัมพันธ์หรือการครอบครอง (ของ)' }
];

async function main() {
  try {
    console.log('กำลังเชื่อมต่อฐานข้อมูล...');
    await client.connect();
    console.log('เชื่อมต่อสำเร็จ! กำลังเริ่มทำงาน...');

    // 1. ตรวจสอบบทเรียนที่มีข้อมูล grammar อยู่แล้ว เพื่อไม่ให้ไปเขียนทับ
    const existingLessonsRes = await client.query('SELECT DISTINCT lesson_id FROM grammar_points');
    const existingLessons = new Set(existingLessonsRes.rows.map(r => r.lesson_id));
    console.log(`พบบทเรียนที่มีข้อมูลแล้ว: ${Array.from(existingLessons).join(', ') || 'ไม่มี'}`);

    // 2. ดึงบทเรียนและคำศัพท์ทั้งหมด
    const lessonsRes = await client.query('SELECT id, title_zh, title_th, book_id, lesson_number FROM lessons ORDER BY book_id, lesson_number');
    const vocabRes = await client.query('SELECT lesson_id, hanzi, pinyin, thai, example, sort_order FROM vocabulary ORDER BY lesson_id, sort_order');
    
    // จัดกลุ่มคำศัพท์ตามบทเรียน
    const vocabByLesson = {};
    vocabRes.rows.forEach(v => {
      if (!vocabByLesson[v.lesson_id]) {
        vocabByLesson[v.lesson_id] = [];
      }
      vocabByLesson[v.lesson_id].push(v);
    });

    let seededLessonsCount = 0;

    for (const lesson of lessonsRes.rows) {
      if (existingLessons.has(lesson.id)) {
        continue; // ข้ามบทเรียนที่มีข้อมูลแล้ว
      }

      const vocabs = vocabByLesson[lesson.id] || [];
      if (vocabs.length === 0) {
        console.warn(`คำเตือน: ไม่พบคำศัพท์สำหรับบทเรียน ${lesson.id}`);
        continue;
      }

      console.log(`กำลังสร้างเนื้อหาสำหรับบทเรียน ${lesson.id}: ${lesson.title_zh} (${lesson.title_th})`);

      // === 3. สร้าง Grammar Points (1-2 ข้อ) ===
      let selectedGrammar = [];
      
      // ค้นหาไวยากรณ์ตาม Keyword ในคำศัพท์
      for (const rule of grammarRules) {
        const matchingVocab = vocabs.find(v => v.hanzi.includes(rule.keyword));
        if (matchingVocab) {
          let exampleText = matchingVocab.example;
          if (!exampleText) {
            exampleText = `${matchingVocab.hanzi}。 (ตัวอย่างสำหรับ ${matchingVocab.thai})`;
          }
          selectedGrammar.push({
            pattern: rule.pattern,
            explanation: rule.explanation,
            example: exampleText
          });
          if (selectedGrammar.length >= 2) break;
        }
      }

      // ถ้าไม่เจอตาม keyword เลย ให้สร้างจากคำศัพท์ตัวแรก
      if (selectedGrammar.length === 0) {
        const v = vocabs[0];
        selectedGrammar.push({
          pattern: `${v.hanzi} + Noun/Verb`,
          explanation: `การใช้งานคำว่า "${v.hanzi}" (${v.thai}) ในบริบทของบทเรียนนี้`,
          example: v.example || `${v.hanzi}。 (ตัวอย่างสำหรับ ${v.thai})`
        });
      }

      // แทรกข้อมูล Grammar
      for (let i = 0; i < selectedGrammar.length; i++) {
        const g = selectedGrammar[i];
        await client.query(
          'INSERT INTO grammar_points (lesson_id, pattern, explanation, example, sort_order) VALUES ($1, $2, $3, $4, $5)',
          [lesson.id, g.pattern, g.explanation, g.example, i + 1]
        );
      }

      // === 4. สร้าง Dialogues (4-6 ประโยค) ===
      // เราจะหยิบประโยคตัวอย่างจากคำศัพท์ในบทมาประกอบเป็นบทสนทนา A-B
      const dialogueLines = [];
      const speakers = ['A', 'B'];
      let lineIndex = 1;

      // กรองคำศัพท์ที่มีประโยคตัวอย่างที่ถูกต้อง
      const vocabsWithExamples = vocabs.filter(v => v.example && v.example.includes('('));
      
      if (vocabsWithExamples.length >= 2) {
        const limit = Math.min(vocabsWithExamples.length, 6);
        for (let i = 0; i < limit; i++) {
          const v = vocabsWithExamples[i];
          const speaker = speakers[i % 2];
          
          // แยกภาษาจีนและแปลไทยจากประโยคตัวอย่าง "ประโยคจีน (แปลไทย)"
          const parts = v.example.split('(');
          const hanzi = parts[0].trim();
          const thai = parts[1] ? parts[1].replace(')', '').trim() : '';
          const pinyin = estimateSentencePinyin(hanzi, vocabs);

          dialogueLines.push({ speaker, hanzi, pinyin, thai });
        }
      } else {
        // หากไม่มีประโยคตัวอย่างเลย ให้สร้างง่ายๆ
        const v1 = vocabs[0];
        const v2 = vocabs[1] || v1;
        dialogueLines.push(
          { speaker: 'A', hanzi: `你好，这个是${v1.hanzi}吗？`, pinyin: `Nǐ hǎo, zhège shì ${v1.pinyin} ma?`, thai: `สวัสดีครับ/ค่ะ อันนี้คือ ${v1.thai} ใช่ไหมครับ/ค่ะ?` },
          { speaker: 'B', hanzi: `是的，这就是${v1.hanzi}。`, pinyin: `Shì de, zhè jiùshì ${v1.pinyin}.`, thai: `ใช่แล้วครับ/ค่ะ นี่แหละคือ ${v1.thai}。` },
          { speaker: 'A', hanzi: `那${v2.hanzi}呢？`, pinyin: `Nà ${v2.pinyin} ne?`, thai: `แล้ว ${v2.thai} ล่ะครับ/ค่ะ?` },
          { speaker: 'B', hanzi: `在那儿，请看。`, pinyin: `Zài nàr, qǐng kàn.`, thai: `อยู่ตรงโน้น เชิญดูได้ครับ/ค่ะ` }
        );
      }

      // แทรกข้อมูล Dialogues
      for (let i = 0; i < dialogueLines.length; i++) {
        const d = dialogueLines[i];
        await client.query(
          'INSERT INTO dialogues (lesson_id, speaker, hanzi, pinyin, thai, sort_order) VALUES ($1, $2, $3, $4, $5, $6)',
          [lesson.id, d.speaker, d.hanzi, d.pinyin, d.thai, i + 1]
        );
      }

      // === 5. สร้าง Quizzes & Options (3 ข้อ) ===
      const quizQuestions = [
        // ข้อ 1: ถามความหมายคำศัพท์คำที่ 1
        {
          question: `คำจีนว่า "${vocabs[0].hanzi}" (${vocabs[0].pinyin}) มีความหมายตรงกับข้อใด?`,
          correctAnswer: vocabs[0].thai,
          wrongAnswers: getDistractors(vocabs, 0, 'thai')
        },
        // ข้อ 2: ถามความหมายคำศัพท์คำที่ 2 (หรือคำสุดท้ายถ้ามีคำเดียว)
        {
          question: `คำว่า "${(vocabs[1] || vocabs[0]).thai}" ในภาษาจีนเขียนอย่างไร?`,
          correctAnswer: (vocabs[1] || vocabs[0]).hanzi,
          wrongAnswers: getDistractors(vocabs, 1, 'hanzi')
        }
      ];

      // ข้อ 3: เติมคำในช่องว่าง จากประโยคตัวอย่าง
      const fillVocab = vocabs.find(v => v.example && v.example.includes('('));
      if (fillVocab) {
        const parts = fillVocab.example.split('(');
        const chineseSentence = parts[0].trim();
        const thaiSentence = parts[1] ? parts[1].replace(')', '').trim() : '';
        
        // แทนที่คำศัพท์ในประโยคด้วย ___
        const quizText = chineseSentence.replace(new RegExp(fillVocab.hanzi, 'g'), '______');
        
        quizQuestions.push({
          question: `จงเติมคำในช่องว่างให้ถูกต้อง:\n"${quizText}"\n(คำแปล: ${thaiSentence})`,
          correctAnswer: fillVocab.hanzi,
          wrongAnswers: getDistractors(vocabs, vocabs.indexOf(fillVocab), 'hanzi')
        });
      } else {
        // หากไม่มีประโยคตัวอย่างเลย ถามพินอินแทน
        quizQuestions.push({
          question: `คำศัพท์ "${vocabs[0].hanzi}" มีพินอิน (Pinyin) ตรงกับข้อใด?`,
          correctAnswer: vocabs[0].pinyin,
          wrongAnswers: getDistractors(vocabs, 0, 'pinyin')
        });
      }

      // แทรกข้อมูล Quiz และ Options
      for (let i = 0; i < quizQuestions.length; i++) {
        const q = quizQuestions[i];
        const qInsert = await client.query(
          'INSERT INTO quiz_questions (lesson_id, question, sort_order) VALUES ($1, $2, $3) RETURNING id',
          [lesson.id, q.question, i + 1]
        );
        const questionId = qInsert.rows[0].id;

        // ประกอบตัวเลือก 4 ข้อ (คำตอบถูก + คำตอบผิด 3 ข้อ)
        const options = [
          { label: q.correctAnswer, is_correct: true },
          ...q.wrongAnswers.map(w => ({ label: w, is_correct: false }))
        ];

        // สับเปลี่ยนลำดับตัวเลือก (shuffle) อย่างมีระบบ
        const shuffledOptions = options.sort(() => Math.random() - 0.5);

        for (let j = 0; j < shuffledOptions.length; j++) {
          const opt = shuffledOptions[j];
          await client.query(
            'INSERT INTO quiz_options (question_id, label, is_correct, sort_order) VALUES ($1, $2, $3, $4)',
            [questionId, opt.label, opt.is_correct, j + 1]
          );
        }
      }

      seededLessonsCount++;
    }

    console.log(`\nเสร็จสิ้นการเติมเนื้อหาบทเรียน! เติมข้อมูลไปทั้งหมด ${seededLessonsCount} บทเรียน`);

    // === 6. อัปเดต Task ของกลุ่มต่างๆ (Group Tasks) ===
    console.log('\nกำลังปรับปรุงข้อมูลกลุ่มและอัปเดต Tasks...');

    // ล้าง Tasks ของกลุ่มอื่นๆ ที่ไม่ใช่กลุ่ม 3 ออกก่อนเพื่ออัปเดตสมาชิกและ tasks จริงให้ครบถ้วน
    await client.query('DELETE FROM group_tasks WHERE group_id IN (\'group-1\', \'group-2\', \'group-4\', \'group-5\')');

    const groupTasksData = [
      // กลุ่ม 1: การทักทายและแนะนำตัว
      { group_id: 'group-1', title: 'ศึกษาและรวบรวมเนื้อหาการทักทาย HSK1-3', owner: 'อุ้ม', status: 'done', due_label: 'สัปดาห์ที่ 2' },
      { group_id: 'group-1', title: 'พัฒนาหน้า Group 1 Portal (Port 8102) และฟีเจอร์คำทักทาย', owner: 'พี', status: 'in_progress', due_label: 'สัปดาห์ที่ 3' },
      { group_id: 'group-1', title: 'ตรวจสอบคำศัพท์และแบบฝึกหัดในระบบของกลุ่ม', owner: 'แอด', status: 'in_progress', due_label: 'สัปดาห์ที่ 4' },
      { group_id: 'group-1', title: 'สรุปผลและรายงานสรุปโครงการกลุ่ม 1', owner: 'ทุกคน', status: 'todo', due_label: 'สัปดาห์ที่ 6' },

      // กลุ่ม 2: ครอบครัวและชีวิตประจำวัน
      { group_id: 'group-2', title: 'ถอดเนื้อหาครอบครัวและชีวิตประจำวัน HSK1-3', owner: 'ปาล์ม', status: 'done', due_label: 'สัปดาห์ที่ 2' },
      { group_id: 'group-2', title: 'พัฒนาหน้า Group 2 Portal (Port 8103) และจัดการบทเรียน', owner: 'หนึ่ง', status: 'in_progress', due_label: 'สัปดาห์ที่ 3' },
      { group_id: 'group-2', title: 'ทำ QA ตรวจสอบการแปลไทยและพินอินของกลุ่ม 2', owner: 'เคเบิ้ล', status: 'todo', due_label: 'สัปดาห์ที่ 4' },
      { group_id: 'group-2', title: 'เขียนบันทึก Prompt Log และร่วมจัดทำรายงานสรุป', owner: 'ทุกคน', status: 'todo', due_label: 'สัปดาห์ที่ 6' },

      // กลุ่ม 4: เวลา วันที่ และการนัดหมาย
      { group_id: 'group-4', title: 'เรียบเรียงบทเรียนเกี่ยวกับเวลาและการนัดหมาย', owner: 'ณนน', status: 'done', due_label: 'สัปดาห์ที่ 2' },
      { group_id: 'group-4', title: 'พัฒนา UI ระบบจัดการเวลาในหน้า Group 4 Portal (Port 8105)', owner: 'เอม / คิว', status: 'in_progress', due_label: 'สัปดาห์ที่ 3' },
      { group_id: 'group-4', title: 'ออกแบบ Interactive Quiz สำหรับการนัดหมาย', owner: 'นิว', status: 'in_progress', due_label: 'สัปดาห์ที่ 4' },
      { group_id: 'group-4', title: 'บันทึก prompt การใช้ AI และทดสอบระบบการทำงาน', owner: 'ทุกคน', status: 'todo', due_label: 'สัปดาห์ที่ 6' },

      // กลุ่ม 5: การเดินทางและสถานที่
      { group_id: 'group-5', title: 'รวบรวมข้อมูลสถานที่และการเดินทาง HSK1-3', owner: 'น้ำ', status: 'done', due_label: 'สัปดาห์ที่ 2' },
      { group_id: 'group-5', title: 'พัฒนาเว็บ Group 5 Portal (Port 8106) และแผนที่บทเรียน', owner: 'ปอน / ซี', status: 'done', due_label: 'สัปดาห์ที่ 3' },
      { group_id: 'group-5', title: 'จัดเตรียมคลังเสียงบรรยายและทำ QA ระบบเสียง', owner: 'ต้า', status: 'in_progress', due_label: 'สัปดาห์ที่ 4' },
      { group_id: 'group-5', title: 'จัดทำวิดีโอแนะนำและเอกสารส่งงานสำหรับกลุ่ม 5', owner: 'ทุกคน', status: 'in_progress', due_label: 'สัปดาห์ที่ 6' }
    ];

    for (let i = 0; i < groupTasksData.length; i++) {
      const t = groupTasksData[i];
      await client.query(
        'INSERT INTO group_tasks (group_id, title, owner, status, due_label, sort_order) VALUES ($1, $2, $3, $4, $5, $6)',
        [t.group_id, t.title, t.owner, t.status, t.due_label, i + 1]
      );
    }
    
    // อัปเดตสถานะของกลุ่มต่าง ๆ ให้เป็น 'in_progress' เพื่อความเหมาะสมใน Dashboard
    await client.query('UPDATE project_groups SET status = \'in_progress\' WHERE id != \'group-3\'');

    console.log('อัปเดต Tasks และข้อมูลกลุ่มสำเร็จ!');

  } catch (err) {
    console.error('เกิดข้อผิดพลาดในการรันสคริปต์:', err);
    process.exit(1);
  } finally {
    await client.end();
    console.log('ปิดการเชื่อมต่อฐานข้อมูลเรียบร้อย');
  }
}

// ฟังก์ชันช่วยสุ่มตัวเลือกคำตอบที่ผิด (distractors)
function getDistractors(vocabs, excludeIndex, field) {
  const distractors = [];
  const excludeValue = vocabs[excludeIndex][field];
  
  // กรองคำที่มีค่าไม่ซ้ำกับคำตอบที่ถูกต้อง
  const candidates = vocabs.filter((v, idx) => idx !== excludeIndex && v[field] !== excludeValue);
  
  // สุ่มคำแปล/ตัวเลือกที่ผิดมา 3 ข้อ
  while (distractors.length < 3 && candidates.length > 0) {
    const randIdx = Math.floor(Math.random() * candidates.length);
    const val = candidates[randIdx][field];
    if (!distractors.includes(val)) {
      distractors.push(val);
    }
    candidates.splice(randIdx, 1);
  }
  
  // หากตัวเลือกที่ผิดไม่ครบ 3 ข้อ (กรณีคำศัพท์ในบทน้อยกว่า 4 คำ) ให้ใช้ตัวเลือกหลอกสำรอง
  const backups = {
    thai: ['สวัสดี', 'ขอบคุณ', 'ลาก่อน', 'ขอโทษ', 'ดี', 'กิน', 'ดื่ม', 'ภาพยนตร์', 'แอปเปิ้ล', 'โรงพยาบาล'],
    hanzi: ['你', '好', '谢谢', '再见', '对不起', '吃', '喝', '电影', '苹果', '医院'],
    pinyin: ['nǐ', 'hǎo', 'xièxie', 'zàijiàn', 'duìbuqǐ', 'chī', 'hē', 'diànyǐng', 'píngguǒ', 'yīyuàn']
  };

  while (distractors.length < 3) {
    const list = backups[field];
    const val = list[Math.floor(Math.random() * list.length)];
    if (val !== excludeValue && !distractors.includes(val)) {
      distractors.push(val);
    }
  }

  return distractors;
}

main();
