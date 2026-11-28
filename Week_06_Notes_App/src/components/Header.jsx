function Header({ count }) {
  return (
    <header className="border-b border-indigo-800 bg-indigo-600 text-white">
      <div className="mx-auto flex max-w-4xl items-baseline justify-between gap-4 px-4 py-6 md:px-6">
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Notes</h1>
        <p className="text-indigo-100">
          {count} {count === 1 ? 'note' : 'notes'}
        </p>
      </div>
    </header>
  )
}

export default Header
