
import React from 'react';
import { CareType, Caregiver, CareEvent, VitalMetric, Reminder, ReminderType } from './types';

export const COLORS = {
  primary: '#0D9488', // Teal 600
  secondary: '#F59E0B', // Amber 500
  background: '#F8FAFC',
  card: '#FFFFFF',
  text: '#1E293B',
  accent: '#6366F1',
};

export const SAMPLE_CAREGIVERS: Caregiver[] = [
  {
    id: '1',
    name: 'Sarah Mitchell, RN',
    role: 'Registered Nurse',
    specialty: 'Post-Op Recovery',
    rating: 4.9,
    avatar: 'https://picsum.photos/seed/nurse1/200',
    type: CareType.MEDICAL
  },
  {
    id: '2',
    name: 'David Chen',
    role: 'Early Childhood Educator',
    specialty: 'Developmental Milestones',
    rating: 4.8,
    avatar: 'https://picsum.photos/seed/teacher1/200',
    type: CareType.CHILDCARE
  },
  {
    id: '3',
    name: 'Elena Rodriguez',
    role: 'Pediatric Specialist',
    specialty: 'Combined Family Care',
    rating: 5.0,
    avatar: 'https://picsum.photos/seed/doctor1/200',
    type: CareType.SYNERGY
  }
];

export const SAMPLE_EVENTS: CareEvent[] = [
  {
    id: 'e1',
    title: 'Post-Op Vital Check',
    time: '09:00 AM',
    duration: '45m',
    caregiver: 'Sarah Mitchell, RN',
    type: CareType.MEDICAL,
    status: 'completed'
  },
  {
    id: 'e2',
    title: 'Pre-K Learning Module: Numbers',
    time: '11:00 AM',
    duration: '1h',
    caregiver: 'David Chen',
    type: CareType.CHILDCARE,
    status: 'in-progress'
  },
  {
    id: 'e3',
    title: 'Family Wellness Review',
    time: '02:30 PM',
    duration: '30m',
    caregiver: 'Elena Rodriguez',
    type: CareType.SYNERGY,
    status: 'upcoming'
  },
  {
    id: 'e4',
    title: 'Evening Physical Therapy',
    time: '05:00 PM',
    duration: '1h',
    caregiver: 'Sarah Mitchell, RN',
    type: CareType.MEDICAL,
    status: 'upcoming'
  }
];

export const SAMPLE_VITALS: VitalMetric[] = [
  { name: 'Heart Rate', value: 72, unit: 'bpm', status: 'normal', trend: 'stable' },
  { name: 'Oxygen Saturation', value: 98, unit: '%', status: 'normal', trend: 'stable' },
  { name: 'Sleep Quality', value: 84, unit: '%', status: 'warning', trend: 'down' },
  { name: 'Step Count', value: 4200, unit: 'steps', status: 'normal', trend: 'up' }
];

export const SAMPLE_REMINDERS: Reminder[] = [
  {
    id: 'r1',
    type: ReminderType.MEDICATION,
    title: 'Lisinopril (10mg)',
    time: '08:00 AM',
    recurrence: 'Daily',
    dependentName: 'George (Grandpa)',
    completed: true,
    timezone: 'Local'
  },
  {
    id: 'r2',
    type: ReminderType.VACCINATION,
    title: 'Flu Shot Appointment',
    time: '10:30 AM',
    recurrence: 'Once',
    dependentName: 'Leo (Son)',
    completed: false,
    timezone: 'EST'
  },
  {
    id: 'r3',
    type: ReminderType.APPOINTMENT,
    title: 'Pediatrician Checkup',
    time: '03:15 PM',
    recurrence: 'Once',
    dependentName: 'Leo (Son)',
    completed: false,
    timezone: 'Local'
  }
];
