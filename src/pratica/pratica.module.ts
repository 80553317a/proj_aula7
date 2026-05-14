import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { PraticaController } from './pratica.controller';
import { PraticaService } from './pratica.service';
import { PraticaSchema } from './pratica.model';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: 'Pratica', schema: PraticaSchema },
    ]),
  ],
  controllers: [PraticaController],
  providers: [PraticaService],
})
export class PraticaModule {}