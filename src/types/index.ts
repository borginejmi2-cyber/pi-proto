export interface User {
  id: number;
  nom: string;
  prenom: string;
  email: string;
  role: 'médecin' | 'assistant' | 'infirmier';
  statut: 'actif' | 'inactif';
  date_creation: string;
}

export interface Patient {
  id: number;
  nom: string;
  prenom: string;
  date_naissance: string;
  sexe: 'M' | 'F';
  telephone: string;
  email: string;
  adresse: string;
}

export interface RendezVous {
  id: number;
  patient: string;
  patient_id?: number;
  medecin: string;
  medecin_id?: number;
  date_heure: string;
  statut: 'planifié' | 'confirmé' | 'effectué' | 'annulé' | 'reporté';
  motif: string;
}

export interface Consultation {
  id: number;
  patient: string;
  patient_id?: number;
  medecin: string;
  medecin_id?: number;
  date: string;
  diagnostic: string;
  notes: string;
  prescription?: string;
}

export interface AuditLog {
  id: number;
  utilisateur: string;
  utilisateur_id?: number;
  action: 'création' | 'modification' | 'suppression' | 'consultation';
  entite: string;
  details: string;
  date: string;
  ip_address?: string;
}

export interface Stats {
  patients: number;
  appointmentsToday: number;
  consultations: number;
  users: number;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface ApiResponse<T> {
  data: T;
  message?: string;
  success: boolean;
}
