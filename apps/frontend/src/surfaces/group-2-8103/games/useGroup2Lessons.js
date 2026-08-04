import { useEffect, useState } from "react";

import { request } from "../../../shared/features/group-portal/group.api.js";
import { groupVocabByLevel } from "./gameData.js";

const LESSON_IDS = [
  "hsk1-l4",
  "hsk1-l5",
  "hsk1-l8",
  "hsk2-l6",
  "hsk2-l14",
  "hsk3-l3",
  "hsk3-l13",
  "hsk3-l18",
];

async function loadLessons() {
  const group = await request("/api/groups/group-2");
  const ids = (group.lessons || []).map((lesson) => lesson.id);
  const fallbackIds = ids.length ? ids : LESSON_IDS;

  const lessons = [];
  for (let i = 0; i < fallbackIds.length; i += 2) {
    const batch = fallbackIds.slice(i, i + 2);
    const results = await Promise.all(
      batch.map(async (id) => {
        try {
          const lesson = await request(`/api/lessons/${id}`);
          return lesson && lesson.vocabulary ? lesson : null;
        } catch {
          return null;
        }
      }),
    );
    lessons.push(...results.filter(Boolean));
  }
  return lessons;
}

export function useGroup2Lessons() {
  const [state, setState] = useState({ status: "loading", lessons: [], byLevel: {}, error: "" });

  const reload = () => {
    setState({ status: "loading", lessons: [], byLevel: {}, error: "" });
    loadLessons()
      .then((lessons) => {
        setState({ status: "ready", lessons, byLevel: groupVocabByLevel(lessons), error: "" });
      })
      .catch((error) => {
        setState({ status: "error", lessons: [], byLevel: {}, error: error.message || "โหลดข้อมูลไม่สำเร็จ" });
      });
  };

  useEffect(() => {
    reload();
  }, []);

  return { ...state, reload };
}
