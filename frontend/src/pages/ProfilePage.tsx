import { useEffect, useState } from "react"
import { getMe } from "../api/users"
import type { User } from "../types/user"

const ProfilePage = () => {
  const [user, setUser] = useState<User | null>(null)

  useEffect(() => {
    getMe().then((res) =>
      setUser(res.data)
    )
  }, [])

  return (
    <div>
      <h1>Profile</h1>

      {user && (
        <div>
          <p>{user.email}</p>
          <p>{user.username}</p>
        </div>
      )}
    </div>
  )
}

export default ProfilePage