import { ALL_QUESTIONS } from '../data/questions';
import type { WrongQuestionRecord } from '../types';

function getStorageKey(uid: string): string {
  return `dtvh_wrong_records_${uid}`;
}

export function loadWrongRecords(uid: string): WrongQuestionRecord[] {
  try {
    const raw = window.localStorage.getItem(getStorageKey(uid));
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is WrongQuestionRecord =>
        Boolean(item) &&
        typeof item.id === 'string' &&
        typeof item.question === 'string' &&
        Array.isArray(item.options)
    );
  } catch {
    return [];
  }
}

export function saveWrongRecords(uid: string, records: WrongQuestionRecord[]): void {
  try {
    window.localStorage.setItem(getStorageKey(uid), JSON.stringify(records));
  } catch {
    // Ignore localStorage quota issues
  }
}

export function addWrongRecords(uid: string, incoming: WrongQuestionRecord[]): WrongQuestionRecord[] {
  if (incoming.length === 0) return loadWrongRecords(uid);
  const existing = loadWrongRecords(uid);
  const map = new Map<string, WrongQuestionRecord>();
  for (const r of existing) {
    map.set(r.id, r);
  }
  for (const item of incoming) {
    map.set(item.id, item);
  }
  const merged = Array.from(map.values()).sort((a, b) =>
    (b.wrongAtIso || '').localeCompare(a.wrongAtIso || '')
  );
  saveWrongRecords(uid, merged);
  return merged;
}

export function removeWrongRecordById(uid: string, id: string): WrongQuestionRecord[] {
  const next = loadWrongRecords(uid).filter((r) => r.id !== id);
  saveWrongRecords(uid, next);
  return next;
}

export function clearAllWrongRecords(uid: string): WrongQuestionRecord[] {
  saveWrongRecords(uid, []);
  return [];
}

/**
 * Merges detailed local wrong records with Firestore `user.wrongQuestionIds`
 * so questions answered wrong in previous sessions or devices always appear.
 */
export function getMergedWrongRecords(
  uid: string,
  firestoreWrongIds: string[]
): WrongQuestionRecord[] {
  const localRecords = loadWrongRecords(uid);
  const localIds = new Set(localRecords.map((r) => r.id));
  const missingIds = firestoreWrongIds.filter((id) => !localIds.has(id));

  if (missingIds.length === 0) {
    return localRecords;
  }

  const missingSet = new Set(missingIds);
  const backfilled: WrongQuestionRecord[] = ALL_QUESTIONS.filter((q) => missingSet.has(q.id)).map(
    (q) => ({
      id: q.id,
      question: q.question,
      options: [...q.options],
      correctIndex: q.correctIndex,
      selectedIndex: null,
      selectedText: 'Đã làm sai ở lượt trước',
      correctText: q.options[q.correctIndex] || '',
      explanation: q.explanation,
      wrongAtIso: new Date().toISOString(),
      sourceLabel: 'Ngân hàng Kiến thức LIT201',
      sourceType: 'kien_thuc',
    })
  );

  const combined = [...localRecords, ...backfilled].sort((a, b) =>
    (b.wrongAtIso || '').localeCompare(a.wrongAtIso || '')
  );
  saveWrongRecords(uid, combined);
  return combined;
}
