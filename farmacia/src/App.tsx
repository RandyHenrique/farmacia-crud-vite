import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Navbar from './components/navbar/Navbar';
import Footer from './components/footer/Footer';
import Home from './pages/home/Home';

function App() {
  return (
    // No blog aqui tinha o AuthProvider. Na Farmácia NÃO TEM.
    <BrowserRouter>
      <Navbar />
      <div className='min-h-[80vh]'>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />
          {/* As rotas de categoria entrarão aqui na próxima branch */}
        </Routes>
      </div>
      <Footer />
    </BrowserRouter>
  );
}

export default App;