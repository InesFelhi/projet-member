export interface Member {
  id: number;            // Long en Java → number en TS
  cin: string;
  nom: string;           // correspond à nom Spring
  prenom: string;        // nouveau
  type: string;          // correspond au discriminator type_mbr
  cv: string;
  email: string;         // nouveau
  dateNaissance: string; // ou Date si tu convertis JSON en Date
  photo?: string;        // base64, facultatif
  pubs?: Publication[];  // si tu veux gérer publications côté frontend
}

// Exemple d'interface Publication côté Angular
export interface Publication {
  id: number;
  titre: string;
  contenu: string;
}
