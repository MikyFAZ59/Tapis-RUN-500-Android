# ClickRun
Projet indépendant de Tapis-RUN-500 pour les séances de fractionné sur tapis de course.

## Installation sur Android

Le dépôt contient une PWA installable déployée sur GitHub Pages : `https://mikyfaz59.github.io/Tapis-RUN-500-Android/`.

ClickRun utilise son propre stockage sur cet appareil, séparé de Tapis-RUN-500 : les séances et historiques ne sont pas synchronisés. Pour transférer un programme, exportez-le au format XML depuis l'autre application puis importez-le dans ClickRun.

Sur la tablette Honor Pad 10, ouvrez cette adresse dans Chrome, puis choisissez **Installer l’application** sur la page ou **⋮ > Installer l’application** dans le menu du navigateur. L’installation nécessite la connexion HTTPS et le navigateur Chrome; l’application pourra ensuite être lancée depuis l’écran d’accueil en plein écran.

Le shell de l’application est mis en cache pour permettre son ouverture hors ligne. Les fonctions Bluetooth nécessitent toutefois une connexion avec les appareils et un navigateur qui les prend en charge.

## Connexion au tapis

Sélectionnez le tapis une première fois avec **Connecter le tapis** et autorisez son accès Bluetooth. Aux démarrages suivants, l'application tente de retrouver ce tapis autorisé et réessaie toutes les 10 secondes jusqu'à la connexion. La sélection manuelle reste disponible. Si l'autorisation a été supprimée, sélectionnez à nouveau le tapis.

La reconnexion automatique nécessite un navigateur compatible avec `Bluetooth.getDevices()` et le stockage local ; sinon, utilisez le bouton de connexion. Les navigateurs peuvent suspendre ou ralentir les tentatives lorsque l'application est en arrière-plan.

Sur l'accueil, la pastille de chaque appareil est verte lorsqu'il est connecté et rouge sinon. Touchez une pastille pour afficher le détail de son état ou d'une erreur.

Dans **Paramètres de séance**, choisissez le thème sombre (par défaut), clair ou automatique selon l'appareil. Le choix est conservé sur cet appareil.

Sur l'accueil, **Plein écran** agrandit l'application dans les navigateurs compatibles ; l'application installée demande déjà ce mode au lancement. Choisissez **Démarrer en auto** pour envoyer au tapis les réglages de vitesse et de pente à chaque étape et une commande d'arrêt en fin de séance. Le pilotage nécessite un tapis connecté acceptant les commandes. Avec **Démarrer en manuel**, réglez et arrêtez le tapis vous-même ; les mesures reçues restent disponibles.

Sans séance sélectionnée, **Démarrer en manuel** lance une **séance libre** sans programme ni durée cible : quatre gros boutons permettent de choisir l'allure de départ (4, 6, 8 ou 10 km/h), puis un compte à rebours visuel de 5 à 0 précède le lancement du tapis connecté acceptant les commandes Bluetooth à l'allure choisie. Si les annonces vocales sont activées, la voix compte de 5 à 1 puis dit « Début de séance ». Le démarrage peut être annulé pendant le choix ou le compte à rebours ; il est également annulé si l'application passe en arrière-plan. Vous pouvez ensuite régler la vitesse et la pente directement sur le tapis. Touchez le bloc vitesse pour ouvrir le choix de vitesse : chaque bouton demande immédiatement au tapis la vitesse indiquée (11, 12, 13, 14, 15 ou 16 km/h) et peut donc aussi le ralentir ; **Annuler** ferme le choix sans envoyer de commande. L'application indique si la commande n'est pas confirmée et affiche les mesures réellement reçues. Vous arrêtez toujours le tapis vous-même. Le graphique se construit à partir des mesures reçues. L'application enregistre le temps, la distance calculée à partir de la vitesse reçue, le dénivelé calculé à partir de la pente reçue et, si connecté, le cardio. En cas d'interruption des mesures, le chronomètre continue et un avertissement signale que la distance ou le dénivelé est incomplet ; l'allure moyenne est masquée si la vitesse a manqué. La séance est enregistrée dans l'historique et peut être exportée en TCX. Cliquez à nouveau sur la séance sélectionnée pour la désélectionner ; un brouillon non enregistré est conservé sur l'appareil.

