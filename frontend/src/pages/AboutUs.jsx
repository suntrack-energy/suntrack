import { Menu, Footer } from '../partials/Partials.jsx'

const AboutUs = () => {
    const githubAnny = 'https://github.com/AnnyElly'
    const githubArthur = 'https://github.com/ArthurReisBS'
    const githubLeonardo = 'https://github.com/Leonardo2106'

    const githubSunTrack = 'https://github.com/suntrack-energy'

    return(
        <>
            <Menu />
                <div className='mt-30 flex flex-col justify-center items-center'>
                    <h1 className='title2 mb-30'>SUNTRACK</h1>

                    <h2 className='subtitle2'>Quem somos</h2>
                    <article className='mt-10'>
                        <p className='w-220 text-white'>
                            Nós somos uma equipe composta por três alunos de <b>Ciência da Computação</b> da <b>FIAP</b>: <a className='underline' target='_blank' href={githubAnny}>Anny Elly</a>, <a className='underline'  target='_blank' href={githubArthur}>Arthur Reis</a> e <a className='underline' target='_blank' href={githubLeonardo}>Leonardo Piassa</a>.
                            Temos o objetivo de manter sua residência ou empresa mais inteligente e eficiente.E é por
                            isso que criamos a <b>SunTrack</b>. Um aplicativo que se conecta a um <b>inversor GoodWe </b>
                            para monitorar sua propriedade e até mesmo automatizá-la. O projeto ainda está em fase inicial,
                            sendo possível apenas visualizar uma pequena parte do nosso potencial. Saiba mais em: <a className='underline' target='_blank' href={githubSunTrack}>suntrack-energy</a>
                        </p>
                    </article>
                </div>
            <Footer />
        </>
    )
}

export default AboutUs