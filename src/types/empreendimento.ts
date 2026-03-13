export interface EmpreendimentoCreate {
  nome: string;
  nomeEmpreendedor: string;
  municipio: string;
  segmento: string;
  contato: string;
  status: string;
}

export interface Empreendimento extends EmpreendimentoCreate {
  id: string;
}
