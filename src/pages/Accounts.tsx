import React, { useEffect, useState } from 'react'
import { getAccounts } from '../api'
import AccountList from '../components/AccountList'
import AccountForm from '../components/AccountForm'

export default function Accounts() {
  const [accounts, setAccounts] = useState<any[]>([])
  const [loading, setLoading] = useState(false)

  const fetch = async () => {
    setLoading(true)
    try {
      const data = await getAccounts()
      setAccounts(data)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetch()
  }, [])

  return (
    <section>
      <h2>Cuentas</h2>
      <div className="page-grid">
        <AccountForm onCreated={fetch} />
        {loading ? <p>Cargando...</p> : <AccountList accounts={accounts} />}
      </div>
    </section>
  )
}
