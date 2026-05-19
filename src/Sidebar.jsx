function Sidebar() {
  return (
    <div className="w-64 bg-gray-900 border-r border-gray-800 flex flex-col p-4">
      <h1 className="text-xl font-bold text-white mb-8">Broker OS</h1>
      
      <nav className="flex flex-col gap-2">
        <button className="text-left px-3 py-2 rounded-lg bg-blue-600 text-white">
          Dashboard
        </button>
        <button className="text-left px-3 py-2 rounded-lg text-gray-400 hover:bg-gray-800">
          Accounts
        </button>
        <button className="text-left px-3 py-2 rounded-lg text-gray-400 hover:bg-gray-800">
          Renewal Brief
        </button>
        <button className="text-left px-3 py-2 rounded-lg text-gray-400 hover:bg-gray-800">
          Slip Intelligence
        </button>
      </nav>
    </div>
  )
}

export default Sidebar