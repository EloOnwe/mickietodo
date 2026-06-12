import axios from "axios";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const backendUrl = import.meta.env.VITE_BACKEND_URL;

type User = {
  id: string;
  name: string;
  email: string;
};

type Props = {
  setUser: React.Dispatch<React.SetStateAction<User | null>>;
};

const Login = ({ setUser }: Props) => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLoginSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    if (!email || !password) {
      toast.error("Please fill all fields");
      return;
    }

    try {
      setLoading(true);

      const { data } = await axios.post(
        `${backendUrl}/api/users/login`,
        {
          email,
          password,
        }
      );

    localStorage.setItem("token", data.token);
localStorage.setItem("user", JSON.stringify(data.user));

setUser(data.user);

toast.success("Login successful");

navigate("/", { replace: true });
    } catch (error: any) {
      console.error(error);

      toast.error(
        error?.response?.data?.message || "Login failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-blue-600 h-screen flex items-center justify-center">
      <div className="bg-blue-50 w-[90%] md:w-[50%] rounded-md py-6">
        <h1 className="text-center text-blue-500 text-4xl font-bold mb-4">
          Login
        </h1>

        <form
          className="w-full px-10 space-y-4"
          onSubmit={handleLoginSubmit}
        >
          <div>
            <label
              htmlFor="email"
              className="flex flex-col text-lg font-medium"
            >
              Email
              <input
                id="email"
                type="email"
                placeholder="Put your email"
                className="mt-1 p-2 bg-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </label>
          </div>

          <div>
            <label
              htmlFor="password"
              className="flex flex-col text-lg font-medium"
            >
              Password
              <input
                id="password"
                type="password"
                placeholder="Put your password"
                className="mt-1 p-2 bg-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </label>
          </div>

          <div className="flex justify-center">
            <button
              type="submit"
              disabled={loading}
              className="bg-blue-500 text-white w-[50%] py-2 rounded-sm text-xl font-bold disabled:opacity-50"
            >
              {loading ? "Logging in..." : "Login"}
            </button>
          </div>
        </form>

        <p className="text-center mt-4">
          Do not have an account?{" "}
          <Link to="/signup" className="text-red-400 font-bold">
            Register
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;