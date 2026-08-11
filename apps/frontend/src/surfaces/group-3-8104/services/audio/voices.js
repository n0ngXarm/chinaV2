import { group3LessonAssetPath } from "../../app/config.js";
import voiceCast from "./voice-cast.json" with { type: "json" };

export const GROUP3_VOICE_PROFILES = Object.freeze(voiceCast.profiles);
export const GROUP3_VOICE_CAST_VERSION = voiceCast.version;
export const GROUP3_PERSONA_COUNT = voiceCast.personaCount;

export function dialogueVoicePath(lesson, sceneIndex, lineIndex) {
  const scene = String(Number(sceneIndex) + 1).padStart(2, "0");
  const line = String(Number(lineIndex) + 1).padStart(2, "0");
  return group3LessonAssetPath(lesson, `audio/scene-${scene}/line-${line}.mp3`);
}
