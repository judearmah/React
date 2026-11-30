import { useState } from 'react'
import MemberRow from './MemberRow'

function formatAmount(amount) {
  return `GH\u20B5${amount.toLocaleString('en-GH')}`
}

function GroupCard({ group, onTogglePaid, onAddMember, onRemoveMember }) {
  const { id, name, amount, frequency, members } = group
  const [newName, setNewName] = useState('')

  // Totals are worked out from the members every time. They are never stored.
  const paidCount = members.filter((member) => member.paid).length
  const totalCollected = amount * paidCount
  const totalDue = amount * (members.length - paidCount)
  const pot = amount * members.length
  const percentPaid = members.length === 0 ? 0 : Math.round((paidCount / members.length) * 100)
  const progressText = `${paidCount} of ${members.length} ${members.length === 1 ? 'member' : 'members'} paid`

  function handleSubmit(event) {
    event.preventDefault()
    const trimmed = newName.trim()
    if (trimmed === '') return
    onAddMember(id, trimmed)
    setNewName('')
  }

  return (
    <article className="flex flex-col rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-xl font-semibold text-slate-900">{name}</h2>

      <dl className="mt-4 grid grid-cols-2 gap-4 text-sm">
        <div>
          <dt className="text-slate-500">Contribution</dt>
          <dd className="font-semibold text-slate-900">
            {formatAmount(amount)} {frequency}
          </dd>
        </div>
        <div>
          <dt className="text-slate-500">Pot per round</dt>
          <dd className="font-semibold text-slate-900">{formatAmount(pot)}</dd>
        </div>
        <div>
          <dt className="text-slate-500">Total collected</dt>
          <dd className="font-semibold text-emerald-700">{formatAmount(totalCollected)}</dd>
        </div>
        <div>
          <dt className="text-slate-500">Still due</dt>
          <dd className="font-semibold text-amber-700">{formatAmount(totalDue)}</dd>
        </div>
      </dl>

      <div className="mt-5">
        <div className="flex items-center justify-between text-sm">
          <span className="text-slate-500">This round</span>
          <span className="font-medium text-slate-700">{progressText}</span>
        </div>
        <div
          className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100"
          role="progressbar"
          aria-label={`${name} contributions paid`}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={percentPaid}
        >
          <div
            className="h-full rounded-full bg-emerald-500 transition-all"
            style={{ width: `${percentPaid}%` }}
          />
        </div>
      </div>

      <h3 className="mt-6 text-sm font-semibold uppercase tracking-wide text-slate-500">
        Members ({members.length})
      </h3>

      {members.length === 0 ? (
        <p className="mt-2 text-sm text-slate-500">No members yet. Add the first one below.</p>
      ) : (
        <ul className="mt-2 divide-y divide-slate-100">
          {members.map((member) => (
            <MemberRow
              key={member.id}
              member={member}
              onTogglePaid={() => onTogglePaid(id, member.id)}
              onRemove={() => onRemoveMember(id, member.id)}
            />
          ))}
        </ul>
      )}

      <form onSubmit={handleSubmit} className="mt-4 flex gap-2">
        <label htmlFor={`add-member-${id}`} className="sr-only">
          New member name for {name}
        </label>
        <input
          id={`add-member-${id}`}
          type="text"
          value={newName}
          onChange={(event) => setNewName(event.target.value)}
          placeholder="New member name"
          maxLength={40}
          className="min-w-0 flex-1 rounded-md border border-slate-300 bg-white px-3 py-2 text-sm hover:border-emerald-500 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-500"
        />
        <button
          type="submit"
          className="shrink-0 rounded-md bg-emerald-600 px-3 py-2 text-sm font-medium text-white hover:bg-emerald-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
        >
          Add member
        </button>
      </form>
    </article>
  )
}

export default GroupCard
