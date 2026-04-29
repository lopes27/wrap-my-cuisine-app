export default function Dashboard({ apartments }) {
  const total = apartments.length
  const inProgress = apartments.filter(a => a.status === 'in_progress').length
  const done = apartments.filter(a => a.status === 'done').length

  return (
    <div className="grid grid-cols-3 gap-3">
      <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 text-center">
        <p className="text-2xl font-bold text-gray-900">{total}</p>
        <p className="text-xs text-gray-400 mt-0.5 font-medium">Total</p>
      </div>
      <div className="bg-amber-50 rounded-2xl p-4 shadow-sm border border-amber-100 text-center">
        <p className="text-2xl font-bold text-amber-600">{inProgress}</p>
        <p className="text-xs text-amber-500 mt-0.5 font-medium">Em andamento</p>
      </div>
      <div className="bg-green-50 rounded-2xl p-4 shadow-sm border border-green-100 text-center">
        <p className="text-2xl font-bold text-green-600">{done}</p>
        <p className="text-xs text-green-500 mt-0.5 font-medium">Finalizados</p>
      </div>
    </div>
  )
}
