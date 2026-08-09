import React, { useState, useEffect, useMemo, useRef } from "react";
import GroupPortalApp from "../../shared/features/group-portal/GroupPortalApp.jsx";
import { surfaceConfig } from "./config.js";

// ============================================================================
// HSK2 & GROUP 2 COMPLETE LESSON CONTENT REGISTRY (4 TABS PER LESSON)
// Group 2: ครอบครัวและชีวิตประจำวัน (Family & Daily Life)
// Team: จตุพล หัวนา (ปาล์ม - Content Owner), นภดล ชัยยา (หนึ่ง - Dev), ทยากร อินตานอน (เคเบิ้ล - QA)
// References: docs/references/hsk/sources/hsk2.pdf & hsk2-2.pdf
// ============================================================================

export const GROUP2_LESSONS_DATA = {
  "hsk1-l4": {
    id: "hsk1-l4",
    book_id: "HSK1",
    lesson_number: 4,
    title_zh: "我有两个孩子",
    title_th: "ฉันมีลูกสองคน",
    refSource: "docs/references/hsk/sources/hsk1.pdf (p.13)",
    vocab: [
      { hanzi: "孩子", pinyin: "hái zi", thai: "ลูก, เด็ก", example: "我有两个孩子。" },
      { hanzi: "儿子", pinyin: "ér zi", thai: "ลูกชาย", example: "我儿子今年六岁。" },
      { hanzi: "女儿", pinyin: "nǚ 'ér", thai: "ลูกสาว", example: "我女儿是学生。" },
      { hanzi: "两", pinyin: "liǎng", thai: "สอง (ใช้กับลักษณนาม)", example: "我有两个苹果。" },
      { hanzi: "岁", pinyin: "suì", thai: "ขวบ, ปี (อายุ)", example: "我女儿今年八岁。" },
      { hanzi: "多", pinyin: "duō", thai: "แค่ไหน / เท่าไหร่", example: "你儿子今年多大？" }
    ],
    grammar: [
      {
        title: "การใช้ '两' (Liǎng) แทน '二' หน้าคำลักษณนาม",
        pattern: "两 + คำลักษณนาม + คำนาม",
        explanation: "เมื่อต้องการบอกจำนวน '2' อยู่หน้าคำลักษณนาม ให้ใช้ 两 (liǎng) เช่น 两个人, 两个孩子 ไม่ใช้ 二个人",
        example: "我有两个孩子。(ฉันมีลูกสองคน)"
      },
      {
        title: "การถามอายุด้วย '多大' (Duō dà)",
        pattern: "ประธาน + 今年 + 多大？",
        explanation: "ใช้ 多大 ถามอายุเด็กหรือคนรุ่นเดียวกัน/อายุน้อยกว่า",
        example: "你儿子今年多大？(ลูกชายของคุณปีนี้อายุเท่าไหร่?)"
      }
    ],
    dialogue: [
      { speaker: "A", zh: "你有几个孩子？", pinyin: "Nǐ yǒu jǐ gè hái zi?", th: "คุณมีลูกกี่คน?" },
      { speaker: "B", zh: "我有两个孩子，一个儿子，一个女儿。", pinyin: "Wǒ yǒu liǎng gè hái zi, yí gè ér zi, yí gè nǚ 'ér.", th: "ฉันมีลูกสองคน ลูกชายคนหนึ่ง ลูกสาวคนหนึ่ง" },
      { speaker: "A", zh: "你儿子今年多大？", pinyin: "Nǐ ér zi jīn tiān duō dà?", th: "ลูกชายของคุณปีนี้อายุเท่าไหร่?" },
      { speaker: "B", zh: "他今年六岁，女儿八岁。", pinyin: "Tā jīn nián liù suì, nǚ 'ér bā suì.", th: "เขาปีนี้ 6 ขวบ ลูกสาว 8 ขวบ" }
    ],
    quiz: [
      {
        question: "ประโยคว่า 'ฉันมีลูกสองคน' ข้อใดถูกต้องตามหลักไวยากรณ์จีน?",
        options: ["我有二个孩子", "我有两个孩子", "我是两个孩子", "我在两个孩子"],
        answerIndex: 1,
        explanation: "หน้าคำลักษณนาม 个 ต้องใช้ 两 (liǎng) บอกจำนวน 2"
      },
      {
        question: "คำว่า 'ลูกสาว' ในภาษาจีนเขียนอย่างไร?",
        options: ["儿子", "孩子", "女儿", "朋友"],
        answerIndex: 2,
        explanation: "女儿 (nǚ 'ér) แปลว่า ลูกสาว"
      }
    ]
  },
  "hsk1-l5": {
    id: "hsk1-l5",
    book_id: "HSK1",
    lesson_number: 5,
    title_zh: "今天我休息",
    title_th: "วันนี้ฉันหยุดพัก",
    refSource: "docs/references/hsk/sources/hsk1.pdf (p.22)",
    vocab: [
      { hanzi: "休息", pinyin: "xiū xi", thai: "พักผ่อน, หยุดพัก", example: "今天我休息，不去上班。" },
      { hanzi: "今天", pinyin: "jīn tiān", thai: "วันนี้", example: "今天天气很好。" },
      { hanzi: "忙", pinyin: "máng", thai: "ยุ่ง", example: "你今天忙不忙？" },
      { hanzi: "累", pinyin: "lèi", thai: "เหนื่อย", example: "我工作了一天，很累。" },
      { hanzi: "事情", pinyin: "shì qing", thai: "ธุระ, เรื่องราว", example: "我今天有很多事情要做。" }
    ],
    grammar: [
      {
        title: "ประโยคบอกเล่าที่มีคำคุณศัพท์เป็นภาคแสดง (Adjectival Predicate)",
        pattern: "ประธาน + 很 + คำคุณศัพท์",
        explanation: "คำคุณศัพท์ในภาษาจีนทำหน้าที่เป็นภาคแสดงได้ โดยมักใส่ 很 (hěn) ข้างหน้า",
        example: "我今天很累。(วันนี้ฉันเหนื่อยมาก)"
      },
      {
        title: "ประโยคคำถามแบบ V/Adj + 不 + V/Adj",
        pattern: "ประธาน + 忙不忙 / 累不累？",
        explanation: "การนำคำคุณศัพท์/กริยามาทำซ้ำด้วย 不 ใช้ถามว่า ...หรือไม่",
        example: "你今天忙不忙？(วันนี้คุณยุ่งไหม?)"
      }
    ],
    dialogue: [
      { speaker: "A", zh: "今天你忙不忙？", pinyin: "Jīn tiān nǐ máng bù máng?", th: "วันนี้คุณยุ่งไหม?" },
      { speaker: "B", zh: "今天我休息，不忙。", pinyin: "Jīn tiān wǒ xiū xi, bù máng.", th: "วันนี้ฉันหยุดพัก ไม่ยุ่ง" },
      { speaker: "A", zh: "那我们一起去喝咖啡吧！", pinyin: "Nà wǒ men yì qǐ qù hē kā fēi ba!", th: "งั้นพวกเราไปดื่มกาแฟด้วยกันเถอะ!" },
      { speaker: "B", zh: "太好了！走吧。", pinyin: "Tài hǎo le! Zǒu ba.", th: "ดีเลย! ไปกันเถอะ" }
    ],
    quiz: [
      {
        question: "คำว่า 'หยุดพัก / พักผ่อน' ในภาษาจีนคือคำใด?",
        options: ["工作", "学习", "休息", "睡觉"],
        answerIndex: 2,
        explanation: "休息 (xiū xi) แปลว่า พักผ่อน หรือ หยุดพัก"
      }
    ]
  },
  "hsk1-l8": {
    id: "hsk1-l8",
    book_id: "HSK1",
    lesson_number: 8,
    title_zh: "我爸爸也在医院工作",
    title_th: "พ่อฉันก็ทำงานที่โรงพยาบาลด้วย",
    refSource: "docs/references/hsk/sources/hsk1.pdf (p.48)",
    vocab: [
      { hanzi: "爸爸", pinyin: "bà ba", thai: "พ่อ", example: "我爸爸是医生。" },
      { hanzi: "医院", pinyin: "yī yuàn", thai: "โรงพยาบาล", example: "他在医院工作。" },
      { hanzi: "医生", pinyin: "yī shēng", thai: "หมอ, แพทย์", example: "我想当一名医生。" },
      { hanzi: "工作", pinyin: "gōng zuò", thai: "ทำงาน / งาน", example: "你在哪儿工作？" },
      { hanzi: "也", pinyin: "yě", thai: "ก็...ด้วยเหมือนกัน", example: "我也是学生。" }
    ],
    grammar: [
      {
        title: "การใช้กิริยาวิเศษณ์ '也' (Yě)",
        pattern: "ประธาน + 也 + 动词 / 形容词",
        explanation: "也 วางไว้หน้าคำกริยาหรือคำคุณศัพท์เพื่อบอกว่า 'ก็...ด้วยเหมือนกัน'",
        example: "我爸爸也在医院工作。(พ่อของฉันก็ทำงานที่โรงพยาบาลด้วย)"
      },
      {
        title: "โครงสร้างบอกสถานที่กระทำกิจกรรม '在 + Place + V'",
        pattern: "ประธาน + 在 + สถานที่ + 动词",
        explanation: "ระบุสถานที่กระทำกริยาก่อนคำกริยาเสมอ",
        example: "我在学校学习汉语。(ฉันเรียนภาษาจีนที่โรงเรียน)"
      }
    ],
    dialogue: [
      { speaker: "A", zh: "你妈妈在哪儿工作？", pinyin: "Nǐ mā ma zài nǎr gōng zuò?", th: "แม่ของคุณทำงานที่ไหน?" },
      { speaker: "B", zh: "我妈妈在学校工作，她是老师。", pinyin: "Wǒ mā ma zài xué xiào gōng zuò, tā shì lǎo shī.", th: "แม่ของฉันทำงานที่โรงเรียน เธอเป็นครู" },
      { speaker: "A", zh: "你爸爸呢？", pinyin: "Nǐ bà ba ne?", th: "พ่อของคุณล่ะ?" },
      { speaker: "B", zh: "我爸爸也在医院工作，他是医生。", pinyin: "Wǒ bà ba yě zài yī yuàn gōng zuò, tā shì yī shēng.", th: "พ่อของฉันก็ทำงานที่โรงพยาบาลด้วย เขาเป็นหมอ" }
    ],
    quiz: [
      {
        question: "เติมคำในช่องว่าง: '他是在学校工作，我___在学校工作。'",
        options: ["都", "也", "很", "没"],
        answerIndex: 1,
        explanation: "也 (yě) หมายถึง ก็...ด้วยเหมือนกัน"
      }
    ]
  },
  "hsk2-l6": {
    id: "hsk2-l6",
    book_id: "HSK2",
    lesson_number: 6,
    title_zh: "小雪，生日快乐！",
    title_th: "เสี่ยวเสวี่ย สุขสันต์วันเกิด!",
    refSource: "docs/references/hsk/sources/hsk2.pdf (p.46)",
    vocab: [
      { hanzi: "生日", pinyin: "shēng rì", thai: "วันเกิด", example: "祝你生日快乐！" },
      { hanzi: "快乐", pinyin: "kuài lè", thai: "มีความสุข", example: "祝你天天快乐！" },
      { hanzi: "送", pinyin: "sòng", thai: "มอบให้, ส่ง", example: "这是送给你的礼物。" },
      { hanzi: "礼物", pinyin: "lǐ wù", thai: "ของขวัญ", example: "谢谢你的生日礼物。" },
      { hanzi: "准备", pinyin: "zhǔn bèi", thai: "เตรียมตัว, เตรียม", example: "我为你准备了一个蛋糕。" },
      { hanzi: "蛋糕", pinyin: "dàn gāo", thai: "เค้ก", example: "这个生日蛋糕很好吃。" }
    ],
    grammar: [
      {
        title: "ประโยคแสดงอวยพร '祝你 + N/Adj'",
        pattern: "祝你 + 生日快乐 / 身体健康",
        explanation: "ใช้ 祝你 ขึ้นต้นประโยคเพื่ออวยพรในโอกาสต่างๆ",
        example: "祝你生日快乐！(ขอให้คุณสุขสันต์วันเกิด!)"
      },
      {
        title: "โครงสร้างมอบของขวัญ '送给 + 人 + 东西'",
        pattern: "ประธาน + 送给 + ผู้รับ + ของขวัญ",
        explanation: "送给 หมายถึง มอบ...ให้แก่...",
        example: "这是送给你的礼物。(นี่คือของขวัญที่มอบให้คุณ)"
      },
      {
        title: "โครงสร้างเตรียมของให้ผู้อื่น '为/给 + 人 + 准备'",
        pattern: "为 / 给 + บุคคล + 准备 + สิ่งของ",
        explanation: "为 (wèi) แปลว่า เพื่อ/สำหรับ",
        example: "我为你准备了一个蛋糕。(ฉันเตรียมเค้กไว้ให้คุณ)"
      }
    ],
    dialogue: [
      { speaker: "A", zh: "小雪，生日快乐！这是送给你的礼物。", pinyin: "Xiǎo Xuě, shēng rì kuài lè! Zhè shì sòng gěi nǐ de lǐ wù.", th: "เสี่ยวเสวี่ย สุขสันต์วันเกิด! นี่คือของขวัญที่มอบให้คุณ" },
      { speaker: "B", zh: "谢谢你！里面是什么？", pinyin: "Xiè xie nǐ! Lǐ miàn shì shén me?", th: "ขอบคุณนะ! ข้างในคืออะไรเหรอ?" },
      { speaker: "A", zh: "打开看看吧，是我为你准备的礼品。", pinyin: "Dǎ kāi kàn kan ba, shì wǒ wèi nǐ zhǔn bèi de lǐ pǐn.", th: "เปิดดูสิ เป็นของขวัญที่ฉันเตรียมไว้ให้คุณ" },
      { speaker: "B", zh: "哇，太漂亮了！我太喜欢了！", pinyin: "Wa, tài piào liang le! Wǒ tài xǐ huan le!", th: "ว้าว สวยมากเลย! ฉันชอบมากเลย!" }
    ],
    quiz: [
      {
        question: "ประโยค '祝你生日快乐！' หมายถึงความหมายในข้อใด?",
        options: ["ขอให้คุณเดินทางปลอดภัย", "ขอให้คุณสุขสันต์วันเกิด", "สวัสดีปีใหม่", "ขอให้โชคดี"],
        answerIndex: 1,
        explanation: "祝你生日快乐 (zhù nǐ shēng rì kuài lè) แปลว่า ขอให้คุณสุขสันต์วันเกิด"
      },
      {
        question: "คำว่า 'ของขวัญ' ในภาษาจีนคือคำใด?",
        options: ["蛋糕", "礼物", "生日", "准备"],
        answerIndex: 1,
        explanation: "礼物 (lǐ wù) แปลว่า ของขวัญ"
      }
    ]
  },
  "hsk2-l14": {
    id: "hsk2-l14",
    book_id: "HSK2",
    lesson_number: 14,
    title_zh: "一个人过年多没意思啊",
    title_th: "ฉลองปีใหม่คนเดียวช่างน่าเบื่อจริงๆ",
    refSource: "docs/references/hsk/sources/hsk2-2.pdf (p.121)",
    vocab: [
      { hanzi: "过年", pinyin: "guò nián", thai: "ฉลองปีใหม่", example: "今年你回家过年吗？" },
      { hanzi: "意思", pinyin: "yì si", thai: "ความหมาย / ความสนุก", example: "一个人过年真没意思。" },
      { hanzi: "打算", pinyin: "dǎ suàn", thai: "วางแผน / ตั้งใจ", example: "假期你有什么打算？" },
      { hanzi: "票", pinyin: "piào", thai: "ตั๋ว", example: "我买到了回家的火车票。" },
      { hanzi: "结束", pinyin: "jié shù", thai: "สิ้นสุด, จบ", example: "考试结束后我就回家。" },
      { hanzi: "旅游", pinyin: "lǚ yóu", thai: "ท่องเที่ยว", example: "我打算和家人去北京旅游。" },
      { hanzi: "应该", pinyin: "yīng gāi", thai: "ควรจะ", example: "你应该多休息。" },
      { hanzi: "离", pinyin: "lí", thai: "ห่างจาก", example: "我家离学校很近。" },
      { hanzi: "近", pinyin: "jìn", thai: "ใกล้", example: "医院离这里不远，很近。" },
      { hanzi: "远", pinyin: "yuǎn", thai: "ไกล", example: "中国离泰国不太远。" },
      { hanzi: "便宜", pinyin: "pián yi", thai: "ราคาถูก", example: "这件衣服很便宜。" },
      { hanzi: "帮", pinyin: "bāng", thai: "ช่วย", example: "你能帮我买一张票吗？" }
    ],
    grammar: [
      {
        title: "การใช้ '离...远/近' บอกระยะทาง",
        pattern: "สถานที่ A + 离 + สถานที่ B + 很远 / 很近",
        explanation: "离 (lí) ใช้บอกระยะห่างระหว่างจุด A และ B",
        example: "我家离学校很近。(บ้านฉันอยู่ใกล้โรงเรียนมาก)"
      },
      {
        title: "ประโยคอุทานแสดงอารมณ์ '多...啊'",
        pattern: "多 + คำคุณศัพท์ + 啊！",
        explanation: "多...啊 ใช้เน้นความรู้สึกอุทาน เช่น 多漂亮啊！(สวยอะไรอย่างนี้!)",
        example: "一个人过年多没意思啊！(ฉลองปีใหม่คนเดียวช่างน่าเบื่อจริงๆ!)"
      },
      {
        title: "คำช่วยกิริยา '应该' (Yīng gāi)",
        pattern: "ประธาน + 应该 + คำกริยา",
        explanation: "应该 ใช้เสนอแนะหรือบอกว่าควรจะทำอะไร",
        example: "你应该早点回家。(คุณควรจะรีบกลับบ้านเร็วหน่อย)"
      }
    ],
    dialogue: [
      { speaker: "A", zh: "新年你打算怎么过？", pinyin: "Xīn nián nǐ dǎ suàn zěn me guò?", th: "ปีใหม่คุณวางแผนจะฉลองอย่างไร?" },
      { speaker: "B", zh: "我打算回家，一个人过年多没意思啊！", pinyin: "Wǒ dǎ suàn huí jiā, yì gè rén guò nián duō méi yì si a!", th: "ฉันวางแผนจะกลับบ้าน ฉลองปีใหม่คนเดียวช่างน่าเบื่อจริงๆ!" },
      { speaker: "A", zh: "你买到火车的票了吗？", pinyin: "Nǐ mǎi dào huǒ chē de piào le ma?", th: "คุณซื้อตั๋วรถไฟได้หรือยัง?" },
      { speaker: "B", zh: "买到了，帮朋友也买了一张。", pinyin: "Mǎi dào le, bāng péng you yě mǎi le yì zhāng.", th: "ซื้อได้แล้ว ช่วยเพื่อนซื้ออีกหนึ่งใบด้วย" }
    ],
    quiz: [
      {
        question: "เติมคำในช่องว่าง: '我家___学校不远，很近。'",
        options: ["从", "在", "离", "到"],
        answerIndex: 2,
        explanation: "离 (lí) ใช้เชื่อมระยะห่างระหว่างจุด A และ B"
      },
      {
        question: "ประโยค '一个人过年多没意思啊' คำว่า 没意思 หมายถึงอะไร?",
        options: ["ไม่มีเงิน", "ไม่มีเวลา", "น่าเบื่อ / ไม่สนุก", "ไม่มีเพื่อน"],
        answerIndex: 2,
        explanation: "没意思 (méi yì si) แปลว่า น่าเบื่อ หรือ ไม่สนุก"
      }
    ]
  },
  "hsk3-l3": {
    id: "hsk3-l3",
    book_id: "HSK3",
    lesson_number: 3,
    title_zh: "这个小区挺好的",
    title_th: "หมู่บ้าน/ย่านนี้ดีทีเดียว",
    refSource: "docs/references/hsk/sources/hsk3.pdf (p.19)",
    vocab: [
      { hanzi: "小区", pinyin: "xiǎo qū", thai: "หมู่บ้านจัดสรร / ย่านที่พักอาศัย", example: "我住在那个新小区。" },
      { hanzi: "挺", pinyin: "tǐng", thai: "ค่อนข้าง...ทีเดียว", example: "这个房间挺干净的。" },
      { hanzi: "环境", pinyin: "huán jìng", thai: "สิ่งแวดล้อม / บรรยากาศ", example: "这里的环境很好。" },
      { hanzi: "方便", pinyin: "fāng biàn", thai: "สะดวกสบาย", example: "附近有超市，买东西很方便。" },
      { hanzi: "干净", pinyin: "gān jìng", thai: "สะอาด", example: "街道非常干净。" }
    ],
    grammar: [
      {
        title: "โครงสร้าง '挺...的' (Tǐng...de)",
        pattern: "挺 + คำคุณศัพท์ + 的",
        explanation: "挺...的 มีความหมายว่า ค่อนข้าง...ทีเดียว (Very / Quite)",
        example: "这个小区挺好的。(หมู่บ้านนี้ดีทีเดียว)"
      }
    ],
    dialogue: [
      { speaker: "A", zh: "你觉得新房子怎么样？", pinyin: "Nǐ jué de xīn fáng zi zěn me yàng?", th: "คุณคิดว่าบ้านใหม่เป็นอย่างไรบ้าง?" },
      { speaker: "B", zh: "这个小区挺好的，环境干净，附近交通也很方便。", pinyin: "Zhè gè xiǎo qū tǐng hǎo de, huán jìng gān jìng, fù jìn jiāo tōng yě hěn fāng biàn.", th: "หมู่บ้านนี้ดีทีเดียว บรรยากาศสะอาด การเดินทางแถวนี้ก็สะดวก" }
    ],
    quiz: [
      {
        question: "เติมคำในช่องว่างเพื่อให้มีความหมายว่า 'ดีทีเดียว': '这个小区___好的。'",
        options: ["太", "挺", "非常", "最"],
        answerIndex: 1,
        explanation: "挺...的 (tǐng...de) แปลว่า ค่อนข้าง...ทีเดียว"
      }
    ]
  },
  "hsk3-l13": {
    id: "hsk3-l13",
    book_id: "HSK3",
    lesson_number: 13,
    title_zh: "我的新邻居来自英国",
    title_th: "เพื่อนบ้านใหม่มาจากอังกฤษ",
    refSource: "docs/references/hsk/sources/hsk3.pdf (p.115)",
    vocab: [
      { hanzi: "邻居", pinyin: "lín jū", thai: "เพื่อนบ้าน", example: "我和邻居的关系非常好。" },
      { hanzi: "来自", pinyin: "lái zì", thai: "มาจาก", example: "我的新邻居来自英国。" },
      { hanzi: "热情", pinyin: "rè qíng", thai: "กระตือรือร้น, มีอัธยาศัยดี", example: "他对大家非常热情。" },
      { hanzi: "照顾", pinyin: "zhào gù", thai: "ดูแล", example: "谢谢你照顾我的小狗。" },
      { hanzi: "经常", pinyin: "jīng cháng", thai: "บ่อยๆ", example: "我们经常一起做饭。" }
    ],
    grammar: [
      {
        title: "โครงสร้างบอกแหล่งที่มา '来自 + สถานที่'",
        pattern: "ประธาน + 来自 + ประเทศ / สถานที่",
        explanation: "来自 (lái zì) หมายถึง มาจาก (Come from)",
        example: "我的新邻居来自英国。(เพื่อนบ้านใหม่ของฉันมาจากอังกฤษ)"
      }
    ],
    dialogue: [
      { speaker: "A", zh: "你认识新搬来的邻居吗？", pinyin: "Nǐ rèn shi xīn bān lái de lín jū ma?", th: "คุณรู้จักเพื่อนบ้านที่เพิ่งย้ายมาใหม่ไหม?" },
      { speaker: "B", zh: "认识，他来自英国，人非常热情，经常关照我们。", pinyin: "Rèn shi, tā lái zì Yīng guó, rén fēi cháng rè qíng, jīng cháng guān zhào wǒ men.", th: "รู้จัก เขามาจากอังกฤษ อัธยาศัยดีมาก คอยดูแลพวกเราบ่อยๆ" }
    ],
    quiz: [
      {
        question: "เติมคำในช่องว่าง: '他___英国，会说汉语。'",
        options: ["来自", "去自", "在自", "到自"],
        answerIndex: 0,
        explanation: "来自 (lái zì) แปลว่า มาจาก"
      }
    ]
  },
  "hsk3-l18": {
    id: "hsk3-l18",
    book_id: "HSK3",
    lesson_number: 18,
    title_zh: "我学会了包饺子",
    title_th: "ฉันห่อเกี๊ยวเป็นแล้ว",
    refSource: "docs/references/hsk/sources/hsk3.pdf (p.166)",
    vocab: [
      { hanzi: "学会", pinyin: "xué huì", thai: "เรียนรู้จนทำเป็น", example: "我学会了做中国菜。" },
      { hanzi: "包", pinyin: "bāo", thai: "ห่อ", example: "我们一起包饺子吧。" },
      { hanzi: "饺子", pinyin: "jiǎo zi", thai: "เกี๊ยวจีน", example: "春节的时候中国人喜欢吃饺子。" },
      { hanzi: "味道", pinyin: "wèi dào", thai: "รสชาติ", example: "这道菜的味道真不错。" },
      { hanzi: "传统", pinyin: "chuán tǒng", thai: "ดั้งเดิม / ประเพณี", example: "吃饺子是中国的传统习惯。" }
    ],
    grammar: [
      {
        title: "บทเสริมบอกผลการกริยา '学会' (Xué huì)",
        pattern: "动词 + 会 (学会了)",
        explanation: "学会 หมายถึง เรียนจนมีความสามารถทำสิ่งนั้นได้แล้ว",
        example: "我学会了包饺子。(ฉันห่อเกี๊ยวเป็นแล้ว)"
      }
    ],
    dialogue: [
      { speaker: "A", zh: "你会包饺子吗？", pinyin: "Nǐ huì bāo jiǎo zi ma?", th: "คุณห่อเกี๊ยวเป็นไหม?" },
      { speaker: "B", zh: "我刚跟邻居学会了包饺子，味道非常好！", pinyin: "Wǒ gāng gēn lín jū xué huì le bāo jiǎo zi, wèi dào fēi cháng hǎo!", th: "ฉันเพิ่งเรียนรู้จากเพื่อนบ้านจนห่อเกี๊ยวเป็นแล้ว รสชาติ ดีมาก!" }
    ],
    quiz: [
      {
        question: "เติมคำในช่องว่าง: '我___了包饺子，今天做给你吃。'",
        options: ["看会", "学会", "听会", "走会"],
        answerIndex: 1,
        explanation: "学会 (xué huì) แปลว่า เรียนจนทำเป็น"
      }
    ]
  }
};

