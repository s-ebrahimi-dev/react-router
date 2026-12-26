import { createBrowserRouter, Outlet } from "react-router";
import NotFound from "./pages/NotFound"
const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <div>
        Home Page
        <br />
        <Outlet />
        <div>Footer</div>
      </div>
    ),
    children: [
      {
        index: true,
        element: <div>Index Page (Courses List)</div>,
      },
      {
        path: "courses/:courseId",
        element: <div>Course Detail Page</div>,
      },
      {
        path: "/*",
        element: <NotFound/>,
      },

    ],
  },
]);

export default router;
