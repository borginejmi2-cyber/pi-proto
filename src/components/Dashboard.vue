<template>
  <div>
    <h2 class="text-3xl font-bold text-gray-900 mb-6">Tableau de bord</h2>

    <!-- Statistics Cards -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      <div class="bg-white rounded-lg shadow-md p-6 border-l-4 border-blue-500">
        <div class="flex items-center justify-between mb-2">
          <Users :size="32" class="text-blue-600" />
          <span class="text-3xl font-bold text-gray-900">{{ stats.patients }}</span>
        </div>
        <p class="text-gray-600 font-medium">Patients actifs</p>
      </div>

      <div class="bg-white rounded-lg shadow-md p-6 border-l-4 border-green-500">
        <div class="flex items-center justify-between mb-2">
          <Calendar :size="32" class="text-green-600" />
          <span class="text-3xl font-bold text-gray-900">{{ stats.appointmentsToday }}</span>
        </div>
        <p class="text-gray-600 font-medium">RDV aujourd'hui</p>
      </div>

      <div class="bg-white rounded-lg shadow-md p-6 border-l-4 border-purple-500">
        <div class="flex items-center justify-between mb-2">
          <FileText :size="32" class="text-purple-600" />
          <span class="text-3xl font-bold text-gray-900">{{ stats.consultations }}</span>
        </div>
        <p class="text-gray-600 font-medium">Consultations</p>
      </div>

      <div class="bg-white rounded-lg shadow-md p-6 border-l-4 border-orange-500">
        <div class="flex items-center justify-between mb-2">
          <UserCog :size="32" class="text-orange-600" />
          <span class="text-3xl font-bold text-gray-900">{{ stats.users }}</span>
        </div>
        <p class="text-gray-600 font-medium">Utilisateurs</p>
      </div>
    </div>

    <!-- Today's Appointments and Recent Activity -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <!-- Today's Appointments -->
      <div class="bg-white rounded-lg shadow-md">
        <div class="p-6 border-b border-gray-200">
          <h3 class="text-xl font-semibold text-gray-900">Rendez-vous du jour</h3>
        </div>
        <div class="p-6">
          <div v-if="todayAppointments.length === 0" class="text-center text-gray-500 py-8">
            Aucun rendez-vous aujourd'hui
          </div>
          <div v-else class="space-y-4">
            <div
              v-for="rdv in todayAppointments"
              :key="rdv.id"
              class="flex items-center justify-between py-3 border-b border-gray-100 last:border-0"
            >
              <div class="flex-1">
                <p class="font-medium text-gray-900">{{ rdv.patient }}</p>
                <p class="text-sm text-gray-600">{{ rdv.motif }}</p>
              </div>
              <div class="text-right ml-4">
                <p class="text-sm font-medium text-gray-900">{{ formatTime(rdv.date_heure) }}</p>
                <span
                  :class="[
                    'inline-block px-2 py-1 text-xs rounded-full',
                    rdv.statut === 'planifié' ? 'bg-blue-100 text-blue-800' :
                    rdv.statut === 'confirmé' ? 'bg-green-100 text-green-800' :
                    rdv.statut === 'effectué' ? 'bg-gray-100 text-gray-800' :
                    'bg-yellow-100 text-yellow-800'
                  ]"
                >
                  {{ rdv.statut }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Recent Activity -->
      <div class="bg-white rounded-lg shadow-md">
        <div class="p-6 border-b border-gray-200">
          <h3 class="text-xl font-semibold text-gray-900">Activité récente</h3>
        </div>
        <div class="p-6">
          <div v-if="recentActivity.length === 0" class="text-center text-gray-500 py-8">
            Aucune activité récente
          </div>
          <div v-else class="space-y-4">
            <div
              v-for="log in recentActivity"
              :key="log.id"
              class="flex items-start gap-3 py-3 border-b border-gray-100 last:border-0"
            >
              <Activity :size="20" class="text-gray-400 mt-1 flex-shrink-0" />
              <div class="flex-1 min-w-0">
                <p class="text-sm text-gray-900">
                  <span class="font-medium">{{ log.utilisateur }}</span>
                  <span class="text-gray-600"> - </span>
                  <span class="capitalize">{{ log.action }}</span>
                </p>
                <p class="text-sm text-gray-600 truncate">{{ log.details }}</p>
                <p class="text-xs text-gray-400 mt-1">{{ formatDateTime(log.date) }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Users, Calendar, FileText, UserCog, Activity } from 'lucide-vue-next';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';
import type { Stats, RendezVous, AuditLog } from '@/types';

interface Props {
  stats: Stats;
  todayAppointments: RendezVous[];
  recentActivity: AuditLog[];
}

defineProps<Props>();

const formatTime = (dateString: string) => {
  return format(new Date(dateString), 'HH:mm', { locale: fr });
};

const formatDateTime = (dateString: string) => {
  return format(new Date(dateString), 'dd/MM/yyyy HH:mm', { locale: fr });
};
</script>
