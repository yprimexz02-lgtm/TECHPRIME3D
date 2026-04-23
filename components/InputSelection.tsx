'use client'

import { Upload, Type } from 'lucide-react'

interface InputSelectionProps {
  onModeSelect: (mode: 'photo' | 'text') => void
}

export default function InputSelection({ onModeSelect }: InputSelectionProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-4">
      <div className="max-w-4xl w-full">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-white mb-4">
            PrimeTech<span className="text-purple-400">3D</span>
          </h1>
          <p className="text-xl text-gray-300">
            Transforme suas ideias em modelos 3D incríveis
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Photo Upload Option */}
          <button
            onClick={() => onModeSelect('photo')}
            className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-purple-500/10 to-pink-500/10 border-2 border-purple-500/20 hover:border-purple-400/50 transition-all duration-300 p-8 hover:scale-105"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/0 to-pink-500/0 group-hover:from-purple-500/10 group-hover:to-pink-500/10 transition-all duration-300" />

            <div className="relative z-10 flex flex-col items-center justify-center space-y-6">
              <div className="w-20 h-20 rounded-full bg-purple-500/20 flex items-center justify-center group-hover:bg-purple-500/30 transition-all duration-300">
                <Upload className="w-10 h-10 text-purple-400" />
              </div>

              <div className="text-center">
                <h3 className="text-2xl font-bold text-white mb-2">
                  Upload de Foto
                </h3>
                <p className="text-gray-400">
                  Envie uma imagem e transforme em 3D
                </p>
              </div>

              <div className="flex items-center gap-2 text-sm text-purple-400">
                <span>Clique para começar</span>
                <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          </button>

          {/* Text Prompt Option */}
          <button
            onClick={() => onModeSelect('text')}
            className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-500/10 to-cyan-500/10 border-2 border-blue-500/20 hover:border-blue-400/50 transition-all duration-300 p-8 hover:scale-105"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/0 to-cyan-500/0 group-hover:from-blue-500/10 group-hover:to-cyan-500/10 transition-all duration-300" />

            <div className="relative z-10 flex flex-col items-center justify-center space-y-6">
              <div className="w-20 h-20 rounded-full bg-blue-500/20 flex items-center justify-center group-hover:bg-blue-500/30 transition-all duration-300">
                <Type className="w-10 h-10 text-blue-400" />
              </div>

              <div className="text-center">
                <h3 className="text-2xl font-bold text-white mb-2">
                  Descrição de Texto
                </h3>
                <p className="text-gray-400">
                  Descreva o que você quer criar
                </p>
              </div>

              <div className="flex items-center gap-2 text-sm text-blue-400">
                <span>Clique para começar</span>
                <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          </button>
        </div>

        <div className="mt-12 text-center">
          <p className="text-gray-500 text-sm">
            Powered by World Labs Technology
          </p>
        </div>
      </div>
    </div>
  )
}
