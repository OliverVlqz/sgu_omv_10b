import Header from './components/header'
import Table from './components/table'
import Modal from './components/modal'
import { useState, useEffect } from 'react'
const env = import.meta.env
function App() {
  const [users, setUsers] = useState([])
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedUser, setSelectedUser] = useState(null)

  const fetchUsers = async () => {
    try {
      const response = await fetch(
        `${env.VITE_API_PROTOCOL}://${env.VITE_API_HOST}:${env.VITE_API_PORT}${env.VITE_API_BASE}/users/`
      )
      const data = await response.json()
      setUsers(data.data || [])
    } catch (error) {
      console.error('Error fetching users:', error)
    }
  }

  useEffect(() => {
    fetchUsers()
  }, [])

  const handleAddUser = () => {
    setSelectedUser(null)
    setIsModalOpen(true)
  }

  const handleEditUser = (user) => {
    setSelectedUser(user)
    setIsModalOpen(true)
  }

  const handleDeleteUser = async (id) => {
    if (window.confirm('¿Estás seguro de eliminar este usuario?')) {
      try {
        await fetch(
          `${env.VITE_API_PROTOCOL}://${env.VITE_API_HOST}:${env.VITE_API_PORT}${env.VITE_API_BASE}/users/${id}`,
          {
            method: 'DELETE',
          }
        )
        fetchUsers()
      } catch (error) {
        console.error('Error deleting user:', error)
      }
    }
  }

  const handleSaveUser = () => {
    setIsModalOpen(false)
    fetchUsers()
  }

  return (
    <div className='min-h-screen bg-black'>
      <div className='container mx-auto px-4 py-8'>
        <Header onAddUser={handleAddUser} />
        <Table
          users={users}
          onEdit={handleEditUser}
          onDelete={handleDeleteUser}
        />
        {isModalOpen && (
          <Modal
            user={selectedUser}
            onClose={() => setIsModalOpen(false)}
            onSave={handleSaveUser}
          />
        )}
      </div>
    </div>
  )
}

export default App
