import { useState } from 'react';
import { ChevronRight, ChevronLeft, Building2, ArrowLeft, Sparkles } from 'lucide-react';

export interface StudentProfile {
  interests: string[];
  skills: string[];
  academicStrengths: string[];
  gradeLevel: string;
  preferredDepartment: string;
}

interface ProfileFormProps {
  hasSkills: boolean;
  onSubmit: (profile: StudentProfile) => void;
  onGoBack: () => void;
}

const DEPARTMENTS = [
  { name: 'Engineering', icon: '🔧', description: 'Build, innovate, and solve technical challenges' },
  { name: 'Business', icon: '💼', description: 'Lead, strategize, and drive growth' },
  { name: 'Medicine', icon: '⚕️', description: 'Heal, research, and improve health' },
  { name: 'Arts & Humanities', icon: '🎨', description: 'Create, express, and inspire' },
  { name: 'Social Sciences', icon: '📊', description: 'Understand society and human behavior' },
  { name: 'Science & Research', icon: '🧪', description: 'Discover and advance knowledge' },
  { name: 'Law & Legal', icon: '⚖️', description: 'Advocate, protect rights, and ensure justice' },
  { name: 'Education', icon: '🎓', description: 'Teach, mentor, and shape minds' },
  { name: 'IT & Tech', icon: '💻', description: 'Innovate with technology and digital solutions' },
  { name: 'Architecture', icon: '🏗️', description: 'Design spaces and build environments' },
  { name: 'Environment', icon: '🌍', description: 'Protect nature and promote sustainability' },
  { name: 'Media & Film', icon: '🎬', description: 'Tell stories and create content' },
  { name: 'Undecided', icon: '🤔', description: 'Explore all options' }
];

// Department-specific interests
const DEPARTMENT_INTERESTS: Record<string, string[]> = {
  'Engineering': [
    'Robotics', 'Programming', 'Building Things', 'Problem-solving',
    'Electronics', 'Innovation', 'Mathematics', 'System Design',
    'Automation', 'Mechanical Design', 'CAD/3D Modeling', 'Prototyping'
  ],
  'Business': [
    'Entrepreneurship', 'Leadership', 'Marketing', 'Finance',
    'Strategy', 'Sales', 'Networking', 'Analytics',
    'Project Management', 'Investment', 'E-commerce', 'Consulting'
  ],
  'Medicine': [
    'Helping People', 'Biology', 'Healthcare', 'Research',
    'Anatomy', 'Patient Care', 'Surgery', 'Mental Health',
    'Pharmaceuticals', 'Medical Technology', 'Public Health', 'Nutrition'
  ],
  'Arts & Humanities': [
    'Creative Writing', 'Visual Arts', 'Music', 'Design',
    'History', 'Literature', 'Philosophy', 'Photography',
    'Film Making', 'Theater', 'Painting', 'Cultural Studies'
  ],
  'Social Sciences': [
    'Psychology', 'Understanding People', 'Sociology', 'Politics',
    'Social Justice', 'Community Work', 'Research', 'Counseling',
    'Human Behavior', 'Economics', 'Anthropology', 'Social Work'
  ],
  'Science & Research': [
    'Scientific Discovery', 'Laboratory Work', 'Chemistry', 'Physics',
    'Biology', 'Data Analysis', 'Environmental Science', 'Biotechnology',
    'Research Methods', 'Experiments', 'Genetics', 'Astronomy'
  ],
  'Law & Legal': [
    'Justice', 'Debating', 'Legal Research', 'Writing',
    'Critical Thinking', 'Advocacy', 'Public Speaking', 'Ethics',
    'Constitutional Law', 'Human Rights', 'Contracts', 'Litigation'
  ],
  'Education': [
    'Teaching', 'Mentoring', 'Curriculum Design', 'Child Development',
    'Communication', 'Learning Methods', 'Educational Technology', 'Assessment',
    'Student Counseling', 'Special Education', 'Subject Expertise', 'Leadership'
  ],
  'IT & Tech': [
    'Coding', 'Cybersecurity', 'Cloud Computing', 'AI & Machine Learning',
    'Networks', 'Databases', 'DevOps', 'Mobile Apps',
    'Software Development', 'IT Support', 'System Administration', 'Web Development'
  ],
  'Architecture': [
    'Building Design', 'Urban Planning', 'Interior Design', 'Structural Engineering',
    'Sustainability', 'CAD', 'Aesthetics', '3D Visualization',
    'Landscape Design', 'Historical Buildings', 'Green Buildings', 'Construction'
  ],
  'Environment': [
    'Nature Conservation', 'Climate Change', 'Sustainability', 'Wildlife',
    'Renewable Energy', 'Ecology', 'Environmental Policy', 'Green Technology',
    'Waste Management', 'Water Resources', 'Forestry', 'Marine Biology'
  ],
  'Media & Film': [
    'Film Making', 'Journalism', 'Video Editing', 'Broadcasting',
    'Storytelling', 'Photography', 'Animation', 'Scriptwriting',
    'Documentary', 'Social Media', 'Content Creation', 'Cinematography'
  ]
};

