import logoB from '../img/Logo1.png'

function Header() {

    return(
<>
        <div className="Banner">
        <img src= {logoB} className='logoB'/>
        <div className = "tituloH">Minha Saúde</div>
        <p className="descricaoH">A sua forma certa de ser saudável.</p>
        </div>
</>
    );
}

export default Header;