'use client'

import { useState } from 'react'
import { Upload, Type } from 'lucide-react'
import InputSelection from '@/components/InputSelection'
import GenerationView from '@/components/GenerationView'

type InputMode = 'photo' | 'text' | null

export default function Home() {
  const [inputMode, setInputMode] = useState<InputMode>(null)
  const [inputData, setInputData] = useState<string | File | null>(null)

  const handleModeSelect = (mode: InputMode) => {
    setInputMode(mode)
  }

  const handleInputSubmit = (data: string | File) => {
    setInputData(data)
  }

  const handleReset = () => {
    setInputMode(null)
    setInputData(null)
  }

  if (!inputMode) {
    return <InputSelection onModeSelect={handleModeSelect} />
  }

  return (
    <GenerationView
      mode={inputMode}
      inputData={inputData}
      onInputSubmit={handleInputSubmit}
      onReset={handleReset}
    />
  )
}
