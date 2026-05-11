<template>
  <div class="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
    <div class="bg-white rounded-2xl shadow-2xl w-full max-w-md p-8">
      <div class="text-center mb-8">
        <div class="inline-flex items-center justify-center w-16 h-16 bg-indigo-600 rounded-full mb-4">
          <Stethoscope :size="32" class="text-white" />
        </div>
        <h1 class="text-3xl font-bold text-gray-900 mb-2">MediCab Pro</h1>
        <p class="text-gray-600">Gestion de cabinet médical</p>
      </div>

      <form @submit.prevent="handleSubmit" class="space-y-4">
        <div>
          <label class="block text-sm font-medium mb-2 text-gray-700">Email</label>
          <input
            v-model="email"
            type="email"
            class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition"
            placeholder="votre.email@cabinet.fr"
            required
          />
        </div>

        <div>
          <label class="block text-sm font-medium mb-2 text-gray-700">Mot de passe</label>
          <input
            v-model="password"
            type="password"
            class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition"
            placeholder="••••••••"
            required
          />
        </div>

        <div v-if="authStore.error" class="bg-red-50 text-red-600 px-4 py-3 rounded-lg text-sm">
          {{ authStore.error }}
        </div>

        <button
          type="submit"
          :disabled="authStore.loading"
          class="w-full bg-indigo-600 text-white py-3 rounded-lg font-medium hover:bg-indigo-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {{ authStore.loading ? 'Connexion...' : 'Se connecter' }}
        </button>

        <div class="text-center text-sm text-gray-600">
          <a href="#" class="text-indigo-600 hover:underline">Mot de passe oublié ?</a>
        </div>
      </form>

      <div class="mt-6 text-xs text-center text-gray-500">
        <p>Compte de test: marie.dubois@cabinet.fr</p>
        <p>Mot de passe: password</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { Stethoscope } from 'lucide-vue-next';
import { useAuthStore } from '@/stores/auth';

const authStore = useAuthStore();
const email = ref('marie.dubois@cabinet.fr');
const password = ref('password');

const handleSubmit = async () => {
  await authStore.login({ email: email.value, password: password.value });
};
</script>
