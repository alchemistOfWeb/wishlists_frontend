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
          My Wishlists
        </Link>

        <Link
          className="nav-link"
          to={ROUTES.FRIENDS}
        >
          Friends
        </Link>

        <Link
          className="nav-link"
          to={ROUTES.EVENTS}
        >
          Events
        </Link>

        <Link
          className="nav-link"
          to={ROUTES.PROFILE}
        >
          Profile
        </Link>
      </div>

      <button
        className="btn btn-outline-danger ms-auto"
        onClick={logout}
      >
        Logout
      </button>
    </nav>
  )
}

export default Navbar