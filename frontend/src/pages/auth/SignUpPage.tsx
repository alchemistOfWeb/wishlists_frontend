import { useState } from "react"
import { useNavigate, Link } from "react-router-dom"

import { useAuth } from "../../auth/AuthProvider"
import { ROUTES } from "../../constants/routes"

const SignUpPage = () => {
  const { register } = useAuth()
  const navigate = useNavigate()

  const [email, setEmail] = useState("")
  const [username, setUsername] =
    useState("")
  const [password, setPassword] =
    useState("")

  const handleSubmit = async (
    e: React.FormEvent
  ) => {
    e.preventDefault()

    try {
      await register({
        email,
        username,
        password,
      })

      navigate(ROUTES.DASHBOARD)
    } catch {
      alert("Registration error")
    }
  }

  return (
    <div className="container vh-100 d-flex align-items-center justify-content-center">
      <div
        className="card p-4 shadow"
        style={{ width: "400px" }}
      >
        <h3 className="mb-3 text-center">
          Зарегистрироваться
        </h3>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">
              Почта
            </label>

            <input
              type="email"
              className="form-control"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">
              Имя пользователя
            </label>

            <input
              className="form-control"
              value={username}
              onChange={(e) =>
                setUsername(
                  e.target.value
                )
              }
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">
              Пароль
            </label>

            <input
              type="password"
              className="form-control"
              value={password}
              onChange={(e) =>
                setPassword(
                  e.target.value
                )
              }
              required
            />
          </div>

          <button
            className="btn btn-primary w-100"
            type="submit"
          >
            Зарегистрироваться
          </button>
        </form>

        <div className="mt-3 text-center">
          <Link to={ROUTES.LOGIN}>
            Уже есть аккаунт? Войти
          </Link>
        </div>
      </div>
    </div>
  )
}

export default SignUpPage