// ============================================================================
// LOCAL STORAGE & LEADERBOARD RANKING SYSTEM MANAGER
// ============================================================================
const LEADERBOARD_KEY = "huayun_g2_leaderboard_v2";

const DEFAULT_LEADERBOARD = [
  { name: "จตุพล หัวนา (ปาล์ม)", score: 1450, gameName: "HSK2 All-Star", rankTitle: "👑 Master (大师)", date: "2026-08-04" },
  { name: "นภดล ชัยยา (หนึ่ง)", score: 1200, gameName: "Grammar Builder", rankTitle: "🥇 Gold Scholar (金牌)", date: "2026-08-04" },
  { name: "ทยากร อินตานอน (เคเบิ้ล)", score: 1050, gameName: "Dialogue Listening", rankTitle: "🥇 Gold Scholar (金牌)", date: "2026-08-04" },
  { name: "小雪 (เสี่ยวเสวี่ย)", score: 850, gameName: "Vocabulary Match", rankTitle: "🥈 Silver Explorer (银牌)", date: "2026-08-03" },
  { name: "李明 (หลี่หมิง)", score: 620, gameName: "Grammar Builder", rankTitle: "🥈 Silver Explorer (银牌)", date: "2026-08-02" }
];

export const getRankTitle = (score) => {
  if (score >= 1200) return { title: "👑 HSK2 Master (大师)", badgeBg: "linear-gradient(135deg, #fbbf24, #d97706)", color: "#78350f" };
  if (score >= 800) return { title: "🥇 Gold Scholar (金牌学者)", badgeBg: "linear-gradient(135deg, #fef08a, #ca8a04)", color: "#713f12" };
  if (score >= 400) return { title: "🥈 Silver Explorer (银牌探索者)", badgeBg: "linear-gradient(135deg, #e2e8f0, #94a3b8)", color: "#334155" };
  return { title: "🥉 Bronze Learner (铜牌学习者)", badgeBg: "linear-gradient(135deg, #ffedd5, #ea580c)", color: "#7c2d12" };
};

