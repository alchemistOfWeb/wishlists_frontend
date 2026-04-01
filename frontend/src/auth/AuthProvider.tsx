import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react"

import { signIn, signOut, signUp } from "../api/auth"
import { setToken, removeToken, getToken } from "../utils/token"
import type { SignInDto, SignUpDto } from "../types/auth"
import client from "../api/client"

interface AuthContextType {
  isAuthenticated: boolean
  loading: boolean
  login: (data: SignInDto) => Promise<void>
  register: (data: SignUpDto) => Promise<void>
  logout: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | null>(null)

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const initAuth = async () => {
      const token = getToken()

      if (!token) {
        setLoading(false)
        return
      }

      try {
        await client.get("/users/me")
        setIsAuthenticated(true)
      } catch {
        removeToken()
      } finally {
        setLoading(false)
      }
    }

    initAuth()
  }, [])

  const login = async (data: SignInDto) => {
    const response = await signIn(data)
    setToken(response.data.access_token)
    setIsAuthenticated(true)
  }

  const register = async (data: SignUpDto) => {
    const response = await signUp(data)
    setToken(response.data.access_token)
    setIsAuthenticated(true)
  }

  const logout = async () => {
    await signOut()
    removeToken()
    setIsAuthenticated(false)
  }

  if (loading) {
    return null
  }

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        loading,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)

  if (!context) {
    throw new Error("useAuth must be used within AuthProvider")
  }

  return context
}