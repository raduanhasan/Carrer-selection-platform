# Career Guidance & Skill Development Platform

A full-stack web application designed to help students and young professionals discover suitable career paths based on their interests, skills, academic strengths, and career preferences. The platform provides personalized career recommendations, skill gap analysis, and structured learning roadmaps to support professional growth.

## Developed By

* Shehab Al Koraishe
* Raduan Hasan

*Academic Project*
Department of Computer Science & Engineering (CSE)
United International University (UIU)

---

# Project Overview

The Career Guidance & Skill Development Platform assists users in identifying career opportunities that align with their strengths and interests. The system supports both experienced users who already possess relevant skills and beginners who are starting from scratch.

The platform evaluates user information through a rule-based recommendation engine and generates personalized career suggestions along with learning paths and development resources.

---

# Key Features

## Department Explorer

Users can explore multiple academic and professional domains through an interactive landing page. Each department provides sample career information, salary ranges, and descriptions.

### Supported Departments

* Engineering
* Business
* Medicine
* Arts & Humanities
* Social Sciences
* Science & Research
* Law & Legal
* Education
* IT & Technology
* Architecture
* Environment
* Media & Film
* Undecided (Explore All Departments)

---

## User Authentication

The platform uses Firebase Authentication for secure account management.

### Features

* User Registration
* User Login
* Session Persistence
* Account Recovery Through Firebase Authentication
* Personalized User Profiles

---

## Dual User Path System

### I Have Skills

Designed for users with existing skills and experience.

Provides:

* Career matching
* Skill gap analysis
* Advanced learning recommendations
* Professional development guidance

### Starting From Scratch

Designed for beginners.

Provides:

* Beginner-friendly career suggestions
* Foundational learning paths
* Step-by-step skill development roadmaps

---

## Job Preference Collection

The platform gathers user preferences to improve recommendation accuracy.

### Job Types

* Full-Time
* Part-Time
* Contract
* Freelance
* Internship
* Temporary

### Work Modes

* Remote
* Hybrid
* On-Site

### Additional Preferences

* Expected Salary Range

---

## Multi-Step Profile Builder

### Step 1

Select Department

### Step 2

Choose Interests

### Step 3

Select Existing Skills (Skilled Path Only)

### Step 4

Choose Academic Strengths

### Step 5

Select Educational Level

Available Levels:

* High School
* Undergraduate
* Graduate
* Professional

---

## Smart Recommendation Engine

The recommendation system evaluates:

* Department selection
* User interests
* Existing skills
* Academic strengths
* Career requirements

The engine generates ranked career recommendations and highlights the most suitable career paths for the user.

### Special Undecided Mode

Users who are unsure about their future career can select the *Undecided* option, allowing the platform to compare careers across all departments and recommend the best matches.

---

## Results Dashboard

### Overview Tab

Displays:

* Top recommended career
* Match score
* Career description
* Salary range
* Required skills

### Skills Analysis Tab

Available for skilled users.

Provides:

* Matched skills
* Missing skills
* Skill gap percentage
* Progress indicators

### Learning Paths Tab

Displays structured development plans including:

* Online Courses
* Professional Certifications
* Practical Projects
* Internship Opportunities

Each learning path contains:

* Difficulty Level
* Duration
* Learning Objectives
* Skills Gained
* Prerequisites
* Recommended Next Steps

---

## Data Persistence

User data is stored using Firebase Firestore.

Stored Information:

* User Profile
* Preferences
* Skills
* Recommendations
* Progress Data

Benefits:

* Automatic data saving
* Persistent user sessions
* Data recovery after login
* Personalized experience across visits

---

# Technology Stack

## Frontend

* React 18
* TypeScript
* Vite
* Tailwind CSS
* Lucide React

## Backend & Cloud Services

* Firebase Authentication
* Firebase Firestore
* Firebase SDK v12

---

# System Architecture

text
User
  ↓
React Frontend
  ↓
Profile & Preference Collection
  ↓
Recommendation Engine
  ↓
Career Recommendations
  ↓
Learning Path Generation
  ↓
Firebase Firestore Storage


---

# Project Structure

text
src/
├── app/
│   ├── App.tsx
│   └── components/
│       ├── LandingPage.tsx
│       ├── LoginPage.tsx
│       ├── ProfileForm.tsx
│       ├── RecommendationEngine.tsx
│       └── ResultsDashboard.tsx
│
├── config/
│   └── firebase.ts
│
├── services/
│   ├── authService.ts
│   └── firestoreService.ts
│
└── styles/
    ├── fonts.css
    ├── theme.css
    └── index.css


---

# Career Database

The platform currently contains:

* 48 Career Profiles
* 12 Professional Departments
* Multiple Learning Paths per Department
* Curated Educational Resources

### Sample Careers

#### Engineering

* Software Engineer
* Data Scientist
* Civil Engineer
* Robotics Engineer

#### Business

* Marketing Manager
* Entrepreneur
* Financial Analyst
* Product Manager

#### IT & Technology

* Cybersecurity Analyst
* Cloud Engineer
* Network Administrator
* DevOps Engineer

#### Media & Film

* Film Director
* Video Editor
* Broadcast Journalist
* Content Creator

---

# Installation & Setup

## Prerequisites

* Node.js 18+
* npm or pnpm
* Firebase Project

---

## Clone Repository

bash
git clone <repository-url>
cd <project-folder>


## Install Dependencies

bash
npm install


or

bash
pnpm install


---

## Configure Environment Variables

Create a .env file in the root directory:

env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id


---

## Configure Firebase

1. Create a Firebase Project.
2. Enable Authentication.
3. Enable Email/Password Sign-In.
4. Create a Firestore Database.
5. Configure Firestore Rules.

---

## Run Development Server

bash
npm run dev


Application URL:

text
http://localhost:5173


---

# How to Use

1. Create an account or log in.
2. Choose your user path.
3. Set job preferences.
4. Complete the profile form.
5. Generate career recommendations.
6. Review skill analysis.
7. Explore personalized learning paths.

---

# Security

The platform uses Firebase Authentication and Firestore security rules to ensure that users can only access and modify their own data.

User passwords are securely managed by Firebase Authentication and are never stored directly in Firestore.

---

# Current Limitations

* Rule-based recommendation engine
* Static career database
* No real-time job market integration
* Password reset feature not implemented
* English language support only

---

# Future Enhancements

* AI-Powered Career Recommendation System
* Resume Upload & Skill Extraction
* Real-Time Job Listings Integration
* Career Mentor Chat Assistant
* Progress Tracking Dashboard
* Mobile Application (React Native)
* Multi-Language Support
* Advanced Analytics & Reporting

---

# Acknowledgements

* Firebase
* React
* Tailwind CSS
* Vite
* Lucide React
* Coursera
* edX
* LinkedIn Learning

---

# License

This project was developed for academic and educational purposes.

© 2026 Shehab Al Koraishe & Raduan Hasan. All Rights Reserved.
