import {
  Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, OneToMany, CreateDateColumn,
} from 'typeorm';
import { Cargo } from './cargo.entity';
import { Partido } from './partido.entity';
import { Projeto } from './projeto.entity';
import { Falta } from './falta.entity';
import { Promessa } from './promessa.entity';
import { Despesa } from './despesa.entity';
import { Ferias } from './ferias.entity';

@Entity('candidatos')
export class Candidato {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 100 })
  nome: string;

  @Column({ name: 'nome_completo', length: 200, nullable: true })
  nomeCompleto: string;

  @Column({ name: 'cargo_id' })
  cargoId: number;

  @ManyToOne(() => Cargo, (c) => c.candidatos)
  @JoinColumn({ name: 'cargo_id' })
  cargo: Cargo;

  @Column({ name: 'partido_id' })
  partidoId: number;

  @ManyToOne(() => Partido, (p) => p.candidatos)
  @JoinColumn({ name: 'partido_id' })
  partido: Partido;

  @Column({ length: 2, nullable: true })
  estado: string;

  @Column({ length: 100, nullable: true })
  municipio: string;

  @Column({ name: 'foto_url', length: 500, nullable: true })
  fotoUrl: string;

  @Column({ name: 'salario_bruto', type: 'float', default: 0 })
  salarioBruto: number;

  @Column({ name: 'salario_liquido', type: 'float', default: 0 })
  salarioLiquido: number;

  @Column('text', { nullable: true })
  biografia: string;

  @Column({ name: 'data_nascimento', type: 'date', nullable: true })
  dataNascimento: string;

  @Column({ length: 200, nullable: true })
  email: string;

  @Column({ length: 500, nullable: true })
  site: string;

  @Column({ name: 'votos_recebidos', default: 0 })
  votosRecebidos: number;

  @Column({ default: false })
  eleito: boolean;

  @Column({ nullable: true })
  turno: number;

  @Column({ name: 'verba_utilizada', type: 'float', default: 0 })
  verbaUtilizada: number;

  @Column({ name: 'dias_trabalhados', default: 0 })
  diasTrabalhados: number;

  @Column({ name: 'dias_previstos', default: 0 })
  diasPrevistos: number;

  @Column({ length: 20, nullable: true })
  legislatura: string;

  @CreateDateColumn({ name: 'data_criacao' })
  dataCriacao: Date;

  @OneToMany(() => Projeto, (p) => p.candidato, { cascade: true })
  projetos: Projeto[];

  @OneToMany(() => Falta, (f) => f.candidato, { cascade: true })
  faltas: Falta[];

  @OneToMany(() => Promessa, (p) => p.candidato, { cascade: true })
  promessas: Promessa[];

  @OneToMany(() => Despesa, (d) => d.candidato, { cascade: true })
  despesas: Despesa[];

  @OneToMany(() => Ferias, (f) => f.candidato, { cascade: true })
  ferias: Ferias[];
}
