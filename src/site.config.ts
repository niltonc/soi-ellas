/**
 * Dados da loja que aparecem na página.
 * Os links só são mostrados quando preenchidos — deixe vazio o que ainda não existir.
 */
export const site = {
  marca: 'ellas',
  assinatura: 'soie & soi',
  categorias: 'Lingerie, moda íntima e moda praia',

  /** Ex.: 'https://instagram.com/sualoja' */
  instagram: '',
  /** Só números, com DDI e DDD. Ex.: '5511999999999' */
  whatsapp: '',
  /** Ex.: 'contato@sualoja.com.br' */
  email: '',
}

export type Contato = { rotulo: string; href: string }

export function contatos(): Contato[] {
  const lista: Contato[] = []
  if (site.instagram) lista.push({ rotulo: 'Acompanhar no Instagram', href: site.instagram })
  if (site.whatsapp) {
    lista.push({ rotulo: 'Chamar no WhatsApp', href: `https://wa.me/${site.whatsapp.replace(/\D/g, '')}` })
  }
  if (site.email) lista.push({ rotulo: 'Escrever por e-mail', href: `mailto:${site.email}` })
  return lista
}