// Department-specific skills
const DEPARTMENT_SKILLS: Record<string, string[]> = {
  'Engineering': [
    'Programming (Python, Java, C++)', 'Mathematical Analysis', 'CAD Software', 'Circuit Design',
    'Problem-solving', 'Systems Thinking', 'Technical Writing', 'Project Management',
    'Prototyping', 'Testing & Debugging', 'Engineering Design', 'Data Analysis'
  ],
  'Business': [
    'Financial Analysis', 'Excel/Spreadsheets', 'Marketing Strategy', 'Public Speaking',
    'Negotiation', 'Leadership', 'Business Writing', 'Data Analytics',
    'Project Management', 'Sales', 'Strategic Planning', 'Team Management'
  ],
  'Medicine': [
    'Biology Knowledge', 'Anatomy & Physiology', 'Medical Terminology', 'Patient Communication',
    'Clinical Skills', 'Research Methods', 'Attention to Detail', 'Empathy',
    'First Aid & CPR', 'Lab Techniques', 'Medical Ethics', 'Critical Thinking'
  ],
  'Arts & Humanities': [
    'Creative Writing', 'Adobe Creative Suite', 'Drawing/Illustration', 'Typography',
    'Color Theory', 'Storytelling', 'Research', 'Critical Analysis',
    'Digital Art', 'Photography', 'Video Editing', 'Communication'
  ],
  'Social Sciences': [
    'Research Methods', 'Statistical Analysis', 'Psychology Concepts', 'Counseling',
    'Active Listening', 'Empathy', 'Survey Design', 'Interview Skills',
    'Data Interpretation', 'Writing Reports', 'Presentation', 'Ethics'
  ],
  'Science & Research': [
    'Laboratory Techniques', 'Scientific Method', 'Data Analysis', 'Research Design',
    'Statistical Software', 'Scientific Writing', 'Critical Thinking', 'Experimentation',
    'Microscopy', 'Chemical Analysis', 'Report Writing', 'Literature Review'
  ],
  'Law & Legal': [
    'Legal Research', 'Legal Writing', 'Critical Analysis', 'Argumentation',
    'Case Analysis', 'Public Speaking', 'Negotiation', 'Ethics',
    'Contract Review', 'Attention to Detail', 'Logic', 'Persuasion'
  ],
  'Education': [
    'Lesson Planning', 'Classroom Management', 'Communication', 'Patience',
    'Curriculum Design', 'Assessment Creation', 'Public Speaking', 'Mentoring',
    'Educational Technology', 'Differentiation', 'Student Engagement', 'Leadership'
  ],
  'IT & Tech': [
    'Programming Languages', 'Network Administration', 'Cybersecurity', 'Database Management',
    'Cloud Platforms (AWS, Azure)', 'Linux/Unix', 'Troubleshooting', 'System Analysis',
    'DevOps Tools', 'Scripting', 'IT Support', 'Security Protocols'
  ],
  'Architecture': [
    'CAD (AutoCAD, Revit)', 'Sketching', 'Model Making', '3D Rendering',
    'Structural Analysis', 'Design Principles', 'Building Codes', 'Spatial Awareness',
    'Material Knowledge', 'Project Coordination', 'Sustainability Design', 'BIM Software'
  ],
  'Environment': [
    'Environmental Assessment', 'GIS Software', 'Data Collection', 'Sustainability Analysis',
    'Field Research', 'Environmental Regulations', 'Report Writing', 'Conservation Planning',
    'Climate Data Analysis', 'Ecology Knowledge', 'Project Management', 'Policy Analysis'
  ],
  'Media & Film': [
    'Video Editing (Premiere, Final Cut)', 'Cinematography', 'Scriptwriting', 'Storyboarding',
    'Audio Production', 'Journalism', 'Photography', 'Social Media',
    'Adobe Creative Suite', 'Broadcasting', 'Content Strategy', 'Interview Skills'
  ]
};