export const getLeaderboard = () => {
  if (typeof window === "undefined") return DEFAULT_LEADERBOARD;
  try {
    const raw = localStorage.getItem(LEADERBOARD_KEY);
    if (!raw) {
      localStorage.setItem(LEADERBOARD_KEY, JSON.stringify(DEFAULT_LEADERBOARD));
      return DEFAULT_LEADERBOARD;
    }
    return JSON.parse(raw);
  } catch (e) {
    return DEFAULT_LEADERBOARD;
  }
};

export const saveScoreToLeaderboard = (playerName, score, gameName) => {
  if (typeof window === "undefined" || !playerName || score <= 0) return;
  try {
    const current = getLeaderboard();
    const rankInfo = getRankTitle(score);
    const dateStr = new Date().toISOString().split("T")[0];
    const newEntry = {
      name: playerName.trim(),
      score: score,
      gameName: gameName || "HSK2 Game",
      rankTitle: rankInfo.title,
      date: dateStr
    };
    const updated = [...current, newEntry].sort((a, b) => b.score - a.score).slice(0, 15);
    localStorage.setItem(LEADERBOARD_KEY, JSON.stringify(updated));
    return updated;
  } catch (e) {
    console.error("Failed to save score", e);
  }
};

// Speech Helper
const speakZh = (text) => {
  if (typeof window === "undefined" || !window.speechSynthesis) return;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "zh-CN";
  u.rate = 0.85;
  window.speechSynthesis.speak(u);
};

