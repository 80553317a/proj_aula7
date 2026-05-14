import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

@Injectable()
export class PraticaService {
  constructor(
    @InjectModel('Pratica')
    private model: Model<any>,
  ) {}

  async criar(dados: any) {
    return this.model.create(dados);
  }

  async listar(query: any) {
    const filtro: any = {};

    if (query.nomeUsuario) {
      filtro.nomeUsuario = query.nomeUsuario;
    }

    if (query.tipo) {
      filtro.tipo = query.tipo;
    }

    if (query.dataInicial && query.dataFinal) {
      filtro.data = {
        $gte: query.dataInicial,
        $lte: query.dataFinal,
      };
    }

    return this.model.find(filtro);
  }

  async estatisticas() {
    const dados = await this.model.find();

    const totalGeral = dados.length;

    const usuarios: any = {};
    const tipos: any = {};
    const ultimos30Dias: any[] = [];

    const hoje = new Date();
    const dataLimite = new Date();

    dataLimite.setDate(hoje.getDate() - 30);

    dados.forEach((p) => {
      usuarios[p.nomeUsuario] =
        (usuarios[p.nomeUsuario] || 0) + 1;

      tipos[p.tipo] =
        (tipos[p.tipo] || 0) + 1;

      const dataPratica = new Date(p.data);

      if (dataPratica >= dataLimite) {
        ultimos30Dias.push(p);
      }
    });

    const usuarioMaisAtivo =
      Object.entries(usuarios).sort(
        (a: any, b: any) => b[1] - a[1],
      )[0]?.[0] || null;

    const tipoMaisComum =
      Object.entries(tipos).sort(
        (a: any, b: any) => b[1] - a[1],
      )[0]?.[0] || null;

    const mediaDiaria =
      ultimos30Dias.length / 30;

    return {
      tipoMaisComum,
      usuarioMaisAtivo,
      totalPorTipo: tipos,
      totalGeral,
      mediaDiariaUltimos30Dias:
        mediaDiaria.toFixed(2),
    };
  }
}