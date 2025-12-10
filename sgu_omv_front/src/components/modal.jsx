import { useState, useEffect } from 'react'
import { FaTimes, FaSave } from 'react-icons/fa'
const env = import.meta.env
const API_HOST = env.VITE_API_HOST
const API_PORT = env.VITE_API_PORT
const API_BASE = env.VITE_API_BASE
const API_PROTOCOL = env.VITE_API_PROTOCOL

const Modal = ({ user, onClose, onSave }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
  })

  useEffect(() => {
    if (user) {
      setFormData({
        fullName: user.fullName || '',
        email: user.email || '',
        phone: user.phone || '',
      })
    }
  }, [user])

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    const url = user
      ? `${API_PROTOCOL}://${API_HOST}:${API_PORT}${API_BASE}/users/`
      : `${API_PROTOCOL}://${API_HOST}:${API_PORT}${API_BASE}/users/`

    const method = user ? 'PUT' : 'POST'

    const body = user ? { ...formData, id: user.id } : formData

    try {
      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(body),
      })

      if (response.ok) {
        onSave()
      }
    } catch (error) {
      console.error('Error saving user:', error)
    }
  }

  return (
    <div className='fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4'>
      <div className='bg-zinc-900 rounded-2xl shadow-2xl w-full max-w-md border border-zinc-800 transform transition-all'>
        <div className='bg-zinc-800 p-6 rounded-t-2xl border-b border-zinc-700'>
          <div className='flex justify-between items-center'>
            <h2 className='text-2xl font-bold text-white'>
              {user ? 'Editar Usuario' : 'Agregar Usuario'}
            </h2>
            <button
              onClick={onClose}
              className='text-gray-400 hover:text-white transition-colors p-2 hover:bg-zinc-700 rounded-lg'
            >
              <FaTimes className='text-xl' />
            </button>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className='p-6 space-y-5'
        >
          <div>
            <label className='block text-gray-300 font-semibold mb-2 text-sm'>
              Nombre Completo
            </label>
            <input
              type='text'
              name='fullName'
              value={formData.fullName}
              onChange={handleChange}
              className='w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-violet-600 focus:border-transparent transition-all'
              placeholder='Ingresa el nombre completo'
              required
            />
          </div>

          <div>
            <label className='block text-gray-300 font-semibold mb-2 text-sm'>
              Correo Electrónico
            </label>
            <input
              type='email'
              name='email'
              value={formData.email}
              onChange={handleChange}
              className='w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-violet-600 focus:border-transparent transition-all'
              placeholder='correo@ejemplo.com'
              required
            />
          </div>

          <div>
            <label className='block text-gray-300 font-semibold mb-2 text-sm'>
              Teléfono
            </label>
            <input
              type='tel'
              name='phone'
              value={formData.phone}
              onChange={handleChange}
              className='w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-violet-600 focus:border-transparent transition-all'
              placeholder='123-456-7890'
              required
            />
          </div>

          <div className='flex gap-3 pt-4'>
            <button
              type='button'
              onClick={onClose}
              className='flex-1 px-6 py-3 bg-zinc-800 hover:bg-zinc-700 text-white font-semibold rounded-xl transition-all duration-200 border border-zinc-700'
            >
              Cancelar
            </button>
            <button
              type='submit'
              className='flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-violet-600 hover:bg-violet-700 text-white font-semibold rounded-xl transition-all duration-200 shadow-lg hover:shadow-violet-500/30'
            >
              <FaSave />
              Guardar
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default Modal
