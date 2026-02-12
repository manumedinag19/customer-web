import React from 'react'
import type { Customer } from '../types'

export default function CustomerList({ customers }: { customers: Customer[] }) {
  if (!customers || customers.length === 0) return <p>No hay clientes.</p>

  return (
    <div className="card">
      <h3>Listado de clientes ({customers.length})</h3>
      <div className="table-wrap">
        <table className="table">
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Tipo</th>
              <th>Documento</th>
              <th>Email</th>
            </tr>
          </thead>
          <tbody>
            {customers.map((c: Customer, idx) => (
              <tr key={c.id} className={idx % 2 === 0 ? 'odd' : 'even'}>
                <td>{c.fullName}</td>
                <td>{c.documentType}</td>
                <td className="mono">{c.documentNumber}</td>
                <td>{c.email ?? '-'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
