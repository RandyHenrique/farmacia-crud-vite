/* eslint-disable prefer-const */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router'
import type Categoria from '../../../models/Categoria'
import { buscar, deletar } from '../../../services/Service'

function DeletarCategoria() {
    const [categoria, setCategoria] = useState<Categoria>({} as Categoria)
    let navigate = useNavigate()
    const { id } = useParams<{ id: string }>()

    async function buscarPorId(id: string) {
        // Importante: verifique se o endpoint no seu backend é /categorias/id
        await buscar(`/categorias/${id}`, setCategoria)
    }

    useEffect(() => {
        if (id !== undefined) { 
            buscarPorId(id) 
        }
    }, [id])

    async function deletarCategoria() {
        try {
            await deletar(`/categorias/${id}`)
            alert('Categoria apagada com sucesso')
        } catch (error) { 
            alert('Erro ao apagar') 
        }
        navigate("/categorias")
    }

    return (
        <div className='container w-1/3 mx-auto py-8 bg-white/90 shadow-xl rounded-2xl mt-10 p-6'>
            <h1 className='text-4xl text-center font-bold text-slate-800'>Deletar Categoria</h1>
            
            <p className='text-center text-lg mt-4 text-slate-700'>
                Tem certeza que deseja apagar a categoria: <br />
                <b className="text-2xl text-indigo-600">{categoria.descricao}</b>?
            </p>

            <div className="flex gap-4 py-6">
                <button 
                    className='bg-slate-500 hover:bg-slate-700 text-white w-full py-2 rounded-lg font-bold transition-all' 
                    onClick={() => navigate("/categorias")}
                >
                    Não
                </button>
                <button 
                    className='bg-red-500 hover:bg-red-700 text-white w-full py-2 rounded-lg font-bold transition-all' 
                    onClick={deletarCategoria}
                >
                    Sim
                </button>
            </div>
        </div>
    )
}

export default DeletarCategoria