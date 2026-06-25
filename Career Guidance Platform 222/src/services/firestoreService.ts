import {
  doc,
  setDoc,
  getDoc,
  updateDoc,
  DocumentData
} from 'firebase/firestore';
import { db } from '../config/firebase';
import { StudentProfile } from '../app/components/ProfileForm';
import { JobPreferences } from '../app/components/LoginPage';

export interface UserData {
  uid: string;
  email: string;
  name: string;
  jobPreferences?: JobPreferences;
  profile?: StudentProfile;
  hasSkills?: boolean;
  createdAt: Date;
  updatedAt: Date;
}

// Save user profile to Firestore
export const saveUserProfile = async (
  uid: string,
  profileData: Partial<UserData>
): Promise<void> => {
  try {
    const userRef = doc(db, 'users', uid);
    await setDoc(userRef, {
      ...profileData,
      updatedAt: new Date()
    }, { merge: true });
  } catch (error: any) {
    throw new Error(error.message || 'Failed to save profile');
  }
};

// Get user profile from Firestore
export const getUserProfile = async (uid: string): Promise<UserData | null> => {
  try {
    const userRef = doc(db, 'users', uid);
    const userSnap = await getDoc(userRef);

    if (userSnap.exists()) {
      return userSnap.data() as UserData;
    }
    return null;
  } catch (error: any) {
    throw new Error(error.message || 'Failed to get profile');
  }
};

// Update user job preferences
export const updateJobPreferences = async (
  uid: string,
  preferences: JobPreferences
): Promise<void> => {
  try {
    const userRef = doc(db, 'users', uid);
    await updateDoc(userRef, {
      jobPreferences: preferences,
      updatedAt: new Date()
    });
  } catch (error: any) {
    throw new Error(error.message || 'Failed to update preferences');
  }
};

// Update user student profile
export const updateStudentProfile = async (
  uid: string,
  profile: StudentProfile
): Promise<void> => {
  try {
    const userRef = doc(db, 'users', uid);
    await updateDoc(userRef, {
      profile: profile,
      updatedAt: new Date()
    });
  } catch (error: any) {
    throw new Error(error.message || 'Failed to update student profile');
  }
};

// Create initial user document
export const createUserDocument = async (
  uid: string,
  email: string,
  name: string
): Promise<void> => {
  try {
    const userRef = doc(db, 'users', uid);
    await setDoc(userRef, {
      uid,
      email,
      name,
      createdAt: new Date(),
      updatedAt: new Date()
    });
  } catch (error: any) {
    throw new Error(error.message || 'Failed to create user document');
  }
};
