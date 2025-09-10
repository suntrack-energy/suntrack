import Control from '../components/Control.jsx'
import { Menu, Footer } from '../partials/Partials.jsx'
import { PrimaryBtn, SecondaryBtn, GoogleBtn } from '../components/CustomBtn.jsx'

import { useState } from 'react'
import { useAuth } from '../contexts/useAuth.jsx'

const Register = () => {

    const [username, setUsername] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [cPassword, setCPassword] = useState('')

    const { register_user } = useAuth()
    
    const handleRegister = () => {
        register_user(username, email, password, cPassword)
    }

    return(
        <div>
            <Menu />
            <section className='mt-20 ml-100 mr-100 grid justify-center items-center'>
                <div className='background1 grid justify-center content-center w-150 p-15 rounded-md shadow-md'>

                    <h1 className='title text-center mb-5'>Register</h1>
                    <Control set={setUsername} value={username} label={'Nome de usuário'} type={'text'} placeholder={'Ex: João Pedro'} />
                    <Control set={setEmail} value={email} label={'Email'} type={'email'} placeholder={'Ex: joao@email.com'} />
                    <Control set={setPassword} value={password} label={'Crie uma senha'} type={'password'} placeholder={'Crie uma senha forte'} />
                    <Control set={setCPassword} value={cPassword} label={'Confirme a senha'} type={'password'} placeholder={'Confirme sua senha'} />
                    <div className='grid justify-center items-center text-center mt-10 gap-2'>
                        <PrimaryBtn onClick={handleRegister}>Criar conta</PrimaryBtn>
                        <GoogleBtn />
                        <SecondaryBtn to='/login'>Já tem conta?</SecondaryBtn>
                    </div>
                    <a className='underline mt-10 text-center text-white' href="#">Ajuda</a>
                </div>
            </section>
            <Footer />
        </div>
    )
}

export default Register