<template>
  <div>
    <div class="flex items-center justify-between mb-6">
      <h2 class="text-3xl font-bold text-gray-900">Historique des Consultations</h2>
      <button
        @click="showAddModal = true"
        class="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
      >
        <Plus :size="20" />
        Nouvelle consultation
      </button>
    </div>

    <!-- Search -->
    <div class="bg-white rounded-lg shadow-md p-4 mb-6">
      <input
        v-model="searchQuery"
        type="text"
        placeholder="Rechercher une consultation..."
        class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
      />
    </div>

    <!-- Consultations List -->
    <div class="space-y-4">
      <div
        v-for="consultation in filteredConsultations"
        :key="consultation.id"
        class="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
      >
        <div class="flex items-start justify-between mb-4">
          <div class="flex items-start gap-4">
            <div class="flex-shrink-0 h-12 w-12 bg-purple-100 rounded-full flex items-center justify-center">
              <FileText :size="24" class="text-purple-600" />
            </div>
            <div>
              <h3 class="text-lg font-semibold text-gray-900">{{ consultation.patient }}</h3>
              <p class="text-sm text-gray-600">Par {{ consultation.medecin }}</p>
              <p class="text-sm text-gray-500 mt-1">{{ formatDate(consultation.date) }}</p>
            </div>
          </div>
          <div class="flex gap-2">
            <button @click="viewConsultation(consultation)" class="text-indigo-600 hover:text-indigo-900" aria-label="Voir détails">
              <Eye :size="20" />
            </button>
            <button @click="editConsultation(consultation)" class="text-blue-600 hover:text-blue-900" aria-label="Modifier">
              <Edit :size="20" />
            </button>
            <button @click="deleteConsultation(consultation.id)" class="text-red-600 hover:text-red-900" aria-label="Supprimer">
              <Trash2 :size="20" />
            </button>
          </div>
        </div>

        <div class="space-y-3">
          <div>
            <p class="text-sm font-medium text-gray-500">Diagnostic</p>
            <p class="text-gray-900">{{ consultation.diagnostic }}</p>
          </div>
          <div>
            <p class="text-sm font-medium text-gray-500">Notes</p>
            <p class="text-gray-700">{{ consultation.notes }}</p>
          </div>
          <div v-if="consultation.prescription">
            <p class="text-sm font-medium text-gray-500">Prescription</p>
            <p class="text-gray-700">{{ consultation.prescription }}</p>
          </div>
        </div>
      </div>

      <div v-if="filteredConsultations.length === 0" class="bg-white rounded-lg shadow-md p-12 text-center text-gray-500">
        Aucune consultation trouvée
      </div>
    </div>

    <!-- Consultation Detail Modal -->
    <div
      v-if="selectedConsultation"
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
      @click.self="selectedConsultation = null"
    >
      <div class="bg-white rounded-lg shadow-xl max-w-2xl w-full p-6 max-h-[90vh] overflow-y-auto">
        <div class="flex items-center justify-between mb-6">
          <h3 class="text-2xl font-bold text-gray-900">Détails de la Consultation</h3>
          <button @click="selectedConsultation = null" class="text-gray-400 hover:text-gray-600">
            <X :size="24" />
          </button>
        </div>

        <div class="space-y-4">
          <div class="grid grid-cols-2 gap-4">
            <div>
              <p class="text-sm font-medium text-gray-500">Patient</p>
              <p class="text-gray-900">{{ selectedConsultation.patient }}</p>
            </div>
            <div>
              <p class="text-sm font-medium text-gray-500">Médecin</p>
              <p class="text-gray-900">{{ selectedConsultation.medecin }}</p>
            </div>
            <div class="col-span-2">
              <p class="text-sm font-medium text-gray-500">Date</p>
              <p class="text-gray-900">{{ formatDate(selectedConsultation.date) }}</p>
            </div>
            <div class="col-span-2">
              <p class="text-sm font-medium text-gray-500">Diagnostic</p>
              <p class="text-gray-900">{{ selectedConsultation.diagnostic }}</p>
            </div>
            <div class="col-span-2">
              <p class="text-sm font-medium text-gray-500">Notes</p>
              <p class="text-gray-900">{{ selectedConsultation.notes }}</p>
            </div>
            <div v-if="selectedConsultation.prescription" class="col-span-2">
              <p class="text-sm font-medium text-gray-500">Prescription</p>
              <p class="text-gray-900 whitespace-pre-line">{{ selectedConsultation.prescription }}</p>
            </div>
          </div>
        </div>

        <div class="mt-6 flex justify-end gap-3">
          <button
            @click="selectedConsultation = null"
            class="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          >
            Fermer
          </button>
          <button class="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors">
            Imprimer
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { Plus, FileText, Eye, Edit, Trash2, X } from 'lucide-vue-next';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';
import type { Consultation } from '@/types';

interface Props {
  consultations: Consultation[];
}

const props = defineProps<Props>();

const searchQuery = ref('');
const selectedConsultation = ref<Consultation | null>(null);
const showAddModal = ref(false);

const filteredConsultations = computed(() => {
  if (!searchQuery.value) return props.consultations;

  const query = searchQuery.value.toLowerCase();
  return props.consultations.filter(c =>
    c.patient.toLowerCase().includes(query) ||
    c.diagnostic.toLowerCase().includes(query) ||
    c.notes.toLowerCase().includes(query)
  );
});

const formatDate = (dateString: string) => {
  return format(new Date(dateString), 'dd MMMM yyyy', { locale: fr });
};

const viewConsultation = (consultation: Consultation) => {
  selectedConsultation.value = consultation;
};

const editConsultation = (consultation: Consultation) => {
  console.log('Edit consultation:', consultation);
};

const deleteConsultation = (id: number) => {
  if (confirm('Êtes-vous sûr de vouloir supprimer cette consultation ?')) {
    console.log('Delete consultation:', id);
  }
};
</script>
