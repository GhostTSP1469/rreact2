import { useState } from 'react'
import { Eye, Pencil, Plus, Trash2 } from 'lucide-react'
import { useUsers } from '../../context/useUsers.js'
import { Button } from '../ui/button.jsx'
import { Input } from '../ui/input.jsx'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select.jsx'
import {
  ConfirmDialog,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from '../ui/dialog.jsx'

const emptyForm = {
  name: '',
  email: '',
  location: '',
  status: 'Active',
}

export default function UserList({ compact = false }) {
  const { users, addUser, editUser, deleteUser } = useUsers()
  const [form, setForm] = useState(emptyForm)
  const [formOpen, setFormOpen] = useState(false)
  const [editingUser, setEditingUser] = useState(null)
  const [infoUser, setInfoUser] = useState(null)
  const [userToDelete, setUserToDelete] = useState(null)

  const isEditing = Boolean(editingUser)
  const activeCount = users.filter((user) => user.status === 'Active').length

  function changeField(event) {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  function closeForm() {
    setForm(emptyForm)
    setEditingUser(null)
    setFormOpen(false)
  }

  function submitForm(event) {
    event.preventDefault()

    const userData = {
      ...form,
      name: form.name.trim(),
      email: form.email.trim(),
      location: form.location.trim(),
    }

    if (!userData.name || !userData.email) {
      return
    }

    if (isEditing) {
      editUser({ ...userData, id: editingUser.id })
    } else {
      addUser(userData)
    }

    closeForm()
  }

  function openAdd() {
    setForm(emptyForm)
    setEditingUser(null)
    setFormOpen(true)
  }

  function startEdit(user) {
    setForm({
      name: user.name,
      email: user.email,
      location: user.location,
      status: user.status,
    })
    setEditingUser(user)
    setFormOpen(true)
  }

  function confirmDelete() {
    if (!userToDelete) {
      return
    }

    deleteUser(userToDelete.id)
    setUserToDelete(null)

    if (editingUser?.id === userToDelete.id) {
      closeForm()
    }
  }

  return (
    <section className={`user-section ${compact ? 'user-section-compact' : ''}`} id="users">
      <div className="user-heading">
        <div>
          <h2>User Management</h2>
          <p>Add, edit, view info and delete users. Saved in local storage.</p>
        </div>
        <div className="user-heading-actions">
          <div className="user-summary">
            <strong>{users.length}</strong>
            <span>Total users</span>
            <strong>{activeCount}</strong>
            <span>Active users</span>
          </div>
          <Button onClick={openAdd} type="button">
            <Plus size={17} />
            Add user
          </Button>
        </div>
      </div>

      <div className="user-layout">
        <div className="users-table">
          {users.map((user) => (
            <article className="user-card" key={user.id}>
              <div className="user-avatar">{user.name.slice(0, 1)}</div>
              <div>
                <h3>{user.name}</h3>
                <p>{user.email}</p>
              </div>
              <span className={`status ${user.status.toLowerCase()}`}>{user.status}</span>
              <p>{user.location}</p>
              <div className="user-actions">
                <button onClick={() => setInfoUser(user)} type="button" aria-label="Info">
                  <Eye size={17} />
                </button>
                <button onClick={() => startEdit(user)} type="button" aria-label="Edit">
                  <Pencil size={17} />
                </button>
                <button onClick={() => setUserToDelete(user)} type="button" aria-label="Delete">
                  <Trash2 size={17} />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {infoUser && (
        <div className="info-panel">
          <button onClick={() => setInfoUser(null)} type="button">Close</button>
          <h3>{infoUser.name}</h3>
          <p>Email: {infoUser.email}</p>
          <p>Location: {infoUser.location}</p>
          <p>Status: {infoUser.status}</p>
        </div>
      )}

      <Dialog
        open={formOpen}
        onOpenChange={(open) => {
          if (!open) {
            closeForm()
          } else {
            setFormOpen(true)
          }
        }}
      >
        <DialogContent>
          <DialogTitle>{isEditing ? 'Edit user' : 'Add user'}</DialogTitle>
          <DialogDescription>
            {isEditing ? 'Change user data.' : 'Create new user card.'}
          </DialogDescription>
          <form className="user-modal-form" onSubmit={submitForm}>
            <Input name="name" onChange={changeField} placeholder="Name" value={form.name} />
            <Input name="email" onChange={changeField} placeholder="Email" type="email" value={form.email} />
            <Input name="location" onChange={changeField} placeholder="Location" value={form.location} />
            <Select
              onValueChange={(value) => {
                setForm((current) => ({ ...current, status: value }))
              }}
              value={form.status}
            >
              <SelectTrigger>
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Active">Active</SelectItem>
                <SelectItem value="Pending">Pending</SelectItem>
                <SelectItem value="Blocked">Blocked</SelectItem>
              </SelectContent>
            </Select>
            <div className="form-actions">
              <Button type="submit">
                {isEditing ? 'Save' : 'Add'}
              </Button>
              <Button onClick={closeForm} type="button" variant="outline">
                Cancel
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      <ConfirmDialog
        onConfirm={confirmDelete}
        onOpenChange={(open) => !open && setUserToDelete(null)}
        open={Boolean(userToDelete)}
        user={userToDelete}
      />
    </section>
  )
}
