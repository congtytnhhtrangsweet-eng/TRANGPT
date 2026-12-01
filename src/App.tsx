import React, { useEffect, useState } from 'react';
import {
  auth,
  db,
  doc,
  getDoc,
  onAuthStateChanged,
  signOutFirebase,
  testFirestoreConnection,
} from './lib/firebase';
import {
  DECKS,
  getArenaQuestions,
  getQuestionsByDeck,
  getQuestionsByTopic,
  prepareShuffledQuestion,
  shuffleArray,
} from './data/questions';
import type { ShuffledQuestion } from './data/questions';
import { TOPICS } from './data/topics';
import { getMergedWrongRecords } from './lib/wrongQuestionsStore';
import type { AppTab, QuizMode, UserProfile } from './types';
import { ErrorBoundary } from './components/ErrorBoundary';
import { LoginPortal } from './components/LoginPortal';
import { Navbar } from './components/Navbar';
import { HomeDashboard } from './components/HomeDashboard';
import { TopicsLibrary } from './components/TopicsLibrary';
import { ChuyenDeHub } from './components/ChuyenDeHub';
import { WrongQuestionsReview } from './components/WrongQuestionsReview';
import { QuizRunner } from './components/QuizRunner';
import { StudentHistory } from './components/StudentHistory';
import { TeacherAdminDashboard } from './components/TeacherAdminDashboard';

interface ActiveQuizSession {
  examId: string;
  examTitle: string;
  mode: QuizMode;
  questions: ShuffledQuestion[];
  seed: number;
}

