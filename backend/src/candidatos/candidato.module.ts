import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CandidatoController } from './candidato.controller';
import { CandidatoService } from './candidato.service';
import { Candidato } from './entities/candidato.entity';
import { Cargo } from './entities/cargo.entity';
import { Partido } from './entities/partido.entity';
import { Projeto } from './entities/projeto.entity';
import { Falta } from './entities/falta.entity';
import { Promessa } from './entities/promessa.entity';
import { Despesa } from './entities/despesa.entity';
import { Ferias } from './entities/ferias.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([Candidato, Cargo, Partido, Projeto, Falta, Promessa, Despesa, Ferias]),
  ],
  controllers: [CandidatoController],
  providers: [CandidatoService],
  exports: [TypeOrmModule],
})
export class CandidatoModule {}
