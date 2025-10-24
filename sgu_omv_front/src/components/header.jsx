import { FaUserPlus } from 'react-icons/fa'

const Header = ({ onAddUser }) => {
  return (
    <div className="bg-zinc-900/80 backdrop-blur-sm rounded-xl shadow-2xl p-6 mb-8 border border-zinc-800">
      <div className="flex justify-between items-center">
        <h1 className="text-4xl font-bold text-white tracking-tight">
          Usuarios
        </h1>
        <button
          onClick={onAddUser}
          className="flex items-center gap-2 bg-violet-600 hover:bg-violet-700 text-white font-semibold px-6 py-3 rounded-xl transition-all duration-200 shadow-lg hover:shadow-violet-500/30 transform hover:scale-[1.02]"
        >
          <FaUserPlus className="text-xl" />
          Agregar Usuario
        </button>
      </div>
    </div>
  )
}

export default Header
