import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Candidato } from './candidato.entity';

@Entity('partidos')
export class Partido {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 10, unique: true })
  sigla: string;

  @Column({ length: 100 })
  nome: string;

  @Column({ nullable: true })
  numero: number;

  @OneToMany(() => Candidato, (c) => c.partido)
  candidatos: Candidato[];
}
