import React, { useState } from 'react'
import Customers from './pages/Customers'
import Accounts from './pages/Accounts'

export default function App() {
  const [route, setRoute] = useState<'customers' | 'accounts'>('customers')

  return (
    <div className="app">
      <header>
        <h1>Customer-Account</h1>
        <nav>
          <button onClick={() => setRoute('customers')}>Clientes</button>
          <button onClick={() => setRoute('accounts')}>Cuentas</button>
        </nav>
      </header>
      <main>
        {route === 'customers' ? <Customers /> : <Accounts />}
      </main>
    </div>
  )
}
