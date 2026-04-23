'use client'

import { Clock, Download, Trash2 } from 'lucide-react'

export interface GenerationHistoryItem {
  id: string
  type: 'photo' | 'text'
  input: string
  modelUrl: string
  thumbnailUrl?: string
  createdAt: Date
}

interface GenerationHistoryProps {
  items: GenerationHistoryItem[]
  onSelect: (item: GenerationHistoryItem) => void
  onDelete: (id: string) => void
}

export default function GenerationHistory({
  items,
  onSelect,
  onDelete
}: GenerationHistoryProps) {
  if (items.length === 0) {
    return (
      <div className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-6">
        <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
          <Clock className="w-5 h-5" />
          Histórico
        </h3>
        <p className="text-gray-500 text-center py-8">
          Nenhuma geração ainda
        </p>
      </div>
    )
  }

  return (
    <div className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-6">
      <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
        <Clock className="w-5 h-5" />
        Histórico ({items.length})
      </h3>

      <div className="space-y-3 max-h-96 overflow-y-auto">
        {items.map((item) => (
          <div
            key={item.id}
            className="bg-black/30 rounded-lg p-3 hover:bg-black/40 transition-colors cursor-pointer group"
            onClick={() => onSelect(item)}
          >
            <div className="flex items-center gap-3">
              {item.thumbnailUrl && (
                <div className="w-16 h-16 rounded bg-black/50 overflow-hidden flex-shrink-0">
                  <img
                    src={item.thumbnailUrl}
                    alt="Thumbnail"
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              <div className="flex-1 min-w-0">
                <p className="text-white text-sm font-medium truncate">
                  {item.type === 'photo' ? 'Imagem' : 'Texto'}
                </p>
                <p className="text-gray-400 text-xs truncate">
                  {typeof item.input === 'string'
                    ? item.input
                    : 'Imagem enviada'}
                </p>
                <p className="text-gray-500 text-xs mt-1">
                  {new Date(item.createdAt).toLocaleString('pt-BR')}
                </p>
              </div>

              <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    window.open(item.modelUrl, '_blank')
                  }}
                  className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                  title="Baixar"
                >
                  <Download className="w-4 h-4 text-gray-400" />
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    onDelete(item.id)
                  }}
                  className="p-2 hover:bg-red-500/20 rounded-lg transition-colors"
                  title="Excluir"
                >
                  <Trash2 className="w-4 h-4 text-red-400" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
