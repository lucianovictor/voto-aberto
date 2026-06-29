import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Candidato } from './candidato.entity';

@Entity('despesas')
export class Despesa {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'candidato_id' })
  candidatoId: number;

  @ManyToOne(() => Candidato, (c) => c.despesas)
  @JoinColumn({ name: 'candidato_id' })
  candidato: Candidato;

  @Column({ length: 100, nullable: true })
  tipo: string;

  @Column('text', { nullable: true })
  descricao: string;

  @Column('float', { default: 0 })
  valor: number;

  @Column({ type: 'date', nullable: true })
  data: string;

  @Column({ length: 300, nullable: true })
  fornecedor: string;

  @Column({ name: 'documento_url', length: 500, nullable: true })
  documentoUrl: string;
}
