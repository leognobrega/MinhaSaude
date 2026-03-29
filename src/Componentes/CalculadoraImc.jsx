import {useState} from 'react';
import fotoIMC1 from '../img/IMC1jpg.jpg'


function IMC(){

        const[peso, setPeso] = useState('');
        const[altura, setAltura] = useState('');
        const[total, setTotal]  = useState(null);

        function calcularIMC(){
                if(peso && altura){
                        const resultado = peso / (altura * altura);
                        setTotal(resultado.toFixed(2));
                        parseFloat(resultado.toFixed(2));
                }
        }
        function classificarIMC(imc) {
                if (imc < 18.5) return "Atenção, você está abaixo do peso!";
                if (imc < 25) return "Legal, seu peso é ideal!";
                if (imc < 30) return "Você está um pouco acima do peso";
                if (imc < 35) return "Você está no 1º grau de obesidade. Cuide-se mais.";
                if (imc < 40) return "Você está no 2º grau de obesidade.";
                return "Obesidade grau III";
}
        
  return(
  <>
           <div className="cardsGrid">
          <div className="cardIMC">
  
          <div className="titulo">Você sabe qual seu IMC?</div>
          <img src = {fotoIMC1}  className="imgIMC"/>
          <p className="descricao">Calcule seu IMC (Indice de Massa Corporal) e descubra mais sobre seu corpo.</p>
          
          <div className = "calculoIMC">
                <input type='number' placeholder='Insira seu peso' value={peso} onChange = {(e) => setPeso(e.target.value)}/> 
                <input type='number' placeholder='Insira sua altura' value={altura} onChange = {(e) => setAltura(e.target.value)}/>

                <button className = "botaoIMC" onClick={calcularIMC}>Calcular</button>
                {total && (
  <>
                <p>Seu IMC é igual a {total}</p>
                <p>{classificarIMC(Number(total))}</p>
  </>
)}
                             

                </div>
          </div>
        </div>
  </>
      );
}

export default IMC;