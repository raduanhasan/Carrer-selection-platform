import { StudentProfile } from './ProfileForm';

export interface Career {
  title: string;
  department: string;
  matchScore: number;
  requiredSkills: string[];
  description: string;
  avgSalary: string;
}

export interface LearningPath {
  title: string;
  type: 'course' | 'certification' | 'project' | 'internship';
  platform: string;
  duration: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  description: string;
  objectives: string[];
  prerequisites: string;
  skillsGained: string[];
  rating?: number;
  nextSteps?: string;
  focusAreas: string[];
}

const CAREER_DATABASE: Record<string, Career[]> = {
  Engineering: [
    { title: 'Software Engineer', department: 'Engineering', matchScore: 0, requiredSkills: ['Programming (Python, Java, C++)', 'Problem-solving', 'Data Analysis'], description: 'Design and develop software applications', avgSalary: '$95k-$150k' },
    { title: 'Data Scientist', department: 'Engineering', matchScore: 0, requiredSkills: ['Data Analysis', 'Programming (Python, Java, C++)', 'Mathematical Analysis'], description: 'Analyze complex data to drive decisions', avgSalary: '$100k-$160k' },
    { title: 'Civil Engineer', department: 'Engineering', matchScore: 0, requiredSkills: ['Problem-solving', 'CAD Software', 'Project Management'], description: 'Design and supervise infrastructure projects', avgSalary: '$70k-$110k' },
    { title: 'Robotics Engineer', department: 'Engineering', matchScore: 0, requiredSkills: ['Programming (Python, Java, C++)', 'Problem-solving', 'Systems Thinking'], description: 'Design and build robotic systems', avgSalary: '$85k-$140k' },
  ],
  Business: [
    { title: 'Marketing Manager', department: 'Business', matchScore: 0, requiredSkills: ['Marketing Strategy', 'Data Analytics', 'Public Speaking'], description: 'Lead marketing campaigns and strategies', avgSalary: '$75k-$130k' },
    { title: 'Entrepreneur', department: 'Business', matchScore: 0, requiredSkills: ['Leadership', 'Strategic Planning', 'Public Speaking'], description: 'Build and grow your own business', avgSalary: 'Variable' },
    { title: 'Financial Analyst', department: 'Business', matchScore: 0, requiredSkills: ['Financial Analysis', 'Excel/Spreadsheets', 'Data Analytics'], description: 'Analyze financial data for investment decisions', avgSalary: '$65k-$115k' },
    { title: 'Product Manager', department: 'Business', matchScore: 0, requiredSkills: ['Leadership', 'Project Management', 'Strategic Planning'], description: 'Guide product development and strategy', avgSalary: '$90k-$150k' },
  ],
  Medicine: [
    { title: 'Doctor', department: 'Medicine', matchScore: 0, requiredSkills: ['Clinical Skills', 'Patient Communication', 'Critical Thinking'], description: 'Diagnose and treat medical conditions', avgSalary: '$200k-$400k' },
    { title: 'Pharmacist', department: 'Medicine', matchScore: 0, requiredSkills: ['Medical Terminology', 'Patient Communication', 'Attention to Detail'], description: 'Dispense medications and advise on health', avgSalary: '$120k-$160k' },
    { title: 'Medical Researcher', department: 'Medicine', matchScore: 0, requiredSkills: ['Research Methods', 'Lab Techniques', 'Critical Thinking'], description: 'Conduct research to advance medical knowledge', avgSalary: '$80k-$130k' },
    { title: 'Nurse Practitioner', department: 'Medicine', matchScore: 0, requiredSkills: ['Patient Communication', 'Clinical Skills', 'Empathy'], description: 'Provide advanced patient care', avgSalary: '$100k-$130k' },
  ],
  'Arts & Humanities': [
    { title: 'UX Designer', department: 'Arts & Humanities', matchScore: 0, requiredSkills: ['Adobe Creative Suite', 'Digital Art', 'Communication'], description: 'Design user experiences for digital products', avgSalary: '$75k-$130k' },
    { title: 'Content Writer', department: 'Arts & Humanities', matchScore: 0, requiredSkills: ['Creative Writing', 'Storytelling', 'Communication'], description: 'Create engaging written content', avgSalary: '$50k-$85k' },
    { title: 'Art Director', department: 'Arts & Humanities', matchScore: 0, requiredSkills: ['Adobe Creative Suite', 'Creative Thinking', 'Communication'], description: 'Lead creative vision for projects', avgSalary: '$80k-$140k' },
    { title: 'Historian', department: 'Arts & Humanities', matchScore: 0, requiredSkills: ['Research', 'Creative Writing', 'Critical Analysis'], description: 'Research and interpret historical events', avgSalary: '$55k-$95k' },
  ],
  'Social Sciences': [
    { title: 'Psychologist', department: 'Social Sciences', matchScore: 0, requiredSkills: ['Counseling', 'Active Listening', 'Research Methods'], description: 'Study and treat mental health', avgSalary: '$75k-$120k' },
    { title: 'Economist', department: 'Social Sciences', matchScore: 0, requiredSkills: ['Statistical Analysis', 'Research Methods', 'Data Interpretation'], description: 'Analyze economic trends and policies', avgSalary: '$85k-$140k' },
    { title: 'Sociologist', department: 'Social Sciences', matchScore: 0, requiredSkills: ['Research Methods', 'Survey Design', 'Data Interpretation'], description: 'Study society and social behavior', avgSalary: '$60k-$100k' },
    { title: 'Urban Planner', department: 'Social Sciences', matchScore: 0, requiredSkills: ['Research Methods', 'Survey Design', 'Presentation'], description: 'Design and develop urban spaces', avgSalary: '$70k-$110k' },
  ],
  'Science & Research': [
    { title: 'Research Scientist', department: 'Science & Research', matchScore: 0, requiredSkills: ['Laboratory Techniques', 'Scientific Method', 'Data Analysis'], description: 'Conduct scientific research and experiments', avgSalary: '$70k-$140k' },
    { title: 'Biotechnology Specialist', department: 'Science & Research', matchScore: 0, requiredSkills: ['Laboratory Techniques', 'Data Analysis', 'Scientific Writing'], description: 'Apply biological processes to develop products', avgSalary: '$55k-$120k' },
    { title: 'Environmental Scientist', department: 'Science & Research', matchScore: 0, requiredSkills: ['Laboratory Techniques', 'Data Analysis', 'Research Design'], description: 'Study and protect the environment', avgSalary: '$50k-$105k' },
    { title: 'Chemistry Researcher', department: 'Science & Research', matchScore: 0, requiredSkills: ['Chemical Analysis', 'Laboratory Techniques', 'Scientific Method'], description: 'Research chemical processes and compounds', avgSalary: '$65k-$125k' },
  ],
  'Law & Legal': [
    { title: 'Attorney', department: 'Law & Legal', matchScore: 0, requiredSkills: ['Legal Research', 'Legal Writing', 'Argumentation'], description: 'Represent clients in legal matters', avgSalary: '$70k-$200k+' },
    { title: 'Paralegal', department: 'Law & Legal', matchScore: 0, requiredSkills: ['Legal Research', 'Legal Writing', 'Attention to Detail'], description: 'Assist lawyers with legal research and documents', avgSalary: '$40k-$85k' },
    { title: 'Legal Consultant', department: 'Law & Legal', matchScore: 0, requiredSkills: ['Legal Research', 'Critical Analysis', 'Negotiation'], description: 'Provide expert legal advice to organizations', avgSalary: '$80k-$250k+' },
    { title: 'Corporate Lawyer', department: 'Law & Legal', matchScore: 0, requiredSkills: ['Contract Review', 'Legal Writing', 'Negotiation'], description: 'Handle legal matters for corporations', avgSalary: '$90k-$220k' },
  ],
  'Education': [
    { title: 'Teacher (K-12)', department: 'Education', matchScore: 0, requiredSkills: ['Lesson Planning', 'Classroom Management', 'Communication'], description: 'Educate students in primary or secondary school', avgSalary: '$40k-$80k' },
    { title: 'College Professor', department: 'Education', matchScore: 0, requiredSkills: ['Public Speaking', 'Curriculum Design', 'Research'], description: 'Teach and conduct research at university level', avgSalary: '$60k-$180k+' },
    { title: 'Instructional Designer', department: 'Education', matchScore: 0, requiredSkills: ['Curriculum Design', 'Educational Technology', 'Communication'], description: 'Design educational programs and experiences', avgSalary: '$55k-$110k' },
    { title: 'School Counselor', department: 'Education', matchScore: 0, requiredSkills: ['Counseling', 'Active Listening', 'Mentoring'], description: 'Guide students in academic and personal development', avgSalary: '$50k-$85k' },
  ],
  'IT & Tech': [
    { title: 'Cybersecurity Analyst', department: 'IT & Tech', matchScore: 0, requiredSkills: ['Cybersecurity', 'Network Administration', 'Troubleshooting'], description: 'Protect systems from cyber threats', avgSalary: '$70k-$160k' },
    { title: 'Cloud Engineer', department: 'IT & Tech', matchScore: 0, requiredSkills: ['Cloud Platforms (AWS, Azure)', 'Programming Languages', 'DevOps Tools'], description: 'Design and manage cloud infrastructure', avgSalary: '$80k-$170k' },
    { title: 'Network Administrator', department: 'IT & Tech', matchScore: 0, requiredSkills: ['Network Administration', 'Troubleshooting', 'Linux/Unix'], description: 'Maintain and optimize computer networks', avgSalary: '$50k-$100k' },
    { title: 'DevOps Engineer', department: 'IT & Tech', matchScore: 0, requiredSkills: ['DevOps Tools', 'Cloud Platforms (AWS, Azure)', 'Scripting'], description: 'Automate software deployment and infrastructure', avgSalary: '$85k-$165k' },
  ],
  'Architecture': [
    { title: 'Architect', department: 'Architecture', matchScore: 0, requiredSkills: ['CAD (AutoCAD, Revit)', 'Design Principles', 'Sketching'], description: 'Design buildings and oversee construction', avgSalary: '$60k-$140k' },
    { title: 'Urban Planner', department: 'Architecture', matchScore: 0, requiredSkills: ['CAD (AutoCAD, Revit)', 'Design Principles', 'Project Coordination'], description: 'Plan and design land use for communities', avgSalary: '$55k-$110k' },
    { title: 'Interior Designer', department: 'Architecture', matchScore: 0, requiredSkills: ['CAD (AutoCAD, Revit)', 'Design Principles', 'Material Knowledge'], description: 'Create functional and aesthetic interior spaces', avgSalary: '$40k-$95k' },
    { title: 'Landscape Architect', department: 'Architecture', matchScore: 0, requiredSkills: ['CAD (AutoCAD, Revit)', 'Sketching', 'Sustainability Design'], description: 'Design outdoor spaces and landscapes', avgSalary: '$55k-$110k' },
  ],
  'Environment': [
    { title: 'Conservation Scientist', department: 'Environment', matchScore: 0, requiredSkills: ['Environmental Assessment', 'Field Research', 'Data Collection'], description: 'Manage and protect natural resources', avgSalary: '$50k-$95k' },
    { title: 'Renewable Energy Engineer', department: 'Environment', matchScore: 0, requiredSkills: ['Sustainability Analysis', 'Project Management', 'Data Collection'], description: 'Develop sustainable energy solutions', avgSalary: '$65k-$130k' },
    { title: 'Sustainability Consultant', department: 'Environment', matchScore: 0, requiredSkills: ['Sustainability Analysis', 'Report Writing', 'Policy Analysis'], description: 'Advise organizations on environmental practices', avgSalary: '$55k-$120k' },
    { title: 'Environmental Engineer', department: 'Environment', matchScore: 0, requiredSkills: ['Environmental Assessment', 'Data Collection', 'Project Management'], description: 'Develop solutions to environmental problems', avgSalary: '$60k-$120k' },
  ],
  'Media & Film': [
    { title: 'Film Director', department: 'Media & Film', matchScore: 0, requiredSkills: ['Cinematography', 'Scriptwriting', 'Storyboarding'], description: 'Oversee creative aspects of film production', avgSalary: '$40k-$250k+' },
    { title: 'Video Editor', department: 'Media & Film', matchScore: 0, requiredSkills: ['Video Editing (Premiere, Final Cut)', 'Audio Production', 'Adobe Creative Suite'], description: 'Edit and assemble recorded footage', avgSalary: '$40k-$110k' },
    { title: 'Broadcast Journalist', department: 'Media & Film', matchScore: 0, requiredSkills: ['Journalism', 'Scriptwriting', 'Interview Skills'], description: 'Research and report news for TV, radio, or digital media', avgSalary: '$30k-$150k+' },
    { title: 'Content Creator', department: 'Media & Film', matchScore: 0, requiredSkills: ['Social Media', 'Video Editing (Premiere, Final Cut)', 'Content Strategy'], description: 'Create engaging digital content for various platforms', avgSalary: '$35k-$100k' },
  ],
};

