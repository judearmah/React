import { Link } from 'react-router-dom'
import Navbar from './Navbar'
import useGroups from '../hooks/useGroups'
import { calculateTotals, formatAmount } from '../utils/totals'

function Header() {
  const { groups, status } = useGroups()

  // Worked out from the groups each time. It is never stored.
  const totalCollected = groups.reduce((sum, group) => sum + calculateTotals(group).totalCollected, 0)

  return (
    <header className="border-b border-emerald-800 bg-emerald-700 text-white">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-4 md:px-6">
        <div className="flex flex-wrap items-center gap-3">
          <Link
            to="/"
            className="rounded text-2xl font-bold tracking-tight focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            Susu Circle
          </Link>
          {status === 'ready' && (
            <p
              data-testid="collected-badge"
              className="rounded-full bg-emerald-900 px-3 py-1 text-xs font-semibold text-emerald-50"
            >
              Collected: {formatAmount(totalCollected)}
            </p>
          )}
        </div>
        <Navbar />
      </div>
    </header>
  )
}

export default Header
