import { ServiceType, ServiceStyle } from './types';

export const SERVICE_TYPES = Object.values(ServiceType);
export const SERVICE_STYLES = Object.values(ServiceStyle);

export const OBJECTIVES = [
  'Ensinar doutrina bíblica',
  'Exortar e corrigir',
  'Consolar e acolher',
  'Evangelizar não-crentes',
  'Fortalecer a fé',
  'Chamado ao arrependimento',
  'Direcionamento espiritual para o ano',
];

export const TARGET_AUDIENCES = [
  'Igreja local (Geral)',
  'Novos convertidos',
  'Jovens e Adolescentes',
  'Casais e Família',
  'Liderança da Igreja',
  'Público misto/visitantes',
  'Crianças',
];

export const DURATIONS = [
  '45 minutos',
  '60 minutos',
  '90 minutos',
  '120 minutos',
  'Tempo livre',
];

export const PLANS = [
  {
    id: 'monthly',
    name: 'Mensal',
    price: 'R$ 97',
    period: '/mês',
    features: ['Geração ilimitada', 'Download PDF', 'Histórico completo'],
    recommended: false,
  },
  {
    id: 'quarterly',
    name: 'Trimestral',
    price: 'R$ 197',
    period: '/3 meses',
    features: ['Economize 30%', 'Geração ilimitada', 'Download PDF', 'Prioridade no suporte'],
    recommended: true,
  },
  {
    id: 'annual',
    name: 'Anual',
    price: 'R$ 397',
    period: '/ano',
    features: ['Economize 65%', 'Geração ilimitada', 'Download PDF', 'Acesso a novos recursos beta'],
    recommended: false,
  },
];