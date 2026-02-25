/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { useEffect, useState } from 'react';
import { buscar } from '../../../services/Service';
import CardCategorias from '../cardcategorias/CardCategorias';
import type Categoria from '../../../models/Categoria';

function ListaCategorias() {
  const [categorias, setCategorias] = useState<Categoria[]>([]);

  async function buscarCategorias() {
    try {
      await buscar('/categorias', setCategorias);
    } catch (error: any) {
      alert('Erro ao buscar categorias');
    }
  }

  useEffect(() => {
    buscarCategorias();
  }, [categorias.length]);

  return (
    <div className="flex justify-center w-full my-4">
      <div className="container flex flex-col mx-auto">
        {categorias.length === 0 && (
          <p className="text-center text-2xl">Nenhuma categoria encontrada.</p>
        )}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categorias.map((categoria) => (
            <CardCategorias key={categoria.id} categoria={categoria} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default ListaCategorias;