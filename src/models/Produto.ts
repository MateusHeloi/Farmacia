import type Categoria from './Categoria';
import type Usuario from './Usuario';

export default interface Produto {
  id: number;
  nome: string;
  descricao: string;
  data: string;
  categoria: Categoria | null;
  usuario: Usuario | null;
}