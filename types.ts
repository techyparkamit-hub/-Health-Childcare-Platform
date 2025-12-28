
export enum CareType {
  MEDICAL = 'MEDICAL',
  CHILDCARE = 'CHILDCARE',
  SYNERGY = 'SYNERGY'
}

export enum ReminderType {
  MEDICATION = 'MEDICATION',
  APPOINTMENT = 'APPOINTMENT',
  VACCINATION = 'VACCINATION',
  ROUTINE = 'ROUTINE'
}

export interface Caregiver {
  id: string;
  name: string;
  role: string;
  specialty: string;
  rating: number;
  avatar: string;
  type: CareType;
}

export interface CareEvent {
  id: string;
  title: string;
  time: string;
  duration: string;
  caregiver: string;
  type: CareType;
  status: 'upcoming' | 'completed' | 'in-progress';
  description?: string;
}

export interface VitalMetric {
  name: string;
  value: number;
  unit: string;
  status: 'normal' | 'warning' | 'critical';
  trend: 'up' | 'down' | 'stable';
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export interface Reminder {
  id: string;
  type: ReminderType;
  title: string;
  time: string;
  recurrence: string;
  dependentName?: string;
  completed: boolean;
  timezone?: string;
}
