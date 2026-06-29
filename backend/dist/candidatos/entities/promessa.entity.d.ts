import { Candidato } from './candidato.entity';
export declare class Promessa {
    id: number;
    candidatoId: number;
    candidato: Candidato;
    titulo: string;
    descricao: string;
    categoria: string;
    cumprida: boolean;
    dataPromessa: string;
    dataCumprimento: string;
    grauCumprimento: number;
}
