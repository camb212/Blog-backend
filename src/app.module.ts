import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MascotaModule } from './mascotas/mascota.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: '12345',
      database: 'veterinaria',
      autoLoadEntities: true,
      synchronize: true, // SOLO en desarrollo
    }),
    MascotaModule,
  ],
})
export class AppModule {}
