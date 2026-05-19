import Sidebar from './Sidebar'

function App() {
  return (
    <div className="flex h-screen bg-gray-950 text-white">
      
      <Sidebar />

      {/* Main content */}
      <div className="flex-1 p-8">
        <h2 className="text-2xl font-bold mb-2">Dashboard</h2>
        <p className="text-gray-400">Your renewal pipeline will appear here.</p>
      </div>

    </div>
  )
}

export default App