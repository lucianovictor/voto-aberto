import { Module, OnModuleInit } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import * as fs from 'fs';
import { join } from 'path';
import { CandidatoModule } from './candidatos/candidato.module';
import { SeedService } from './seed/seed.service';

let dbBuffer: Buffer | undefined;
const dbPath = join(__dirname, '..', '..', 'data', 'voto.db');
try {
  dbBuffer = fs.readFileSync(dbPath);
} catch {
  dbBuffer = undefined;
}

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'sqljs',
      database: dbBuffer,
      entities: [join(__dirname, '**', '*.entity.{ts,js}')],
      synchronize: false,
      autoLoadEntities: true,
      autoSave: true,
      location: dbPath,
    }),
    CandidatoModule,
  ],
  providers: [SeedService],
})
export class AppModule implements OnModuleInit {
  constructor(private readonly seedService: SeedService) {}
  async onModuleInit() {
    await this.seedService.seed();
  }
}
