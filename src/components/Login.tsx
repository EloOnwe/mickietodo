import axios from "axios"
import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import toast from "react-hot-toast"

const backendUrl = import.meta.env.VITE_BACKEND_URL 

type User = {
  id: number
  name: string
  email: string
}

type Props = {
  setUser: React.Dispatch<React.SetStateAction<User | null>>
}

const Login = ({ setUser }: Props) => {
  const navigate = useNavigate()

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)

  const handleLoginSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (!email || !password) {
      toast.error("Please fill all fields")
      return
    }

    try {
      setLoading(true)

      const response = await axios.post(
        `${backendUrl}/api/login`,
        { email, password }
      )

      // ✅ success
      toast.success(response.data.message)

      setUser(response.data.user)

      // ✅ store correctly
      localStorage.setItem("token", response.data.token)
      localStorage.setItem("user", JSON.stringify(response.data.user))

      navigate("/")

    } catch (error: any) {
      console.log(error)

      toast.error(
        error?.response?.data?.message || "Login failed"
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="bg-blue-600 h-[100vh] pt-10 flex items-center justify-center">
      <div className="bg-blue-50 w-[90%] mx-auto md:w-[50%] rounded-md py-6">
        
        <h1 className="text-center text-blue-500 text-4xl font-bold mb-4">
          Login
        </h1>

        <form className="w-full px-10 space-y-4" onSubmit={handleLoginSubmit}>

          {/* Email */}
          <div>
            <label htmlFor="email" className="flex flex-col text-lg font-medium">
              Email
              <input
                className="mt-1 p-2 bg-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                type="email"
                placeholder="Put your email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </label>
          </div>

          {/* Password */}
          <div>
            <label htmlFor="password" className="flex flex-col text-lg font-medium">
              Password
              <input
                className="mt-1 p-2 bg-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                type="password"
                placeholder="Put your password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </label>
          </div>

          <div className="flex justify-center">
            <button
              type="submit"
              disabled={loading}
              className="bg-blue-500 text-white w-[50%] py-2 rounded-sm text-xl font-bold cursor-pointer disabled:opacity-50"
            >
              {loading ? "Logging in..." : "Login"}
            </button>
          </div>
        </form>

        <p className="text-center mt-4">
          Do not have an account:{" "}
          <Link to="/signup" className="text-red-400 font-bold">
            Register
          </Link>
        </p>
      </div>
    </div>
  )
}

export default Login