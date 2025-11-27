import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class Mascota {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  nombre: string;

  @Column()
  especie: string;

  @Column()
  raza: string;

  @Column()
  color: string;

  @Column({ type: 'date' })
  fecha_nacimiento: Date;

  @Column('float')
  peso_kg: number;

  @Column()
  nombre_duenio: string;

  @Column()
  telefono_duenio: string;

  @Column()
  email_duenio: string;

  @Column({ default: 'activo' })
  estado: string;
}
