import axios from 'axios'
import { useEffect, useState } from 'react'
import { MdDelete, MdModeEdit } from "react-icons/md"
import { PiCheckFatFill } from "react-icons/pi"
import EditComponent from './EditComponent'
 import toast from "react-hot-toast"


const backendUrl = import.meta.env.VITE_BACKEND_URL 

export type Todo = {
  id: number
  title: string
  completed: boolean
}

type Props = {
  user: {
    id: number
    name: string
    email: string
  } | null
}

function TodoPage({ user }: Props) {
  const [title, setTitle] = useState("")
  const [titleId, setTitleId] = useState<number | null>(null)
  const [loadingCheckId, setLoadingCheckId] = useState<number | null>(null)
  const [loadingDeleteId, setLoadingDeleteId] = useState<number | null>(null)
  const [loading, setLoading] = useState(false)
   const [showEdit, setShowEdit] = useState(false)
  const [todos, setTodos] = useState<Todo[]>([])

  const token = localStorage.getItem("token")

  const handleSetTodo = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTitle(e.target.value)
  }

  // ✅ ADD TODO
  const handleAdd = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (!title.trim()) return

    try {
      setLoading(true)

     const res = await axios.post(
  `${backendUrl}/api/todo`,
  { title },
  {
    headers: {
      Authorization: `Bearer ${token}`
    }
  }
)

const newTodo = res.data
setTodos((prev) => [newTodo, ...prev])
setTitle("")
  
 toast.success("Todo added successfully")
    } catch (error: any) {
      console.log(error.response?.data || error.message)
    } finally {
      setLoading(false)
    }
  }

  // ✅ FETCH TODOS
  const getMyTodos = async () => {
    if (!user?.id) return

    try {
      const response = await axios.get(
        `${backendUrl}/api/usertodos/${user.id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      // ✅ Handle different backend formats
      const data = response.data.todos || response.data

      setTodos(data)

    } catch (error: any) {
      console.log(error.response?.data || error.message)
    }
  }

  useEffect(() => {
    if (user) {
      getMyTodos()
    }
  }, [user])

  const handleEdit = (id: number)=>{
     setShowEdit(true)
      setTitleId(id)
     }

     const handleCheck = async(id:number, current: boolean) =>{
            setLoadingCheckId(id)
            const res = await axios.put(`${backendUrl}/api/usertodos/updatecompleted/${id}`,
                    { completed: !current},
                   {
                     headers: {
                       Authorization: `Bearer ${token}`
                     }
                   }
                 )

             setTodos((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, completed: !current } : t
      )
    )
            setLoadingCheckId(null)
      }

 const handleDelete = async(id: number)=>{
       try {
        setLoadingDeleteId(id)
        const res = await axios.delete(`${backendUrl}/api/usertodos/delete/${id}`,{
                     headers: {
                       Authorization: `Bearer ${token}`
                     }
                   })
                   setTodos((prev) => prev.filter((t) => t.id !== id))
                   setLoadingDeleteId(null)
          toast.success(res.data.message)
       } catch (error) {
        console.log(error)
       }

 }

 return (
<div className="bg-blue-500 min-h-screen pt-4 pb-8 relative">

  {/* Header */}
  <h1 className="font-extrabold text-3xl md:text-4xl text-white text-center mb-2">
    My Todo List
  </h1>

  <p className="text-center text-white mb-4 text-sm md:text-base">
    {user && `Welcome ${user.name}`}
  </p>

  {/* Input */}
  <div className="w-[95%] md:w-[50%] mx-auto flex">
    <form
      className="flex flex-col sm:flex-row gap-2 h-full w-full"
      onSubmit={handleAdd}
    >
      <input
        className="pl-3 text-lg rounded-md md:flex-1 focus:outline-none bg-white h-[50px] md:h-[50px]"
        type="text"
        placeholder="Write your to do"
        value={title}
        onChange={handleSetTodo}
      />

      <button
        className="bg-blue-900 text-white h-[45px] px-5 rounded-md font-bold"
        type="submit"
      >
        {loading ? "Adding..." : "Add"}
      </button>
    </form>
  </div>

  {/* TODOS */}
  <div className="w-[95%] md:w-[50%] mx-auto mt-5">

    {/* MOBILE VIEW */}
 <div className="mt-5 space-y-3 md:hidden">
  {todos.length > 0 ? (
    todos.map((t, index) => (
      <div
        key={t.id}
        className="bg-white rounded-lg shadow p-3 w-full"
      >
        {/* Top row */}
        <div className="flex justify-between items-start gap-2">
          <span className="text-sm font-bold text-blue-700">
            #{index + 1}
          </span>

          <div className="flex gap-3 text-lg">
            {/* Check */}
            {loadingCheckId === t.id ? (
              <span className="text-gray-400">...</span>
            ) : (
              <PiCheckFatFill
                onClick={() => handleCheck(t.id, t.completed)}
                className={`cursor-pointer ${
                  t.completed
                    ? "text-red-600"
                    : "text-gray-400"
                }`}
              />
            )}

            {/* Edit */}
            <MdModeEdit
              className="cursor-pointer text-blue-600"
              onClick={() => handleEdit(t.id)}
            />

            {/* Delete */}
            {loadingDeleteId === t.id ? (
              <span className="text-gray-400">...</span>
            ) : (
              <MdDelete
                className="cursor-pointer text-red-600"
                onClick={() => handleDelete(t.id)}
              />
            )}
          </div>
        </div>

        {/* Title */}
        <p
          className={`mt-2 text-sm break-words leading-relaxed ${
            t.completed
              ? "line-through text-gray-400"
              : "text-gray-800"
          }`}
        >
          {t.title}
        </p>
      </div>
    ))
  ) : (
    <p className="text-center text-white mt-4">
      No todos yet
    </p>
  )}
</div>

    {/* DESKTOP VIEW */}
    <div className="hidden md:block">
      <table className="w-full border border-gray-300">
        <thead>
          <tr className="text-white flex bg-blue-900">
            <th className="flex-[2] p-2">#</th>
            <th className="flex-[80] p-2">Todo</th>
            <th className="flex-[2] p-2">
              <PiCheckFatFill />
            </th>
            <th className="flex-[2] p-2">
              <MdModeEdit />
            </th>
            <th className="flex-[2] p-2">
              <MdDelete />
            </th>
          </tr>
        </thead>

        <tbody>
          {todos.map((t, index) => (
            <tr key={t.id} className="flex bg-white text-center">
              <td className="p-2 border flex-[2]">
                {index + 1}
              </td>

              <td
                className={`p-2 border flex-[80] ${
                  t.completed
                    ? "line-through text-gray-400"
                    : ""
                }`}
              >
                {t.title}
              </td>

              <td className="p-2 border flex-[2]">
                {
                  loadingCheckId === t.id ? <span>....</span> : <PiCheckFatFill
                  onClick={() =>
                    handleCheck(t.id, t.completed)
                  }
                  className={`cursor-pointer ${t.completed ? "text-red-600" : ""}`}
                />
                }
              </td>

              <td className="p-2 border flex-[2]">
                <MdModeEdit
                  className="cursor-pointer"
                  onClick={() => handleEdit(t.id)}
                />
              </td>

              <td className="p-2 border flex-[2]">
               {
                loadingDeleteId === t.id ? <span>....</span> :  <MdDelete
                  className="cursor-pointer"
                  onClick={() => handleDelete(t.id)}
                />
               }
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>

  {/* Edit Modal */}
  {showEdit && (
    <EditComponent
      setTodos={setTodos}
      setShowEdit={setShowEdit}
      titleId={titleId}
      user={user}
    />
  )}
</div>
)
}

export default TodoPage