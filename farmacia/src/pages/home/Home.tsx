function Home() {
  return (
    <div className="bg-blue-800 flex justify-center">
      {/* Adicionado mx-auto para alinhar com a Navbar */}
      <div className='container mx-auto grid grid-cols-2 text-white'>
        <div className="flex flex-col gap-4 items-center justify-center py-8">
          <h2 className='text-5xl font-bold'>Cuidamos de você!</h2>
          <p className='text-xl'>As melhores marcas com os menores preços.</p>
          <button className='rounded bg-white text-blue-800 py-2 px-4'>Ver Categorias</button>
        </div>

        <div className="flex justify-center py-8">
          {/* Use este link exato abaixo, ele é mais estável */}
          <img 
            src="https://ik.imagekit.io/v8uvv0t_v/farmacia/medicina.png?updatedAt=1701170752174" 
            alt="Imagem Página Home" 
            className='w-2/3' 
          />
        </div>
      </div>
    </div>
  );
}

export default Home;