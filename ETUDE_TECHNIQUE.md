# Étude technique — AgroviaTech

7 novembre 2026 · Silamaka Diallo

## Présentation du projet

AgroviaTech est une application web qui aide les agriculteurs à suivre leurs parcelles, leurs récoltes et leurs ventes, avec un assistant intelligent qui répond en français, en wolof, en pulaar et en sérère.

Le projet est découpé en trois blocs techniques :

- **Le front-end** : ce que l'utilisateur voit dans son navigateur (pages, boutons, graphiques).
- **Le back-end** : le serveur qui stocke les données, gère les comptes et applique les règles.
- **L'intelligence artificielle** : les services qui comprennent les questions (écrites ou orales) et y répondent.

L'application distingue trois types d'utilisateurs :

| Rôle | Ce qu'il peut faire |
| --- | --- |
| Visiteur | Consulter le tableau de bord public, les actualités, la carte, la démo IA ; acheter sur le marché |
| Agriculteur | Gérer ses parcelles, récoltes, alertes, statistiques ; vendre sur le marché ; parler à l'assistant |
| Administrateur | Gérer les utilisateurs et valider les demandes de compte agriculteur |

## Architecture générale

Le navigateur ne parle qu'au serveur Django ; c'est le serveur qui interroge la base de données et les deux services d'IA.