// ============================================================================
// SCORE SAVE MODAL COMPONENT
// ============================================================================
export function SaveScoreModal({ score, gameName, onSaved, onClose }) {
  const [playerName, setPlayerName] = useState(() => {
    return localStorage.getItem("huayun_g2_last_player") || "ผู้เรียน HSK2";
  });
  const [saved, setSaved] = useState(false);

  const rankInfo = getRankTitle(score);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!playerName.trim()) return;
    localStorage.setItem("huayun_g2_last_player", playerName.trim());
    saveScoreToLeaderboard(playerName, score, gameName);
    setSaved(true);
    setTimeout(() => {
      onSaved();
    }, 1200);
  };

  return (
    <div style={{
      position: "fixed",
      inset: 0,
      background: "rgba(15, 23, 42, 0.75)",
      backdropFilter: "blur(8px)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      zIndex: 9999,
      padding: "1rem"
    }}>
      <div style={{
        background: "#ffffff",
        borderRadius: "1.25rem",
        padding: "2rem",
        maxWidth: "440px",
        width: "100%",
        boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
        border: "1px solid rgba(226, 232, 240, 0.8)",
        textAlign: "center",
        animation: "g2Pop 0.3s ease-out"
      }}>
        <div style={{ fontSize: "3rem", marginBottom: "0.5rem" }}>🏆</div>
        <h2 style={{ margin: "0 0 0.5rem 0", color: "#1e293b", fontSize: "1.6rem" }}>บันทึกผลคะแนนเข้าสู่อันดับ!</h2>
        <p style={{ color: "#64748b", margin: "0 0 1.25rem 0", fontSize: "0.95rem" }}>
          คุณทำคะแนนใน <b>{gameName}</b> ได้ถึง <span style={{ color: "#d97706", fontWeight: "bold", fontSize: "1.2rem" }}>{score}</span> คะแนน
        </p>

        <div style={{
          background: rankInfo.badgeBg,
          color: rankInfo.color,
          padding: "0.6rem 1.2rem",
          borderRadius: "9999px",
          fontWeight: "bold",
          fontSize: "1rem",
          display: "inline-block",
          marginBottom: "1.5rem",
          boxShadow: "0 4px 12px rgba(0,0,0,0.1)"
        }}>
          ฉายาของคุณ: {rankInfo.title}
        </div>

        {saved ? (
          <div style={{ background: "#f0fdf4", color: "#166534", padding: "1rem", borderRadius: "0.75rem", fontWeight: "bold" }}>
            ✅ บันทึกคะแนนเข้าสู่ Ranking เรียบร้อย!
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: "1.25rem", textAlign: "left" }}>
              <label style={{ display: "block", fontSize: "0.875rem", fontWeight: "bold", color: "#475569", marginBottom: "0.4rem" }}>
                ป้อนชื่อของคุณเพื่อบันทึกแรงค์กิ้ง:
              </label>
              <input
                type="text"
                value={playerName}
                onChange={(e) => setPlayerName(e.target.value)}
                placeholder="เช่น ปาล์ม, หนึ่ง, เคเบิ้ล"
                required
                style={{
                  width: "100%",
                  padding: "0.75rem 1rem",
                  borderRadius: "0.6rem",
                  border: "2px solid #cbd5e1",
                  fontSize: "1rem",
                  outline: "none",
                  boxSizing: "border-box"
                }}
              />
            </div>
            <div style={{ display: "flex", gap: "0.75rem" }}>
              <button
                type="button"
                onClick={onClose}
                style={{
                  flex: 1,
                  padding: "0.75rem",
                  borderRadius: "0.6rem",
                  border: "1px solid #cbd5e1",
                  background: "#f8fafc",
                  color: "#64748b",
                  fontWeight: "bold",
                  cursor: "pointer"
                }}
              >
                ข้าม
              </button>
              <button
                type="submit"
                style={{
                  flex: 2,
                  padding: "0.75rem",
                  borderRadius: "0.6rem",
                  border: "none",
                  background: "linear-gradient(135deg, #d97706 0%, #b45309 100%)",
                  color: "#ffffff",
                  fontWeight: "bold",
                  fontSize: "1rem",
                  cursor: "pointer",
                  boxShadow: "0 4px 12px rgba(217, 119, 6, 0.3)"
                }}
              >
                บันทึกเข้า Leaderboard 🚀
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

// ============================================================================
// GAME 1: HSK2 CARD MATCHING GAME (จับคู่คำศัพท์ HSK2 & HSK2-2)
// ============================================================================
export function Hsk2MatchGame({ onExit }) {
  const allVocab = useMemo(() => {
    const list = [];
    Object.values(GROUP2_LESSONS_DATA).forEach((l) => {
      l.vocab.forEach((v) => list.push({ ...v, lessonId: l.id }));
    });
    return list;
  }, []);

  const [cards, setCards] = useState([]);
  const [flipped, setFlipped] = useState([]);
  const [matched, setMatched] = useState([]);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [moves, setMoves] = useState(0);
  const [isDone, setIsDone] = useState(false);
  const [showSaveModal, setShowSaveModal] = useState(false);

  const initGame = () => {
    const shuffledVocab = [...allVocab].sort(() => 0.5 - Math.random()).slice(0, 6);
    const deck = [];
    shuffledVocab.forEach((item, idx) => {
      deck.push({ id: `zh-${idx}`, pairId: idx, text: item.hanzi, sub: item.pinyin, type: "zh" });
      deck.push({ id: `th-${idx}`, pairId: idx, text: item.thai, sub: item.example, type: "th" });
    });
    setCards(deck.sort(() => 0.5 - Math.random()));
    setFlipped([]);
    setMatched([]);
    setScore(0);
    setStreak(0);
    setMoves(0);
    setIsDone(false);
    setShowSaveModal(false);
  };

  useEffect(() => {
    initGame();
  }, []);

  const handleCardClick = (index) => {
    if (flipped.length === 2 || flipped.includes(index) || matched.includes(cards[index].pairId)) return;

    const newFlipped = [...flipped, index];
    setFlipped(newFlipped);

    if (cards[index].type === "zh") {
      speakZh(cards[index].text);
    }

    if (newFlipped.length === 2) {
      setMoves((m) => m + 1);
      const [firstIdx, secondIdx] = newFlipped;
      if (cards[firstIdx].pairId === cards[secondIdx].pairId) {
        const pairId = cards[firstIdx].pairId;
        setMatched((prev) => {
          const next = [...prev, pairId];
          if (next.length === 6) {
            setIsDone(true);
            setTimeout(() => setShowSaveModal(true), 600);
          }
          return next;
        });
        setStreak((s) => s + 1);
        setScore((s) => s + 100 + (streak + 1) * 20);
        setTimeout(() => setFlipped([]), 400);
      } else {
        setStreak(0);
        setTimeout(() => setFlipped([]), 900);
      }
    }
  };

  return (
    <div style={{
      background: "linear-gradient(135deg, #1e293b 0%, #0f172a 100%)",
      color: "#f8fafc",
      padding: "2rem",
      borderRadius: "1.25rem",
      border: "1px solid rgba(255, 255, 255, 0.1)",
      boxShadow: "0 20px 40px rgba(0, 0, 0, 0.3)"
    }}>
      {showSaveModal && (
        <SaveScoreModal
          score={score}
          gameName="HSK2 Match Master"
          onSaved={() => { setShowSaveModal(false); }}
          onClose={() => setShowSaveModal(false)}
        />
      )}

      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem", borderBottom: "1px solid rgba(255,255,255,0.1)", paddingBottom: "1rem" }}>
        <div>
          <span style={{ background: "linear-gradient(135deg, #d97706, #b45309)", color: "#fff", padding: "0.25rem 0.75rem", borderRadius: "9999px", fontSize: "0.8rem", fontWeight: "bold", letterSpacing: "1px" }}>GAME 1 · HSK2 MATCH</span>
          <h2 style={{ margin: "0.4rem 0 0 0", fontSize: "1.75rem", color: "#fbbf24" }}>🧩 เกมจับคู่คำศัพท์ HSK2 & HSK2-2</h2>
        </div>
        <div style={{ textAlign: "right" }}>
          <div style={{ fontSize: "1.6rem", fontWeight: "bold", color: "#f59e0b" }}>{score} <span style={{ fontSize: "0.9rem", color: "#94a3b8" }}>คะแนน</span></div>
          <div style={{ fontSize: "0.85rem", color: "#cbd5e1" }}>การเปิด: <b>{moves}</b> ครั้ง | คอมโบ: <b style={{ color: "#38bdf8" }}>{streak}x</b></div>
        </div>
      </header>

      {isDone ? (
        <div style={{ textAlign: "center", padding: "2.5rem 1.5rem", background: "rgba(30, 41, 59, 0.8)", borderRadius: "1rem", border: "1px solid rgba(251, 191, 36, 0.3)", backdropFilter: "blur(12px)" }}>
          <div style={{ fontSize: "3.5rem", marginBottom: "0.5rem" }}>🎉</div>
          <h3 style={{ color: "#34d399", fontSize: "2rem", margin: "0 0 0.5rem 0" }}>จับคู่ครบทุกคำสำเร็จ!</h3>
          <p style={{ color: "#cbd5e1", fontSize: "1.1rem", marginBottom: "1.5rem" }}>คุณได้รับคะแนน <b style={{ color: "#fbbf24" }}>{score}</b> คะแนน (ใช้การเปิดทั้งหมด {moves} ครั้ง)</p>
          <div style={{ display: "flex", gap: "1rem", justifyContent: "center" }}>
            <button onClick={initGame} style={{ background: "linear-gradient(135deg, #d97706, #b45309)", color: "#fff", border: "none", padding: "0.75rem 1.75rem", borderRadius: "0.6rem", cursor: "pointer", fontWeight: "bold", fontSize: "1rem" }}>เล่นอีกรอบ 🔄</button>
            <button onClick={() => setShowSaveModal(true)} style={{ background: "linear-gradient(135deg, #059669, #047857)", color: "#fff", border: "none", padding: "0.75rem 1.75rem", borderRadius: "0.6rem", cursor: "pointer", fontWeight: "bold", fontSize: "1rem" }}>บันทึกแรงค์กิ้ง 🏆</button>
            <button onClick={onExit} style={{ background: "rgba(255, 255, 255, 0.1)", color: "#f8fafc", border: "none", padding: "0.75rem 1.5rem", borderRadius: "0.6rem", cursor: "pointer" }}>← เมนูหลัก</button>
          </div>
        </div>
      ) : (
        <>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))", gap: "1rem", marginTop: "1rem" }}>
            {cards.map((card, idx) => {
              const isFlipped = flipped.includes(idx) || matched.includes(card.pairId);
              const isMatchedPair = matched.includes(card.pairId);
              return (
                <button
                  key={card.id}
                  onClick={() => handleCardClick(idx)}
                  style={{
                    height: "120px",
                    background: isMatchedPair
                      ? "linear-gradient(135deg, #065f46 0%, #047857 100%)"
                      : isFlipped
                      ? "#ffffff"
                      : "linear-gradient(135deg, #334155 0%, #1e293b 100%)",
                    color: isFlipped && !isMatchedPair ? "#0f172a" : "#ffffff",
                    border: isMatchedPair ? "2px solid #34d399" : isFlipped ? "2px solid #fbbf24" : "1px solid rgba(255,255,255,0.15)",
                    borderRadius: "0.75rem",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    alignItems: "center",
                    cursor: isMatchedPair ? "default" : "pointer",
                    transition: "all 0.25s cubic-bezier(0.4, 0, 0.2, 1)",
                    transform: isFlipped ? "scale(1.02)" : "scale(1)",
                    boxShadow: isFlipped ? "0 10px 25px -5px rgba(0, 0, 0, 0.3)" : "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
                    padding: "0.6rem",
                    textAlign: "center"
                  }}
                >
                  {isFlipped ? (
                    <>
                      <span style={{ fontSize: card.type === "zh" ? "1.5rem" : "1.05rem", fontWeight: "bold" }}>{card.text}</span>
                      <span style={{ fontSize: "0.75rem", color: isMatchedPair ? "#a7f3d0" : "#64748b", marginTop: "0.3rem" }}>{card.sub}</span>
                    </>
                  ) : (
                    <span style={{ fontSize: "2rem", opacity: 0.7 }}>🎴</span>
                  )}
                </button>
              );
            })}
          </div>
          <div style={{ marginTop: "1.75rem", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <button onClick={initGame} style={{ background: "rgba(255, 255, 255, 0.1)", color: "#cbd5e1", border: "none", padding: "0.6rem 1.2rem", borderRadius: "0.5rem", cursor: "pointer" }}>รีเซ็ตเกม 🔄</button>
            <button onClick={onExit} style={{ background: "transparent", color: "#94a3b8", border: "1px solid rgba(255, 255, 255, 0.2)", padding: "0.6rem 1.2rem", borderRadius: "0.5rem", cursor: "pointer" }}>← เมนูเกม</button>
          </div>
        </>
      )}
    </div>
  );
}

// ============================================================================
// GAME 2: HSK2 GRAMMAR SENTENCE BUILDER (เกมเรียงประโยคไวยากรณ์ HSK2 & HSK2-2)
// ============================================================================
const HSK2_GRAMMAR_SENTENCES = [
  {
    id: 1,
    targetZh: "他比我大两岁",
    words: ["他", "比", "我", "大", "两岁"],
    pinyin: "Tā bǐ wǒ dà liǎng suì.",
    thai: "เขาอายุมากกว่าฉัน 2 ปี",
    grammarRule: "โครงสร้างเปรียบเทียบ 比 (Bǐ): A + 比 + B + Adj + จำนวน",
    lesson: "HSK2 L6 & L14"
  },
  {
    id: 2,
    targetZh: "我家离学校很近",
    words: ["我家", "离", "学校", "很近"],
    pinyin: "Wǒ jiā lí xué xiào hěn jìn.",
    thai: "บ้านฉันอยู่ใกล้โรงเรียนมาก",
    grammarRule: "โครงสร้างระยะทาง 离 (Lí): A + 离 + B + 很远/很近",
    lesson: "HSK2 L14"
  },
  {
    id: 3,
    targetZh: "一个人过年多没意思啊",
    words: ["一个人", "过年", "多", "没意思", "啊"],
    pinyin: "Yì gè rén guò nián duō méi yì si a!",
    thai: "ฉลองปีใหม่คนเดียวช่างน่าเบื่อจริงๆ",
    grammarRule: "ประโยคอุทาน 多...啊: 多 + Adj + 啊！",
    lesson: "HSK2 L14"
  },
  {
    id: 4,
    targetZh: "这是送给你的生日礼物",
    words: ["这是", "送给", "你的", "生日", "礼物"],
    pinyin: "Zhè shì sòng gěi nǐ de shēng rì lǐ wù.",
    thai: "นี่คือของขวัญวันเกิดที่มอบให้คุณ",
    grammarRule: "โครงสร้างมอบของขวัญ: 送给 + 人 + 东西",
    lesson: "HSK2 L6"
  },
  {
    id: 5,
    targetZh: "你应该多休息",
    words: ["你", "应该", "多", "休息"],
    pinyin: "Nǐ yīng gāi duō xiū xi.",
    thai: "คุณควรจะพักผ่อนให้มากๆ",
    grammarRule: "คำช่วยกิริยาเสนอแนะ 应该: 主语 + 应该 + 动词",
    lesson: "HSK2 L14"
  }
];

export function Hsk2GrammarBuilderGame({ onExit }) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const currentSentence = HSK2_GRAMMAR_SENTENCES[currentIdx];

  const [pool, setPool] = useState([]);
  const [selected, setSelected] = useState([]);
  const [status, setStatus] = useState("idle");
  const [score, setScore] = useState(0);
  const [showSaveModal, setShowSaveModal] = useState(false);

  useEffect(() => {
    const shuffled = [...currentSentence.words].sort(() => 0.5 - Math.random());
    setPool(shuffled);
    setSelected([]);
    setStatus("idle");
  }, [currentIdx]);

  const selectWord = (word, idx) => {
    if (status === "correct") return;
    setSelected((prev) => [...prev, word]);
    setPool((prev) => prev.filter((_, i) => i !== idx));
    speakZh(word);
  };

  const unselectWord = (word, idx) => {
    if (status === "correct") return;
    setPool((prev) => [...prev, word]);
    setSelected((prev) => prev.filter((_, i) => i !== idx));
  };

  const checkAnswer = () => {
    const userBuilt = selected.join("");
    if (userBuilt === currentSentence.targetZh) {
      setStatus("correct");
      setScore((s) => s + 100);
      speakZh(currentSentence.targetZh);
    } else {
      setStatus("wrong");
    }
  };

  const nextSentence = () => {
    if (currentIdx < HSK2_GRAMMAR_SENTENCES.length - 1) {
      setCurrentIdx((c) => c + 1);
    } else {
      setStatus("completed");
      setShowSaveModal(true);
    }
  };

  return (
    <div style={{
      background: "linear-gradient(135deg, #0f172a 0%, #1e1b4b 100%)",
      color: "#f8fafc",
      padding: "2rem",
      borderRadius: "1.25rem",
      border: "1px solid rgba(255, 255, 255, 0.1)",
      boxShadow: "0 20px 40px rgba(0, 0, 0, 0.3)"
    }}>
      {showSaveModal && (
        <SaveScoreModal
          score={score}
          gameName="Grammar Builder"
          onSaved={() => { setShowSaveModal(false); }}
          onClose={() => setShowSaveModal(false)}
        />
      )}

      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem", borderBottom: "1px solid rgba(255,255,255,0.1)", paddingBottom: "1rem" }}>
        <div>
          <span style={{ background: "linear-gradient(135deg, #6366f1, #4f46e5)", color: "#fff", padding: "0.25rem 0.75rem", borderRadius: "9999px", fontSize: "0.8rem", fontWeight: "bold" }}>GAME 2 · GRAMMAR BUILDER</span>
          <h2 style={{ margin: "0.4rem 0 0 0", fontSize: "1.75rem", color: "#a5b4fc" }}>🏗️ เกมเรียงประโยคไวยากรณ์ HSK2 & HSK2-2</h2>
        </div>
        <div style={{ textAlign: "right" }}>
          <div style={{ fontSize: "1.6rem", fontWeight: "bold", color: "#818cf8" }}>{score} <span style={{ fontSize: "0.9rem", color: "#94a3b8" }}>คะแนน</span></div>
          <div style={{ fontSize: "0.85rem", color: "#cbd5e1" }}>ข้อที่ <b>{currentIdx + 1}</b> / {HSK2_GRAMMAR_SENTENCES.length}</div>
        </div>
      </header>

      {status === "completed" ? (
        <div style={{ textAlign: "center", padding: "2.5rem 1.5rem", background: "rgba(30, 41, 59, 0.8)", borderRadius: "1rem", border: "1px solid rgba(129, 140, 248, 0.3)", backdropFilter: "blur(12px)" }}>
          <div style={{ fontSize: "3.5rem", marginBottom: "0.5rem" }}>🏆</div>
          <h3 style={{ color: "#818cf8", fontSize: "2rem", margin: "0 0 0.5rem 0" }}>ฝึกเรียงประโยคไวยากรณ์ครบถ้วน!</h3>
          <p style={{ color: "#cbd5e1", fontSize: "1.1rem", marginBottom: "1.5rem" }}>คะแนนรวมที่คุณได้: <b style={{ color: "#a5b4fc" }}>{score}</b> คะแนน</p>
          <div style={{ display: "flex", gap: "1rem", justifyContent: "center" }}>
            <button onClick={() => { setCurrentIdx(0); setScore(0); setStatus("idle"); }} style={{ background: "linear-gradient(135deg, #6366f1, #4f46e5)", color: "#fff", border: "none", padding: "0.75rem 1.75rem", borderRadius: "0.6rem", cursor: "pointer", fontWeight: "bold", fontSize: "1rem" }}>เล่นอีกครั้ง 🔄</button>
            <button onClick={() => setShowSaveModal(true)} style={{ background: "linear-gradient(135deg, #059669, #047857)", color: "#fff", border: "none", padding: "0.75rem 1.75rem", borderRadius: "0.6rem", cursor: "pointer", fontWeight: "bold", fontSize: "1rem" }}>บันทึกแรงค์กิ้ง 🏆</button>
            <button onClick={onExit} style={{ background: "rgba(255, 255, 255, 0.1)", color: "#f8fafc", border: "none", padding: "0.75rem 1.5rem", borderRadius: "0.6rem", cursor: "pointer" }}>← เมนูหลัก</button>
          </div>
        </div>
      ) : (
        <>
          <div style={{ background: "rgba(255, 255, 255, 0.05)", padding: "1.25rem", borderRadius: "0.85rem", border: "1px solid rgba(255, 255, 255, 0.1)", marginBottom: "1.25rem" }}>
            <div style={{ color: "#94a3b8", fontSize: "0.875rem" }}>คำแปลภาษาไทย:</div>
            <div style={{ fontSize: "1.3rem", fontWeight: "bold", color: "#38bdf8", margin: "0.4rem 0" }}>"{currentSentence.thai}"</div>
            <div style={{ fontSize: "0.8rem", color: "#cbd5e1" }}>อ้างอิงบทเรียน: {currentSentence.lesson}</div>
          </div>

          <div style={{ minHeight: "80px", background: "rgba(15, 23, 42, 0.6)", borderRadius: "0.85rem", padding: "1rem", display: "flex", flexWrap: "wrap", gap: "0.6rem", alignItems: "center", border: status === "wrong" ? "2px solid #ef4444" : status === "correct" ? "2px solid #10b981" : "2px dashed rgba(255, 255, 255, 0.2)" }}>
            {selected.length === 0 ? (
              <span style={{ color: "#64748b", fontSize: "0.95rem" }}>แตะชิปคำศัพท์ด้านล่างเพื่อสร้างประโยค...</span>
            ) : (
              selected.map((w, idx) => (
                <button
                  key={idx}
                  onClick={() => unselectWord(w, idx)}
                  style={{ background: "linear-gradient(135deg, #3b82f6, #1d4ed8)", color: "#fff", border: "none", padding: "0.6rem 1.2rem", borderRadius: "0.5rem", fontSize: "1.2rem", fontWeight: "bold", cursor: "pointer", boxShadow: "0 4px 10px rgba(59, 130, 246, 0.3)" }}
                >
                  {w}
                </button>
              ))
            )}
          </div>

          <div style={{ marginTop: "1.5rem" }}>
            <div style={{ fontSize: "0.875rem", color: "#94a3b8", marginBottom: "0.6rem" }}>คลังตัวอักษรและคำศัพท์:</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.6rem" }}>
              {pool.map((w, idx) => (
                <button
                  key={idx}
                  onClick={() => selectWord(w, idx)}
                  style={{ background: "#ffffff", color: "#0f172a", border: "none", padding: "0.6rem 1.2rem", borderRadius: "0.5rem", fontSize: "1.2rem", fontWeight: "bold", cursor: "pointer", boxShadow: "0 2px 6px rgba(0,0,0,0.15)" }}
                >
                  {w}
                </button>
              ))}
            </div>
          </div>

          {status === "wrong" && (
            <div style={{ marginTop: "1.25rem", color: "#fca5a5", background: "rgba(239, 68, 68, 0.15)", border: "1px solid rgba(239, 68, 68, 0.3)", padding: "0.85rem", borderRadius: "0.6rem", fontSize: "0.95rem" }}>
              ❌ ลำดับคำยังไม่ถูกต้อง ลองเรียงใหม่อีกครั้ง!
            </div>
          )}

          {status === "correct" && (
            <div style={{ marginTop: "1.25rem", background: "rgba(16, 185, 129, 0.15)", border: "1px solid rgba(16, 185, 129, 0.3)", padding: "1.2rem", borderRadius: "0.6rem" }}>
              <div style={{ color: "#34d399", fontWeight: "bold", fontSize: "1.2rem" }}>✅ Correct! {currentSentence.targetZh}</div>
              <div style={{ color: "#cbd5e1", fontSize: "0.95rem", marginTop: "0.3rem" }}>{currentSentence.pinyin}</div>
              <div style={{ background: "rgba(59, 130, 246, 0.2)", color: "#7dd3fc", padding: "0.6rem", borderRadius: "0.5rem", fontSize: "0.9rem", marginTop: "0.6rem" }}>
                💡 <b>คำอธิบายไวยากรณ์:</b> {currentSentence.grammarRule}
              </div>
            </div>
          )}

          <div style={{ marginTop: "1.75rem", display: "flex", justifyContent: "space-between" }}>
            <button
              onClick={() => {
                setPool([...currentSentence.words].sort(() => 0.5 - Math.random()));
                setSelected([]);
                setStatus("idle");
              }}
              style={{ background: "rgba(255, 255, 255, 0.1)", color: "#cbd5e1", border: "none", padding: "0.6rem 1.2rem", borderRadius: "0.5rem", cursor: "pointer" }}
            >
              ล้างกระดาน 🔄
            </button>

            {status === "correct" ? (
              <button onClick={nextSentence} style={{ background: "linear-gradient(135deg, #10b981, #047857)", color: "#fff", border: "none", padding: "0.75rem 1.75rem", borderRadius: "0.5rem", fontWeight: "bold", cursor: "pointer" }}>
                ข้อถัดไป ➔
              </button>
            ) : (
              <button onClick={checkAnswer} disabled={selected.length === 0} style={{ background: selected.length === 0 ? "rgba(255,255,255,0.1)" : "linear-gradient(135deg, #6366f1, #4f46e5)", color: selected.length === 0 ? "#64748b" : "#fff", border: "none", padding: "0.75rem 1.75rem", borderRadius: "0.5rem", fontWeight: "bold", cursor: "pointer" }}>
                ตรวจคำตอบ ✔️
              </button>
            )}
          </div>
        </>
      )}
    </div>
  );
}

