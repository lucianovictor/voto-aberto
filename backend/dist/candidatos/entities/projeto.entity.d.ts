import { Candidato } from './candidato.entity';
export declare class Projeto {
    id: number;
    candidatoId: number;
    candidato: Candidato;
    titulo: string;
    descricao: string;
    categoria: string;
    status: string;
    orcamentoEstimado: number;
    dataInicio: string;
    dataFim: string;
    linkReferencia: string;
}
