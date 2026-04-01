import client from "./client"

import type {
  AuthResponse,
  SignInDto,
  SignUpDto,
} from "../types/auth"

export const signIn = (data: SignInDto) => {
  const form = new URLSearchParams()
  form.append("username", data.username)
  form.append("password", data.password)

  return client.post<AuthResponse>(
    "/auth/sign-in",
    form,
    {
      headers: {
        "Content-Type":
          "application/x-www-form-urlencoded",
      },
    }
  )
}

export const signUp = (data: SignUpDto) => 
  client.post<AuthResponse>(
    "/auth/sign-up",
    data,
    {
      headers: {
        "Content-Type": "application/json",
      },
    }
  )


export const signOut = () =>
  client.post("/auth/sign-out")