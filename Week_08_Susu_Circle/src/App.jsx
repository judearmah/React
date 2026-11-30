import { useEffect, useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import Header from './components/Header'
import Home from './pages/Home'
import GroupsPage from './pages/GroupsPage'
import GroupPage from './pages/GroupPage'
import CreateGroupPage from './pages/CreateGroupPage'
import NotFound from './pages/NotFound'
import { fetchGroups } from './utils/api'
import { clearSavedGroups, loadSavedGroups, saveGroups } from './utils/storage'

function App() {
  // Saved changes win. If nothing is saved yet, the starting data is fetched from public/groups.json.
  const [saved] = useState(loadSavedGroups)
  const [groups, setGroups] = useState(saved ?? [])
  const [status, setStatus] = useState(saved ? 'ready' : 'loading') // 'loading' | 'error' | 'ready'
  const [error, setError] = useState('')

  // Runs when the app starts, and again whenever status goes back to 'loading' (retry or reset).
  useEffect(() => {
    if (status !== 'loading') return undefined

    const controller = new AbortController()

    fetchGroups(controller.signal)
      .then((fetched) => {
        setGroups(fetched)
        setStatus('ready')
      })
      .catch((caught) => {
        if (caught.name === 'AbortError') return
        setError(
          caught instanceof TypeError
            ? 'Could not reach the server. Check your connection.'
            : caught.message,
        )
        setStatus('error')
      })

    return () => controller.abort()
  }, [status])

  function retry() {
    setStatus('loading')
  }

  function resetToSampleData() {
    clearSavedGroups()
    setStatus('loading')
  }

  // Every change builds a new array (map, filter, spread), then saves it and puts it in state.
  function updateGroups(newGroups) {
    setGroups(newGroups)
    saveGroups(newGroups)
  }

  function updateGroup(groupId, update) {
    updateGroups(groups.map((group) => (group.id === groupId ? update(group) : group)))
  }

  // Adds a new, empty group and returns its id so the form can open its page.
  function addGroup({ name, amount, frequency, startDate }) {
    const newId = Math.max(0, ...groups.map((group) => group.id)) + 1
    const newGroup = { id: newId, name, amount, frequency, startDate, members: [], contributions: [] }
    updateGroups([...groups, newGroup])
    return newId
  }

  // Logs the contribution and marks that member as paid.
  function addContribution(groupId, { memberId, memberName, amount, date }) {
    updateGroup(groupId, (group) => {
      const nextId = Math.max(0, ...group.contributions.map((item) => item.id)) + 1
      return {
        ...group,
        contributions: [...group.contributions, { id: nextId, memberId, memberName, amount, date }],
        members: group.members.map((member) =>
          member.id === memberId ? { ...member, paid: true } : member,
        ),
      }
    })
  }

  function togglePaid(groupId, memberId) {
    updateGroup(groupId, (group) => ({
      ...group,
      members: group.members.map((member) =>
        member.id === memberId ? { ...member, paid: !member.paid } : member,
      ),
    }))
  }

  function addMember(groupId, name) {
    updateGroup(groupId, (group) => {
      const nextId = Math.max(0, ...group.members.map((member) => member.id)) + 1
      return { ...group, members: [...group.members, { id: nextId, name, paid: false }] }
    })
  }

  function removeMember(groupId, memberId) {
    updateGroup(groupId, (group) => ({
      ...group,
      members: group.members.filter((member) => member.id !== memberId),
    }))
  }

  const data = { groups, status, error, onRetry: retry }

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800">
      <Header />
      <main className="mx-auto max-w-5xl px-4 py-8 md:px-6 md:py-10">
        <Routes>
          <Route path="/" element={<Home {...data} />} />
          <Route path="/groups" element={<GroupsPage {...data} onReset={resetToSampleData} />} />
          <Route path="/groups/new" element={<CreateGroupPage {...data} onAddGroup={addGroup} />} />
          <Route
            path="/groups/:id"
            element={
              <GroupPage
                {...data}
                onTogglePaid={togglePaid}
                onAddMember={addMember}
                onRemoveMember={removeMember}
                onRecordContribution={addContribution}
              />
            }
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
