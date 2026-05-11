<template>
  <div>
    <div class="flex items-center justify-between mb-6">
      <h2 class="text-3xl font-bold text-gray-900">Traçabilité & Audit</h2>
      <button class="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
        <Download :size="20" />
        Exporter
      </button>
    </div>

    <!-- Filters -->
    <div class="bg-white rounded-lg shadow-md p-4 mb-6">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">Action</label>
          <select
            v-model="filters.action"
            class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
          >
            <option value="">Toutes</option>
            <option value="création">Création</option>
            <option value="modification">Modification</option>
            <option value="suppression">Suppression</option>
            <option value="consultation">Consultation</option>
          </select>
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">Entité</label>
          <select
            v-model="filters.entite"
            class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
          >
            <option value="">Toutes</option>
            <option value="Patient">Patient</option>
            <option value="Rendez-vous">Rendez-vous</option>
            <option value="Consultation">Consultation</option>
            <option value="Utilisateur">Utilisateur</option>
          </select>
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">Utilisateur</label>
          <input
            v-model="filters.utilisateur"
            type="text"
            placeholder="Nom d'utilisateur"
            class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
          />
        </div>
        <div class="flex items-end">
          <button
            @click="resetFilters"
            class="w-full px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          >
            Réinitialiser
          </button>
        </div>
      </div>
    </div>

    <!-- Audit Logs Table -->
    <div class="bg-white rounded-lg shadow-md overflow-hidden">
      <table class="w-full">
        <thead class="bg-gray-50 border-b border-gray-200">
          <tr>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date & Heure</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Utilisateur</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Action</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Entité</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Détails</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">IP</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-gray-200">
          <tr v-for="log in filteredLogs" :key="log.id" class="hover:bg-gray-50">
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
              {{ formatDateTime(log.date) }}
            </td>
            <td class="px-6 py-4 whitespace-nowrap">
              <div class="flex items-center">
                <div class="flex-shrink-0 h-8 w-8 bg-indigo-100 rounded-full flex items-center justify-center">
                  <User :size="16" class="text-indigo-600" />
                </div>
                <div class="ml-3">
                  <div class="text-sm font-medium text-gray-900">{{ log.utilisateur }}</div>
                </div>
              </div>
            </td>
            <td class="px-6 py-4 whitespace-nowrap">
              <span
                :class="[
                  'inline-flex px-2 py-1 text-xs font-semibold rounded-full capitalize',
                  log.action === 'création' ? 'bg-green-100 text-green-800' :
                  log.action === 'modification' ? 'bg-blue-100 text-blue-800' :
                  log.action === 'suppression' ? 'bg-red-100 text-red-800' :
                  'bg-gray-100 text-gray-800'
                ]"
              >
                {{ log.action }}
              </span>
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{{ log.entite }}</td>
            <td class="px-6 py-4 text-sm text-gray-900">
              <div class="max-w-xs truncate">{{ log.details }}</div>
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
              {{ log.ip_address || '-' }}
            </td>
          </tr>
        </tbody>
      </table>

      <div v-if="filteredLogs.length === 0" class="text-center py-12 text-gray-500">
        Aucun log d'audit trouvé
      </div>
    </div>

    <div class="mt-6 flex items-center justify-between">
      <p class="text-sm text-gray-700">
        Affichage de <span class="font-medium">{{ filteredLogs.length }}</span> résultat(s)
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { Download, User } from 'lucide-vue-next';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';
import type { AuditLog } from '@/types';

interface Props {
  auditLogs: AuditLog[];
}

const props = defineProps<Props>();

const filters = ref({
  action: '',
  entite: '',
  utilisateur: '',
});

const filteredLogs = computed(() => {
  let logs = [...props.auditLogs];

  if (filters.value.action) {
    logs = logs.filter(log => log.action === filters.value.action);
  }

  if (filters.value.entite) {
    logs = logs.filter(log => log.entite === filters.value.entite);
  }

  if (filters.value.utilisateur) {
    const query = filters.value.utilisateur.toLowerCase();
    logs = logs.filter(log => log.utilisateur.toLowerCase().includes(query));
  }

  return logs.sort((a, b) =>
    new Date(b.date).getTime() - new Date(a.date).getTime()
  );
});

const formatDateTime = (dateString: string) => {
  return format(new Date(dateString), 'dd/MM/yyyy HH:mm:ss', { locale: fr });
};

const resetFilters = () => {
  filters.value = {
    action: '',
    entite: '',
    utilisateur: '',
  };
};
</script>
