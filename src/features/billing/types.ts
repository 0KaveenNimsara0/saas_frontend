export interface Transaction {
  id: string
  customer: {
    name: string
    email: string
    avatar: string
  }
  amount: number
  status: "Completed" | "Pending" | "Failed" | "Refunded"
  date: string
  plan: string
  paymentMethod: "Visa" | "Mastercard" | "PayPal" | "Stripe"
}

