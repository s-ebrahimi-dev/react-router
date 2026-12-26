import { createBrowserRouter, Outlet } from "react-router";
import RootLayout from "./components/layouts/RootLayout";
import Course from "./pages/Course";
import NotFound from "./pages/NotFound";
import Home from "./pages/Home";
const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      {
        index: true,
        element: <Home/>,
      },
      {
        path: "courses/:courseId",
        element: <Course/>,
      },
      {
        path: "/*",
        element: <NotFound/>,
      },
    ],
  },
]);

export default router;
