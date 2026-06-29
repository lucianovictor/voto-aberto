"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CandidatoService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const candidato_entity_1 = require("./entities/candidato.entity");
const ESTADOS_BRASIL = {
    AC: 'Acre', AL: 'Alagoas', AP: 'Amapá', AM: 'Amazonas',
    BA: 'Bahia', CE: 'Ceará', DF: 'Distrito Federal', ES: 'Espírito Santo',
    GO: 'Goiás', MA: 'Maranhão', MT: 'Mato Grosso', MS: 'Mato Grosso do Sul',
    MG: 'Minas Gerais', PA: 'Pará', PB: 'Paraíba', PR: 'Paraná',
    PE: 'Pernambuco', PI: 'Piauí', RJ: 'Rio de Janeiro', RN: 'Rio Grande do Norte',
    RS: 'Rio Grande do Sul', RO: 'Rondônia', RR: 'Roraima', SC: 'Santa Catarina',
    SP: 'São Paulo', SE: 'Sergipe', TO: 'Tocantins',
};
let CandidatoService = class CandidatoService {
    repo;
    constructor(repo) {
        this.repo = repo;
    }
    getEstados() {
        return ESTADOS_BRASIL;
    }
    async findAll(cargo, estado) {
        const where = {};
        if (cargo)
            where.cargoId = cargo;
        if (estado)
            where.estado = estado.toUpperCase();
        return this.repo.find({
            where,
            relations: ['cargo', 'partido'],
            order: { nome: 'ASC' },
        });
    }
    async findOne(id) {
        const c = await this.repo.findOne({
            where: { id },
            relations: ['cargo', 'partido', 'projetos', 'faltas', 'promessas', 'ferias'],
        });
        if (!c)
            throw new common_1.NotFoundException('Candidato não encontrado');
        return c;
    }
    async findByEstado(sigla) {
        const nome = ESTADOS_BRASIL[sigla.toUpperCase()];
        if (!nome)
            throw new common_1.NotFoundException('Estado não encontrado');
        return this.repo.find({
            where: { estado: sigla.toUpperCase(), cargoId: 2 },
            relations: ['cargo', 'partido'],
        });
    }
    async findPresidentes() {
        return this.repo.find({
            where: { cargoId: 1 },
            relations: ['cargo', 'partido', 'projetos', 'faltas', 'promessas'],
            order: { votosRecebidos: 'DESC' },
        });
    }
    async findGovernadores() {
        return this.repo.find({
            where: { cargoId: 2 },
            relations: ['cargo', 'partido'],
            order: { estado: 'ASC', nome: 'ASC' },
        });
    }
    async findDeputados(estado, partido) {
        const where = { cargoId: 3 };
        if (estado)
            where.estado = estado.toUpperCase();
        if (partido)
            where.partidoId = partido;
        return this.repo.find({
            where,
            relations: ['cargo', 'partido', 'projetos', 'faltas'],
            order: { estado: 'ASC', nome: 'ASC' },
        });
    }
    async findDeputado(id) {
        const c = await this.repo.findOne({
            where: { id, cargoId: 3 },
            relations: ['cargo', 'partido', 'projetos', 'faltas', 'despesas'],
        });
        if (!c)
            throw new common_1.NotFoundException('Deputado não encontrado');
        return c;
    }
};
exports.CandidatoService = CandidatoService;
exports.CandidatoService = CandidatoService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(candidato_entity_1.Candidato)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], CandidatoService);
//# sourceMappingURL=candidato.service.js.map