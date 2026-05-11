<template>
  <div>
    <LoginPage v-if="!authStore.isLoggedIn" />

    <div v-else class="flex h-screen bg-gray-100">
      <Sidebar
        :activeModule="activeModule"
        @change-module="activeModule = $event"
      />

      <main class="flex-1 overflow-auto">
        <div class="p-8">
          <Dashboard
            v-if="activeModule === 'dashboard'"
            :stats="stats"
            :todayAppointments="todayAppointments"
            :recentActivity="recentActivity"
          />

          <PatientsModule
            v-else-if="activeModule === 'patients'"
            :patients="mockPatients"
            :consultations="mockConsultations"
          />

          <RendezVousModule
            v-else-if="activeModule === 'rendez-vous'"
            :rendezVous="mockRendezVous"
          />

          <ConsultationsModule
            v-else-if="activeModule === 'consultations'"
            :consultations="mockConsultations"
          />

          <UtilisateursModule
            v-else-if="activeModule === 'utilisateurs'"
            :users="mockUsers"
          />

          <AuditModule
            v-else-if="activeModule === 'audit'"
            :auditLogs="mockAudit"
          />
        </div>
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { useAuthStore } from './stores/auth';
import LoginPage from './components/LoginPage.vue';
import Sidebar from './components/Sidebar.vue';
import Dashboard from './components/Dashboard.vue';
import PatientsModule from './components/PatientsModule.vue';
import RendezVousModule from './components/RendezVousModule.vue';
import ConsultationsModule from './components/ConsultationsModule.vue';
import UtilisateursModule from './components/UtilisateursModule.vue';
import AuditModule from './components/AuditModule.vue';
import { mockUsers, mockPatients, mockRendezVous, mockConsultations, mockAudit } from './utils/mockData';

const authStore = useAuthStore();
const activeModule = ref('dashboard');

const stats = computed(() => ({
  patients: mockPatients.length,
  appointmentsToday: mockRendezVous.filter(r => r.statut === 'planifié').length,
  consultations: mockConsultations.length,
  users: mockUsers.length
}));

const todayAppointments = computed(() =>
  mockRendezVous.filter(r => r.statut === 'planifié').slice(0, 3)
);

const recentActivity = computed(() => mockAudit.slice(0, 5));

onMounted(() => {
  if (authStore.isLoggedIn) {
    authStore.fetchCurrentUser();
  }
});
</script>
