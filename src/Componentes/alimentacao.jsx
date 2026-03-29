import fotoAlimento from "../img/alimentacao1.jpg"
function Alimentacao (){

    return(
<>
        <div className="cardsGrid">
        <div className="cardAli">

        <div className="titulo">Alimentação Saudável</div>
        <img src = {fotoAlimento}  className="imgAli"/>
        <p className="descricao">Consulte nossos artigos e análises sobre os alimentos ideais para o seu dia a dia.</p>
        <p>Se precisar, consulte nossa equipe de nutricionistas.</p>
        

        </div>
        </div>
</>

    )
}

export default Alimentacao