
export interface ChemistryInfo {
  formula: string;
  molar_mass: number;
}

export interface DoseInfo {
  indication: string;
  dose: string;
  source: string[];
}

export interface Source {
  title: string;
  url: string;
  excerpt: string;
}

export interface SaltInfo {
  query: string;
  answer: string;
  chemistry: ChemistryInfo;
  clinical_uses: string[];
  typical_doses: DoseInfo[];
  warnings: string[];
  confidence_score: number;
  sources: Source[];
  disclaimer: string;
}
