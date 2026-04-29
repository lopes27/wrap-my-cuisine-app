export const STATUS_CONFIG = {
  not_started: {
    label: 'Não iniciado',
    color: 'bg-gray-100 text-gray-600',
    dot: 'bg-gray-400',
  },
  in_progress: {
    label: 'Em andamento',
    color: 'bg-amber-100 text-amber-700',
    dot: 'bg-amber-500',
  },
  done: {
    label: 'Finalizado',
    color: 'bg-green-100 text-green-700',
    dot: 'bg-green-500',
  },
}

export function formatDate(iso) {
  if (!iso) return '—'
  const d = new Date(iso)
  return d.toLocaleDateString('fr-CA', { day: '2-digit', month: '2-digit', year: 'numeric' })
}

export function formatDateTime(iso) {
  if (!iso) return ''
  const d = new Date(iso)
  return d.toLocaleString('fr-CA', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}
