import type Postagem from "./Postagem";

export default interface Categoria {
    id: number;
    descricao: string;
    produto?: Produto[] | null;
}