export interface Laboratorio {
  id: number;
  nome: string;
  inscricaoFiscal: string;
  endereco: string;
}

export interface Propriedade {
  id: number;
  nome: string;
  inscricaoFiscal: string;
  endereco: string;
}

export interface Produtor {
  id: number;
  nome: string;
  dataInicial: string | null;
  dataFinal: string | null;
  propriedades: Propriedade[];
  laboratorio: Laboratorio;
  observacoes: string;
}

export interface ProdutorRequest {
  nome: string;
  dataInicial: string | null;
  dataFinal: string | null;
  laboratorioId: number;
  propriedadeIds: number[];
  observacoes: string;
}
