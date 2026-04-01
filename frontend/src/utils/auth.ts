import { removeToken } from "./token"
import { ROUTES } from "../constants/routes"

export const logoutAndRedirect = () => {
  removeToken()
  window.location.href = ROUTES.LOGIN
}