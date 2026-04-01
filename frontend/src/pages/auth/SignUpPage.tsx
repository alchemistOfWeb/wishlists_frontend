import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { useAuth } from "../../auth/AuthProvider"
import { ROUTES } from "../../constants/routes"

const SignUpPage = () => {
  const { register } = useAuth()
  const navigate = useNavigate()

  const [email, setEmail] = useState("")
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    await register({
      email,
      username,
      password,
    })

    navigate(ROUTES.DASHBOARD)
  }

  return (
    <form onSubmit={handleSubmit}>
      <h1>Sign Up</h1>

      <input
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email"
      />

      <input
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        placeholder="Username"
      />

      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Password"
      />

      <button type="submit">
        Register
      </button>
    </form>
  )
}

export default SignUpPage