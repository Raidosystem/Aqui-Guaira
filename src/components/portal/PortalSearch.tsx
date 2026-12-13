import { useRef, useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, MapPin, Search } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { BAIRROS_GUAIRA } from '@/data/bairros';

export default function PortalSearch() {
  const navigate = useNavigate();
  const inputRef = useRef<HTMLInputElement>(null);
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [neighborhood, setNeighborhood] = useState('');

  const searchCompanies = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const params = new URLSearchParams();
    if (search.trim()) params.set('search', search.trim());
    if (neighborhood) params.set('bairro', neighborhood);
    setOpen(false);
    navigate('/empresas' + (params.size ? '?' + params.toString() : ''));
  };

  return <Dialog open={open} onOpenChange={setOpen}>
    <DialogTrigger asChild>
      <button type="button" className="portal-search-trigger" aria-label="Abrir busca de empresas" title="Buscar empresas">
        <Search size={20} aria-hidden="true"/>
      </button>
    </DialogTrigger>
    <DialogContent className="portal-search-dialog" onOpenAutoFocus={event => { event.preventDefault(); inputRef.current?.focus(); }}>
      <DialogHeader className="portal-search-heading">
        <span className="portal-search-emblem" aria-hidden="true"><Search size={24}/></span>
        <DialogTitle>O que você está procurando?</DialogTitle>
        <DialogDescription>Encontre empresas da cidade pelo nome, serviço ou produto.</DialogDescription>
      </DialogHeader>
      <form className="portal-search-form" onSubmit={searchCompanies}>
        <label className="portal-search-field">
          <span>Buscar empresas</span>
          <span className="portal-search-input-wrap">
            <Search size={19} aria-hidden="true"/>
            <input ref={inputRef} type="search" value={search} onChange={event => setSearch(event.target.value)} placeholder="Ex.: supermercado, farmácia, padaria…"/>
          </span>
        </label>
        <div className="portal-search-bottom">
          <label className="portal-search-field">
            <span>Bairro</span>
            <span className="portal-search-input-wrap">
              <MapPin size={19} aria-hidden="true"/>
              <select value={neighborhood} onChange={event => setNeighborhood(event.target.value)}>
                <option value="">Em toda a cidade</option>
                {BAIRROS_GUAIRA.map(bairro => <option key={bairro}>{bairro}</option>)}
              </select>
            </span>
          </label>
          <button type="submit" className="portal-search-submit">Buscar empresas <ArrowRight size={18} aria-hidden="true"/></button>
        </div>
      </form>
    </DialogContent>
  </Dialog>;
}
