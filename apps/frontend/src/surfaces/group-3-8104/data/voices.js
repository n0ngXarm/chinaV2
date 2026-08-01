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
};


export function dialogueVoicePath(sceneId, lineIndex) {
  return group3AssetPath(`/assets/group3/voices/${sceneId}-${String(lineIndex + 1).padStart(2, "0")}.mp3`);
}
