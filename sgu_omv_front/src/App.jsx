import Header from './components/header'
import Table from './components/table'
import Modal from './components/modal'
import { useState, useEffect } from 'react'

function App() {
  const [users, setUsers] = useState([])
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedUser, setSelectedUser] = useState(null)

  const fetchUsers = async () => {
    try {
      const response = await fetch('http://localhost:8082/api/users/')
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
        await fetch(`http://localhost:8082/api/users/${id}`, {
          method: 'DELETE',
        })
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
    <div className="min-h-screen bg-black">
      <div className="container mx-auto px-4 py-8">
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
