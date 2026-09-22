export interface AIModel {
  id: string
  name: string
  provider: string
  contextWindow: string
  latency: string
  costPer1k: string
  badge?: string
}

export interface AIMessage {
  id: string
  sender: "user" | "assistant" | "system"
  content: string
  timestamp: string
  model?: string
  tokensUsed?: number
}

