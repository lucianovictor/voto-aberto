import { Candidato } from './candidato.entity';
export declare class Partido {
    id: number;
    sigla: string;
    nome: string;
    numero: number;
    candidatos: Candidato[];
}
