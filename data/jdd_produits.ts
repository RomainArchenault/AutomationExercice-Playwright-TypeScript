export type ProduitTestData = {
  nom: string;
};

export function un_produit_de_test(): ProduitTestData {
  return { nom: 'Blue Top' };
}