import { createBrowserRouter, Outlet } from "react-router";
import RootLayout from "./components/layouts/RootLayout";

import Home from "./pages/Home";
import CourseDetails from "./pages/Course";
import NotFound from "./pages/NotFound";
import PrivateRoute from "./components/PrivateRoute";

import Users from "./pages/dashboard/Users";
import Products from "./pages/dashboard/Products";
import Comments from "./pages/dashboard/Comments";

const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "courses/:courseId",
        element: <CourseDetails />,
      },
      {
        path: "/*", // /swr -> "/" , "/swr"
        element: <NotFound />,
        handle: { hideFooter: true },
      },
    ],
  },

  {
    path: "/dashboard",
    element: <PrivateRoute />,
    children: [
      {
        index: true,
        element: <Users />,
      },
      {
        path: "products",
        element: <Products />,
      },
      {
        path: "comments",
        element: <Comments />,
      },
    ],
  },
]);

export default router;
