# Environnement Design — Vitrine et étude de refonte

Projet front-end statique présentant les services d'Environnement Design, une entreprise guadeloupéenne spécialisée dans l'architecture intérieure, la rénovation et la maîtrise d'ouvrage.

Le dépôt contient deux pages :

- une proposition de site vitrine complète ;
- une étude pédagogique de refonte présentant les constats, les propositions et les comparaisons avant/après.

Les pages sont des maquettes de présentation et ne doivent pas être considérées comme un site officiel ou comme une preuve de réalisations ou de témoignages réels.

## Pages du projet

### `vitrine.html`

Page principale du site. Elle comprend :

- un en-tête avec navigation, menu mobile et appel à devis ;
- un hero présentant l'activité en Guadeloupe ;
- une présentation des problématiques d'aménagement ;
- les champs d'intervention : commerce, appartement, maison, restaurant, hôtellerie, bureau et santé ;
- cinq services illustrés ;
- un portfolio avec carrousel horizontal ;
- les bénéfices de l'entreprise ;
- des blocs illustratifs CSS, sans logos de clients ;
- des avis clients ;
- une FAQ accessible en accordéon ;
- une bannière de demande de devis ;
- une section YouTube ;
- les coordonnées et le pied de page responsive.

### `index.html`

Page d'étude de refonte contenant :

- le contexte de l'entreprise choisie ;
- trois défauts identifiés ;
- trois améliorations proposées ;
- les comparaisons visuelles avant/après ;
- les recommandations finales ;
- un lien de retour vers la vitrine.

## Fonctionnalités

- navigation par ancres et défilement fluide ;
- menu mobile accessible avec `aria-expanded` ;
- accordéon FAQ avec gestion des états ouverts/fermés ;
- carrousel de réalisations piloté au clic et au défilement ;
- carrousel d'avis avec flèches précédent/suivant ;
- navigation du footer dépliable sur mobile ;
- mise en page adaptée aux écrans desktop, tablette et mobile ;
- styles spécifiques pour les préférences de mouvement réduit ;
- illustrations décoratives générées en CSS, sans fichiers photo ou logo externes.

## Technologies

- HTML5 ;
- CSS3 ;
- JavaScript vanilla ;
- Google Fonts : DM Sans et Playfair Display ;
- aucun framework ;
- aucune dépendance à installer ;
- aucun processus de compilation requis.

## Structure du projet

```text
Composant_Vitrine/
├── index.html              # Étude de refonte
├── vitrine.html            # Page vitrine principale
├── style.css               # Styles du site vitrine
├── etude-refonte.css       # Styles de l'étude avant/après
├── js.js                   # Menu, FAQ, carrousels et footer
├── fiche-portfolio.md     # Présentation et statut du projet
└── README.md
```

## Lancer le projet

### Avec un navigateur

Ouvrir directement :

```text
vitrine.html
```

Pour consulter l'étude de refonte :

```text
index.html
```

### Avec Visual Studio Code

1. Ouvrir le dossier `Composant_Vitrine` dans VS Code.
2. Installer l'extension Live Server, si nécessaire.
3. Ouvrir `vitrine.html`.
4. Cliquer sur **Open with Live Server**.

### Avec Python

Depuis la racine du projet :

```powershell
python -m http.server 8000
```

Puis ouvrir :

- <http://localhost:8000/vitrine.html>
- <http://localhost:8000/index.html>

## Responsive

Les principales adaptations sont définies dans `style.css` :

- `980 px` : menu burger, dispositions empilées et grilles adaptées ;
- `760 px` : distribution du header en trois zones ;
- `560 px` : cartes de services sur une seule colonne ;
- `420 px` : ajustements compacts du footer ;
- `prefers-reduced-motion` : animations réduites ou désactivées.

Le CSS de l'étude utilise également des dispositions réduites pour les comparaisons avant/après sur petit écran.

## Personnalisation

Les couleurs principales sont définies par les variables CSS du fichier `style.css` :

```css
:root {
  --green: #8cb67b;
  --green-dark: #619746;
  --green-deep: #477d3c;
  --sage: #6f806e;
  --ink: #111;
  --muted: #6d6d6d;
  --cream: #f2eae4;
}
```

Les textes sont directement modifiables dans `vitrine.html` et `index.html`. Les illustrations abstraites sont dessinées avec des dégradés et des formes CSS dans `style.css` et `etude-refonte.css`.

## Crédits visuels et images

