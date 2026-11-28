import notes from './data/notes'
import Header from './components/Header'
import NoteList from './components/NoteList'

function App() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800">
      <Header count={notes.length} />
      <main className="mx-auto max-w-4xl px-4 py-8 md:px-6 md:py-10">
        <NoteList notes={notes} />
      </main>
    </div>
  )
}

export default App
