import { Controller, Get, Param, Query } from '@nestjs/common';
import { CandidatoService } from './candidato.service';

@Controller()
export class CandidatoController {
  constructor(private readonly service: CandidatoService) {}

  @Get('api/estados')
  getEstados() {
    return this.service.getEstados();
  }

  @Get('api/candidatos')
  findAll(@Query('cargo') cargo?: string, @Query('estado') estado?: string) {
    return this.service.findAll(cargo ? +cargo : undefined, estado);
  }

  @Get('api/candidato/:id')
  findOne(@Param('id') id: string) {
    return this.service.findOne(+id);
  }

  @Get('api/estado/:sigla')
  findByEstado(@Param('sigla') sigla: string) {
    return this.service.findByEstado(sigla);
  }

  @Get('api/presidentes')
  findPresidentes() {
    return this.service.findPresidentes();
  }

  @Get('api/governadores')
  findGovernadores() {
    return this.service.findGovernadores();
  }

  @Get('api/deputados')
  findDeputados(@Query('estado') estado?: string, @Query('partido') partido?: string) {
    return this.service.findDeputados(estado, partido ? +partido : undefined);
  }

  @Get('api/deputado/:id')
  findDeputado(@Param('id') id: string) {
    return this.service.findDeputado(+id);
  }
}
