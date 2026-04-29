import { useRef } from 'react'
import { Camera, X, ImagePlus } from 'lucide-react'

export default function PhotoUpload({ photos, onAdd, onDelete, label }) {
  const inputRef = useRef(null)

  function handleFiles(e) {
    const files = Array.from(e.target.files)
    files.forEach(file => {
      const reader = new FileReader()
      reader.onload = ev => onAdd(ev.target.result)
      reader.readAsDataURL(file)
    })
    e.target.value = ''
  }

  return (
    <div>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple
        capture="environment"
        className="hidden"
        onChange={handleFiles}
      />

      {photos.length === 0 ? (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="w-full flex flex-col items-center justify-center gap-2 border-2 border-dashed border-gray-200 rounded-2xl py-8 text-gray-400 hover:border-blue-300 hover:text-blue-400 transition-colors"
        >
          <Camera size={28} />
          <span className="text-sm font-medium">{label ?? 'Adicionar fotos'}</span>
        </button>
      ) : (
        <div>
          <div className="grid grid-cols-3 gap-2 mb-3">
            {photos.map(photo => (
              <div key={photo.id} className="relative aspect-square">
                <img
                  src={photo.dataUrl}
                  alt=""
                  className="w-full h-full object-cover rounded-xl"
                />
                <button
                  type="button"
                  onClick={() => onDelete(photo.id)}
                  className="absolute top-1 right-1 bg-black/60 text-white rounded-full p-0.5 hover:bg-black/80 transition-colors"
                >
                  <X size={14} />
                </button>
              </div>
            ))}
          </div>
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="flex items-center gap-2 text-sm text-blue-600 font-medium py-1"
          >
            <ImagePlus size={16} />
            Adicionar mais fotos
          </button>
        </div>
      )}
    </div>
  )
}
