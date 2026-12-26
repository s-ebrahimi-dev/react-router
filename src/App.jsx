import { RouterProvider } from "react-router";
import Navbar from "./components/Navbar/Navbar";
import router from "./routes";

const App = () => {
  return (
    <>
      
      <RouterProvider router={router} />
    </>
  );
};

export default App;
