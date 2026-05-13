const API_BASE = "/api";

export interface User {
  id: string;
  email: string;
  displayName: string;
}

class API {
  private token: string | null = localStorage.getItem("nexus_token");

  setToken(token: string | null) {
    this.token = token;
    if (token) {
      localStorage.setItem("nexus_token", token);
    } else {
      localStorage.removeItem("nexus_token");
    }
  }

  getToken() {
    return this.token;
  }

  async request(path: string, options: RequestInit = {}) {
    const headers = new Headers(options.headers || {});
    if (this.token) {
      headers.set("Authorization", `Bearer ${this.token}`);
    }
    if (!(options.body instanceof FormData)) {
      headers.set("Content-Type", "application/json");
    }

    const res = await fetch(`${API_BASE}${path}`, {
      ...options,
      headers,
    });

    if (!res.ok) {
      const error = await res.json().catch(() => ({ error: "Unknown error" }));
      throw new Error(error.error || "Request failed");
    }

    return res.json();
  }

  // Auth
  async login(credentials: any) {
    const { token, user } = await this.request("/auth/login", {
      method: "POST",
      body: JSON.stringify(credentials),
    });
    this.setToken(token);
    return user;
  }

  async signup(data: any) {
    const { token, user } = await this.request("/auth/signup", {
      method: "POST",
      body: JSON.stringify(data),
    });
    this.setToken(token);
    return user;
  }

  async getMe() {
    if (!this.token) return null;
    return this.request("/auth/me");
  }

  logout() {
    this.setToken(null);
  }

  // Knowledge
  async getKnowledgeFiles() {
    return this.request("/knowledge");
  }

  async addKnowledgeFile(data: any) {
    return this.request("/knowledge", {
      method: "POST",
      body: JSON.stringify(data),
    });
  }

  async deleteKnowledgeFile(id: string) {
    return this.request(`/knowledge/${id}`, {
      method: "DELETE",
    });
  }

  // Resumes
  async getResumes() {
    return this.request("/resumes");
  }

  async addResume(data: any) {
    return this.request("/resumes", {
      method: "POST",
      body: JSON.stringify(data),
    });
  }

  // JD Matcher
  async getJDs() {
    return this.request("/jds");
  }

  async addJD(data: any) {
    return this.request("/jds", {
      method: "POST",
      body: JSON.stringify(data),
    });
  }

  // Interviews
  async getInterviews() {
    return this.request("/interviews");
  }

  async addInterview(data: any) {
    return this.request("/interviews", {
      method: "POST",
      body: JSON.stringify(data),
    });
  }

  // Questions
  async getQuestions() {
    return this.request("/questions");
  }

  async addQuestion(data: any) {
    return this.request("/questions", {
      method: "POST",
      body: JSON.stringify(data),
    });
  }

  // Stats
  async getStats() {
    return this.request("/stats");
  }

  // Profile
  async updateProfile(data: any) {
    return this.request("/auth/profile", {
      method: "PUT",
      body: JSON.stringify(data),
    });
  }
}

export const api = new API();
