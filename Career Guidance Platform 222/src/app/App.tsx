import { useState, useEffect } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '../config/firebase';
import { LandingPage } from './components/LandingPage';
import { LoginPage, JobPreferences } from './components/LoginPage';
import { ProfileForm, StudentProfile } from './components/ProfileForm';
import { ResultsDashboard } from './components/ResultsDashboard';
import { calculateRecommendations } from './components/RecommendationEngine';
import { Career, LearningPath } from './components/RecommendationEngine';
import {
  saveUserProfile,
  getUserProfile,
  updateStudentProfile
} from '../services/firestoreService';
import { signOut } from '../services/authService';

type AppState = 'landing' | 'login' | 'form' | 'results';

export default function App() {
  const [state, setState] = useState<AppState>('landing');
  const [hasSkills, setHasSkills] = useState(false);
  const [profile, setProfile] = useState<StudentProfile | null>(null);
  const [jobPreferences, setJobPreferences] = useState<JobPreferences | null>(null);
  const [recommendations, setRecommendations] = useState<{
    careers: Career[];
    learningPaths: LearningPath[];
  } | null>(null);
  const [currentUserId, setCurrentUserId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  // Listen to authentication state changes
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        setCurrentUserId(user.uid);

        // Load user data from Firestore (non-fatal — app works without it)
        try {
          const userData = await getUserProfile(user.uid);
          if (userData) {
            if (userData.jobPreferences) {
              setJobPreferences(userData.jobPreferences);
            }
            if (userData.profile) {
              setProfile(userData.profile);
              const recs = calculateRecommendations(
                userData.profile,
                userData.hasSkills || false,
                userData.jobPreferences || null
              );
              setRecommendations(recs);
              setState('results');
            } else if (userData.jobPreferences) {
              setState('form');
            }
            if (userData.hasSkills !== undefined) {
              setHasSkills(userData.hasSkills);
            }
          }
        } catch {
          // Firestore unavailable — continue without saved data
        }
      } else {
        setCurrentUserId(null);
        setProfile(null);
        setJobPreferences(null);
        setRecommendations(null);
        setState('landing');
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const handleGetStarted = () => {
    setState('login');
  };

  const handleLogin = async (userId: string) => {
    setCurrentUserId(userId);

    // Save job preferences to Firestore (best-effort)
    if (jobPreferences) {
      saveUserProfile(userId, {
        uid: userId,
        email: auth.currentUser?.email || '',
        name: auth.currentUser?.displayName || '',
        jobPreferences,
        hasSkills,
        createdAt: new Date(),
        updatedAt: new Date()
      }).catch(() => {});
    }

    setState('form');
  };

  const handleSelectPath = (skilled: boolean) => {
    setHasSkills(skilled);
  };

  const handleSetPreferences = (prefs: JobPreferences) => {
    setJobPreferences(prefs);
  };

  const handleSubmitProfile = async (studentProfile: StudentProfile) => {
    setProfile(studentProfile);
    const recs = calculateRecommendations(studentProfile, hasSkills, jobPreferences);
    setRecommendations(recs);

    // Save profile to Firestore (best-effort)
    if (currentUserId) {
      updateStudentProfile(currentUserId, studentProfile).catch(() => {});
      saveUserProfile(currentUserId, {
        uid: currentUserId,
        email: auth.currentUser?.email || '',
        name: auth.currentUser?.displayName || '',
        profile: studentProfile,
        hasSkills,
        jobPreferences: jobPreferences || undefined,
        createdAt: new Date(),
        updatedAt: new Date()
      }).catch(() => {});
    }

    setState('results');
  };

  const handleReset = async () => {
    try {
      await signOut();
      setState('landing');
      setProfile(null);
      setJobPreferences(null);
      setRecommendations(null);
      setHasSkills(false);
      setCurrentUserId(null);
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  const handleGoBack = () => {
    if (state === 'login') {
      setState('landing');
    } else if (state === 'form') {
      setState('login');
    } else if (state === 'results') {
      setState('form');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {state === 'landing' && <LandingPage onGetStarted={handleGetStarted} />}

      {state === 'login' && (
        <LoginPage onLogin={handleLogin} onSelectPath={handleSelectPath} onSetPreferences={handleSetPreferences} onGoBack={handleGoBack} />
      )}

      {state === 'form' && (
        <ProfileForm hasSkills={hasSkills} onSubmit={handleSubmitProfile} onGoBack={handleGoBack} />
      )}

      {state === 'results' && profile && recommendations && (
        <ResultsDashboard
          profile={profile}
          careers={recommendations.careers}
          learningPaths={recommendations.learningPaths}
          hasSkills={hasSkills}
          onReset={handleReset}
          onGoBack={handleGoBack}
        />
      )}
    </div>
  );
}
