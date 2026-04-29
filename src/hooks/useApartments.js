import { useState, useEffect } from 'react'

const STORAGE_KEY = 'wrap-ma-cuisine-apartments'

function loadFromStorage() {
  try {
    const data = localStorage.getItem(STORAGE_KEY)
    return data ? JSON.parse(data) : []
  } catch {
    return []
  }
}

function saveToStorage(apartments) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(apartments))
}

export function useApartments() {
  const [apartments, setApartments] = useState(loadFromStorage)

  useEffect(() => {
    saveToStorage(apartments)
  }, [apartments])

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
    return apt.id
  }

  function updateApartment(id, updates) {
    setApartments(prev =>
      prev.map(apt => apt.id === id ? { ...apt, ...updates } : apt)
    )
  }

  function deleteApartment(id) {
    setApartments(prev => prev.filter(apt => apt.id !== id))
  }

  function addObservation(id, text) {
    const obs = {
      id: crypto.randomUUID(),
      text,
      createdAt: new Date().toISOString(),
    }
    setApartments(prev =>
      prev.map(apt =>
        apt.id === id
          ? { ...apt, observations: [...apt.observations, obs] }
          : apt
      )
    )
  }

  function deleteObservation(aptId, obsId) {
    setApartments(prev =>
      prev.map(apt =>
        apt.id === aptId
          ? { ...apt, observations: apt.observations.filter(o => o.id !== obsId) }
          : apt
      )
    )
  }

  function addPhoto(aptId, field, dataUrl) {
    const photo = {
      id: crypto.randomUUID(),
      dataUrl,
      createdAt: new Date().toISOString(),
    }
    setApartments(prev =>
      prev.map(apt =>
        apt.id === aptId
          ? { ...apt, [field]: [...apt[field], photo] }
          : apt
      )
    )
  }

  function deletePhoto(aptId, field, photoId) {
    setApartments(prev =>
      prev.map(apt =>
        apt.id === aptId
          ? { ...apt, [field]: apt[field].filter(p => p.id !== photoId) }
          : apt
      )
    )
  }

  return {
    apartments,
    addApartment,
    updateApartment,
    deleteApartment,
    addObservation,
    deleteObservation,
    addPhoto,
    deletePhoto,
  }
}
