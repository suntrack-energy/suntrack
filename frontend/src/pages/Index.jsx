import itemHome1 from '../assets/items/Item-home.png'
import { Menu, Footer } from '../partials/Partials.jsx'

const Index = () => {
    return(
        <>
            <Menu />
            <section className='grid justify-center'>
                <div className='mt-20 flex flex-row justify-between'>
                    <div>
                        <h1 className='title2 w-190'>Controle inteligente para inversores GoodWe</h1>
                        <p className='text-1g text-gray-400 w-110'>Gerencie e monitore inverosres solares de forma simples pelo seu smartphone.</p>
                        <div className='flex gap-5 mt-5 items-center'>
                            <a className='text-center text-white background3 p-5 w-50 rounded-full' href="#">Baixar app</a>
                            <a className='text-center text-gray-400 border-2 border-gray-400 rounded-full p-5 w-50' href="#">Saiba mais</a>
                        </div>
                    </div>
                    <div>
                        <img width={700} src={itemHome1} alt="" />
                    </div>
                </div>
            </section>

            <section>
                <div className='mt-40 flex flex-row gap-10 justify-center'>
                    <div>
                        <h1 className='title2 w-190'>Controle inteligente para inversores GoodWe</h1>
                        <p className='text-1g text-gray-400 w-110'>Gerencie e monitore inverosres solares de forma simples pelo seu smartphone.</p>
                        <div className='flex gap-5 mt-5 items-center'>
                            <a className='text-center text-white background3 p-5 w-50 rounded-full' href="#">Baixar app</a>
                            <a className='text-center text-gray-400 border-2 border-gray-400 rounded-full p-5 w-50' href="#">Saiba mais</a>
                        </div>
                    </div>
                    <div>
                        <img width={700} src={itemHome1} alt="" />
                    </div>
                </div>
            </section>

            <section>
                <div className='mt-40 flex flex-row gap-10 justify-center'>
                    <div>
                        <h1 className='title2 w-190'>Controle inteligente para inversores GoodWe</h1>
                        <p className='text-1g text-gray-400 w-110'>Gerencie e monitore inverosres solares de forma simples pelo seu smartphone.</p>
                        <div className='flex gap-5 mt-5 items-center'>
                            <a className='text-center text-white background3 p-5 w-50 rounded-full' href="#">Baixar app</a>
                            <a className='text-center text-gray-400 border-2 border-gray-400 rounded-full p-5 w-50' href="#">Saiba mais</a>
                        </div>
                    </div>
                    <div>
                        <img width={700} src={itemHome1} alt="" />
                    </div>
                </div>
            </section>

            <Footer />
        </>
    )
}

export default Index