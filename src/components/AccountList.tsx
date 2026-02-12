import React from 'react'
import type { Account } from '../types'

export default function AccountList({ accounts }: { accounts: Account[] }) {
  if (!accounts || accounts.length === 0) return <p>No hay cuentas.</p>

  return (
    <div className="card">
      <h3>Listado de cuentas ({accounts.length})</h3>
      <div className="table-wrap">
        <table className="table">
          <thead>
            <tr>
              <th>Número</th>
              <th>Tipo</th>
              <th>Saldo inicial</th>
            </tr>
          </thead>
          <tbody>
            {accounts.map((a: Account, idx) => (
              <tr key={a.id} className={idx % 2 === 0 ? 'odd' : 'even'}>
                <td>{a.number ?? a.accountNumber}</td>
                <td>{a.type ? (a.type === 'SAVINGS' ? 'Ahorros' : a.type === 'CHECKING' ? 'Corriente' : a.type) : '-'}</td>
                <td>{a.initialBalance ?? a.balance ?? 0}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
