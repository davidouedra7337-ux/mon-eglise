MON ÉGLISE — PREMIÈRE MAQUETTE FONCTIONNELLE

Contenu
- Application web responsive en français.
- Navigation entre tableau de bord, membres, structures, programmes, annonces et paramètres.
- Ajout local de membres, structures, programmes et annonces.
- Personnalisation du nom de l'église et de la couleur.
- Préparation PWA (manifest + service worker).

DÉMARRAGE
1. Décompressez le dossier.
2. Pour un aperçu simple, ouvrez index.html dans un navigateur.
3. Pour tester l'installation PWA et le mode hors ligne, hébergez le dossier sur un serveur HTTPS.
   (Le service worker ne fonctionne généralement pas depuis un simple fichier local.)

IMPORTANT — LIMITES DE CETTE VERSION
Ceci est un prototype de démonstration, pas encore un service de production.
Les données sont stockées uniquement dans le navigateur de l'appareil (localStorage).
Il n'y a pas encore de comptes sécurisés, de validation réelle par un administrateur,
de synchronisation entre appareils, de base de données distante, de notifications push,
ni de cloisonnement serveur entre plusieurs églises.
Ne pas utiliser avec des données personnelles réelles avant l'ajout de ces protections.

ÉTAPES SUIVANTES POUR UNE VERSION RÉELLE
- Backend et base de données sécurisée.
- Authentification et rôles (administrateur, responsable, membre).
- Espaces d'église isolés côté serveur.
- Validation des inscriptions.
- Sauvegardes, règles d'accès, journalisation et tests.
- Publication web HTTPS et génération APK Android via une enveloppe Android/PWA.
