export interface Staff {
  id: string;
  name: string;
  role: string;
  department: string;
  specializations: string[];
  certifications: string[];
  availability: {
    start: string;
    end: string;
  }[];
  workingHours: number;
}

export interface StaffingMetrics {
  currentPatients: number;
  predictedPatients: number;
  staffAvailable: number;
  staffNeeded: number;
  burnoutRisk: number;
}

export interface Alert {
  id: string;
  type: 'shortage' | 'burnout' | 'outbreak' | 'weather';
  message: string;
  severity: 'low' | 'medium' | 'high';
  timestamp: string;
}