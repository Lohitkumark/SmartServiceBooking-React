import { Navigate, Outlet} from "react-router-dom"
import { useAppSelector } from "../app/hooks"
import type { UserRole } from "../features/auth/authslice"

interface ProtectedRouteProps {
    allowedRoles? : UserRole[];
}

const ProtectedRoute = ({allowedRoles} : ProtectedRouteProps) => {
    const { isAuthenticated, user } = useAppSelector((state) => state.auth)

    if(!isAuthenticated) {
        return <Navigate to="/login" replace/>
    }

      // Check user role
  if (allowedRoles && (!user || !allowedRoles.includes(user.role))) {
    return <Navigate to="/unauthorized" replace />;
  }

  return <Outlet />;
}