import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Candidato } from './candidato.entity';

@Entity('cargos')
export class Cargo {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 50, unique: true })
  nome: string;

  @OneToMany(() => Candidato, (c) => c.cargo)
  candidatos: Candidato[];
}