function AppContent() {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [teacherToken, setTeacherToken] = useState<string | null>(null);
  const [initializing, setInitializing] = useState(true);
  const [activeTab, setActiveTab] = useState<AppTab>('home');
  const [activeQuiz, setActiveQuiz] = useState<ActiveQuizSession | null>(null);
  const [connectionWarning, setConnectionWarning] = useState('');

  useEffect(() => {
    void testFirestoreConnection().then((res) => {
      if (res.offline) {
        setConnectionWarning(
          'Không thể kết nối máy chủ Firebase Firestore. Vui lòng kiểm tra kết nối mạng.'
        );
      }
    });

    const unsubscribe = onAuthStateChanged(auth, async (fbUser) => {
      if (!fbUser) {
        setUser(null);
        setTeacherToken(null);
        setInitializing(false);
        return;
      }

      // Auto-restore only student profile if already signed in;
      // teacher role always requires explicit password verification in session memory
      try {
        const snap = await getDoc(doc(db, 'users', fbUser.uid));
        if (snap.exists()) {
          const data = snap.data() as UserProfile;
          if (data.role === 'student') {
            setUser(data);
          }
        }
      } catch {
        // User will sign in through LoginPortal
      } finally {
        setInitializing(false);
      }
    });

    return () => unsubscribe();
  }, []);

  const handleLoginSuccess = (profile: UserProfile, token?: string) => {
    setUser(profile);
    if (profile.role === 'teacher' && token) {
      setTeacherToken(token);
      setActiveTab('home');
    } else {
      setTeacherToken(null);
      setActiveTab('home');
    }
  };

  const handleLogout = async () => {
    await signOutFirebase();
    setUser(null);
    setTeacherToken(null);
    setActiveQuiz(null);
    setActiveTab('home');
  };

  const startTopicQuiz = (topicId: string) => {
    const topic = TOPICS.find((t) => t.id === topicId);
    const rawQuestions = getQuestionsByTopic(topicId);
    const prepared = shuffleArray(rawQuestions).map(prepareShuffledQuestion);
    setActiveQuiz({
      examId: topicId,
      examTitle: topic ? `${topic.code}: ${topic.title}` : 'Luyện tập kiến thức',
      mode: 'topic',
      questions: prepared,
      seed: Date.now(),
    });
  };

  const startDeckQuiz = (deckId: string) => {
    const deck = DECKS.find((d) => d.id === deckId);
    const rawQuestions = getQuestionsByDeck(deckId);
    if (rawQuestions.length === 0) return;
    const prepared = rawQuestions.map(prepareShuffledQuestion);
    setActiveQuiz({
      examId: deckId,
      examTitle: deck ? deck.title : 'Luyện tập bộ đề LIT201',
      mode: 'topic',
      questions: prepared,
      seed: Date.now(),
    });
  };

  const startArenaQuiz = () => {
    const rawQuestions = getArenaQuestions(30);
    if (rawQuestions.length === 0) return;
    const prepared = rawQuestions.map(prepareShuffledQuestion);
    setActiveQuiz({
      examId: 'arena_30',
      examTitle: 'Đấu trường 30 câu tổng hợp',
      mode: 'arena_50',
      questions: prepared,
      seed: Date.now(),
    });
  };

  const openWrongReviewTab = () => {
    setActiveQuiz(null);
    setActiveTab('wrong_review');
  };

  const handleTabSelect = (tab: AppTab) => {
    if (tab === 'admin' && (user?.role !== 'teacher' || !teacherToken)) {
      return;
    }
    if (tab === 'arena') {
      setActiveTab('arena');
      startArenaQuiz();
      return;
    }
    setActiveQuiz(null);
    setActiveTab(tab);
  };

  if (initializing) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center p-6">
        <div className="text-center">
          <div className="w-10 h-10 border-4 border-[#FF7A2F]/30 border-t-[#FF7A2F] rounded-full animate-spin mx-auto mb-3" />
          <p className="text-sm font-medium text-slate-600">
            Đang khởi tạo Đấu Trường Văn Học...
          </p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <LoginPortal onLoginSuccess={handleLoginSuccess} />;
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col">
      <Navbar
        user={user}
        activeTab={activeTab}
        onSelectTab={handleTabSelect}
        onLogout={() => void handleLogout()}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {connectionWarning && (
          <div className="mb-6 p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-800 text-sm">
            {connectionWarning}
          </div>
        )}

        {activeQuiz ? (
          <QuizRunner
            key={activeQuiz.seed}
            user={user}
            examId={activeQuiz.examId}
            examTitle={activeQuiz.examTitle}
            mode={activeQuiz.mode}
            questions={activeQuiz.questions}
            onExit={() => {
              setActiveQuiz(null);
              if (activeTab === 'arena') {
                setActiveTab('home');
              }
            }}
            onProfileUpdated={(updated) => setUser(updated)}
            onRetry={
              activeQuiz.mode === 'topic'
                ? () =>
                    activeQuiz.examId.startsWith('bo-de-')
                      ? startDeckQuiz(activeQuiz.examId)
                      : startTopicQuiz(activeQuiz.examId)
                : activeQuiz.mode === 'arena_50'
                  ? startArenaQuiz
                  : undefined
            }
          />
        ) : activeTab === 'topics' ? (
          <TopicsLibrary
            wrongQuestionCount={getMergedWrongRecords(user.uid, user.wrongQuestionIds).length}
            onStartTopic={startTopicQuiz}
            onStartDeck={startDeckQuiz}
            onStartArena={startArenaQuiz}
            onStartWrongReview={openWrongReviewTab}
          />
        ) : activeTab === 'special_topics' ? (
          <ChuyenDeHub user={user} />
        ) : activeTab === 'wrong_review' ? (
          <WrongQuestionsReview
            user={user}
            onProfileUpdated={(updated) => setUser(updated)}
            onGoToTopics={() => setActiveTab('topics')}
          />
        ) : activeTab === 'history' && user.role === 'student' ? (
          <StudentHistory user={user} />
        ) : activeTab === 'admin' && user.role === 'teacher' && teacherToken ? (
          <TeacherAdminDashboard user={user} />
        ) : (
          <HomeDashboard
            user={user}
            onExploreTopics={() => setActiveTab('topics')}
            onStartTopic={startTopicQuiz}
            onStartDeck={startDeckQuiz}
            onStartArena={startArenaQuiz}
            onStartWrongReview={openWrongReviewTab}
          />
        )}
      </main>

      <footer className="border-t border-slate-200 bg-white py-5 px-4 text-center text-xs text-slate-500">
        Đấu Trường Văn Học — Chinh phục kiến thức, Bứt phá điểm 10
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <AppContent />
    </ErrorBoundary>
  );
}
