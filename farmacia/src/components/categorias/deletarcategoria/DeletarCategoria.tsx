/* eslint-disable prefer-const */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router'
import type  Categoria from '../../../models/Categoria'
import { buscar, deletar } from '../../../services/Service'

function DeletarCategoria() {
    const [categoria, setCategoria] = useState<Categoria>({} as Categoria)
    let navigate = useNavigate()
    const { id } = useParams<{ id: string }>()

    async function buscarPorId(id: string) {
        await buscar(`/categorias/${id}`, setCategoria)
    }

    useEffect(() => {
        if (id !== undefined) { buscarPorId(id) }
    }, [id])

    async function deletarCategoria() {
        try {
            await deletar(`/categorias/${id}`)
            alert('Categoria apagada com sucesso')
        } catch (error) { alert('Erro ao apagar') }
        navigate("/categorias")
    }

    return (
        <div className='container w-1/3 mx-auto py-8'>
            <h1 className='text-4xl text-center'>Deletar Categoria</h1>
            <p className='text-center'>Tem certeza que deseja apagar: <b>{categoria.nome}</b>?</p>
            <div className="flex gap-4 py-4">
                <button className='bg-red-500 text-white w-full' onClick={deletarCategoria}>Sim</button>
                <button className='bg-slate-500 text-white w-full' onClick={() => navigate("/categorias")}>Não</button>
            </div>
        </div>
    )
}
export default DeletarCategoria