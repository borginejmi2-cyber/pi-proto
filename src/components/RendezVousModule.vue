<template>
  <div>
    <div class="flex items-center justify-between mb-6">
      <h2 class="text-3xl font-bold text-gray-900">Gestion des Rendez-vous</h2>
      <button
        @click="showAddModal = true"
        class="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
      >
        <Plus :size="20" />
        Nouveau rendez-vous
      </button>
    </div>

    <!-- Filter Tabs -->
    <div class="bg-white rounded-lg shadow-md mb-6">
      <div class="flex border-b border-gray-200">
        <button
          v-for="tab in tabs"
          :key="tab.id"
          @click="activeTab = tab.id"
          :class="[
            'px-6 py-3 font-medium transition-colors',
            activeTab === tab.id
              ? 'border-b-2 border-indigo-600 text-indigo-600'
              : 'text-gray-500 hover:text-gray-700'
          ]"
        >
          {{ tab.label }}
        </button>
      </div>
    </div>

    <!-- Appointments Table -->
    <div class="bg-white rounded-lg shadow-md overflow-hidden">
      <table class="w-full">
        <thead class="bg-gray-50 border-b border-gray-200">
          <tr>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Patient</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Médecin</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date & Heure</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Motif</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Statut</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-gray-200">
          <tr v-for="rdv in filteredRendezVous" :key="rdv.id" class="hover:bg-gray-50">
            <td class="px-6 py-4 whitespace-nowrap">
              <div class="flex items-center">
                <div class="flex-shrink-0 h-8 w-8 bg-blue-100 rounded-full flex items-center justify-center">
                  <Users :size="16" class="text-blue-600" />
                </div>
                <div class="ml-3">
                  <div class="text-sm font-medium text-gray-900">{{ rdv.patient }}</div>
                </div>
              </div>
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{{ rdv.medecin }}</td>
            <td class="px-6 py-4 whitespace-nowrap">
              <div class="text-sm text-gray-900">{{ formatDate(rdv.date_heure) }}</div>
              <div class="text-sm text-gray-500">{{ formatTime(rdv.date_heure) }}</div>
            </td>
            <td class="px-6 py-4 text-sm text-gray-900">
              <div class="max-w-xs truncate">{{ rdv.motif }}</div>
            </td>
            <td class="px-6 py-4 whitespace-nowrap">
              <span
                :class="[
                  'inline-flex px-2 py-1 text-xs font-semibold rounded-full',
                  rdv.statut === 'planifié' ? 'bg-blue-100 text-blue-800' :
                  rdv.statut === 'confirmé' ? 'bg-green-100 text-green-800' :
                  rdv.statut === 'effectué' ? 'bg-gray-100 text-gray-800' :
                  rdv.statut === 'annulé' ? 'bg-red-100 text-red-800' :
                  'bg-yellow-100 text-yellow-800'
                ]"
              >
                {{ rdv.statut }}
              </span>
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm">
              <div class="flex gap-2">
                <button @click="editRendezVous(rdv)" class="text-blue-600 hover:text-blue-900" aria-label="Modifier">
                  <Edit :size="18" />
                </button>
                <button
                  v-if="rdv.statut === 'planifié'"
                  @click="confirmRendezVous(rdv.id)"
                  class="text-green-600 hover:text-green-900"
                  aria-label="Confirmer"
                >
                  <Check :size="18" />
                </button>
                <button @click="deleteRendezVous(rdv.id)" class="text-red-600 hover:text-red-900" aria-label="Annuler">
                  <X :size="18" />
                </button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>

      <div v-if="filteredRendezVous.length === 0" class="text-center py-12 text-gray-500">
        Aucun rendez-vous trouvé
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { Plus, Users, Edit, X, Check } from 'lucide-vue-next';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';
import type { RendezVous } from '@/types';

interface Props {
  rendezVous: RendezVous[];
}

const props = defineProps<Props>();

const activeTab = ref('tous');
const showAddModal = ref(false);

const tabs = [
  { id: 'tous', label: 'Tous' },
  { id: 'aujourdhui', label: "Aujourd'hui" },
  { id: 'planifié', label: 'Planifiés' },
  { id: 'confirmé', label: 'Confirmés' },
  { id: 'effectué', label: 'Effectués' },
];

const filteredRendezVous = computed(() => {
  let filtered = props.rendezVous;

  if (activeTab.value === 'aujourdhui') {
    const today = format(new Date(), 'yyyy-MM-dd');
    filtered = filtered.filter(rdv => rdv.date_heure.startsWith(today));
  } else if (activeTab.value !== 'tous') {
    filtered = filtered.filter(rdv => rdv.statut === activeTab.value);
  }

  return filtered.sort((a, b) =>
    new Date(a.date_heure).getTime() - new Date(b.date_heure).getTime()
  );
});

const formatDate = (dateString: string) => {
  return format(new Date(dateString), 'dd/MM/yyyy', { locale: fr });
};

const formatTime = (dateString: string) => {
  return format(new Date(dateString), 'HH:mm', { locale: fr });
};

const editRendezVous = (rdv: RendezVous) => {
  console.log('Edit RDV:', rdv);
};

const confirmRendezVous = (id: number) => {
  console.log('Confirm RDV:', id);
};

const deleteRendezVous = (id: number) => {
  if (confirm('Êtes-vous sûr de vouloir annuler ce rendez-vous ?')) {
    console.log('Delete RDV:', id);
  }
};
</script>
