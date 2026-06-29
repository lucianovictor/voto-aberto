import { Repository } from 'typeorm';
import { Candidato } from './entities/candidato.entity';
export declare class CandidatoService {
    private readonly repo;
    constructor(repo: Repository<Candidato>);
    getEstados(): Record<string, string>;
    findAll(cargo?: number, estado?: string): Promise<Candidato[]>;
    findOne(id: number): Promise<Candidato>;
    findByEstado(sigla: string): Promise<Candidato[]>;
    findPresidentes(): Promise<Candidato[]>;
    findGovernadores(): Promise<Candidato[]>;
    findDeputados(estado?: string, partido?: number): Promise<Candidato[]>;
    findDeputado(id: number): Promise<Candidato>;
}
