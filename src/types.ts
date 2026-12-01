export type UserRole = 'student' | 'teacher';

export interface UserProfile {
  uid: string;
  fullName: string;
  email: string;
  authEmail?: string;
  className: string;
  teacherName: string;
  role: UserRole;
  coins: number;
  streakDays: number;
  lastStudyDate: string;
  conqueredQuestionIds: string[];
  wrongQuestionIds: string[];
  updatedAt?: unknown;
}

export interface TopicSummary {
  id: string;
  code: string;
  title: string;
  authorOrSource: string;
  genre: string;
  summary: string;
  keywords: string[];
  accentColor: 'orange' | 'blue' | 'green';
}

export interface QuestionItem {
  id: string;
  topicId: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
  hint: string;
}

export type QuizMode = 'topic' | 'arena_50' | 'wrong_review';

export interface WrongQuestionRecord {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  selectedIndex: number | null;
  selectedText: string;
  correctText: string;
  explanation: string;
  wrongAtIso: string;
  sourceLabel: string;
  sourceType: 'kien_thuc' | 'chuyen_de';
}

export interface QuizAttempt {
  id: string;
  uid: string;
  fullName: string;
  email: string;
  className: string;
  teacherName: string;
  examId: string;
  examTitle: string;
  mode: QuizMode;
  completedAtIso: string;
  durationSeconds: number;
  duration: string;
  correctCount: number;
  wrongCount: number;
  totalQuestions: number;
  score: number;
  accuracy: number;
  wrongQuestionIds: string[];
  correctQuestionIds: string[];
}

export type AppTab =
  | 'home'
  | 'topics'
  | 'special_topics'
  | 'arena'
  | 'wrong_review'
  | 'history'
  | 'admin';
