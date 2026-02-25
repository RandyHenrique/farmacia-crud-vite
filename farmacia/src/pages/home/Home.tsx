import homeLogo from '../../assets/home.jpg'; // Importando como .jpg conforme seu explorer
import { Link } from 'react-router-dom';

function Home() {
    return (
        <>
            <div className="bg-indigo-900 flex justify-center">
                <div className='container grid grid-cols-2 text-white'>
                    <div className="flex flex-col gap-4 items-center justify-center py-4">
                        <h2 className='text-5xl font-bold'>Cuidamos de você!</h2>
                        <p className='text-xl'>As melhores marcas com os menores preços.</p>

                        <div className="flex justify-around gap-4">
                            {/* O Link garante que o botão funcione e te leve para o formulário */}
                            <Link to='/cadastrarcategoria' className='rounded bg-white text-indigo-800 py-2 px-4 font-bold hover:bg-slate-100 transition-all'>
                                Cadastrar Categoria
                            </Link>
                        </div>
                    </div>

                    <div className="flex justify-center">
                        <img 
                            src={homeLogo} 
                            alt="Imagem Home" 
                            className='w-2/3' 
                        />
                    </div>
                </div>
            </div>
        </>
    );
}

export default Home;