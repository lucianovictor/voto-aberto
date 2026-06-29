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
exports.Ferias = void 0;
const typeorm_1 = require("typeorm");
const candidato_entity_1 = require("./candidato.entity");
let Ferias = class Ferias {
    id;
    candidatoId;
    candidato;
    dataInicio;
    dataFim;
    tipo;
    observacao;
    dias;
};
exports.Ferias = Ferias;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], Ferias.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'candidato_id' }),
    __metadata("design:type", Number)
], Ferias.prototype, "candidatoId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => candidato_entity_1.Candidato, (c) => c.ferias),
    (0, typeorm_1.JoinColumn)({ name: 'candidato_id' }),
    __metadata("design:type", candidato_entity_1.Candidato)
], Ferias.prototype, "candidato", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'data_inicio', type: 'date' }),
    __metadata("design:type", String)
], Ferias.prototype, "dataInicio", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'data_fim', type: 'date' }),
    __metadata("design:type", String)
], Ferias.prototype, "dataFim", void 0);
__decorate([
    (0, typeorm_1.Column)({ length: 50, default: 'ferias' }),
    __metadata("design:type", String)
], Ferias.prototype, "tipo", void 0);
__decorate([
    (0, typeorm_1.Column)('text', { nullable: true }),
    __metadata("design:type", String)
], Ferias.prototype, "observacao", void 0);
__decorate([
    (0, typeorm_1.Column)({ default: 0 }),
    __metadata("design:type", Number)
], Ferias.prototype, "dias", void 0);
exports.Ferias = Ferias = __decorate([
    (0, typeorm_1.Entity)('ferias')
], Ferias);
//# sourceMappingURL=ferias.entity.js.map