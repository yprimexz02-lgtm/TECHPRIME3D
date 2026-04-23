/**
 * World Labs API Client
 * Integrates with World Labs 3D generation API
 */

const WORLD_LABS_API_KEY = process.env.NEXT_PUBLIC_WORLD_LABS_API_KEY || '8DTfyY84YKc6L0o8hP0gEojWgCQXDqyR'
const WORLD_LABS_API_URL = 'https://api.worldlabs.ai/v1'

export interface GenerationRequest {
  type: 'image' | 'text'
  input: string | File
  parameters?: {
    quality?: 'standard' | 'high' | 'ultra'
    detail?: number
  }
}

export interface GenerationResponse {
  id: string
  status: 'pending' | 'processing' | 'completed' | 'failed'
  modelUrl?: string
  thumbnailUrl?: string
  error?: string
}

export class WorldLabsClient {
  private apiKey: string
  private baseUrl: string

  constructor(apiKey?: string) {
    this.apiKey = apiKey || WORLD_LABS_API_KEY
    this.baseUrl = WORLD_LABS_API_URL
  }

  async generateFrom3D(request: GenerationRequest): Promise<GenerationResponse> {
    try {
      const formData = new FormData()

      if (request.type === 'image' && request.input instanceof File) {
        formData.append('image', request.input)
        formData.append('type', 'image')
      } else if (request.type === 'text' && typeof request.input === 'string') {
        formData.append('prompt', request.input)
        formData.append('type', 'text')
      }

      if (request.parameters) {
        formData.append('parameters', JSON.stringify(request.parameters))
      }

      const response = await fetch(`${this.baseUrl}/generate`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
        },
        body: formData,
      })

      if (!response.ok) {
        throw new Error(`API request failed: ${response.statusText}`)
      }

      const data = await response.json()
      return data
    } catch (error) {
      console.error('World Labs API error:', error)
      throw error
    }
  }

  async getGenerationStatus(id: string): Promise<GenerationResponse> {
    try {
      const response = await fetch(`${this.baseUrl}/generate/${id}`, {
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
        },
      })

      if (!response.ok) {
        throw new Error(`API request failed: ${response.statusText}`)
      }

      const data = await response.json()
      return data
    } catch (error) {
      console.error('World Labs API error:', error)
      throw error
    }
  }

  async pollGenerationStatus(
    id: string,
    onUpdate?: (status: GenerationResponse) => void,
    maxAttempts = 60,
    interval = 2000
  ): Promise<GenerationResponse> {
    let attempts = 0

    while (attempts < maxAttempts) {
      const status = await this.getGenerationStatus(id)

      if (onUpdate) {
        onUpdate(status)
      }

      if (status.status === 'completed' || status.status === 'failed') {
        return status
      }

      await new Promise(resolve => setTimeout(resolve, interval))
      attempts++
    }

    throw new Error('Generation timeout')
  }
}

export const worldLabsClient = new WorldLabsClient()
