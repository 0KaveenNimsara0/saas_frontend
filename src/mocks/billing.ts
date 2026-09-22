import type { Transaction } from "@/features/billing/types"
export const mockTransactions: Transaction[] = [
  {
    id: "tx-9941",
    customer: {
      name: "Acme Cloud",
      email: "billing@example.com",
      avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=80"
    },
    amount: 1480,
    status: "Completed",
    date: "2026-09-18",
    plan: "Business Annual",
    paymentMethod: "Stripe"
  },
  {
    id: "tx-9940",
    customer: {
      name: "Northstar Labs",
      email: "finance@example.com",
      avatar: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=100&auto=format&fit=crop&q=80"
    },
    amount: 590,
    status: "Completed",
    date: "2026-09-18",
    plan: "Pro Annual",
    paymentMethod: "Visa"
  },
  {
    id: "tx-9939",
    customer: {
      name: "Krypton Systems",
      email: "accounts@krypton.dev",
      avatar: "https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=100&auto=format&fit=crop&q=80"
    },
    amount: 290,
    status: "Pending",
    date: "2026-09-17",
    plan: "Pro Monthly",
    paymentMethod: "Mastercard"
  },
  {
    id: "tx-9938",
    customer: {
      name: "Nordic AI Studio",
      email: "billing@nordic-ai.se",
      avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&auto=format&fit=crop&q=80"
    },
    amount: 1480,
    status: "Completed",
    date: "2026-09-17",
    plan: "Business Annual",
    paymentMethod: "Visa"
  },
  {
    id: "tx-9937",
    customer: {
      name: "Beacon Health Informatics",
      email: "ops@beaconhealth.org",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&auto=format&fit=crop&q=80"
    },
    amount: 89,
    status: "Failed",
    date: "2026-09-16",
    plan: "Pro Monthly",
    paymentMethod: "PayPal"
  }
]