![Architecture d'AgroviaTech](docs/architecture.png)

Le front-end envoie ses demandes en HTTP avec un jeton JWT ; Django lit ou écrit dans PostgreSQL et appelle Gemini ou Sama Agri Voice quand une question est posée à l'assistant.

## Front-end (interface utilisateur)

Le front-end est une application **React 18** écrite en **TypeScript**, construite avec **Vite** : c'est une « application d'une seule page » qui se charge une fois puis échange des données avec le serveur.

| Besoin | Outil utilisé | Rôle en une phrase |
| --- | --- | --- |
| Construire l'interface | React 18 | Découpe l'écran en composants réutilisables (carte, formulaire, graphique…). |
| Langage | TypeScript | JavaScript avec des types, pour détecter les erreurs avant l'exécution. |
| Compiler et lancer | Vite 5 | Serveur de développement rapide et création de la version de production. |
| Composants visuels | shadcn/ui + Radix UI | Boutons, fenêtres, menus, onglets déjà accessibles et personnalisables. |
| Mise en forme | Tailwind CSS | Styles écrits directement avec des classes (couleurs, marges, tailles). |
| Navigation entre pages | React Router 6 | Associe chaque adresse (/parcelles, /recoltes…) à une page, avec contrôle du rôle. |
| Appels au serveur | fetch + TanStack React Query | Envoie les requêtes à l'API et garde les réponses en cache. |
| Formulaires | React Hook Form + Zod | Saisie et vérification des champs (ex. surface d'une parcelle). |
| Graphiques | Recharts | Courbes et barres des récoltes, pertes, statistiques. |
| Icônes | Lucide React | Jeu d'icônes. |
| Traduction de l'interface | Module i18n maison | Interface en français et en anglais. |
| Voix dans le navigateur | MediaRecorder, SpeechRecognition, speechSynthesis | Enregistrer le micro, reconnaître la parole, lire une réponse à voix haute. |
| Hébergement prévu | Vercel ou Netlify | Mise en ligne du site. |

**Organisation du code** (dossier `src/`) :

- `pages/` : une page par écran, rangées en trois espaces — agriculteur, `visiteur/`, `admin/`.
- `components/` : les morceaux d'interface (tableau de bord, formulaires, chatbot, assistant vocal, analyse photo, et `ui/` pour les composants shadcn).
- `lib/` : les fonctions qui appellent le serveur (`api.ts`, `agricultureApi.ts`, `chatbotApi.ts`, `marketApi.ts`).
- `i18n/` : les textes traduits.
- `data/mockData.ts` : des données fictives encore utilisées par certaines pages.

## Back-end (serveur)

Le back-end est une **API REST** écrite en **Python** avec **Django 4.2** et **Django REST Framework** : le front-end lui envoie des requêtes HTTP et reçoit des réponses au format JSON. Les données sont stockées dans une base **PostgreSQL**.

| Besoin | Outil utilisé | Rôle en une phrase |
| --- | --- | --- |
| Framework serveur | Django 4.2 | Structure du projet, modèles de données, interface d'administration. |
| API | Django REST Framework 3.14 | Transforme les données en JSON et expose les adresses de l'API. |
| Base de données | PostgreSQL (pilote psycopg2) | Stocke utilisateurs, parcelles, récoltes, ventes, conversations. |
| Connexion sécurisée | JWT (simplejwt) | Jeton d'accès valable 2 h, jeton de renouvellement 7 jours. |
| Accès depuis le navigateur | django-cors-headers | Autorise le front-end (ports 3000 et 5173) à appeler l'API. |
| Filtres et tris | django-filter | Filtrer par parcelle, trier par date, etc. |
| Images | Pillow | Enregistrement des photos de cultures. |
| Configuration | python-decouple, python-dotenv | Lit les secrets (mot de passe BD, clé Gemini) dans un fichier `.env`. |
| Appels aux services externes | requests, google-genai | Parler à Sama Agri Voice et à Gemini. |

**Les modules du serveur** (applications Django) :

- **users** — les comptes. Un utilisateur a un rôle (admin, agriculteur, visiteur). Une demande de compte agriculteur reste « en attente » jusqu'à validation par un administrateur.
- **agriculture** — le cœur métier : parcelles, récoltes, alertes, prédictions, analyses photo, mesures de sol, production, historique des ventes, données de cultures. Il contient aussi **AgroviaMarket** : offres des agriculteurs, besoins des acheteurs, négociations, et un score de compatibilité offre/besoin (qualité, prix, quantité).
- **ai_assistant** — les conversations avec l'assistant (texte et voix) et une FAQ multilingue.
- **chatbot** — module presque vide, non utilisé.

Des **commandes d'import** (`import_dataset`, `import_culture`, `import_irrigation`, `import_production`, `import_ventes`) remplissent la base à partir de fichiers CSV contenus dans `backend/dataset.zip`.

**Les adresses de l'API :**

| Préfixe | Contenu |
| --- | --- |
| `/api/auth/` | Connexion, inscription, profil, liste des utilisateurs, validation des agriculteurs |
| `/api/agriculture/` | Parcelles, récoltes, alertes, prédictions, statistiques, marché, analyse photo |
| `/api/ai-assistant/` | Conversations (chat texte, chat vocal) et FAQ |
| `/admin/` | Interface d'administration Django |

## Intelligence artificielle

L'IA réellement branchée aujourd'hui, c'est l'**assistant agricole** : il comprend une question écrite ou orale, va chercher les vrais chiffres dans la base, puis répond dans la langue de l'utilisateur. Il repose sur deux services externes.

| Service | Fournisseur | Ce qu'il fait |
| --- | --- | --- |
| Gemini (`gemini-3.5-flash-lite`) | Google, via la bibliothèque `google-genai` | Comprend l'intention de la question et rédige la réponse. |
| Sama Agri Voice | API externe (adresse dans `AGRIVOICE_API_URL`) | Transforme la voix en texte (transcription) et le texte en voix (synthèse), en wolof, pulaar et sérère. |

### Comment une question vocale est traitée

1. L'agriculteur parle dans le micro ; le navigateur enregistre l'audio (`MediaRecorder`, format webm).
2. Le serveur Django envoie l'audio à **Sama Agri Voice**, qui renvoie le texte de la question.
3. **Gemini** analyse ce texte et renvoie une fiche structurée : l'intention (vente, récolte, irrigation, sol, comparaison…), la parcelle concernée (P001, P002…) et la donnée demandée (ex. quantité vendue). Cette fiche est vérifiée par un schéma **Pydantic**.
4. Django exécute l'intention : il lit les **vrais chiffres** dans PostgreSQL (parcelles, ventes, irrigation, mesures de sol).
5. **Gemini** rédige une phrase de réponse à partir de ces chiffres, dans la langue choisie.
6. **Sama Agri Voice** transforme la réponse en audio, que l'agriculteur écoute.

Pour une question écrite, on saute les étapes 1, 2 et 6.

**Pourquoi c'est fiable :** Gemini ne fournit jamais les chiffres lui-même. Il comprend la question et met en forme la réponse ; les données viennent toujours de la base. Cela évite que l'IA invente des résultats.

**Mode de secours :** si Gemini est indisponible (quota dépassé, erreur serveur), un analyseur local prend le relais. Il reconnaît l'intention grâce à des mots-clés (y compris en wolof) et répond avec des phrases modèles. L'assistant continue donc de fonctionner, en plus simple.

### Ce qui est encore simulé

| Fonctionnalité | État actuel |
| --- | --- |
| Analyse photo des cultures | La table existe côté serveur, mais l'écran affiche un résultat fictif après un délai. Aucun modèle de vision n'analyse l'image. |
| Prédictions de rendement | La page lit des données fictives (`mockData`). Aucun modèle de machine learning ne calcule de prévision. |
| Assistant vocal du tableau de bord | Utilise la reconnaissance vocale du navigateur, pas Sama Agri Voice. |

## Points forts et axes d'amélioration

La base technique est moderne et bien découpée ; le principal chantier restant est de remplacer les parties simulées par de vraies données et de vrais modèles.

**Points forts**

- Technologies récentes et très répandues (React, TypeScript, Django, PostgreSQL).
- Séparation nette entre l'interface et le serveur, qui communiquent par une API REST.
- Sécurité : connexion par jeton JWT et pages réservées selon le rôle.
- IA bien encadrée : Gemini comprend et rédige, mais les chiffres viennent de la base.
- Assistant toujours disponible grâce au mode de secours local.
- Prise en charge orale du wolof, du pulaar et du sérère : un vrai atout pour les agriculteurs.

**Axes d'amélioration**

| Priorité | Amélioration | Pourquoi |
| --- | --- | --- |
| Haute | Brancher un vrai modèle de vision pour l'analyse photo (ex. Gemini Vision ou un modèle de détection de maladies) | Aujourd'hui le résultat affiché est fictif. |
| Haute | Calculer de vraies prédictions de rendement à partir des données de production et de sol | La page Prédictions affiche des données fictives. |
| Haute | Relier toutes les pages à l'API au lieu de `mockData` | Alertes, Statistiques et plusieurs pages visiteur utilisent encore des données fictives. |
| Moyenne | Retirer le code de débogage (`print`, fichier `debug_voice.webm` écrit à chaque question vocale) | Lenteur, fichiers inutiles, informations dans les journaux. |
| Moyenne | Ajouter des tests automatiques | Les fichiers de tests sont presque vides. |
| Moyenne | Imposer une vraie `SECRET_KEY` en production | Une valeur par défaut non sécurisée existe dans la configuration. |
| Basse | Supprimer le module `chatbot` inutilisé et mettre à jour le README | Le README décrit encore un projet sans serveur. |
| Basse | Traduire l'interface en wolof, pulaar et sérère | L'interface n'existe qu'en français et en anglais, alors que la voix gère les langues locales. |

## Glossaire

| Terme | Définition simple |
| --- | --- |
| API REST | Ensemble d'adresses web qu'un programme appelle pour lire ou modifier des données. |
| JSON | Format texte simple pour échanger des données entre programmes. |
| JWT | Jeton numérique remis à la connexion, qui prouve l'identité à chaque requête. |
| Framework | Boîte à outils qui donne une structure toute prête pour construire une application. |
| Composant | Morceau d'interface réutilisable (un bouton, une carte, un formulaire). |
| LLM | Grand modèle de langage, une IA qui comprend et produit du texte (ici Gemini). |
| Intention | Ce que l'utilisateur veut savoir, déduit de sa question (ex. « ventes de la parcelle P003 »). |
| Transcription (ASR) | Conversion de la voix en texte. |
| Synthèse vocale (TTS) | Conversion du texte en voix. |
| Pydantic | Bibliothèque Python qui vérifie qu'une donnée respecte un format attendu. |
| Données fictives (mock) | Fausses données utilisées pour montrer l'interface avant de brancher le serveur. |
| CORS | Règle de sécurité qui décide quels sites ont le droit d'appeler l'API. |
