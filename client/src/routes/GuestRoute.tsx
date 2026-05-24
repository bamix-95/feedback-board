import { Navigate, Outlet } from "react-router-dom";
import useAuthStore from "../stores/auth.store";

interface GuestRouteProps {
  redirectTo?: string;
}

const GuestRoute = ({ redirectTo = "/" }: GuestRouteProps) => {
  const user = useAuthStore((state) => state.user);

  if (user) {
    return <Navigate to={redirectTo} replace />;
  }

  return <Outlet />;
};

export default GuestRoute;
