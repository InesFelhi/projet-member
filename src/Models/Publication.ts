export interface Publication {
  id?: number;           // ID auto-généré
  titre: string;         // obligatoire
  type: string;          // obligatoire
  dateApparition: string; // format ISO yyyy-MM-dd
  lien: string;          // obligatoire
  sourcePdf: string;     // obligatoire
}
