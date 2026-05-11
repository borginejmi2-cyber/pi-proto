<template>
  <div>
    <div class="flex items-center justify-between mb-6">
      <h2 class="text-3xl font-bold text-gray-900">Gestion des Utilisateurs</h2>
      <button
        @click="showAddModal = true"
        class="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
      >
        <Plus :size="20" />
        Nouvel utilisateur
      </button>
    </div>

    <!-- Users Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div
        v-for="user in users"
        :key="user.id"
        class="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
      >
        <div class="flex items-start justify-between mb-4">
          <div class="flex items-start gap-4">
            <div class="flex-shrink-0 h-16 w-16 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center">
              <span class="text-white text-xl font-bold">
                {{ user.prenom[0] }}{{ user.nom[0] }}
              </span>
            </div>
            <div>
              <h3 class="text-lg font-semibold text-gray-900">
                {{ user.prenom }} {{ user.nom }}
              </h3>
              <p class="text-sm text-gray-600 capitalize">{{ user.role }}</p>
              <span
                :class="[
                  'inline-block px-2 py-1 text-xs rounded-full mt-2',
                  user.statut === 'actif'
                    ? 'bg-green-100 text-green-800'
                    : 'bg-red-100 text-red-800'
                ]"
              >
                {{ user.statut }}
              </span>
            </div>
          </div>
        </div>

        <div class="space-y-2 mb-4">
          <div class="flex items-center gap-2 text-sm text-gray-600">
            <Mail :size="16" />
            <span>{{ user.email }}</span>
          </div>
          <div class="flex items-center gap-2 text-sm text-gray-600">
            <Calendar :size="16" />
            <span>Membre depuis {{ formatDate(user.date_creation) }}</span>
          </div>
        </div>

        <div class="flex gap-2 pt-4 border-t border-gray-200">
          <button
            @click="editUser(user)"
            class="flex-1 flex items-center justify-center gap-2 px-3 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50 transition-colors"
          >
            <Edit :size="16" />
            Modifier
          </button>
          <button
            @click="deleteUser(user.id)"
            class="px-3 py-2 border border-red-300 text-red-600 rounded-lg text-sm hover:bg-red-50 transition-colors"
          >
            <Trash2 :size="16" />
          </button>
        </div>
      </div>
    </div>

    <div v-if="users.length === 0" class="bg-white rounded-lg shadow-md p-12 text-center text-gray-500">
      Aucun utilisateur trouvé
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { Plus, Mail, Calendar, Edit, Trash2 } from 'lucide-vue-next';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';
import type { User } from '@/types';

interface Props {
  users: User[];
}

defineProps<Props>();

const showAddModal = ref(false);

const formatDate = (dateString: string) => {
  return format(new Date(dateString), 'dd/MM/yyyy', { locale: fr });
};

const editUser = (user: User) => {
  console.log('Edit user:', user);
};

const deleteUser = (id: number) => {
  if (confirm('Êtes-vous sûr de vouloir supprimer cet utilisateur ?')) {
    console.log('Delete user:', id);
  }
};
</script>
