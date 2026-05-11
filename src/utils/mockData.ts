import type { User, Patient, RendezVous, Consultation, AuditLog } from '@/types';

export const mockUsers: User[] = [
  { id: 1, nom: 'Dubois', prenom: 'Marie', email: 'marie.dubois@cabinet.fr', role: 'médecin', statut: 'actif', date_creation: '2024-01-15' },
  { id: 2, nom: 'Martin', prenom: 'Jean', email: 'jean.martin@cabinet.fr', role: 'assistant', statut: 'actif', date_creation: '2024-02-20' },
  { id: 3, nom: 'Bernard', prenom: 'Sophie', email: 'sophie.bernard@cabinet.fr', role: 'infirmier', statut: 'actif', date_creation: '2024-03-10' }
];

export const mockPatients: Patient[] = [
  { id: 1, nom: 'Dupont', prenom: 'Pierre', date_naissance: '1980-05-15', sexe: 'M', telephone: '06 12 34 56 78', email: 'pierre.dupont@email.fr', adresse: '15 rue de la Paix, 75001 Paris' },
  { id: 2, nom: 'Lefebvre', prenom: 'Claire', date_naissance: '1992-08-22', sexe: 'F', telephone: '06 98 76 54 32', email: 'claire.lefebvre@email.fr', adresse: '28 avenue Victor Hugo, 75016 Paris' },
  { id: 3, nom: 'Moreau', prenom: 'Thomas', date_naissance: '1975-12-03', sexe: 'M', telephone: '06 45 67 89 01', email: 'thomas.moreau@email.fr', adresse: '42 boulevard Saint-Germain, 75005 Paris' }
];

export const mockRendezVous: RendezVous[] = [
  { id: 1, patient: 'Dupont Pierre', patient_id: 1, medecin: 'Dr. Dubois', medecin_id: 1, date_heure: '2026-05-11T09:00', statut: 'planifié', motif: 'Consultation générale' },
  { id: 2, patient: 'Lefebvre Claire', patient_id: 2, medecin: 'Dr. Dubois', medecin_id: 1, date_heure: '2026-05-11T10:30', statut: 'planifié', motif: 'Suivi post-opératoire' },
  { id: 3, patient: 'Moreau Thomas', patient_id: 3, medecin: 'Dr. Dubois', medecin_id: 1, date_heure: '2026-05-11T14:00', statut: 'effectué', motif: 'Contrôle diabète' },
  { id: 4, patient: 'Dupont Pierre', patient_id: 1, medecin: 'Dr. Dubois', medecin_id: 1, date_heure: '2026-05-12T11:00', statut: 'planifié', motif: 'Résultats analyses' }
];

export const mockConsultations: Consultation[] = [
  { id: 1, patient: 'Moreau Thomas', patient_id: 3, medecin: 'Dr. Dubois', medecin_id: 1, date: '2026-05-11', diagnostic: 'Diabète de type 2 stabilisé', notes: 'HbA1c à 6.8%, bon contrôle glycémique', prescription: 'Metformine 1000mg 2x/jour' },
  { id: 2, patient: 'Dupont Pierre', patient_id: 1, medecin: 'Dr. Dubois', medecin_id: 1, date: '2026-05-05', diagnostic: 'Hypertension artérielle', notes: 'Tension 140/90, ajustement traitement', prescription: 'Ramipril 5mg 1x/jour' }
];

export const mockAudit: AuditLog[] = [
  { id: 1, utilisateur: 'Dr. Dubois', utilisateur_id: 1, action: 'création', entite: 'Rendez-vous', details: 'RDV pour Dupont Pierre', date: '2026-05-11 08:45:23', ip_address: '192.168.1.10' },
  { id: 2, utilisateur: 'Jean Martin', utilisateur_id: 2, action: 'modification', entite: 'Patient', details: 'Mise à jour téléphone Lefebvre Claire', date: '2026-05-11 09:12:45', ip_address: '192.168.1.15' },
  { id: 3, utilisateur: 'Dr. Dubois', utilisateur_id: 1, action: 'création', entite: 'Consultation', details: 'Consultation Moreau Thomas', date: '2026-05-11 14:30:12', ip_address: '192.168.1.10' }
];
