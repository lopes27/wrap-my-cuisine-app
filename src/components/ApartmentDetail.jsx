import { useState, useEffect, useRef } from 'react'
import {
  ArrowLeft, Pencil, Trash2, Plus, Clock, ChevronDown
} from 'lucide-react'
import StatusBadge from './StatusBadge'
import PhotoUpload from './PhotoUpload'
import ApartmentForm from './ApartmentForm'
import { STATUS_CONFIG, formatDate, formatDateTime } from '../utils/status'

export default function ApartmentDetail({
  apartment,
  onBack,
  onUpdate,
  onDelete,
  onAddObservation,
  onDeleteObservation,
  onAddPhoto,
  onDeletePhoto,
}) {
  const [editOpen, setEditOpen] = useState(false)
  const [confirmDelete, setConfirmDelete] = useState(false)
  const [newObs, setNewObs] = useState('')
  const [statusOpen, setStatusOpen] = useState(false)
  const [localNotes, setLocalNotes] = useState(apartment.initialNotes ?? '')

  const statusRef = useRef(null)

  // Reset local notes when switching to a different apartment
  useEffect(() => {
    setLocalNotes(apartment.initialNotes ?? '')
  }, [apartment.id])

  // Close status dropdown on outside click
  useEffect(() => {
    if (!statusOpen) return
    function handleClickOutside(e) {
      if (statusRef.current && !statusRef.current.contains(e.target)) {
        setStatusOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [statusOpen])

  function handleSaveEdit(data) {
    onUpdate(apartment.id, data)
    setEditOpen(false)
  }

  function handleDelete() {
    onDelete(apartment.id)
    onBack()
  }

  function handleAddObs() {
    if (!newObs.trim()) return
    onAddObservation(apartment.id, newObs.trim())
    setNewObs('')
  }

  function handleStatusChange(status) {
    onUpdate(apartment.id, { status })
    setStatusOpen(false)
  }

  function handleNotesBlur() {
    if (localNotes !== apartment.initialNotes) {
      onUpdate(apartment.id, { initialNotes: localNotes })
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-white border-b border-gray-100 px-4 py-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            className="text-gray-500 hover:text-gray-800 p-1 -ml-1"
          >
            <ArrowLeft size={22} />
          </button>
          <div className="flex-1 min-w-0">
            <h1 className="text-base font-bold text-gray-900 truncate">{apartment.unitNumber}</h1>
            {apartment.poNumber && (
              <p className="text-xs text-gray-400 truncate">{apartment.poNumber}</p>
            )}
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setEditOpen(true)}
              className="text-gray-400 hover:text-blue-600 p-1.5 rounded-lg hover:bg-blue-50 transition-colors"
            >
              <Pencil size={18} />
            </button>
            <button
              type="button"
              onClick={() => setConfirmDelete(true)}
              className="text-gray-400 hover:text-red-500 p-1.5 rounded-lg hover:bg-red-50 transition-colors"
            >
              <Trash2 size={18} />
            </button>
          </div>
        </div>
      </div>

      <div className="px-4 py-5 space-y-5 max-w-lg mx-auto">

        {/* Info principal */}
        <section className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
          <h2 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Informações</h2>
          <div className="space-y-3">
            {apartment.deliveryDate && (
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-500">Entrega</span>
                <span className="text-sm font-semibold text-gray-900">{formatDate(apartment.deliveryDate)}</span>
              </div>
            )}
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-500">Status</span>
              <div className="relative" ref={statusRef}>
                <button
                  type="button"
                  onClick={() => setStatusOpen(v => !v)}
                  className="flex items-center gap-1"
                >
                  <StatusBadge status={apartment.status} />
                  <ChevronDown size={14} className={`text-gray-400 transition-transform ${statusOpen ? 'rotate-180' : ''}`} />
                </button>
                {statusOpen && (
                  <div className="absolute right-0 top-full mt-1 bg-white rounded-xl shadow-lg border border-gray-100 z-20 overflow-hidden min-w-[160px]">
                    {Object.entries(STATUS_CONFIG).map(([key, cfg]) => (
                      <button
                        key={key}
                        type="button"
                        onClick={() => handleStatusChange(key)}
                        className={`w-full text-left px-4 py-2.5 text-sm hover:bg-gray-50 flex items-center gap-2 ${apartment.status === key ? 'font-semibold' : ''}`}
                      >
                        <span className={`w-2 h-2 rounded-full ${cfg.dot}`} />
                        {cfg.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Fotos antes */}
        <section className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
          <h2 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Fotos antes</h2>
          <PhotoUpload
            photos={apartment.photosBefore}
            onAdd={dataUrl => onAddPhoto(apartment.id, 'photosBefore', dataUrl)}
            onDelete={photoId => onDeletePhoto(apartment.id, 'photosBefore', photoId)}
            label="Tirar fotos antes do trabalho"
          />
        </section>

        {/* Anotações iniciais */}
        <section className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
          <h2 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Anotações iniciais</h2>
          <textarea
            value={localNotes}
            onChange={e => setLocalNotes(e.target.value)}
            onBlur={handleNotesBlur}
            placeholder="O que você viu ao chegar no apartamento..."
            rows={4}
            className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
          />
        </section>

        {/* Observações durante o trabalho */}
        <section className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
          <h2 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">
            Observações durante o trabalho
          </h2>

          {apartment.observations?.length > 0 && (
            <div className="space-y-2 mb-3">
              {apartment.observations.map(obs => (
                <div key={obs.id} className="bg-gray-50 rounded-xl p-3">
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-sm text-gray-800 flex-1">{obs.text}</p>
                    <button
                      type="button"
                      onClick={() => onDeleteObservation(apartment.id, obs.id)}
                      className="text-gray-300 hover:text-red-400 transition-colors mt-0.5 shrink-0"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                  <div className="flex items-center gap-1 mt-1.5 text-xs text-gray-400">
                    <Clock size={11} />
                    {formatDateTime(obs.createdAt)}
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="flex gap-2">
            <textarea
              value={newObs}
              onChange={e => setNewObs(e.target.value)}
              placeholder="Nova observação..."
              rows={2}
              className="flex-1 border border-gray-200 rounded-xl px-3 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
              onKeyDown={e => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault()
                  handleAddObs()
                }
              }}
            />
            <button
              type="button"
              onClick={handleAddObs}
              disabled={!newObs.trim()}
              className="self-end bg-blue-600 text-white rounded-xl p-2.5 hover:bg-blue-700 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <Plus size={20} />
            </button>
          </div>
        </section>

        {/* Fotos durante/depois */}
        <section className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
          <h2 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Fotos durante / depois</h2>
          <PhotoUpload
            photos={apartment.photosDuring}
            onAdd={dataUrl => onAddPhoto(apartment.id, 'photosDuring', dataUrl)}
            onDelete={photoId => onDeletePhoto(apartment.id, 'photosDuring', photoId)}
            label="Registrar progresso ou resultado final"
          />
        </section>

        <div className="h-8" />
      </div>

      {editOpen && (
        <ApartmentForm
          initial={apartment}
          onSave={handleSaveEdit}
          onCancel={() => setEditOpen(false)}
        />
      )}

      {confirmDelete && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="bg-white w-full sm:max-w-sm rounded-t-3xl sm:rounded-3xl p-6 shadow-xl">
            <h2 className="text-lg font-bold text-gray-900 mb-2">Excluir apartamento?</h2>
            <p className="text-sm text-gray-500 mb-6">
              Todos os dados, fotos e observações de <strong>{apartment.unitNumber}</strong> serão perdidos.
            </p>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setConfirmDelete(false)}
                className="flex-1 py-3.5 rounded-xl border border-gray-200 text-gray-700 font-semibold text-sm hover:bg-gray-50 transition-colors"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={handleDelete}
                className="flex-1 py-3.5 rounded-xl bg-red-500 text-white font-semibold text-sm hover:bg-red-600 transition-colors"
              >
                Excluir
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
