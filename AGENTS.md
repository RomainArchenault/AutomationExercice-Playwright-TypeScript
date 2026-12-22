# Consignes du projet

## Projet
- Langage : TypeScript, framework Playwright Test.
- Lancer tous les tests : `npx playwright test`.
- Lancer un test : `npx playwright test tests/produit.spec.ts`.

## Structure
- `pages/BasePage.ts` : gestes techniques communs `cliquer()`, `saisir()`, `choisir()`.
- `pages/<Ecran>Page.ts` : une page par écran (`LoginPage`, `AccueilPage`, `ProduitPage`), hérite de `BasePage`.
- `utils/verifications.ts` : fonctions `verifier_...()` qui encapsulent `expect()`.
- `data/jdd_<objet_métier>.ts` : type de l'objet métier et fonction qui fournit les données (ex. `jdd_produits.ts`).
- `tests/login.setup.ts` : connexion unique avant tous les tests, sauvegarde la session.
- `tests/*.spec.ts` : scénarios de test.
- `playwright/.auth/` : session sauvegardée par `login.setup.ts`. Non versionné.
- `playwright.config.ts` : projet `setup`, puis projet `chromium` qui en dépend et réutilise la session.

## Pages
- Une page par écran, dans `pages/`, qui hérite de `BasePage`.
- Chaque locator est déclaré une seule fois, en `readonly` dans le constructeur.
- Un locator qui dépend d'une valeur est une méthode qui renvoie un `Locator` (ex. `lignesResultat(texte)`).
- Une méthode par action du testeur, en snake_case, nommée comme dans le scénario (ex. `renseigner_le_libelle()`).
- Une méthode par opération complète, qui enchaîne les actions (ex. `se_connecter()`, `creer()`).
- Les actions passent par `cliquer()`, `saisir()`, `choisir()` de `BasePage` : jamais `click()`, `fill()`, `selectOption()` dans une page.
- Aucune vérification fonctionnelle dans les pages : pas d'`expect()`, pas d'appel à `utils/verifications.ts`.
- `BasePage` ne fait que des vérifications techniques (élément actif, valeur saisie).
- Les listes sont des Select2 : utiliser `choisir()`, jamais `selectOption()`.

## Locators
- Le locator porte une référence métier : le libellé que voit le testeur.
- Ordre de priorité :
  1. `getByRole()` avec le nom affiché.
  2. `getByPlaceholder()` / `getByLabel()`.
  3. `getByText()`.
  4. ligne du tableau par son libellé, puis le champ qu'elle contient (les champs n'ont pas de `<label>`).
  5. attribut métier (`input[name="search_ref"]`), avec un commentaire qui le justifie.
  6. le locator doit être unique.
  7. En dernier recours : XPath, il faut utiliser un objet voisin avec la valeur métier si possible.
- Interdit : position (`nth()`, `first()`, `last()`).
- Interdit : classes de style CSS.
- Préférer `exact: true` quand le libellé existe ailleurs dans la page.

## Tests
- Un test contient uniquement le scénario : appels aux méthodes des pages et aux fonctions de `utils/verifications.ts`.
- Le projet s'exécute en mode headless par défaut (`headless: true` dans `playwright.config.ts`). Pour choisir ce réglage pour un scénario précis, placer son test dans un `test.describe()` dédié et appeler `test.use({ headless: true })` dans ce bloc, avant le test. Remplacer `true` par `false` pour exécuter ce scénario avec interface ; `test.use()` ne se configure pas directement dans l'appel à `test()`.
- Exemple de réglage headless par scénario :
  ```ts
  test.describe('TEST-EXAMPLE - chargement de la page d’accueil', () => {
    test.use({ headless: true });
    test('TEST-EXAMPLE - chargement de la page d’accueil', async ({ page }) => {
      // Scénario
    });
  });
  ```
- Aucun locator dans un test.
- Aucun `expect()` direct dans un test.
- Aucun `click()`, `fill()`, `goto()` dans un test.
- Commentaires d'étapes repris du scénario manuel (`// Étape 2 : ...`, `// → résultat attendu`).
- Nom du test : `@<ID>.<numéro> - <titre du scénario>` (ex. `@TEST-1.1 - création d’un compte`). L’identifiant est porté par le tag et ne doit pas être répété dans le titre.
- Pas de connexion dans un test : la session vient de `login.setup.ts`.

## Données
- Jeux de données dans `data/jdd_<objet_métier>.ts` : un type + une fonction (ex. `unNouveauProduit()`).
- Valeurs uniques à chaque exécution (ex. référence `TEST-PRD-<horodatage>`).
- Aucune valeur métier en dur dans un test : la lire dans l'objet du jeu de données.
- Identifiants uniquement dans `.env`, jamais en clair dans le code, jamais dans un jeu de données.

