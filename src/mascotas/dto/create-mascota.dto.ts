export class CreateMascotaDto {
  nombre: string;
  especie: string;
  raza: string;
  color: string;
  fecha_nacimiento: Date;
  peso_kg: number;
  nombre_duenio: string;
  telefono_duenio: string;
  email_duenio: string;
  estado?: string;
}
