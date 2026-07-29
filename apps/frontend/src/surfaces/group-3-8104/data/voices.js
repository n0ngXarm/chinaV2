import { group3AssetPath } from "../config.js";

export const GROUP3_VOICE_PROFILES = {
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
