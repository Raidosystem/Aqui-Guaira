import { useState } from 'react';
import { Link } from 'react-router-dom';
import { User, Sun, Moon, Monitor, LogOut, Heart, Building2, ClipboardList } from 'lucide-react';
import { useTheme } from 'next-themes';
import { useAuth } from '@/contexts/AuthContext';
import { logout } from '@/lib/supabase';
import { MobileMenu, PortalNavigation } from './PortalMenus';
import PortalSearch from './PortalSearch';
import { LoginDialog } from '@/components/LoginDialog';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';

export default function PortalHeader() {
  const { user, logout: clearUser } = useAuth();
  const { setTheme } = useTheme();
  const [authTab, setAuthTab] = useState<'login' | 'register'>('login');
  const [loginOpen, setLoginOpen] = useState(false);
  const openAuth = (tab: 'login' | 'register') => { setAuthTab(tab); setLoginOpen(true); };
  const handleLogout = () => { logout(); clearUser(); window.location.reload(); };

  return <>
    <header className="portal-header">
      <Link to="/" className="portal-brand" aria-label="Aqui Guaíra — início"><img src="/maquete/logo-aqui-guaira.png" alt="Aqui Guaíra" /></Link>
      <PortalNavigation />
      <div className="portal-header-actions">
        <PortalSearch/>
        {user ? <DropdownMenu>
          <DropdownMenuTrigger className="portal-account" aria-label="Minha conta"><User size={16}/><span>{user.nome || 'Minha conta'}</span></DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="portal-menu-content">
            <div className="px-2 py-2 text-sm font-semibold">{user.nome || 'Minha conta'}</div>
            <DropdownMenuItem asChild><Link to="/meus-locais"><Heart className="mr-2 h-4 w-4"/>Meus Locais</Link></DropdownMenuItem>
            <DropdownMenuItem asChild><Link to="/mural/meus-posts"><ClipboardList className="mr-2 h-4 w-4"/>Meus Posts</Link></DropdownMenuItem>
            <DropdownMenuItem asChild><Link to="/dashboard"><Building2 className="mr-2 h-4 w-4"/>Minha Empresa</Link></DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onSelect={handleLogout}><LogOut className="mr-2 h-4 w-4"/>Sair</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu> : <>
          <button className="portal-enter" onClick={() => openAuth('login')}>Entrar</button>
          <button className="portal-register" onClick={() => openAuth('register')}>Cadastrar</button>
        </>}
        <DropdownMenu>
          <DropdownMenuTrigger className="portal-theme" aria-label="Escolher tema"><Sun size={16}/></DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onSelect={() => setTheme('light')}><Sun className="mr-2 h-4 w-4"/>Claro</DropdownMenuItem>
            <DropdownMenuItem onSelect={() => setTheme('dark')}><Moon className="mr-2 h-4 w-4"/>Escuro</DropdownMenuItem>
            <DropdownMenuItem onSelect={() => setTheme('system')}><Monitor className="mr-2 h-4 w-4"/>Sistema</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        <MobileMenu onRegister={user ? undefined : () => openAuth('register')} />
      </div>
    </header>
    <LoginDialog key={authTab} open={loginOpen} onOpenChange={setLoginOpen} initialTab={authTab}/>
  </>;
}
