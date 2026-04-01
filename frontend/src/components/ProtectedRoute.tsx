import { Navigate } from "react-router-dom"
import { useAuth } from "../auth/AuthProvider"
import { ROUTES } from "../constants/routes"

export const ProtectedRoute = ({
  children,
}: {
  children: JSX.Element
}) => {
  const { isAuthenticated } = useAuth()

  if (!isAuthenticated) {
    return <Navigate to={ROUTES.LOGIN} />
  }

  return children
}