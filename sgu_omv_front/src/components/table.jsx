import { FaEdit, FaTrash } from 'react-icons/fa'

const Table = ({ users, onEdit, onDelete }) => {
  return (
    <div className="bg-zinc-900/80 backdrop-blur-sm rounded-xl shadow-2xl overflow-hidden border border-zinc-800">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-zinc-800/50">
            <tr>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300 uppercase tracking-wider">
                Nombre
              </th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300 uppercase tracking-wider">
                Correo
              </th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300 uppercase tracking-wider">
                Teléfono
              </th>
              <th className="px-6 py-4 text-center text-sm font-semibold text-gray-300 uppercase tracking-wider">
                Acciones
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800">
            {users.length === 0 ? (
              <tr>
                <td colSpan="4" className="px-6 py-8 text-center text-gray-500">
                  No hay usuarios registrados
                </td>
              </tr>
            ) : (
              users.map((user) => (
                <tr
                  key={user.id}
                  className="hover:bg-zinc-800/50 transition-colors duration-150"
                >
                  <td className="px-6 py-4 text-white font-medium">
                    {user.fullName}
                  </td>
                  <td className="px-6 py-4 text-gray-400">{user.email}</td>
                  <td className="px-6 py-4 text-gray-400">{user.phone}</td>
                  <td className="px-6 py-4">
                    <div className="flex justify-center gap-3">
                      <button
                        onClick={() => onEdit(user)}
                        className="p-2.5 bg-violet-600 hover:bg-violet-700 text-white rounded-lg transition-all duration-200 shadow-md hover:shadow-violet-500/30 transform hover:scale-105"
                        title="Editar"
                      >
                        <FaEdit className="text-base" />
                      </button>
                      <button
                        onClick={() => onDelete(user.id)}
                        className="p-2.5 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-all duration-200 shadow-md hover:shadow-red-500/30 transform hover:scale-105"
                        title="Eliminar"
                      >
                        <FaTrash className="text-base" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Table
