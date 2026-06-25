import { useState } from 'react';
import { GraduationCap, TrendingUp, Users, ArrowLeft, Mail, Lock, User, CheckCircle } from 'lucide-react';
import { signUp, signIn } from '../../services/authService';
import { createUserDocument } from '../../services/firestoreService';

export interface JobPreferences {
  jobType: string[];
  workMode: string;
  salaryExpectation: string;
}

interface LoginPageProps {
  onLogin: (userId: string) => void;
  onSelectPath: (hasSkills: boolean) => void;
  onSetPreferences: (prefs: JobPreferences) => void;
  onGoBack: () => void;
}

export function LoginPage({ onLogin, onSelectPath, onSetPreferences, onGoBack }: LoginPageProps) {
  const [step, setStep] = useState<'path' | 'login' | 'preferences'>('path');
  const [selectedPath, setSelectedPath] = useState<'skilled' | 'beginner' | null>(null);
  const [isSignUp, setIsSignUp] = useState(true);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  });
  const [preferences, setPreferences] = useState<JobPreferences>({
    jobType: [],
    workMode: '',
    salaryExpectation: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [currentUserId, setCurrentUserId] = useState<string | null>(null);
  const [showSignUpSuccess, setShowSignUpSuccess] = useState(false);
  const [signedUpName, setSignedUpName] = useState('');

  const handlePathSelection = (path: 'skilled' | 'beginner') => {
    setSelectedPath(path);
    setStep('login');
    onSelectPath(path === 'skilled');
  };

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      if (isSignUp) {
        const user = await signUp({
          name: formData.name,
          email: formData.email,
          password: formData.password
        });
        createUserDocument(user.uid, formData.email, formData.name).catch(() => {});
        setCurrentUserId(user.uid);
        setSignedUpName(formData.name);
        setShowSignUpSuccess(true);
      } else {
        const user = await signIn({
          email: formData.email,
          password: formData.password
        });
        setCurrentUserId(user.uid);
        setStep('preferences');
      }
    } catch (err: any) {
      setError(err.message || 'Authentication failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handlePreferencesSubmit = () => {
    onSetPreferences(preferences);
    if (currentUserId) {
      onLogin(currentUserId);
    }
  };

  const toggleJobType = (type: string) => {
    setPreferences(prev => ({
      ...prev,
      jobType: prev.jobType.includes(type)
        ? prev.jobType.filter(t => t !== type)
        : [...prev.jobType, type]
    }));
  };

  if (showSignUpSuccess) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center p-6">
        <div className="bg-white rounded-2xl shadow-2xl p-10 max-w-md w-full text-center">
          <div className="flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mx-auto mb-6">
            <CheckCircle className="w-12 h-12 text-green-600" />
          </div>
          <h2 className="text-3xl mb-2">Account Created!</h2>
          <p className="text-gray-600 mb-8">
            Welcome, <span className="text-indigo-600">{signedUpName}</span>! Your account has been successfully created.
            What would you like to do next?
          </p>
          <div className="flex flex-col gap-3">
            <button
              onClick={() => {
                setShowSignUpSuccess(false);
                setStep('preferences');
              }}
              className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 rounded-lg hover:from-indigo-700 hover:to-purple-700 transition-all shadow-md"
            >
              Continue to Set Up Profile
            </button>
            <button
              onClick={() => {
                setShowSignUpSuccess(false);
                setIsSignUp(false);
                setFormData({ name: '', email: '', password: '' });
              }}
              className="w-full border-2 border-indigo-200 text-indigo-600 py-3 rounded-lg hover:bg-indigo-50 transition-all"
            >
              Sign In with a Different Account
            </button>
            <button
              onClick={() => {
                setShowSignUpSuccess(false);
                setIsSignUp(true);
                setFormData({ name: '', email: '', password: '' });
              }}
              className="w-full border-2 border-gray-200 text-gray-600 py-3 rounded-lg hover:bg-gray-50 transition-all"
            >
              Sign Up Another Account
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (step === 'path') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
        <div className="container mx-auto px-4 py-8">
          <button
            onClick={onGoBack}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors mb-8"
          >
            <ArrowLeft className="w-5 h-5" />
            Go Back
          </button>

          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-indigo-600 rounded-full mb-6">
                <GraduationCap className="w-12 h-12 text-white" />
              </div>
              <h1 className="text-4xl mb-4">Choose Your Path</h1>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Tell us about your current situation so we can provide the best guidance for your journey
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <button
                onClick={() => handlePathSelection('skilled')}
                className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 border-2 border-transparent hover:border-indigo-500"
              >
                <div className="flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-6 mx-auto group-hover:bg-green-200 transition-colors">
                  <TrendingUp className="w-8 h-8 text-green-600" />
                </div>
                <h2 className="text-2xl mb-3">I Have Skills</h2>
                <p className="text-gray-600 mb-4">
                  Already have skills and experience? Get matched with careers that align with your expertise and find ways to level up.
                </p>
                <ul className="text-left text-sm text-gray-700 space-y-2">
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2">✓</span>
                    <span>Advanced career matching</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2">✓</span>
                    <span>Skill gap analysis</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2">✓</span>
                    <span>Professional development paths</span>
                  </li>
                </ul>
              </button>

              <button
                onClick={() => handlePathSelection('beginner')}
                className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 border-2 border-transparent hover:border-purple-500"
              >
                <div className="flex items-center justify-center w-16 h-16 bg-purple-100 rounded-full mb-6 mx-auto group-hover:bg-purple-200 transition-colors">
                  <Users className="w-8 h-8 text-purple-600" />
                </div>
                <h2 className="text-2xl mb-3">Starting From Scratch</h2>
                <p className="text-gray-600 mb-4">
                  No skills yet? No problem! We'll guide you from beginner to professional with foundational learning paths.
                </p>
                <ul className="text-left text-sm text-gray-700 space-y-2">
                  <li className="flex items-start">
                    <span className="text-purple-600 mr-2">✓</span>
                    <span>Beginner-friendly courses</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-purple-600 mr-2">✓</span>
                    <span>Step-by-step skill building</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-purple-600 mr-2">✓</span>
                    <span>Zero-to-hero roadmaps</span>
                  </li>
                </ul>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (step === 'login') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center p-6">
        <div className="w-full max-w-md">
          <button
            onClick={() => setStep('path')}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors mb-6"
          >
            <ArrowLeft className="w-5 h-5" />
            Go Back
          </button>

          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-full mb-4">
                <GraduationCap className="w-10 h-10 text-white" />
              </div>
              <h2 className="text-3xl mb-2">{isSignUp ? 'Create Account' : 'Welcome Back!'}</h2>
              <p className="text-gray-600">
                {selectedPath === 'skilled'
                  ? 'Great! Let\'s match your skills with the perfect career'
                  : 'Exciting! Let\'s start building your skills from scratch'}
              </p>
            </div>

            {/* Error Message */}
            {error && (
              <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
                {error}
              </div>
            )}

            {/* Sign Up / Sign In Toggle */}
            <div className="flex gap-2 mb-6 p-1 bg-gray-100 rounded-lg">
              <button
                type="button"
                onClick={() => setIsSignUp(true)}
                className={`flex-1 py-2 rounded-lg transition-all ${
                  isSignUp
                    ? 'bg-white text-indigo-600 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Sign Up
              </button>
              <button
                type="button"
                onClick={() => setIsSignUp(false)}
                className={`flex-1 py-2 rounded-lg transition-all ${
                  !isSignUp
                    ? 'bg-white text-indigo-600 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Sign In
              </button>
            </div>

            <form onSubmit={handleLoginSubmit} className="space-y-4">
              {isSignUp && (
                <div>
                  <label className="block text-sm mb-2 text-gray-700">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-lg focus:border-indigo-500 focus:outline-none transition-colors"
                      placeholder="Enter your full name"
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="block text-sm mb-2 text-gray-700">Email</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-lg focus:border-indigo-500 focus:outline-none transition-colors"
                    placeholder="Enter your email"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm mb-2 text-gray-700">Password</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="password"
                    required
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-lg focus:border-indigo-500 focus:outline-none transition-colors"
                    placeholder={isSignUp ? "Create a password" : "Enter your password"}
                  />
                </div>
              </div>

              <div className="pt-4">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 rounded-lg hover:from-indigo-700 hover:to-purple-700 transition-all shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? 'Please wait...' : (isSignUp ? 'Create Account & Continue' : 'Sign In & Continue')}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-6">
      <div className="max-w-3xl mx-auto">
        <button
          onClick={() => setStep('login')}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors mb-6"
        >
          <ArrowLeft className="w-5 h-5" />
          Go Back
        </button>

        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="mb-8">
            <h2 className="text-3xl mb-2">Job Preferences</h2>
            <p className="text-gray-600">
              {selectedPath === 'skilled'
                ? 'Tell us about your ideal job to get better recommendations'
                : 'Help us understand your career goals'}
            </p>
          </div>

          <div className="space-y-8">
            <div>
              <label className="block text-lg mb-4 text-gray-900">
                What type of job are you looking for? <span className="text-sm text-gray-500">(Select all that apply)</span>
              </label>
              <div className="grid grid-cols-2 gap-3">
                {['Full-time', 'Part-time', 'Contract', 'Freelance', 'Internship', 'Temporary'].map(type => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => toggleJobType(type)}
                    className={`p-4 rounded-lg border-2 transition-all ${
                      preferences.jobType.includes(type)
                        ? 'border-indigo-500 bg-indigo-50 text-indigo-700'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            {selectedPath === 'skilled' && (
              <div>
                <label className="block text-lg mb-4 text-gray-900">
                  Preferred Work Mode <span className="text-red-500">*</span>
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {['Remote', 'Hybrid', 'On-site'].map(mode => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setPreferences(prev => ({ ...prev, workMode: mode }))}
                      className={`p-4 rounded-lg border-2 transition-all ${
                        preferences.workMode === mode
                          ? 'border-purple-500 bg-purple-50 text-purple-700'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      {mode}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div>
              <label className="block text-lg mb-4 text-gray-900">
                Expected Salary Range <span className="text-red-500">*</span>
              </label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {[
                  'Entry Level ($30k-$50k)',
                  'Mid Level ($50k-$80k)',
                  'Senior Level ($80k-$120k)',
                  'Expert Level ($120k-$180k)',
                  'Executive Level ($180k+)',
                  'Flexible'
                ].map(range => (
                  <button
                    key={range}
                    type="button"
                    onClick={() => setPreferences(prev => ({ ...prev, salaryExpectation: range }))}
                    className={`p-4 rounded-lg border-2 transition-all text-sm ${
                      preferences.salaryExpectation === range
                        ? 'border-green-500 bg-green-50 text-green-700'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    {range}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={handlePreferencesSubmit}
              disabled={selectedPath === 'skilled' ? (!preferences.workMode || !preferences.salaryExpectation) : !preferences.salaryExpectation}
              className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-4 rounded-lg hover:from-indigo-700 hover:to-purple-700 transition-all shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Continue to Profile
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
