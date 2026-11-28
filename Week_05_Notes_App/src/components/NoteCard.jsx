function NoteCard({ title, body, pinned }) {
  return (
    <article className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <h2 className="text-lg font-semibold text-slate-900">{title}</h2>
        {pinned && (
          <span className="shrink-0 rounded-full bg-indigo-100 px-2.5 py-0.5 text-xs font-semibold text-indigo-800">
            Pinned
          </span>
        )}
      </div>
      <p className="mt-2 text-slate-600">{body}</p>
    </article>
  )
}

export default NoteCard
