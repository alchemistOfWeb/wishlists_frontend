import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { useAuth } from "../../auth/AuthProvider"
import { ROUTES } from "../../constants/routes"

const SignInPage = () => {
  const { login } = useAuth()
  const navigate = useNavigate()

  const [username, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    await login({
      username,
      password,
    })

    navigate(ROUTES.DASHBOARD)
  }

  return (
    <form onSubmit={handleSubmit}>
      <h1>Sign In</h1>

      <input
        value={username}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email"
      />

      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Password"
      />

      <button type="submit">
        Sign In
      </button>
    </form>
  )
}

export default SignInPage