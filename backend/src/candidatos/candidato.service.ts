import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Candidato } from './entities/candidato.entity';

const ESTADOS_BRASIL: Record<string, string> = {
  AC: 'Acre', AL: 'Alagoas', AP: 'Amapá', AM: 'Amazonas',
  BA: 'Bahia', CE: 'Ceará', DF: 'Distrito Federal', ES: 'Espírito Santo',
  GO: 'Goiás', MA: 'Maranhão', MT: 'Mato Grosso', MS: 'Mato Grosso do Sul',
  MG: 'Minas Gerais', PA: 'Pará', PB: 'Paraíba', PR: 'Paraná',
  PE: 'Pernambuco', PI: 'Piauí', RJ: 'Rio de Janeiro', RN: 'Rio Grande do Norte',
  RS: 'Rio Grande do Sul', RO: 'Rondônia', RR: 'Roraima', SC: 'Santa Catarina',
  SP: 'São Paulo', SE: 'Sergipe', TO: 'Tocantins',
};

@Injectable()
export class CandidatoService {
  constructor(
    @InjectRepository(Candidato)
    private readonly repo: Repository<Candidato>,
  ) {}

  getEstados() {
    return ESTADOS_BRASIL;
  }

  async findAll(cargo?: number, estado?: string): Promise<Candidato[]> {
    const where: any = {};
    if (cargo) where.cargoId = cargo;
    if (estado) where.estado = estado.toUpperCase();
    return this.repo.find({
      where,
      relations: ['cargo', 'partido'],
      order: { nome: 'ASC' },
    });
  }

  async findOne(id: number): Promise<Candidato> {
    const c = await this.repo.findOne({
      where: { id },
      relations: ['cargo', 'partido', 'projetos', 'faltas', 'promessas', 'ferias'],
    });
    if (!c) throw new NotFoundException('Candidato não encontrado');
    return c;
  }

  async findByEstado(sigla: string): Promise<Candidato[]> {
    const nome = ESTADOS_BRASIL[sigla.toUpperCase()];
    if (!nome) throw new NotFoundException('Estado não encontrado');
    return this.repo.find({
      where: { estado: sigla.toUpperCase(), cargoId: 2 },
      relations: ['cargo', 'partido'],
    });
  }

  async findPresidentes(): Promise<Candidato[]> {
    return this.repo.find({
      where: { cargoId: 1 },
      relations: ['cargo', 'partido', 'projetos', 'faltas', 'promessas'],
      order: { votosRecebidos: 'DESC' },
    });
  }

  async findGovernadores(): Promise<Candidato[]> {
    return this.repo.find({
      where: { cargoId: 2 },
      relations: ['cargo', 'partido'],
      order: { estado: 'ASC', nome: 'ASC' },
    });
  }

  async findDeputados(estado?: string, partido?: number): Promise<Candidato[]> {
    const where: any = { cargoId: 3 };
    if (estado) where.estado = estado.toUpperCase();
    if (partido) where.partidoId = partido;
    return this.repo.find({
      where,
      relations: ['cargo', 'partido', 'projetos', 'faltas'],
      order: { estado: 'ASC', nome: 'ASC' },
    });
  }

  async findDeputado(id: number): Promise<Candidato> {
    const c = await this.repo.findOne({
      where: { id, cargoId: 3 },
      relations: ['cargo', 'partido', 'projetos', 'faltas', 'despesas'],
    });
    if (!c) throw new NotFoundException('Deputado não encontrado');
    return c;
  }
}
