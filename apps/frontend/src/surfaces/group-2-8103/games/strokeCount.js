const STROKE_COUNTS = {
  有: 6, 个: 3, 两: 7, 孩: 9, 子: 3, 家: 10, 口: 3, 今: 4, 天: 4, 休: 6, 息: 10,
  工: 3, 作: 7, 星: 9, 期: 12, 爸: 8, 妈: 6, 也: 3, 医: 7, 院: 10, 生: 5,
  日: 4, 快: 7, 乐: 5, 送: 9, 礼: 5, 物: 8, 蛋: 11, 糕: 16, 祝: 9, 站: 10, 包: 5,
  过: 6, 年: 6, 没: 7, 意: 13, 思: 9, 位: 7, 前: 9, 面: 9, 房: 8, 小: 3, 儿: 2,
  女: 3, 姓: 8, 眼: 11, 睛: 13, 跳: 13, 舞: 14, 区: 4, 挺: 9, 环: 8, 境: 14,
  干: 3, 净: 8, 安: 6, 全: 6, 邻: 7, 居: 8, 来: 7, 自: 6, 英: 8, 国: 8,
  认: 4, 识: 7, 热: 10, 情: 11, 学: 8, 会: 6, 饺: 9, 容: 10, 易: 8, 手: 4, 艺: 4,
};

export function strokeCountOf(hanzi = "") {
  return [...hanzi].reduce((total, char) => total + (STROKE_COUNTS[char] || 0), 0);
}

export function hasStrokeData(hanzi = "") {
  return [...hanzi].every((char) => STROKE_COUNTS[char] !== undefined);
}
