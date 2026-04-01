import { useEffect, useState } from "react"
import { Link } from "react-router-dom"

import { searchUsers } from "../api/users"
import { getFriends, unfollowUser } from "../api/friends"

import type { User } from "../types/user"
import type { UserSearch } from "../api/users"

import { ROUTES } from "../constants/routes"

const FriendsPage = () => {
  const [friends, setFriends] = useState<User[]>([])
  const [query, setQuery] = useState("")
  const [users, setUsers] = useState<UserSearch[]>([])

  const loadFriends = async () => {
    const res = await getFriends()
    setFriends(res.data)
  }

  useEffect(() => {
    loadFriends()
  }, [])

  const handleSearch = async (value: string) => {
    setQuery(value)

    if (!value) {
      setUsers([])
      return
    }

    const res = await searchUsers(value)
    setUsers(res.data)
  }

  const handleRemove = async (id: number) => {
    await unfollowUser(id)
    loadFriends()
  }

  return (
    <div className="container mt-4">

      {/* My Friends */}

      <h2 className="mb-3">My Friends</h2>

      <div className="list-group mb-5">
        {friends.map((friend) => (
          <div
            key={friend.id}
            className="list-group-item d-flex justify-content-between align-items-center"
          >
            <Link
              to={`${ROUTES.USER_PROFILE}/${friend.id}`}
            >
              {friend.username}
            </Link>

            <button
              className="btn btn-sm btn-danger"
              onClick={() =>
                handleRemove(friend.id)
              }
            >
              Remove
            </button>
          </div>
        ))}

        {friends.length === 0 && (
          <div className="text-muted">
            No friends yet
          </div>
        )}
      </div>

      {/* Search */}

      <h2 className="mb-3">Find Friends</h2>

      <input
        className="form-control mb-3"
        placeholder="Search username"
        value={query}
        onChange={(e) =>
          handleSearch(e.target.value)
        }
      />

      <div className="list-group">
        {users.map((user) => (
          <Link
            key={user.id}
            to={`${ROUTES.USER_PROFILE}/${user.id}`}
            className="list-group-item"
          >
            {user.username}
          </Link>
        ))}
      </div>

    </div>
  )
}

export default FriendsPage