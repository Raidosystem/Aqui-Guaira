import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import * as Dialog from '@radix-ui/react-dialog';
import * as Menu from '@radix-ui/react-dropdown-menu';
import * as Tabs from '@radix-ui/react-tabs';
import {
  ArrowRight, ArrowUpRight, Building2, ChevronDown, ChevronRight, Ellipsis, FileText,
  Heart, House, Landmark, LayoutDashboard, MapPin, Newspaper, PawPrint, Pill,
  SearchCheck, ShoppingBag, Siren, Store, Wrench, X, type LucideIcon,
} from 'lucide-react';
import { getBuscaCepUrl, getGeradorCurriculoUrl } from '@/lib/ferramentas';
import { cityShortcuts } from './navigation';

type Destination = { name: string; text: string; to: string; icon: LucideIcon };

const groups = {
  Principal: [
    { name: 'Início', text: 'Página inicial do Aqui Guaíra', to: '/', icon: House },
    { name: 'Empresas', text: 'Encontre comércios e serviços', to: '/empresas', icon: Store },
    { name: 'Painel da Cidade', text: 'Acompanhe as novidades locais', to: '/painel-cidade', icon: LayoutDashboard },
    { name: 'Marketplace', text: 'Compre e venda em Guaíra', to: '/marketplace', icon: ShoppingBag },
    { name: 'Meus Locais', text: 'Reveja seus lugares favoritos', to: '/meus-locais', icon: Heart },
  ],
  Cidade: cityShortcuts,
  Mais: [
    { name: 'Mural', text: 'Publicações da comunidade', to: '/mural', icon: Newspaper },
    { name: 'Ocorrências', text: 'Relatos e alertas da cidade', to: '/ocorrencias', icon: Siren },
    { name: 'Pets e Adoção', text: 'Pets perdidos e para adoção', to: '/pets-perdidos', icon: PawPrint },
    { name: 'Achados e Perdidos', text: 'Objetos perdidos ou encontrados', to: '/achados-perdidos', icon: SearchCheck },
    { name: 'Farmácia de Plantão', text: 'Veja quem atende hoje', to: '/farmacia-plantao', icon: Pill },
    { name: 'Sua Empresa', text: 'Cadastre ou gerencie seu negócio', to: '/sua-empresa', icon: Building2 },
    { name: 'Sobre Guaíra', text: 'Conheça a história da cidade', to: '/#sobre-guaira', icon: Landmark },
  ],
  Ferramentas: [
    { name: 'Busca CEP', text: 'Encontre CEPs e endereços', to: getBuscaCepUrl(), icon: MapPin },
    { name: 'Currículo', text: 'Monte seu currículo', to: getGeradorCurriculoUrl(), icon: FileText },
  ],
} satisfies Record<string, Destination[]>;

const sections = Object.keys(groups) as (keyof typeof groups)[];

function useMenuOpen() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    // The trigger disappears when switching between the two header layouts.
    const mobile = window.matchMedia('(max-width: 1200px)');
    const close = () => setOpen(false);
    mobile.addEventListener('change', close);
    return () => mobile.removeEventListener('change', close);
  }, [open]);
  return { open, onOpenChange: setOpen };
}

function MenuCards({ items, onNavigate }: { items: Destination[]; onNavigate?: () => void }) {
  return items.map(({ name, text, to, icon: Icon }) => {
    const external = to.startsWith('https://');
    const Arrow = external ? ArrowUpRight : ChevronRight;
    const content = <>
      <Icon size={25} strokeWidth={1.6} aria-hidden="true" />
      <span><strong>{name}</strong><small>{text}</small></span>
      <Arrow size={18} aria-hidden="true" />
    </>;
    const card = external
      ? <a key={to} className="portal-nav-card" href={to} target="_blank" rel="noreferrer" onClick={onNavigate}>{content}</a>
      : <Link key={to} className="portal-nav-card" to={to} onClick={onNavigate}>{content}</Link>;
    return onNavigate ? card : <Menu.Item key={to} asChild textValue={name}>{card}</Menu.Item>;
  });
}

function DesktopMenu({ section }: { section: 'Mais' | 'Ferramentas' }) {
  const menu = useMenuOpen();
  const tools = section === 'Ferramentas';
  const title = tools ? section : 'Mais da cidade';
  return <Menu.Root {...menu}>
    <Menu.Trigger className={tools ? 'portal-menu-trigger portal-tools-trigger' : 'portal-menu-trigger'}>
      {tools && <Wrench size={15} aria-hidden="true" />}
      {section} <ChevronDown size={13} aria-hidden="true" />
    </Menu.Trigger>
    <Menu.Portal>
      <Menu.Content className="portal-nav-panel portal-nav-popup" align="end" alignOffset={-58}
        sideOffset={18} collisionPadding={12} loop aria-label={title}>
        <div className="portal-nav-heading">
          <Menu.Label>{title}</Menu.Label>
          <Menu.Item className="portal-nav-close"><X size={16} aria-hidden="true" /> Fechar</Menu.Item>
        </div>
        <div className="portal-nav-cards">
          <MenuCards items={groups[section]} />
        </div>
        <Menu.Arrow className="portal-nav-pointer" width={18} height={9} />
      </Menu.Content>
    </Menu.Portal>
  </Menu.Root>;
}

export function PortalNavigation() {
  return <nav className="portal-nav" aria-label="Navegação principal">
    {groups.Principal.map(({ name, to }) => (
      <NavLink key={to} to={to} end={to === '/'} className={({ isActive }) =>
        [to === '/empresas' ? 'portal-companies-link' : '', isActive ? 'active' : ''].filter(Boolean).join(' ')}>
        {to === '/empresas' && <Store size={16} aria-hidden="true" />}{name}
      </NavLink>
    ))}
    <DesktopMenu section="Ferramentas" />
    <DesktopMenu section="Mais" />
  </nav>;
}

export function MobileMenu({ onRegister }: { onRegister?: () => void }) {
  const menu = useMenuOpen();
  const close = () => menu.onOpenChange(false);
  return <Dialog.Root {...menu}>
    <Dialog.Trigger className="portal-mobile-toggle" aria-label="Abrir menu">
      <Ellipsis size={23} aria-hidden="true" />
    </Dialog.Trigger>
    <Dialog.Portal>
      <Dialog.Overlay className="portal-nav-overlay" />
      <Dialog.Content className="portal-nav-panel portal-nav-sheet" aria-describedby={undefined}>
        <div className="portal-nav-heading">
          <Dialog.Title>Menu</Dialog.Title>
          <Dialog.Close className="portal-nav-close"><X size={17} aria-hidden="true" /> Fechar</Dialog.Close>
        </div>
        <Tabs.Root defaultValue="Principal" className="portal-nav-sections">
          <Tabs.List aria-label="Categorias do menu" className="portal-nav-tabs">
            {sections.map(section => <Tabs.Trigger key={section} value={section}>{section}</Tabs.Trigger>)}
          </Tabs.List>
          {sections.map(section => (
            <Tabs.Content key={section} value={section} className="portal-nav-cards" tabIndex={-1}>
              <MenuCards items={groups[section]} onNavigate={close} />
              {section === 'Principal' && onRegister &&
                <button type="button" className="portal-nav-create" onClick={() => { close(); onRegister(); }}>
                  Criar conta <ArrowRight size={17} aria-hidden="true" />
                </button>}
            </Tabs.Content>
          ))}
        </Tabs.Root>
      </Dialog.Content>
    </Dialog.Portal>
  </Dialog.Root>;
}
