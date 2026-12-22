import { test } from '@playwright/test';
import { AutomationExerciseApi } from '../support/api-client';
import { un_nouveau_compte } from '../data/db_accounts';
import { verifier_reponse_api } from '../utils/verifications';

test('@API.1 - récupérer la liste des produits', async ({ request }) => {
  const api = new AutomationExerciseApi(request);
  const response = await api.getAllProductsList();
  await verifier_reponse_api(response, { status: 200, responseCode: 200, arrayProperty: 'products', requireArrayItems: true });
});

test('@API.2 - refuser POST sur la liste des produits', async ({ request }) => {
  const response = await new AutomationExerciseApi(request).postAllProductsList();
  await verifier_reponse_api(response, { status: 200, responseCode: 405 });
});

test('@API.3 - récupérer la liste des marques', async ({ request }) => {
  const response = await new AutomationExerciseApi(request).getAllBrandsList();
  await verifier_reponse_api(response, { status: 200, responseCode: 200, arrayProperty: 'brands', requireArrayItems: true });
});

test('@API.4 - refuser PUT sur la liste des marques', async ({ request }) => {
  const response = await new AutomationExerciseApi(request).putAllBrandsList();
  await verifier_reponse_api(response, { status: 200, responseCode: 405 });
});

test('@API.5 - rechercher un produit', async ({ request }) => {
  const response = await new AutomationExerciseApi(request).searchProduct('top');
  await verifier_reponse_api(response, { status: 200, responseCode: 200, arrayProperty: 'products', requireArrayItems: true });
});

test('@API.6 - exiger le paramètre de recherche', async ({ request }) => {
  const response = await new AutomationExerciseApi(request).searchProduct();
  await verifier_reponse_api(response, { status: 200, responseCode: 400, message: /search_product.*missing/i });
});

test('@API.7 - vérifier une connexion valide', async ({ request }) => {
  const api = new AutomationExerciseApi(request);
  const account = un_nouveau_compte();
  const created = await api.createAccount(account);
  await verifier_reponse_api(created, { status: 200, responseCode: 201 });

  try {
    const response = await api.verifyLogin({ email: account.email, password: account.password });
    await verifier_reponse_api(response, { status: 200, responseCode: 200, message: /user exists/i });
  } finally {
    await api.deleteAccount({ email: account.email, password: account.password });
  }
});

test('@API.8 - exiger le paramètre email pour la connexion', async ({ request }) => {
  const response = await new AutomationExerciseApi(request).verifyLogin({ password: 'TestPassword123!' });
  await verifier_reponse_api(response, { status: 200, responseCode: 400, message: /email.*password.*missing/i });
});

test('@API.9 - refuser DELETE sur la vérification de connexion', async ({ request }) => {
  const response = await new AutomationExerciseApi(request).deleteVerifyLogin();
  await verifier_reponse_api(response, { status: 200, responseCode: 405 });
});

test('@API.10 - refuser une connexion avec des identifiants invalides', async ({ request }) => {
  const response = await new AutomationExerciseApi(request).verifyLogin({
    email: 'unknown-api-user@example.test',
    password: 'WrongPassword123!',
  });
  await verifier_reponse_api(response, { status: 200, responseCode: 404, message: /user not found/i });
});

test('@API.11 - créer un compte', async ({ request }) => {
  const api = new AutomationExerciseApi(request);
  const account = un_nouveau_compte();
  const response = await api.createAccount(account);
  await verifier_reponse_api(response, { status: 200, responseCode: 201, message: /user created/i });
  await api.deleteAccount({ email: account.email, password: account.password });
});

test('@API.12 - supprimer un compte', async ({ request }) => {
  const api = new AutomationExerciseApi(request);
  const account = un_nouveau_compte();
  const created = await api.createAccount(account);
  await verifier_reponse_api(created, { status: 200, responseCode: 201 });

  const response = await api.deleteAccount({ email: account.email, password: account.password });
  await verifier_reponse_api(response, { status: 200, responseCode: 200, message: /account deleted/i });
});

test('@API.13 - modifier un compte', async ({ request }) => {
  const api = new AutomationExerciseApi(request);
  const account = un_nouveau_compte();
  const created = await api.createAccount(account);
  await verifier_reponse_api(created, { status: 200, responseCode: 201 });

  try {
    const response = await api.updateAccount({ ...account, city: 'Quebec City' });
    await verifier_reponse_api(response, { status: 200, responseCode: 200 });
  } finally {
    await api.deleteAccount({ email: account.email, password: account.password });
  }
});

test('@API.14 - récupérer un compte par email', async ({ request }) => {
  const api = new AutomationExerciseApi(request);
  const account = un_nouveau_compte();
  const created = await api.createAccount(account);
  await verifier_reponse_api(created, { status: 200, responseCode: 201 });

  try {
    const response = await api.getUserDetailByEmail(account.email);
    await verifier_reponse_api(response, { status: 200, responseCode: 200 });
  } finally {
    await api.deleteAccount({ email: account.email, password: account.password });
  }
});
