export type ApiData = {
  searchTerm: string;
  missingSearchTermMessage: RegExp;
  missingEmailPassword: string;
  missingEmailPasswordMessage: RegExp;
  invalidLoginEmail: string;
  invalidLoginPassword: string;
  invalidLoginMessage: RegExp;
  loginSuccessMessage: RegExp;
  accountCreatedMessage: RegExp;
  accountDeletedMessage: RegExp;
  updatedCity: string;
};

export function donnees_api(): ApiData {
  return {
    searchTerm: 'top',
    missingSearchTermMessage: /search_product.*missing/i,
    missingEmailPassword: 'TestPassword123!',
    missingEmailPasswordMessage: /email.*password.*missing/i,
    invalidLoginEmail: 'unknown-api-user@example.test',
    invalidLoginPassword: 'WrongPassword123!',
    invalidLoginMessage: /user not found/i,
    loginSuccessMessage: /user exists/i,
    accountCreatedMessage: /user created/i,
    accountDeletedMessage: /account deleted/i,
    updatedCity: 'Quebec City',
  };
}
