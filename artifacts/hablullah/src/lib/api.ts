const API_BASE = import.meta.env.VITE_API_URL ?? "/api-server/api";

async function apiFetch<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { "Content-Type": "application/json", ...options?.headers },
    ...options,
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: "Request failed" }));
    throw new Error(err.error ?? "Request failed");
  }
  return res.json();
}

// ─── Quran ────────────────────────────────────────────────────────────────────
export const quranApi = {
  getSurahs: (q?: string) =>
    apiFetch<{ surahs: any[] }>(`/surahs${q ? `?q=${encodeURIComponent(q)}` : ""}`),
  getSurah: (number: number) =>
    apiFetch<{ surah: any; verses: any[] }>(`/surahs/${number}`),
};

// ─── Hadiths ──────────────────────────────────────────────────────────────────
export const hadithsApi = {
  getHadiths: (params?: { q?: string; collection?: string; topic?: string; limit?: number; offset?: number }) => {
    const qs = new URLSearchParams();
    if (params?.q) qs.set("q", params.q);
    if (params?.collection) qs.set("collection", params.collection);
    if (params?.topic) qs.set("topic", params.topic);
    if (params?.limit) qs.set("limit", String(params.limit));
    if (params?.offset) qs.set("offset", String(params.offset));
    return apiFetch<{ hadiths: any[] }>(`/hadiths?${qs}`);
  },
  getHadith: (id: number) => apiFetch<{ hadith: any }>(`/hadiths/${id}`),
};

// ─── Duas ─────────────────────────────────────────────────────────────────────
export const duasApi = {
  getDuas: (params?: { q?: string; category?: string }) => {
    const qs = new URLSearchParams();
    if (params?.q) qs.set("q", params.q);
    if (params?.category) qs.set("category", params.category);
    return apiFetch<{ duas: any[] }>(`/duas?${qs}`);
  },
  getDua: (id: number) => apiFetch<{ dua: any }>(`/duas/${id}`),
};

// ─── Events ───────────────────────────────────────────────────────────────────
export const eventsApi = {
  getEvents: () => apiFetch<{ events: any[] }>("/events"),
  getEvent: (id: number) => apiFetch<{ event: any }>(`/events/${id}`),
  registerForEvent: (id: number, data: { name: string; email: string }) =>
    apiFetch<{ registration: any; message?: string }>(`/events/${id}/register`, {
      method: "POST",
      body: JSON.stringify(data),
    }),
};

// ─── Donations ────────────────────────────────────────────────────────────────
export const donationsApi = {
  donate: (data: { name: string; email: string; amount: string; frequency: "one_time" | "monthly"; message?: string }) =>
    apiFetch<{ donation: any; message: string }>("/donations", {
      method: "POST",
      body: JSON.stringify(data),
    }),
  getStats: () => apiFetch<{ totalDonations: number; totalAmount: string }>("/donations/stats"),
};

// ─── Auth ─────────────────────────────────────────────────────────────────────
export const authApi = {
  register: (data: { name: string; email: string; password: string }) =>
    apiFetch<{ user: any }>("/auth/register", { method: "POST", body: JSON.stringify(data) }),
  login: (data: { email: string; password: string }) =>
    apiFetch<{ user: any }>("/auth/login", { method: "POST", body: JSON.stringify(data) }),
};