Si la réponse Bluetooth à une commande de vitesse manque ou qu'une écriture échoue, vérifiez la vitesse sur le tapis : la commande a pu être appliquée malgré l'erreur. L'application demande alors de reconnecter le tapis avant une nouvelle commande. Une commande explicitement refusée peut être tentée à nouveau.

Les durées s'affichent en minutes et secondes, puis en heures, minutes et secondes à partir d'une heure.

Sans tapis connecté, les démarrages auto et manuel affichent une simulation signalée à l'écran. Pour une séance programmée, la vitesse et la pente suivent le programme ; pour une séance libre, la vitesse choisie reste constante sauf si vous la modifiez dans l'écran de choix et la pente est de 0 %. La simulation n'envoie aucune commande, même si le tapis se reconnecte pendant l'aperçu. Elle n'est pas enregistrée dans l'historique, mais elle peut être partagée en FIT ou en TCX depuis le bilan ; le nom du fichier se termine alors par `-simulation`.

## Export et import des séances

Dans **Choisir une séance**, **Exporter** télécharge le programme affiché au format XML, y compris les modifications non enregistrées. Le fichier peut être réimporté avec **Importer** ; il conserve le nom de la séance ainsi que les types, noms, durées, vitesses et pentes de ses étapes. Chaque étape doit avoir une durée supérieure à zéro.

## Gérer les séances

Sur l'accueil, choisissez une séance pour voir son profil et la démarrer, ou utilisez **Nouvelle séance** : un échauffement de 5 minutes à 10 km/h, sans pente, est ajouté automatiquement. L'éditeur regroupe le nom, les étapes et les intervalles ; **Modifier** permet de le rouvrir. Enregistrez la séance pour la conserver dans la bibliothèque. **Retour à l’accueil** demande confirmation si des modifications ne sont pas enregistrées. Pour renommer une séance, choisissez **Modifier**, changez son nom et enregistrez. Deux séances ne peuvent pas porter le même nom. **Supprimer** supprime la séance sélectionnée après confirmation.

Chaque étape possède un type : **Échauffement**, **Effort**, **Récupération** ou **Retour au calme**. Les noms connus des anciennes séances et des fichiers XML sont reconnus automatiquement. Les autres étapes sont indiquées « À classer » : choisissez leur type avant de démarrer et enregistrez la séance pour conserver ce classement.

Pendant la course, la fréquence cardiaque se trace en rouge en temps réel sur le profil de la séance. Son échelle s'adapte aux valeurs enregistrées ; la barre blanche indique la position dans la séance.

Dans l'éditeur, le panneau **Programme** regroupe les étapes et l'ajout d'intervalles. Le bouton de démarrage se trouve sous la visualisation de la séance. Les annonces vocales et la piste virtuelle se règlent dans **Paramètres de séance** ; les annonces sont programmées 10 secondes avant le prochain segment par défaut.

Au démarrage, aucune séance n'est sélectionnée. Il n'y a plus de brouillon : si vous quittez l'éditeur (**Retour à l'accueil**) ou désélectionnez une séance alors que des modifications ne sont pas enregistrées, l'application demande confirmation avant de les abandonner. Les modifications du programme doivent être enregistrées pour mettre à jour la séance dans la bibliothèque.

## Historique et bilan des efforts

