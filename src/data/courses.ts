// src/data/courses.ts

export type Course = {
  videoUrl?: string | null;
  id: number;
  title: string;
  description: string;
  imageUrl?: string | null;
  category?: {
    name: string;
  } | null;
  _count?: {
    lessons: number;
  };
  lessons?: Array<{
    duration?: number | null;
  }>;
  // AI Literacy Skills
  skillDataResearch?: boolean;
  skillDataAnalysis?: boolean;
  skillAcademicCommunication?: boolean;
  skillEnglishProficiency?: boolean;
  skillDataPrivacy?: boolean;
};

export const coursesData: Course[] = [];
