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
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 via-teal-50/40 to-white px-4 py-12">
      <div className="mx-auto max-w-5xl">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-black text-emerald-950">Book Your Bus Tickets Easily &amp; Comfortably</h1>
          <p className="mt-2 text-emerald-700">
            Find the best buses, great prices and a smooth booking experience for your next journey.
          </p>
        </div>

        <div className="rounded-3xl bg-white/80 backdrop-blur-md p-6 shadow-xl shadow-emerald-900/5 border border-emerald-100">
          <form onSubmit={handleSearch} className="grid gap-3 md:grid-cols-12">
            <div className="md:col-span-4">
              <label className="block text-xs font-bold uppercase text-emerald-800 mb-1">From</label>
              <input
                value={from}
                onChange={(e) => setFrom(e.target.value)}
                placeholder="Origin city"
                className="w-full rounded-xl border border-emerald-200 bg-emerald-50/40 px-3.5 py-2.5 text-sm text-emerald-950 focus:border-emerald-600 focus:bg-white focus:outline-none"
              />
            </div>
            <div className="md:col-span-4">
              <label className="block text-xs font-bold uppercase text-emerald-800 mb-1">To</label>
              <input
                value={to}
                onChange={(e) => setTo(e.target.value)}
                placeholder="Destination city"
                className="w-full rounded-xl border border-emerald-200 bg-emerald-50/40 px-3.5 py-2.5 text-sm text-emerald-950 focus:border-emerald-600 focus:bg-white focus:outline-none"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-xs font-bold uppercase text-emerald-800 mb-1">Date</label>
              <input
                type="date"
                value={date}
                min={todayISO()}
                onChange={(e) => setDate(e.target.value)}
                className="w-full rounded-xl border border-emerald-200 bg-emerald-50/40 px-3 py-2.5 text-sm text-emerald-950 focus:border-emerald-600 focus:bg-white focus:outline-none"
              />
            </div>
            <div className="md:col-span-2 flex items-end">
              <button
                type="submit"
                className="w-full rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-bold text-white shadow-md shadow-emerald-600/20 hover:bg-emerald-700 transition"
              >
                Search
              </button>
            </div>
          </form>
          {error && <p className="mt-3 text-sm font-medium text-red-600">{error}</p>}
        </div>

        <div className="mt-10">
          <h2 className="text-sm font-bold uppercase tracking-wider text-emerald-900">Popular Routes</h2>
          <div className="mt-3 flex flex-wrap gap-3">
            {POPULAR_ROUTES.map((r) => (
              <button
                key={`${r.from}-${r.to}`}
                onClick={() => searchRoute(r)}
                className="rounded-full border border-emerald-200 bg-white px-5 py-2.5 text-sm font-semibold text-emerald-900 shadow-sm hover:bg-emerald-600 hover:text-white transition"
              >
                {r.from} → {r.to}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 md:grid-cols-4">
          {[
            { title: 'Safe & Secure', desc: 'Your data is protected' },
            { title: 'Best Prices', desc: 'Competitive fares, no surprises' },
            { title: 'Wide Choice', desc: '1000+ operators nationwide' },
            { title: '24/7 Support', desc: 'We are here to help' },
          ].map((f) => (
            <div key={f.title} className="rounded-2xl border border-emerald-100 bg-white p-5 text-sm shadow-sm">
              <p className="font-bold text-emerald-900">{f.title}</p>
              <p className="mt-1 text-emerald-600">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
