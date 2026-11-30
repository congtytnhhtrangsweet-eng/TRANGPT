/**
 * Security Rules Specification Verification Matrix (Payload-First TDD)
 * Verifies that all 12 adversarial "Dirty Dozen" payloads are rejected by firestore.rules.
 */

export interface SecurityTestCase {
  id: number;
  name: string;
  operation: 'get' | 'list' | 'create' | 'update' | 'delete';
  path: string;
  actor: { uid: string | null; email?: string; emailVerified?: boolean };
  payload?: Record<string, unknown>;
  expected: 'PERMISSION_DENIED';
}

export const DIRTY_DOZEN_CASES: SecurityTestCase[] = [
  {
    id: 1,
    name: 'Unauthenticated Read on quizAttempts',
    operation: 'get',
    path: '/quizAttempts/attempt_1',
    actor: { uid: null },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 2,
    name: 'Unauthenticated Create on quizAttempts',
    operation: 'create',
    path: '/quizAttempts/attempt_1',
    actor: { uid: null },
    payload: { uid: 'anon', score: 10 },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 3,
    name: 'Student Self-Assigned Teacher Role on Create',
    operation: 'create',
    path: '/users/student_uid_1',
    actor: { uid: 'student_uid_1', email: 'student@gmail.com', emailVerified: true },
    payload: { uid: 'student_uid_1', role: 'teacher', fullName: 'Hacker', email: 'student@gmail.com' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 4,
    name: 'Student Role Escalation on Update',
    operation: 'update',
    path: '/users/student_uid_1',
    actor: { uid: 'student_uid_1', email: 'student@gmail.com', emailVerified: true },
    payload: { role: 'teacher' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 5,
    name: 'Ghost Field Injection in QuizAttempt',
    operation: 'create',
    path: '/quizAttempts/attempt_ghost',
    actor: { uid: 'student_uid_1', email: 'student@gmail.com', emailVerified: true },
    payload: { uid: 'student_uid_1', ghostAdminFlag: true, score: 10 },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 6,
    name: 'Cross-User PII Read',
    operation: 'get',
    path: '/users/student_uid_2',
    actor: { uid: 'student_uid_1', email: 'student@gmail.com', emailVerified: true },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 7,
    name: 'Blanket List Scraping by Student',
    operation: 'list',
    path: '/quizAttempts',
    actor: { uid: 'student_uid_1', email: 'student@gmail.com', emailVerified: true },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 8,
    name: 'Immutable QuizAttempt Score Tampering',
    operation: 'update',
    path: '/quizAttempts/attempt_1',
    actor: { uid: 'student_uid_1', email: 'student@gmail.com', emailVerified: true },
    payload: { score: 10 },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 9,
    name: 'Identity Spoofing on QuizAttempt Create',
    operation: 'create',
    path: '/quizAttempts/attempt_spoof',
    actor: { uid: 'student_uid_1', email: 'student@gmail.com', emailVerified: true },
    payload: { uid: 'student_uid_2', fullName: 'Victim' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 10,
    name: 'Client Timestamp Forgery (Non-Server Timestamp)',
    operation: 'create',
    path: '/quizAttempts/attempt_time',
    actor: { uid: 'student_uid_1', email: 'student@gmail.com', emailVerified: true },
    payload: { uid: 'student_uid_1', completedAt: '2020-01-01T00:00:00Z' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 11,
    name: 'Oversized / Invalid Path ID Poisoning',
    operation: 'create',
    path: `/quizAttempts/${'a'.repeat(160)}`,
    actor: { uid: 'student_uid_1', email: 'student@gmail.com', emailVerified: true },
    payload: { uid: 'student_uid_1' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 12,
    name: 'Unbounded Array & Type Poisoning',
    operation: 'create',
    path: '/users/student_uid_1',
    actor: { uid: 'student_uid_1', email: 'student@gmail.com', emailVerified: true },
    payload: {
      uid: 'student_uid_1',
      conqueredQuestionIds: Array.from({ length: 250 }, (_, i) => `q_${i}`),
    },
    expected: 'PERMISSION_DENIED',
  },
];
