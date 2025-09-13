# MusicSpace

Fonctionnalités principales :

Recherche de titres, albums et playlists

Authentification et gestion de profil

Lecture de musiques avec gestion des favoris et historiques

Création de playlists personnalisées

Espace artiste pour gérer ses titres et albums

Multilingue : Français / Anglais

Technologies utilisées :

Frontend : Angular 17

Backend : JSON Server (mock API REST) + serveur Express pour les uploads

Design : Angular Material

Langues : JSON + Service d'internationalisation personnalisé

Structure du projet : src/ ├── app/ : Composants Angular │ ├── _model/ : Interfaces de données │ ├── _services/ : Services Angular │ └── ... : Composants de l'application ├── assets/ │ ├── db.json : Base de données JSON Server │ ├── Francais.json : Traductions FR │ ├── Anglais.json : Traductions EN │ └── audio/ : Fichiers musicaux ├── server.js : Serveur Express pour les uploads └── ...





**Lancement de l’application :**

1. Installer les dépendances : npm install
2. Lancer l'application (Angular + Express + JSON Server) : npm run start:all
3. Assurez-vous que les ports 3000, 4000 et 4200 sont libres.

Accéder à l'application : http://localhost:4200

**Notes :**

En cas d'erreur EADDRINUSE, libérez les ports utilisés avec : netstat -ano | findstr :PORT taskkill /PID <PID> /F
exemple d'utilisation : ouvrez un cmd ensuite entrez les commandes ci-dessous.

netstat -ano | findstr :3000
netstat -ano | findstr :4000
netstat -ano | findstr :4200
taskkill /PID <**le_PID_ici**> /F

Le backend est un serveur simulé. Les données ne sont pas persistées si le fichier db.json est modifié manuellement pendant l'exécution.