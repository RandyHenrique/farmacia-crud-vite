import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <div className='w-full bg-blue-800 text-white flex justify-center py-4'>
      {/* O mx-auto aqui é o segredo para centralizar tudo */}
      <div className="container mx-auto flex justify-between items-center text-lg px-8">
        <Link to='/home' className='text-2xl font-bold uppercase'>Farmácia Viva</Link>

        <div className='flex gap-8'>
          <Link to='/categorias' className='hover:underline'>Categorias</Link>
          <Link to='/cadastrarcategoria' className='hover:underline'>Cadastrar Categoria</Link>
        </div>
      </div>
    </div>
  )
}

export default Navbar