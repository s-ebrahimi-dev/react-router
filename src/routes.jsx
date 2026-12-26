import { createBrowserRouter } from "react-router";

import About from "./pages/About";
import Contact from "./pages/Contact";
import Register from "./pages/Register";

import NotFound from "./pages/NotFound";
import Dashboard from "./pages/Dashboard";

const router = createBrowserRouter([
  {
    path: "/dashboard",
    element: <Dashboard />,
    children: [
      {
        index: true,
        element: <div>this is home page</div>,
      },
      {
        path: "about",
        element: <About />,
      },
      {
        path: "contact",
        element: <Contact />,
      },
      {
        path: "register",
        element: <Register />,
      },
    ],
  },
  ,
  {
    path: "/*",
    element: <NotFound />,
  },
]);

export default router;
