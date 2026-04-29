import { CalendarDays, Hash } from 'lucide-react'
import StatusBadge from './StatusBadge'
import { formatDate } from '../utils/status'

export default function ApartmentCard({ apartment, onClick }) {
  const photoCount = (apartment.photosBefore?.length ?? 0) + (apartment.photosDuring?.length ?? 0)
  const obsCount = apartment.observations?.length ?? 0

  return (
    <button
      type="button"
      onClick={onClick}
      className="w-full text-left bg-white rounded-2xl p-4 shadow-sm border border-gray-100 hover:shadow-md hover:border-blue-100 transition-all active:scale-[0.98]"
    >
      <div className="flex items-start justify-between gap-2 mb-3">
        <div>
          <p className="text-base font-bold text-gray-900 leading-tight">{apartment.unitNumber}</p>
          {apartment.poNumber && (
            <p className="text-xs text-gray-400 mt-0.5 font-medium">{apartment.poNumber}</p>
          )}
        </div>
        <StatusBadge status={apartment.status} />
      </div>

      {apartment.deliveryDate && (
        <div className="flex items-center gap-1.5 text-xs text-gray-500 mb-3">
          <CalendarDays size={13} />
          <span>Livraison: {formatDate(apartment.deliveryDate)}</span>
        </div>
      )}

      {(photoCount > 0 || obsCount > 0) && (
        <div className="flex items-center gap-3 pt-2 border-t border-gray-50">
          {photoCount > 0 && (
            <span className="text-xs text-gray-400">
              {photoCount} foto{photoCount !== 1 ? 's' : ''}
            </span>
          )}
          {obsCount > 0 && (
            <span className="text-xs text-gray-400">
              {obsCount} observaç{obsCount !== 1 ? 'ões' : 'ão'}
            </span>
          )}
        </div>
      )}
    </button>
  )
}
