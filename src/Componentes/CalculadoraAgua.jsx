import fotoAgua1 from '../img/agua1.jpg'
import {useState} from 'react';



function CalculadoraAgua(){

        const[peso, setPeso] = useState('');
        const[qtdAgua] = useState(0.035);
        const[total, setTotal]  = useState(null);

        function calcularAgua(){
                if(peso){
                        const resultado = peso * qtdAgua;
                        setTotal(resultado.toFixed(2));
                        parseFloat(resultado.toFixed(2));
                }
        }
       
        
  return(
  <>
          <div className="cardsGrid">    
          <div className="cardAgua">
  
          <div className="titulo"></div>
          <img src = {fotoAgua1}  className="imgAgua"/>
          <p className="descricao">Hidrate-se! Descruba sua quantidade de água diária ideal.</p>
          
          <div className = "calculoAgua">
                <input type='number' placeholder='insira seu peso' value={peso} onChange = {(e) => setPeso(e.target.value)}/> 
                
                <button className = "botaoAgua" onClick={calcularAgua}>Calcular</button>
                {total && (
  <>
                <p>Você precisa tomar {total}l por dia!</p>
                
  </>
)}
                             

                </div>
          </div>
          </div>
  
  </>
      );
}


export default CalculadoraAgua;