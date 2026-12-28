import { createBrowserRouter, Outlet } from "react-router";
import RootLayout from "./components/layouts/RootLayout";
import CourseDetail from "./pages/Course";
import NotFound from "./pages/NotFound";
import Home from "./pages/Home";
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
        element: <CourseDetail />,
      },
      {
        path: "/*",
        element: <NotFound />,
        handle: { hideFooter: true, hideHeader: true },
      },
    ],
  },
]);

export default router;
