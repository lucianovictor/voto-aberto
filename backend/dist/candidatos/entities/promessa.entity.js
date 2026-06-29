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
exports.Promessa = void 0;
const typeorm_1 = require("typeorm");
const candidato_entity_1 = require("./candidato.entity");
let Promessa = class Promessa {
    id;
    candidatoId;
    candidato;
    titulo;
    descricao;
    categoria;
    cumprida;
    dataPromessa;
    dataCumprimento;
    grauCumprimento;
};
exports.Promessa = Promessa;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], Promessa.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'candidato_id' }),
    __metadata("design:type", Number)
], Promessa.prototype, "candidatoId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => candidato_entity_1.Candidato, (c) => c.promessas),
    (0, typeorm_1.JoinColumn)({ name: 'candidato_id' }),
    __metadata("design:type", candidato_entity_1.Candidato)
], Promessa.prototype, "candidato", void 0);
__decorate([
    (0, typeorm_1.Column)({ length: 300 }),
    __metadata("design:type", String)
], Promessa.prototype, "titulo", void 0);
__decorate([
    (0, typeorm_1.Column)('text', { nullable: true }),
    __metadata("design:type", String)
], Promessa.prototype, "descricao", void 0);
__decorate([
    (0, typeorm_1.Column)({ length: 100, nullable: true }),
    __metadata("design:type", String)
], Promessa.prototype, "categoria", void 0);
__decorate([
    (0, typeorm_1.Column)({ default: false }),
    __metadata("design:type", Boolean)
], Promessa.prototype, "cumprida", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'data_promessa', type: 'date', nullable: true }),
    __metadata("design:type", String)
], Promessa.prototype, "dataPromessa", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'data_cumprimento', type: 'date', nullable: true }),
    __metadata("design:type", String)
], Promessa.prototype, "dataCumprimento", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'grau_cumprimento', default: 0 }),
    __metadata("design:type", Number)
], Promessa.prototype, "grauCumprimento", void 0);
exports.Promessa = Promessa = __decorate([
    (0, typeorm_1.Entity)('promessas')
], Promessa);
//# sourceMappingURL=promessa.entity.js.map