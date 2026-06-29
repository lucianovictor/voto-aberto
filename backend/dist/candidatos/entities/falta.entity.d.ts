import { Candidato } from './candidato.entity';
export declare class Falta {
    id: number;
    candidatoId: number;
    candidato: Candidato;
    data: string;
    justificativa: string;
    tipo: string;
    sessaoTema: string;
}
