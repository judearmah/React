import { Link, useParams } from 'react-router-dom'
import DataGate from '../components/DataGate'
import GroupCard from '../components/GroupCard'

function GroupPage({ groups, status, error, onRetry, onTogglePaid, onAddMember, onRemoveMember }) {
  const { id } = useParams()
  const group = groups.find((item) => String(item.id) === id)

  return (
    <div>
      <Link
        to="/groups"
        className="mb-4 inline-block rounded text-sm font-medium text-emerald-700 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
      >
        &larr; All groups
      </Link>

      <DataGate status={status} error={error} onRetry={onRetry}>
        {group ? (
          <div className="max-w-xl">
            <GroupCard
              key={group.id}
              group={group}
              onTogglePaid={onTogglePaid}
              onAddMember={onAddMember}
              onRemoveMember={onRemoveMember}
            />
          </div>
        ) : (
          <div className="rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center">
            <p className="text-lg font-medium text-slate-700">Group not found</p>
            <p className="mt-1 text-slate-500">There is no group with that address.</p>
          </div>
        )}
      </DataGate>
    </div>
  )
}

export default GroupPage