// ============================================================================
// GAME 3: HSK2 DIALOGUE LISTENING & CLOZE QUIZ (เกมฟังและเติมคำในบทสนทนา HSK2 & HSK2-2)
// ============================================================================
const HSK2_DIALOGUE_QUIZZES = [
  {
    id: 1,
    title: "บทสนทนาวันเกิด (Birthday Dialogue)",
    context: "การมอบของขวัญวันเกิด เสี่ยวเสวี่ย (HSK2 L6)",
    dialogue: [
      { speaker: "A", text: "小雪，生日快乐！这是___给你的礼物。" },
      { speaker: "B", text: "谢谢你！里面是什么？" }
    ],
    targetBlank: "送",
    options: ["送", "看", "吃", "买"],
    pinyinFull: "Xiǎo Xuě, shēng rì kuài lè! Zhè shì sòng gěi nǐ de lǐ wù.",
    thaiFull: "เสี่ยวเสวี่ย สุขสันต์วันเกิด! นี่คือของขวัญที่มอบให้คุณ",
    explanation: "送给 (sòng gěi) หมายถึง มอบ...ให้แก่..."
  },
  {
    id: 2,
    title: "บทสนทนาแผนวันหยุดปีใหม่ (New Year Plan)",
    context: "การฉลองปีใหม่คนเดียว (HSK2 L14)",
    dialogue: [
      { speaker: "A", text: "新年你打算怎么过？" },
      { speaker: "B", text: "我打算回家，一个人过年多没___啊！" }
    ],
    targetBlank: "意思",
    options: ["意思", "高兴", "快乐", "东西"],
    pinyinFull: "Yì gè rén guò nián duō méi yì si a!",
    thaiFull: "ฉลองปีใหม่คนเดียวช่างน่าเบื่อจริงๆ!",
    explanation: "没意思 (méi yì si) หมายถึง น่าเบื่อ / ไม่สนุก"
  },
  {
    id: 3,
    title: "บทสนทนาซื้อตั๋วรถไฟ (Buying Train Ticket)",
    context: "การซื้อตั๋วและการบอกระยะทาง (HSK2 L14)",
    dialogue: [
      { speaker: "A", text: "我家___学校很近，走路十分钟就到了。" },
      { speaker: "B", text: "那太方便了！" }
    ],
    targetBlank: "离",
    options: ["离", "在", "从", "到"],
    pinyinFull: "Wǒ jiā lí xué xiào hěn jìn.",
    thaiFull: "บ้านฉันอยู่ใกล้โรงเรียนมาก",
    explanation: "离 (lí) ใช้บอกระยะห่างระหว่างจุด 2 จุด (A 离 B)"
  }
];

