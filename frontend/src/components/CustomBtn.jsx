import googleIcon from '../assets/icons/google-icon.svg'

const AUTH_BASE = import.meta.env.VITE_AUTH_BASE || 'https://suntrack-api.onrender.com/'

export function PrimaryBtn({ onClick, children, className = '' }) {
    return(
        <button
            onClick={onClick}
            className={`p-2 text-white background3 w-125 h-15 rounded-md ${className}`}
            type='button'
        >
            {children}
        </button>
    )
}

export function SecondaryBtn({ to, children, className = '' }) {
    return (
    <a
      href={to}
      className={`flex justify-center items-center p-2 w-125 h-15 text-white border-1 border1 rounded-md ${className}`}
    >
      {children}
    </a>
  )
}

export function GoogleBtn({ process = 'login', className = '' }) {
  const url = new URL('/accounts/google/login/', AUTH_BASE)
  url.searchParams.set('process', process)

  return (
    <a
      href={url.toString()}
      className={`flex gap-5 bg-white justify-center items-center w-125 h-15 p-2 border-1 border-gray-200 rounded-md ${className}`}
    >
      <img width={24} src={googleIcon} alt="Google" />
      <span className="text-gray-600 font-light">Login com o Google</span>
    </a>
  )
  
}