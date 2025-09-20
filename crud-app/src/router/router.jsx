import { createBrowserRouter } from "react-router"; // ok if using v7+
import MainLayout from "../layout/MainLayout";
import Signup from "../pages/Signup/Signup";
import Login from "../pages/Login/Login";
import About from "../pages/About/About";
import Home from "../components/Home/Home";
import AllUsers from "../pages/AllUsers/AllUsers";
import UserDetails from "../pages/UserDetails/UserDetails";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: "signup", element: <Signup /> },
      { path: "login", element: <Login /> },
      { path: "about", element: <About /> },
      { path: "/users", Component: AllUsers },
      { path: "/users/:id", Component: UserDetails },
    ],
  },
]);