const LEARNING_PATHS: Record<string, LearningPath[]> = {
  Engineering: [
    {
      title: 'Intro to Programming',
      type: 'course',
      platform: 'Coursera',
      duration: '6 weeks',
      difficulty: 'Beginner',
      description: 'Learn the fundamentals of programming using Python. Perfect for absolute beginners with no coding experience.',
      objectives: ['Understand basic programming concepts', 'Write simple Python programs', 'Learn debugging techniques', 'Build mini projects'],
      prerequisites: 'None - designed for complete beginners',
      skillsGained: ['Python basics', 'Problem-solving', 'Algorithmic thinking', 'Code debugging'],
      rating: 4.8,
      nextSteps: 'Progress to Data Structures & Algorithms or specialize in Web Development',
      focusAreas: ['Master syntax and basic data types', 'Practice with coding exercises daily', 'Build small projects to apply concepts', 'Learn to read error messages effectively']
    },
    {
      title: 'Data Structures & Algorithms',
      type: 'course',
      platform: 'edX',
      duration: '8 weeks',
      difficulty: 'Intermediate',
      description: 'Master essential data structures and algorithms crucial for technical interviews and efficient coding.',
      objectives: ['Implement arrays, linked lists, trees, graphs', 'Apply sorting and searching algorithms', 'Analyze time complexity', 'Solve coding challenges'],
      prerequisites: 'Basic programming knowledge in any language',
      skillsGained: ['Data structures', 'Algorithm design', 'Complexity analysis', 'Technical interview skills'],
      rating: 4.7,
      nextSteps: 'Apply for Software Engineering internships or advanced systems courses',
      focusAreas: ['Practice problem-solving daily', 'Understand time/space complexity', 'Study common algorithms patterns', 'Prepare for technical interviews']
    },
    {
      title: 'CAD Design Fundamentals',
      type: 'certification',
      platform: 'LinkedIn Learning',
      duration: '4 weeks',
      difficulty: 'Beginner',
      description: 'Get certified in AutoCAD and learn to create professional 2D and 3D technical drawings.',
      objectives: ['Master AutoCAD interface and tools', 'Create 2D technical drawings', 'Design 3D models', 'Prepare drawings for production'],
      prerequisites: 'Basic computer skills',
      skillsGained: ['AutoCAD proficiency', '2D/3D modeling', 'Technical drawing', 'Design visualization'],
      
      rating: 4.6,
      nextSteps: 'Pursue advanced CAD certifications or Civil Engineering projects'
    ,
      focusAreas: ['Master basic drawing tools first', 'Practice with sample projects', 'Learn keyboard shortcuts for efficiency', 'Build a portfolio of designs']
    },
    {
      title: 'Robotics Club Project',
      type: 'project',
      platform: 'Local University',
      duration: '12 weeks',
      difficulty: 'Intermediate',
      description: 'Join a collaborative robotics project to build an autonomous robot from scratch using Arduino and sensors.',
      objectives: ['Design robot mechanics', 'Program robot behavior', 'Integrate sensors and actuators', 'Present at robotics competition'],
      prerequisites: 'Basic programming and electronics knowledge',
      skillsGained: ['Robotics engineering', 'Arduino programming', 'Team collaboration', 'Hardware integration'],
      nextSteps: 'Compete in robotics competitions or pursue Mechatronics Engineering'
    ,
      focusAreas: ['Focus on hands-on building', 'Learn Arduino programming basics', 'Collaborate with team members', 'Document your progress']
    },
    {
      title: 'Software Engineering Internship',
      type: 'internship',
      platform: 'Tech Companies',
      duration: '3 months',
      difficulty: 'Advanced',
      description: 'Gain real-world experience working on production codebases at leading tech companies.',
      objectives: ['Contribute to production code', 'Learn agile development', 'Collaborate with senior engineers', 'Ship features to users'],
      prerequisites: 'Proficiency in at least one programming language, data structures knowledge',
      skillsGained: ['Professional coding', 'Version control (Git)', 'Code reviews', 'Agile methodologies'],
      nextSteps: 'Full-time Software Engineer positions or specialized engineering roles'
    ,
      focusAreas: ['Write clean, documented code', 'Learn version control workflows', 'Ask questions and seek feedback', 'Build professional relationships']
    },
  ],
  Business: [
    {
      title: 'Business Strategy Basics',
      type: 'course',
      platform: 'Coursera',
      duration: '4 weeks',
      difficulty: 'Beginner',
      description: 'Learn fundamental business strategy frameworks used by Fortune 500 companies and startups.',
      objectives: ['Analyze market opportunities', 'Develop competitive strategies', 'Create business models', 'Study real case examples'],
      prerequisites: 'None - suitable for beginners',
      skillsGained: ['Strategic thinking', 'Market analysis', 'Business planning', 'Competitive analysis'],
      
      rating: 4.9,
      nextSteps: 'Advanced MBA courses or Startup Simulation Project'
    ,
      focusAreas: ['Study real company case studies', 'Practice frameworks on current businesses', 'Network with business professionals', 'Apply concepts to daily observations']
    },
    {
      title: 'Excel for Business',
      type: 'course',
      platform: 'LinkedIn Learning',
      duration: '3 weeks',
      difficulty: 'Beginner',
      description: 'Master Excel skills essential for business analysis, from basic formulas to pivot tables and dashboards.',
      objectives: ['Use advanced formulas and functions', 'Create pivot tables', 'Build interactive dashboards', 'Automate tasks with macros'],
      prerequisites: 'Basic computer skills',
      skillsGained: ['Excel proficiency', 'Data visualization', 'Business analytics', 'Spreadsheet automation'],
      
      rating: 4.7,
      nextSteps: 'Progress to data analysis tools like Power BI or SQL'
    ,
      focusAreas: ['Master formulas through daily practice', 'Build real-world dashboards', 'Learn shortcuts to improve speed', 'Analyze actual business data']
    },
    {
      title: 'Digital Marketing Certificate',
      type: 'certification',
      platform: 'Google',
      duration: '6 weeks',
      difficulty: 'Intermediate',
      description: 'Earn a Google certification in digital marketing covering SEO, social media, analytics, and advertising.',
      objectives: ['Master SEO fundamentals', 'Run social media campaigns', 'Use Google Analytics', 'Create ad campaigns'],
      prerequisites: 'Basic understanding of marketing concepts',
      skillsGained: ['SEO optimization', 'Social media marketing', 'Google Ads', 'Analytics'],
      
      rating: 4.8,
      nextSteps: 'Marketing Manager roles or start freelance consulting'
    ,
      focusAreas: ['Create your own test campaigns', 'Track and analyze metrics weekly', 'Stay updated on platform changes', 'Build a portfolio of campaigns']
    },
    {
      title: 'Startup Simulation Project',
      type: 'project',
      platform: 'Incubator Programs',
      duration: '8 weeks',
      difficulty: 'Advanced',
      description: 'Launch a simulated startup from idea to pitch, experiencing real entrepreneurial challenges.',
      objectives: ['Develop business idea', 'Create financial projections', 'Build MVP prototype', 'Pitch to investors'],
      prerequisites: 'Business fundamentals and strong motivation',
      skillsGained: ['Entrepreneurship', 'Financial modeling', 'Pitching', 'Product development'],
      nextSteps: 'Launch your own startup or join early-stage companies'
    ,
      focusAreas: ['Focus on solving real problems', 'Validate ideas with potential customers', 'Learn to pivot quickly', 'Build an MVP mindset']
    },
    {
      title: 'Marketing Internship',
      type: 'internship',
      platform: 'Companies',
      duration: '3 months',
      difficulty: 'Intermediate',
      description: 'Work with marketing teams to execute campaigns, analyze metrics, and develop marketing strategies.',
      objectives: ['Execute marketing campaigns', 'Analyze campaign performance', 'Create content', 'Learn marketing tools'],
      prerequisites: 'Basic marketing knowledge',
      skillsGained: ['Campaign management', 'Content creation', 'Marketing analytics', 'Professional networking'],
      nextSteps: 'Marketing Coordinator or Marketing Manager positions'
    ,
      focusAreas: ["Learn the company's target audience", 'Master marketing tools and platforms', 'Track campaign performance metrics', 'Build creative thinking skills']
    },
  ],
  Medicine: [
    {
      title: 'Introduction to Biology',
      type: 'course',
      platform: 'Khan Academy',
      duration: '8 weeks',
      difficulty: 'Beginner',
      description: 'Comprehensive biology fundamentals covering cell biology, genetics, and human anatomy.',
      objectives: ['Understand cell structure and function', 'Learn genetics basics', 'Study human body systems', 'Complete lab simulations'],
      prerequisites: 'None - starts from basics',
      skillsGained: ['Biology fundamentals', 'Scientific thinking', 'Lab techniques', 'Medical vocabulary'],
      
      rating: 4.9,
      nextSteps: 'Medical Terminology or Chemistry courses'
    ,
      focusAreas: ['Understand foundational concepts deeply', 'Use visual aids and diagrams', 'Practice lab techniques safely', 'Connect concepts to real life']
    },
    {
      title: 'Medical Terminology',
      type: 'course',
      platform: 'Coursera',
      duration: '4 weeks',
      difficulty: 'Beginner',
      description: 'Learn the language of medicine including prefixes, suffixes, and root words used in healthcare.',
      objectives: ['Master medical prefixes and suffixes', 'Understand body systems terminology', 'Read medical documents', 'Communicate in healthcare settings'],
      prerequisites: 'None',
      skillsGained: ['Medical vocabulary', 'Healthcare communication', 'Medical documentation', 'Terminology application'],
      
      rating: 4.7,
      nextSteps: 'Pre-med courses or healthcare certifications'
    ,
      focusAreas: ['Create flashcards for daily review', 'Practice pronunciation regularly', 'Learn word roots systematically', 'Apply terms in context']
    },
    {
      title: 'First Aid Certification',
      type: 'certification',
      platform: 'Red Cross',
      duration: '2 days',
      difficulty: 'Beginner',
      description: 'Get certified in CPR, AED, and first aid to handle medical emergencies confidently.',
      objectives: ['Perform CPR correctly', 'Use AED equipment', 'Treat common injuries', 'Respond to emergencies'],
      prerequisites: 'None',
      skillsGained: ['CPR certification', 'First aid skills', 'Emergency response', 'Patient care basics'],
      
      rating: 4.9,
      nextSteps: 'Hospital volunteering or Emergency Medical Technician training'
    ,
      focusAreas: ['Practice hands-on techniques', 'Stay calm under pressure', 'Review emergency protocols', 'Maintain certification currency']
    },
    {
      title: 'Laboratory Research Project',
      type: 'project',
      platform: 'Research Labs',
      duration: '6 months',
      difficulty: 'Advanced',
      description: 'Conduct hands-on research in biomedical labs, contributing to published studies.',
      objectives: ['Design research experiments', 'Conduct lab procedures', 'Analyze research data', 'Co-author research papers'],
      prerequisites: 'Biology and Chemistry coursework, lab experience',
      skillsGained: ['Research methodology', 'Lab techniques', 'Data analysis', 'Scientific writing'],
      nextSteps: 'Graduate research programs or Medical school applications'
    ,
      focusAreas: ['Follow proper lab safety protocols', 'Keep detailed lab notebooks', 'Learn to analyze data critically', 'Collaborate with research team']
    },
    {
      title: 'Hospital Volunteering',
      type: 'internship',
      platform: 'Local Hospitals',
      duration: '3 months',
      difficulty: 'Beginner',
      description: 'Volunteer in hospital departments to gain patient care experience and medical environment exposure.',
      objectives: ['Support patient care', 'Observe medical procedures', 'Develop bedside manner', 'Understand hospital operations'],
      prerequisites: 'First Aid certification recommended, background check required',
      skillsGained: ['Patient interaction', 'Healthcare environment', 'Empathy development', 'Medical observation'],
      nextSteps: 'Nursing programs, pre-med track, or healthcare careers'
    ,
      focusAreas: ['Observe and learn from professionals', 'Develop compassion and empathy', 'Understand hospital workflows', 'Maintain patient confidentiality']
    },
  ],
  'Arts & Humanities': [
    {
      title: 'Creative Writing 101',
      type: 'course',
      platform: 'Coursera',
      duration: '6 weeks',
      difficulty: 'Beginner',
      description: 'Develop your storytelling skills through fiction, poetry, and creative non-fiction writing.',
      objectives: ['Master storytelling techniques', 'Develop unique voice', 'Give and receive critiques', 'Complete writing portfolio'],
      prerequisites: 'Passion for writing',
      skillsGained: ['Creative writing', 'Storytelling', 'Editing', 'Critical thinking'],
      
      rating: 4.8,
      nextSteps: 'Publishing workshops or Content Writing careers'
    ,
      focusAreas: ['Write every day without exception', 'Read widely across genres', 'Join writing communities for feedback', 'Revise and edit your work']
    },
    {
      title: 'Drawing Fundamentals',
      type: 'course',
      platform: 'Skillshare',
      duration: '4 weeks',
      difficulty: 'Beginner',
      description: 'Learn essential drawing techniques from perspective to shading, suitable for complete beginners.',
      objectives: ['Master basic shapes and forms', 'Understand perspective', 'Apply shading techniques', 'Draw from observation'],
      prerequisites: 'None - just pencil and paper',
      skillsGained: ['Drawing techniques', 'Visual observation', 'Artistic expression', 'Creative confidence'],
      
      rating: 4.9,
      nextSteps: 'Digital art courses or Portfolio Building'
    ,
      focusAreas: ['Practice daily even if briefly', "Study master artists' techniques", 'Draw from life regularly', 'Experiment with different styles']
    },
    {
      title: 'UX Design Certificate',
      type: 'certification',
      platform: 'Google',
      duration: '6 months',
      difficulty: 'Intermediate',
      description: 'Comprehensive UX design certification covering user research, wireframing, prototyping, and testing.',
      objectives: ['Conduct user research', 'Create wireframes and prototypes', 'Design user flows', 'Build portfolio projects'],
      prerequisites: 'Basic design interest, no experience required',
      skillsGained: ['UX design', 'Figma proficiency', 'User research', 'Prototyping'],
      
      rating: 4.8,
      nextSteps: 'UX Designer positions or Product Design roles'
    ,
      focusAreas: ['Think from user perspective always', 'Test designs with real users', 'Iterate based on feedback', 'Build a strong portfolio']
    },
    {
      title: 'Portfolio Building Project',
      type: 'project',
      platform: 'Self-directed',
      duration: '8 weeks',
      difficulty: 'Intermediate',
      description: 'Create a professional portfolio showcasing your best creative work across multiple mediums.',
      objectives: ['Curate best work samples', 'Design portfolio website', 'Write project descriptions', 'Present work professionally'],
      prerequisites: 'Some creative work samples',
      skillsGained: ['Portfolio design', 'Personal branding', 'Web design basics', 'Project documentation'],
      nextSteps: 'Apply for design jobs or freelance opportunities'
    ,
      focusAreas: ['Showcase your best work only', 'Tell the story behind each project', 'Keep it simple and navigable', 'Update regularly with new work']
    },
    {
      title: 'Design Studio Internship',
      type: 'internship',
      platform: 'Creative Agencies',
      duration: '3 months',
      difficulty: 'Advanced',
      description: 'Work alongside professional designers on real client projects in creative agencies.',
      objectives: ['Contribute to client projects', 'Learn design workflow', 'Receive mentorship', 'Build professional network'],
      prerequisites: 'Portfolio of design work',
      skillsGained: ['Professional design', 'Client communication', 'Design tools', 'Agency workflow'],
      nextSteps: 'Junior Designer roles or Art Director track'
    ,
      focusAreas: ['Absorb feedback constructively', 'Learn agency workflows and tools', 'Build client communication skills', 'Network with design professionals']
    },
  ],
  'Social Sciences': [
    {
      title: 'Introduction to Psychology',
      type: 'course',
      platform: 'edX',
      duration: '8 weeks',
      difficulty: 'Beginner',
      description: 'Explore fundamental psychological concepts including cognition, behavior, and mental processes.',
      objectives: ['Understand psychological theories', 'Study human behavior', 'Learn research methods', 'Apply psychology to daily life'],
      prerequisites: 'None',
      skillsGained: ['Psychology fundamentals', 'Critical thinking', 'Human behavior analysis', 'Research literacy'],
      
      rating: 4.8,
      nextSteps: 'Advanced psychology courses or Research Methods'
    ,
      focusAreas: ['Apply concepts to real behavior', 'Stay curious about human nature', 'Practice ethical research methods', 'Connect theory to practice']
    },
    {
      title: 'Statistics for Social Sciences',
      type: 'course',
      platform: 'Coursera',
      duration: '6 weeks',
      difficulty: 'Intermediate',
      description: 'Master statistical analysis methods essential for social science research and data interpretation.',
      objectives: ['Perform statistical tests', 'Interpret research data', 'Use SPSS software', 'Design research studies'],
      prerequisites: 'Basic mathematics',
      skillsGained: ['Statistical analysis', 'SPSS proficiency', 'Data interpretation', 'Research design'],
      
      rating: 4.7,
      nextSteps: 'Research Methods Certificate or data analysis roles'
    ,
      focusAreas: ['Practice with real datasets', 'Understand when to use each test', 'Visualize data effectively', 'Learn to interpret results correctly']
    },
    {
      title: 'Research Methods Certificate',
      type: 'certification',
      platform: 'University Programs',
      duration: '12 weeks',
      difficulty: 'Intermediate',
      description: 'Comprehensive training in qualitative and quantitative research methodologies for social sciences.',
      objectives: ['Design research studies', 'Collect and analyze data', 'Write research proposals', 'Present findings'],
      prerequisites: 'Introduction to social science field',
      skillsGained: ['Research design', 'Data collection', 'Analysis methods', 'Academic writing'],
      
      rating: 4.6,
      nextSteps: 'Graduate research programs or analyst positions'
    ,
      focusAreas: ['Design rigorous studies', 'Ensure ethical research practices', 'Master qualitative and quantitative methods', 'Present findings clearly']
    },
    {
      title: 'Community Survey Project',
      type: 'project',
      platform: 'NGOs',
      duration: '8 weeks',
      difficulty: 'Intermediate',
      description: 'Conduct real community surveys to gather data on social issues and present actionable insights.',
      objectives: ['Design survey instruments', 'Collect field data', 'Analyze community needs', 'Present recommendations'],
      prerequisites: 'Basic research knowledge',
      skillsGained: ['Survey design', 'Field research', 'Community engagement', 'Policy recommendations'],
      nextSteps: 'Social Work or Policy Analyst careers'
    ,
      focusAreas: ['Engage respectfully with community', 'Design unbiased survey questions', 'Analyze data for actionable insights', 'Present findings to stakeholders']
    },
    {
      title: 'Social Work Internship',
      type: 'internship',
      platform: 'Non-profits',
      duration: '3 months',
      difficulty: 'Beginner',
      description: 'Work with vulnerable populations while learning social work practices and community support.',
      objectives: ['Support client services', 'Learn case management', 'Develop empathy skills', 'Understand social systems'],
      prerequisites: 'Passion for helping others, background check',
      skillsGained: ['Social work basics', 'Client interaction', 'Case documentation', 'Community resources'],
      nextSteps: 'Social Work degree programs or counseling careers'
    ,
      focusAreas: ['Develop active listening skills', 'Maintain professional boundaries', 'Learn case management systems', 'Practice cultural sensitivity']
    },
  ],
  'Science & Research': [
    {
      title: 'Introduction to Research Methods',
      type: 'course',
      platform: 'Coursera',
      duration: '6 weeks',
      difficulty: 'Beginner',
      description: 'Learn fundamental research methodologies and scientific techniques.',
      objectives: ['Understand scientific method', 'Design experiments', 'Collect and analyze data', 'Write research reports'],
      prerequisites: 'None - suitable for beginners',
      skillsGained: ['Research design', 'Data collection', 'Scientific writing', 'Critical thinking'],
      rating: 4.7,
      nextSteps: 'Advanced research courses or laboratory internships',
      focusAreas: ['Master hypothesis testing', 'Learn proper data collection', 'Understand ethics in research', 'Practice scientific writing']
    },
    {
      title: 'Laboratory Techniques Certification',
      type: 'certification',
      platform: 'edX',
      duration: '8 weeks',
      difficulty: 'Intermediate',
      description: 'Master essential laboratory techniques used in scientific research.',
      objectives: ['Operate lab equipment', 'Follow safety protocols', 'Conduct experiments', 'Record data accurately'],
      prerequisites: 'Basic science knowledge',
      skillsGained: ['Lab safety', 'Equipment operation', 'Data recording', 'Experiment execution'],
      rating: 4.8,
      nextSteps: 'Research assistant positions or graduate programs',
      focusAreas: ['Safety first always', 'Accurate record keeping', 'Proper equipment handling', 'Contamination prevention']
    },
    {
      title: 'Research Internship',
      type: 'internship',
      platform: 'Research Labs',
      duration: '3-6 months',
      difficulty: 'Intermediate',
      description: 'Gain hands-on research experience in academic or industry labs.',
      objectives: ['Conduct experiments', 'Analyze data', 'Collaborate with researchers', 'Present findings'],
      prerequisites: 'Laboratory techniques course',
      skillsGained: ['Practical research skills', 'Lab protocols', 'Data analysis', 'Scientific communication'],
      nextSteps: 'Graduate research programs or research scientist roles',
      focusAreas: ['Follow all protocols precisely', 'Document everything', 'Ask questions actively', 'Build professional network']
    },
  ],
  'Law & Legal': [
    {
      title: 'Introduction to Law',
      type: 'course',
      platform: 'Coursera',
      duration: '6 weeks',
      difficulty: 'Beginner',
      description: 'Understand fundamental legal concepts and the legal system.',
      objectives: ['Learn legal terminology', 'Understand court systems', 'Study case law', 'Analyze legal documents'],
      prerequisites: 'None',
      skillsGained: ['Legal concepts', 'Legal terminology', 'Critical analysis', 'Legal reasoning'],
      rating: 4.6,
      nextSteps: 'Paralegal certification or pre-law studies',
      focusAreas: ['Master legal vocabulary', 'Read cases thoroughly', 'Practice logical reasoning', 'Understand legal structure']
    },
    {
      title: 'Paralegal Certificate',
      type: 'certification',
      platform: 'ABA-Approved Programs',
      duration: '6-12 months',
      difficulty: 'Intermediate',
      description: 'Become certified to assist lawyers with legal work.',
      objectives: ['Legal research skills', 'Document preparation', 'Case management', 'Client communication'],
      prerequisites: 'High school diploma',
      skillsGained: ['Legal research', 'Legal writing', 'Case management', 'Legal software'],
      rating: 4.7,
      nextSteps: 'Paralegal positions in law firms',
      focusAreas: ['Attention to detail', 'Accurate legal writing', 'Time management', 'Professional communication']
    },
    {
      title: 'Moot Court Competition',
      type: 'project',
      platform: 'Law Schools',
      duration: '3 months',
      difficulty: 'Advanced',
      description: 'Participate in simulated court proceedings to develop advocacy skills.',
      objectives: ['Research legal issues', 'Write legal briefs', 'Present oral arguments', 'Think on your feet'],
      prerequisites: 'Legal research and writing course',
      skillsGained: ['Oral advocacy', 'Brief writing', 'Legal analysis', 'Public speaking'],
      nextSteps: 'Law school or legal consulting roles',
      focusAreas: ['Research thoroughly', 'Practice arguments repeatedly', 'Anticipate counterarguments', 'Speak with confidence']
    },
  ],
  'Education': [
    {
      title: 'Introduction to Teaching',
      type: 'course',
      platform: 'edX',
      duration: '6 weeks',
      difficulty: 'Beginner',
      description: 'Learn fundamental teaching methods and classroom management.',
      objectives: ['Understand learning theories', 'Plan lessons effectively', 'Manage classrooms', 'Assess student learning'],
      prerequisites: 'None',
      skillsGained: ['Lesson planning', 'Classroom management', 'Teaching strategies', 'Assessment methods'],
      rating: 4.8,
      nextSteps: 'Teacher certification program or student teaching',
      focusAreas: ['Understand different learning styles', 'Create engaging lessons', 'Build positive relationships', 'Practice patience']
    },
    {
      title: 'Educational Technology Certificate',
      type: 'certification',
      platform: 'Coursera',
      duration: '8 weeks',
      difficulty: 'Intermediate',
      description: 'Master digital tools and technologies for modern education.',
      objectives: ['Use learning management systems', 'Create digital content', 'Implement ed-tech tools', 'Assess online learning'],
      prerequisites: 'Basic teaching experience or coursework',
      skillsGained: ['LMS platforms', 'Digital content creation', 'Online teaching', 'Ed-tech integration'],
      rating: 4.7,
      nextSteps: 'Instructional designer or technology integration specialist',
      focusAreas: ['Explore various platforms', 'Create interactive content', 'Ensure accessibility', 'Engage students digitally']
    },
    {
      title: 'Student Teaching Practicum',
      type: 'internship',
      platform: 'Local Schools',
      duration: '1 semester',
      difficulty: 'Advanced',
      description: 'Gain real classroom experience under mentor teacher supervision.',
      objectives: ['Lead classroom instruction', 'Manage student behavior', 'Grade and assess', 'Communicate with parents'],
      prerequisites: 'Teaching credential coursework',
      skillsGained: ['Classroom teaching', 'Behavior management', 'Lesson delivery', 'Professional development'],
      nextSteps: 'Teaching credential and full-time teacher position',
      focusAreas: ['Build rapport with students', 'Learn from mentor teacher', 'Reflect on practice', 'Handle challenges professionally']
    },
  ],
  'IT & Tech': [
    {
      title: 'CompTIA A+ Certification',
      type: 'certification',
      platform: 'CompTIA',
      duration: '3 months',
      difficulty: 'Beginner',
      description: 'Industry-standard certification for IT fundamentals and troubleshooting.',
      objectives: ['Hardware fundamentals', 'Operating systems', 'Networking basics', 'Troubleshooting'],
      prerequisites: 'Basic computer knowledge',
      skillsGained: ['Hardware repair', 'OS installation', 'Network configuration', 'IT support'],
      rating: 4.8,
      nextSteps: 'IT support roles or advanced certifications',
      focusAreas: ['Hands-on practice', 'Learn troubleshooting methodology', 'Understand hardware components', 'Master OS basics']
    },
    {
      title: 'AWS Cloud Practitioner',
      type: 'certification',
      platform: 'Amazon Web Services',
      duration: '4 weeks',
      difficulty: 'Beginner',
      description: 'Learn cloud computing fundamentals with AWS.',
      objectives: ['Understand cloud concepts', 'AWS core services', 'Security basics', 'Pricing models'],
      prerequisites: 'Basic IT knowledge',
      skillsGained: ['Cloud fundamentals', 'AWS services', 'Cloud security', 'Cost management'],
      rating: 4.9,
      nextSteps: 'AWS Solutions Architect or cloud engineering roles',
      focusAreas: ['Explore AWS console', 'Understand service categories', 'Learn security best practices', 'Practice with free tier']
    },
    {
      title: 'Cybersecurity Bootcamp',
      type: 'course',
      platform: 'Cybrary',
      duration: '12 weeks',
      difficulty: 'Intermediate',
      description: 'Comprehensive cybersecurity training covering threats, defense, and best practices.',
      objectives: ['Identify security threats', 'Implement security measures', 'Conduct penetration testing', 'Respond to incidents'],
      prerequisites: 'Networking fundamentals',
      skillsGained: ['Security analysis', 'Penetration testing', 'Incident response', 'Security tools'],
      rating: 4.7,
      nextSteps: 'Cybersecurity analyst or security engineer roles',
      focusAreas: ['Stay updated on threats', 'Practice ethical hacking', 'Learn security frameworks', 'Build lab environment']
    },
  ],
  'Architecture': [
    {
      title: 'AutoCAD Fundamentals',
      type: 'course',
      platform: 'Autodesk Learning',
      duration: '6 weeks',
      difficulty: 'Beginner',
      description: 'Master AutoCAD for architectural design and drafting.',
      objectives: ['Navigate AutoCAD interface', 'Create 2D drawings', 'Use layers and blocks', 'Print and plot'],
      prerequisites: 'None - basic computer skills',
      skillsGained: ['AutoCAD basics', '2D drafting', 'Layer management', 'Plotting'],
      rating: 4.8,
      nextSteps: 'Advanced CAD courses or architectural drafting roles',
      focusAreas: ['Practice daily', 'Learn keyboard shortcuts', 'Organize layers properly', 'Follow drafting standards']
    },
    {
      title: 'Architectural Design Principles',
      type: 'course',
      platform: 'Coursera',
      duration: '8 weeks',
      difficulty: 'Intermediate',
      description: 'Learn fundamental architectural design concepts and theory.',
      objectives: ['Understand design principles', 'Study architectural history', 'Analyze building form', 'Create design concepts'],
      prerequisites: 'Basic design interest',
      skillsGained: ['Design theory', 'Architectural analysis', 'Concept development', 'Visual communication'],
      rating: 4.7,
      nextSteps: 'Architecture degree program or design portfolio development',
      focusAreas: ['Study great buildings', 'Sketch regularly', 'Think about space and form', 'Develop design eye']
    },
    {
      title: 'Sustainable Design Certificate',
      type: 'certification',
      platform: 'LEED Education',
      duration: '10 weeks',
      difficulty: 'Intermediate',
      description: 'Learn green building design and LEED certification process.',
      objectives: ['Understand sustainability', 'Learn LEED rating system', 'Design green buildings', 'Analyze energy efficiency'],
      prerequisites: 'Basic architectural knowledge',
      skillsGained: ['Green building design', 'LEED knowledge', 'Energy analysis', 'Sustainable materials'],
      rating: 4.6,
      nextSteps: 'LEED AP certification or sustainable design specialist',
      focusAreas: ['Study LEED categories', 'Understand building systems', 'Analyze case studies', 'Think holistically']
    },
  ],
  'Environment': [
    {
      title: 'Environmental Science Basics',
      type: 'course',
      platform: 'edX',
      duration: '6 weeks',
      difficulty: 'Beginner',
      description: 'Introduction to environmental science concepts and issues.',
      objectives: ['Understand ecosystems', 'Learn about climate change', 'Study conservation', 'Analyze environmental problems'],
      prerequisites: 'None',
      skillsGained: ['Environmental concepts', 'Ecology basics', 'Climate science', 'Conservation principles'],
      rating: 4.8,
      nextSteps: 'Advanced environmental courses or field work',
      focusAreas: ['Connect theory to real world', 'Stay informed on issues', 'Think systemically', 'Develop environmental ethic']
    },
    {
      title: 'GIS for Environmental Analysis',
      type: 'certification',
      platform: 'Esri',
      duration: '8 weeks',
      difficulty: 'Intermediate',
      description: 'Use Geographic Information Systems for environmental research.',
      objectives: ['Operate GIS software', 'Create maps', 'Analyze spatial data', 'Solve environmental problems'],
      prerequisites: 'Basic environmental science',
      skillsGained: ['GIS software', 'Spatial analysis', 'Map creation', 'Data visualization'],
      rating: 4.7,
      nextSteps: 'Environmental analyst or GIS specialist roles',
      focusAreas: ['Practice with real data', 'Learn multiple tools', 'Understand projections', 'Create clear visualizations']
    },
    {
      title: 'Conservation Field Project',
      type: 'project',
      platform: 'Environmental NGOs',
      duration: '2-3 months',
      difficulty: 'Intermediate',
      description: 'Participate in hands-on conservation and restoration work.',
      objectives: ['Conduct field surveys', 'Collect environmental data', 'Assist in restoration', 'Engage with community'],
      prerequisites: 'Environmental science background',
      skillsGained: ['Field research', 'Data collection', 'Conservation techniques', 'Outdoor skills'],
      nextSteps: 'Conservation scientist or field researcher positions',
      focusAreas: ['Document observations carefully', 'Work safely outdoors', 'Respect ecosystems', 'Collaborate with team']
    },
  ],
  'Media & Film': [
    {
      title: 'Video Production Fundamentals',
      type: 'course',
      platform: 'Skillshare',
      duration: '6 weeks',
      difficulty: 'Beginner',
      description: 'Learn the basics of video production from shooting to editing.',
      objectives: ['Operate camera equipment', 'Understand lighting', 'Capture audio', 'Edit footage'],
      prerequisites: 'None - just a camera or smartphone',
      skillsGained: ['Camera operation', 'Lighting basics', 'Audio recording', 'Basic editing'],
      rating: 4.8,
      nextSteps: 'Advanced cinematography or editing courses',
      focusAreas: ['Practice shooting regularly', 'Study lighting techniques', 'Learn composition rules', 'Build portfolio']
    },
    {
      title: 'Adobe Premiere Pro Certificate',
      type: 'certification',
      platform: 'Adobe',
      duration: '8 weeks',
      difficulty: 'Intermediate',
      description: 'Master professional video editing with Adobe Premiere Pro.',
      objectives: ['Navigate Premiere interface', 'Edit video professionally', 'Color correction', 'Export for different platforms'],
      prerequisites: 'Basic video editing knowledge',
      skillsGained: ['Premiere Pro', 'Video editing', 'Color grading', 'Audio mixing'],
      rating: 4.9,
      nextSteps: 'Video editor or post-production specialist roles',
      focusAreas: ['Edit daily for practice', 'Learn keyboard shortcuts', 'Study pacing and rhythm', 'Organize projects well']
    },
    {
      title: 'Documentary Filmmaking Project',
      type: 'project',
      platform: 'Film Festivals',
      duration: '3-6 months',
      difficulty: 'Advanced',
      description: 'Produce a short documentary from concept to completion.',
      objectives: ['Develop story concept', 'Conduct interviews', 'Shoot footage', 'Edit final film'],
      prerequisites: 'Video production skills',
      skillsGained: ['Storytelling', 'Interview techniques', 'Documentary style', 'Project management'],
      nextSteps: 'Film director or documentary filmmaker career',
      focusAreas: ['Find compelling story', 'Build trust with subjects', 'Capture authentic moments', 'Edit for emotional impact']
    },
  ],
};

