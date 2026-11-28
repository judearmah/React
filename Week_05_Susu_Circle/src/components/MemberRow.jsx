function MemberRow({ member }) {
  const labelClasses = member.paid
    ? 'bg-emerald-100 text-emerald-800'
    : 'bg-amber-100 text-amber-800'

  return (
    <li className="flex items-center justify-between gap-3 py-2">
      <span className="text-slate-700">{member.name}</span>
      <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${labelClasses}`}>
        {member.paid ? 'Paid' : 'Pending'}
      </span>
    </li>
  )
}

export default MemberRow
