<template>
  <aside class="w-64 bg-indigo-900 text-white flex flex-col h-screen">
    <div class="p-6 border-b border-indigo-800">
      <div class="flex items-center gap-3 mb-4">
        <Stethoscope :size="32" />
        <h1 class="text-xl font-bold">MediCab Pro</h1>
      </div>
      <div v-if="authStore.currentUser" class="text-sm text-indigo-200">
        <p class="font-medium">{{ authStore.currentUser.prenom }} {{ authStore.currentUser.nom }}</p>
        <p class="text-xs capitalize text-indigo-300">{{ authStore.currentUser.role }}</p>
      </div>
    </div>

    <nav class="flex-1 p-4 overflow-y-auto">
      <button
        v-for="item in menuItems"
        :key="item.id"
        @click="$emit('change-module', item.id)"
        :class="[
          'w-full flex items-center gap-3 px-4 py-3 rounded-lg mb-2 transition-colors text-left',
          activeModule === item.id
            ? 'bg-indigo-800 text-white'
            : 'text-indigo-100 hover:bg-indigo-800'
        ]"
      >
        <component :is="item.icon" :size="20" />
        <span>{{ item.label }}</span>
      </button>
    </nav>

    <div class="p-4 border-t border-indigo-800">
      <button
        @click="authStore.logout()"
        class="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-indigo-800 transition-colors text-left text-indigo-100"
      >
        <LogOut :size="20" />
        <span>Déconnexion</span>
      </button>
    </div>
  </aside>
</template>

<script setup lang="ts">
import {
  LayoutDashboard,
  Users,
  Calendar,
  FileText,
  UserCog,
  Activity,
  LogOut,
  Stethoscope
} from 'lucide-vue-next';
import { useAuthStore } from '@/stores/auth';

interface Props {
  activeModule: string;
}

defineProps<Props>();
defineEmits<{ 'change-module': [module: string] }>();

const authStore = useAuthStore();

const menuItems = [
  { id: 'dashboard', label: 'Tableau de bord', icon: LayoutDashboard },
  { id: 'patients', label: 'Patients', icon: Users },
  { id: 'rendez-vous', label: 'Rendez-vous', icon: Calendar },
  { id: 'consultations', label: 'Consultations', icon: FileText },
  { id: 'utilisateurs', label: 'Utilisateurs', icon: UserCog },
  { id: 'audit', label: 'Traçabilité', icon: Activity },
];
</script>
