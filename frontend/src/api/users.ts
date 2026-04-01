import client from "./client"
import type { User } from "../types/user"

export const getMe = () =>
  client.get<User>("/users/me")

export interface UserSearch {
  id: number
  username: string
}

export const searchUsers = (username: string) =>
  client.get<UserSearch[]>("/users/search", {
    params: { username },
  })

export const getUser = (id: number) =>
  client.get<User>(`/users/${id}`)