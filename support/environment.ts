import dotenv from 'dotenv';
import path from 'node:path';

dotenv.config({ path: path.resolve(__dirname, '../.env') });

const environment = (process.env.ENV ?? 'PROD').trim().toUpperCase();
const configuredBaseURL = process.env[`${environment}_BASE_URL`];
const baseURL = configuredBaseURL ?? (environment === 'PROD' ? 'https://www.automationexercise.com' : undefined);

if (!baseURL) {
  throw new Error(`Missing ${environment}_BASE_URL in .env or process environment`);
}

const normalizedBaseURL = baseURL.replace(/\/+$/, '');

export const environmentConfig = {
  environment,
  baseURL: normalizedBaseURL,
  apiBaseURL: `${normalizedBaseURL}/api`,
};