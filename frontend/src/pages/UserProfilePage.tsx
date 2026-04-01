import { useEffect, useState } from "react"
import { useParams, Link } from "react-router-dom"

import { followUser } from "../api/friends"
import { getFriendWishlists } from "../api/wishlist"
import { getUser } from "../api/users"

const UserProfilePage = () => {
  const { id } = useParams()

  const [user, setUser] = useState(null)
  const [wishlists, setWishlists] =
    useState([])

  const load = async () => {
    const userRes = await getUser(id)
    setUser(userRes.data)

    const wl =
      await getFriendWishlists(id)

    setWishlists(wl.data)
  }

  useEffect(() => {
    load()
  }, [id])

  return (
    <div className="container mt-4">
      <h2>{user?.username}</h2>

      <p>{user?.email}</p>

      <button
        className="btn btn-primary mb-3"
        onClick={() =>
          followUser(id)
        }
      >
        Add friend
      </button>

      <h4>Wishlists</h4>

      <div className="list-group">
        {wishlists.map((wl) => (
          <Link
            key={wl.id}
            to={`/friend-wishlist/${wl.id}`}
            className="list-group-item"
          >
            {wl.title}
          </Link>
        ))}
      </div>
    </div>
  )
}

export default UserProfilePage