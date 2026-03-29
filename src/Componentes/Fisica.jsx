import fotoFisica from '../img/fisica1.jpg'
function Fisica (){

    return(
<>      <div className="cardsGrid">
        <div className="cardFisica">

        <div className="titulo">Mova-se !</div>
        <img src={fotoFisica} className='imgFisica' />
        <p className="descricao">Exercícios em alta pra você sair do sedentarismo! </p>
        <p>Se precisar, consulte nossa equipe de nutricionistas.</p>
        
        </div>
        </div>
</>
    )
}
export default Fisica