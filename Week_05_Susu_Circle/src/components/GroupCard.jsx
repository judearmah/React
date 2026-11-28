import MemberRow from './MemberRow'

function formatAmount(amount) {
  return `GH\u20B5${amount.toLocaleString('en-GH')}`
}

function GroupCard({ group }) {
  const { name, amount, frequency, members } = group
  const paidCount = members.filter((member) => member.paid).length
  const percentPaid = members.length === 0 ? 0 : Math.round((paidCount / members.length) * 100)
  const pot = amount * members.length

  return (
    <article className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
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
      </dl>

      <div className="mt-5">
        <div className="flex items-center justify-between text-sm">
          <span className="text-slate-500">This round</span>
          <span className="font-medium text-slate-700">
            {paidCount} of {members.length} paid
          </span>
        </div>
        <div
          className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100"
          role="progressbar"
          aria-label={`${name} contributions paid`}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={percentPaid}
        >
          <div className="h-full rounded-full bg-emerald-500" style={{ width: `${percentPaid}%` }} />
        </div>
      </div>

      <h3 className="mt-6 text-sm font-semibold uppercase tracking-wide text-slate-500">
        Members ({members.length})
      </h3>
      <ul className="mt-2 divide-y divide-slate-100">
        {members.map((member) => (
          <MemberRow key={member.id} member={member} />
        ))}
      </ul>
    </article>
  )
}

export default GroupCard