Chaque séance terminée est enregistrée dans l'historique de cet appareil, sans synchronisation entre appareils. Les performances affichées en fin de séance et dans l'historique concernent uniquement les étapes **Effort** : durée et distance réalisées, allure et vitesse moyennes, fréquence cardiaque moyenne et maximale. La vitesse peut être estimée si le tapis ne transmet pas de mesure ; les valeurs cardiaques absentes sont indiquées par « — ». Le graphique et l'export TCX conservent la séance complète.

Dans le bilan, **Partager en FIT** ou **Partager en TCX** ouvre sur iPhone et iPad le menu de partage avec le fichier choisi, si le navigateur le permet, puis propose d’ouvrir la page d’import de Garmin Connect ou de Strava (l’appli Garmin Connect n’apparaît pas dans ce menu). Le bouton de téléchargement est alors masqué. Ailleurs, notamment sur Android où Chrome refuse de partager les fichiers FIT et TCX, le bouton télécharge le fichier puis propose d’ouvrir la page d’import de Strava ou de Garmin Connect.

Les graphiques cardiaques utilisent une échelle démarrant à 80 bpm et se terminant 20 bpm au-dessus de la fréquence maximale relevée. Les titres colorés des axes identifient les courbes.

Pour supprimer une séance de l'historique, ouvrez son détail puis choisissez **Supprimer de l'historique** et confirmez. Le programme enregistré dans la bibliothèque n'est pas supprimé.

Seule la dernière séance de l'ancienne version peut être récupérée : les types de ses étapes n'ayant pas été enregistrés, son bilan par effort est indisponible. Si l'enregistrement de l'historique échoue, réessayez depuis la synthèse avant de démarrer une autre séance. L'historique est perdu si les données du navigateur sont effacées.

## Versions

ClickRun 2.11 inclut les fonctionnalités de Tapis-RUN-500 v2.11 et conserve ses adaptations Android et son stockage séparé. Les versions précédentes restent disponibles dans l'historique du dépôt.

## Projet Android

Le dossier `android/` contient le projet TWA généré avec Bubblewrap 1.28.1 pour le paquet `com.mikyfaz59.clickrun`. Il ouvre l'adresse ClickRun ci-dessus dans un navigateur Android compatible. Il ne contient aucune clé de signature.

La construction nécessite JDK 17 et les outils Android (SDK et plateforme API 36). Depuis `android/`, `./gradlew assembleDebug` construit une version de test et `./gradlew bundleRelease` un bundle de production non signé ; la signature de publication doit être configurée séparément et la clé conservée hors du dépôt.

Le workflow manuel **Build Android debug** produit un APK de test en tant qu'artefact GitHub Actions, conservé 7 jours. Cet APK de développement n'est pas destiné au Play Store et sa signature est différente d'une signature de publication.

Le site racine publie `/.well-known/assetlinks.json` avec l'empreinte du certificat de l'APK de test de l'exécution 49080172751. Une nouvelle compilation de test peut utiliser un autre certificat et nécessiter une mise à jour de cette empreinte. Pour la version distribuée par Google Play, ajouter l'empreinte du certificat Play App Signing. Sans association valide, l'application s'ouvre avec la barre du navigateur. L'association, la connexion Bluetooth, les commandes du tapis et les exports restent à vérifier sur un appareil Android avant toute publication.

## Export et dénivelé

Les fichiers TCX et FIT ne contiennent plus de position GPS par défaut : Garmin Connect conserve ainsi l'altitude calculée par l'application (pente × distance) et affiche le bon dénivelé positif. La case « piste virtuelle », décochée par défaut, fait remplacer l'altitude par celle de la carte (plate) et fausse le dénivelé. Le FIT renseigne le dénivelé positif de chaque tour.

## Profils et zones de fréquence cardiaque

