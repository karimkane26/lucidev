export type StatutTraduction = 'absente' | 'brouillon_ia' | 'relue';

export interface Livre {
  _id: string;
  titre: string;
  auteur: string;
  description?: string;
  categorie: 'qassaida' | 'biographie' | 'enseignement' | 'autre';
  couvertureUrl?: string;
  pdfOriginalUrl?: string;
  langueOriginale: string;
  ordre: number;
  publie: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Chapitre {
  _id: string;
  livre: string;
  titre: string;
  texteArabe: string;
  translitteration?: string;
  traductionFr?: string;
  traductionEn?: string;
  traductionFrStatut: StatutTraduction;
  traductionEnStatut: StatutTraduction;
  ordre: number;
}

export interface Media {
  _id: string;
  type: 'photo' | 'video';
  url: string;
  legende?: string;
  categorie: 'jeunesse' | 'enseignement' | 'evenement' | 'famille' | 'autre';
  ordre: number;
}

export interface Bio {
  _id: string;
  texteFr: string;
  texteAr: string;
  texteEn: string;
  dateNaissance?: string;
  dateDeces?: string;
  lieuNaissance?: string;
  photoPrincipaleUrl?: string;
}
