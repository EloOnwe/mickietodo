import Login from './components/Login'
import SignUp from './components/SignUp'
import TodoPage from './components/TodoPage'
import { Routes, Route , useNavigate} from "react-router-dom"
import { Toaster } from "react-hot-toast"
import { useEffect, useState } from 'react'
import { jwtDecode } from "jwt-decode"

type User = {
  id: number
  name: string
  email: string
}

 type JwtPayload = {
  exp: number
}

 const isTokenExpired = (token: string): boolean => {
  try {
    const decoded = jwtDecode<JwtPayload>(token)

    if (!decoded.exp) return true

    const currentTime = Date.now() / 1000 // convert to seconds

    return decoded.exp < currentTime
  } catch (error) {
    return true // invalid token
  }
}

const App = () => {
  const navigate = useNavigate()
  const [user, setUser] = useState<User | null>(null)
  useEffect(() => {
    const loggedUser = localStorage.getItem("user")
    if (loggedUser) {
      setUser(JSON.parse(loggedUser) as User)
    }
   },[])


  


   useEffect(() => {
  const token = localStorage.getItem("token")

  if (!token || isTokenExpired(token)) {
    navigate("/login")
  }
}, [])


  return (
    <>
      <Toaster />

      <Routes>
        {/* ✅ Pass user */}
        <Route path='/' element={<TodoPage user={user} />} />

        {/* ✅ Pass setUser */}
        <Route path='/login' element={<Login setUser={setUser}   />} />

        <Route path='/signup' element={<SignUp />} />
      </Routes>
    </>
  )
}

export default App