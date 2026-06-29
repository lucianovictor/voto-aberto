import { CandidatoService } from './candidato.service';
export declare class CandidatoController {
    private readonly service;
    constructor(service: CandidatoService);
    getEstados(): Record<string, string>;
    findAll(cargo?: string, estado?: string): Promise<import("./entities/candidato.entity").Candidato[]>;
    findOne(id: string): Promise<import("./entities/candidato.entity").Candidato>;
    findByEstado(sigla: string): Promise<import("./entities/candidato.entity").Candidato[]>;
    findPresidentes(): Promise<import("./entities/candidato.entity").Candidato[]>;
    findGovernadores(): Promise<import("./entities/candidato.entity").Candidato[]>;
    findDeputados(estado?: string, partido?: string): Promise<import("./entities/candidato.entity").Candidato[]>;
    findDeputado(id: string): Promise<import("./entities/candidato.entity").Candidato>;
}
