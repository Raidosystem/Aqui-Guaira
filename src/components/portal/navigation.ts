import { Briefcase, HandHelping, HeartPulse, MapPin, School, Tags } from 'lucide-react';

export const cityShortcuts = [
  { name: 'Ofertas dos mercados', text: 'Compare preços e veja encartes', to: '/ofertas', icon: Tags },
  { name: 'Vagas de Emprego', text: 'Oportunidades em Guaíra', to: '/vagas-emprego', icon: Briefcase },
  { name: 'Saúde na Prática', text: 'Unidades e serviços de saúde', to: '/saude-na-pratica', icon: HeartPulse },
  { name: 'Aqui Resolve', text: 'Profissionais perto de você', to: '/aqui-resolve', icon: HandHelping },
  { name: 'Serviços por Bairro', text: 'Coleta e utilidades do seu bairro', to: '/servicos-por-bairro', icon: MapPin },
  { name: 'Escolas e Creches', text: 'Encontre unidades de ensino', to: '/escolas-creches', icon: School },
];
