import { useEffect, useState } from "react";
import { apiService } from "../services/api.service.js";

export function useLesson(lessonId) {
  const [lesson, setLesson] = useState(null);
  const [loading, setLoading] = useState(Boolean(lessonId));
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!lessonId) return;
    let isMounted = true;
    setLoading(true);
    setError(null);

    apiService
      .getLessonDetail(lessonId)
      .then((data) => {
        if (isMounted) {
          setLesson(data);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (isMounted) {
          setError(err.message);
          setLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, [lessonId]);

  return { lesson, loading, error };
}

export default useLesson;
