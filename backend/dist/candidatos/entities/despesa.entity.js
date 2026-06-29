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
exports.Despesa = void 0;
const typeorm_1 = require("typeorm");
const candidato_entity_1 = require("./candidato.entity");
let Despesa = class Despesa {
    id;
    candidatoId;
    candidato;
    tipo;
    descricao;
    valor;
    data;
    fornecedor;
    documentoUrl;
};
exports.Despesa = Despesa;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], Despesa.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'candidato_id' }),
    __metadata("design:type", Number)
], Despesa.prototype, "candidatoId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => candidato_entity_1.Candidato, (c) => c.despesas),
    (0, typeorm_1.JoinColumn)({ name: 'candidato_id' }),
    __metadata("design:type", candidato_entity_1.Candidato)
], Despesa.prototype, "candidato", void 0);
__decorate([
    (0, typeorm_1.Column)({ length: 100, nullable: true }),
    __metadata("design:type", String)
], Despesa.prototype, "tipo", void 0);
__decorate([
    (0, typeorm_1.Column)('text', { nullable: true }),
    __metadata("design:type", String)
], Despesa.prototype, "descricao", void 0);
__decorate([
    (0, typeorm_1.Column)('float', { default: 0 }),
    __metadata("design:type", Number)
], Despesa.prototype, "valor", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'date', nullable: true }),
    __metadata("design:type", String)
], Despesa.prototype, "data", void 0);
__decorate([
    (0, typeorm_1.Column)({ length: 300, nullable: true }),
    __metadata("design:type", String)
], Despesa.prototype, "fornecedor", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'documento_url', length: 500, nullable: true }),
    __metadata("design:type", String)
], Despesa.prototype, "documentoUrl", void 0);
exports.Despesa = Despesa = __decorate([
    (0, typeorm_1.Entity)('despesas')
], Despesa);
//# sourceMappingURL=despesa.entity.js.map