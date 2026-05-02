import { useState, useEffect } from 'react'
import { loadApartments, saveApartment, removeApartment } from '../utils/storage'

const LEGACY_KEY = 'wrap-ma-cuisine-apartments'

export function useApartments() {
  const [apartments, setApartments] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function init() {
      try {
        let data = await loadApartments()

        // Migrate data from old localStorage storage if IndexedDB is empty
        if (data.length === 0) {
          const legacy = localStorage.getItem(LEGACY_KEY)
          if (legacy) {
            try {
              const parsed = JSON.parse(legacy)
              if (parsed.length > 0) {
                await Promise.all(parsed.map(apt => saveApartment(apt)))
                data = parsed
                localStorage.removeItem(LEGACY_KEY)
              }
            } catch {
              // Migration failed — start fresh
            }
          }
        }

        setApartments(data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)))
      } catch (err) {
        console.error('Erro ao carregar dados:', err)
      } finally {
        setLoading(false)
      }
    }

    init()
  }, [])

  function persist(apt) {
    saveApartment(apt).catch(err => console.error('Erro ao salvar:', err))
  }

  function addApartment(data) {
    const apt = {
      id: crypto.randomUUID(),
      unitNumber: data.unitNumber,
      poNumber: data.poNumber,
      deliveryDate: data.deliveryDate,
      status: 'not_started',
      initialNotes: '',
      observations: [],
      photosBefore: [],
      photosDuring: [],
      createdAt: new Date().toISOString(),
    }
    setApartments(prev => [apt, ...prev])
    persist(apt)
    return apt.id
  }

  function updateApartment(id, updates) {
    setApartments(prev =>
      prev.map(apt => {
        if (apt.id !== id) return apt
        const updated = { ...apt, ...updates }
        persist(updated)
        return updated
      })
    )
  }

  function deleteApartment(id) {
    setApartments(prev => prev.filter(apt => apt.id !== id))
    removeApartment(id).catch(err => console.error('Erro ao excluir:', err))
  }

  function addObservation(id, text) {
    const obs = {
      id: crypto.randomUUID(),
      text,
      createdAt: new Date().toISOString(),
    }
    setApartments(prev =>
      prev.map(apt => {
        if (apt.id !== id) return apt
        const updated = { ...apt, observations: [...apt.observations, obs] }
        persist(updated)
        return updated
      })
    )
  }

  function deleteObservation(aptId, obsId) {
    setApartments(prev =>
      prev.map(apt => {
        if (apt.id !== aptId) return apt
        const updated = { ...apt, observations: apt.observations.filter(o => o.id !== obsId) }
        persist(updated)
        return updated
      })
    )
  }

  function addPhoto(aptId, field, dataUrl) {
    const photo = {
      id: crypto.randomUUID(),
      dataUrl,
      createdAt: new Date().toISOString(),
    }
    setApartments(prev =>
      prev.map(apt => {
        if (apt.id !== aptId) return apt
        const updated = { ...apt, [field]: [...apt[field], photo] }
        persist(updated)
        return updated
      })
    )
  }

  function deletePhoto(aptId, field, photoId) {
    setApartments(prev =>
      prev.map(apt => {
        if (apt.id !== aptId) return apt
        const updated = { ...apt, [field]: apt[field].filter(p => p.id !== photoId) }
        persist(updated)
        return updated
      })
    )
  }

  return {
    apartments,
    loading,
    addApartment,
    updateApartment,
    deleteApartment,
    addObservation,
    deleteObservation,
    addPhoto,
    deletePhoto,
  }
}
