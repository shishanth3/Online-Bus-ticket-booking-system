import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const POPULAR_ROUTES = [
  { from: 'Bangalore', to: 'Mysore' },
  { from: 'Delhi', to: 'Jaipur' },
  { from: 'Mumbai', to: 'Pune' },
  { from: 'Chennai', to: 'Bangalore' },
]

function todayISO() {
  return new Date().toISOString().slice(0, 10)
}

export default function Home() {
  const navigate = useNavigate()
  const [from, setFrom] = useState('')
  const [to, setTo] = useState('')
  const [date, setDate] = useState(todayISO())
  const [error, setError] = useState('')

  function handleSearch(e) {
    e.preventDefault()
    if (!from.trim() || !to.trim() || !date) {
      setError('Please fill in From, To and Journey date.')
      return
    }
    setError('')
    navigate(`/search?from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}&date=${date}`)
  }

  function searchRoute(route) {
    navigate(`/search?from=${encodeURIComponent(route.from)}&to=${encodeURIComponent(route.to)}&date=${todayISO()}`)
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <div className="rounded-2xl bg-white p-8 shadow-sm ring-1 ring-gray-100">
        <h1 className="text-3xl font-bold text-gray-900">Book Your Bus Tickets Easily &amp; Comfortably</h1>
        <p className="mt-2 text-gray-600">
          Find the best buses, great prices and a smooth booking experience for your next journey.
        </p>

        <form onSubmit={handleSearch} className="mt-6 grid gap-4 rounded-xl border border-gray-200 p-4 md:grid-cols-4">
          <input
            value={from}
            onChange={(e) => setFrom(e.target.value)}
            placeholder="From"
            className="rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none"
          />
          <input
            value={to}
            onChange={(e) => setTo(e.target.value)}
            placeholder="To"
            className="rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none"
          />
          <input
            type="date"
            value={date}
            min={todayISO()}
            onChange={(e) => setDate(e.target.value)}
            className="rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none"
          />
          <button
            type="submit"
            className="rounded-lg bg-brand-600 px-4 py-2 text-sm font-medium text-white hover:bg-brand-700"
          >
            Search Buses
          </button>
        </form>
        {error && <p className="mt-2 text-sm text-danger-600">{error}</p>}
      </div>

      <div className="mt-8">
        <h2 className="text-lg font-bold text-gray-900">Popular Routes</h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-2 md:grid-cols-4">
          {POPULAR_ROUTES.map((r) => (
            <button
              key={`${r.from}-${r.to}`}
              onClick={() => searchRoute(r)}
              className="rounded-xl border border-gray-200 bg-white p-4 text-left text-sm shadow-sm hover:border-brand-300 hover:shadow"
            >
              <span className="font-medium text-gray-900">{r.from}</span>
              <span className="mx-1 text-gray-400">→</span>
              <span className="font-medium text-gray-900">{r.to}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 md:grid-cols-4">
        {[
          { title: 'Safe & Secure', desc: 'Your data is protected' },
          { title: 'Best Prices', desc: 'Competitive fares, no surprises' },
          { title: 'Wide Choice', desc: '1000+ operators nationwide' },
          { title: '24/7 Support', desc: 'We are here to help' },
        ].map((f) => (
          <div key={f.title} className="rounded-xl border border-gray-200 bg-white p-4 text-sm shadow-sm">
            <p className="font-semibold text-gray-900">{f.title}</p>
            <p className="mt-1 text-gray-500">{f.desc}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
