import { Controller, Post, Get, Body, Query } from '@nestjs/common';
import { PraticaService } from './pratica.service';

@Controller()
export class PraticaController {
  constructor(private service: PraticaService) {}

  @Post('pratica')
  criar(@Body() body: any) {
    return this.service.criar(body);
  }

  @Get('historico')
  listar(@Query() query: any) {
    return this.service.listar(query);
  }

  @Get('estatisticas')
  estatisticas() {
    return this.service.estatisticas();
  }
}