export function Hsk2DialogueQuizGame({ onExit }) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const quiz = HSK2_DIALOGUE_QUIZZES[currentIdx];

  const [selectedOpt, setSelectedOpt] = useState(null);
  const [score, setScore] = useState(0);
  const [isAnswered, setIsAnswered] = useState(false);
  const [showSaveModal, setShowSaveModal] = useState(false);

  const handleSelect = (opt) => {
    if (isAnswered) return;
    setSelectedOpt(opt);
    setIsAnswered(true);
    if (opt === quiz.targetBlank) {
      setScore((s) => s + 100);
      speakZh(quiz.pinyinFull);
    }
  };

  const nextQuiz = () => {
    if (currentIdx < HSK2_DIALOGUE_QUIZZES.length - 1) {
      setCurrentIdx((c) => c + 1);
      setSelectedOpt(null);
      setIsAnswered(false);
    } else {
      setIsAnswered("finished");
      setShowSaveModal(true);
    }
  };

  return (
    <div style={{
      background: "linear-gradient(135deg, #1c1917 0%, #451a03 100%)",
      color: "#f8fafc",
      padding: "2rem",
      borderRadius: "1.25rem",
      border: "1px solid rgba(255, 255, 255, 0.1)",
      boxShadow: "0 20px 40px rgba(0, 0, 0, 0.3)"
    }}>
      {showSaveModal && (
        <SaveScoreModal
          score={score}
          gameName="Dialogue Listening"
          onSaved={() => { setShowSaveModal(false); }}
          onClose={() => setShowSaveModal(false)}
        />
      )}

      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem", borderBottom: "1px solid rgba(255,255,255,0.1)", paddingBottom: "1rem" }}>
        <div>
          <span style={{ background: "linear-gradient(135deg, #ea580c, #c2410c)", color: "#fff", padding: "0.25rem 0.75rem", borderRadius: "9999px", fontSize: "0.8rem", fontWeight: "bold" }}>GAME 3 · DIALOGUE QUIZ</span>
          <h2 style={{ margin: "0.4rem 0 0 0", fontSize: "1.75rem", color: "#fdba74" }}>🎧 เกมฟังและเติมคำบทสนทนา HSK2 & HSK2-2</h2>
        </div>
        <div style={{ textAlign: "right" }}>
          <div style={{ fontSize: "1.6rem", fontWeight: "bold", color: "#f97316" }}>{score} <span style={{ fontSize: "0.9rem", color: "#cbd5e1" }}>คะแนน</span></div>
          <div style={{ fontSize: "0.85rem", color: "#fed7aa" }}>ข้อที่ <b>{currentIdx + 1}</b> / {HSK2_DIALOGUE_QUIZZES.length}</div>
        </div>
      </header>

      {isAnswered === "finished" ? (
        <div style={{ textAlign: "center", padding: "2.5rem 1.5rem", background: "rgba(44, 19, 9, 0.8)", borderRadius: "1rem", border: "1px solid rgba(249, 115, 22, 0.3)", backdropFilter: "blur(12px)" }}>
          <div style={{ fontSize: "3.5rem", marginBottom: "0.5rem" }}>🌟</div>
          <h3 style={{ color: "#fdba74", fontSize: "2rem", margin: "0 0 0.5rem 0" }}>ทดสอบบทสนทนาสำเร็จครบทุกข้อ!</h3>
          <p style={{ color: "#ffedd5", fontSize: "1.1rem", marginBottom: "1.5rem" }}>คะแนนที่คุณได้: <b style={{ color: "#f97316" }}>{score}</b> คะแนน</p>
          <div style={{ display: "flex", gap: "1rem", justifyContent: "center" }}>
            <button onClick={() => { setCurrentIdx(0); setSelectedOpt(null); setIsAnswered(false); setScore(0); }} style={{ background: "linear-gradient(135deg, #ea580c, #c2410c)", color: "#fff", border: "none", padding: "0.75rem 1.75rem", borderRadius: "0.6rem", cursor: "pointer", fontWeight: "bold", fontSize: "1rem" }}>เล่นอีกครั้ง 🔄</button>
            <button onClick={() => setShowSaveModal(true)} style={{ background: "linear-gradient(135deg, #059669, #047857)", color: "#fff", border: "none", padding: "0.75rem 1.75rem", borderRadius: "0.6rem", cursor: "pointer", fontWeight: "bold", fontSize: "1rem" }}>บันทึกแรงค์กิ้ง 🏆</button>
            <button onClick={onExit} style={{ background: "rgba(255, 255, 255, 0.1)", color: "#f8fafc", border: "none", padding: "0.75rem 1.5rem", borderRadius: "0.6rem", cursor: "pointer" }}>← เมนูหลัก</button>
          </div>
        </div>
      ) : (
        <>
          <div style={{ background: "rgba(255, 255, 255, 0.05)", padding: "1rem 1.25rem", borderRadius: "0.75rem", border: "1px solid rgba(255, 255, 255, 0.1)", marginBottom: "1.25rem" }}>
            <h4 style={{ margin: "0 0 0.3rem 0", color: "#fdba74", fontSize: "1.1rem" }}>{quiz.title}</h4>
            <p style={{ margin: 0, fontSize: "0.875rem", color: "#cbd5e1" }}>สถานการณ์: {quiz.context}</p>
          </div>

          <div style={{ background: "rgba(15, 23, 42, 0.6)", padding: "1.25rem", borderRadius: "0.85rem", border: "1px solid rgba(255, 255, 255, 0.1)" }}>
            {quiz.dialogue.map((line, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1rem" }}>
                <span style={{ width: "36px", height: "36px", borderRadius: "50%", background: i === 0 ? "#3b82f6" : "#f97316", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "bold", fontSize: "1rem", flexShrink: 0 }}>
                  {line.speaker}
                </span>
                <span style={{ fontSize: "1.3rem", color: "#f8fafc", fontWeight: "bold" }}>{line.text}</span>
                <button onClick={() => speakZh(line.text.replace("___", quiz.targetBlank))} style={{ background: "rgba(255,255,255,0.1)", border: "none", borderRadius: "50%", width: "36px", height: "36px", cursor: "pointer", fontSize: "1.2rem", display: "flex", alignItems: "center", justifyContent: "center" }} title="ฟังเสียง">🔊</button>
              </div>
            ))}
          </div>

          <div style={{ marginTop: "1.5rem" }}>
            <div style={{ fontSize: "0.95rem", color: "#fed7aa", marginBottom: "0.75rem" }}>เลือกคำศัพท์เติมในช่องว่าง ___ :</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.85rem" }}>
              {quiz.options.map((opt, i) => {
                const isSelected = selectedOpt === opt;
                const isCorrect = opt === quiz.targetBlank;
                let bg = "#ffffff";
                let color = "#0f172a";
                let borderColor = "#cbd5e1";
                if (isAnswered) {
                  if (isCorrect) { bg = "#059669"; color = "#ffffff"; borderColor = "#34d399"; }
                  else if (isSelected) { bg = "#dc2626"; color = "#ffffff"; borderColor = "#fca5a5"; }
                }
                return (
                  <button
                    key={i}
                    onClick={() => handleSelect(opt)}
                    disabled={isAnswered}
                    style={{ background: bg, color: color, border: `2px solid ${borderColor}`, padding: "1rem", borderRadius: "0.75rem", fontSize: "1.3rem", fontWeight: "bold", cursor: isAnswered ? "default" : "pointer", textAlign: "center", transition: "all 0.2s ease" }}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          </div>

          {isAnswered && (
            <div style={{ marginTop: "1.25rem", background: selectedOpt === quiz.targetBlank ? "rgba(5, 150, 105, 0.2)" : "rgba(220, 38, 38, 0.2)", padding: "1.25rem", borderRadius: "0.75rem", border: selectedOpt === quiz.targetBlank ? "1px solid #059669" : "1px solid #dc2626" }}>
              <div style={{ fontWeight: "bold", fontSize: "1.1rem", color: selectedOpt === quiz.targetBlank ? "#34d399" : "#fca5a5" }}>
                {selectedOpt === quiz.targetBlank ? "✅ ถูกต้อง!" : `❌ ยังไม่ถูกต้อง (คำตอบคือ: ${quiz.targetBlank})`}
              </div>
              <div style={{ marginTop: "0.5rem", fontSize: "1rem", color: "#f8fafc" }}><b>ประโยคเต็ม:</b> {quiz.pinyinFull}</div>
              <div style={{ fontSize: "0.9rem", color: "#cbd5e1", marginTop: "0.2rem" }}><b>คำแปล:</b> {quiz.thaiFull}</div>
              <div style={{ fontSize: "0.9rem", color: "#7dd3fc", marginTop: "0.4rem" }}>💡 {quiz.explanation}</div>
            </div>
          )}

          <div style={{ marginTop: "1.75rem", display: "flex", justifyContent: "space-between" }}>
            <button onClick={onExit} style={{ background: "transparent", color: "#cbd5e1", border: "1px solid rgba(255, 255, 255, 0.2)", padding: "0.6rem 1.2rem", borderRadius: "0.5rem", cursor: "pointer" }}>← เมนูเกม</button>
            {isAnswered && (
              <button onClick={nextQuiz} style={{ background: "linear-gradient(135deg, #ea580c, #c2410c)", color: "#fff", border: "none", padding: "0.75rem 1.75rem", borderRadius: "0.5rem", fontWeight: "bold", cursor: "pointer" }}>
                ข้อถัดไป ➔
              </button>
            )}
          </div>
        </>
      )}
    </div>
  );
}

// ============================================================================
// RANKING LEADERBOARD VIEW COMPONENT (ระบบตารางคะแนนและอันดับ)
// ============================================================================
export function Group2LeaderboardView({ onExit }) {
  const [leaderboard, setLeaderboard] = useState([]);

  useEffect(() => {
    setLeaderboard(getLeaderboard());
  }, []);

  const handleReset = () => {
    if (confirm("ต้องการรีเซ็ตตารางอันดับคะแนนกลับเป็นค่าเริ่มต้นหรือไม่?")) {
      localStorage.removeItem(LEADERBOARD_KEY);
      setLeaderboard(getLeaderboard());
    }
  };

  return (
    <div style={{ background: "#ffffff", borderRadius: "1.25rem", padding: "2rem", border: "1px solid #e2e8f0", boxShadow: "0 10px 30px rgba(0,0,0,0.06)" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem", borderBottom: "2px solid #f1f5f9", paddingBottom: "1rem" }}>
        <div>
          <span style={{ background: "linear-gradient(135deg, #d97706, #b45309)", color: "#fff", padding: "0.25rem 0.75rem", borderRadius: "9999px", fontSize: "0.8rem", fontWeight: "bold" }}>GLOBAL RANKING</span>
          <h2 style={{ margin: "0.4rem 0 0 0", color: "#0f172a", fontSize: "1.8rem" }}>🏆 ตารางอันดับคะแนนผู้เล่น HSK2 & HSK2-2</h2>
        </div>
        <div style={{ display: "flex", gap: "0.75rem" }}>
          <button onClick={handleReset} style={{ background: "#f1f5f9", color: "#64748b", border: "none", padding: "0.5rem 1rem", borderRadius: "0.5rem", cursor: "pointer", fontSize: "0.85rem" }}>รีเซ็ต 🔄</button>
          <button onClick={onExit} style={{ background: "#0f172a", color: "#fff", border: "none", padding: "0.5rem 1.25rem", borderRadius: "0.5rem", cursor: "pointer", fontWeight: "bold" }}>← กลับเมนู</button>
        </div>
      </div>

      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
          <thead>
            <tr style={{ background: "#f8fafc", borderBottom: "2px solid #e2e8f0", color: "#475569", fontSize: "0.9rem" }}>
              <th style={{ padding: "0.85rem 1rem" }}>อันดับ</th>
              <th style={{ padding: "0.85rem 1rem" }}>ชื่อผู้เล่น</th>
              <th style={{ padding: "0.85rem 1rem" }}>คะแนนรวม</th>
              <th style={{ padding: "0.85rem 1rem" }}>ยศ/ระดับแรงค์</th>
              <th style={{ padding: "0.85rem 1rem" }}>เกมที่เล่นล่าสุด</th>
              <th style={{ padding: "0.85rem 1rem" }}>วันที่</th>
            </tr>
          </thead>
          <tbody>
            {leaderboard.map((item, idx) => {
              const medal = idx === 0 ? "🥇" : idx === 1 ? "🥈" : idx === 2 ? "🥉" : `${idx + 1}`;
              const rankStyle = getRankTitle(item.score);
              return (
                <tr key={idx} style={{ borderBottom: "1px solid #f1f5f9", background: idx < 3 ? "rgba(254, 243, 199, 0.2)" : "transparent" }}>
                  <td style={{ padding: "1rem", fontWeight: "bold", fontSize: "1.2rem", textAlign: "center" }}>{medal}</td>
                  <td style={{ padding: "1rem", fontWeight: "bold", color: "#1e293b" }}>{item.name}</td>
                  <td style={{ padding: "1rem", fontWeight: "bold", color: "#d97706", fontSize: "1.15rem" }}>{item.score} pts</td>
                  <td style={{ padding: "1rem" }}>
                    <span style={{ background: rankStyle.badgeBg, color: rankStyle.color, padding: "0.3rem 0.75rem", borderRadius: "9999px", fontSize: "0.8rem", fontWeight: "bold" }}>
                      {item.rankTitle || rankStyle.title}
                    </span>
                  </td>
                  <td style={{ padding: "1rem", color: "#64748b", fontSize: "0.9rem" }}>{item.gameName}</td>
                  <td style={{ padding: "1rem", color: "#94a3b8", fontSize: "0.85rem" }}>{item.date}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ============================================================================
// LESSON INSPECTOR & VERIFICATION PANEL (ตรวจเนื้อหา 8 บท + 4 Tabs + QA Sign-off)
// ============================================================================
export function Group2VerificationPanel({ onExit }) {
  const [selectedLessonId, setSelectedLessonId] = useState("hsk2-l14");
  const [activeTab, setActiveTab] = useState("vocab");
  const [quizAnswers, setQuizAnswers] = useState({});

  const lesson = GROUP2_LESSONS_DATA[selectedLessonId];

  const handleQuizSelect = (qIdx, optIdx) => {
    setQuizAnswers((prev) => ({ ...prev, [qIdx]: optIdx }));
  };

  const calculateScore = () => {
    if (!lesson || !lesson.quiz) return { correct: 0, total: 0 };
    let correct = 0;
    lesson.quiz.forEach((q, idx) => {
      if (quizAnswers[idx] === q.answerIndex) correct += 1;
    });
    return { correct, total: lesson.quiz.length };
  };

  const scoreInfo = calculateScore();

  return (
    <div style={{ background: "#ffffff", borderRadius: "1.25rem", border: "1px solid #e2e8f0", padding: "2rem", boxShadow: "0 10px 30px rgba(0,0,0,0.06)" }}>
      <div style={{ borderBottom: "2px solid #f1f5f9", paddingBottom: "1.25rem", marginBottom: "1.5rem" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <span style={{ background: "linear-gradient(135deg, #2563eb, #1d4ed8)", color: "#fff", padding: "0.25rem 0.75rem", borderRadius: "9999px", fontSize: "0.8rem", fontWeight: "bold" }}>UNIT 2_2 VERIFICATION</span>
            <h2 style={{ margin: "0.4rem 0 0 0", color: "#0f172a", fontSize: "1.8rem" }}>📋 ตรวจสอบเนื้อหาและสถานะ Definition of Done (กลุ่มที่ 2)</h2>
          </div>
          <button onClick={onExit} style={{ background: "#f1f5f9", border: "none", padding: "0.6rem 1.2rem", borderRadius: "0.5rem", cursor: "pointer", fontWeight: "bold" }}>← กลับเมนู</button>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "1rem", marginTop: "1.25rem", background: "#f8fafc", padding: "1rem", borderRadius: "0.85rem", border: "1px solid #e2e8f0" }}>
          <div><b>👤 Content Owner:</b> จตุพล หัวนา (ปาล์ม)</div>
          <div><b>💻 Developer:</b> นภดล ชัยยา (หนึ่ง)</div>
          <div><b>✅ QA Verified:</b> ทยากร อินตานอน (เคเบิ้ล)</div>
        </div>
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "0.6rem", marginBottom: "1.5rem" }}>
        {Object.values(GROUP2_LESSONS_DATA).map((l) => (
          <button
            key={l.id}
            onClick={() => { setSelectedLessonId(l.id); setQuizAnswers({}); }}
            style={{
              padding: "0.6rem 1.1rem",
              borderRadius: "0.6rem",
              border: selectedLessonId === l.id ? "2px solid #d97706" : "1px solid #cbd5e1",
              background: selectedLessonId === l.id ? "#fffbeb" : "#ffffff",
              color: selectedLessonId === l.id ? "#b45309" : "#475569",
              fontWeight: selectedLessonId === l.id ? "bold" : "normal",
              cursor: "pointer"
            }}
          >
            {l.book_id} L{l.lesson_number}: {l.title_zh}
          </button>
        ))}
      </div>

      {lesson && (
        <div style={{ background: "#fefce8", borderRadius: "1rem", padding: "1.5rem", border: "1px solid #fef08a" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "1.25rem" }}>
            <div>
              <h3 style={{ margin: 0, color: "#713f12", fontSize: "1.4rem" }}>{lesson.book_id} บทที่ {lesson.lesson_number}: {lesson.title_zh} ({lesson.title_th})</h3>
              <div style={{ fontSize: "0.9rem", color: "#854d0e", marginTop: "0.3rem" }}>📖 อ้างอิงไฟล์: {lesson.refSource}</div>
            </div>
          </div>

          <div style={{ display: "flex", gap: "0.6rem", borderBottom: "2px solid #fef08a", marginBottom: "1.25rem" }}>
            {[
              { id: "vocab", label: `📚 Vocabulary (${lesson.vocab.length})` },
              { id: "grammar", label: `📐 Grammar (${lesson.grammar.length})` },
              { id: "dialogue", label: `💬 Dialogue (${lesson.dialogue.length})` },
              { id: "quiz", label: `❓ Quiz (${lesson.quiz.length})` }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  padding: "0.75rem 1.25rem",
                  border: "none",
                  borderBottom: activeTab === tab.id ? "3px solid #d97706" : "none",
                  background: "transparent",
                  color: activeTab === tab.id ? "#b45309" : "#a16207",
                  fontWeight: activeTab === tab.id ? "bold" : "normal",
                  cursor: "pointer",
                  fontSize: "0.95rem"
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {activeTab === "vocab" && (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: "1rem" }}>
              {lesson.vocab.map((v, i) => (
                <div key={i} style={{ background: "#ffffff", padding: "1rem", borderRadius: "0.75rem", border: "1px solid #fef08a", boxShadow: "0 2px 4px rgba(0,0,0,0.02)" }}>
                  <div style={{ fontSize: "1.4rem", fontWeight: "bold", color: "#1e293b" }}>{v.hanzi} <span style={{ fontSize: "0.95rem", color: "#64748b", fontWeight: "normal" }}>({v.pinyin})</span></div>
                  <div style={{ color: "#2563eb", fontSize: "1rem", margin: "0.3rem 0", fontWeight: "bold" }}>แปล: {v.thai}</div>
                  <div style={{ fontSize: "0.85rem", color: "#475569" }}>ตัวอย่าง: {v.example}</div>
                </div>
              ))}
            </div>
          )}

          {activeTab === "grammar" && (
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              {lesson.grammar.map((g, i) => (
                <div key={i} style={{ background: "#ffffff", padding: "1.25rem", borderRadius: "0.75rem", border: "1px solid #fef08a" }}>
                  <h4 style={{ margin: "0 0 0.4rem 0", color: "#1d4ed8", fontSize: "1.15rem" }}>{g.title}</h4>
                  <div style={{ background: "#f1f5f9", padding: "0.5rem 1rem", borderRadius: "0.5rem", fontFamily: "monospace", fontSize: "0.95rem", margin: "0.5rem 0", color: "#0f172a" }}>
                    รูปแบบ: {g.pattern}
                  </div>
                  <p style={{ margin: "0.5rem 0", fontSize: "0.95rem", color: "#334155" }}>{g.explanation}</p>
                  <div style={{ fontSize: "0.9rem", color: "#15803d", background: "#f0fdf4", padding: "0.5rem 0.75rem", borderRadius: "0.4rem", fontWeight: "bold" }}>
                    ตัวอย่าง: {g.example}
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === "dialogue" && (
            <div style={{ background: "#ffffff", padding: "1.25rem", borderRadius: "0.75rem", border: "1px solid #fef08a" }}>
              {lesson.dialogue.map((d, i) => (
                <div key={i} style={{ marginBottom: "1rem", borderBottom: i < lesson.dialogue.length - 1 ? "1px dashed #e2e8f0" : "none", paddingBottom: "0.75rem" }}>
                  <span style={{ fontWeight: "bold", color: "#d97706", marginRight: "0.6rem", fontSize: "1.1rem" }}>{d.speaker}:</span>
                  <span style={{ fontSize: "1.2rem", fontWeight: "bold", color: "#0f172a" }}>{d.zh}</span>
                  <div style={{ fontSize: "0.9rem", color: "#64748b", marginLeft: "1.75rem" }}>{d.pinyin}</div>
                  <div style={{ fontSize: "0.9rem", color: "#2563eb", marginLeft: "1.75rem" }}>{d.th}</div>
                </div>
              ))}
            </div>
          )}

          {activeTab === "quiz" && (
            <div style={{ background: "#ffffff", padding: "1.25rem", borderRadius: "0.75rem", border: "1px solid #fef08a" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.25rem" }}>
                <h4 style={{ margin: 0, fontSize: "1.2rem", color: "#0f172a" }}>แบบทดสอบประเมินผล ({scoreInfo.correct} / {scoreInfo.total} คะแนน)</h4>
              </div>
              {lesson.quiz.map((q, qIdx) => (
                <div key={qIdx} style={{ marginBottom: "1.5rem", background: "#f8fafc", padding: "1rem", borderRadius: "0.75rem", border: "1px solid #e2e8f0" }}>
                  <div style={{ fontWeight: "bold", color: "#0f172a", fontSize: "1.05rem" }}>ข้อ {qIdx + 1}: {q.question}</div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem", marginTop: "0.75rem" }}>
                    {q.options.map((opt, optIdx) => {
                      const isSel = quizAnswers[qIdx] === optIdx;
                      const isAns = optIdx === q.answerIndex;
                      let bg = "#ffffff";
                      if (quizAnswers[qIdx] !== undefined) {
                        if (isAns) bg = "#dcfce7";
                        else if (isSel) bg = "#fee2e2";
                      }
                      return (
                        <button
                          key={optIdx}
                          onClick={() => handleQuizSelect(qIdx, optIdx)}
                          style={{ background: bg, border: isSel ? "2px solid #2563eb" : "1px solid #cbd5e1", padding: "0.75rem", borderRadius: "0.5rem", cursor: "pointer", textAlign: "left", fontWeight: isSel ? "bold" : "normal" }}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                  {quizAnswers[qIdx] !== undefined && (
                    <div style={{ fontSize: "0.85rem", color: "#475569", marginTop: "0.75rem", background: "#eff6ff", padding: "0.5rem 0.75rem", borderRadius: "0.4rem" }}>
                      💡 คำอธิบาย: {q.explanation}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// ============================================================================
// CUSTOM GROUP 2 GAME HUB (RENDERED INSIDE PORTAL AT /home/games)
// ============================================================================
export function Group2CustomGameHub({ onExit }) {
  const [activeGame, setActiveGame] = useState(null);

  if (activeGame === "match") return <Hsk2MatchGame onExit={() => setActiveGame(null)} />;
  if (activeGame === "builder") return <Hsk2GrammarBuilderGame onExit={() => setActiveGame(null)} />;
  if (activeGame === "dialogue") return <Hsk2DialogueQuizGame onExit={() => setActiveGame(null)} />;
  if (activeGame === "inspector") return <Group2VerificationPanel onExit={() => setActiveGame(null)} />;
  if (activeGame === "leaderboard") return <Group2LeaderboardView onExit={() => setActiveGame(null)} />;

  return (
    <main style={{ maxWidth: "1150px", margin: "0 auto", padding: "2rem 1rem" }}>
      {/* Hero Banner */}
      <section style={{
        background: "linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #334155 100%)",
        color: "#ffffff",
        padding: "2.5rem 2rem",
        borderRadius: "1.5rem",
        marginBottom: "2rem",
        boxShadow: "0 20px 40px rgba(15, 23, 42, 0.4)",
        border: "1px solid rgba(255, 255, 255, 0.1)",
        position: "relative",
        overflow: "hidden"
      }}>
        <div style={{ position: "relative", zIndex: 2 }}>
          <div style={{ display: "flex", gap: "0.5rem", alignItems: "center", marginBottom: "0.5rem" }}>
            <span style={{ background: "linear-gradient(135deg, #fbbf24, #d97706)", color: "#78350f", padding: "0.25rem 0.75rem", borderRadius: "9999px", fontSize: "0.8rem", fontWeight: "bold", letterSpacing: "1px" }}>GROUP 02 · 家</span>
            <span style={{ background: "rgba(255,255,255,0.1)", color: "#cbd5e1", padding: "0.25rem 0.75rem", borderRadius: "9999px", fontSize: "0.8rem" }}>HSK2 & HSK2-2 LEADERBOARD</span>
          </div>
          <h1 style={{ margin: "0.4rem 0", fontSize: "2.5rem", letterSpacing: "-0.5px" }}>ศูนย์รวมเกมภาษาจีนและใบงาน HSK2</h1>
          <p style={{ margin: "0 0 1.5rem 0", color: "#94a3b8", maxWidth: "800px", fontSize: "1.1rem", lineHeight: 1.6 }}>
            รวบรวม 3 เกมฝึกทักษะภาษาจีนที่ออกแบบพิเศษสำหรับ HSK2 และ HSK2-2 พร้อมระบบเก็บคะแนนแรงค์กิ้ง (Global Leaderboard) และแผงตรวจเนื้อหา 8 บทแบบ 4 Tab สมบูรณ์แบบ
          </p>

          <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
            <button onClick={() => setActiveGame("leaderboard")} style={{ background: "linear-gradient(135deg, #fbbf24 0%, #d97706 100%)", color: "#78350f", border: "none", padding: "0.75rem 1.75rem", borderRadius: "0.75rem", fontWeight: "bold", fontSize: "1rem", cursor: "pointer", boxShadow: "0 4px 15px rgba(217, 119, 6, 0.4)", display: "flex", alignItems: "center", gap: "0.5rem" }}>
              🏆 ดูตารางแรงค์กิ้ง (Leaderboard)
            </button>
            <button onClick={() => setActiveGame("inspector")} style={{ background: "rgba(255, 255, 255, 0.1)", color: "#ffffff", border: "1px solid rgba(255,255,255,0.2)", padding: "0.75rem 1.5rem", borderRadius: "0.75rem", fontWeight: "bold", fontSize: "1rem", cursor: "pointer" }}>
              📋 ตรวจสอบใบงาน 8 บท
            </button>
          </div>
        </div>
      </section>

      {/* 4 Main Cards Grid */}
      <section style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "1.5rem" }}>
        {/* Game 1 */}
        <div style={{ background: "#ffffff", borderRadius: "1.25rem", border: "1px solid #e2e8f0", padding: "1.75rem", display: "flex", flexDirection: "column", justifyContent: "space-between", boxShadow: "0 10px 25px -5px rgba(0,0,0,0.05)", transition: "transform 0.2s ease" }}>
          <div>
            <div style={{ fontSize: "2.5rem", marginBottom: "0.5rem" }}>🧩</div>
            <span style={{ background: "#fef3c7", color: "#92400e", padding: "0.25rem 0.6rem", borderRadius: "0.4rem", fontSize: "0.75rem", fontWeight: "bold" }}>GAME 1 · MATCH</span>
            <h3 style={{ margin: "0.6rem 0 0.3rem 0", color: "#0f172a", fontSize: "1.3rem" }}>จับคู่คำศัพท์ HSK2</h3>
            <p style={{ fontSize: "0.9rem", color: "#64748b", margin: "0 0 1.25rem 0", lineHeight: 1.5 }}>จับคู่ตัวอักษรจีนกับพินอินและความหมายไทย พร้อมสะสมคะแนนทำคอมโบ</p>
          </div>
          <button onClick={() => setActiveGame("match")} style={{ background: "linear-gradient(135deg, #d97706 0%, #b45309 100%)", color: "#ffffff", border: "none", padding: "0.75rem 1.25rem", borderRadius: "0.65rem", fontWeight: "bold", cursor: "pointer", boxShadow: "0 4px 12px rgba(217, 119, 6, 0.25)" }}>
            เริ่มเล่นจับคู่ ➔
          </button>
        </div>

        {/* Game 2 */}
        <div style={{ background: "#ffffff", borderRadius: "1.25rem", border: "1px solid #e2e8f0", padding: "1.75rem", display: "flex", flexDirection: "column", justifyContent: "space-between", boxShadow: "0 10px 25px -5px rgba(0,0,0,0.05)", transition: "transform 0.2s ease" }}>
          <div>
            <div style={{ fontSize: "2.5rem", marginBottom: "0.5rem" }}>🏗️</div>
            <span style={{ background: "#e0e7ff", color: "#3730a3", padding: "0.25rem 0.6rem", borderRadius: "0.4rem", fontSize: "0.75rem", fontWeight: "bold" }}>GAME 2 · GRAMMAR</span>
            <h3 style={{ margin: "0.6rem 0 0.3rem 0", color: "#0f172a", fontSize: "1.3rem" }}>เรียงประโยคไวยากรณ์</h3>
            <p style={{ fontSize: "0.9rem", color: "#64748b", margin: "0 0 1.25rem 0", lineHeight: 1.5 }}>ฝึกเรียงโครงสร้างไวยากรณ์ HSK2 (比, 离...远, 多...啊, 送给, 应该) พร้อมเสียงพูด</p>
          </div>
          <button onClick={() => setActiveGame("builder")} style={{ background: "linear-gradient(135deg, #4f46e5 0%, #3730a3 100%)", color: "#ffffff", border: "none", padding: "0.75rem 1.25rem", borderRadius: "0.65rem", fontWeight: "bold", cursor: "pointer", boxShadow: "0 4px 12px rgba(79, 70, 229, 0.25)" }}>
            เริ่มเล่นเรียงประโยค ➔
          </button>
        </div>

        {/* Game 3 */}
        <div style={{ background: "#ffffff", borderRadius: "1.25rem", border: "1px solid #e2e8f0", padding: "1.75rem", display: "flex", flexDirection: "column", justifyContent: "space-between", boxShadow: "0 10px 25px -5px rgba(0,0,0,0.05)", transition: "transform 0.2s ease" }}>
          <div>
            <div style={{ fontSize: "2.5rem", marginBottom: "0.5rem" }}>🎧</div>
            <span style={{ background: "#ffedd5", color: "#9a3412", padding: "0.25rem 0.6rem", borderRadius: "0.4rem", fontSize: "0.75rem", fontWeight: "bold" }}>GAME 3 · LISTENING</span>
            <h3 style={{ margin: "0.6rem 0 0.3rem 0", color: "#0f172a", fontSize: "1.3rem" }}>ฟัง & เติมคำบทสนทนา</h3>
            <p style={{ fontSize: "0.9rem", color: "#64748b", margin: "0 0 1.25rem 0", lineHeight: 1.5 }}>ฟังเสียงตัวละครในสถานการณ์จริงชีวิตประจำวัน แล้วเติมคำในช่องว่างให้ถูกต้อง</p>
          </div>
          <button onClick={() => setActiveGame("dialogue")} style={{ background: "linear-gradient(135deg, #ea580c 0%, #c2410c 100%)", color: "#ffffff", border: "none", padding: "0.75rem 1.25rem", borderRadius: "0.65rem", fontWeight: "bold", cursor: "pointer", boxShadow: "0 4px 12px rgba(234, 88, 12, 0.25)" }}>
            เริ่มเล่นเกมฟังเสียง ➔
          </button>
        </div>

        {/* Leaderboard Card */}
        <div style={{ background: "#ffffff", borderRadius: "1.25rem", border: "1px solid #cbd5e1", padding: "1.75rem", display: "flex", flexDirection: "column", justifyContent: "space-between", boxShadow: "0 10px 25px -5px rgba(0,0,0,0.05)", transition: "transform 0.2s ease" }}>
          <div>
            <div style={{ fontSize: "2.5rem", marginBottom: "0.5rem" }}>🏆</div>
            <span style={{ background: "#fef3c7", color: "#92400e", padding: "0.25rem 0.6rem", borderRadius: "0.4rem", fontSize: "0.75rem", fontWeight: "bold" }}>LEADERBOARD</span>
            <h3 style={{ margin: "0.6rem 0 0.3rem 0", color: "#0f172a", fontSize: "1.3rem" }}>อันดับแรงค์กิ้งผู้เล่น</h3>
            <p style={{ fontSize: "0.9rem", color: "#64748b", margin: "0 0 1.25rem 0", lineHeight: 1.5 }}>ตรวจสอบอันดับ ยศ Master/Gold/Silver และคะแนนสะสมสูงสุดของผู้เล่นทุกคน</p>
          </div>
          <button onClick={() => setActiveGame("leaderboard")} style={{ background: "linear-gradient(135deg, #0f172a 0%, #334155 100%)", color: "#ffffff", border: "none", padding: "0.75rem 1.25rem", borderRadius: "0.65rem", fontWeight: "bold", cursor: "pointer", boxShadow: "0 4px 12px rgba(15, 23, 42, 0.25)" }}>
            ดูอันดับตารางคะแนน ➔
          </button>
        </div>
      </section>

      <footer style={{ marginTop: "2.5rem", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <button onClick={onExit} style={{ background: "#ffffff", border: "1px solid #cbd5e1", color: "#475569", padding: "0.75rem 1.5rem", borderRadius: "0.65rem", cursor: "pointer", fontWeight: "bold" }}>
          ← กลับสู่พอร์ทัลหลัก กลุ่ม 2
        </button>
      </footer>
    </main>
  );
}

// ============================================================================
// MAIN ENTRY POINT: Group2App
// ============================================================================
export function Group2App() {
  return (
    <GroupPortalApp
      groupId={surfaceConfig.groupId}
      config={surfaceConfig}
      gameHub={<Group2CustomGameHub />}
    />
  );
}

export default Group2App;
