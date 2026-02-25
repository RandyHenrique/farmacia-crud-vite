/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { type ChangeEvent, useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import type Categoria from '../../../models/Categoria';
import { atualizar, buscar, cadastrar } from '../../../services/Service';

function FormCategoria() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();

  const [categoria, setCategoria] = useState<Categoria>({
    id: 0,
    descricao: '',
  } as Categoria);

  async function buscarPorId(id: string) {
    try {
      await buscar(`/categorias/${id}`, setCategoria);
    } catch (error: any) {
      alert('Erro ao localizar categoria.');
    }
  }

  useEffect(() => {
    if (id !== undefined) {
      buscarPorId(id);
    }
  }, [id]);

  function atualizarEstado(e: ChangeEvent<HTMLInputElement>) {
    setCategoria({
      ...categoria,
      [e.target.name]: e.target.value,
    });
  }

  // Mudamos o tipo para 'any' para aceitar o clique direto do botão
  async function gerarNovaCategoria(e: any) {
    e.preventDefault();
    
    // Esse alerta TEM que aparecer agora ao clicar
    alert("Botão clicado com sucesso! Tentando salvar no banco...");

    if (id !== undefined) {
      try {
        await atualizar(`/categorias`, categoria, setCategoria);
        alert('Categoria atualizada com sucesso!');
      } catch (error: any) {
        alert('Erro ao atualizar.');
      }
    } else {
      try {
        await cadastrar(`/categorias`, categoria, setCategoria);
        alert('Categoria cadastrada com sucesso!');
      } catch (error: any) {
        alert('Erro ao cadastrar.');
      }
    }

    retornar();
  }

  function retornar() {
    navigate('/categorias');
  }

  return (
    <div className="container flex flex-col items-center justify-center mx-auto min-h-[80vh]">
      <h1 className="text-4xl text-center my-8 font-bold text-slate-800">
        {id === undefined ? 'Cadastrar Nova Categoria' : 'Editar Categoria'}
      </h1>

      <div className="w-full max-w-md flex flex-col gap-4 bg-white/90 p-8 rounded-2xl shadow-2xl border border-slate-200">
        <div className="flex flex-col gap-2">
          <label htmlFor="descricao" className="font-semibold text-slate-700">Descrição da Categoria</label>
          <input
            type="text"
            placeholder="Ex: Medicamentos"
            name="descricao"
            className="border-2 border-slate-400 rounded p-2 text-slate-900 bg-white focus:border-blue-500 outline-none"
            value={categoria.descricao || ''}
            onChange={atualizarEstado}
          />
        </div>

        {/* A MUDANÇA ESTÁ AQUI: onClick direto e type="button" */}
        <button
          type="button" 
          onClick={gerarNovaCategoria}
          className="rounded-lg text-white bg-blue-600 hover:bg-blue-800 w-full py-3 mt-4 font-bold shadow-lg transition-all active:scale-95 disabled:bg-slate-400"
          disabled={!categoria.descricao}
        >
          {id !== undefined ? 'Salvar Alterações' : 'Confirmar Cadastro'}
        </button>
      </div>
    </div>
  );
}

export default FormCategoria;