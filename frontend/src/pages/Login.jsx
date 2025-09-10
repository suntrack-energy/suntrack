import Control from '../components/Control.jsx'
import { Menu, Footer } from '../partials/Partials.jsx'
import { PrimaryBtn, SecondaryBtn, GoogleBtn } from '../components/CustomBtn.jsx'

import { useState } from 'react'
import { useAuth } from '../contexts/useAuth.jsx'

const Login = () => {

    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const { login_user } = useAuth()

    const handleLogin = () => {
        login_user(username, password)
    }

    return(
        <div>
            <Menu />
            <section className='mt-20 ml-100 mr-100 grid justify-center items-center'>
                <div className='background1 grid justify-center content-center w-150 p-15 rounded-md shadow-md'>
                    <h1 className='title text-center mb-5'>Login</h1>
                    <Control set={setUsername} value={username} label={'Nome de usuário'} type={'text'} placeholder={'Seu nome de usuário...'} />
                    <Control set={setPassword} value={password} label={'Senha'} type={'password'} placeholder={'Sua senha...'} />
                    <a className='underline mt-2 text-white' href="#">Esqueceu a senha?</a>
                    <div className='grid justify-center items-center text-center mt-10 gap-2'>
                        <PrimaryBtn onClick={handleLogin}>Entrar</PrimaryBtn>
                        <GoogleBtn />
                        <SecondaryBtn to='/register'>Criar conta</SecondaryBtn>
                    </div>
                    <a className='underline mt-10 text-center text-white' href="#">Help</a>
                </div>
            </section>
            <Footer />
        </div>
        
    )
}

export default Login