import { useState } from 'react';
import { BookOpen, Briefcase, TrendingUp, Award, ChevronRight, Star, Clock, Target, Building2, X, CheckCircle2, User, GraduationCap, ArrowRight, ArrowLeft, Lightbulb } from 'lucide-react';
import { Career, LearningPath } from './RecommendationEngine';
import { StudentProfile } from './ProfileForm';

interface ResultsDashboardProps {
  profile: StudentProfile;
  careers: Career[];
  learningPaths: LearningPath[];
  hasSkills: boolean;
  onReset: () => void;
  onGoBack: () => void;
}

export function ResultsDashboard({ profile, careers, learningPaths, hasSkills, onReset, onGoBack }: ResultsDashboardProps) {
  const [selectedCareer, setSelectedCareer] = useState<Career | null>(null);
  const [selectedPath, setSelectedPath] = useState<LearningPath | null>(null);
  const [activeTab, setActiveTab] = useState<'overview' | 'skills' | 'learning'>('overview');

  const topCareer = careers[0];

  // Helper function to get skill gaps for a specific career
  const getSkillGapsForCareer = (career: Career) => {
    return hasSkills
      ? career.requiredSkills.filter(skill => {
          return !profile.skills.some(userSkill => {
            const userSkillLower = userSkill.toLowerCase();
            const reqSkillLower = skill.toLowerCase();
            return userSkillLower === reqSkillLower ||
                   userSkillLower.includes(reqSkillLower) ||
                   reqSkillLower.includes(userSkillLower);
          });
        })
      : career.requiredSkills;
  };

  // Helper function to sort learning paths by difficulty
  const sortLearningPathsByDifficulty = (paths: LearningPath[]) => {
    const difficultyOrder = { 'Beginner': 1, 'Intermediate': 2, 'Advanced': 3 };
    return [...paths].sort((a, b) => difficultyOrder[a.difficulty] - difficultyOrder[b.difficulty]);
  };

  const departmentIcons: Record<string, string> = {
    'Engineering': '🔧',
    'Business': '💼',
    'Medicine': '⚕️',
    'Arts & Humanities': '🎨',
    'Social Sciences': '📊',
    'Science & Research': '🧪',
    'Law & Legal': '⚖️',
    'Education': '🎓',
    'IT & Tech': '💻',
    'Architecture': '🏗️',
    'Environment': '🌍',
    'Media & Film': '🎬',
    'Undecided': '🤔'
  };

  // Sort learning paths by difficulty for display
  const sortedLearningPaths = sortLearningPathsByDifficulty(learningPaths);

  // Calculate skill gaps for the top career (used in skilled user view)
  const skillGaps = topCareer ? getSkillGapsForCareer(topCareer) : [];

  // Simplified view for beginners
  if (!hasSkills) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-6">
        <div className="max-w-6xl mx-auto">
          <button
            onClick={onGoBack}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors mb-4"
          >
            <ArrowLeft className="w-5 h-5" />
            Go Back
          </button>

          <div className="mb-6 flex justify-center">
            <div className="bg-white rounded-full px-8 py-3 shadow-lg flex items-center gap-3">
              <Building2 className="w-5 h-5 text-indigo-600" />
              <span className="text-gray-600">Department:</span>
              <span className="text-2xl">{departmentIcons[profile.preferredDepartment]}</span>
              <span className="text-indigo-600">{profile.preferredDepartment}</span>
            </div>
          </div>

          <div className="text-center mb-12">
            <h1 className="text-4xl text-gray-900 mb-3">Your Career Journey Starts Here</h1>
            <p className="text-xl text-gray-600">Here are the best career paths for you and how to achieve them</p>
          </div>

          <div className="space-y-8">
            {careers.map((career, index) => {
              const careerSkillGaps = getSkillGapsForCareer(career);
              const careerSortedPaths = sortedLearningPaths;

              return (
                <div key={index} className="bg-white rounded-2xl shadow-xl overflow-hidden">
                  <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-6 text-white">
                    <div className="flex items-start justify-between">
                      <div>
                        {index === 0 && (
                          <div className="inline-block px-3 py-1 bg-white/20 rounded-full text-sm mb-3">
                            🌟 Top Match for You
                          </div>
                        )}
                        <h2 className="text-3xl mb-2">{career.title}</h2>
                        <p className="text-indigo-100 mb-4">{career.description}</p>
                        <div className="flex items-center gap-4">
                          <div className="flex items-center gap-2">
                            <Award className="w-5 h-5" />
                            <span>Salary: {career.avgSalary}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Star className="w-5 h-5 fill-current" />
                            <span>{career.matchScore}% Match</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-8">
                    <h3 className="text-2xl mb-6 flex items-center gap-2">
                      <Target className="w-6 h-6 text-indigo-600" />
                      How to Achieve This Career
                    </h3>

                    <div className="space-y-6">
                      <div className="bg-purple-50 rounded-xl p-6 border-2 border-purple-200">
                        <h4 className="text-lg mb-4 text-purple-900">
                          Step 1: Build Essential Skills for {career.title}
                        </h4>
                        <div className="grid md:grid-cols-2 gap-3">
                          {careerSkillGaps.map((skill, idx) => (
                            <div key={idx} className="bg-white rounded-lg p-4 border border-purple-200">
                              <div className="flex items-start gap-3">
                                <CheckCircle2 className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
                                <div>
                                  <div className="text-gray-900 mb-1">{skill}</div>
                                  <div className="text-sm text-gray-600">
                                    {hasSkills && !profile.skills.some(s => s.toLowerCase().includes(skill.toLowerCase()))
                                      ? 'Skill to develop'
                                      : 'Essential for this career'}
                                  </div>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="bg-blue-50 rounded-xl p-6 border-2 border-blue-200">
                        <h4 className="text-lg mb-4 text-blue-900">
                          Step 2: Follow This Learning Path (Beginner → Advanced)
                        </h4>
                        <div className="space-y-3">
                          {careerSortedPaths.map((path, idx) => (
                            <div key={idx} className="bg-white rounded-lg p-4">
                              <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3 flex-1">
                                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                                    path.type === 'course' ? 'bg-blue-100 text-blue-600' :
                                    path.type === 'certification' ? 'bg-purple-100 text-purple-600' :
                                    path.type === 'project' ? 'bg-green-100 text-green-600' :
                                    'bg-orange-100 text-orange-600'
                                  }`}>
                                    {path.type === 'course' && <BookOpen className="w-5 h-5" />}
                                    {path.type === 'certification' && <Award className="w-5 h-5" />}
                                    {path.type === 'project' && <Target className="w-5 h-5" />}
                                    {path.type === 'internship' && <Briefcase className="w-5 h-5" />}
                                  </div>
                                  <div className="flex-1">
                                    <div className="flex items-center gap-2 mb-1">
                                      <div className="text-gray-900">{path.title}</div>
                                      <span className={`px-2 py-0.5 rounded text-xs ${
                                        path.difficulty === 'Beginner' ? 'bg-green-100 text-green-700' :
                                        path.difficulty === 'Intermediate' ? 'bg-yellow-100 text-yellow-700' :
                                        'bg-red-100 text-red-700'
                                      }`}>
                                        {path.difficulty}
                                      </span>
                                    </div>
                                    <div className="text-sm text-gray-600">{path.duration} • {path.platform}</div>
                                  </div>
                                </div>
                                <button
                                  onClick={() => setSelectedPath(path)}
                                  className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors text-sm ml-3"
                                >
                                  View Details
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="bg-green-50 rounded-xl p-6 border-2 border-green-200">
                      <h4 className="text-lg mb-4 text-green-900">Step 3: Career Path Timeline</h4>
                      <div className="space-y-4">
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 rounded-full bg-green-600 text-white flex items-center justify-center flex-shrink-0">1</div>
                          <div className="flex-1">
                            <div className="text-gray-900 mb-1">Months 1-3: Foundation</div>
                            <div className="text-sm text-gray-600">Start with beginner courses and build basic skills</div>
                          </div>
                        </div>
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 rounded-full bg-green-600 text-white flex items-center justify-center flex-shrink-0">2</div>
                          <div className="flex-1">
                            <div className="text-gray-900 mb-1">Months 4-8: Practice & Build</div>
                            <div className="text-sm text-gray-600">Work on projects and gain hands-on experience</div>
                          </div>
                        </div>
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 rounded-full bg-green-600 text-white flex items-center justify-center flex-shrink-0">3</div>
                          <div className="flex-1">
                            <div className="text-gray-900 mb-1">Months 9-12: Professional Level</div>
                            <div className="text-sm text-gray-600">Apply for entry-level positions or internships</div>
                          </div>
                        </div>
                      </div>
                    </div>

                      {index === 0 && (
                        <div className="bg-amber-50 rounded-xl p-6 border-2 border-amber-200">
                          <h4 className="text-lg mb-3 text-amber-900 flex items-center gap-2">
                            <Lightbulb className="w-5 h-5" />
                            Tips for Success
                          </h4>
                          <ul className="space-y-2">
                            <li className="flex items-start gap-2 text-amber-800">
                              <span className="text-amber-600 mt-0.5">•</span>
                              <span className="text-sm">Stay consistent with learning - even 30 minutes daily makes a difference</span>
                            </li>
                            <li className="flex items-start gap-2 text-amber-800">
                              <span className="text-amber-600 mt-0.5">•</span>
                              <span className="text-sm">Join communities and network with professionals in the field</span>
                            </li>
                            <li className="flex items-start gap-2 text-amber-800">
                              <span className="text-amber-600 mt-0.5">•</span>
                              <span className="text-sm">Build a portfolio showcasing your projects and skills</span>
                            </li>
                            <li className="flex items-start gap-2 text-amber-800">
                              <span className="text-amber-600 mt-0.5">•</span>
                              <span className="text-sm">Don't be afraid to ask questions and seek mentorship</span>
                            </li>
                          </ul>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-8 text-center">
            <button
              onClick={onReset}
              className="px-8 py-3 bg-white rounded-lg shadow hover:shadow-md transition-shadow"
            >
              Start Over
            </button>
          </div>
        </div>

        {/* Learning Path Detail Modal */}
        {selectedPath && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-6 z-50" onClick={() => setSelectedPath(null)}>
            <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
              <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                      selectedPath.type === 'course' ? 'bg-blue-100 text-blue-600' :
                      selectedPath.type === 'certification' ? 'bg-purple-100 text-purple-600' :
                      'bg-green-100 text-green-600'
                    }`}>
                      {selectedPath.type === 'course' && <BookOpen className="w-5 h-5" />}
                      {selectedPath.type === 'certification' && <Award className="w-5 h-5" />}
                      {selectedPath.type === 'project' && <Target className="w-5 h-5" />}
                    </div>
                    <h2 className="text-2xl">{selectedPath.title}</h2>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-gray-600">
                    <span>{selectedPath.platform}</span>
                    <span>•</span>
                    <span>{selectedPath.duration}</span>
                    {selectedPath.rating && (
                      <>
                        <span>•</span>
                        <div className="flex items-center gap-1 text-amber-600">
                          <Star className="w-4 h-4 fill-current" />
                          <span>{selectedPath.rating}</span>
                        </div>
                      </>
                    )}
                  </div>
                </div>
                <button onClick={() => setSelectedPath(null)} className="p-2 hover:bg-gray-100 rounded-lg">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 space-y-6">
                <div>
                  <h3 className="text-lg mb-2">About This {selectedPath.type.charAt(0).toUpperCase() + selectedPath.type.slice(1)}</h3>
                  <p className="text-gray-700">{selectedPath.description}</p>
                </div>

                <div>
                  <h3 className="text-lg mb-3">What You'll Learn</h3>
                  <ul className="space-y-2">
                    {selectedPath.objectives.map((objective, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-gray-700">
                        <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                        <span>{objective}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg mb-3">Skills You'll Gain</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedPath.skillsGained.map((skill, idx) => (
                      <span key={idx} className="px-3 py-2 bg-indigo-100 text-indigo-700 rounded-lg">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {selectedPath.focusAreas && selectedPath.focusAreas.length > 0 && (
                  <div className="bg-amber-50 rounded-lg p-4 border-2 border-amber-200">
                    <h4 className="mb-3 text-amber-900 flex items-center gap-2">
                      <Target className="w-5 h-5" />
                      What Should You Focus On?
                    </h4>
                    <ul className="space-y-2">
                      {selectedPath.focusAreas.map((area, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-amber-800">
                          <span className="text-amber-600 mt-0.5">•</span>
                          <span className="text-sm">{area}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="flex justify-center pt-4 border-t border-gray-200">
                  <button
                    onClick={() => setSelectedPath(null)}
                    className="px-8 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Back Button */}
        <button
          onClick={onGoBack}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors mb-4"
        >
          <ArrowLeft className="w-5 h-5" />
          Go Back to Profile
        </button>

        {/* Department Badge */}
        <div className="mb-6 flex justify-center">
          <div className="bg-white rounded-full px-8 py-3 shadow-lg flex items-center gap-3">
            <Building2 className="w-5 h-5 text-indigo-600" />
            <span className="text-gray-600">Department:</span>
            <span className="text-2xl">{departmentIcons[profile.preferredDepartment]}</span>
            <span className="text-indigo-600">{profile.preferredDepartment}</span>
          </div>
        </div>

        <div className="mb-8 flex justify-between items-center">
          <div>
            <h1 className="text-4xl text-gray-900 mb-2">Your Personalized Career Roadmap</h1>
            <p className="text-gray-600">
              {hasSkills
                ? 'Based on your skills and interests, here are your best matches'
                : 'Let\'s build your skills from the ground up!'}
            </p>
          </div>
          <button
            onClick={onReset}
            className="px-6 py-3 bg-white rounded-lg shadow hover:shadow-md transition-shadow"
          >
            Start Over
          </button>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          <button
            onClick={() => setActiveTab('overview')}
            className={`p-6 rounded-xl transition-all ${
              activeTab === 'overview'
                ? 'bg-indigo-600 text-white shadow-lg'
                : 'bg-white hover:shadow-md'
            }`}
          >
            <Briefcase className="w-8 h-8 mb-2" />
            <h3 className="font-semibold">Career Matches</h3>
            <p className={`text-sm mt-1 ${activeTab === 'overview' ? 'text-indigo-100' : 'text-gray-600'}`}>
              {careers.length} recommended careers
            </p>
          </button>

          <button
            onClick={() => setActiveTab('skills')}
            className={`p-6 rounded-xl transition-all ${
              activeTab === 'skills'
                ? 'bg-purple-600 text-white shadow-lg'
                : 'bg-white hover:shadow-md'
            }`}
          >
            <Target className="w-8 h-8 mb-2" />
            <h3 className="font-semibold">Skill Gap Analysis</h3>
            <p className={`text-sm mt-1 ${activeTab === 'skills' ? 'text-purple-100' : 'text-gray-600'}`}>
              {skillGaps.length} skills to develop
            </p>
          </button>

          <button
            onClick={() => setActiveTab('learning')}
            className={`p-6 rounded-xl transition-all ${
              activeTab === 'learning'
                ? 'bg-green-600 text-white shadow-lg'
                : 'bg-white hover:shadow-md'
            }`}
          >
            <BookOpen className="w-8 h-8 mb-2" />
            <h3 className="font-semibold">Learning Paths</h3>
            <p className={`text-sm mt-1 ${activeTab === 'learning' ? 'text-green-100' : 'text-gray-600'}`}>
              {learningPaths.length} curated resources
            </p>
          </button>
        </div>

        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-8 text-white">
              <div className="flex items-start justify-between">
                <div>
                  <div className="inline-block px-3 py-1 bg-white/20 rounded-full text-sm mb-4">
                    Top Match
                  </div>
                  <h2 className="text-3xl font-bold mb-2">{topCareer.title}</h2>
                  <p className="text-indigo-100 mb-4">{topCareer.description}</p>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                      <Award className="w-5 h-5" />
                      <span>{topCareer.avgSalary}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Star className="w-5 h-5 fill-current" />
                      <span>{topCareer.matchScore}% Match</span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-5xl font-bold">{topCareer.matchScore}%</div>
                  <div className="text-sm text-indigo-100">Match Score</div>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {careers.slice(1).map((career, index) => (
                <div
                  key={index}
                  className="bg-white rounded-xl p-6 shadow hover:shadow-lg transition-shadow"
                >
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-lg">{career.title}</h3>
                    <div className="flex items-center gap-1 text-amber-500">
                      <Star className="w-4 h-4 fill-current" />
                      <span className="text-sm">{career.matchScore}%</span>
                    </div>
                  </div>
                  <p className="text-gray-600 text-sm mb-4">{career.description}</p>

                  <div className="space-y-3 mb-4">
                    <div className="flex items-center gap-2 text-sm">
                      <Award className="w-4 h-4 text-green-600" />
                      <span className="text-gray-700">{career.avgSalary}</span>
                    </div>
                    <div>
                      <div className="text-xs text-gray-500 mb-1">Required Skills:</div>
                      <div className="flex flex-wrap gap-1">
                        {career.requiredSkills.slice(0, 3).map((skill, idx) => (
                          <span key={idx} className="px-2 py-1 bg-indigo-50 text-indigo-700 rounded text-xs">
                            {skill}
                          </span>
                        ))}
                        {career.requiredSkills.length > 3 && (
                          <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs">
                            +{career.requiredSkills.length - 3}
                          </span>
                        )}
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-500 mb-1">Career Growth:</div>
                      <div className="text-xs text-gray-700">High demand with {career.department} sector growth</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'skills' && (
          <div className="bg-white rounded-2xl p-8 shadow-xl">
            <h2 className="text-2xl font-bold mb-6">Skills Development Roadmap</h2>

            {hasSkills && profile.skills.length > 0 && (
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-green-700 mb-4 flex items-center gap-2">
                  <Award className="w-5 h-5" />
                  Your Existing Skills
                </h3>
                <div className="flex flex-wrap gap-3">
                  {profile.skills.map((skill, index) => (
                    <div key={index} className="px-4 py-2 bg-green-100 text-green-700 rounded-lg font-medium">
                      ✓ {skill}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Skills Gaps for Each Recommended Career */}
            <div className="space-y-8">
              {careers.map((career, careerIndex) => {
                const careerSkillGaps = getSkillGapsForCareer(career);

                if (careerSkillGaps.length === 0) return null;

                return (
                  <div key={careerIndex} className="border-2 border-gray-200 rounded-2xl p-6">
                    <div className="mb-6">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-xl text-gray-900">{career.title}</h3>
                        <span className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-sm">
                          {career.matchScore}% Match
                        </span>
                      </div>
                      <p className="text-sm text-gray-600">{career.description}</p>
                    </div>

                    <h4 className="text-lg mb-4 flex items-center gap-2 text-purple-700">
                      <TrendingUp className="w-5 h-5" />
                      {hasSkills ? 'Skills to Develop for This Role' : 'Essential Skills to Build'}
                    </h4>

                    <div className="space-y-3">
                      {careerSkillGaps.map((skill, index) => {
                        const solutions: Record<string, string[]> = {
                          'Coding': ['Enroll in online coding bootcamps', 'Practice on platforms like LeetCode', 'Build personal projects', 'Join coding communities'],
                          'Programming (Python, Java, C++)': ['Take comprehensive programming courses', 'Build projects in each language', 'Contribute to open source', 'Practice algorithms daily'],
                          'Problem-solving': ['Practice daily with brain teasers', 'Work on case studies', 'Learn algorithmic thinking', 'Join problem-solving workshops'],
                          'Data Analysis': ['Learn Excel and SQL fundamentals', 'Take statistics courses', 'Work with real datasets', 'Master data visualization tools'],
                          'Critical Thinking': ['Read diverse perspectives', 'Practice logical reasoning', 'Analyze case studies', 'Question assumptions regularly'],
                          'Communication': ['Join Toastmasters or speaking clubs', 'Write regularly', 'Practice active listening', 'Seek presentation opportunities'],
                          'Creative Thinking': ['Brainstorm daily', 'Explore different art forms', 'Study design thinking', 'Practice ideation techniques'],
                          'Leadership': ['Take on team leadership roles', 'Study leadership frameworks', 'Mentor others', 'Lead small projects'],
                          'Teamwork': ['Collaborate on group projects', 'Learn conflict resolution', 'Practice empathy', 'Join team sports or activities'],
                          'Writing': ['Write daily journal entries', 'Take writing courses', 'Read extensively', 'Join writing groups for feedback'],
                          'Public Speaking': ['Practice with small groups', 'Record and review yourself', 'Join speaking clubs', 'Start with short presentations'],
                          'CAD Software': ['Take AutoCAD/Revit courses', 'Practice with free trials', 'Watch tutorial videos', 'Build sample projects'],
                          'Legal Research': ['Study legal databases', 'Practice case analysis', 'Learn citation formats', 'Join study groups'],
                          'Cybersecurity': ['Take security certifications', 'Set up home lab', 'Practice ethical hacking', 'Stay updated on threats'],
                        };

                        const skillSolutions = solutions[skill] || ['Take relevant courses', 'Practice regularly', 'Seek mentorship', 'Build portfolio projects'];

                        return (
                          <div key={index} className="p-4 bg-purple-50 rounded-lg border border-purple-200">
                            <div className="flex items-start justify-between mb-2">
                              <div className="flex-1">
                                <div className="text-gray-900 mb-1">{skill}</div>
                                <div className="text-xs text-gray-600">
                                  {hasSkills ? 'Recommended for this career' : 'Essential foundation skill'}
                                </div>
                              </div>
                            </div>
                            <div className="mt-2 pt-2 border-t border-purple-200">
                              <div className="text-xs text-purple-900 mb-1">💡 How to develop:</div>
                              <ul className="text-xs text-gray-700 space-y-1">
                                {skillSolutions.slice(0, 2).map((solution, idx) => (
                                  <li key={idx} className="flex items-start">
                                    <span className="text-purple-600 mr-2">→</span>
                                    <span>{solution}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>

            {!hasSkills && (
              <div className="mt-8 p-6 bg-indigo-50 rounded-lg border-2 border-indigo-200">
                <h4 className="font-semibold text-indigo-900 mb-2">🌱 Starting from Scratch?</h4>
                <p className="text-indigo-700 text-sm">
                  Don't worry! Everyone starts somewhere. The learning paths below are specifically designed for beginners with no prior experience. Focus on building one skill at a time.
                </p>
              </div>
            )}
          </div>
        )}

        {activeTab === 'learning' && (
          <div className="bg-white rounded-2xl p-8 shadow-xl">
            <h2 className="text-2xl mb-6">Your Personalized Learning Path</h2>
            <p className="text-gray-600 mb-8">
              {hasSkills
                ? 'Continue building on your existing foundation with these resources'
                : 'Start your journey with these beginner-friendly courses and resources'}
            </p>

            <div className="space-y-4">
              {learningPaths.map((path, index) => (
                <div
                  key={index}
                  className="group p-6 bg-gray-50 rounded-xl hover:shadow-md transition-all cursor-pointer border-2 border-transparent hover:border-indigo-200"
                  onClick={() => setSelectedPath(path)}
                >
                  <div className="flex items-start gap-4">
                    <div className={`w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 ${
                      path.type === 'course' ? 'bg-blue-100 text-blue-600' :
                      path.type === 'certification' ? 'bg-purple-100 text-purple-600' :
                      path.type === 'project' ? 'bg-green-100 text-green-600' :
                      'bg-orange-100 text-orange-600'
                    }`}>
                      {path.type === 'course' && <BookOpen className="w-6 h-6" />}
                      {path.type === 'certification' && <Award className="w-6 h-6" />}
                      {path.type === 'project' && <Target className="w-6 h-6" />}
                      {path.type === 'internship' && <Briefcase className="w-6 h-6" />}
                    </div>

                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-1">
                            <h3 className="text-gray-900">{path.title}</h3>
                            {path.rating && (
                              <div className="flex items-center gap-1 text-amber-600">
                                <Star className="w-4 h-4 fill-current" />
                                <span className="text-sm">{path.rating}</span>
                              </div>
                            )}
                          </div>
                          <p className="text-sm text-gray-600 mb-2">{path.platform}</p>
                          <p className="text-sm text-gray-700">{path.description}</p>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-xs ml-4 flex-shrink-0 ${
                          path.difficulty === 'Beginner' ? 'bg-green-100 text-green-700' :
                          path.difficulty === 'Intermediate' ? 'bg-yellow-100 text-yellow-700' :
                          'bg-red-100 text-red-700'
                        }`}>
                          {path.difficulty}
                        </span>
                      </div>

                      <div className="flex items-center gap-4 text-sm text-gray-600 mt-3">
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {path.duration}
                        </div>
                        <div className="capitalize">{path.type}</div>
                      </div>

                      <div className="mt-3 flex flex-wrap gap-2">
                        {path.skillsGained.slice(0, 3).map((skill, idx) => (
                          <span key={idx} className="px-2 py-1 bg-indigo-100 text-indigo-700 rounded text-xs">
                            {skill}
                          </span>
                        ))}
                        {path.skillsGained.length > 3 && (
                          <span className="px-2 py-1 bg-gray-200 text-gray-600 rounded text-xs">
                            +{path.skillsGained.length - 3} more
                          </span>
                        )}
                      </div>
                    </div>

                    <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors opacity-0 group-hover:opacity-100 flex items-center gap-1">
                      View Details
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 grid md:grid-cols-3 gap-6">
              <div className="p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl">
                <div className="text-3xl text-blue-600 mb-2">{learningPaths.filter(p => p.type === 'course').length}</div>
                <div className="text-sm text-gray-700">Online Courses</div>
              </div>
              <div className="p-6 bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl">
                <div className="text-3xl text-purple-600 mb-2">{learningPaths.filter(p => p.type === 'certification').length}</div>
                <div className="text-sm text-gray-700">Certifications</div>
              </div>
              <div className="p-6 bg-gradient-to-br from-green-50 to-green-100 rounded-xl">
                <div className="text-3xl text-green-600 mb-2">{learningPaths.filter(p => p.type === 'project' || p.type === 'internship').length}</div>
                <div className="text-sm text-gray-700">Hands-on Experience</div>
              </div>
            </div>
          </div>
        )}

        {/* Learning Path Detail Modal */}
        {selectedPath && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-6 z-50" onClick={() => setSelectedPath(null)}>
            <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
              <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                      selectedPath.type === 'course' ? 'bg-blue-100 text-blue-600' :
                      selectedPath.type === 'certification' ? 'bg-purple-100 text-purple-600' :
                      selectedPath.type === 'project' ? 'bg-green-100 text-green-600' :
                      'bg-orange-100 text-orange-600'
                    }`}>
                      {selectedPath.type === 'course' && <BookOpen className="w-5 h-5" />}
                      {selectedPath.type === 'certification' && <Award className="w-5 h-5" />}
                      {selectedPath.type === 'project' && <Target className="w-5 h-5" />}
                      {selectedPath.type === 'internship' && <Briefcase className="w-5 h-5" />}
                    </div>
                    <h2 className="text-2xl">{selectedPath.title}</h2>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-gray-600">
                    <span>{selectedPath.platform}</span>
                    <span>•</span>
                    <span className="capitalize">{selectedPath.type}</span>
                    <span>•</span>
                    <span>{selectedPath.duration}</span>
                    {selectedPath.rating && (
                      <>
                        <span>•</span>
                        <div className="flex items-center gap-1 text-amber-600">
                          <Star className="w-4 h-4 fill-current" />
                          <span>{selectedPath.rating}</span>
                        </div>
                      </>
                    )}
                  </div>
                </div>
                <button
                  onClick={() => setSelectedPath(null)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 space-y-6">
                <div>
                  <h3 className="text-lg mb-2 flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-indigo-600" />
                    About This {selectedPath.type.charAt(0).toUpperCase() + selectedPath.type.slice(1)}
                  </h3>
                  <p className="text-gray-700">{selectedPath.description}</p>
                </div>

                <div className="flex items-center gap-3">
                  <span className={`px-4 py-2 rounded-lg ${
                    selectedPath.difficulty === 'Beginner' ? 'bg-green-100 text-green-700' :
                    selectedPath.difficulty === 'Intermediate' ? 'bg-yellow-100 text-yellow-700' :
                    'bg-red-100 text-red-700'
                  }`}>
                    {selectedPath.difficulty} Level
                  </span>
                </div>

                <div>
                  <h3 className="text-lg mb-3 flex items-center gap-2">
                    <Target className="w-5 h-5 text-indigo-600" />
                    Learning Objectives
                  </h3>
                  <ul className="space-y-2">
                    {selectedPath.objectives.map((objective, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-gray-700">
                        <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                        <span>{objective}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg mb-3 flex items-center gap-2">
                    <GraduationCap className="w-5 h-5 text-indigo-600" />
                    Skills You'll Gain
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedPath.skillsGained.map((skill, idx) => (
                      <span key={idx} className="px-3 py-2 bg-indigo-100 text-indigo-700 rounded-lg">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="bg-gray-50 rounded-lg p-4">
                  <h4 className="mb-2 text-gray-700">Prerequisites</h4>
                  <p className="text-gray-600">{selectedPath.prerequisites}</p>
                </div>

                {selectedPath.focusAreas && selectedPath.focusAreas.length > 0 && (
                  <div className="bg-amber-50 rounded-lg p-4 border-2 border-amber-200">
                    <h4 className="mb-3 text-amber-900 flex items-center gap-2">
                      <Target className="w-5 h-5" />
                      What Should You Focus On?
                    </h4>
                    <ul className="space-y-2">
                      {selectedPath.focusAreas.map((area, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-amber-800">
                          <span className="text-amber-600 mt-0.5">•</span>
                          <span className="text-sm">{area}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {selectedPath.nextSteps && (
                  <div className="bg-indigo-50 rounded-lg p-4 border-2 border-indigo-200">
                    <h4 className="mb-2 text-indigo-900 flex items-center gap-2">
                      <ArrowRight className="w-5 h-5" />
                      Next Steps After Completion
                    </h4>
                    <p className="text-indigo-700">{selectedPath.nextSteps}</p>
                  </div>
                )}

                <div className="flex justify-center pt-4 border-t border-gray-200">
                  <button
                    onClick={() => setSelectedPath(null)}
                    className="px-8 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
