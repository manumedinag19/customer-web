export interface Customer {
  id: string
  fullName: string
  documentType: string
  documentNumber: string
  email: string
}

export interface Account {
  id: string
  customerId: string
  number: string
  type?: 'SAVINGS' | 'CHECKING' | string
  initialBalance?: number
  // compatibility
  accountNumber?: string
  balance?: number
}
