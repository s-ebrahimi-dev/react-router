import { createBrowserRouter } from "react-router";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Register from "./pages/Register";




const router = createBrowserRouter([
    {
        path: "/home",
        element:<Home/>
    },
    {
        path: "/about",
        element:<About/>
    },
    {
        path: "/contact",
        element:<Contact/>
    },
    {
        path: "/register",
        element:<Register/>
    },
    {

    },
    {

    },
])

export default router