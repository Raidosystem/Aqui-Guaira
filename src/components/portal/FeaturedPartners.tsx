import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Handshake } from 'lucide-react';

type Partner = {
  name: string;
  headline: string;
  description: string;
  logo: string;
  style: string;
  website?: string;
  action?: string;
};

const partners: Partner[] = [
  { name: 'ACIG', headline: 'Juntos pelo comércio local.', description: 'Quem empreende fortalece Guaíra.', logo: '/partners/acig.png', website: 'https://www.acigguaira.com.br/home', style: 'acig', action: 'Conheça a ACIG' },
  { name: 'All Import', headline: 'Seu aparelho em boas mãos.', description: 'Celulares, notebooks e consoles.', logo: '/partners/allimport.png', website: 'https://www.assistenciaallimport.com.br/#servicos', style: 'allimport', action: 'Conheça os serviços' },
  { name: 'Grupo RaVal', headline: 'Sua marca. Novas possibilidades.', description: 'Tecnologia, design e personalização.', logo: '/partners/grupo-raval.png?v=1', website: 'https://www.gruporaval.com.br/', style: 'raval', action: 'Conheça o Grupo RaVal' },
  { name: 'D&D Supermercados', headline: 'D&D Supermercados', description: 'O lugar certo para você e sua família!', logo: '/partners/dd-supermercados.svg', style: 'dd' },
];

export default function FeaturedPartners() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => setActive(index => (index + 1) % partners.length), 5000);
    return () => window.clearInterval(timer);
  }, []);

  return <section className="panel highlights featured-partners" aria-labelledby="featured-partners-title" aria-roledescription="carrossel">
    <div className="section-heading">
      <h2 id="featured-partners-title">Empresas em destaque</h2>
      <Link className="partner-directory" to="/empresas" aria-label="Ver todas as empresas">
        Ver todas <ArrowRight size={16} aria-hidden="true"/>
      </Link>
    </div>
    <div className="partner-slides" aria-live="off">
      {partners.map((partner, index) => <div className={`partner-slide partner-slide--${partner.style}`} key={partner.name} hidden={index !== active} role="group" aria-roledescription="slide" aria-label={`${index + 1} de ${partners.length}: ${partner.name}`}>
        <div className="partner-logo"><img src={partner.logo} alt={`Logo ${partner.name}`} width="200" height="160"/>{partner.style === 'acig' && <span className="partner-acig-name">ACIG</span>}</div>
        <div className="partner-copy"><span className="partner-badge"><Handshake size={13} aria-hidden="true"/>{partner.style === 'dd' ? 'Empresa em destaque' : 'Parceira do Aqui Guaíra'}</span><h3>{partner.headline}</h3><p>{partner.description}</p>{partner.website && partner.action && <a href={partner.website} target="_blank" rel="noopener noreferrer" aria-label={`Conhecer ${partner.name} (abre em nova aba)`}>{partner.action}<ArrowUpRight size={14} aria-hidden="true"/></a>}</div>
      </div>)}
    </div>
  </section>;
}