## Attentes
- Aucune attente fixe : jamais `waitForTimeout()`.
- Utiliser les assertions web-first (`toBeVisible()`, `toContainText()`...) : jamais `isVisible()` suivi d'un test.

## Méthode de travail
- Avancer par petits pas : un changement à la fois.
- Lancer le test modifié après chaque changement.
- Ne jamais affaiblir une assertion pour faire passer un test.
- Ne jamais supprimer ni modifier des données existantes de l'application.
- En cas de doute, poser une question avant d'agir.

## Variantes de langue
- Les assertions doivent être tolérantes aux variantes pertinentes : `Compte|Account`, `Panier|Basket`, `Ajouter au panier|Add to basket`, `Tous les produits|All products`.

## Scripts utiles
- `npx playwright test` : exécution directe de tous les tests Playwright.
- `npx playwright test tests/produit.spec.ts --project=chromium` : ciblage d'un fichier et d'un navigateur.
- Chaque test commence par un tag au format `@<ID>.<numéro>`, par exemple `@TEST-1.1`. Le numéro s'incrémente pour chaque cas de test du même fichier. Ne répète pas l'identifiant du tag dans le titre.
- `npx playwright test --grep '@TEST-1.1'` : exécution du test portant ce tag.
- `npx playwright test --grep '@TEST-1.1|@TEST-1.2'` : exécution des tests portant l'un ou l'autre de ces tags (`|` signifie « ou » dans l'expression régulière).
- Pour combiner un tag avec un fichier ou un navigateur, ajouter par exemple `tests/testCase01-RegisterUser.spec.ts --project=chromium` à la commande.
- Copier `.env.example` vers `.env`, puis définir `ENV` et `<ENV>_BASE_URL` pour chaque environnement. `PROD` est utilisé par défaut.

## Exécution des tests
- Le nombre d'exécutions simultanées doit rester limité à **1** dans `playwright.config.ts` (`workers: 1`).
  - Justification : le site `automationexercise.com` renvoie parfois une erreur « This website is under heavy load (queue full) » lorsque plusieurs tests envoient trop de requêtes en parallèle. L'exécution séquentielle évite cette surcharge applicative et stabilise les résultats.
  - Ne pas augmenter ni contourner cette limite sans validation préalable.
- Chaque test doit être exécuté au maximum **3 fois** au total : l'exécution initiale, puis 2 nouvelles tentatives (`retries: 2`).
  - Justification : les problèmes transitoires du site distant peuvent disparaître lors d'une nouvelle exécution. Le nombre de 3 exécutions limite les faux échecs sans masquer durablement une panne ou une régression réelle.
  - Après 3 échecs consécutifs, le test est considéré en erreur. Ne pas augmenter davantage les tentatives ni affaiblir une assertion pour faire passer le test.

## Exemples tirés du projet

Test (`tests/produit.spec.ts`) :
```ts
const nouveauProduit = unNouveauProduit();
await produit.aller_au_nouveau_produit();
await verifier_l_affichage(produit.titreNouveauProduit);
await produit.creer(nouveauProduit);
await verifier_l_affichage(produit.refFiche(nouveauProduit.reference));
```

Page (`pages/LoginPage.ts`) :
```ts
export class LoginPage extends BasePage {
  readonly champIdentifiant: Locator;
  constructor(page: Page) { super(page); this.champIdentifiant = page.getByPlaceholder('Identifiant'); }
  async renseigner_l_identifiant(identifiant: string) { await this.saisir(this.champIdentifiant, identifiant); }
}
```

Jeu de données (`data/db_produits.ts`) :
```ts
export type Produit = { reference: string; libelle: string; prix: string; etat: string };
export function unNouveauProduit(): Produit {
  return { reference: `TEST-PRD-${horodatageUnique()}`, libelle: 'Clavier sans fil', prix: '49,90', etat: 'En vente' };
}
```

# Les tests et cas de tests
Les tests à réaliser sont décrits ici : https://www.automationexercise.com/test_cases
D'autres cas de tests ont été ajoutées afin d'améliorer la qualité du jeu de test
Quelques exemples d'autres cas de tests :
- pour les formulaires, vérifier que chaque champs identifié comme obligatoire est bien bloquant pour la valdiation si vide
- pour les étapes ou pop up, vérifier que les boutons "Annuler"/"Cancel", bouton fermer pop-up et autres boutons type "retour" fonctionnent
- aspect sécurité, pour les pages accessibles via des identifiants, s'assurer qu'ils ne sont pas accessibles avec les url ou via clic chemin précédent après déconnexion
