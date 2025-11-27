import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Mascota } from './entities/mascota.entity';
import { CreateMascotaDto } from './dto/create-mascota.dto';
import { UpdateMascotaDto } from './dto/update-mascota.dto';

@Injectable()
export class MascotaService {
  constructor(
    @InjectRepository(Mascota)
    private mascotaRepository: Repository<Mascota>,
  ) {}

  create(data: CreateMascotaDto) {
    const nueva = this.mascotaRepository.create(data);
    return this.mascotaRepository.save(nueva);
  }

  findAll() {
    return this.mascotaRepository.find();
  }

  async findOne(id: number) {
    const mascota = await this.mascotaRepository.findOne({ where: { id } });

    if (!mascota) {
      throw new NotFoundException(`Mascota con ID ${id} no encontrada`);
    }

    return mascota;
  }

  async update(id: number, data: UpdateMascotaDto) {
    const mascota = await this.findOne(id);

    const actualizada = Object.assign(mascota, data);
    return this.mascotaRepository.save(actualizada);
  }

  async remove(id: number) {
    const mascota = await this.findOne(id);
    return this.mascotaRepository.remove(mascota);
  }
}
