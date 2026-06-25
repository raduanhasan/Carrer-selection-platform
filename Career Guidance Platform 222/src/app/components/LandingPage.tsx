import { useState } from 'react';
import { GraduationCap, Target, TrendingUp, Award, ArrowRight, Lightbulb, Rocket, X, Clock, DollarSign, MapPin, BookOpen, CheckCircle2, Briefcase } from 'lucide-react';

interface LandingPageProps {
  onGetStarted: () => void;
}

interface CareerDetail {
  title: string;
  description: string;
  requirements: string[];
  timeToAchieve: string;
  careerPath: { phase: string; duration: string; description: string }[];
  salaryRange: string;
  workplaces: string[];
  topCareers: { name: string; salary: string }[];
}

interface Department {
  name: string;
  icon: string;
  careers: CareerDetail[];
}

const DEPARTMENT_DATA: Department[] = [
  {
    name: 'Engineering',
    icon: '🔧',
    careers: [
      {
        title: 'Software Engineer',
        description: 'Design, develop, and maintain software applications and systems',
        requirements: ['Bachelor\'s in Computer Science or related field', 'Programming skills (Python, Java, C++)', 'Problem-solving abilities', 'Data structures & algorithms knowledge'],
        timeToAchieve: '4-6 years',
        careerPath: [
          { phase: 'Education', duration: '4 years', description: 'Complete Bachelor\'s degree in Computer Science or Software Engineering' },
          { phase: 'Entry Level', duration: '0-2 years', description: 'Junior Software Developer - Learn coding standards and work on small features' },
          { phase: 'Mid Level', duration: '2-5 years', description: 'Software Engineer - Lead feature development and mentor juniors' },
          { phase: 'Senior Level', duration: '5+ years', description: 'Senior/Lead Engineer - Architect systems and guide technical direction' },
        ],
        salaryRange: '$70k - $180k+',
        workplaces: ['Tech Companies (Google, Microsoft, Amazon)', 'Startups', 'Financial Institutions', 'Healthcare IT', 'Remote/Freelance'],
        topCareers: [
          { name: 'Junior Software Developer', salary: '$70k-$95k' },
          { name: 'Software Engineer', salary: '$95k-$140k' },
          { name: 'Senior Software Engineer', salary: '$140k-$180k+' },
        ]
      },
      {
        title: 'Data Scientist',
        description: 'Analyze complex data to extract insights and build predictive models',
        requirements: ['Bachelor\'s/Master\'s in Data Science, Statistics, or CS', 'Python, R, SQL proficiency', 'Machine Learning knowledge', 'Statistical analysis skills'],
        timeToAchieve: '5-7 years',
        careerPath: [
          { phase: 'Education', duration: '4-6 years', description: 'Bachelor\'s + Master\'s in Data Science or related field' },
          { phase: 'Entry Level', duration: '0-2 years', description: 'Data Analyst - Clean and analyze data, create visualizations' },
          { phase: 'Mid Level', duration: '2-4 years', description: 'Data Scientist - Build ML models and drive data-driven decisions' },
          { phase: 'Senior Level', duration: '5+ years', description: 'Lead Data Scientist - Define data strategy and lead teams' },
        ],
        salaryRange: '$80k - $200k+',
        workplaces: ['Tech Giants', 'Healthcare', 'Finance', 'E-commerce', 'Research Labs', 'Consulting Firms'],
        topCareers: [
          { name: 'Data Analyst', salary: '$60k-$85k' },
          { name: 'Data Scientist', salary: '$100k-$160k' },
          { name: 'Lead Data Scientist', salary: '$160k-$200k+' },
        ]
      },
      {
        title: 'Mechanical Engineer',
        description: 'Design and develop mechanical systems, machines, and tools',
        requirements: ['Bachelor\'s in Mechanical Engineering', 'CAD software proficiency', 'Physics and mathematics knowledge', 'Understanding of thermodynamics and materials'],
        timeToAchieve: '4-5 years',
        careerPath: [
          { phase: 'Education', duration: '4 years', description: 'Bachelor\'s in Mechanical Engineering' },
          { phase: 'Entry Level', duration: '0-3 years', description: 'Junior Engineer - Assist in design and testing' },
          { phase: 'Mid Level', duration: '3-7 years', description: 'Mechanical Engineer - Lead design projects' },
          { phase: 'Senior Level', duration: '7+ years', description: 'Senior/Principal Engineer - Oversee major projects' },
        ],
        salaryRange: '$65k - $140k',
        workplaces: ['Automotive Companies', 'Aerospace', 'Manufacturing', 'Energy Sector', 'Robotics Companies'],
        topCareers: [
          { name: 'Junior Mechanical Engineer', salary: '$65k-$80k' },
          { name: 'Mechanical Engineer', salary: '$80k-$110k' },
          { name: 'Senior Mechanical Engineer', salary: '$110k-$140k' },
        ]
      }
    ]
  },
  {
    name: 'Business',
    icon: '💼',
    careers: [
      {
        title: 'Marketing Manager',
        description: 'Develop and execute marketing strategies to promote products/services',
        requirements: ['Bachelor\'s in Marketing or Business', 'Digital marketing skills', 'Data analytics capabilities', 'Creative thinking and communication'],
        timeToAchieve: '5-7 years',
        careerPath: [
          { phase: 'Education', duration: '4 years', description: 'Bachelor\'s in Marketing, Business, or Communications' },
          { phase: 'Entry Level', duration: '0-2 years', description: 'Marketing Coordinator - Execute campaigns and track metrics' },
          { phase: 'Mid Level', duration: '2-5 years', description: 'Marketing Specialist - Develop campaign strategies' },
          { phase: 'Management', duration: '5+ years', description: 'Marketing Manager - Lead marketing team and budget' },
        ],
        salaryRange: '$50k - $140k',
        workplaces: ['Corporations', 'Marketing Agencies', 'Startups', 'E-commerce', 'Non-profits', 'Remote'],
        topCareers: [
          { name: 'Marketing Coordinator', salary: '$45k-$60k' },
          { name: 'Marketing Manager', salary: '$75k-$110k' },
          { name: 'Director of Marketing', salary: '$110k-$150k' },
        ]
      },
      {
        title: 'Financial Analyst',
        description: 'Analyze financial data to guide business and investment decisions',
        requirements: ['Bachelor\'s in Finance or Accounting', 'Excel and financial modeling skills', 'Analytical mindset', 'CFA certification (preferred)'],
        timeToAchieve: '4-6 years',
        careerPath: [
          { phase: 'Education', duration: '4 years', description: 'Bachelor\'s in Finance, Economics, or Accounting' },
          { phase: 'Entry Level', duration: '0-2 years', description: 'Junior Analyst - Build financial models and reports' },
          { phase: 'Mid Level', duration: '2-5 years', description: 'Financial Analyst - Provide investment recommendations' },
          { phase: 'Senior Level', duration: '5+ years', description: 'Senior Analyst/Portfolio Manager - Manage portfolios' },
        ],
        salaryRange: '$60k - $150k',
        workplaces: ['Investment Banks', 'Hedge Funds', 'Corporate Finance', 'Consulting Firms', 'Asset Management'],
        topCareers: [
          { name: 'Junior Financial Analyst', salary: '$60k-$75k' },
          { name: 'Financial Analyst', salary: '$75k-$100k' },
          { name: 'Senior Financial Analyst', salary: '$100k-$150k' },
        ]
      },
      {
        title: 'Product Manager',
        description: 'Guide product development from conception to launch',
        requirements: ['Bachelor\'s in Business or Technical field', 'Product management experience', 'Technical understanding', 'Leadership and communication skills'],
        timeToAchieve: '6-8 years',
        careerPath: [
          { phase: 'Education', duration: '4 years', description: 'Bachelor\'s in Business, CS, or Engineering' },
          { phase: 'Entry Level', duration: '0-3 years', description: 'Associate Product Manager - Support product initiatives' },
          { phase: 'Mid Level', duration: '3-6 years', description: 'Product Manager - Own product roadmap and features' },
          { phase: 'Senior Level', duration: '6+ years', description: 'Senior PM/Director - Lead product strategy' },
        ],
        salaryRange: '$90k - $200k+',
        workplaces: ['Tech Companies', 'SaaS Companies', 'Startups', 'E-commerce', 'Financial Tech'],
        topCareers: [
          { name: 'Associate Product Manager', salary: '$90k-$120k' },
          { name: 'Product Manager', salary: '$120k-$160k' },
          { name: 'Senior Product Manager', salary: '$160k-$220k' },
        ]
      }
    ]
  },
  {
    name: 'Medicine',
    icon: '⚕️',
    careers: [
      {
        title: 'Physician (MD/DO)',
        description: 'Diagnose and treat illnesses, provide comprehensive patient care',
        requirements: ['Bachelor\'s degree (pre-med)', 'Medical school (MD/DO)', 'Residency completion', 'Medical license', 'Board certification'],
        timeToAchieve: '11-15 years',
        careerPath: [
          { phase: 'Pre-Med Education', duration: '4 years', description: 'Bachelor\'s degree with pre-med requirements' },
          { phase: 'Medical School', duration: '4 years', description: 'MD/DO degree - Clinical rotations and exams' },
          { phase: 'Residency', duration: '3-7 years', description: 'Specialized training in chosen field' },
          { phase: 'Practice', duration: 'Ongoing', description: 'Attending Physician - Independent practice' },
        ],
        salaryRange: '$200k - $500k+',
        workplaces: ['Hospitals', 'Private Practice', 'Clinics', 'Academic Medical Centers', 'Research Institutions'],
        topCareers: [
          { name: 'Resident Physician', salary: '$60k-$70k' },
          { name: 'Attending Physician', salary: '$200k-$300k' },
          { name: 'Specialist Physician', salary: '$300k-$500k+' },
        ]
      },
      {
        title: 'Registered Nurse (RN)',
        description: 'Provide patient care, administer medications, and coordinate treatment',
        requirements: ['Associate\'s or Bachelor\'s in Nursing', 'Pass NCLEX-RN exam', 'State licensure', 'Clinical experience'],
        timeToAchieve: '2-4 years',
        careerPath: [
          { phase: 'Education', duration: '2-4 years', description: 'Associate or Bachelor\'s degree in Nursing (ADN/BSN)' },
          { phase: 'Licensure', duration: '0 years', description: 'Pass NCLEX-RN and obtain state license' },
          { phase: 'Practice', duration: '0-3 years', description: 'Staff Nurse - Provide direct patient care' },
          { phase: 'Advanced', duration: '3+ years', description: 'Charge Nurse/Nurse Manager - Lead nursing staff' },
        ],
        salaryRange: '$60k - $120k',
        workplaces: ['Hospitals', 'Clinics', 'Nursing Homes', 'Schools', 'Home Health', 'Travel Nursing'],
        topCareers: [
          { name: 'Staff Nurse (RN)', salary: '$60k-$80k' },
          { name: 'Charge Nurse', salary: '$80k-$100k' },
          { name: 'Nurse Practitioner', salary: '$100k-$130k' },
        ]
      },
      {
        title: 'Pharmacist',
        description: 'Dispense medications and advise on proper drug usage',
        requirements: ['Doctor of Pharmacy (PharmD)', 'State licensure', 'Pass NAPLEX exam', 'Clinical knowledge'],
        timeToAchieve: '6-8 years',
        careerPath: [
          { phase: 'Pre-Pharmacy', duration: '2-4 years', description: 'Complete prerequisite coursework' },
          { phase: 'Pharmacy School', duration: '4 years', description: 'Doctor of Pharmacy (PharmD) program' },
          { phase: 'Licensure', duration: '0 years', description: 'Pass NAPLEX and state exams' },
          { phase: 'Practice', duration: 'Ongoing', description: 'Pharmacist - Dispense meds and counsel patients' },
        ],
        salaryRange: '$120k - $160k',
        workplaces: ['Retail Pharmacies', 'Hospitals', 'Clinical Settings', 'Pharmaceutical Companies', 'Research'],
        topCareers: [
          { name: 'Staff Pharmacist', salary: '$120k-$140k' },
          { name: 'Clinical Pharmacist', salary: '$130k-$150k' },
          { name: 'Pharmacy Manager', salary: '$140k-$165k' },
        ]
      }
    ]
  },
  {
    name: 'Arts & Design',
    icon: '🎨',
    careers: [
      {
        title: 'UX/UI Designer',
        description: 'Design user interfaces and experiences for digital products',
        requirements: ['Portfolio of design work', 'Figma/Adobe XD proficiency', 'User research skills', 'Understanding of design principles'],
        timeToAchieve: '2-4 years',
        careerPath: [
          { phase: 'Education/Self-Learning', duration: '1-2 years', description: 'Design bootcamp or self-taught + portfolio building' },
          { phase: 'Entry Level', duration: '0-2 years', description: 'Junior UX Designer - Create wireframes and prototypes' },
          { phase: 'Mid Level', duration: '2-5 years', description: 'UX Designer - Lead design projects end-to-end' },
          { phase: 'Senior Level', duration: '5+ years', description: 'Senior/Lead Designer - Define design systems' },
        ],
        salaryRange: '$60k - $160k',
        workplaces: ['Tech Companies', 'Design Agencies', 'Startups', 'Freelance', 'In-house Design Teams'],
        topCareers: [
          { name: 'Junior UX Designer', salary: '$60k-$80k' },
          { name: 'UX Designer', salary: '$85k-$120k' },
          { name: 'Senior UX Designer', salary: '$120k-$160k' },
        ]
      },
      {
        title: 'Graphic Designer',
        description: 'Create visual content for brands, marketing, and media',
        requirements: ['Design portfolio', 'Adobe Creative Suite mastery', 'Typography and color theory', 'Creative thinking'],
        timeToAchieve: '2-4 years',
        careerPath: [
          { phase: 'Education', duration: '2-4 years', description: 'Degree in Graphic Design or self-taught' },
          { phase: 'Entry Level', duration: '0-2 years', description: 'Junior Designer - Create marketing materials' },
          { phase: 'Mid Level', duration: '2-5 years', description: 'Graphic Designer - Lead visual campaigns' },
          { phase: 'Senior Level', duration: '5+ years', description: 'Art Director - Oversee creative vision' },
        ],
        salaryRange: '$40k - $110k',
        workplaces: ['Design Studios', 'Marketing Agencies', 'In-house Teams', 'Publishing', 'Freelance'],
        topCareers: [
          { name: 'Junior Graphic Designer', salary: '$40k-$55k' },
          { name: 'Graphic Designer', salary: '$55k-$75k' },
          { name: 'Art Director', salary: '$80k-$120k' },
        ]
      },
      {
        title: 'Content Writer',
        description: 'Create engaging written content for various platforms and audiences',
        requirements: ['Excellent writing skills', 'SEO knowledge', 'Research abilities', 'Portfolio of writing samples'],
        timeToAchieve: '1-3 years',
        careerPath: [
          { phase: 'Skill Development', duration: '6-12 months', description: 'Build portfolio and learn SEO/content strategy' },
          { phase: 'Entry Level', duration: '0-2 years', description: 'Junior Writer - Create blog posts and articles' },
          { phase: 'Mid Level', duration: '2-4 years', description: 'Content Writer - Develop content strategies' },
          { phase: 'Senior Level', duration: '4+ years', description: 'Content Manager - Lead content team' },
        ],
        salaryRange: '$40k - $95k',
        workplaces: ['Marketing Agencies', 'Media Companies', 'Tech Companies', 'Freelance', 'Publishing'],
        topCareers: [
          { name: 'Junior Content Writer', salary: '$40k-$55k' },
          { name: 'Content Writer', salary: '$55k-$75k' },
          { name: 'Content Manager', salary: '$75k-$100k' },
        ]
      }
    ]
  },
  {
    name: 'Social Sciences',
    icon: '📊',
    careers: [
      {
        title: 'Clinical Psychologist',
        description: 'Assess, diagnose, and treat mental health conditions',
        requirements: ['Doctoral degree (PhD/PsyD)', 'Clinical internship', 'State licensure', 'Supervised practice hours'],
        timeToAchieve: '8-12 years',
        careerPath: [
          { phase: 'Undergraduate', duration: '4 years', description: 'Bachelor\'s in Psychology or related field' },
          { phase: 'Graduate School', duration: '5-7 years', description: 'PhD/PsyD in Clinical Psychology' },
          { phase: 'Internship', duration: '1 year', description: 'Clinical internship and supervised hours' },
          { phase: 'Practice', duration: 'Ongoing', description: 'Licensed Clinical Psychologist' },
        ],
        salaryRange: '$75k - $150k',
        workplaces: ['Private Practice', 'Hospitals', 'Mental Health Clinics', 'Schools', 'Research Institutions'],
        topCareers: [
          { name: 'Psychology Intern', salary: '$40k-$50k' },
          { name: 'Clinical Psychologist', salary: '$75k-$110k' },
          { name: 'Senior Psychologist', salary: '$110k-$150k' },
        ]
      },
      {
        title: 'Social Worker',
        description: 'Help individuals and communities cope with challenges and improve wellbeing',
        requirements: ['Master\'s in Social Work (MSW)', 'State licensure (LCSW)', 'Field experience', 'Empathy and communication skills'],
        timeToAchieve: '6-7 years',
        careerPath: [
          { phase: 'Undergraduate', duration: '4 years', description: 'Bachelor\'s in Social Work or related field' },
          { phase: 'Graduate School', duration: '2 years', description: 'Master of Social Work (MSW)' },
          { phase: 'Licensure', duration: '0-2 years', description: 'Supervised hours and LCSW exam' },
          { phase: 'Practice', duration: 'Ongoing', description: 'Licensed Clinical Social Worker' },
        ],
        salaryRange: '$45k - $85k',
        workplaces: ['Hospitals', 'Schools', 'Non-profits', 'Government Agencies', 'Private Practice'],
        topCareers: [
          { name: 'Social Worker (BSW)', salary: '$45k-$55k' },
          { name: 'Clinical Social Worker (MSW)', salary: '$55k-$70k' },
          { name: 'Licensed Clinical Social Worker', salary: '$65k-$85k' },
        ]
      },
      {
        title: 'Human Resources Manager',
        description: 'Oversee recruitment, employee relations, and organizational development',
        requirements: ['Bachelor\'s in HR or Business', 'HR certification (SHRM-CP/PHR)', 'People management skills', 'Labor law knowledge'],
        timeToAchieve: '5-8 years',
        careerPath: [
          { phase: 'Education', duration: '4 years', description: 'Bachelor\'s in Human Resources or Business' },
          { phase: 'Entry Level', duration: '0-3 years', description: 'HR Coordinator - Handle recruitment and onboarding' },
          { phase: 'Mid Level', duration: '3-6 years', description: 'HR Generalist - Manage employee relations' },
          { phase: 'Management', duration: '6+ years', description: 'HR Manager - Lead HR department' },
        ],
        salaryRange: '$60k - $130k',
        workplaces: ['Corporations', 'Government', 'Non-profits', 'Consulting Firms', 'Healthcare'],
        topCareers: [
          { name: 'HR Coordinator', salary: '$45k-$60k' },
          { name: 'HR Generalist', salary: '$60k-$80k' },
          { name: 'HR Manager', salary: '$85k-$130k' },
        ]
      }
    ]
  },
  {
    name: 'Science & Research',
    icon: '🧪',
    careers: [
      {
        title: 'Research Scientist',
        description: 'Conduct scientific research and experiments to advance knowledge',
        requirements: ['PhD in relevant science field', 'Research experience', 'Publication record', 'Grant writing skills'],
        timeToAchieve: '8-10 years',
        careerPath: [
          { phase: 'Undergraduate', duration: '4 years', description: 'Bachelor\'s in Biology, Chemistry, Physics, etc.' },
          { phase: 'Graduate School', duration: '5-6 years', description: 'PhD in specialized research area' },
          { phase: 'Postdoc', duration: '2-4 years', description: 'Postdoctoral research position' },
          { phase: 'Independent Research', duration: 'Ongoing', description: 'Principal Investigator or Research Scientist' },
        ],
        salaryRange: '$70k - $140k',
        workplaces: ['Universities', 'Research Institutes', 'Pharmaceutical Companies', 'Government Labs', 'Biotech'],
        topCareers: [
          { name: 'Postdoctoral Researcher', salary: '$50k-$65k' },
          { name: 'Research Scientist', salary: '$80k-$110k' },
          { name: 'Principal Investigator', salary: '$110k-$150k' },
        ]
      },
      {
        title: 'Biotechnology Specialist',
        description: 'Apply biological processes to develop products and technologies',
        requirements: ['Bachelor\'s/Master\'s in Biotechnology', 'Lab skills', 'Molecular biology knowledge', 'Analytical thinking'],
        timeToAchieve: '4-6 years',
        careerPath: [
          { phase: 'Education', duration: '4 years', description: 'Bachelor\'s in Biotechnology or Biology' },
          { phase: 'Entry Level', duration: '0-2 years', description: 'Lab Technician - Conduct experiments' },
          { phase: 'Mid Level', duration: '2-5 years', description: 'Biotech Specialist - Lead research projects' },
          { phase: 'Senior Level', duration: '5+ years', description: 'Senior Scientist - Manage research programs' },
        ],
        salaryRange: '$55k - $120k',
        workplaces: ['Biotech Companies', 'Pharmaceutical Firms', 'Research Labs', 'Healthcare', 'Agriculture'],
        topCareers: [
          { name: 'Lab Technician', salary: '$40k-$55k' },
          { name: 'Biotechnology Specialist', salary: '$65k-$90k' },
          { name: 'Senior Biotech Scientist', salary: '$95k-$130k' },
        ]
      },
      {
        title: 'Environmental Scientist',
        description: 'Study and protect the environment, develop sustainability solutions',
        requirements: ['Bachelor\'s in Environmental Science', 'Field research skills', 'Data analysis abilities', 'Environmental regulations knowledge'],
        timeToAchieve: '4-6 years',
        careerPath: [
          { phase: 'Education', duration: '4 years', description: 'Bachelor\'s in Environmental Science or related' },
          { phase: 'Entry Level', duration: '0-2 years', description: 'Environmental Technician - Collect field data' },
          { phase: 'Mid Level', duration: '2-5 years', description: 'Environmental Scientist - Conduct assessments' },
          { phase: 'Senior Level', duration: '5+ years', description: 'Senior Scientist - Lead environmental projects' },
        ],
        salaryRange: '$50k - $105k',
        workplaces: ['Government Agencies', 'Consulting Firms', 'Non-profits', 'Energy Companies', 'Research'],
        topCareers: [
          { name: 'Environmental Technician', salary: '$40k-$55k' },
          { name: 'Environmental Scientist', salary: '$60k-$80k' },
          { name: 'Senior Environmental Scientist', salary: '$85k-$110k' },
        ]
      }
    ]
  },
  {
    name: 'Law & Legal',
    icon: '⚖️',
    careers: [
      {
        title: 'Attorney/Lawyer',
        description: 'Represent clients in legal matters and provide legal counsel',
        requirements: ['Bachelor\'s degree', 'Law school (JD)', 'Pass state bar exam', 'Legal research skills'],
        timeToAchieve: '7 years',
        careerPath: [
          { phase: 'Undergraduate', duration: '4 years', description: 'Bachelor\'s degree in any field' },
          { phase: 'Law School', duration: '3 years', description: 'Juris Doctor (JD) degree' },
          { phase: 'Bar Exam', duration: '0 years', description: 'Pass state bar examination' },
          { phase: 'Practice', duration: 'Ongoing', description: 'Associate → Partner or Solo Practice' },
        ],
        salaryRange: '$60k - $200k+',
        workplaces: ['Law Firms', 'Corporate Legal Departments', 'Government', 'Non-profits', 'Private Practice'],
        topCareers: [
          { name: 'Associate Attorney', salary: '$70k-$160k' },
          { name: 'Senior Associate', salary: '$120k-$200k' },
          { name: 'Partner', salary: '$180k-$500k+' },
        ]
      },
      {
        title: 'Paralegal',
        description: 'Assist lawyers with legal research, document preparation, and case management',
        requirements: ['Associate\'s or Bachelor\'s degree', 'Paralegal certificate', 'Legal writing skills', 'Attention to detail'],
        timeToAchieve: '2-4 years',
        careerPath: [
          { phase: 'Education', duration: '2-4 years', description: 'Associate or Bachelor\'s + Paralegal certificate' },
          { phase: 'Entry Level', duration: '0-2 years', description: 'Junior Paralegal - Assist with research' },
          { phase: 'Mid Level', duration: '2-5 years', description: 'Paralegal - Manage case files independently' },
          { phase: 'Senior Level', duration: '5+ years', description: 'Senior Paralegal - Supervise paralegals' },
        ],
        salaryRange: '$40k - $85k',
        workplaces: ['Law Firms', 'Corporate Legal', 'Government', 'Non-profits', 'Courts'],
        topCareers: [
          { name: 'Junior Paralegal', salary: '$40k-$50k' },
          { name: 'Paralegal', salary: '$50k-$65k' },
          { name: 'Senior Paralegal', salary: '$65k-$90k' },
        ]
      },
      {
        title: 'Legal Consultant',
        description: 'Provide expert legal advice to organizations and individuals',
        requirements: ['JD or extensive legal experience', 'Specialization in legal area', 'Business acumen', 'Communication skills'],
        timeToAchieve: '8-12 years',
        careerPath: [
          { phase: 'Legal Education', duration: '7 years', description: 'Bachelor\'s + Law school + Bar exam' },
          { phase: 'Practice Experience', duration: '3-5 years', description: 'Work as attorney to gain expertise' },
          { phase: 'Specialization', duration: '2-3 years', description: 'Develop niche expertise' },
          { phase: 'Consulting', duration: 'Ongoing', description: 'Independent legal consultant' },
        ],
        salaryRange: '$80k - $250k+',
        workplaces: ['Consulting Firms', 'Self-employed', 'Corporate', 'Government Advisory', 'International Orgs'],
        topCareers: [
          { name: 'Legal Advisor', salary: '$80k-$120k' },
          { name: 'Legal Consultant', salary: '$120k-$180k' },
          { name: 'Senior Legal Consultant', salary: '$180k-$300k' },
        ]
      }
    ]
  },
  {
    name: 'Education',
    icon: '🎓',
    careers: [
      {
        title: 'Teacher (K-12)',
        description: 'Educate and mentor students in primary or secondary school',
        requirements: ['Bachelor\'s in Education', 'Teaching credential/license', 'Student teaching experience', 'Subject matter expertise'],
        timeToAchieve: '4-5 years',
        careerPath: [
          { phase: 'Education', duration: '4 years', description: 'Bachelor\'s in Education with teaching credential' },
          { phase: 'Student Teaching', duration: '1 semester', description: 'Supervised classroom teaching practice' },
          { phase: 'Entry Level', duration: '0-3 years', description: 'New Teacher - Build classroom management skills' },
          { phase: 'Experienced', duration: '3+ years', description: 'Experienced Teacher → Department Head/Admin' },
        ],
        salaryRange: '$40k - $80k',
        workplaces: ['Public Schools', 'Private Schools', 'Charter Schools', 'International Schools', 'Online Education'],
        topCareers: [
          { name: 'New Teacher', salary: '$40k-$50k' },
          { name: 'Experienced Teacher', salary: '$50k-$70k' },
          { name: 'Department Head/Principal', salary: '$70k-$100k' },
        ]
      },
      {
        title: 'College Professor',
        description: 'Teach and conduct research at the university level',
        requirements: ['PhD in subject area', 'Research publications', 'Teaching experience', 'Grant writing ability'],
        timeToAchieve: '8-12 years',
        careerPath: [
          { phase: 'Undergraduate', duration: '4 years', description: 'Bachelor\'s degree in field' },
          { phase: 'Graduate School', duration: '5-7 years', description: 'PhD with research and teaching' },
          { phase: 'Postdoc/Adjunct', duration: '2-4 years', description: 'Postdoc or adjunct teaching' },
          { phase: 'Tenure Track', duration: 'Ongoing', description: 'Assistant → Associate → Full Professor' },
        ],
        salaryRange: '$60k - $180k+',
        workplaces: ['Universities', 'Community Colleges', 'Liberal Arts Colleges', 'Research Institutions'],
        topCareers: [
          { name: 'Adjunct Professor', salary: '$30k-$50k' },
          { name: 'Assistant Professor', salary: '$70k-$95k' },
          { name: 'Full Professor', salary: '$100k-$180k+' },
        ]
      },
      {
        title: 'Instructional Designer',
        description: 'Design and develop educational programs and learning experiences',
        requirements: ['Bachelor\'s/Master\'s in Education or ID', 'E-learning tools proficiency', 'Learning theory knowledge', 'Project management'],
        timeToAchieve: '4-6 years',
        careerPath: [
          { phase: 'Education', duration: '4 years', description: 'Bachelor\'s in Education, ID, or related field' },
          { phase: 'Entry Level', duration: '0-2 years', description: 'Junior ID - Create training materials' },
          { phase: 'Mid Level', duration: '2-5 years', description: 'Instructional Designer - Design full courses' },
          { phase: 'Senior Level', duration: '5+ years', description: 'Senior ID - Lead learning strategy' },
        ],
        salaryRange: '$55k - $110k',
        workplaces: ['Corporations', 'Ed Tech Companies', 'Universities', 'Government', 'Consulting'],
        topCareers: [
          { name: 'Junior Instructional Designer', salary: '$50k-$65k' },
          { name: 'Instructional Designer', salary: '$65k-$85k' },
          { name: 'Senior Instructional Designer', salary: '$85k-$115k' },
        ]
      }
    ]
  },
  {
    name: 'IT & Tech',
    icon: '💻',
    careers: [
      {
        title: 'Cybersecurity Analyst',
        description: 'Protect systems and networks from cyber threats and attacks',
        requirements: ['Bachelor\'s in Cybersecurity or CS', 'Security certifications (CISSP, CEH)', 'Network security knowledge', 'Threat analysis skills'],
        timeToAchieve: '4-6 years',
        careerPath: [
          { phase: 'Education', duration: '4 years', description: 'Bachelor\'s in Cybersecurity or Computer Science' },
          { phase: 'Entry Level', duration: '0-2 years', description: 'Junior Security Analyst - Monitor threats' },
          { phase: 'Mid Level', duration: '2-5 years', description: 'Security Analyst - Implement security measures' },
          { phase: 'Senior Level', duration: '5+ years', description: 'Senior Analyst/Security Architect' },
        ],
        salaryRange: '$70k - $160k',
        workplaces: ['Tech Companies', 'Financial Institutions', 'Government', 'Consulting', 'Healthcare'],
        topCareers: [
          { name: 'Junior Security Analyst', salary: '$65k-$85k' },
          { name: 'Cybersecurity Analyst', salary: '$90k-$130k' },
          { name: 'Security Architect', salary: '$130k-$180k' },
        ]
      },
      {
        title: 'Cloud Engineer',
        description: 'Design and manage cloud infrastructure and services',
        requirements: ['Bachelor\'s in CS or IT', 'Cloud certifications (AWS, Azure)', 'DevOps knowledge', 'Scripting skills'],
        timeToAchieve: '4-6 years',
        careerPath: [
          { phase: 'Education', duration: '4 years', description: 'Bachelor\'s in Computer Science or IT' },
          { phase: 'Entry Level', duration: '0-2 years', description: 'Junior Cloud Engineer - Deploy cloud resources' },
          { phase: 'Mid Level', duration: '2-5 years', description: 'Cloud Engineer - Architect cloud solutions' },
          { phase: 'Senior Level', duration: '5+ years', description: 'Senior/Lead Cloud Architect' },
        ],
        salaryRange: '$80k - $170k',
        workplaces: ['Tech Companies', 'Cloud Providers', 'Enterprises', 'Startups', 'Consulting'],
        topCareers: [
          { name: 'Junior Cloud Engineer', salary: '$75k-$95k' },
          { name: 'Cloud Engineer', salary: '$100k-$140k' },
          { name: 'Cloud Architect', salary: '$140k-$190k' },
        ]
      },
      {
        title: 'Network Administrator',
        description: 'Maintain and optimize computer networks and systems',
        requirements: ['Bachelor\'s in IT or CS', 'Network certifications (CCNA)', 'Hardware knowledge', 'Troubleshooting skills'],
        timeToAchieve: '4-5 years',
        careerPath: [
          { phase: 'Education', duration: '2-4 years', description: 'Associate/Bachelor\'s in IT or Network Admin' },
          { phase: 'Entry Level', duration: '0-2 years', description: 'Help Desk/Junior Admin - Support users' },
          { phase: 'Mid Level', duration: '2-5 years', description: 'Network Administrator - Manage networks' },
          { phase: 'Senior Level', duration: '5+ years', description: 'Senior Admin/Network Manager' },
        ],
        salaryRange: '$50k - $100k',
        workplaces: ['Corporations', 'Schools', 'Government', 'Healthcare', 'MSPs'],
        topCareers: [
          { name: 'Help Desk Technician', salary: '$40k-$55k' },
          { name: 'Network Administrator', salary: '$60k-$85k' },
          { name: 'Network Manager', salary: '$85k-$115k' },
        ]
      }
    ]
  },
  {
    name: 'Architecture',
    icon: '🏗️',
    careers: [
      {
        title: 'Architect',
        description: 'Design buildings and oversee construction projects',
        requirements: ['Bachelor\'s of Architecture (B.Arch)', 'Architecture license', 'Internship experience', 'CAD and BIM proficiency'],
        timeToAchieve: '7-10 years',
        careerPath: [
          { phase: 'Education', duration: '5 years', description: 'Bachelor of Architecture (B.Arch)' },
          { phase: 'Internship', duration: '3 years', description: 'Architectural Experience Program (AXP)' },
          { phase: 'Licensure', duration: '0 years', description: 'Pass Architect Registration Exam (ARE)' },
          { phase: 'Practice', duration: 'Ongoing', description: 'Licensed Architect → Senior Architect' },
        ],
        salaryRange: '$60k - $140k',
        workplaces: ['Architecture Firms', 'Construction Companies', 'Government', 'Self-employed', 'Real Estate'],
        topCareers: [
          { name: 'Intern Architect', salary: '$50k-$60k' },
          { name: 'Licensed Architect', salary: '$75k-$100k' },
          { name: 'Senior Architect', salary: '$100k-$150k' },
        ]
      },
      {
        title: 'Urban Planner',
        description: 'Plan and design land use for communities and cities',
        requirements: ['Master\'s in Urban Planning', 'GIS skills', 'Zoning knowledge', 'AICP certification (optional)'],
        timeToAchieve: '6-7 years',
        careerPath: [
          { phase: 'Undergraduate', duration: '4 years', description: 'Bachelor\'s in Urban Planning or related' },
          { phase: 'Graduate School', duration: '2 years', description: 'Master\'s in Urban/Regional Planning' },
          { phase: 'Entry Level', duration: '0-3 years', description: 'Assistant Planner - Support planning projects' },
          { phase: 'Senior Level', duration: '3+ years', description: 'Urban Planner → Senior/Director' },
        ],
        salaryRange: '$55k - $110k',
        workplaces: ['City/County Government', 'Consulting Firms', 'Development Companies', 'Non-profits'],
        topCareers: [
          { name: 'Assistant Planner', salary: '$50k-$65k' },
          { name: 'Urban Planner', salary: '$70k-$90k' },
          { name: 'Senior Planner', salary: '$90k-$120k' },
        ]
      },
      {
        title: 'Interior Designer',
        description: 'Create functional and aesthetic interior spaces',
        requirements: ['Bachelor\'s in Interior Design', 'Design software proficiency', 'NCIDQ certification', 'Creative and spatial skills'],
        timeToAchieve: '4-6 years',
        careerPath: [
          { phase: 'Education', duration: '4 years', description: 'Bachelor\'s in Interior Design' },
          { phase: 'Entry Level', duration: '0-2 years', description: 'Junior Designer - Assist on projects' },
          { phase: 'Mid Level', duration: '2-5 years', description: 'Interior Designer - Lead design projects' },
          { phase: 'Senior Level', duration: '5+ years', description: 'Senior Designer/Design Director' },
        ],
        salaryRange: '$40k - $95k',
        workplaces: ['Design Firms', 'Architecture Firms', 'Real Estate', 'Retail', 'Self-employed'],
        topCareers: [
          { name: 'Junior Interior Designer', salary: '$40k-$50k' },
          { name: 'Interior Designer', salary: '$55k-$75k' },
          { name: 'Senior Interior Designer', salary: '$80k-$110k' },
        ]
      }
    ]
  },
  {
    name: 'Environment',
    icon: '🌍',
    careers: [
      {
        title: 'Conservation Scientist',
        description: 'Manage and protect natural resources and ecosystems',
        requirements: ['Bachelor\'s/Master\'s in Environmental Science', 'Field research skills', 'Data analysis', 'GIS proficiency'],
        timeToAchieve: '4-6 years',
        careerPath: [
          { phase: 'Education', duration: '4-6 years', description: 'Bachelor\'s or Master\'s in Environmental Science' },
          { phase: 'Entry Level', duration: '0-2 years', description: 'Conservation Technician - Field data collection' },
          { phase: 'Mid Level', duration: '2-5 years', description: 'Conservation Scientist - Manage projects' },
          { phase: 'Senior Level', duration: '5+ years', description: 'Senior Scientist - Lead programs' },
        ],
        salaryRange: '$50k - $95k',
        workplaces: ['Government Agencies', 'Non-profits', 'Parks', 'Consulting', 'Research'],
        topCareers: [
          { name: 'Conservation Technician', salary: '$40k-$55k' },
          { name: 'Conservation Scientist', salary: '$60k-$80k' },
          { name: 'Senior Conservation Scientist', salary: '$80k-$100k' },
        ]
      },
      {
        title: 'Renewable Energy Engineer',
        description: 'Develop and implement sustainable energy solutions',
        requirements: ['Bachelor\'s in Engineering', 'Renewable energy knowledge', 'Project management', 'Sustainability expertise'],
        timeToAchieve: '4-6 years',
        careerPath: [
          { phase: 'Education', duration: '4 years', description: 'Bachelor\'s in Mechanical/Electrical Engineering' },
          { phase: 'Entry Level', duration: '0-2 years', description: 'Junior Energy Engineer - Design systems' },
          { phase: 'Mid Level', duration: '2-5 years', description: 'Renewable Energy Engineer - Lead projects' },
          { phase: 'Senior Level', duration: '5+ years', description: 'Senior Engineer - Program management' },
        ],
        salaryRange: '$65k - $130k',
        workplaces: ['Energy Companies', 'Engineering Firms', 'Government', 'Consulting', 'Startups'],
        topCareers: [
          { name: 'Junior Energy Engineer', salary: '$60k-$75k' },
          { name: 'Renewable Energy Engineer', salary: '$80k-$105k' },
          { name: 'Senior Energy Engineer', salary: '$110k-$140k' },
        ]
      },
      {
        title: 'Sustainability Consultant',
        description: 'Advise organizations on environmental sustainability practices',
        requirements: ['Bachelor\'s/Master\'s in Sustainability', 'Environmental regulations knowledge', 'Business acumen', 'Communication skills'],
        timeToAchieve: '4-7 years',
        careerPath: [
          { phase: 'Education', duration: '4-6 years', description: 'Bachelor\'s or Master\'s in Sustainability' },
          { phase: 'Entry Level', duration: '0-2 years', description: 'Sustainability Analyst - Conduct assessments' },
          { phase: 'Mid Level', duration: '2-5 years', description: 'Consultant - Develop strategies' },
          { phase: 'Senior Level', duration: '5+ years', description: 'Senior Consultant - Lead engagements' },
        ],
        salaryRange: '$55k - $120k',
        workplaces: ['Consulting Firms', 'Corporations', 'Non-profits', 'Government', 'Self-employed'],
        topCareers: [
          { name: 'Sustainability Analyst', salary: '$50k-$70k' },
          { name: 'Sustainability Consultant', salary: '$70k-$95k' },
          { name: 'Senior Consultant', salary: '$100k-$135k' },
        ]
      }
    ]
  },
  {
    name: 'Media & Film',
    icon: '🎬',
    careers: [
      {
        title: 'Film Director',
        description: 'Oversee creative aspects of film and video production',
        requirements: ['Film school or equivalent experience', 'Portfolio of work', 'Leadership skills', 'Creative vision'],
        timeToAchieve: '5-10 years',
        careerPath: [
          { phase: 'Education/Learning', duration: '2-4 years', description: 'Film school or self-taught with portfolio' },
          { phase: 'Entry Level', duration: '2-5 years', description: 'Production Assistant/Assistant Director' },
          { phase: 'Mid Level', duration: '3-5 years', description: 'Director - Short films and commercials' },
          { phase: 'Established', duration: '5+ years', description: 'Film Director - Feature films/Series' },
        ],
        salaryRange: '$40k - $250k+',
        workplaces: ['Film Studios', 'Production Companies', 'Streaming Services', 'Freelance', 'Advertising'],
        topCareers: [
          { name: 'Assistant Director', salary: '$50k-$75k' },
          { name: 'Commercial Director', salary: '$70k-$120k' },
          { name: 'Film Director', salary: '$100k-$500k+' },
        ]
      },
      {
        title: 'Video Editor',
        description: 'Edit and assemble recorded footage into finished products',
        requirements: ['Adobe Premiere/Final Cut proficiency', 'Storytelling skills', 'Portfolio', 'Attention to detail'],
        timeToAchieve: '2-4 years',
        careerPath: [
          { phase: 'Learning', duration: '1-2 years', description: 'Learn editing software and build portfolio' },
          { phase: 'Entry Level', duration: '0-2 years', description: 'Assistant Editor - Edit basic content' },
          { phase: 'Mid Level', duration: '2-5 years', description: 'Video Editor - Lead editing projects' },
          { phase: 'Senior Level', duration: '5+ years', description: 'Senior Editor - High-profile projects' },
        ],
        salaryRange: '$40k - $110k',
        workplaces: ['Production Companies', 'Streaming Services', 'Advertising', 'News', 'Freelance'],
        topCareers: [
          { name: 'Assistant Editor', salary: '$35k-$50k' },
          { name: 'Video Editor', salary: '$55k-$80k' },
          { name: 'Senior Video Editor', salary: '$85k-$120k' },
        ]
      },
      {
        title: 'Broadcast Journalist',
        description: 'Research, investigate, and report news for TV, radio, or digital media',
        requirements: ['Bachelor\'s in Journalism or Communications', 'On-camera presence', 'Writing skills', 'News judgment'],
        timeToAchieve: '4-6 years',
        careerPath: [
          { phase: 'Education', duration: '4 years', description: 'Bachelor\'s in Journalism or Communications' },
          { phase: 'Entry Level', duration: '0-3 years', description: 'Reporter - Cover local news in small markets' },
          { phase: 'Mid Level', duration: '3-7 years', description: 'Journalist - Larger markets and beats' },
          { phase: 'Senior Level', duration: '7+ years', description: 'Anchor/Correspondent - Major markets' },
        ],
        salaryRange: '$30k - $150k+',
        workplaces: ['TV Stations', 'Radio Networks', 'Digital News', 'Cable News', 'Freelance'],
        topCareers: [
          { name: 'Reporter', salary: '$30k-$50k' },
          { name: 'Broadcast Journalist', salary: '$55k-$85k' },
          { name: 'News Anchor', salary: '$80k-$200k+' },
        ]
      }
    ]
  }
];

