export interface Cargo {
  id: number;
  nome: string;
}

export interface Partido {
  id: number;
  sigla: string;
  nome: string;
  numero: number;
}

export interface Candidato {
  id: number;
  nome: string;
  nomeCompleto: string;
  cargoId: number;
  cargo: Cargo;
  partidoId: number;
  partido: Partido;
  estado: string;
  municipio: string;
  fotoUrl: string;
  salarioBruto: number;
  salarioLiquido: number;
  biografia: string;
  dataNascimento: string;
  email: string;
  site: string;
  votosRecebidos: number;
  eleito: boolean;
  turno: number;
  verbaUtilizada?: number;
  diasTrabalhados?: number;
  diasPrevistos?: number;
  projetos: Projeto[];
  faltas: Falta[];
  promessas: Promessa[];
  despesas?: Despesa[];
}

export interface Despesa {
  id: number;
  tipo: string;
  descricao: string;
  valor: number;
  data: string;
  fornecedor: string;
}

export interface Projeto {
  id: number;
  titulo: string;
  descricao: string;
  categoria: string;
  status: string;
  orcamentoEstimado: number;
}

export interface Falta {
  id: number;
  data: string;
  justificativa: string;
  tipo: string;
  sessaoTema: string;
}

export interface Promessa {
  id: number;
  titulo: string;
  descricao: string;
  categoria: string;
  cumprida: boolean;
  dataPromessa: string;
  dataCumprimento: string;
  grauCumprimento: number;
}