Le bouton « Profil » de l’accueil ouvre l’écran des profils : nom, FC max, FC repos, FC au seuil lactique et méthode de calcul des zones (manuel en bpm, % FC max, % réserve de FC ou % FC au seuil lactique, avec pourcentages modifiables) pour les 5 zones (échauffement, facile, tempo, seuil, max), avec les couleurs Garmin (blanc, bleu, vert, orange, rouge). Une case permet de choisir le profil appliqué à chaque démarrage ; le profil « Invité » n’est jamais conservé. La couleur de la zone est reprise sur le chiffre de FC pendant la séance, sur la courbe en direct et sur la courbe du bilan. Les courbes sont lissées (lissage exponentiel) ; les mesures brutes restent celles exportées en TCX et FIT.


Chaque profil enregistré peut avoir une **photo** : on la choisit dans la galerie ou on la prend avec l’appareil photo de la tablette (bouton « Selfie » pour la caméra frontale). Elle est recadrée en carré, réduite à 256 px et conservée uniquement sur l’appareil, avec le profil. Sans photo, l’initiale du nom s’affiche sur une pastille colorée. La photo apparaît dans la liste des profils, dans l’éditeur et sur le bouton « Profil » de l’accueil ; le profil « Invité » n’en a pas.


## Séance pilotée : segments

Le segment en cours s'affiche en grand (chrono, valeurs cibles), le segment suivant en petit. À 10 secondes de la fin, le segment en cours devient petit avec son temps restant, et le suivant passe en grand en clignotant avec « Commence dans N s ». Au changement de segment, tout remonte et le nouveau segment suivant apparaît en bas. Les segments de 12 secondes ou moins gardent l'affichage normal.

## Type de séance

Chaque séance a un type, choisi dans l'éditeur : Endurance, Fractionné, Côte, Seuil, Récupération ou Autre (par défaut). Sa couleur et son nom s'affichent sur la carte de la séance. Il est conservé dans l'export et l'import XML.

## Sauvegarde, récupération et copie

La roue dentée, en haut à droite de l'accueil, ouvre la page Réglages : profils, import et export de séances, sauvegarde, affichage et numéro de version. **Sauvegarder mes données** crée un fichier JSON avec les séances, l'historique et les profils (photos comprises), à conserver hors de la tablette. **Restaurer une sauvegarde** ajoute ce qui manque sans rien remplacer. Pendant une séance réelle, une copie de secours est enregistrée toutes les 10 secondes ; si l'application s'arrête, elle propose au redémarrage d'enregistrer la séance interrompue dans l'historique (elle ne relance pas l'appareil). **Dupliquer** ouvre une copie de la séance sélectionnée dans l'éditeur ; elle n'est ajoutée qu'après **Enregistrer la séance**.

## Séance similaire

Depuis une séance sélectionnée ou le détail d'une séance de l'historique, **Séance similaire** propose une variante : difficulté de −10 à +10 %, durée, vitesse ou pente, et forme du fractionné (identique, plus court, plus long, pyramide). Échauffement et retour au calme sont conservés. Le pourcentage s'applique tel quel au temps d'effort ; les autres réglages varient moins, car ils pèsent davantage. C'est une estimation.

## Unités

**Réglages > Langue et affichage > Unités** choisit entre métrique et impérial. Seul l'affichage change : les séances, le pilotage du tapis (par pas de 0,1 km/h), les fichiers XML, TCX et FIT restent en unités métriques.

## Langue

**Réglages > Langue et affichage** choisit français ou anglais, annonces vocales comprises. Le code reste écrit en français ; le dictionnaire `EN_TEXT` d'`index.html` donne l'anglais. `tests/i18n.test.cjs` échoue si un texte n'a pas de traduction. Les noms saisis par l'utilisateur ne sont pas traduits.

## Thèmes de couleur

**Réglages > Langue et affichage > Thème de couleur** : Original (par défaut), Moderne, Contrasté, Dynamique, Sobre, chacun en sombre et en clair. Le choix pose `data-palette` sur `<html>` ; les règles sont à la fin de la feuille de style, rien ne change pour Original. Les couleurs des zones cardiaques et des types de séance sont communes à tous les thèmes.
