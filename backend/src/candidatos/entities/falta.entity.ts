import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Candidato } from './candidato.entity';

@Entity('faltas')
export class Falta {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'candidato_id' })
  candidatoId: number;

  @ManyToOne(() => Candidato, (c) => c.faltas)
  @JoinColumn({ name: 'candidato_id' })
  candidato: Candidato;

  @Column({ type: 'date' })
  data: string;

  @Column('text', { nullable: true })
  justificativa: string;

  @Column({ length: 50, nullable: true })
  tipo: string;

  @Column({ name: 'sessao_tema', length: 300, nullable: true })
  sessaoTema: string;
}
