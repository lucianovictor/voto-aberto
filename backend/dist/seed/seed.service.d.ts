import { Repository } from 'typeorm';
import { Cargo } from '../candidatos/entities/cargo.entity';
import { Partido } from '../candidatos/entities/partido.entity';
import { Candidato } from '../candidatos/entities/candidato.entity';
import { Projeto } from '../candidatos/entities/projeto.entity';
import { Falta } from '../candidatos/entities/falta.entity';
import { Promessa } from '../candidatos/entities/promessa.entity';
export declare class SeedService {
    private cargoRepo;
    private partidoRepo;
    private candidatoRepo;
    private projetoRepo;
    private faltaRepo;
    private promessaRepo;
    private readonly logger;
    constructor(cargoRepo: Repository<Cargo>, partidoRepo: Repository<Partido>, candidatoRepo: Repository<Candidato>, projetoRepo: Repository<Projeto>, faltaRepo: Repository<Falta>, promessaRepo: Repository<Promessa>);
    seed(): Promise<void>;
}
