import axios from 'axios'

// Default to backend on port 8080 (common dev backend). Can be overridden by VITE_API_BASE.
const baseURL = (import.meta as any).env.VITE_API_BASE || 'http://localhost:8080'

export const api = axios.create({
  baseURL,
  headers: { 'Content-Type': 'application/json' },
})

export async function getCustomers() {
  const res = await api.get('/api/customers')
  return res.data
}

// Create customer expects { fullName, documentType, documentNumber, email }
export async function createCustomer(payload: {
  fullName: string
  documentType: string
  documentNumber: string
  email: string
}) {
  const res = await api.post('/api/customers', payload)
  return res.data
}

export async function getAccounts(customerId?: string) {
  const url = customerId ? `/api/accounts?customerId=${encodeURIComponent(customerId)}` : '/api/accounts'
  const res = await api.get(url)
  return res.data
}

// Create account expects the backend contract:
// { customerId, number, initialBalance, type }
export async function createAccount(payload: { customerId: string; number: string; initialBalance?: number; type?: string }) {
  const res = await api.post('/api/accounts', payload)
  return res.data
}
