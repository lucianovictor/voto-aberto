import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Candidato } from './candidato.entity';

@Entity('projetos')
export class Projeto {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'candidato_id' })
  candidatoId: number;

  @ManyToOne(() => Candidato, (c) => c.projetos)
  @JoinColumn({ name: 'candidato_id' })
  candidato: Candidato;

  @Column({ length: 300 })
  titulo: string;

  @Column('text', { nullable: true })
  descricao: string;

  @Column({ length: 100, nullable: true })
  categoria: string;

  @Column({ length: 50, default: 'proposto' })
  status: string;

  @Column({ name: 'orcamento_estimado', type: 'float', nullable: true })
  orcamentoEstimado: number;

  @Column({ name: 'data_inicio', type: 'date', nullable: true })
  dataInicio: string;

  @Column({ name: 'data_fim', type: 'date', nullable: true })
  dataFim: string;

  @Column({ name: 'link_referencia', length: 500, nullable: true })
  linkReferencia: string;
}
