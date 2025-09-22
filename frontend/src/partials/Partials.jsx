import Logo from '../components/Logo.jsx'
import chatIcon from '../assets/icons/chat-icon.svg'

export function Menu () {

  return (
    <header className='mt-10 mb-20 flex justify-center items-center'>
      <div className="flex gap-80 justify-between">
        <div>
          <a href="/"><Logo text={'SUNTRACK'} /></a>
        </div>
        <div>
          <nav className='flex items-center justify-center gap-20 w-130 text-white'>
            <a href="/">Home</a>
            <a href="/suntrack">Sobre nós</a>
            <a href="/download">Download</a>
          </nav>
        </div>
        <div>
          <nav className='flex items-center gap-20 text-white'>
            <a href="/profile">Perfil</a>
            <a href="/help">Ajuda</a>
          </nav>
        </div>
      </div>
    </header>
  )
}

export function Footer () {
    return(
        <footer className="bg-gray-800 text-white mt-40">
            <p className="text-center pt-10">2025 Equipe SunTrack - Todos os direitos reservados.</p>
            <div className="flex flex-row justify-center items-center gap-100 mt-10 mr-10 ml-10">
                <div className="grid mb-15">
                    <a className="text-center" href="#">
                        <img src={chatIcon} alt="" />
                        <p className="">Tire sua dúvida e fale conosco</p>
                    </a>
                </div>
                <div className="grid mb-15">
                    <p className="text-1g font-bold">Sobre a SunTrack</p>
                    <nav className="grid mt-5 underline">
                        <a href="#">Quem somos?</a><br/>
                        <a href="#">Segurança digital</a>
                    </nav>
                </div>
                <div className="grid mb-15">
                    <p className="text-1g font-bold">Perguntas</p>
                    <nav className="grid mt-5 underline">
                        <a href="#">Politica de privacidade</a>
                        <a href="#">Termo de uso</a>
                    </nav>
                </div>
            </div>
        </footer>
    )
}