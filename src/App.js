import "./App.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Register from "./component/auth/register";
import Login from "./component/auth/login";
import Layout from "./layout";
import Todo from "./component/todo";
import { ThemeProvider } from "./component/context/themeContext";
import { AuthProvider } from "./component/context/authContext";

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: "/", element: <Todo /> },
      { path: "/register", element: <Register /> },
      { path: "/login", element: <Login /> },
    ],
  },
]);
function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <RouterProvider router={router} />
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