- La vitrine `vitrine.html` utilise des illustrations abstraites CSS créées dans `style.css` ; elles ne représentent pas des lieux ou des réalisations réels.
- Le signe « ED » et le nom de marque affichés dans l'en-tête et le pied de page sont composés de texte et de CSS, sans fichier logo.
- La page `index.html` référence des captures d'écran et des résultats d'audits locaux sous `IMG/`. Ces fichiers ont été renommés (sans espaces ni caractères spéciaux) pour garantir leur affichage correct sur les serveurs web (Netlify/GitHub).
- Les captures d'écran et résultats d'audits utilisés dans l'étude sont stockés localement dans `IMG/` ; aucun crédit externe n'est associé aux illustrations CSS.

Les polices DM Sans et Playfair Display sont chargées depuis Google Fonts ; elles sont des ressources typographiques, pas des images.

Pour un résumé de la démarche et des vérifications, consulter [fiche-portfolio.md](./fiche-portfolio.md).

## Points d'attention

- les liens de réseaux sociaux et YouTube sont actuellement génériques ;
- le bouton de devis utilise un lien `tel:` vers le numéro affiché dans le projet ;
- les avis et le contenu commercial sont intégrés en HTML statique ;
- aucune formulaire de contact, API ou système de réservation n'est intégré ;
- le projet ne possède ni outil de build, ni gestionnaire de dépendances, ni tests automatisés ;
- les polices utilisent des requêtes Google Fonts et nécessitent une connexion Internet pour être chargées depuis le CDN.

## Grille d'auto-évaluation

| Critère | Niveau | Justification / Preuve |
| :--- | :--- | :--- |
| **Analyse de l'existant** | Acquis | J'ai identifié 3 défauts concrets avec des captures d'écran avant/après. |
| **HTML sémantique** | Acquis | J'ai utilisé les balises `header`, `main`, `section`, `footer` et j'ai géré les attributs `aria` pour l'accessibilité. |
| **CSS & Responsive** | Acquis | Le site s'affiche correctement sur mobile, tablette et ordinateur (menu burger, grilles adaptatives). |
| **JavaScript natif** | Acquis | J'ai codé le menu, l'accordéon de la FAQ et les carrousels sans aucune bibliothèque externe. |
| **Accessibilité** | Acquis | J'ai obtenu un score de 95/100 sur Lighthouse et j'ai vérifié la navigation au clavier. |
| **Performance** | En cours | Le score Lighthouse est passé de 45 à 75. C'est mieux, mais je pourrais encore optimiser le poids des images pour aller plus haut. |
| **Gestion de projet (Git)** | Acquis | Mon code est versionné sur GitHub et le site est publié en ligne sur Netlify. |
| **Documentation (README)** | Acquis | Le README explique le projet, les fonctionnalités et comment lancer le site. |
| **Communication (Pitch)** | En cours | J'ai préparé mon script d'une minute, mais j'ai encore un peu de stress à l'oral. |

## Fiche Portfolio (5 lignes)

Pour le projet R3.12, j'ai choisi l'entreprise Environnement Design (architecture intérieure en Guadeloupe). J'ai analysé leur site et identifié trois défauts majeurs : la lisibilité de la section services, la hiérarchie du footer et l'accès au devis sur mobile. J'ai conçu et développé une version améliorée de ces composants en HTML, CSS et JavaScript natifs, en respectant les règles d'accessibilité et de responsive design. Les audits Lighthouse prouvent l'efficacité de cette refonte (notamment un score SEO de 100/100 et une forte hausse de la performance). Ce projet m'a permis de mettre en pratique mes compétences en intégration web, en analyse UX et en publication via Git.

## Pitch oral (environ une minute)

Bonjour, pour ce projet R3.12, j'ai choisi de travailler sur le site de l'entreprise **Environnement Design**, spécialisée dans l'architecture intérieure en Guadeloupe.
 En analysant leur site actuel, j'ai identifié trois défauts majeurs : une section "Services" trop textuelle et difficile à lire, un pied de page mal organisé, et un header sur mobile qui rendait l'accès au devis compliqué.
Pour corriger cela, j'ai recréé ces composants en **HTML, CSS et JavaScript natifs**. J'ai transformé les services en cartes illustrées, structuré le footer en colonnes claires, et repensé le menu mobile avec un bouton burger accessible.
J'ai ensuite validé mon travail avec **Google Lighthouse** : les performances sont passées de 45 à 75, et l'accessibilité de 92 à 95.
Ce projet m'a permis de consolider mes compétences en intégration responsive et en accessibilité. L'ensemble du code est documenté sur mon dépôt GitHub et le site est en ligne sur Netlify. Je vous remercie.

## Licence

Aucune licence logicielle n'est actuellement définie pour ce dépôt. Avant toute redistribution ou réutilisation publique, ajouter une licence explicite et vérifier les droits applicables au code, aux textes et aux polices utilisées.
