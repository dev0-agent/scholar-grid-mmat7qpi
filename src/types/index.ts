export interface Subject {
  id: string;
  name: string;
  color: string;
}

export interface StudySession {
  id: string;
  subjectId: string;
  date: string; // ISO string date
  duration: number; // in minutes
  topic?: string;
  isCompleted: boolean;
}