// Department-specific academic strengths
const DEPARTMENT_ACADEMIC_STRENGTHS: Record<string, string[]> = {
  'Engineering': [
    'Mathematics', 'Physics', 'Computer Science', 'Chemistry',
    'Calculus', 'Algebra', 'Geometry', 'Statistics',
    'Engineering Courses', 'Applied Mathematics', 'Technology', 'Logic'
  ],
  'Business': [
    'Mathematics', 'Economics', 'Statistics', 'Business Studies',
    'Accounting', 'Finance', 'Marketing', 'Management',
    'Public Speaking', 'English', 'Communication', 'Social Studies'
  ],
  'Medicine': [
    'Biology', 'Chemistry', 'Anatomy & Physiology', 'Physics',
    'Organic Chemistry', 'Biochemistry', 'Mathematics', 'Psychology',
    'Health Sciences', 'Microbiology', 'Genetics', 'Pharmacology'
  ],
  'Arts & Humanities': [
    'English', 'Literature', 'History', 'Arts',
    'Writing', 'Philosophy', 'Languages', 'Cultural Studies',
    'Creative Writing', 'Visual Arts', 'Music', 'Drama'
  ],
  'Social Sciences': [
    'Psychology', 'Sociology', 'History', 'Political Science',
    'Economics', 'Anthropology', 'Geography', 'Philosophy',
    'Statistics', 'Research Methods', 'English', 'Social Studies'
  ],
  'Science & Research': [
    'Biology', 'Chemistry', 'Physics', 'Mathematics',
    'Environmental Science', 'Genetics', 'Biochemistry', 'Microbiology',
    'Research Methods', 'Statistics', 'Laboratory Sciences', 'Earth Science'
  ],
  'Law & Legal': [
    'English', 'History', 'Political Science', 'Philosophy',
    'Debate', 'Writing', 'Logic', 'Ethics',
    'Government', 'Economics', 'Communication', 'Social Studies'
  ],
  'Education': [
    'Education Theory', 'Psychology', 'English', 'Subject Specialization',
    'Child Development', 'Teaching Methods', 'Curriculum Design', 'Communication',
    'Classroom Management', 'Educational Psychology', 'Assessment', 'Technology'
  ],
  'IT & Tech': [
    'Computer Science', 'Information Technology', 'Mathematics', 'Logic',
    'Programming', 'Networking', 'Database Systems', 'Cybersecurity',
    'Software Engineering', 'Web Development', 'System Administration', 'Cloud Computing'
  ],
  'Architecture': [
    'Mathematics', 'Physics', 'Arts', 'Geometry',
    'Design', 'Engineering Drawing', 'Structural Analysis', 'Building Technology',
    'History of Architecture', 'Environmental Science', 'Urban Planning', 'Computer Graphics'
  ],
  'Environment': [
    'Environmental Science', 'Biology', 'Chemistry', 'Earth Science',
    'Ecology', 'Geography', 'Physics', 'Statistics',
    'Conservation', 'Climate Science', 'Sustainability', 'Policy Studies'
  ],
  'Media & Film': [
    'Media Studies', 'English', 'Film Studies', 'Communication',
    'Journalism', 'Visual Arts', 'Photography', 'Writing',
    'Broadcasting', 'Digital Media', 'Cinematography', 'Cultural Studies'
  ]
};

