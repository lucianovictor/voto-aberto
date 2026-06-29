import { Candidato } from './candidato.entity';
export declare class Despesa {
    id: number;
    candidatoId: number;
    candidato: Candidato;
    tipo: string;
    descricao: string;
    valor: number;
    data: string;
    fornecedor: string;
    documentoUrl: string;
}
