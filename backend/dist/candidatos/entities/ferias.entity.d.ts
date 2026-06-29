import { Candidato } from './candidato.entity';
export declare class Ferias {
    id: number;
    candidatoId: number;
    candidato: Candidato;
    dataInicio: string;
    dataFim: string;
    tipo: string;
    observacao: string;
    dias: number;
}
