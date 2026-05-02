import { useState } from 'react'
import { Search, Plus, UtensilsCrossed } from 'lucide-react'
import { useApartments } from './hooks/useApartments'
import Dashboard from './components/Dashboard'
import ApartmentCard from './components/ApartmentCard'
import ApartmentDetail from './components/ApartmentDetail'
import ApartmentForm from './components/ApartmentForm'

export default function App() {
  const {
    apartments,
    loading,
    addApartment,
    updateApartment,
    deleteApartment,
    addObservation,
    deleteObservation,
    addPhoto,
    deletePhoto,
  } = useApartments()

  const [selectedId, setSelectedId] = useState(null)
  const [addOpen, setAddOpen] = useState(false)
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('all')

  const selected = apartments.find(a => a.id === selectedId)

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
          <p className="text-sm text-gray-400">Carregando...</p>
        </div>
      </div>
    )
  }

  if (selected) {
    return (
      <ApartmentDetail
        apartment={selected}
        onBack={() => setSelectedId(null)}
        onUpdate={updateApartment}
        onDelete={deleteApartment}
        onAddObservation={addObservation}
        onDeleteObservation={deleteObservation}
        onAddPhoto={addPhoto}
        onDeletePhoto={deletePhoto}
      />
    )
  }

  const filtered = apartments.filter(apt => {
    const matchesSearch =
      !search ||
      apt.unitNumber.toLowerCase().includes(search.toLowerCase()) ||
      (apt.poNumber && apt.poNumber.toLowerCase().includes(search.toLowerCase()))
    const matchesFilter =
      filter === 'all' ||
      apt.status === filter
    return matchesSearch && matchesFilter
  })

  function handleAdd(data) {
    const id = addApartment(data)
    setAddOpen(false)
    setSelectedId(id)
  }

  const filterOptions = [
    { key: 'all', label: 'Todos' },
    { key: 'not_started', label: 'Não iniciado' },
    { key: 'in_progress', label: 'Em andamento' },
    { key: 'done', label: 'Finalizado' },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-100 px-4 pt-6 pb-4">
        <div className="max-w-lg mx-auto">
          <div className="flex items-center gap-2 mb-5">
            <div className="bg-blue-600 text-white rounded-xl p-2">
              <UtensilsCrossed size={20} />
            </div>
            <div>
              <h1 className="text-base font-bold text-gray-900 leading-tight">Wrap Ma Cuisine</h1>
              <p className="text-xs text-gray-400">Suivi des appartements</p>
            </div>
          </div>

          <Dashboard apartments={apartments} />

          <div className="mt-4 relative">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Buscar por apt ou PO..."
              className="w-full pl-9 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-50"
            />
          </div>

          <div className="flex gap-2 mt-3 overflow-x-auto pb-1 scrollbar-none">
            {filterOptions.map(opt => (
              <button
                key={opt.key}
                type="button"
                onClick={() => setFilter(opt.key)}
                className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                  filter === opt.key
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Lista */}
      <div className="px-4 py-4 max-w-lg mx-auto">
        {filtered.length === 0 ? (
          <div className="text-center py-16">
            {apartments.length === 0 ? (
              <>
                <div className="text-5xl mb-3">🏗️</div>
                <p className="text-gray-500 font-medium">Nenhum apartamento ainda</p>
                <p className="text-sm text-gray-400 mt-1">Toque no botão abaixo para começar</p>
              </>
            ) : (
              <>
                <div className="text-4xl mb-3">🔍</div>
                <p className="text-gray-500 font-medium">Nenhum resultado encontrado</p>
              </>
            )}
          </div>
        ) : (
          <div className="space-y-3">
            {filtered.map(apt => (
              <ApartmentCard
                key={apt.id}
                apartment={apt}
                onClick={() => setSelectedId(apt.id)}
              />
            ))}
          </div>
        )}
      </div>

      {/* Botão adicionar */}
      <div className="fixed bottom-6 left-0 right-0 flex justify-center px-4 z-30">
        <button
          type="button"
          onClick={() => setAddOpen(true)}
          className="flex items-center gap-2 bg-blue-600 text-white rounded-full px-6 py-3.5 shadow-lg hover:bg-blue-700 active:scale-95 transition-all font-semibold text-sm"
        >
          <Plus size={20} />
          Adicionar apartamento
        </button>
      </div>

      <div className="h-24" />

      {addOpen && (
        <ApartmentForm
          onSave={handleAdd}
          onCancel={() => setAddOpen(false)}
        />
      )}
    </div>
  )
}
