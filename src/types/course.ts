
export interface CourseStepContent {
  type: 'video' | 'document' | 'tp' | 'exam' | 'meeting';
  data: {
    // Vidéo
    videoFile?: File;
    youtubeUrl?: string;
    
    // Document
    documentFile?: File;
    documentUrl?: string;
    
    // TP
    tpInstructions?: string;
    tpSubmissionLink?: string;
    
    // Examen
    examContent?: string;
    examOptions?: string[];
    examType?: 'multiple-choice' | 'open' | 'upload';
    
    // Rencontre
    meetingPlatform?: 'google-meet' | 'zoom' | 'teams';
    meetingUrl?: string;
    meetingDate?: Date;
    
    // Dates communes
    startDate?: Date;
    endDate?: Date;
  };
}

export interface CourseStep {
  id: string;
  title: string;
  description: string;
  content: CourseStepContent;
  order: number;
  isPublished: boolean;
  scheduledDate?: Date;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  level: 'licence' | 'master' | 'doctorat';
  coverImage?: string;
  coverImageFile?: File;
  steps: CourseStep[];
  createdAt: Date;
  updatedAt: Date;
  teacherId: string;
  isPublished: boolean;
}

export interface CourseFormData {
  title: string;
  description: string;
  level: 'licence' | 'master' | 'doctorat';
  coverImageFile?: File;
  steps: CourseStep[];
}
