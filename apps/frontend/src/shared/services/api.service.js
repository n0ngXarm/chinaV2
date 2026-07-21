const API_BASE = (import.meta.env.VITE_API_URL ?? "").replace(/\/$/, "");

async function fetchJson(endpoint, options = {}) {
  const response = await fetch(`${API_BASE}${endpoint}`, {
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
    ...options,
  });

  if (!response.ok) {
    const errorBody = await response.json().catch(() => ({}));
    throw new Error(errorBody.error || `HTTP ${response.status}`);
  }

  return response.json();
}

export const apiService = {
  getHealth: () => fetchJson("/health"),
  getBooks: () => fetchJson("/api/books"),
  getGroups: () => fetchJson("/api/groups"),
  getGroupDetail: (groupId) => fetchJson(`/api/groups/${groupId}`),
  getLessons: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return fetchJson(`/api/lessons${query ? `?${query}` : ""}`);
  },
  getLessonDetail: (lessonId) => fetchJson(`/api/lessons/${lessonId}`),
  getLessonVocab: (lessonId) => fetchJson(`/api/lessons/${lessonId}/vocabulary`),
  getLessonGrammar: (lessonId) => fetchJson(`/api/lessons/${lessonId}/grammar`),
  getLessonDialogues: (lessonId) => fetchJson(`/api/lessons/${lessonId}/dialogues`),
  getLessonQuiz: (lessonId) => fetchJson(`/api/lessons/${lessonId}/quiz`),
  submitQuiz: (lessonId, answers) =>
    fetchJson("/api/quiz/submit", {
      method: "POST",
      body: JSON.stringify({ lessonId, answers }),
    }),
  getDashboard: () => fetchJson("/api/dashboard"),
  getTasks: () => fetchJson("/api/tasks"),
};

export default apiService;
