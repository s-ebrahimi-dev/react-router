import { useEffect, useState } from "react";
import { Outlet, useNavigate } from "react-router";

const PrivateRoute = () => {
  const [isLogin, setIsLogin] = useState(false);
  const navigate = useNavigate();

  // Validation
  // Auth
  // Permission
  // ....

  useEffect(() => {
    if (!isLogin) {
      navigate("/");
    }
  }, []);

  return <Outlet />;
};

export default PrivateRoute;
