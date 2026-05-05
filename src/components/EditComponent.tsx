import { useEffect, useState } from "react"
import type {Dispatch, SetStateAction} from "react"
 import toast from "react-hot-toast"
import axios from "axios"
import type {Todo} from "./TodoPage"


const backendUrl = import.meta.env.VITE_BACKEND_URL
 

type Props = {
  user: {
    id: number
    name: string
    email: string
  } | null
  titleId: number | null
   setShowEdit: Dispatch<SetStateAction<boolean>>
   setTodos: Dispatch<SetStateAction<Todo[]>> 
}

const EditComponent = ({ user, titleId , setShowEdit, setTodos}: Props) => {
  const [todo, setTodo] = useState("")
  const [loading, setLoading] = useState(false)
  const [loadingF, setLoadingF] = useState(false)

  const token = localStorage.getItem("token")

  // ✅ Fetch single todo
  const getSingleTodoById = async () => {
    if (!user?.id) return

    try {
      setLoadingF(true)
      const response = await axios.get(
        `${backendUrl}/api/todo/${titleId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      // safer access
      const data = response.data
      setTodo(data.title || data[0]?.title || "")
     setLoadingF(false)
    } catch (error: any) {
      console.log(error.response?.data || error.message)
    }
  }

  useEffect(() => {
    if (titleId) {
      getSingleTodoById()
    }
  }, [titleId])

  // ✅ UPDATE TODO
  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!todo.trim() || !titleId) return
    try {
      setLoading(true)

      const res = await axios.put(
        `${backendUrl}/api/usertodos/update/${titleId}`,
        { title: todo },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      // console.log(typeof res.data.todo.id)
       setTodos((prev) =>
      prev.map((t) =>
        t.id === titleId ? { ...t, title: todo } : t
      )
    )

        toast.success(res.data.message)
       setShowEdit(false)
  

    } catch (error: any) {
      console.log(error.response?.data || error.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="bg-white border w-[90%] ml-[5%] md:w-[50%] absolute top-[16%] text-center h-[20%] md:ml-[25%] rounded-md">
      <div className="flex gap-2 justify-center items-center h-full rounded-md">
        <form
          onSubmit={handleUpdate}
          className="bg-white border-0 shadow-emerald-100 w-full h-full flex flex-col justify-center rounded-md "
        >
          {
            loadingF ? "loading todo ..." : <input
            type="text"
            value={todo}
            onChange={(e) => setTodo(e.target.value)}
            className="text-center text-2xl md:text-xl py-2 focus:outline-0 focus:bg-gray-100 "
          />
          }

          <div className="flex justify-center gap-3 mt-2">
            <button
              type="button"
               className="bg-red-500 font-bold text-white w-[7rem] py-2 px-3"
               onClick={()=>setShowEdit(false)}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="bg-blue-500 w-[7rem] text-white font-bold px-3"
              disabled={loading}
            >
              {loading ? "Updating..." : "Update"}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default EditComponent