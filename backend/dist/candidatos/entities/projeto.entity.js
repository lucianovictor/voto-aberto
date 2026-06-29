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
exports.Projeto = void 0;
const typeorm_1 = require("typeorm");
const candidato_entity_1 = require("./candidato.entity");
let Projeto = class Projeto {
    id;
    candidatoId;
    candidato;
    titulo;
    descricao;
    categoria;
    status;
    orcamentoEstimado;
    dataInicio;
    dataFim;
    linkReferencia;
};
exports.Projeto = Projeto;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], Projeto.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'candidato_id' }),
    __metadata("design:type", Number)
], Projeto.prototype, "candidatoId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => candidato_entity_1.Candidato, (c) => c.projetos),
    (0, typeorm_1.JoinColumn)({ name: 'candidato_id' }),
    __metadata("design:type", candidato_entity_1.Candidato)
], Projeto.prototype, "candidato", void 0);
__decorate([
    (0, typeorm_1.Column)({ length: 300 }),
    __metadata("design:type", String)
], Projeto.prototype, "titulo", void 0);
__decorate([
    (0, typeorm_1.Column)('text', { nullable: true }),
    __metadata("design:type", String)
], Projeto.prototype, "descricao", void 0);
__decorate([
    (0, typeorm_1.Column)({ length: 100, nullable: true }),
    __metadata("design:type", String)
], Projeto.prototype, "categoria", void 0);
__decorate([
    (0, typeorm_1.Column)({ length: 50, default: 'proposto' }),
    __metadata("design:type", String)
], Projeto.prototype, "status", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'orcamento_estimado', type: 'float', nullable: true }),
    __metadata("design:type", Number)
], Projeto.prototype, "orcamentoEstimado", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'data_inicio', type: 'date', nullable: true }),
    __metadata("design:type", String)
], Projeto.prototype, "dataInicio", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'data_fim', type: 'date', nullable: true }),
    __metadata("design:type", String)
], Projeto.prototype, "dataFim", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'link_referencia', length: 500, nullable: true }),
    __metadata("design:type", String)
], Projeto.prototype, "linkReferencia", void 0);
exports.Projeto = Projeto = __decorate([
    (0, typeorm_1.Entity)('projetos')
], Projeto);
//# sourceMappingURL=projeto.entity.js.map