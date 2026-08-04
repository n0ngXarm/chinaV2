import { group3AssetPath } from "../config.js";

export const GROUP3_VOICE_PROFILES = {
  teacherWang: {
    label: "Xiaoyi",
    character: "王一飞",
    fallbackRate: 0.78,
    fallbackPitch: 0.96,
    browserHints: ["xiaoyi", "huihui", "female"],
  },
  bai: {
    label: "Xiaomeng",
    character: "白家月",
    fallbackRate: 0.82,
    fallbackPitch: 1.16,
    browserHints: ["xiaomeng", "xiaoxiao", "female"],
  },
  cafeServer: {
    label: "Xiaohan",
    character: "咖啡馆服务员",
    fallbackRate: 0.88,
    fallbackPitch: 1.03,
    browserHints: ["xiaohan", "xiaoyi", "female"],
  },
  restaurantServer: {
    label: "Yunyang",
    character: "餐馆服务员",
    fallbackRate: 0.76,
    fallbackPitch: 0.82,
    browserHints: ["yunyang", "yunxi", "male"],
  },
  wang: {
    label: "Xiaoxiao",
    character: "王一雪",
    fallbackRate: 0.76,
    fallbackPitch: 1.12,
    browserHints: ["xiaoxiao", "ting-ting", "mei-jia", "female"],
  },
  shopAssistant: {
    label: "Xiaoyi",
    character: "售货员",
    fallbackRate: 0.86,
    fallbackPitch: 0.94,
    browserHints: ["xiaoyi", "huihui", "female"],
  },
  fruitVendor: {
    label: "Yunyang",
    character: "水果售货员",
    fallbackRate: 0.73,
    fallbackPitch: 0.78,
    browserHints: ["yunyang", "kangkang", "male"],
  },
  liu: {
    label: "Yunxi",
    character: "刘明",
    fallbackRate: 0.82,
    fallbackPitch: 0.9,
    browserHints: ["yunxi", "yun", "male"],
  },
  yang: {
    label: "Yunyang",
    character: "杨同乐",
    fallbackRate: 0.8,
    fallbackPitch: 0.88,
    browserHints: ["yunyang", "yunjian", "male"],
  },
  annie: {
    label: "Xiaoyan",
    character: "安妮",
    fallbackRate: 0.82,
    fallbackPitch: 1.18,
    browserHints: ["xiaoyan", "xiaoxiao", "female"],
  },
  bikeShop: {
    label: "Yunyang",
    character: "自行车店老板",
    fallbackRate: 0.78,
    fallbackPitch: 0.84,
    browserHints: ["yunyang", "kangkang", "male"],
  },
  chen: {
    label: "Yunjian",
    character: "陈天中",
    fallbackRate: 0.76,
    fallbackPitch: 0.86,
    browserHints: ["yunjian", "yunyang", "male"],
  },
  liWen: {
    label: "Yunhao",
    character: "李文",
    fallbackRate: 0.84,
    fallbackPitch: 1.06,
    browserHints: ["yunhao", "yunxi", "male"],
  },
  liuXiaoxue: {
    label: "Xiaomeng",
    character: "刘小雪",
    fallbackRate: 0.82,
    fallbackPitch: 1.14,
    browserHints: ["xiaomeng", "xiaoxiao", "female"],
  },
  liuXiaoming: {
    label: "Xiaoxiao",
    character: "刘小明",
    fallbackRate: 0.85,
    fallbackPitch: 1.22,
    browserHints: ["xiaoxiao", "xiaomeng", "female"],
  },
  hu: {
    label: "Yunyang",
    character: "胡医生",
    fallbackRate: 0.74,
    fallbackPitch: 0.8,
    browserHints: ["yunyang", "yunxi", "male"],
  },
  yifei: {
    label: "Yunjian",
    character: "王一飞",
    fallbackRate: 0.8,
    fallbackPitch: 0.92,
    browserHints: ["yunjian", "yunyang", "male"],
  },
  shopServer: {
    label: "Xiaohan",
    character: "服务员",
    fallbackRate: 0.84,
    fallbackPitch: 0.98,
    browserHints: ["xiaohan", "xiaoyi", "female"],
  },
};


export function dialogueVoicePath(sceneId, lineIndex) {
  return group3AssetPath(`/assets/group3/voices/${sceneId}-${String(lineIndex + 1).padStart(2, "0")}.mp3`);
}
