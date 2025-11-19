# API Parking

API REST pour la gestion de parkings et réservations.

## Installation

```bash
npm install
```

## Démarrage

```bash
npm start
```

Le serveur démarre sur `http://localhost:3000`

## Routes API

Toutes les routes sont préfixées par `/api`

### Parkings

- `GET /api/parkings` - Liste tous les parkings
- `GET /api/parkings/:id` - Récupère un parking par ID
- `POST /api/parkings` - Crée un nouveau parking
- `PUT /api/parkings/:id` - Met à jour un parking
- `DELETE /api/parkings/:id` - Supprime un parking

### Réservations

- `GET /api/reservations` - Liste toutes les réservations
- `GET /api/parkings/:id/reservations` - Réservations d'un parking
- `GET /api/parkings/:id/reservations/:idreservation` - Détails d'une réservation
- `POST /api/parkings/:id/reservations` - Crée une réservation
- `PUT /api/parkings/:id/reservations/:idreservation` - Met à jour une réservation
- `DELETE /api/parkings/:id/reservations/:idreservation` - Supprime une réservation

## Gestion des erreurs

- Routes inexistantes retournent une erreur 404
- Erreurs de validation retournent une erreur 400
- Ressources non trouvées retournent une erreur 404
- Erreurs serveur retournent une erreur 500

## Architecture

```
src/
├── controllers/     # Gestion requêtes/réponses
├── services/        # Logique métier + validation
├── repositories/    # Accès aux données
├── routes/          # Définition des routes
├── middlewares/     # Middlewares (gestion erreurs)
└── index.js         # Point d'entrée
```
