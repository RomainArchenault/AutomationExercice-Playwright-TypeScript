import type { FormFields } from '../support/api-client';

export type AccountData = FormFields & {
  name: string;
};

export function horodatage_unique(): string {
  return `${Date.now()}-${Math.floor(Math.random() * 1_000_000)}`;
}

export function un_nouveau_compte(): AccountData {
  const suffix = horodatage_unique();

  return {
    name: `test-${suffix}`,
    title: 'Mr.',
    birth_date: '1',
    birth_month: '1',
    birth_year: '2000',
    firstname: `First name ${suffix}`,
    lastname: `Last name ${suffix}`,
    company: `Company ${suffix}`,
    address1: `Adresse 1 ${suffix}`,
    address2: 'Adresse 2 ${suffix}',
    country: 'United States',
    zipcode: '12345',
    state: 'Ohio',
    city: 'OhioCity',
    mobile_number: '0612345678',
    email: `test-${suffix}@test.com`,
    password: `test-${suffix}@test.com`,
  };
}
