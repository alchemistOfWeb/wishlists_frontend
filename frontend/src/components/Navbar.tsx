import { Link } from "react-router-dom"
import { ROUTES } from "../constants/routes"
import { useAuth } from "../auth/AuthProvider"

const Navbar = () => {
  const { logout } = useAuth()

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light px-3">
      <Link
        className="navbar-brand"
        to={ROUTES.WISHLISTS}
      >
        Wishlists
      </Link>

      <div className="navbar-nav">
        <Link
          className="nav-link"
          to={ROUTES.WISHLISTS}
        >
          Мои списки желаемого
        </Link>

        <Link
          className="nav-link"
          to={ROUTES.FRIENDS}
        >
          Друзья
        </Link>

        <Link
          className="nav-link"
          to={ROUTES.EVENTS}
        >
          События
        </Link>

        <Link
          className="nav-link"
          to={ROUTES.PROFILE}
        >
          Профиль
        </Link>
      </div>

      <button
        className="btn btn-outline-danger ms-auto"
        onClick={logout}
      >
        Выйти
      </button>
    </nav>
  )
}

export default Navbar