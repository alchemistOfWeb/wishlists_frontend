import client from "./client"

export const getTags = () =>
  client.get<string[]>("/wishlist/tags")

export const createTag = (name: string) =>
  client.post("/wishlist/tag", {
    name,
  })