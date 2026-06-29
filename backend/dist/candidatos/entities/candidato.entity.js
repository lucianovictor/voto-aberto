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
Object.defineProperty(exports, "__esModule", { value: true });
exports.Candidato = void 0;
const typeorm_1 = require("typeorm");
const cargo_entity_1 = require("./cargo.entity");
const partido_entity_1 = require("./partido.entity");
const projeto_entity_1 = require("./projeto.entity");
const falta_entity_1 = require("./falta.entity");
const promessa_entity_1 = require("./promessa.entity");
const despesa_entity_1 = require("./despesa.entity");
const ferias_entity_1 = require("./ferias.entity");
let Candidato = class Candidato {
    id;
    nome;
    nomeCompleto;
    cargoId;
    cargo;
    partidoId;
    partido;
    estado;
    municipio;
    fotoUrl;
    salarioBruto;
    salarioLiquido;
    biografia;
    dataNascimento;
    email;
    site;
    votosRecebidos;
    eleito;
    turno;
    verbaUtilizada;
    diasTrabalhados;
    diasPrevistos;
    legislatura;
    dataCriacao;
    projetos;
    faltas;
    promessas;
    despesas;
    ferias;
};
exports.Candidato = Candidato;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], Candidato.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ length: 100 }),
    __metadata("design:type", String)
], Candidato.prototype, "nome", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'nome_completo', length: 200, nullable: true }),
    __metadata("design:type", String)
], Candidato.prototype, "nomeCompleto", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'cargo_id' }),
    __metadata("design:type", Number)
], Candidato.prototype, "cargoId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => cargo_entity_1.Cargo, (c) => c.candidatos),
    (0, typeorm_1.JoinColumn)({ name: 'cargo_id' }),
    __metadata("design:type", cargo_entity_1.Cargo)
], Candidato.prototype, "cargo", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'partido_id' }),
    __metadata("design:type", Number)
], Candidato.prototype, "partidoId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => partido_entity_1.Partido, (p) => p.candidatos),
    (0, typeorm_1.JoinColumn)({ name: 'partido_id' }),
    __metadata("design:type", partido_entity_1.Partido)
], Candidato.prototype, "partido", void 0);
__decorate([
    (0, typeorm_1.Column)({ length: 2, nullable: true }),
    __metadata("design:type", String)
], Candidato.prototype, "estado", void 0);
__decorate([
    (0, typeorm_1.Column)({ length: 100, nullable: true }),
    __metadata("design:type", String)
], Candidato.prototype, "municipio", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'foto_url', length: 500, nullable: true }),
    __metadata("design:type", String)
], Candidato.prototype, "fotoUrl", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'salario_bruto', type: 'float', default: 0 }),
    __metadata("design:type", Number)
], Candidato.prototype, "salarioBruto", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'salario_liquido', type: 'float', default: 0 }),
    __metadata("design:type", Number)
], Candidato.prototype, "salarioLiquido", void 0);
__decorate([
    (0, typeorm_1.Column)('text', { nullable: true }),
    __metadata("design:type", String)
], Candidato.prototype, "biografia", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'data_nascimento', type: 'date', nullable: true }),
    __metadata("design:type", String)
], Candidato.prototype, "dataNascimento", void 0);
__decorate([
    (0, typeorm_1.Column)({ length: 200, nullable: true }),
    __metadata("design:type", String)
], Candidato.prototype, "email", void 0);
__decorate([
    (0, typeorm_1.Column)({ length: 500, nullable: true }),
    __metadata("design:type", String)
], Candidato.prototype, "site", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'votos_recebidos', default: 0 }),
    __metadata("design:type", Number)
], Candidato.prototype, "votosRecebidos", void 0);
__decorate([
    (0, typeorm_1.Column)({ default: false }),
    __metadata("design:type", Boolean)
], Candidato.prototype, "eleito", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", Number)
], Candidato.prototype, "turno", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'verba_utilizada', type: 'float', default: 0 }),
    __metadata("design:type", Number)
], Candidato.prototype, "verbaUtilizada", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'dias_trabalhados', default: 0 }),
    __metadata("design:type", Number)
], Candidato.prototype, "diasTrabalhados", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'dias_previstos', default: 0 }),
    __metadata("design:type", Number)
], Candidato.prototype, "diasPrevistos", void 0);
__decorate([
    (0, typeorm_1.Column)({ length: 20, nullable: true }),
    __metadata("design:type", String)
], Candidato.prototype, "legislatura", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ name: 'data_criacao' }),
    __metadata("design:type", Date)
], Candidato.prototype, "dataCriacao", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => projeto_entity_1.Projeto, (p) => p.candidato, { cascade: true }),
    __metadata("design:type", Array)
], Candidato.prototype, "projetos", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => falta_entity_1.Falta, (f) => f.candidato, { cascade: true }),
    __metadata("design:type", Array)
], Candidato.prototype, "faltas", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => promessa_entity_1.Promessa, (p) => p.candidato, { cascade: true }),
    __metadata("design:type", Array)
], Candidato.prototype, "promessas", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => despesa_entity_1.Despesa, (d) => d.candidato, { cascade: true }),
    __metadata("design:type", Array)
], Candidato.prototype, "despesas", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => ferias_entity_1.Ferias, (f) => f.candidato, { cascade: true }),
    __metadata("design:type", Array)
], Candidato.prototype, "ferias", void 0);
exports.Candidato = Candidato = __decorate([
    (0, typeorm_1.Entity)('candidatos')
], Candidato);
//# sourceMappingURL=candidato.entity.js.map