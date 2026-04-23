'use client'

import { useState, useRef } from 'react'
import { ArrowLeft, Upload, Loader2, Download } from 'lucide-react'
import Scene3D from './Scene3D'
import GenerationHistory, { GenerationHistoryItem } from './GenerationHistory'

interface GenerationViewProps {
  mode: 'photo' | 'text'
  inputData: string | File | null
  onInputSubmit: (data: string | File) => void
  onReset: () => void
}

export default function GenerationView({
  mode,
  inputData,
  onInputSubmit,
  onReset
}: GenerationViewProps) {
  const [textInput, setTextInput] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)
  const [generatedModel, setGeneratedModel] = useState<string | null>(null)
  const [history, setHistory] = useState<GenerationHistoryItem[]>([])
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      onInputSubmit(file)
      handleGenerate(file)
    }
  }

  const handleTextSubmit = () => {
    if (textInput.trim()) {
      onInputSubmit(textInput)
      handleGenerate(textInput)
    }
  }

  const handleGenerate = async (input: string | File) => {
    setIsGenerating(true)

    try {
      const { worldLabsClient } = await import('@/lib/worldlabs')

      const response = await worldLabsClient.generateFrom3D({
        type: mode === 'photo' ? 'image' : 'text',
        input,
        parameters: {
          quality: 'standard',
          detail: 5
        }
      })

      // Poll for completion
      const finalStatus = await worldLabsClient.pollGenerationStatus(
        response.id,
        (status) => {
          console.log('Generation status:', status)
        }
      )

      if (finalStatus.status === 'completed' && finalStatus.modelUrl) {
        setGeneratedModel(finalStatus.modelUrl)

        // Add to history
        const historyItem: GenerationHistoryItem = {
          id: finalStatus.id,
          type: mode,
          input: typeof input === 'string' ? input : 'Uploaded image',
          modelUrl: finalStatus.modelUrl,
          thumbnailUrl: finalStatus.thumbnailUrl,
          createdAt: new Date()
        }
        setHistory(prev => [historyItem, ...prev])
      } else {
        throw new Error(finalStatus.error || 'Generation failed')
      }
    } catch (error) {
      console.error('Generation error:', error)
      alert('Erro ao gerar modelo 3D. Por favor, tente novamente.')
    } finally {
      setIsGenerating(false)
    }
  }

  const handleHistorySelect = (item: GenerationHistoryItem) => {
    setGeneratedModel(item.modelUrl)
  }

  const handleHistoryDelete = (id: string) => {
    setHistory(prev => prev.filter(item => item.id !== id))
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Header */}
      <div className="border-b border-white/10 bg-black/20 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <button
            onClick={onReset}
            className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Voltar</span>
          </button>

          <h1 className="text-xl font-bold text-white">
            PrimeTech<span className="text-purple-400">3D</span>
          </h1>

          {generatedModel && (
            <button className="flex items-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors">
              <Download className="w-4 h-4" />
              <span>Baixar</span>
            </button>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-4 grid lg:grid-cols-2 gap-6 h-[calc(100vh-80px)]">
        {/* Input Panel */}
        <div className="flex flex-col gap-4">
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-6 flex-1">
            <h2 className="text-xl font-semibold text-white mb-4">
              {mode === 'photo' ? 'Upload de Imagem' : 'Descrição do Modelo'}
            </h2>

            {mode === 'photo' ? (
              <div className="h-full flex flex-col">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileSelect}
                  className="hidden"
                />

                {!inputData ? (
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="flex-1 border-2 border-dashed border-purple-500/30 hover:border-purple-500/50 rounded-xl flex flex-col items-center justify-center gap-4 transition-colors group"
                  >
                    <div className="w-16 h-16 rounded-full bg-purple-500/20 flex items-center justify-center group-hover:bg-purple-500/30 transition-colors">
                      <Upload className="w-8 h-8 text-purple-400" />
                    </div>
                    <div className="text-center">
                      <p className="text-white font-medium mb-1">
                        Clique para fazer upload
                      </p>
                      <p className="text-gray-400 text-sm">
                        PNG, JPG ou WEBP (máx. 10MB)
                      </p>
                    </div>
                  </button>
                ) : (
                  <div className="flex-1 flex flex-col gap-4">
                    <div className="flex-1 rounded-xl overflow-hidden bg-black/30">
                      {inputData instanceof File && (
                        <img
                          src={URL.createObjectURL(inputData)}
                          alt="Preview"
                          className="w-full h-full object-contain"
                        />
                      )}
                    </div>
                    <button
                      onClick={() => fileInputRef.current?.click()}
                      className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg transition-colors"
                    >
                      Trocar imagem
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="h-full flex flex-col gap-4">
                <textarea
                  value={textInput}
                  onChange={(e) => setTextInput(e.target.value)}
                  placeholder="Descreva o modelo 3D que você quer criar... Ex: Uma cadeira moderna de madeira com design minimalista"
                  className="flex-1 bg-black/30 border border-white/10 rounded-xl p-4 text-white placeholder-gray-500 resize-none focus:outline-none focus:border-purple-500/50 transition-colors"
                />

                <button
                  onClick={handleTextSubmit}
                  disabled={!textInput.trim() || isGenerating}
                  className="px-6 py-3 bg-purple-600 hover:bg-purple-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white rounded-lg font-medium transition-colors flex items-center justify-center gap-2"
                >
                  {isGenerating ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      <span>Gerando...</span>
                    </>
                  ) : (
                    <span>Gerar Modelo 3D</span>
                  )}
                </button>
              </div>
            )}
          </div>

          {/* Parameters Panel */}
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-6">
            <h3 className="text-lg font-semibold text-white mb-4">
              Parâmetros
            </h3>

            <div className="space-y-4">
              <div>
                <label className="text-sm text-gray-400 mb-2 block">
                  Qualidade
                </label>
                <select className="w-full bg-black/30 border border-white/10 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-purple-500/50">
                  <option>Padrão</option>
                  <option>Alta</option>
                  <option>Ultra</option>
                </select>
              </div>

              <div>
                <label className="text-sm text-gray-400 mb-2 block">
                  Detalhamento
                </label>
                <input
                  type="range"
                  min="1"
                  max="10"
                  defaultValue="5"
                  className="w-full"
                />
              </div>
            </div>
          </div>
        </div>

        {/* 3D Preview Panel */}
        <div className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-6 flex flex-col">
          <h2 className="text-xl font-semibold text-white mb-4">
            Preview 3D
          </h2>

          <div className="flex-1 rounded-xl overflow-hidden bg-black/30">
            {isGenerating ? (
              <div className="w-full h-full flex flex-col items-center justify-center gap-4">
                <Loader2 className="w-12 h-12 text-purple-400 animate-spin" />
                <p className="text-gray-400">Gerando modelo 3D...</p>
              </div>
            ) : generatedModel ? (
              <Scene3D />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <p className="text-gray-500">
                  {mode === 'photo'
                    ? 'Faça upload de uma imagem para começar'
                    : 'Digite uma descrição e clique em gerar'}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* History Panel */}
        <div className="lg:col-span-2">
          <GenerationHistory
            items={history}
            onSelect={handleHistorySelect}
            onDelete={handleHistoryDelete}
          />
        </div>
      </div>
    </div>
  )
}
