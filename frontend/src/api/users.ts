import client from "./client"
import type { User } from "../types/user"

export const getMe = () =>
  client.get<User>("/users/me")