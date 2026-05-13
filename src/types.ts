export interface KnowledgeFile {
  id: string;
  name: string;
  type: string;
  status: 'pending' | 'processing' | 'indexed' | 'error';
  chunkCount?: number;
  userId: string;
  createdAt: any;
}

export interface KnowledgeChunk {
  id: string;
  fileId: string;
  content: string;
  index: number;
}

export interface Resume {
  id: string;
  userId: string;
  content: string;
  analysis?: {
    summary: string;
    skills: string[];
    experience: string[];
  };
  regeneration?: string;
  status: string;
  createdAt: any;
}

export interface JobDescription {
  id: string;
  title: string;
  content: string;
  matchScore?: number;
  matchReport?: string;
  userId: string;
}

export interface InterviewSession {
  id: string;
  title: string;
  questions: string[];
  answers: Record<number, string>;
  report?: string;
  missingSkills?: string[];
  status: 'draft' | 'ongoing' | 'completed';
  userId: string;
}

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  tags: string[];
}
