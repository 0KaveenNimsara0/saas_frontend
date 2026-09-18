import React, { useState } from "react"
import {
  Sparkles,
  Send,
  Bot,
  User,
  RotateCcw,
  Copy,
  ThumbsUp,
  ThumbsDown,
  Cpu,
  Zap,
  Activity,
  Check
} from "lucide-react"
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "../../components/ui/Card"
import { Button } from "../../components/ui/Button"
import { Badge } from "../../components/ui/Badge"
import { mockAIModels } from "../../data/mockData"
import type { AIMessage, AIModel } from "../../types"
import { useToast } from "../../components/ui/Toast"

export function AIWorkspacePage() {
  const [models] = useState<AIModel[]>(mockAIModels)
  const [selectedModel, setSelectedModel] = useState<AIModel>(mockAIModels[0])
  const [messages, setMessages] = useState<AIMessage[]>([
    {
      id: "m-1",
      sender: "assistant",
      content: "Hello Alexander! I'm your Nexora Neural Copilot. How can I assist with your SaaS architecture, schema migrations, or edge deployments today?",
      timestamp: "10:30 AM",
      model: "Nexora Neural 4 Omni",
    },
  ])
  const [inputPrompt, setInputPrompt] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const [copiedId, setCopiedId] = useState<string | null>(null)
  const { toast } = useToast()

  const suggestedPrompts = [
    "Write a TypeScript API route for Stripe Webhook verification",
    "Generate SQL index optimization for 10M+ transaction logs",
    "Analyze telemetry latency bottlenecks across Frankfurt edge clusters",
  ]

  const handleSendMessage = (textToSend?: string) => {
    const text = textToSend || inputPrompt
    if (!text.trim()) return

    const userMsg: AIMessage = {
      id: `usr-${Date.now()}`,
      sender: "user",
      content: text,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    }

    setMessages((prev) => [...prev, userMsg])
    setInputPrompt("")
    setIsTyping(true)

    // Simulate realistic AI streaming completion
    setTimeout(() => {
      let aiResponseText = ""
      if (text.toLowerCase().includes("stripe")) {
        aiResponseText = `Here is the production-grade Stripe webhook handler with signature verification and idempotency protection:

\`\`\`typescript
import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, { apiVersion: "2024-06-20" });

export async function POST(req: NextRequest) {
  const payload = await req.text();
  const signature = req.headers.get("stripe-signature")!;

  try {
    const event = stripe.webhooks.constructEvent(payload, signature, process.env.STRIPE_WEBHOOK_SECRET!);
    if (event.type === "checkout.session.completed") {
      // Process subscription upgrade atomically
    }
    return NextResponse.json({ received: true });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 400 });
  }
}
\`\`\``
      } else {
        aiResponseText = `I have analyzed your query based on our ${selectedModel.name} pipeline. All benchmarks show nominal execution with 99.98% reliability. Let me know if you would like me to generate test suites or deployment manifests for this setup.`
      }

      const aiMsg: AIMessage = {
        id: `ai-${Date.now()}`,
        sender: "assistant",
        content: aiResponseText,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        model: selectedModel.name,
        tokensUsed: Math.floor(Math.random() * 250) + 120,
      }

      setMessages((prev) => [...prev, aiMsg])
      setIsTyping(false)
    }, 1200)
  }

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text)
    setCopiedId(id)
    toast({ title: "Copied", description: "Response copied to clipboard.", variant: "info" })
    setTimeout(() => setCopiedId(null), 2000)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground flex items-center gap-2">
            <Sparkles className="h-6 w-6 text-primary" /> AI Workspace & Copilot
          </h1>
          <p className="text-xs text-muted-foreground mt-1">
            Low-latency multi-model playground, reasoning engine, and token consumption analytics.
          </p>
        </div>

        {/* Model Switcher */}
        <div className="flex items-center gap-2">
          <select
            value={selectedModel.id}
            onChange={(e) => {
              const m = models.find((mod) => mod.id === e.target.value)
              if (m) setSelectedModel(m)
            }}
            className="rounded-lg border border-border bg-card px-3 py-1.5 text-xs text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring font-medium"
          >
            {models.map((m) => (
              <option key={m.id} value={m.id}>
                {m.name} ({m.latency})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* AI Telemetry Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <Card className="p-3">
          <span className="text-[11px] text-muted-foreground">Context Window</span>
          <div className="text-lg font-bold text-foreground mt-0.5">{selectedModel.contextWindow}</div>
        </Card>
        <Card className="p-3">
          <span className="text-[11px] text-muted-foreground">Median Latency</span>
          <div className="text-lg font-bold text-emerald-500 mt-0.5">{selectedModel.latency}</div>
        </Card>
        <Card className="p-3">
          <span className="text-[11px] text-muted-foreground">Cost per 1k Tokens</span>
          <div className="text-lg font-bold text-foreground mt-0.5">{selectedModel.costPer1k}</div>
        </Card>
        <Card className="p-3">
          <span className="text-[11px] text-muted-foreground">Quota Remaining</span>
          <div className="text-lg font-bold text-primary mt-0.5">2.1M / 2.5M</div>
        </Card>
      </div>

      {/* Interactive Chat Window */}
      <Card className="flex flex-col h-[560px]">
        {/* Chat Stream */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex items-start gap-3 ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
            >
              {msg.sender === "assistant" && (
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Bot className="h-4 w-4" />
                </div>
              )}

              <div
                className={`max-w-[85%] sm:max-w-2xl rounded-xl p-4 text-xs leading-relaxed ${
                  msg.sender === "user"
                    ? "bg-primary text-primary-foreground font-normal"
                    : "bg-muted/40 border border-border text-foreground"
                }`}
              >
                {msg.sender === "assistant" && (
                  <div className="flex items-center justify-between pb-2 mb-2 border-b border-border/50 text-[10px] text-muted-foreground">
                    <span className="font-semibold text-primary">{msg.model || "Neural Assistant"}</span>
                    <span>{msg.timestamp}</span>
                  </div>
                )}

                <div className="whitespace-pre-wrap font-sans">{msg.content}</div>

                {msg.sender === "assistant" && (
                  <div className="mt-3 pt-2 border-t border-border/50 flex items-center justify-between text-[11px] text-muted-foreground">
                    <span>{msg.tokensUsed ? `${msg.tokensUsed} tokens` : "Streamed"}</span>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => handleCopy(msg.id, msg.content)}
                        className="p-1 hover:text-foreground rounded transition-colors"
                        title="Copy to clipboard"
                      >
                        {copiedId === msg.id ? <Check className="h-3 w-3 text-emerald-500" /> : <Copy className="h-3 w-3" />}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleSendMessage(msg.content)}
                        className="p-1 hover:text-foreground rounded transition-colors"
                        title="Regenerate"
                      >
                        <RotateCcw className="h-3 w-3" />
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {msg.sender === "user" && (
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-secondary text-foreground">
                  <User className="h-4 w-4" />
                </div>
              )}
            </div>
          ))}

          {isTyping && (
            <div className="flex items-center gap-2 text-xs text-muted-foreground pl-11">
              <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
              <span>{selectedModel.name} is processing response...</span>
            </div>
          )}
        </div>

        {/* Suggested Prompts */}
        <div className="px-4 py-2 border-t border-border/60 bg-muted/20 flex gap-2 overflow-x-auto">
          {suggestedPrompts.map((p, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => handleSendMessage(p)}
              className="text-[11px] text-muted-foreground hover:text-foreground bg-card border border-border px-2.5 py-1 rounded-md whitespace-nowrap transition-colors"
            >
              {p}
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <div className="p-4 border-t border-border bg-card flex gap-2 items-center">
          <input
            type="text"
            placeholder={`Ask ${selectedModel.name} anything...`}
            value={inputPrompt}
            onChange={(e) => setInputPrompt(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleSendMessage()
            }}
            className="flex-1 rounded-lg border border-border bg-background px-3.5 py-2 text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          />
          <Button size="sm" onClick={() => handleSendMessage()} disabled={isTyping || !inputPrompt.trim()}>
            <Send className="h-3.5 w-3.5" />
          </Button>
        </div>
      </Card>
    </div>
  )
}