// Generic interests for Undecided path
const GENERIC_INTERESTS = [
  'Technology', 'Art', 'Science', 'Medicine', 'Business', 'Writing',
  'Design', 'Sports', 'Music', 'Nature', 'Helping People', 'Building Things',
  'Research', 'Teaching', 'Problem-solving', 'Creative Work', 'Numbers & Data', 'Public Speaking'
];

export function ProfileForm({ hasSkills, onSubmit, onGoBack }: ProfileFormProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [showUndecidedFlow, setShowUndecidedFlow] = useState(false);
  const [genericInterests, setGenericInterests] = useState<string[]>([]);
  const [profile, setProfile] = useState<StudentProfile>({
    interests: [],
    skills: [],
    academicStrengths: [],
    gradeLevel: '',
    preferredDepartment: ''
  });

  const totalSlides = hasSkills ? 4 : 3;

  // Get department-specific options
  const getInterests = () => {
    if (!profile.preferredDepartment || profile.preferredDepartment === 'Undecided') {
      return GENERIC_INTERESTS;
    }
    return DEPARTMENT_INTERESTS[profile.preferredDepartment] || GENERIC_INTERESTS;
  };

  const getSkills = () => {
    if (!profile.preferredDepartment || profile.preferredDepartment === 'Undecided') {
      return ['Coding', 'Writing', 'Public Speaking', 'Problem-solving', 'Leadership',
              'Data Analysis', 'Creative Thinking', 'Communication', 'Teamwork', 'Critical Thinking'];
    }
    return DEPARTMENT_SKILLS[profile.preferredDepartment] || [];
  };

  const getAcademicStrengths = () => {
    if (!profile.preferredDepartment || profile.preferredDepartment === 'Undecided') {
      return ['Mathematics', 'Science', 'English', 'History', 'Arts', 'Computer Science',
              'Biology', 'Chemistry', 'Physics', 'Economics', 'Psychology', 'Languages'];
    }
    return DEPARTMENT_ACADEMIC_STRENGTHS[profile.preferredDepartment] || [];
  };

  // Suggest department based on generic interests
  const suggestDepartment = (interests: string[]) => {
    const suggestions: Record<string, number> = {};

    interests.forEach(interest => {
      if (['Technology', 'Building Things', 'Problem-solving'].includes(interest)) {
        suggestions['Engineering'] = (suggestions['Engineering'] || 0) + 1;
        suggestions['IT & Tech'] = (suggestions['IT & Tech'] || 0) + 1;
      }
      if (['Business', 'Numbers & Data'].includes(interest)) {
        suggestions['Business'] = (suggestions['Business'] || 0) + 1;
      }
      if (['Science', 'Medicine', 'Helping People'].includes(interest)) {
        suggestions['Medicine'] = (suggestions['Medicine'] || 0) + 1;
        suggestions['Science & Research'] = (suggestions['Science & Research'] || 0) + 1;
      }
      if (['Art', 'Design', 'Music', 'Creative Work', 'Writing'].includes(interest)) {
        suggestions['Arts & Humanities'] = (suggestions['Arts & Humanities'] || 0) + 1;
        suggestions['Media & Film'] = (suggestions['Media & Film'] || 0) + 1;
      }
      if (['Helping People', 'Public Speaking'].includes(interest)) {
        suggestions['Social Sciences'] = (suggestions['Social Sciences'] || 0) + 1;
      }
      if (['Teaching'].includes(interest)) {
        suggestions['Education'] = (suggestions['Education'] || 0) + 1;
      }
      if (['Nature'].includes(interest)) {
        suggestions['Environment'] = (suggestions['Environment'] || 0) + 1;
      }
    });

    const sortedSuggestions = Object.entries(suggestions)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 3)
      .map(([dept]) => dept);

    return sortedSuggestions;
  };

  const toggleSelection = (category: keyof StudentProfile, value: string) => {
    setProfile(prev => {
      const current = prev[category] as string[];
      if (current.includes(value)) {
        return { ...prev, [category]: current.filter(v => v !== value) };
      }
      return { ...prev, [category]: [...current, value] };
    });
  };

  const toggleGenericInterest = (interest: string) => {
    setGenericInterests(prev =>
      prev.includes(interest) ? prev.filter(i => i !== interest) : [...prev, interest]
    );
  };

  const handleDepartmentSelection = (deptName: string) => {
    if (deptName === 'Undecided') {
      setShowUndecidedFlow(true);
      setProfile(prev => ({ ...prev, preferredDepartment: '' }));
    } else {
      setProfile(prev => ({ ...prev, preferredDepartment: deptName }));
      setShowUndecidedFlow(false);
    }
  };

  const handleUndecidedNext = () => {
    const suggestions = suggestDepartment(genericInterests);
    // For now, just auto-select the top suggestion
    if (suggestions.length > 0) {
      setProfile(prev => ({ ...prev, preferredDepartment: suggestions[0] }));
      setShowUndecidedFlow(false);
      setCurrentSlide(1); // Move to interests slide
    }
  };

  const canProceed = () => {
    if (currentSlide === 0) return profile.preferredDepartment !== '' || showUndecidedFlow;
    if (currentSlide === 1) return profile.interests.length > 0;
    if (currentSlide === 2 && hasSkills) return profile.skills.length > 0;
    if (currentSlide === 3 && hasSkills) return true;
    return true;
  };

  const handleNext = () => {
    if (currentSlide < totalSlides - 1) {
      setCurrentSlide(currentSlide + 1);
    } else {
      onSubmit(profile);
    }
  };

  const handlePrevious = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
    } else if (showUndecidedFlow) {
      setShowUndecidedFlow(false);
      setGenericInterests([]);
    }
  };

  // Undecided Interest Exploration Flow
  if (showUndecidedFlow) {
    const suggestions = suggestDepartment(genericInterests);

    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-6">
        <div className="max-w-4xl mx-auto">
          <button
            onClick={() => setShowUndecidedFlow(false)}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors mb-4"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Departments
          </button>

          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-full mb-4">
                <Sparkles className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-3xl mb-2">Let's Discover Your Path!</h2>
              <p className="text-gray-600">
                Select the topics that interest you most, and we'll suggest the best departments for you
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-8">
              {GENERIC_INTERESTS.map(interest => (
                <button
                  key={interest}
                  type="button"
                  onClick={() => toggleGenericInterest(interest)}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    genericInterests.includes(interest)
                      ? 'border-indigo-500 bg-indigo-50 text-indigo-700 shadow-sm'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  {interest}
                </button>
              ))}
            </div>

            <div className="text-sm text-gray-500 text-center mb-6">
              {genericInterests.length} interest{genericInterests.length !== 1 ? 's' : ''} selected
            </div>

            {genericInterests.length >= 3 && suggestions.length > 0 && (
              <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-6 mb-6 border-2 border-indigo-200">
                <h3 className="text-lg mb-3 text-gray-900 flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-indigo-600" />
                  Suggested Departments for You
                </h3>
                <div className="grid md:grid-cols-3 gap-3">
                  {suggestions.map(deptName => {
                    const dept = DEPARTMENTS.find(d => d.name === deptName);
                    return dept ? (
                      <button
                        key={dept.name}
                        onClick={() => {
                          setProfile(prev => ({ ...prev, preferredDepartment: dept.name }));
                          setShowUndecidedFlow(false);
                          setCurrentSlide(1);
                        }}
                        className="p-4 bg-white rounded-lg border-2 border-indigo-300 hover:border-indigo-500 hover:shadow-md transition-all text-left"
                      >
                        <div className="text-2xl mb-1">{dept.icon}</div>
                        <div className="text-sm text-gray-900">{dept.name}</div>
                      </button>
                    ) : null;
                  })}
                </div>
              </div>
            )}

            <button
              onClick={handleUndecidedNext}
              disabled={genericInterests.length < 3}
              className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 rounded-lg hover:from-indigo-700 hover:to-purple-700 transition-all shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              Continue with Suggestions
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-6">
      <div className="max-w-4xl mx-auto">
        {/* Back Button */}
        <button
          onClick={onGoBack}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors mb-4"
        >
          <ArrowLeft className="w-5 h-5" />
          Go Back to Login
        </button>

        {/* Department Badge */}
        {profile.preferredDepartment && (
          <div className="mb-4 flex items-center justify-center">
            <div className="bg-white rounded-full px-6 py-2 shadow-md flex items-center gap-2">
              <Building2 className="w-4 h-4 text-indigo-600" />
              <span className="font-semibold text-gray-800">Department:</span>
              <span className="text-indigo-600">{profile.preferredDepartment}</span>
            </div>
          </div>
        )}

        <div className="bg-white rounded-2xl shadow-xl p-8">
          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-gray-600">Step {currentSlide + 1} of {totalSlides}</span>
              <span className="text-sm text-gray-600">{Math.round(((currentSlide + 1) / totalSlides) * 100)}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-indigo-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${((currentSlide + 1) / totalSlides) * 100}%` }}
              />
            </div>
          </div>

          {/* Slide 0: Department Selection */}
          {currentSlide === 0 && (
            <div className="space-y-6 animate-fadeIn">
              <div>
                <h2 className="text-3xl mb-2">Choose Your Department</h2>
                <p className="text-gray-600">
                  Select the field that interests you most. Not sure? Select "Undecided" to explore!
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {DEPARTMENTS.map(dept => (
                  <button
                    key={dept.name}
                    type="button"
                    onClick={() => handleDepartmentSelection(dept.name)}
                    className={`p-6 rounded-xl border-2 transition-all text-left ${
                      profile.preferredDepartment === dept.name
                        ? 'border-indigo-500 bg-indigo-50 shadow-md'
                        : 'border-gray-200 hover:border-gray-300 hover:shadow'
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <div className="text-4xl">{dept.icon}</div>
                      <div className="flex-1">
                        <div className={`mb-1 ${profile.preferredDepartment === dept.name ? 'text-indigo-700' : ''}`}>
                          {dept.name}
                        </div>
                        <p className="text-sm text-gray-600">{dept.description}</p>
                      </div>
                      {profile.preferredDepartment === dept.name && (
                        <div className="text-indigo-600">✓</div>
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Slide 1: Interests */}
          {currentSlide === 1 && (
            <div className="space-y-6 animate-fadeIn">
              <div>
                <h2 className="text-3xl mb-2">What Are Your Interests?</h2>
                <p className="text-gray-600">
                  {profile.preferredDepartment
                    ? `Select ${profile.preferredDepartment}-related interests that excite you`
                    : 'Select all that apply. Your interests help us match you with suitable careers.'}
                </p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {getInterests().map(interest => (
                  <button
                    key={interest}
                    type="button"
                    onClick={() => toggleSelection('interests', interest)}
                    className={`p-4 rounded-lg border-2 transition-all ${
                      profile.interests.includes(interest)
                        ? 'border-indigo-500 bg-indigo-50 text-indigo-700 shadow-sm'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    {interest}
                  </button>
                ))}
              </div>

              <div className="text-sm text-gray-500 text-center">
                {profile.interests.length} interest{profile.interests.length !== 1 ? 's' : ''} selected
              </div>
            </div>
          )}

          {/* Slide 2: Skills (if hasSkills) or Academic Strengths */}
          {currentSlide === 2 && hasSkills && (
            <div className="space-y-6 animate-fadeIn">
              <div>
                <h2 className="text-3xl mb-2">What Skills Do You Have?</h2>
                <p className="text-gray-600">
                  {profile.preferredDepartment
                    ? `Select your ${profile.preferredDepartment}-related skills`
                    : 'Tell us about your current skills. This helps identify career matches.'}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {getSkills().map(skill => (
                  <button
                    key={skill}
                    type="button"
                    onClick={() => toggleSelection('skills', skill)}
                    className={`p-4 rounded-lg border-2 transition-all text-left ${
                      profile.skills.includes(skill)
                        ? 'border-purple-500 bg-purple-50 text-purple-700 shadow-sm'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    {skill}
                  </button>
                ))}
              </div>

              <div className="text-sm text-gray-500 text-center">
                {profile.skills.length} skill{profile.skills.length !== 1 ? 's' : ''} selected
              </div>
            </div>
          )}

          {currentSlide === 2 && !hasSkills && (
            <div className="space-y-6 animate-fadeIn">
              <div>
                <h2 className="text-3xl mb-2">Academic Strengths (Optional)</h2>
                <p className="text-gray-600">
                  {profile.preferredDepartment
                    ? `Select your academic strengths in ${profile.preferredDepartment}-related subjects`
                    : 'Share your favorite subjects or areas where you excel academically.'}
                </p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {getAcademicStrengths().map(strength => (
                  <button
                    key={strength}
                    type="button"
                    onClick={() => toggleSelection('academicStrengths', strength)}
                    className={`p-4 rounded-lg border-2 transition-all ${
                      profile.academicStrengths.includes(strength)
                        ? 'border-green-500 bg-green-50 text-green-700 shadow-sm'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    {strength}
                  </button>
                ))}
              </div>

              <div className="text-sm text-gray-500 text-center">
                {profile.academicStrengths.length} strength{profile.academicStrengths.length !== 1 ? 's' : ''} selected
              </div>
            </div>
          )}

          {/* Slide 3: Academic Strengths (only if hasSkills) */}
          {currentSlide === 3 && hasSkills && (
            <div className="space-y-6 animate-fadeIn">
              <div>
                <h2 className="text-3xl mb-2">Academic Strengths (Optional)</h2>
                <p className="text-gray-600">
                  {profile.preferredDepartment
                    ? `Select your academic strengths in ${profile.preferredDepartment}-related subjects`
                    : 'Share your favorite subjects or areas where you excel academically.'}
                </p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {getAcademicStrengths().map(strength => (
                  <button
                    key={strength}
                    type="button"
                    onClick={() => toggleSelection('academicStrengths', strength)}
                    className={`p-4 rounded-lg border-2 transition-all ${
                      profile.academicStrengths.includes(strength)
                        ? 'border-green-500 bg-green-50 text-green-700 shadow-sm'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    {strength}
                  </button>
                ))}
              </div>

              <div className="text-sm text-gray-500 text-center">
                {profile.academicStrengths.length} strength{profile.academicStrengths.length !== 1 ? 's' : ''} selected
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="mt-8 flex gap-4">
            <button
              type="button"
              onClick={handlePrevious}
              disabled={currentSlide === 0}
              className="flex items-center gap-2 px-6 py-3 border-2 border-gray-300 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-5 h-5" />
              Previous
            </button>

            <button
              type="button"
              onClick={handleNext}
              disabled={!canProceed()}
              className="flex-1 bg-indigo-600 text-white py-3 rounded-lg hover:bg-indigo-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {currentSlide === totalSlides - 1 ? 'Get My Recommendations' : 'Next'}
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
