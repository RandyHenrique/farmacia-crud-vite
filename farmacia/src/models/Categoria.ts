import type { ReactNode } from "react";

export default interface Categoria {
    [x: string]: ReactNode;
    id: number;
  
    descricao: string;
}