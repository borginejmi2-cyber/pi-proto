<template>
  <div>
    <div class="flex items-center justify-between mb-6">
      <h2 class="text-3xl font-bold text-gray-900">Gestion des Patients</h2>
      <button
        @click="showAddModal = true"
        class="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
      >
        <Plus :size="20" />
        Nouveau patient
      </button>
    </div>

    <!-- Search and Filter -->
    <div class="bg-white rounded-lg shadow-md p-4 mb-6">
      <div class="flex gap-4">
        <div class="flex-1">
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Rechercher un patient..."
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
          />
        </div>
        <button class="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
          <Filter :size="20" />
        </button>
      </div>
    </div>

    <!-- Patients Table -->
    <div class="bg-white rounded-lg shadow-md overflow-hidden">
      <table class="w-full">
        <thead class="bg-gray-50 border-b border-gray-200">
          <tr>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Patient</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date de naissance</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Téléphone</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-gray-200">
          <tr v-for="patient in filteredPatients" :key="patient.id" class="hover:bg-gray-50">
            <td class="px-6 py-4 whitespace-nowrap">
              <div class="flex items-center">
                <div class="flex-shrink-0 h-10 w-10 bg-indigo-100 rounded-full flex items-center justify-center">
                  <span class="text-indigo-600 font-semibold">{{ patient.prenom[0] }}{{ patient.nom[0] }}</span>
                </div>
                <div class="ml-4">
                  <div class="text-sm font-medium text-gray-900">{{ patient.prenom }} {{ patient.nom }}</div>
                  <div class="text-sm text-gray-500">{{ patient.sexe === 'M' ? 'Homme' : 'Femme' }}</div>
                </div>
              </div>
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
              {{ formatDate(patient.date_naissance) }}
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
              {{ patient.telephone }}
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
              {{ patient.email }}
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm">
              <div class="flex gap-2">
                <button @click="viewPatient(patient)" class="text-indigo-600 hover:text-indigo-900" aria-label="Voir détails">
                  <Eye :size="18" />
                </button>
                <button @click="editPatient(patient)" class="text-blue-600 hover:text-blue-900" aria-label="Modifier">
                  <Edit :size="18" />
                </button>
                <button @click="deletePatient(patient.id)" class="text-red-600 hover:text-red-900" aria-label="Supprimer">
                  <Trash2 :size="18" />
                </button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Patient Detail Modal -->
    <div
      v-if="selectedPatient"
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
      @click.self="selectedPatient = null"
    >
      <div class="bg-white rounded-lg shadow-xl max-w-2xl w-full p-6">
        <div class="flex items-center justify-between mb-6">
          <h3 class="text-2xl font-bold text-gray-900">Fiche Patient</h3>
          <button @click="selectedPatient = null" class="text-gray-400 hover:text-gray-600">
            <X :size="24" />
          </button>
        </div>

        <div class="space-y-4">
          <div class="grid grid-cols-2 gap-4">
            <div>
              <p class="text-sm font-medium text-gray-500">Nom</p>
              <p class="text-gray-900">{{ selectedPatient.nom }}</p>
            </div>
            <div>
              <p class="text-sm font-medium text-gray-500">Prénom</p>
              <p class="text-gray-900">{{ selectedPatient.prenom }}</p>
            </div>
            <div>
              <p class="text-sm font-medium text-gray-500">Date de naissance</p>
              <p class="text-gray-900">{{ formatDate(selectedPatient.date_naissance) }}</p>
            </div>
            <div>
              <p class="text-sm font-medium text-gray-500">Sexe</p>
              <p class="text-gray-900">{{ selectedPatient.sexe === 'M' ? 'Homme' : 'Femme' }}</p>
            </div>
            <div>
              <p class="text-sm font-medium text-gray-500">Téléphone</p>
              <p class="text-gray-900">{{ selectedPatient.telephone }}</p>
            </div>
            <div>
              <p class="text-sm font-medium text-gray-500">Email</p>
              <p class="text-gray-900">{{ selectedPatient.email }}</p>
            </div>
            <div class="col-span-2">
              <p class="text-sm font-medium text-gray-500">Adresse</p>
              <p class="text-gray-900">{{ selectedPatient.adresse }}</p>
            </div>
          </div>

          <div class="mt-6 pt-6 border-t border-gray-200">
            <h4 class="text-lg font-semibold text-gray-900 mb-4">Consultations récentes</h4>
            <div v-if="patientConsultations.length === 0" class="text-center text-gray-500 py-4">
              Aucune consultation
            </div>
            <div v-else class="space-y-3">
              <div
                v-for="consultation in patientConsultations"
                :key="consultation.id"
                class="p-4 bg-gray-50 rounded-lg"
              >
                <div class="flex justify-between items-start mb-2">
                  <p class="font-medium text-gray-900">{{ consultation.diagnostic }}</p>
                  <p class="text-sm text-gray-500">{{ formatDate(consultation.date) }}</p>
                </div>
                <p class="text-sm text-gray-600">{{ consultation.notes }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { Plus, Filter, Eye, Edit, Trash2, X } from 'lucide-vue-next';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';
import type { Patient, Consultation } from '@/types';

interface Props {
  patients: Patient[];
  consultations: Consultation[];
}

const props = defineProps<Props>();

const searchQuery = ref('');
const selectedPatient = ref<Patient | null>(null);
const showAddModal = ref(false);

const filteredPatients = computed(() => {
  if (!searchQuery.value) return props.patients;

  const query = searchQuery.value.toLowerCase();
  return props.patients.filter(p =>
    p.nom.toLowerCase().includes(query) ||
    p.prenom.toLowerCase().includes(query) ||
    p.email.toLowerCase().includes(query) ||
    p.telephone.includes(query)
  );
});

const patientConsultations = computed(() => {
  if (!selectedPatient.value) return [];
  const patientName = `${selectedPatient.value.prenom} ${selectedPatient.value.nom}`;
  return props.consultations.filter(c => c.patient === patientName);
});

const formatDate = (dateString: string) => {
  return format(new Date(dateString), 'dd/MM/yyyy', { locale: fr });
};

const viewPatient = (patient: Patient) => {
  selectedPatient.value = patient;
};

const editPatient = (patient: Patient) => {
  console.log('Edit patient:', patient);
};

const deletePatient = (id: number) => {
  if (confirm('Êtes-vous sûr de vouloir supprimer ce patient ?')) {
    console.log('Delete patient:', id);
  }
};
</script>
