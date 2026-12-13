import { supabase, type EmpresaCompleta } from './supabase';

// The catalogue does not need contact details. Keep it compatible with the
// current schema without falling back to legacy contacts or owner data.
export const COMPANY_CATALOG_FIELDS = [
  'id', 'nome', 'slug', 'descricao', 'categoria_id', 'subcategorias',
  'endereco', 'bairro', 'cidade', 'estado', 'cep', 'latitude', 'longitude',
  'site', 'instagram', 'facebook', 'google_maps_link', 'link_google_maps',
  'horarios', 'imagens', 'logo', 'banner', 'status', 'ativa', 'verificado',
  'destaque', 'visualizacoes', 'created_at', 'updated_at',
].join(',');

type CatalogCompany = EmpresaCompleta & {
  categorias: { nome: string; icone?: string; cor?: string } | null;
};

// Keep the public read separate from the legacy company sign-in helper.
export async function buscarEmpresasCatalogo(): Promise<EmpresaCompleta[]> {
  const { data, error } = await supabase.from('empresas')
    .select(`${COMPANY_CATALOG_FIELDS},categorias(nome,icone,cor)`)
    .eq('status', 'aprovado').eq('ativa', true);
  if (error) throw error;

  return ((data ?? []) as unknown as CatalogCompany[]).map(company => ({
    ...company,
    categoria_nome: company.categorias?.nome,
    categoria_icone: company.categorias?.icone,
    categoria_cor: company.categorias?.cor,
  }));
}
