export interface User {
  email: string;
  username: string;
  isRegistered: boolean;
}

export enum SkillLevel {
  BEGINNER = 'BEGINNER',
  INTERMEDIATE = 'INTERMEDIATE',
  ADVANCED = 'ADVANCED',
  PRODIGY = 'PRODIGY'
}

export interface TrainingProgram {
  id: string;
  title: string;
  difficulty: SkillLevel;
  description: string;
  durationWeeks: number;
  exercises: Exercise[];
  targetHoldSeconds: number;
}

export interface Exercise {
  id: string;
  name: string;
  description: string;
  targetSets: number;
  targetSeconds: number;
  videoUrlPlaceholder?: string;
  category: 'FOUNDATION' | 'ALIGNMENT' | 'BALANCE' | 'STRENGTH';
  imagePlaceholderId: string;
}

export interface LoggedWorkout {
  id: string;
  exerciseId: string;
  exerciseName: string;
  holdSeconds: number;
  setsCompleted: number;
  date: string; // ISO String
  notes?: string;
  isSuccess: boolean;
}

export interface UserStats {
  level: SkillLevel;
  currentStreak: number;
  maxStreak: number;
  allTimeHoldSeconds: number;
  longestHoldSeconds: number;
  totalWorkoutsLogged: number;
}
