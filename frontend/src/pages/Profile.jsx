import { Menu, Footer } from '../partials/Partials.jsx'
import { logout, get_me } from '../endpoints/Api.jsx'
import profileImage from '../assets/items/profile-picture.png'

import { useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'

const Profile = () => {
  const nav = useNavigate()
  const [me, setMe] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchMe = async () => {
      const data = await get_me()
      if (!data) {
        // não autenticado ou refresh falhou
        nav('/login')
        return
      }
      setMe(data)
      setLoading(false)
    }
    fetchMe() // <- CHAMAR a função
  }, [nav])

  const handleLogout = async () => {
    const success = await logout()
    if (success) nav('/login')
  }

  if (loading) {
    return (
      <>
        <Menu />
        <section className='flex justify-center p-10'>
          <p className='text3'>Carregando perfil…</p>
        </section>
        <Footer />
      </>
    )
  }

  const displayName =
    me?.full_name ||
    `${me?.first_name ?? ''} ${me?.last_name ?? ''}`.trim() ||
    me?.username

  return (
    <>
      <Menu />
      <section className='flex justify-center gap-100'>
        <div className='flex flex-col justify-center items-center'>
          <div className='flex flex-col w-100 gap-5'>
            <img className='rounded-full mb-5' src={profileImage} alt="Foto de perfil" />
            <h1 className='title3 text-center'>{displayName}</h1>
            <p className='text3 text-center'>{me?.email ?? '—'}</p>

            <a href="#" className='background1 p-5 rounded-md text-center text-white'>
              Editar perfil
            </a>
          </div>

          <div className='mt-20'>
            <h1 className='title text-center mb-10'>Informações pessoais</h1>
            <div className='grid gap-5'>
              <p className='text1'>
                Nome de usuário:{' '}
                <span className='text-gray-500'>{displayName}</span>
              </p>
              <p className='text1'>
                Plano:{' '}
                <span className='text-gray-500'>Gratuito · Residencial</span>
              </p>
              <a className='text-white underline' href="#">Ver mais</a>
              <button onClick={handleLogout} className='bg-red-600 text-white p-5 rounded-md text-center'>
                logout
              </button>
            </div>
          </div>
        </div>

        <div className='flex flex-col gap-10 justify-center'>
          <div className='flex flex-col w-100 gap-2 p-5 rounded-md background1 w-150'>
            <h1 className='title'>Aprimorar plano</h1>
            <p className='text3'>Aprimore o seu plano aqui mesmo</p>
            <a href="#" className='background2 p-5 rounded-md text-center text-white'>
              Aprimorar plano
            </a>
          </div>

          <div className='flex flex-col w-100 gap-2 p-5 rounded-md background1 w-150'>
            <h1 className='title'>Aprimorar plano</h1>
            <p className='text3'>Aprimore o seu plano aqui mesmo</p>
            <a href="#" className='background2 p-5 rounded-md text-center text-white'>
              Aprimorar plano
            </a>
          </div>
        </div>
      </section>
      <Footer />
    </>
  )
}

export default Profile
