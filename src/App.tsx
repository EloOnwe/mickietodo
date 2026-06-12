import Login from "./components/Login";
import SignUp from "./components/SignUp";
import TodoPage from "./components/TodoPage";
import { Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { useEffect, useState } from "react";
import { jwtDecode } from "jwt-decode";

type User = {
  id: string;
  name: string;
  email: string;
} | null;

type JwtPayload = {
  exp: number;
};

export const isTokenExpired = (token: string): boolean => {
  try {
    const decoded = jwtDecode<JwtPayload>(token);

    if (!decoded.exp) return true;

    return decoded.exp * 1000 < Date.now();
  } catch {
    return true;
  }
};

function App() {
  const [user, setUser] = useState<User>(() => {
    const storedUser = localStorage.getItem("user");
    return storedUser ? JSON.parse(storedUser) : null;
  });

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token || isTokenExpired(token)) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      setUser(null);
    }
  }, []);

  return (
    <>
      <Toaster />

      <Routes>
        <Route
          path="/"
          element={
            user ? (
              <TodoPage user={user} />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />

        <Route
          path="/login"
          element={
            user ? (
              <Navigate to="/" replace />
            ) : (
              <Login setUser={setUser} />
            )
          }
        />

        <Route
          path="/signup"
          element={
            user ? (
              <Navigate to="/" replace />
            ) : (
              <SignUp />
            )
          }
        />

        <Route
          path="*"
          element={
            <Navigate to={user ? "/" : "/login"} replace />
          }
        />
      </Routes>
    </>
  );
}

export default App;