export function calculateRecommendations(profile: StudentProfile, hasSkills: boolean, jobPreferences: any = null) {
  const isUndecided = profile.preferredDepartment === 'Undecided';

  // For Undecided, score across ALL departments; otherwise scope to selected dept
  const allCareers: Career[] = isUndecided
    ? Object.values(CAREER_DATABASE).flat()
    : (CAREER_DATABASE[profile.preferredDepartment] || CAREER_DATABASE['Engineering']);

  const scoredCareers = allCareers.map(career => {
    let score = 0;

    // Base department-match bonus (skip for Undecided — we want cross-dept ranking)
    if (!isUndecided) {
      score += 20;
    }

    // Match interests against title, description, AND required skills
    profile.interests.forEach(interest => {
      const iLow = interest.toLowerCase();
      const titleLow = career.title.toLowerCase();
      const descLow = career.description.toLowerCase();
      const reqText = career.requiredSkills.join(' ').toLowerCase();

      if (titleLow.includes(iLow) || descLow.includes(iLow)) score += 20;
      if (reqText.includes(iLow)) score += 15;
      // Extra boost for very close title match
      if (titleLow === iLow) score += 10;
    });

    if (hasSkills) {
      // Match user skills against required skills (exact + partial)
      profile.skills.forEach(skill => {
        const sLow = skill.toLowerCase();
        career.requiredSkills.forEach(req => {
          const rLow = req.toLowerCase();
          if (sLow === rLow) {
            score += 30;
          } else if (sLow.includes(rLow) || rLow.includes(sLow)) {
            score += 18;
          }
        });
      });

      // Match academic strengths against title, description, and required skills
      profile.academicStrengths.forEach(strength => {
        const aLow = strength.toLowerCase();
        const fullText = `${career.title} ${career.description} ${career.requiredSkills.join(' ')}`.toLowerCase();
        if (fullText.includes(aLow)) score += 12;
      });
    } else {
      // Beginners: differentiate by interest match strength (already added above),
      // then add a small deterministic tiebreaker based on position
      score += 30;
    }

    return { ...career, matchScore: Math.min(score, 100) };
  });

  scoredCareers.sort((a, b) => b.matchScore - a.matchScore);

  // For learning paths, use the top-ranked career's department (or selected dept)
  const learningDept = isUndecided
    ? (scoredCareers[0]?.department || 'Engineering')
    : (profile.preferredDepartment || 'Engineering');

  const learningPaths = LEARNING_PATHS[learningDept] || LEARNING_PATHS['Engineering'];

  const filteredPaths = hasSkills
    ? learningPaths
    : learningPaths.filter(lp => lp.difficulty === 'Beginner');

  return { careers: scoredCareers.slice(0, 4), learningPaths: filteredPaths.slice(0, 5) };
}
