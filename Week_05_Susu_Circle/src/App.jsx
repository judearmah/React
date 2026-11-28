import groups from './data/groups'
import Header from './components/Header'
import GroupList from './components/GroupList'

function App() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800">
      <Header />
      <main className="mx-auto max-w-5xl px-4 py-8 md:px-6 md:py-10">
        <h2 className="mb-6 text-lg font-semibold text-slate-900">Your groups</h2>
        <GroupList groups={groups} />
      </main>
    </div>
  )
}

export default App
