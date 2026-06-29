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
exports.CandidatoController = void 0;
const common_1 = require("@nestjs/common");
const candidato_service_1 = require("./candidato.service");
let CandidatoController = class CandidatoController {
    service;
    constructor(service) {
        this.service = service;
    }
    getEstados() {
        return this.service.getEstados();
    }
    findAll(cargo, estado) {
        return this.service.findAll(cargo ? +cargo : undefined, estado);
    }
    findOne(id) {
        return this.service.findOne(+id);
    }
    findByEstado(sigla) {
        return this.service.findByEstado(sigla);
    }
    findPresidentes() {
        return this.service.findPresidentes();
    }
    findGovernadores() {
        return this.service.findGovernadores();
    }
    findDeputados(estado, partido) {
        return this.service.findDeputados(estado, partido ? +partido : undefined);
    }
    findDeputado(id) {
        return this.service.findDeputado(+id);
    }
};
exports.CandidatoController = CandidatoController;
__decorate([
    (0, common_1.Get)('api/estados'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], CandidatoController.prototype, "getEstados", null);
__decorate([
    (0, common_1.Get)('api/candidatos'),
    __param(0, (0, common_1.Query)('cargo')),
    __param(1, (0, common_1.Query)('estado')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", void 0)
], CandidatoController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)('api/candidato/:id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], CandidatoController.prototype, "findOne", null);
__decorate([
    (0, common_1.Get)('api/estado/:sigla'),
    __param(0, (0, common_1.Param)('sigla')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], CandidatoController.prototype, "findByEstado", null);
__decorate([
    (0, common_1.Get)('api/presidentes'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], CandidatoController.prototype, "findPresidentes", null);
__decorate([
    (0, common_1.Get)('api/governadores'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], CandidatoController.prototype, "findGovernadores", null);
__decorate([
    (0, common_1.Get)('api/deputados'),
    __param(0, (0, common_1.Query)('estado')),
    __param(1, (0, common_1.Query)('partido')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", void 0)
], CandidatoController.prototype, "findDeputados", null);
__decorate([
    (0, common_1.Get)('api/deputado/:id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], CandidatoController.prototype, "findDeputado", null);
exports.CandidatoController = CandidatoController = __decorate([
    (0, common_1.Controller)(),
    __metadata("design:paramtypes", [candidato_service_1.CandidatoService])
], CandidatoController);
//# sourceMappingURL=candidato.controller.js.map