# Security Specification — Đấu Trường Văn Học

## 1. Data Invariants
1. **Identity Ownership**: A `UserProfile` at `/users/{userId}` can only be created or updated by an email-verified authenticated user whose `request.auth.uid == userId` and `incoming.uid == request.auth.uid`.
2. **Privilege Isolation**: A standard student cannot create a `UserProfile` with `role == 'teacher'` or elevate `role` from `'student'` to `'teacher'` on update. Only verified teacher accounts (`email_verified == true` and verified domain/admin registry) may hold `role == 'teacher'`.
3. **Immutable Attempt Audit Trail**: Every `QuizAttempt` in `/quizAttempts/{attemptId}` is append-only (`allow update: if false`). Students cannot modify scores, timestamps, or counts after submission.
4. **Strict PII & Query Isolation**: `UserProfile` and `QuizAttempt` documents contain PII (`email`, `fullName`, `className`). Blanket `allow read` or `allow list: if isSignedIn()` is forbidden; students can only query/read records matching their own `uid` or verified `email`. Only verified teachers can list all `QuizAttempt` records.
5. **Temporal Integrity**: `updatedAt` and `completedAt` must equal `request.time` (server timestamp).
6. **Bounded Payloads**: All strings enforce `.size()` upper bounds, document IDs match `^[a-zA-Z0-9_\-]+$` (`<= 128` chars), and arrays (`conqueredQuestionIds`, `wrongQuestionIds`, `correctQuestionIds`) are bounded to `<= 200` elements with first-element string validation.

## 2. The "Dirty Dozen" Payloads (Expected: PERMISSION_DENIED)
1. **Unauthenticated Read**: Read `/quizAttempts/attempt_1` with `auth == null`.
2. **Unauthenticated Write**: Create `/quizAttempts/attempt_1` with `auth == null`.
3. **Self-Assigned Teacher Role**: Student (`student@gmail.com`) creates `/users/{uid}` with `role: "teacher"`.
4. **Role Escalation Update**: Student updates `/users/{uid}` changing `role` from `"student"` to `"teacher"`.
5. **Ghost / Shadow Field Injection**: Student creates `/quizAttempts/attempt_1` with an extra field `isAdminVerified: true`.
6. **Cross-User PII Read**: Student A (`uid_a`) tries `get(/users/uid_b)` or `get(/quizAttempts/attempt_of_b)`.
7. **Blanket List Scraping**: Student A runs `list(/quizAttempts)` without filtering by own `uid` / `email`.
8. **Score Tampering (Update)**: Student updates existing `/quizAttempts/attempt_1` to change `score` from `6.0` to `10.0`.
9. **Identity Spoofing on Attempt**: Student A creates `/quizAttempts/attempt_1` with `uid: "uid_b"`.
10. **Client Timestamp Forgery**: Student creates `/quizAttempts/attempt_1` with a forged past `completedAt` instead of `request.time`.
11. **Oversized ID Poisoning**: Write to `/quizAttempts/${"a".repeat(200)}` or ID with illegal characters `../admin`.
12. **Unbounded Array / Resource Exhaustion**: Create `/users/{uid}` with `conqueredQuestionIds` containing 250 items or invalid non-string item `[123]`.
