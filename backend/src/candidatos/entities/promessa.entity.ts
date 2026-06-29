import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Candidato } from './candidato.entity';

@Entity('promessas')
export class Promessa {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'candidato_id' })
  candidatoId: number;

  @ManyToOne(() => Candidato, (c) => c.promessas)
  @JoinColumn({ name: 'candidato_id' })
  candidato: Candidato;

  @Column({ length: 300 })
  titulo: string;

  @Column('text', { nullable: true })
  descricao: string;

  @Column({ length: 100, nullable: true })
  categoria: string;

  @Column({ default: false })
  cumprida: boolean;

  @Column({ name: 'data_promessa', type: 'date', nullable: true })
  dataPromessa: string;

  @Column({ name: 'data_cumprimento', type: 'date', nullable: true })
  dataCumprimento: string;

  @Column({ name: 'grau_cumprimento', default: 0 })
  grauCumprimento: number;
}
