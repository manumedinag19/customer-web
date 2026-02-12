import React, { useEffect, useState } from 'react'
import { createAccount, getCustomers } from '../api'

export default function AccountForm({ onCreated }: { onCreated?: () => void }) {
  const [customers, setCustomers] = useState<any[]>([])
  const [customerId, setCustomerId] = useState('')
  const [number, setNumber] = useState('')
  const [initialBalance, setInitialBalance] = useState<number | ''>('')
  const [type, setType] = useState<'SAVINGS' | 'CHECKING' | ''>('')
  const [saving, setSaving] = useState(false)
  const [formErrors, setFormErrors] = useState<{ customer?: string; number?: string; initialBalance?: string }>({})

  useEffect(() => {
    ;(async () => {
      try {
        const data = await getCustomers()
        setCustomers(data)
      } catch (err) {
        console.error(err)
      }
    })()
  }, [])

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()

  const nextErrors: { customer?: string; number?: string; initialBalance?: string } = {}
    if (!customerId) nextErrors.customer = 'Seleccione un cliente.'
    if (!number || number.trim().length < 3) nextErrors.number = 'Número de cuenta inválido (mínimo 3 caracteres).'
    if (initialBalance !== '' && Number(initialBalance) < 0) nextErrors.initialBalance = 'El saldo inicial no puede ser negativo.'
    if (Object.keys(nextErrors).length > 0) {
      setFormErrors(nextErrors)
      return
    }

    setFormErrors({})
    setSaving(true)
    try {
      // send payload matching backend contract (include number provided)
      await createAccount({
        customerId,
        number: number.trim(),
        initialBalance: Number(initialBalance || 0),
        type: type || undefined,
      })
      setNumber('')
      setInitialBalance('')
      setType('')
      setCustomerId('')
      onCreated && onCreated()
    } catch (err) {
      console.error(err)
      alert('Error al crear cuenta')
    } finally {
      setSaving(false)
    }
  }

  return (
    <form onSubmit={submit} className="card">
      <h3>Crear Cuenta</h3>
      {customers.length === 0 && (
        <div className="error">No hay clientes. Crea un cliente antes de crear una cuenta.</div>
      )}
      <label>
        Cliente
        <select
          value={customerId}
          onChange={e => {
            setCustomerId(e.target.value)
            setFormErrors(prev => ({ ...prev, customer: undefined }))
          }}
          required
        >
          <option value="">--Seleccione--</option>
          {customers.map(c => (
            <option key={c.id} value={c.id}>
              {c.fullName}
            </option>
          ))}
        </select>
        {formErrors.customer && <div className="error">{formErrors.customer}</div>}
      </label>
      <label>
        Número de cuenta
        <input
          value={number}
          onChange={e => {
            setNumber(e.target.value)
            setFormErrors(prev => ({ ...prev, number: undefined }))
          }}
          required
        />
        {formErrors.number && <div className="error">{formErrors.number}</div>}
      </label>

      <label>
        Tipo
        <select value={type} onChange={e => setType(e.target.value as any)}>
          <option value="">--Seleccione--</option>
          <option value="SAVINGS">Ahorros</option>
          <option value="CHECKING">Corriente</option>
        </select>
      </label>
      <label>
        Saldo inicial
        <input
          type="number"
          value={initialBalance as any}
          onChange={e => {
            setInitialBalance(e.target.value === '' ? '' : Number(e.target.value))
            setFormErrors(prev => ({ ...prev, initialBalance: undefined }))
          }}
        />
        {formErrors.initialBalance && <div className="error">{formErrors.initialBalance}</div>}
      </label>
      <button type="submit" disabled={saving || customers.length === 0}>
        {saving ? 'Guardando...' : 'Crear'}
      </button>
    </form>
  )
}
