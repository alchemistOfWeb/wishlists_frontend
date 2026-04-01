import client from "./client"
import type { User } from "../types/user"

export const getFriends = () =>
  client.get<User[]>("/friends")

export const followUser = (userId: number) =>
  client.post(`/friends/follow/${userId}`)

export const unfollowUser = (userId: number) =>
  client.delete(`/friends/unfollow/${userId}`)