
export enum Step {
  InfoEntry = 1,
  ImageAnalysis = 2,
  ToDoPrompts = 3,
  DiagnosisPlan = 4,
  DecisionSupport = 5,
  SimilarCases = 6,
  ReportGeneration = 7,
}

export interface PatientInfo {
  id: string;
  name: string;
  gender: string;
  age: number;
  chiefComplaint: string;
}

export interface History {
  dental: string;
  grinding: string;
  systemic: string;
  infectious: string;
  allergy: string;
}

export interface ImageStatus {
  name: string;
  status: 'synced' | 'missing';
}

export interface ToDoItem {
  id: number;
  title: string;
  reason: string;
  teeth: string;
  result?: string;
  status: 'pending' | 'completed';
  warning?: string;
  details?: string[];
}

export interface PatientImages {
  face: string | null;
  oral: string | null;
  panoramic: string | null;
  cbct: string | null;
  lateral: string | null;
  periapical: string | null;
  oralScan: string | null;
  faceScan: string | null;
}
