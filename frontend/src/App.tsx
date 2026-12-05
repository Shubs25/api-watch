import { useState } from 'react'
import Sidebar from './components/Sidebar'
import Header from './components/Header'
import Dashboard from './pages/Dashboard'
import AddEndpointModal, {
  type NewEndpoint,
} from './components/AddEndpointModal'
import { createEndpoint } from './services/endpointService'
import { Toaster, toast } from 'sonner';

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [refreshTrigger, setRefreshTrigger] = useState(0)

  async function handleAddEndpoint(endpoint: NewEndpoint) {
    console.log(endpoint);
    const result = await createEndpoint(endpoint)

    console.log('Endpoint created:', result)
    setIsModalOpen(false)
    setRefreshTrigger(previous => previous + 1)
  }

  return (
    <div className="min-h-screen w-full bg-slate-950 flex">
      <Toaster 
        position="bottom-center" 
        theme="dark" 
        richColors 
        toastOptions={{
          style: {
            background: '#162032', // Matches your elevated slate-navy rows/cards
            color: '#F1F5F9',      // Crisp off-white text
            border: '1px solid #283548', // Subtle cool slate border
            boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.6)',
            borderRadius: '8px',
          },
        }}
      />
      {/* <Sidebar /> */}

      <main className="flex-1 min-w-0 min-h-screen">
        <Header onAddEndpoint={() => setIsModalOpen(true)} />

        <Dashboard refreshTrigger={refreshTrigger} />
      </main>

      {isModalOpen && (
        <AddEndpointModal
          onClose={() => setIsModalOpen(false)}
          onSubmit={handleAddEndpoint}
        />
      )}
    </div>
  )
}

export default App