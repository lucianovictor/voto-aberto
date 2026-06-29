import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Candidato } from './candidato.entity';

@Entity('ferias')
export class Ferias {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'candidato_id' })
  candidatoId: number;

  @ManyToOne(() => Candidato, (c) => c.ferias)
  @JoinColumn({ name: 'candidato_id' })
  candidato: Candidato;

  @Column({ name: 'data_inicio', type: 'date' })
  dataInicio: string;

  @Column({ name: 'data_fim', type: 'date' })
  dataFim: string;

  @Column({ length: 50, default: 'ferias' })
  tipo: string;

  @Column('text', { nullable: true })
  observacao: string;

  @Column({ default: 0 })
  dias: number;
}
