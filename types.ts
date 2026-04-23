
// Definições de tipos para o sistema

export enum ServiceType {
  DOMINICAL = 'Culto Dominical',
  ENSINO = 'Culto de Ensino',
  EVANGELISTICO = 'Culto Evangelístico',
  JOVENS = 'Culto de Jovens',
  MULHERES = 'Culto de Mulheres',
  SANTA_CEIA = 'Santa Ceia',
  VIGILIA = 'Vigília',
  EBD = 'Escola Bíblica Dominical',
  LIDERES = 'Reunião de Líderes',
  INFANTIL = 'Culto Infantil',
}

export enum ServiceStyle {
  TRADICIONAL = 'Tradicional',
  CONTEMPORANEO = 'Contemporâneo',
  PENTECOSTAL = 'Pentecostal',
  MAIS_ENSINO = 'Foco em Ensino',
  MAIS_LOUVOR = 'Foco em Louvor',
}

export enum PlanTier {
  FREE = 'free',
  MONTHLY = 'monthly',
  QUARTERLY = 'quarterly',
  ANNUAL = 'annual',
}

export interface User {
  id: string;
  name: string;
  email: string;
  plan: PlanTier;
  isFemale?: boolean; // New flag for UI theming
}

export interface ServiceFormState {
  theme: string;
  type: ServiceType;
  objective: string;
  style: ServiceStyle;
  targetAudience: string;
  duration: string;
}

// Estrutura do JSON retornado pela IA
export interface LiturgyItem {
  time: string;
  title: string;
  description: string;
}

export interface SermonPoint {
  title: string;
  content: string;
  scriptureReference: string; // New: Specific verse for this point
}

export interface SermonStructure {
  title: string;
  theologicalContext: string; // New: Historical/Greek/Hebrew context
  intro: string;
  points: SermonPoint[];
  conclusion: string;
}

export interface GeneratedService {
  theme: string;
  mainObjective: string;
  mainScripture: string;
  supportingScriptures: string[];
  liturgy: LiturgyItem[];
  sermon: SermonStructure;
  practicalApplications: string[];
  ministryTime: string; // New: Specific altar call/ministry instructions
  visualAids: string; // New: Lighting/Stage suggestions
  openingPrayer: string;
  closingPrayer: string;
  songSuggestions: string[];
  offeringAndNotices: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export const MOCK_USER: User = {
  id: '1',
  name: 'Pr. João Silva',
  email: 'pr.joao@igreja.com',
  plan: PlanTier.ANNUAL, // Premium user
};
