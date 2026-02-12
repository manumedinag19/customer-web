import React, { useEffect, useState } from 'react'
import { getCustomers } from '../api'
import CustomerList from '../components/CustomerList'
import CustomerForm from '../components/CustomerForm'

export default function Customers() {
  const [customers, setCustomers] = useState<any[]>([])
  const [loading, setLoading] = useState(false)

  const fetch = async () => {
    setLoading(true)
    try {
      const data = await getCustomers()
      setCustomers(data)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetch()
  }, [])

  return (
    <section>
      <h2>Clientes</h2>
      <div className="page-grid">
        <CustomerForm onCreated={fetch} />
        {loading ? <p>Cargando...</p> : <CustomerList customers={customers} />}
      </div>
    </section>
  )
}
