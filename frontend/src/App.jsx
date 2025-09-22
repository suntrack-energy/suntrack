import './App.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'
import Index from './pages/Index.jsx'
import Profile from './pages/Profile.jsx'
import AboutUs from './pages/AboutUs.jsx'
import Download from './pages/Download.jsx'
import Help from './pages/Help.jsx'

import PrivateRoute from './widgets/PrivateRoute.jsx'

import { AuthProvider } from './contexts/useAuth.jsx'

function App() {
  return (
    <Router>
      <AuthProvider>
        <Routes>
        <Route path='/' element={<PrivateRoute><Index /></PrivateRoute>} />
        <Route path='/help' element={<Help />} />
        <Route path='/login' element={<Login />} />
        <Route path='/register' element={<Register />} />
        <Route path='/profile' element={<PrivateRoute><Profile /></PrivateRoute>} />
        <Route path='/suntrack' element={<PrivateRoute><AboutUs /></PrivateRoute>} />
        <Route path='/download' element={<PrivateRoute><Download /></PrivateRoute>} />
      </Routes>
      </AuthProvider>
    </Router>
  )
}

export default App
