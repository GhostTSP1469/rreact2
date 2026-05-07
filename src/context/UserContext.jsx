import { useEffect, useState } from 'react'
import { UserContext } from './userContextObject.js'

const storageKey = 'totc-users'

const defaultUsers = [
  {
    id: crypto.randomUUID(),
    name: 'Gloria Rose',
    email: 'gloria@example.com',
    location: 'New York',
    status: 'Active',
  },
  {
    id: crypto.randomUUID(),
    name: 'Adam Levin',
    email: 'adam@example.com',
    location: 'London',
    status: 'Pending',
  },
  {
    id: crypto.randomUUID(),
    name: 'Patricia Mendoza',
    email: 'patricia@example.com',
    location: 'Madrid',
    status: 'Blocked',
  },
]

function getInitialUsers() {
  const saved = localStorage.getItem(storageKey)

  if (!saved) {
    return defaultUsers
  }

  try {
    return JSON.parse(saved)
  } catch {
    return defaultUsers
  }
}

export function UserProvider({ children }) {
  const [users, setUsers] = useState(getInitialUsers)

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(users))
  }, [users])

  function addUser(user) {
    setUsers((currentUsers) => [
      { ...user, id: crypto.randomUUID() },
      ...currentUsers,
    ])
  }

  function editUser(updatedUser) {
    setUsers((currentUsers) =>
      currentUsers.map((user) =>
        user.id === updatedUser.id ? updatedUser : user,
      ),
    )
  }

  function deleteUser(userId) {
    setUsers((currentUsers) =>
      currentUsers.filter((user) => user.id !== userId),
    )
  }

  return (
    <UserContext.Provider value={{ users, addUser, editUser, deleteUser }}>
      {children}
    </UserContext.Provider>
  )
}