export function LandingPage({ onGetStarted }: LandingPageProps) {
  const [selectedDepartment, setSelectedDepartment] = useState<Department | null>(null);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <div className="container mx-auto px-4 py-12">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-full mb-6 shadow-lg">
            <GraduationCap className="w-14 h-14 text-white" />
          </div>
          <h1 className="text-6xl mb-6 bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
            Career Guidance & Skill Development Platform
          </h1>
          <p className="text-2xl text-gray-700 max-w-3xl mx-auto mb-8">
            Discover your ideal career path with personalized recommendations, skill development roadmaps, and department-specific guidance
          </p>
        </div>

        {/* Motivational Section */}
        <div className="max-w-5xl mx-auto mb-16">
          <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12">
            <div className="text-center mb-10">
              <h2 className="text-3xl mb-4 text-gray-900">Your Journey Starts Here</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Every successful professional started where you are now. Whether you're discovering your passion or building on existing skills,
                we're here to guide you every step of the way.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 mb-12">
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
                  <Target className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-xl mb-2 text-gray-900">Discover Your Path</h3>
                <p className="text-gray-600">Find careers that align with your interests and strengths</p>
              </div>

              <div className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-purple-100 rounded-full mb-4">
                  <TrendingUp className="w-8 h-8 text-purple-600" />
                </div>
                <h3 className="text-xl mb-2 text-gray-900">Build Your Skills</h3>
                <p className="text-gray-600">Access curated learning paths from beginner to advanced</p>
              </div>

              <div className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
                  <Award className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-xl mb-2 text-gray-900">Achieve Success</h3>
                <p className="text-gray-600">Track progress and reach your career goals</p>
              </div>
            </div>

            {/* Inspirational Quote */}
            <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-2xl p-8 mb-10 border-2 border-indigo-200">
              <div className="flex items-start gap-4">
                <Lightbulb className="w-8 h-8 text-indigo-600 flex-shrink-0 mt-1" />
                <div>
                  <p className="text-lg text-gray-800 italic mb-2">
                    "The future belongs to those who believe in the beauty of their dreams. Your potential is limitless,
                    and with the right guidance, you can achieve anything you set your mind to."
                  </p>
                  <p className="text-sm text-gray-600">– Start building your future today</p>
                </div>
              </div>
            </div>

            {/* Start Journey Button */}
            <div className="text-center">
              <button
                onClick={onGetStarted}
                className="group inline-flex items-center gap-3 px-12 py-5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-full text-xl hover:from-indigo-700 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                <Rocket className="w-6 h-6" />
                Start Your Journey
                <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
              </button>
              <p className="text-sm text-gray-500 mt-4">No credit card required • Get started in minutes</p>
            </div>
          </div>
        </div>

        {/* Department Badges */}
        <div className="max-w-6xl mx-auto">
          <h3 className="text-center text-xl text-gray-700 mb-6">Explore Career Paths Across {DEPARTMENT_DATA.length} Departments</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {DEPARTMENT_DATA.map((dept) => (
              <button
                key={dept.name}
                onClick={() => setSelectedDepartment(dept)}
                className="bg-white/70 backdrop-blur rounded-xl p-4 text-center shadow-sm hover:shadow-lg transition-all hover:scale-105 cursor-pointer border-2 border-transparent hover:border-indigo-300"
              >
                <div className="text-3xl mb-2">{dept.icon}</div>
                <div className="text-xs text-gray-700">{dept.name}</div>
                <div className="text-xs text-indigo-600 mt-1">{dept.careers.length} careers</div>
              </button>
            ))}
          </div>
        </div>

        {/* Career Details Modal */}
        {selectedDepartment && (
          <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50 overflow-y-auto" onClick={() => setSelectedDepartment(null)}>
            <div className="bg-white rounded-3xl max-w-6xl w-full max-h-[90vh] overflow-y-auto my-8" onClick={(e) => e.stopPropagation()}>
              {/* Modal Header */}
              <div className="sticky top-0 bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-6 rounded-t-3xl z-10">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="text-5xl">{selectedDepartment.icon}</div>
                    <div>
                      <h2 className="text-3xl">{selectedDepartment.name}</h2>
                      <p className="text-indigo-100">{selectedDepartment.careers.length} Career Paths Available</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedDepartment(null)}
                    className="p-2 hover:bg-white/20 rounded-lg transition-colors"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>
              </div>

              {/* Modal Content */}
              <div className="p-8 space-y-8">
                {selectedDepartment.careers.map((career, index) => (
                  <div key={index} className="bg-gray-50 rounded-2xl p-6 border-2 border-gray-200 hover:border-indigo-300 transition-all">
                    <div className="mb-6">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h3 className="text-2xl text-gray-900 mb-2">{career.title}</h3>
                          <p className="text-gray-600">{career.description}</p>
                        </div>
                        <div className="text-right">
                          <div className="flex items-center gap-2 text-green-600 mb-1">
                            <DollarSign className="w-5 h-5" />
                            <span className="text-lg">{career.salaryRange}</span>
                          </div>
                          <div className="flex items-center gap-2 text-indigo-600 text-sm">
                            <Clock className="w-4 h-4" />
                            <span>{career.timeToAchieve}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      {/* Requirements */}
                      <div className="bg-white rounded-xl p-5">
                        <h4 className="flex items-center gap-2 text-lg mb-3 text-gray-900">
                          <CheckCircle2 className="w-5 h-5 text-indigo-600" />
                          Requirements
                        </h4>
                        <ul className="space-y-2">
                          {career.requirements.map((req, idx) => (
                            <li key={idx} className="flex items-start gap-2 text-sm text-gray-700">
                              <span className="text-indigo-600 mt-0.5">•</span>
                              <span>{req}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Workplaces */}
                      <div className="bg-white rounded-xl p-5">
                        <h4 className="flex items-center gap-2 text-lg mb-3 text-gray-900">
                          <MapPin className="w-5 h-5 text-indigo-600" />
                          Where You Can Work
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {career.workplaces.map((place, idx) => (
                            <span key={idx} className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-lg text-sm">
                              {place}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Career Path */}
                    <div className="mt-6 bg-white rounded-xl p-5">
                      <h4 className="flex items-center gap-2 text-lg mb-4 text-gray-900">
                        <BookOpen className="w-5 h-5 text-indigo-600" />
                        Career Path Timeline
                      </h4>
                      <div className="space-y-4">
                        {career.careerPath.map((phase, idx) => (
                          <div key={idx} className="flex gap-4">
                            <div className="flex flex-col items-center">
                              <div className="w-10 h-10 rounded-full bg-indigo-600 text-white flex items-center justify-center flex-shrink-0">
                                {idx + 1}
                              </div>
                              {idx < career.careerPath.length - 1 && (
                                <div className="w-0.5 h-full bg-indigo-300 my-2"></div>
                              )}
                            </div>
                            <div className="flex-1 pb-4">
                              <div className="flex items-baseline gap-3 mb-1">
                                <h5 className="text-gray-900">{phase.phase}</h5>
                                <span className="text-sm text-indigo-600">({phase.duration})</span>
                              </div>
                              <p className="text-sm text-gray-600">{phase.description}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Top Career Positions */}
                    <div className="mt-6 bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-5 border-2 border-indigo-200">
                      <h4 className="flex items-center gap-2 text-lg mb-4 text-gray-900">
                        <Briefcase className="w-5 h-5 text-indigo-600" />
                        Salary Progression
                      </h4>
                      <div className="grid md:grid-cols-3 gap-4">
                        {career.topCareers.map((position, idx) => (
                          <div key={idx} className="bg-white rounded-lg p-4">
                            <div className="text-sm text-gray-600 mb-1">{position.name}</div>
                            <div className="text-lg text-green-600">{position.salary}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}

                {/* Get Started CTA */}
                <div className="text-center pt-6 border-t-2 border-gray-200">
                  <p className="text-gray-600 mb-4">Ready to start your journey in {selectedDepartment.name}?</p>
                  <button
                    onClick={() => {
                      setSelectedDepartment(null);
                      onGetStarted();
                    }}
                    className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-full hover:from-indigo-700 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl"
                  >
                    <Rocket className="w-5 h-5" />
                    Start Your Journey
                    <ArrowRight className="w-5 h-5" />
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
