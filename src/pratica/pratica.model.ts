import { Schema } from 'mongoose';

export const PraticaSchema = new Schema({
  nomeUsuario: String,
  tipo: String,
  data: String,
  descricao: String,
});