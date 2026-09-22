import type { AIModel } from "@/features/ai/types"
export const mockAIModels: AIModel[] = [
  {
    id: "nexora-neural-4",
    name: "Nexora Neural 4 Omni",
    provider: "Nexora Core",
    contextWindow: "128k tokens",
    latency: "180ms",
    costPer1k: "$0.004",
    badge: "Recommended"
  },
  {
    id: "gpt-4o",
    name: "OpenAI GPT-4o",
    provider: "Azure OpenAI",
    contextWindow: "128k tokens",
    latency: "240ms",
    costPer1k: "$0.005",
  },
  {
    id: "claude-3-5-sonnet",
    name: "Claude 3.5 Sonnet",
    provider: "Anthropic Bedrock",
    contextWindow: "200k tokens",
    latency: "220ms",
    costPer1k: "$0.003",
    badge: "Fastest Code"
  },
  {
    id: "llama-3-70b",
    name: "Llama 3.3 70B Instruct",
    provider: "Groq Cloud LPU",
    contextWindow: "32k tokens",
    latency: "65ms",
    costPer1k: "$0.0008",
  }
]

