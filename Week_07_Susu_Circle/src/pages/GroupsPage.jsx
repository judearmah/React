import DataGate from '../components/DataGate'
import GroupList from '../components/GroupList'

function GroupsPage({ groups, status, error, onRetry, onReset }) {
  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold tracking-tight text-slate-900">All groups</h1>
      <DataGate status={status} error={error} onRetry={onRetry}>
        <GroupList groups={groups} />
        <div className="mt-8 border-t border-slate-200 pt-4 text-sm text-slate-500">
          <p>Your changes are saved in this browser.</p>
          <button
            type="button"
            onClick={onReset}
            className="mt-2 rounded-md border border-slate-300 bg-white px-3 py-1.5 font-medium text-slate-700 hover:border-red-400 hover:text-red-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
          >
            Reset to sample data
          </button>
        </div>
      </DataGate>
    </div>
  )
}

export default GroupsPage
