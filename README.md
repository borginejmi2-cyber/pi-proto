# MediCab Pro - Vue.js Frontend

Application de gestion de cabinet médical construite avec Vue 3, TypeScript, Tailwind CSS et Pinia.

## Stack technique

- **Vue 3** avec Composition API
- **TypeScript**
- **Tailwind CSS** pour le style
- **Pinia** pour la gestion d'état
- **Axios** pour les appels API
- **date-fns** pour le formatage des dates
- **lucide-vue-next** pour les icônes

## Installation

```bash
# Installer les dépendances
npm install

# Copier le fichier d'environnement
cp .env.example .env

# Mettre à jour VITE_API_URL dans .env avec l'URL de votre API Laravel

# Lancer le serveur de développement
npm run dev

# Build pour la production
npm run build
```

## Configuration

Modifier le fichier `.env` :

```env
VITE_API_URL=http://localhost:8000/api
VITE_APP_NAME=MediCab Pro
VITE_APP_VERSION=1.0.0
```

## Structure du projet

```
src/
├── assets/          # CSS global (Tailwind)
├── components/      # Composants Vue
│   ├── LoginPage.vue
│   ├── Sidebar.vue
│   ├── Dashboard.vue
│   ├── PatientsModule.vue
│   ├── RendezVousModule.vue
│   ├── ConsultationsModule.vue
│   ├── UtilisateursModule.vue
│   └── AuditModule.vue
├── services/        # Service API (Axios)
│   └── api.ts
├── stores/          # Stores Pinia
│   └── auth.ts
├── types/           # Types TypeScript
│   └── index.ts
├── utils/           # Données mock pour les tests
│   └── mockData.ts
├── App.vue
└── main.ts
```

## Routes API Laravel attendues

```php
// routes/api.php
Route::post('/login', [AuthController::class, 'login']);
Route::post('/logout', [AuthController::class, 'logout'])->middleware('auth:sanctum');
Route::get('/user', [AuthController::class, 'me'])->middleware('auth:sanctum');

Route::middleware('auth:sanctum')->group(function () {
    Route::apiResource('patients', PatientController::class);
    Route::apiResource('rendez-vous', RendezVousController::class);
    Route::apiResource('consultations', ConsultationController::class);
    Route::apiResource('users', UserController::class);
    Route::get('audit', [AuditController::class, 'index']);
    Route::get('dashboard/stats', [DashboardController::class, 'stats']);
    Route::get('dashboard/today-appointments', [DashboardController::class, 'todayAppointments']);
    Route::get('dashboard/recent-activity', [DashboardController::class, 'recentActivity']);
});
```

## Compte de test (données mock)

- **Email:** marie.dubois@cabinet.fr
- **Mot de passe:** password

> Note: En mode mock (sans backend Laravel), toute combinaison email/mot de passe fonctionne.
