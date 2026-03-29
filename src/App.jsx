import './App.css'
import Header from './Componentes/Header'
import Alimentacao from './Componentes/alimentacao';
import CalculadoraAgua from './Componentes/CalculadoraAgua';
import Fisica from './Componentes/Fisica';
import Footer from './Componentes/Footer';
import IMC from './Componentes/CalculadoraImc';

function App() {
  
  return (
   <>
    <Header/>
    <div className="cardsGrid"> 
  <Alimentacao/>
  <Fisica/>
  <IMC/>
  <CalculadoraAgua/>
</div>

  <Footer/>  
  </>
  );
  
}

export default App
