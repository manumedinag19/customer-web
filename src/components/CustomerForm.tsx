import React, { useState } from 'react'
import { createCustomer } from '../api'

export default function CustomerForm({ onCreated }: { onCreated?: () => void }) {
  const [fullName, setFullName] = useState('')
  const [documentType, setDocumentType] = useState('CC')
  const [documentNumber, setDocumentNumber] = useState('')
  const [email, setEmail] = useState('')
  const [saving, setSaving] = useState(false)
  const [errors, setErrors] = useState<{ fullName?: string; documentType?: string; documentNumber?: string; email?: string }>({})

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    // validate
  const nextErrors: { fullName?: string; documentType?: string; documentNumber?: string; email?: string } = {}
  if (!fullName || fullName.trim().length < 2) nextErrors.fullName = 'El nombre completo debe tener al menos 2 caracteres.'
  if (!documentType) nextErrors.documentType = 'Seleccione un tipo de documento.'
  if (!documentNumber || documentNumber.trim().length < 4) nextErrors.documentNumber = 'DocumentNumber es obligatorio (mínimo 4 caracteres).'
  if (!email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) nextErrors.email = 'Email inválido.'
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    setSaving(true)
    try {
  await createCustomer({ fullName: fullName.trim(), documentType: documentType.trim(), documentNumber: documentNumber.trim(), email: email.trim() })
  setFullName('')
  setDocumentNumber('')
  setDocumentType('CC')
  setEmail('')
      setErrors({})
      onCreated && onCreated()
    } catch (err) {
      console.error(err)
      alert('Error al crear cliente')
    } finally {
      setSaving(false)
    }
  }

  return (
    <form onSubmit={submit} className="card">
      <h3>Crear Cliente</h3>
      <label>
        Nombre completo
        <input
          value={fullName}
          onChange={e => {
            setFullName(e.target.value)
            // clear name error when user edits
            setErrors(prev => ({ ...prev, fullName: undefined }))
          }}
          required
        />
        {errors.fullName && <div className="error">{errors.fullName}</div>}
      </label>

      <label>
        Tipo de documento
        <select
          value={documentType}
          onChange={e => {
            setDocumentType(e.target.value)
            setErrors(prev => ({ ...prev, documentType: undefined }))
          }}
        >
          <option value="">--Seleccione--</option>
          <option value="CC">CC</option>
          <option value="NIT">NIT</option>
          <option value="TI">TI</option>
        </select>
        {errors.documentType && <div className="error">{errors.documentType}</div>}
      </label>

      <label>
        DocumentNumber
        <input
          value={documentNumber}
          onChange={e => {
            setDocumentNumber(e.target.value)
            setErrors(prev => ({ ...prev, documentNumber: undefined }))
          }}
          required
        />
        {errors.documentNumber && <div className="error">{errors.documentNumber}</div>}
      </label>

      <label>
        Email
        <input
          value={email}
          onChange={e => {
            setEmail(e.target.value)
            // clear email error when user edits
            setErrors(prev => ({ ...prev, email: undefined }))
          }}
          required
        />
        {errors.email && <div className="error">{errors.email}</div>}
      </label>
      <button type="submit" disabled={saving}>
        {saving ? 'Guardando...' : 'Crear'}
      </button>
    </form>
  )
}
