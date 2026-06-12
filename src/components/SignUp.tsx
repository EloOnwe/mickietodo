import axios from "axios"
import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import toast from "react-hot-toast"


const backendUrl = import.meta.env.VITE_BACKEND_URL 
 
const SignUp = () => {
  const navigate = useNavigate()
   const [name, setName] = useState("")
   const [email, setEmail] = useState("")
   const [password, setPassword] = useState("")
    const [loading, setLoading] = useState(false)

   type Data = {
    name: string;
    email: string;
    password: string;
   }


    const handleSubmitRegister = async (e: React.SubmitEvent<HTMLFormElement>) =>{
        e.preventDefault()
      
        const value: Data = {
            name,
            email,
            password
        }

         try{
            setLoading(true)
         const response = await axios.post(`${backendUrl}/api/users/register`, value)
         console.log(response)
           toast.success(response.data.message)
           navigate("/login")
           setName("")
           setEmail("")
           setPassword("")
           setLoading(false)
         } catch(error){
           console.log(error)
           setLoading(false)
         }       
     }
  return (
    <div className="bg-blue-600 h-[100vh] pt-10 flex items-center justify-center">
       
       <div className="bg-blue-50 w-[90%] mx-auto md:w-[50%] rounded-md py-6">
         <h1 className="text-center text-blue-500 text-4xl font-bold  mb-4">
        Sign Up
      </h1>
      <div className="">
        <form className="w-full px-10 space-y-4" onSubmit={handleSubmitRegister}>
            {/* Name */}
             <div>
            <label htmlFor="name" className="flex flex-col text-lg font-medium">
              Name
              <input
                className="mt-1 p-2 bg-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                type="text"
                placeholder="Put your Name"
                id="name"
                name="name"
                onChange={(e)=>setName(e.target.value)}
              />
            </label>
          </div>

          {/* Email */}
          <div>
            <label htmlFor="email" className="flex flex-col text-lg font-medium">
              Email
              <input
                className="mt-1 p-2 bg-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                type="email"
                placeholder="Put your email"
                id="email"
                name="email"
                onChange={(e)=>setEmail(e.target.value)}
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
                name="password"
                onChange={(e)=>setPassword(e.target.value)}
              />
            </label>
          </div>
             <div className="flex justify-center">
              <button
              type="submit"
              disabled={loading}
              className="bg-blue-500 text-white w-[50%] py-2 rounded-sm text-xl font-bold cursor-pointer disabled:opacity-50"
            >
              {loading ? "Signing up..." : "Sign Up"}
            </button>
             </div>
        </form>
         <p className="text-center">Have an account: <Link to="/login" className="text-red-300 font-bold">Login</Link></p>
      </div>
       </div>
    </div>
  )
}

export default SignUp